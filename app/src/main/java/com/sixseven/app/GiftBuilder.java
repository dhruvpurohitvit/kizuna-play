package com.sixseven.app;

import com.android.apksig.ApkSigner;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.math.BigInteger;
import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.security.PrivateKey;
import java.security.SecureRandom;
import java.security.Signature;
import java.security.cert.CertificateFactory;
import java.security.cert.X509Certificate;
import java.security.spec.PKCS8EncodedKeySpec;
import java.text.SimpleDateFormat;
import java.util.Collections;
import java.util.Date;
import java.util.Enumeration;
import java.util.Locale;
import java.util.TimeZone;
import java.util.zip.CRC32;
import java.util.zip.ZipEntry;
import java.util.zip.ZipFile;
import java.util.zip.ZipOutputStream;

/**
 * Turns this installed app (the maker) into a personal gift app:
 * same code and pages, a baked-in profile (assets/www/gift.js), its own package name
 * and launcher label, signed with a key that lives only on this phone. Pure Java, no Android APIs.
 */
public final class GiftBuilder {
    /** The maker's applicationId. Every gift replaces it with a different name of the same length. */
    public static final String MAKER_PACKAGE = "com.sixseven.maker";
    /** Placeholder text of the reserved launcher-label string (res/values/strings.xml gift_label). */
    public static final String LABEL_SLOT = "GIFT_LABEL_SLOT_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
    static final String GIFT_JS = "assets/www/gift.js";

    private GiftBuilder() { }

    /** A package name for her gift: stable for the same name on the same phone, so a remade gift installs as an update. */
    public static String giftPackage(String herName, byte[] keySeed) {
        String alphabet = "abcdefghijklmnopqrstuvwxyz0123456789";
        long h = 1125899906842597L;
        String s = herName.trim().toLowerCase(Locale.ROOT);
        for (int i = 0; i < s.length(); i++) h = 31 * h + s.charAt(i);
        if (keySeed != null) for (byte b : keySeed) h = 31 * h + b;
        int len = MAKER_PACKAGE.length() - "com.sixseven.g".length();
        StringBuilder sb = new StringBuilder("com.sixseven.g");
        for (int i = 0; i < len; i++) { int k = (int) ((h >>> (i * 6)) & 0x3f) % alphabet.length(); sb.append(alphabet.charAt(k)); }
        return sb.toString();
    }

    private static void collect(File root, File dir, java.util.Map<String, File> out) {
        File[] fs = dir.listFiles(); if (fs == null) return;
        for (File f : fs) {
            if (f.isDirectory()) { collect(root, f, out); continue; }
            String rel = root.toURI().relativize(f.toURI()).getPath();
            if (rel.equals("pack.json") || rel.equals(".ready") || rel.contains("..")) continue;
            out.put(rel, f);
        }
    }

    public static void build(File makerApk, File outApk, File workDir, String giftJs, String label, String newPackage,
                             int appNameResId, int giftLabelResId, PrivateKey key, X509Certificate cert) throws Exception {
        build(makerApk, outApk, workDir, giftJs, label, newPackage, appNameResId, giftLabelResId, key, cert, null);
    }

    /** overlayWww: the maker's live update folder (ota/current). Its files replace or join assets/www/ so a new gift
        starts on the newest version the maker is running. */
    public static void build(File makerApk, File outApk, File workDir, String giftJs, String label, String newPackage,
                             int appNameResId, int giftLabelResId, PrivateKey key, X509Certificate cert, File overlayWww) throws Exception {
        java.util.Map<String, File> overlay = new java.util.TreeMap<>();
        if (overlayWww != null && overlayWww.isDirectory()) collect(overlayWww, overlayWww, overlay);
        if (newPackage.length() != MAKER_PACKAGE.length()) throw new IllegalArgumentException("package length");
        File unsigned = new File(workDir, "gift-unsigned.apk");
        try (ZipFile in = new ZipFile(makerApk);
             CountingOut counter = new CountingOut(new FileOutputStream(unsigned));
             ZipOutputStream zos = new ZipOutputStream(counter)) {
            boolean wroteGift = false;
            Enumeration<? extends ZipEntry> en = in.entries();
            while (en.hasMoreElements()) {
                ZipEntry e = en.nextElement();
                String name = e.getName();
                if (name.startsWith("META-INF/") && (name.endsWith(".SF") || name.endsWith(".RSA") || name.endsWith(".EC")
                        || name.endsWith(".DSA") || name.equals("META-INF/MANIFEST.MF"))) continue;
                // Speech models are far too big to hold in memory: copy them straight across, unchanged.
                if (e.getSize() > 8_000_000L && !name.equals("resources.arsc")) { copyBig(in, e, zos, counter); continue; }
                byte[] data;
                File ov = name.startsWith("assets/www/") ? overlay.remove(name.substring(11)) : null;
                if (ov != null && !name.equals(GIFT_JS)) data = readFile(ov);
                else try (InputStream is = in.getInputStream(e)) { data = readAll(is); }
                if (name.equals("AndroidManifest.xml")) {
                    data = patchManifest(data, newPackage, appNameResId, giftLabelResId);
                } else if (name.equals("resources.arsc")) {
                    data = patchLabel(data, label);
                    replaceAll(data, MAKER_PACKAGE.getBytes(StandardCharsets.UTF_16LE), newPackage.getBytes(StandardCharsets.UTF_16LE));
                } else if (name.equals(GIFT_JS)) {
                    data = giftJs.getBytes(StandardCharsets.UTF_8);
                    wroteGift = true;
                }
                boolean store = e.getMethod() == ZipEntry.STORED || name.equals("resources.arsc");
                put(zos, counter, name, data, store);
            }
            for (java.util.Map.Entry<String, File> o : overlay.entrySet()) {
                if (o.getKey().equals("gift.js")) continue;
                put(zos, counter, "assets/www/" + o.getKey(), readFile(o.getValue()), false);
            }
            if (!wroteGift) put(zos, counter, GIFT_JS, giftJs.getBytes(StandardCharsets.UTF_8), true);
        }
        ApkSigner.SignerConfig sc = new ApkSigner.SignerConfig.Builder("GIFT", key, Collections.singletonList(cert)).build();
        new ApkSigner.Builder(Collections.singletonList(sc))
                .setInputApk(unsigned).setOutputApk(outApk)
                .setMinSdkVersion(24)
                .setV1SigningEnabled(true).setV2SigningEnabled(true).setV3SigningEnabled(false)
                .setCreatedBy("67Games")
                .build().sign();
        //noinspection ResultOfMethodCallIgnored
        unsigned.delete();
    }

    /**
     * The iPhone version: the same pages as a website folder (zip) with her profile baked in,
     * plus what iOS needs to add it to the Home Screen and run it offline.
     */
    public static void buildWeb(File makerApk, File outZip, String giftJs, String title) throws Exception {
        String prefix = "assets/www/";
        java.util.List<String> files = new java.util.ArrayList<>();
        String esc = title.replace("&", "&amp;").replace("\"", "&quot;").replace("<", "&lt;");
        String head = "<meta name=\"apple-mobile-web-app-capable\" content=\"yes\">"
                + "<meta name=\"mobile-web-app-capable\" content=\"yes\">"
                + "<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black-translucent\">"
                + "<meta name=\"apple-mobile-web-app-title\" content=\"" + esc + "\">"
                + "<meta name=\"robots\" content=\"noindex,nofollow\">"
                + "<link rel=\"apple-touch-icon\" href=\"icon-180.png\">"
                + "<link rel=\"manifest\" href=\"manifest.webmanifest\">";
        try (ZipFile in = new ZipFile(makerApk); ZipOutputStream zos = new ZipOutputStream(new FileOutputStream(outZip))) {
            Enumeration<? extends ZipEntry> en = in.entries();
            boolean wroteGift = false;
            while (en.hasMoreElements()) {
                ZipEntry e = en.nextElement();
                String name = e.getName();
                if (!name.startsWith(prefix) || e.isDirectory()) continue;
                String rel = name.substring(prefix.length());
                byte[] data;
                try (InputStream is = in.getInputStream(e)) { data = readAll(is); }
                if (rel.equals("gift.js")) { data = (giftJs + "window.GIFT_WEB = true;\n").getBytes(StandardCharsets.UTF_8); wroteGift = true; }
                else if (rel.endsWith(".html")) {
                    String h = new String(data, StandardCharsets.UTF_8);
                    int i = h.indexOf("<head>");
                    if (i >= 0) h = h.substring(0, i + 6) + "\n" + head + h.substring(i + 6);
                    data = h.getBytes(StandardCharsets.UTF_8);
                }
                webPut(zos, rel, data); files.add(rel);
            }
            if (!wroteGift) { webPut(zos, "gift.js", (giftJs + "window.GIFT_WEB = true;\n").getBytes(StandardCharsets.UTF_8)); files.add("gift.js"); }
            String jt = title.replace("\\", "\\\\").replace("\"", "\\\"");
            webPut(zos, "manifest.webmanifest", ("{\"name\":\"" + jt + "\",\"short_name\":\"" + jt + "\",\"start_url\":\"index.html\",\"scope\":\"./\",\"display\":\"standalone\",\"orientation\":\"portrait\","
                    + "\"background_color\":\"#2a2a2a\",\"theme_color\":\"#2a2a2a\",\"icons\":[{\"src\":\"icon-180.png\",\"sizes\":\"180x180\",\"type\":\"image/png\"},{\"src\":\"icon-512.png\",\"sizes\":\"512x512\",\"type\":\"image/png\"}]}").getBytes(StandardCharsets.UTF_8));
            webPut(zos, "robots.txt", "User-agent: *\nDisallow: /\n".getBytes(StandardCharsets.UTF_8));
            StringBuilder list = new StringBuilder("['./'");
            for (String f : files) list.append(",'").append(f.replace("'", "\\'")).append("'");
            list.append("]");
            String sw = "/* Keeps the whole app on her phone so it works offline. */\n"
                    + "var V='mfh-" + Long.toString(System.currentTimeMillis(), 36) + "',FILES=" + list + ";\n"
                    + "self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(FILES.map(function(f){return c.add(f).catch(function(){});}));}).then(function(){return self.skipWaiting();}));});\n"
                    + "self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});\n"
                    + "self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||fetch(e.request).then(function(n){var c=n.clone();caches.open(V).then(function(x){x.put(e.request,c);});return n;});}));});\n";
            webPut(zos, "sw.js", sw.getBytes(StandardCharsets.UTF_8));
        }
    }

    private static void webPut(ZipOutputStream zos, String name, byte[] data) throws IOException {
        ZipEntry z = new ZipEntry(name); z.setTime(System.currentTimeMillis());
        zos.putNextEntry(z); zos.write(data); zos.closeEntry();
    }

    /** Swap the package name (and names built from it) and point the app label at the reserved label string. */
    static byte[] patchManifest(byte[] axml, String newPackage, int appNameResId, int giftLabelResId) {
        int n = replaceAll(axml, MAKER_PACKAGE.getBytes(StandardCharsets.UTF_16LE), newPackage.getBytes(StandardCharsets.UTF_16LE));
        n += replaceAll(axml, MAKER_PACKAGE.getBytes(StandardCharsets.UTF_8), newPackage.getBytes(StandardCharsets.UTF_8));
        if (n == 0) throw new IllegalStateException("package name not found in manifest");
        // Res_value { size=8, res0=0, dataType=TYPE_REFERENCE(1), data=resId }
        byte[] from = resValue(appNameResId), to = resValue(giftLabelResId);
        if (replaceAll(axml, from, to) == 0) throw new IllegalStateException("label reference not found in manifest");
        return axml;
    }

    private static byte[] resValue(int id) {
        return new byte[]{8, 0, 0, 1, (byte) id, (byte) (id >>> 8), (byte) (id >>> 16), (byte) (id >>> 24)};
    }

    /** Write the label into the reserved string-pool slot, keeping every offset in the table unchanged. */
    static byte[] patchLabel(byte[] arsc, String label) {
        byte[] slot8 = LABEL_SLOT.getBytes(StandardCharsets.UTF_8);
        int at = indexOf(arsc, slot8, 0);
        if (at >= 2 && (arsc[at - 1] & 0xff) == slot8.length && (arsc[at - 2] & 0xff) == LABEL_SLOT.length()) {
            byte[] lb = fitUtf8(label, slot8.length);
            int units = cesuUnits(lb);
            arsc[at - 2] = (byte) units;
            arsc[at - 1] = (byte) lb.length;
            for (int i = 0; i <= slot8.length; i++) arsc[at + i] = i < lb.length ? lb[i] : 0;
            return arsc;
        }
        byte[] slot16 = LABEL_SLOT.getBytes(StandardCharsets.UTF_16LE);
        at = indexOf(arsc, slot16, 0);
        if (at >= 2) {
            String fitted = label.length() > LABEL_SLOT.length() ? label.substring(0, LABEL_SLOT.length()) : label;
            byte[] lb = fitted.getBytes(StandardCharsets.UTF_16LE);
            arsc[at - 2] = (byte) fitted.length();
            arsc[at - 1] = 0;
            for (int i = 0; i < slot16.length + 2; i++) arsc[at + i] = i < lb.length ? lb[i] : 0;
            return arsc;
        }
        throw new IllegalStateException("label slot not found");
    }

    /** UTF-8 the way aapt2 writes it: each UTF-16 unit on its own (surrogates as 3-byte sequences). */
    private static byte[] fitUtf8(String s, int max) {
        while (true) {
            byte[] b = cesu8(s);
            if (b.length <= max) return b;
            s = s.substring(0, Character.isLowSurrogate(s.charAt(s.length() - 1)) ? s.length() - 2 : s.length() - 1);
        }
    }

    private static int cesuUnits(byte[] b) { int n = 0; for (byte x : b) if ((x & 0xC0) != 0x80) n++; return n; }

    static byte[] cesu8(String s) {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c != 0 && c < 0x80) o.write(c);
            else if (c < 0x800) { o.write(0xC0 | (c >> 6)); o.write(0x80 | (c & 0x3F)); }
            else { o.write(0xE0 | (c >> 12)); o.write(0x80 | ((c >> 6) & 0x3F)); o.write(0x80 | (c & 0x3F)); }
        }
        return o.toByteArray();
    }

    static int replaceAll(byte[] data, byte[] from, byte[] to) {
        int count = 0, i = 0;
        while ((i = indexOf(data, from, i)) >= 0) { System.arraycopy(to, 0, data, i, to.length); i += from.length; count++; }
        return count;
    }

    static int indexOf(byte[] data, byte[] pat, int start) {
        outer:
        for (int i = start; i <= data.length - pat.length; i++) {
            for (int j = 0; j < pat.length; j++) if (data[i + j] != pat[j]) continue outer;
            return i;
        }
        return -1;
    }

    private static void put(ZipOutputStream zos, CountingOut counter, String name, byte[] data, boolean store) throws IOException {
        ZipEntry ze = new ZipEntry(name);
        ze.setTime(315532800000L);
        if (store) {
            CRC32 crc = new CRC32(); crc.update(data);
            ze.setMethod(ZipEntry.STORED); ze.setSize(data.length); ze.setCompressedSize(data.length); ze.setCrc(crc.getValue());
            // Align stored data to 4 bytes (resources.arsc must be aligned on Android 11+). apksig keeps or redoes this.
            long dataStart = counter.count + 30 + name.getBytes(StandardCharsets.UTF_8).length;
            int pad = (int) ((4 - (dataStart % 4)) % 4);
            if (pad > 0) ze.setExtra(alignExtra(pad));
        } else {
            ze.setMethod(ZipEntry.DEFLATED);
        }
        zos.putNextEntry(ze);
        zos.write(data);
        zos.closeEntry();
    }

    private static void copyBig(ZipFile in, ZipEntry e, ZipOutputStream zos, CountingOut counter) throws IOException {
        ZipEntry ze = new ZipEntry(e.getName());
        ze.setTime(315532800000L);
        if (e.getMethod() == ZipEntry.STORED) {
            ze.setMethod(ZipEntry.STORED); ze.setSize(e.getSize()); ze.setCompressedSize(e.getSize()); ze.setCrc(e.getCrc());
            int pad = (int) ((4 - ((counter.count + 30 + e.getName().getBytes(StandardCharsets.UTF_8).length) % 4)) % 4);
            if (pad > 0) ze.setExtra(alignExtra(pad));
        } else ze.setMethod(ZipEntry.DEFLATED);
        zos.putNextEntry(ze);
        try (InputStream is = in.getInputStream(e)) { byte[] buf = new byte[65536]; int r; while ((r = is.read(buf)) > 0) zos.write(buf, 0, r); }
        zos.closeEntry();
    }

    /** An extra field of exactly `pad` bytes, or pad+4 when an extra field must hold its 4-byte header. */
    private static byte[] alignExtra(int pad) {
        int len = pad < 4 ? pad + 4 : pad;
        byte[] x = new byte[len];
        // header id 0xD935 (Android alignment), data size = len - 4
        x[0] = (byte) 0x35; x[1] = (byte) 0xD9; x[2] = (byte) (len - 4); x[3] = 0;
        return x;
    }

    static byte[] readAll(InputStream is) throws IOException {
        ByteArrayOutputStream bo = new ByteArrayOutputStream(Math.max(1024, is.available()));
        byte[] buf = new byte[65536]; int r;
        while ((r = is.read(buf)) > 0) bo.write(buf, 0, r);
        return bo.toByteArray();
    }

    static final class CountingOut extends OutputStream {
        final OutputStream out; long count;
        CountingOut(OutputStream o) { out = o; }
        @Override public void write(int b) throws IOException { out.write(b); count++; }
        @Override public void write(byte[] b, int off, int len) throws IOException { out.write(b, off, len); count += len; }
        @Override public void flush() throws IOException { out.flush(); }
        @Override public void close() throws IOException { out.close(); }
    }

    /* ---------------- the phone's own signing key ---------------- */

    public static final class Key {
        public final PrivateKey key; public final X509Certificate cert;
        Key(PrivateKey k, X509Certificate c) { key = k; cert = c; }
    }

    /** Load the gift-signing key from dir, or make one (RSA 2048, self-signed, ~100 years) the first time. */
    public static Key loadOrCreateKey(File dir) throws Exception {
        File kf = new File(dir, "gift_key.pk8"), cf = new File(dir, "gift_cert.der");
        CertificateFactory cfac = CertificateFactory.getInstance("X.509");
        if (kf.exists() && cf.exists()) {
            PrivateKey k = KeyFactory.getInstance("RSA").generatePrivate(new PKCS8EncodedKeySpec(readFile(kf)));
            X509Certificate c;
            try (InputStream is = new FileInputStream(cf)) { c = (X509Certificate) cfac.generateCertificate(is); }
            return new Key(k, c);
        }
        KeyPairGenerator g = KeyPairGenerator.getInstance("RSA");
        g.initialize(2048, new SecureRandom());
        KeyPair kp = g.generateKeyPair();
        byte[] der = selfSignedCert(kp, "67Games gift");
        X509Certificate c = (X509Certificate) cfac.generateCertificate(new java.io.ByteArrayInputStream(der));
        writeFile(kf, kp.getPrivate().getEncoded());
        writeFile(cf, der);
        return new Key(kp.getPrivate(), c);
    }

    private static byte[] readFile(File f) throws IOException { try (InputStream is = new FileInputStream(f)) { return readAll(is); } }
    private static void writeFile(File f, byte[] b) throws IOException { try (OutputStream o = new FileOutputStream(f)) { o.write(b); } }

    /** Minimal DER X.509 v1 certificate, SHA256withRSA, CN=name, valid from yesterday for 100 years. */
    static byte[] selfSignedCert(KeyPair kp, String cn) throws Exception {
        byte[] algId = seq(oid(new int[]{1, 2, 840, 113549, 1, 1, 11}), new byte[]{5, 0});
        byte[] name = seq(set(seq(oid(new int[]{2, 5, 4, 3}), tlv(0x0c, cn.getBytes(StandardCharsets.UTF_8)))));
        long now = System.currentTimeMillis();
        byte[] validity = seq(genTime(new Date(now - 86400000L)), genTime(new Date(now + 36500L * 86400000L)));
        byte[] serial = tlv(0x02, new BigInteger(63, new SecureRandom()).add(BigInteger.ONE).toByteArray());
        byte[] tbs = seq(serial, algId, name, validity, name, kp.getPublic().getEncoded());
        Signature s = Signature.getInstance("SHA256withRSA");
        s.initSign(kp.getPrivate()); s.update(tbs);
        byte[] sig = s.sign();
        byte[] bits = new byte[sig.length + 1]; System.arraycopy(sig, 0, bits, 1, sig.length);
        return seq(tbs, algId, tlv(0x03, bits));
    }

    private static byte[] genTime(Date d) {
        SimpleDateFormat f = new SimpleDateFormat("yyyyMMddHHmmss'Z'", Locale.ROOT);
        f.setTimeZone(TimeZone.getTimeZone("UTC"));
        return tlv(0x18, f.format(d).getBytes(StandardCharsets.US_ASCII));
    }

    private static byte[] oid(int[] p) {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        b.write(p[0] * 40 + p[1]);
        for (int i = 2; i < p.length; i++) {
            int v = p[i]; byte[] tmp = new byte[5]; int n = 0;
            do { tmp[n++] = (byte) (v & 0x7f); v >>>= 7; } while (v != 0);
            for (int j = n - 1; j >= 0; j--) b.write(tmp[j] | (j > 0 ? 0x80 : 0));
        }
        return tlv(0x06, b.toByteArray());
    }

    private static byte[] seq(byte[]... parts) { return tlv(0x30, concat(parts)); }
    private static byte[] set(byte[]... parts) { return tlv(0x31, concat(parts)); }

    private static byte[] concat(byte[]... parts) {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        for (byte[] p : parts) b.write(p, 0, p.length);
        return b.toByteArray();
    }

    private static byte[] tlv(int tag, byte[] v) {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        b.write(tag);
        int len = v.length;
        if (len < 128) b.write(len);
        else if (len < 256) { b.write(0x81); b.write(len); }
        else if (len < 65536) { b.write(0x82); b.write(len >> 8); b.write(len); }
        else { b.write(0x83); b.write(len >> 16); b.write(len >> 8); b.write(len); }
        b.write(v, 0, v.length);
        return b.toByteArray();
    }
}
