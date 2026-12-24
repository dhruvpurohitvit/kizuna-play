package com.sixseven.app;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * Pronunciation scoring from letter probabilities (CTC). Pure Java, no Android APIs, so it can be tested on a computer.
 * For each wanted word it asks: how much better would the recogniser explain this stretch of sound with other letters?
 */
public final class Aligner {
    static final String LETTERS = "|abcdefghijklmnopqrstuvwxyzßäöü"; // index = class id; 31 unknown, 32 blank
    static final int BLANK = 32;

    public static final class Word { public String w, heard; public float gap; }

    private Aligner() { }

    /** Zero mean, unit variance, as the model was trained. */
    public static float[] normalise(short[] pcm, int n) {
        double m = 0, v = 0; for (int i = 0; i < n; i++) m += pcm[i]; m /= Math.max(1, n);
        for (int i = 0; i < n; i++) { double d = pcm[i] - m; v += d * d; } double s = Math.sqrt(v / Math.max(1, n) + 1e-3);
        float[] o = new float[n]; for (int i = 0; i < n; i++) o[i] = (float) ((pcm[i] - m) / s); return o;
    }

    public static void logSoftmax(float[][] p) {
        for (float[] r : p) { float mx = -1e9f; for (float x : r) mx = Math.max(mx, x); double s = 0; for (float x : r) s += Math.exp(x - mx); float l = (float) Math.log(s) + mx; for (int i = 0; i < r.length; i++) r[i] -= l; }
    }

    static int best(float[] r) { int k = 0; for (int i = 1; i < r.length; i++) if (r[i] > r[k]) k = i; return k; }

    /** What the recogniser hears by itself between two frames. */
    public static String free(float[][] p, int a, int b) {
        StringBuilder s = new StringBuilder(); int prev = -1;
        for (int f = Math.max(0, a); f < Math.min(p.length, b); f++) { int k = best(p[f]); if (k != prev && k < LETTERS.length()) s.append(LETTERS.charAt(k)); prev = k; }
        return s.toString().replace('|', ' ').trim();
    }

    static String[] split(String text) { String t = text.toLowerCase(Locale.GERMAN).replaceAll("[^a-zäöüß ]", "").trim(); return t.isEmpty() ? new String[0] : t.split("\\s+"); }

    /** Null when the clip is too short to hold the sentence. */
    public static List<Word> score(float[][] p, String text) {
        String[] ws = split(text); int T = p.length, chars = 0; for (String w : ws) chars += w.length();
        int n = 2 * (chars + Math.max(0, ws.length - 1)) + 1; int[] lab = new int[n], own = new int[n];
        for (int i = 0; i < n; i += 2) { lab[i] = BLANK; own[i] = -1; }
        int at = 1;
        for (int i = 0; i < ws.length; i++) { if (i > 0) { lab[at] = 0; own[at] = -1; at += 2; } for (char c : ws[i].toCharArray()) { lab[at] = LETTERS.indexOf(c); own[at] = i; at += 2; } }
        if (ws.length == 0 || T < n / 2 + 1) return null;
        final float NO = -1e9f; float[] prev = new float[n], cur = new float[n]; byte[][] back = new byte[T][n];
        java.util.Arrays.fill(prev, NO); prev[0] = p[0][BLANK]; prev[1] = p[0][lab[1]];
        for (int f = 1; f < T; f++) {
            for (int k = 0; k < n; k++) {
                float b = prev[k]; byte s = 0;
                if (k > 0 && prev[k - 1] > b) { b = prev[k - 1]; s = 1; }
                if (k > 1 && lab[k] != BLANK && lab[k] != lab[k - 2] && prev[k - 2] > b) { b = prev[k - 2]; s = 2; }
                cur[k] = b + p[f][lab[k]]; back[f][k] = s;
            }
            float[] t = prev; prev = cur; cur = t;
        }
        int k = prev[n - 1] > prev[n - 2] ? n - 1 : n - 2; if (prev[k] < NO / 2) return null;
        int[] path = new int[T]; for (int f = T - 1; f >= 0; f--) { path[f] = k; k -= back[f][k]; }
        List<Word> out = new ArrayList<>();
        for (int i = 0; i < ws.length; i++) {
            int a = T, b = -1; for (int f = 0; f < T; f++) if (own[path[f]] == i) { a = Math.min(a, f); b = f; }
            // blanks between two letters of one word belong to it as well
            Word w = new Word(); w.w = ws[i]; int x = Math.max(0, a - 2), y = Math.min(T, b + 3);
            for (int f = x; f < y; f++) w.gap += p[f][best(p[f])] - p[f][lab[path[f]]];
            w.heard = free(p, x, y); out.add(w);
        }
        return out;
    }
}
