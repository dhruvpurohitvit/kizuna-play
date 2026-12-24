package com.sixseven.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import androidx.core.content.FileProvider;
import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.io.OutputStream;
import org.json.JSONObject;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.webkit.WebViewAssetLoader;
import android.net.ConnectivityManager;
import android.net.NetworkCapabilities;
import android.webkit.ValueCallback;
import java.io.FileOutputStream;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;
import java.io.ByteArrayInputStream;

import java.util.Locale;

public class MainActivity extends Activity {
    static final String ORIGIN = "https://appassets.androidplatform.net";
    static final String HOME = ORIGIN + "/assets/www/index.html";
    static final String FILE_BASE = "file:///android_asset/www/";
    private boolean fileFallback = false;

    private WebView web;
    private WebViewAssetLoader loader;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private float insetTop = 0, insetBottom = 0, insetLeft = 0, insetRight = 0;
    private final Handler ui = new Handler(Looper.getMainLooper());

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        Window w = getWindow();
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams lp = w.getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            w.setAttributes(lp);
        }
        w.setStatusBarColor(Color.TRANSPARENT);
        w.setNavigationBarColor(Color.TRANSPARENT);
        w.getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);

        applyStagedOta();
        final WebViewAssetLoader.AssetsPathHandler assets = new WebViewAssetLoader.AssetsPathHandler(this);
        final File otaCur = new File(new File(getFilesDir(), "ota"), "current");
        loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", path -> {
                    if (path != null && !path.contains("..") && path.startsWith("www/")) {
                        File f = new File(otaCur, path.substring(4));
                        if (f.isFile()) {
                            try { return new WebResourceResponse(mime(path), null, new FileInputStream(f)); } catch (Exception ignored) { }
                        }
                    }
                    return assets.handle(path);
                })
                .build();

        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#15122b"));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false); // lessons and exams play recorded lines one after another
        s.setTextZoom(100);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setLongClickable(false);
        web.setOnLongClickListener(v -> true);
        web.setHapticFeedbackEnabled(false);
        web.addJavascriptInterface(new Bridge(), "G67");
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                try { startActivityForResult(i, REQ_OPEN); } catch (Exception e) { fileCb = null; return false; }
                return true;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                WebResourceResponse r = loader.shouldInterceptRequest(u);
                if (r != null) return r;
                String host = u.getHost();
                if ("https".equals(u.getScheme()) && host != null && (host.equals("firestore.googleapis.com")
                        || host.equals("identitytoolkit.googleapis.com") || host.equals("securetoken.googleapis.com"))) return null;
                // Everything else stays offline: refuse anything that is not a bundled asset or our database.
                return new WebResourceResponse("text/plain", "utf-8", 404, "Offline", null, null);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                String u = req.getUrl().toString();
                return !(u.startsWith(ORIGIN) || u.startsWith(FILE_BASE));
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest req, android.webkit.WebResourceError err) {
                // Safety net: if the virtual https origin ever fails to load, serve the same pages from file:///android_asset.
                if (req.isForMainFrame() && !fileFallback && req.getUrl().toString().startsWith(ORIGIN)) {
                    fileFallback = true;
                    String path = req.getUrl().getPath();
                    String page = path != null && path.contains("/www/") ? path.substring(path.indexOf("/www/") + 5) : "index.html";
                    view.loadUrl(FILE_BASE + page);
                }
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                pushInsets();
            }
        });

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#15122b"));
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);

        root.setOnApplyWindowInsetsListener((v, insets) -> {
            float d = getResources().getDisplayMetrics().density;
            int t = insets.getSystemWindowInsetTop(), b = insets.getSystemWindowInsetBottom();
            int l = insets.getSystemWindowInsetLeft(), r = insets.getSystemWindowInsetRight();
            if (Build.VERSION.SDK_INT >= 28 && insets.getDisplayCutout() != null) {
                t = Math.max(t, insets.getDisplayCutout().getSafeInsetTop());
                b = Math.max(b, insets.getDisplayCutout().getSafeInsetBottom());
                l = Math.max(l, insets.getDisplayCutout().getSafeInsetLeft());
                r = Math.max(r, insets.getDisplayCutout().getSafeInsetRight());
            }
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets g = insets.getInsetsIgnoringVisibility(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                t = Math.max(t, g.top);
                b = Math.max(b, Math.min(g.bottom, (int) (24 * d)));
            }
            insetTop = t / d; insetBottom = b / d; insetLeft = l / d; insetRight = r / d;
            pushInsets();
            return insets;
        });

        tts = new TextToSpeech(getApplicationContext(), status -> {
            ttsReady = (status == TextToSpeech.SUCCESS);
            if (ttsReady) tts.setOnUtteranceProgressListener(new android.speech.tts.UtteranceProgressListener() {
                @Override public void onStart(String id) { }
                @Override public void onDone(String id) { voiceEvent(id, "done"); }
                @Override public void onError(String id) { voiceEvent(id, "error"); }
            });
        });

        if (state != null) web.restoreState(state);
        else web.loadUrl(HOME);
    }

    private void pushInsets() {
        if (web == null) return;
        String js = "(function(){var s=document.documentElement.style;"
                + "s.setProperty('--sat','" + Math.max(insetTop, 0) + "px');"
                + "s.setProperty('--sab','" + Math.max(insetBottom, 0) + "px');"
                + "s.setProperty('--sal','" + insetLeft + "px');"
                + "s.setProperty('--sar','" + insetRight + "px');"
                + "window.dispatchEvent(new Event('insets'));})()";
        web.evaluateJavascript(js, null);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        if (web != null) web.saveState(out);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        if (web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("(function(){try{return !!(window.goBack&&window.goBack());}catch(e){return false;}})()", value -> {
            if ("true".equals(value)) return;
            String url = web.getUrl();
            boolean atHome = url == null || url.contains("/www/index.html") || url.contains("/www/home.html");
            if (!atHome) {
                web.loadUrl(fileFallback ? FILE_BASE + "index.html" : HOME);
            } else {
                finish();
            }
        });
    }

    @Override
    protected void onPause() {
        if (web != null) {
            web.evaluateJavascript("window.onAppPause&&window.onAppPause()", null);
            web.onPause();
            web.pauseTimers();
        }
        if (tts != null) tts.stop();
        speech().cancel();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) {
            web.onResume();
            web.resumeTimers();
            web.evaluateJavascript("window.onAppResume&&window.onAppResume()", null);
        }
    }

    @Override
    protected void onDestroy() {
        if (tts != null) { tts.stop(); tts.shutdown(); }
        if (speech != null) { final Speech sp = speech; speech = null; new Thread(sp::close).start(); }
        if (web != null) { web.destroy(); web = null; }
        super.onDestroy();
    }

    /* ---------------- speaking practice: microphone + offline check ---------------- */
    static final int REQ_MIC = 4244;
    private Speech speech;
    private Speech speech() { if (speech == null) speech = new Speech(this); return speech; }
    private void micReady() { new Thread(() -> jsCall("window.__recReady&&window.__recReady('" + (speech().start() ? "ok" : "busy") + "')")).start(); }

    @Override
    public void onRequestPermissionsResult(int req, String[] perms, int[] res) {
        super.onRequestPermissionsResult(req, perms, res);
        if (req != REQ_MIC) return;
        // the first tap only asks; the learner taps again to speak, so the first word is never lost
        jsCall("window.__recReady&&window.__recReady('" + (res.length > 0 && res[0] == android.content.pm.PackageManager.PERMISSION_GRANTED ? "granted" : "denied") + "')");
    }

    /* ---------------- gift APK: build, save, share ---------------- */
    static final int REQ_SAVE = 4242, REQ_OPEN = 4243;
    private ValueCallback<Uri[]> fileCb;

    static String mime(String p) {
        String l = p.toLowerCase(Locale.ROOT);
        if (l.endsWith(".html")) return "text/html";
        if (l.endsWith(".js")) return "application/javascript";
        if (l.endsWith(".css")) return "text/css";
        if (l.endsWith(".ogg")) return "audio/ogg";
        if (l.endsWith(".json")) return "application/json";
        if (l.endsWith(".png")) return "image/png";
        if (l.endsWith(".jpg") || l.endsWith(".jpeg")) return "image/jpeg";
        if (l.endsWith(".webp")) return "image/webp";
        if (l.endsWith(".svg")) return "image/svg+xml";
        if (l.endsWith(".woff2")) return "font/woff2";
        if (l.endsWith(".mp3")) return "audio/mpeg";
        if (l.endsWith(".ogg")) return "audio/ogg";
        if (l.endsWith(".wav")) return "audio/wav";
        return "application/octet-stream";
    }

    /* ---------------- over-the-air game packs ----------------
       ota/current  : the live overlay (files here win over the bundled ones)
       ota/staged   : a verified pack waiting for the next launch
       ota/prev     : the one before, kept for rollback
       ota/trial    : launches since the switch without the page saying "all good" */
    private File otaDir() { File d = new File(getFilesDir(), "ota"); d.mkdirs(); return d; }

    static void rmrf(File f) {
        if (f == null || !f.exists()) return;
        File[] k = f.listFiles(); if (k != null) for (File c : k) rmrf(c);
        //noinspection ResultOfMethodCallIgnored
        f.delete();
    }

    static String readText(File f) { try (InputStream is = new FileInputStream(f)) { return new String(GiftBuilder.readAll(is), "UTF-8"); } catch (Exception e) { return null; } }
    static void writeText(File f, String s) { try (OutputStream o = new FileOutputStream(f)) { o.write(s.getBytes("UTF-8")); } catch (Exception ignored) { } }

    private void voiceEvent(String id, String what) {
        if (id == null || web == null) return;
        final String js = "window.__voiceDone&&window.__voiceDone(" + JSONObject.quote(id) + "," + JSONObject.quote(what) + ")";
        new Handler(Looper.getMainLooper()).post(() -> { try { web.evaluateJavascript(js, null); } catch (Exception ignored) { } });
    }

    private void applyStagedOta() {
        try {
            File d = otaDir(), staged = new File(d, "staged"), cur = new File(d, "current"), prev = new File(d, "prev"), trial = new File(d, "trial");
            /* A newer APK was installed over this one: its bundled files are newest, so drop older updates. */
            File apk = new File(d, "apk");
            String stamp = String.valueOf(getPackageManager().getPackageInfo(getPackageName(), 0).lastUpdateTime);
            String had = readText(apk);
            if (had != null && !had.trim().equals(stamp)) { rmrf(cur); rmrf(prev); rmrf(staged); trial.delete(); }
            if (had == null || !had.trim().equals(stamp)) writeText(apk, stamp);
            if (new File(staged, ".ready").isFile()) {
                rmrf(prev);
                if (cur.exists()) cur.renameTo(prev);
                staged.renameTo(cur);
                writeText(trial, "0");
                return;
            }
            if (trial.isFile()) {
                int n = 0; try { n = Integer.parseInt(String.valueOf(readText(trial)).trim()); } catch (Exception ignored) { }
                if (n >= 2) {
                    String bad = readText(new File(cur, "pack.json"));
                    rmrf(cur);
                    if (prev.exists()) prev.renameTo(cur);
                    trial.delete();
                    writeText(new File(d, "rolledback.json"), bad == null ? "{}" : bad);
                } else writeText(trial, String.valueOf(n + 1));
            }
        } catch (Exception ignored) { }
    }

    private boolean unzipTo(byte[] zip, File dir) throws Exception {
        String root = dir.getCanonicalPath() + File.separator;
        try (ZipInputStream zis = new ZipInputStream(new ByteArrayInputStream(zip))) {
            ZipEntry e; byte[] buf = new byte[65536]; int files = 0;
            while ((e = zis.getNextEntry()) != null) {
                File out = new File(dir, e.getName());
                if (!out.getCanonicalPath().startsWith(root)) return false;
                if (e.isDirectory()) { out.mkdirs(); continue; }
                out.getParentFile().mkdirs();
                try (OutputStream os = new FileOutputStream(out)) { int r; while ((r = zis.read(buf)) > 0) os.write(buf, 0, r); }
                files++;
            }
            return files > 0;
        }
    }
    private File lastGift; private String lastGiftName; private String lastMime = "application/vnd.android.package-archive";

    private File giftDir() { File d = new File(getCacheDir(), "gift"); d.mkdirs(); return d; }

    private void giftResult(boolean ok, String msg) {
        ui.post(() -> { if (web != null) web.evaluateJavascript("window.onGiftBuilt&&window.onGiftBuilt(" + ok + "," + JSONObject.quote(msg) + ")", null); });
    }

    private void buildGiftAsync(String giftJs, String label, String herName, String fileName) {
        new Thread(() -> {
            try {
                File dir = giftDir();
                File[] old = dir.listFiles(); if (old != null) for (File f : old) f.delete();
                GiftBuilder.Key key = GiftBuilder.loadOrCreateKey(getFilesDir());
                String pkg = GiftBuilder.giftPackage(herName, null);
                File out = new File(dir, fileName);
                GiftBuilder.build(new File(getApplicationInfo().sourceDir), out, dir, giftJs, label, pkg,
                        R.string.app_name, R.string.gift_label, key.key, key.cert, new File(otaDir(), "current"));
                lastGift = out; lastGiftName = fileName; lastMime = "application/vnd.android.package-archive";
                giftResult(true, fileName + " · " + (out.length() / 1024 / 1024) + " MB");
            } catch (Throwable t) {
                giftResult(false, String.valueOf(t.getMessage() == null ? t.getClass().getSimpleName() : t.getMessage()));
            }
        }, "gift").start();
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == REQ_OPEN) {
            if (fileCb != null) {
                Uri[] r = (res == RESULT_OK && data != null && data.getData() != null) ? new Uri[]{data.getData()} : null;
                fileCb.onReceiveValue(r); fileCb = null;
            }
            return;
        }
        if (req != REQ_SAVE) return;
        if (res != RESULT_OK || data == null || data.getData() == null || lastGift == null) { jsCall("window.onGiftSaved&&window.onGiftSaved(false)"); return; }
        Uri dest = data.getData();
        new Thread(() -> {
            boolean ok = false;
            try (InputStream is = new FileInputStream(lastGift); OutputStream os = getContentResolver().openOutputStream(dest)) {
                byte[] buf = new byte[65536]; int r; while ((r = is.read(buf)) > 0) os.write(buf, 0, r); ok = true;
            } catch (Exception ignored) { }
            jsCall("window.onGiftSaved&&window.onGiftSaved(" + ok + ")");
        }).start();
    }

    private void jsCall(String js) { ui.post(() -> { if (web != null) web.evaluateJavascript(js, null); }); }

    class Bridge {
        @JavascriptInterface
        public boolean canMakeGifts() { return GiftBuilder.MAKER_PACKAGE.equals(getPackageName()); }

        @JavascriptInterface
        public void buildGift(String giftJs, String label, String herName, String fileName) {
            if (!canMakeGifts()) { giftResult(false, "This app is already a gift."); return; }
            String safe = fileName.replaceAll("[^A-Za-z0-9 ._-]", "").trim();
            if (safe.isEmpty() || safe.equals(".apk")) safe = "ForYou.apk";
            buildGiftAsync(giftJs, label, herName, safe);
        }

        @JavascriptInterface
        public void saveGift() {
            ui.post(() -> {
                if (lastGift == null) return;
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType(lastMime);
                i.putExtra(Intent.EXTRA_TITLE, lastGiftName);
                try { startActivityForResult(i, REQ_SAVE); } catch (Exception e) { jsCall("window.onGiftSaved&&window.onGiftSaved(false)"); }
            });
        }

        @JavascriptInterface
        public boolean saveImage(String b64, String name) {
            try {
                byte[] png = android.util.Base64.decode(b64, android.util.Base64.DEFAULT);
                String fn = name.replaceAll("[^A-Za-z0-9_ -]", "") + ".png";
                if (Build.VERSION.SDK_INT >= 29) {
                    android.content.ContentValues v = new android.content.ContentValues();
                    v.put(android.provider.MediaStore.Images.Media.DISPLAY_NAME, fn);
                    v.put(android.provider.MediaStore.Images.Media.MIME_TYPE, "image/png");
                    v.put(android.provider.MediaStore.Images.Media.RELATIVE_PATH, "Pictures/Kizuna Play");
                    Uri u = getContentResolver().insert(android.provider.MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
                    if (u == null) return false;
                    try (OutputStream o = getContentResolver().openOutputStream(u)) { o.write(png); }
                    return true;
                }
                shareImage(b64, name);
                return true;
            } catch (Exception e) { return false; }
        }

        @JavascriptInterface
        public void shareImage(String b64, String name) {
            try {
                byte[] png = android.util.Base64.decode(b64, android.util.Base64.DEFAULT);
                File d = new File(getCacheDir(), "pics"); d.mkdirs();
                File f = new File(d, name.replaceAll("[^A-Za-z0-9_-]", "") + ".png");
                try (FileOutputStream o = new FileOutputStream(f)) { o.write(png); }
                Uri u = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", f);
                ui.post(() -> {
                    try {
                        Intent i = new Intent(Intent.ACTION_SEND);
                        i.setType("image/png");
                        i.putExtra(Intent.EXTRA_STREAM, u);
                        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        startActivity(Intent.createChooser(i, "Share"));
                    } catch (Exception ignored) { }
                });
            } catch (Exception ignored) { }
        }

        @JavascriptInterface
        public void shareText(String title, String text) {
            ui.post(() -> {
                try {
                    Intent i = new Intent(Intent.ACTION_SEND);
                    i.setType("text/plain");
                    i.putExtra(Intent.EXTRA_TEXT, text);
                    startActivity(Intent.createChooser(i, title));
                } catch (Exception ignored) { }
            });
        }

        @JavascriptInterface
        public void shareGift() {
            ui.post(() -> {
                if (lastGift == null) return;
                try {
                    Uri u = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", lastGift);
                    Intent i = new Intent(Intent.ACTION_SEND);
                    i.setType(lastMime);
                    i.putExtra(Intent.EXTRA_STREAM, u);
                    i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    startActivity(Intent.createChooser(i, lastGiftName));
                } catch (Exception ignored) { }
            });
        }

        @JavascriptInterface
        public boolean speak(String text, String lang) {
            if (!ttsReady || tts == null || text == null) return false;
            try {
                Locale loc = Locale.forLanguageTag(lang == null ? "en" : lang);
                int avail = tts.isLanguageAvailable(loc);
                if (avail < TextToSpeech.LANG_AVAILABLE) return false; // skip missing voices quietly
                tts.setLanguage(loc);
                tts.setPitch(1f);
                tts.setSpeechRate(0.95f);
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "love");
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        /* Speak as a character: gender "f"/"m"/"" picks an installed English voice, pitch and rate shape it. */
        /* Narration: one sentence at a time, the page hears back when each one ends. */
        @JavascriptInterface
        public boolean speakLine(String text, String gender, float pitch, float rate, String id) {
            if (!ttsReady || tts == null || text == null) return false;
            try {
                android.speech.tts.Voice best = null; int bq = -1;
                java.util.Set<android.speech.tts.Voice> vs = tts.getVoices();
                if (vs != null) for (android.speech.tts.Voice v : vs) {
                    if (v.getLocale() == null || !"en".equals(v.getLocale().getLanguage())) continue;
                    if (v.isNetworkConnectionRequired()) continue;
                    String n = v.getName().toLowerCase(Locale.ROOT);
                    int q = v.getQuality();
                    if ("US".equals(v.getLocale().getCountry()) || "GB".equals(v.getLocale().getCountry())) q += 50;
                    if (gender != null && gender.length() > 0) {
                        boolean fem = n.contains("female") || n.contains("#f") || n.contains("sfg") || n.contains("tpf") || n.contains("iob") || n.contains("iog");
                        boolean mal = !fem && (n.contains("male") || n.contains("iol") || n.contains("iom") || n.contains("tpd"));
                        if (gender.equals("f") && fem) q += 30; if (gender.equals("m") && mal) q += 30;
                    }
                    if (q > bq) { bq = q; best = v; }
                }
                if (best != null) tts.setVoice(best); else tts.setLanguage(Locale.US);
                tts.setPitch(Math.max(0.5f, Math.min(pitch, 1.6f)));
                tts.setSpeechRate(Math.max(0.5f, Math.min(rate, 1.6f)));
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id == null ? "line" : id);
                return true;
            } catch (Exception e) { return false; }
        }

        @JavascriptInterface
        public boolean speakAs(String text, String gender, float pitch, float rate) {
            if (!ttsReady || tts == null || text == null) return false;
            try {
                android.speech.tts.Voice pick = null;
                if (gender != null && gender.length() > 0 && Build.VERSION.SDK_INT >= 21) {
                    String[] male = {"iol", "iom", "tpd", "gbb", "gbd", "rjs", "male", "#male"};
                    String[] fem = {"sfg", "tpf", "tpc", "iob", "iog", "gba", "gbc", "female", "#female"};
                    String[] want = gender.equals("m") ? male : fem;
                    java.util.Set<android.speech.tts.Voice> vs = tts.getVoices();
                    if (vs != null) for (android.speech.tts.Voice v : vs) {
                        if (v.getLocale() == null || !"en".equals(v.getLocale().getLanguage())) continue;
                        if (v.isNetworkConnectionRequired()) continue;
                        String n = v.getName().toLowerCase(Locale.ROOT);
                        if (gender.equals("f") && n.contains("male") && !n.contains("female")) continue;
                        for (String w : want) if (n.contains(w)) { pick = v; break; }
                        if (pick != null) break;
                    }
                }
                if (pick != null) tts.setVoice(pick); else tts.setLanguage(Locale.US);
                tts.setPitch(Math.max(0.3f, Math.min(pitch, 2f)));
                tts.setSpeechRate(Math.max(0.4f, Math.min(rate, 2f)));
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "line");
                return true;
            } catch (Exception e) { return false; }
        }

        @JavascriptInterface
        public void recStart() {
            ui.post(() -> {
                if (checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) != android.content.pm.PackageManager.PERMISSION_GRANTED) requestPermissions(new String[]{android.Manifest.permission.RECORD_AUDIO}, REQ_MIC);
                else micReady();
            });
        }

        @JavascriptInterface
        public void recCancel() { ui.post(() -> new Thread(() -> speech().cancel()).start()); }

        @JavascriptInterface
        public void recognise(String lang, String wanted) {
            final String l = "en".equals(lang) ? "en" : "de";
            new Thread(() -> {
                String js; try { js = speech().check(l, wanted).toString(); } catch (Throwable t) { js = "{\"sure\":false,\"why\":\"error\",\"words\":[]}"; }
                jsCall("window.__recDone&&window.__recDone(" + js + ")");
            }, "speech").start();
        }

        @JavascriptInterface
        public void stopSpeaking() { try { if (tts != null) tts.stop(); } catch (Exception ignored) { } }

        @JavascriptInterface
        public void vibrate(int ms) {
            try {
                Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                if (v == null || !v.hasVibrator()) return;
                int d = Math.max(5, Math.min(ms, 600));
                if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createOneShot(d, VibrationEffect.DEFAULT_AMPLITUDE));
                else v.vibrate(d);
            } catch (Exception ignored) { }
        }

        @JavascriptInterface
        public boolean isApp() { return true; }

        @JavascriptInterface
        public boolean isWifi() {
            try {
                ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
                NetworkCapabilities c = cm.getNetworkCapabilities(cm.getActiveNetwork());
                return c != null && c.hasCapability(NetworkCapabilities.NET_CAPABILITY_NOT_METERED)
                        && c.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
            } catch (Exception e) { return false; }
        }

        /** Live pack info, the staged one if any, and a pack that was rolled back (so it is not retried). */
        @JavascriptInterface
        public String otaInfo() {
            File d = otaDir();
            String cur = readText(new File(new File(d, "current"), "pack.json"));
            String st = new File(new File(d, "staged"), ".ready").isFile() ? readText(new File(new File(d, "staged"), "pack.json")) : null;
            String rb = readText(new File(d, "rolledback.json"));
            return "{\"current\":" + (cur == null ? "null" : cur) + ",\"staged\":" + (st == null ? "null" : st) + ",\"rolledBack\":" + (rb == null ? "null" : rb) + "}";
        }

        /** The page started fine on this pack: keep it. */
        @JavascriptInterface
        public void bootOk() { new File(otaDir(), "trial").delete(); }

        /** A pack the page already checked (hash + signature). Unpacked now, switched on at the next launch. */
        @JavascriptInterface
        public boolean stagePack(String b64, String packJson) {
            File d = otaDir(), tmp = new File(d, "tmp"), staged = new File(d, "staged");
            try {
                rmrf(tmp); tmp.mkdirs();
                byte[] zip = android.util.Base64.decode(b64, android.util.Base64.DEFAULT);
                if (!unzipTo(zip, tmp)) { rmrf(tmp); return false; }
                writeText(new File(tmp, "pack.json"), packJson);
                writeText(new File(tmp, ".ready"), "1");
                rmrf(staged);
                return tmp.renameTo(staged);
            } catch (Throwable t) { rmrf(tmp); return false; }
        }

        /** Back to the version that came with the APK. */
        @JavascriptInterface
        public void resetOta() { rmrf(otaDir()); }

        @JavascriptInterface
        public void restart() {
            ui.post(MainActivity.this::recreate);
        }
    }
}
