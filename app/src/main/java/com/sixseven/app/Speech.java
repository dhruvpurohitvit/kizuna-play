package com.sixseven.app;

import android.annotation.SuppressLint;
import android.content.Context;
import android.content.res.AssetFileDescriptor;
import android.media.AudioFormat;
import android.media.AudioRecord;
import android.media.MediaRecorder;
import android.util.Base64;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.FileInputStream;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.FloatBuffer;
import java.nio.channels.FileChannel;
import java.util.Collections;
import java.util.List;

import ai.onnxruntime.OnnxTensor;
import ai.onnxruntime.OrtEnvironment;
import ai.onnxruntime.OrtSession;

/** Records the learner and checks the words. Everything happens on this phone; nothing is saved or sent. */
final class Speech {
    static final int RATE = 16000, MAX = RATE * 20;
    private final Context ctx;
    private volatile boolean on; private Thread th; private short[] pcm = new short[0]; private int len;
    private OrtSession session; private String loaded;

    Speech(Context c) { ctx = c.getApplicationContext(); }

    @SuppressLint("MissingPermission")
    synchronized boolean start() {
        cancel();
        int min = AudioRecord.getMinBufferSize(RATE, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
        if (min <= 0) return false;
        final AudioRecord r = new AudioRecord(MediaRecorder.AudioSource.VOICE_RECOGNITION, RATE, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, Math.max(min, RATE));
        if (r.getState() != AudioRecord.STATE_INITIALIZED) { r.release(); return false; }
        try { r.startRecording(); } catch (IllegalStateException e) { r.release(); return false; }
        if (r.getRecordingState() != AudioRecord.RECORDSTATE_RECORDING) { r.release(); return false; }
        pcm = new short[MAX]; len = 0; on = true;
        th = new Thread(() -> {
            try { while (on && len < MAX) { int k = r.read(pcm, len, Math.min(1600, MAX - len)); if (k <= 0) break; len += k; } }
            finally { try { r.stop(); } catch (Exception ignored) { } r.release(); }
        }, "mic");
        th.start();
        return true;
    }

    synchronized void cancel() { on = false; if (th != null) { try { th.join(1500); } catch (InterruptedException ignored) { } th = null; } }

    private OrtSession model(String lang) throws Exception {
        if (session != null && lang.equals(loaded)) return session;
        if (session != null) { session.close(); session = null; }
        try (AssetFileDescriptor fd = ctx.getAssets().openFd("speech/" + lang + ".onnx"); FileInputStream in = new FileInputStream(fd.getFileDescriptor())) {
            ByteBuffer b = in.getChannel().map(FileChannel.MapMode.READ_ONLY, fd.getStartOffset(), fd.getLength());
            OrtSession.SessionOptions o = new OrtSession.SessionOptions(); o.setIntraOpNumThreads(Math.max(1, Math.min(4, Runtime.getRuntime().availableProcessors() / 2)));
            session = OrtEnvironment.getEnvironment().createSession(b, o); loaded = lang;
        }
        return session;
    }

    /** {url, sure, why, text, words:[{w, gap, heard}]}. sure=false means: do not mark this, ask again. */
    synchronized JSONObject check(String lang, String wanted) throws Exception {
        cancel(); JSONObject out = new JSONObject(); JSONArray words = new JSONArray(); out.put("words", words).put("sure", false).put("text", "");
        int a = 0, b = len; double peak = 0, sum = 0; int clip = 0;
        for (int i = 0; i < len; i++) { int v = Math.abs(pcm[i]); peak = Math.max(peak, v); sum += (double) v * v; if (v > 32000) clip++; }
        if (len > 0) out.put("url", "data:audio/wav;base64," + Base64.encodeToString(wav(), Base64.NO_WRAP));
        if (len < RATE / 3) return out.put("why", "short");
        if (peak < 500 || Math.sqrt(sum / len) < 60) return out.put("why", "quiet");
        if (clip > len / 50) return out.put("why", "loud");
        // cut silence at both ends, keeping a quarter second around the voice
        double gate = peak * 0.04; while (a < b && Math.abs(pcm[a]) < gate) a++; while (b > a && Math.abs(pcm[b - 1]) < gate) b--;
        a = Math.max(0, a - RATE / 4); b = Math.min(len, b + RATE / 4); short[] cut = java.util.Arrays.copyOfRange(pcm, a, b);
        float[] x = Aligner.normalise(cut, cut.length); OrtEnvironment env = OrtEnvironment.getEnvironment(); OrtSession s = model(lang); float[][] p;
        try (OnnxTensor t = OnnxTensor.createTensor(env, FloatBuffer.wrap(x), new long[]{1, x.length}); OrtSession.Result r = s.run(Collections.singletonMap(s.getInputNames().iterator().next(), t))) { p = ((float[][][]) r.get(0).getValue())[0]; }
        Aligner.logSoftmax(p); out.put("text", Aligner.free(p, 0, p.length));
        if (wanted == null || wanted.isEmpty()) return out.put("sure", true);
        List<Aligner.Word> ws = Aligner.score(p, wanted); if (ws == null) return out.put("why", "short");
        for (Aligner.Word w : ws) words.put(new JSONObject().put("w", w.w).put("gap", Math.round(w.gap * 100) / 100.0).put("heard", w.heard));
        return out.put("sure", true);
    }

    synchronized void close() { cancel(); try { if (session != null) session.close(); } catch (Exception ignored) { } session = null; }

    private byte[] wav() {
        ByteBuffer b = ByteBuffer.allocate(44 + len * 2).order(ByteOrder.LITTLE_ENDIAN);
        b.put("RIFF".getBytes()).putInt(36 + len * 2).put("WAVEfmt ".getBytes()).putInt(16).putShort((short) 1).putShort((short) 1).putInt(RATE).putInt(RATE * 2).putShort((short) 2).putShort((short) 16).put("data".getBytes()).putInt(len * 2);
        for (int i = 0; i < len; i++) b.putShort(pcm[i]); return b.array();
    }
}
