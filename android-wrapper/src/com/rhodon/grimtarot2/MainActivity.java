package com.rhodon.grimtarot2;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.MimeTypeMap;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.atomic.AtomicBoolean;

public class MainActivity extends Activity {
    private static final String APP_BASE = "https://app.local/";
    private WebView webView;
    private LocalServer server;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        server = new LocalServer(this);
        int port = server.start();

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#0d0a08"));

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setAllowFileAccessFromFileURLs(false);
        s.setAllowUniversalAccessFromFileURLs(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setDatabaseEnabled(true);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri != null && APP_BASE.startsWith(uri.getScheme() + "://" + uri.getHost() + "/")) return false;
                if (uri != null && "127.0.0.1".equals(uri.getHost())) return false;
                return openExternal(uri);
            }
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (url != null && (url.startsWith(APP_BASE) || url.startsWith("http://127.0.0.1:"))) return false;
                return openExternal(Uri.parse(url));
            }
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri == null) return null;
                if (!"app.local".equalsIgnoreCase(uri.getHost())) return null;
                if (!"https".equalsIgnoreCase(uri.getScheme())) return null;
                String path = uri.getPath();
                if (path == null || path.isEmpty() || "/".equals(path)) path = "/index.html";
                return serveAsset("www" + path);
            }
        });

        setContentView(webView);
        // Try local https asset interception first.
        webView.loadUrl(APP_BASE);

        // Fallback: if renderer is blocked on some devices, also open in browser via localhost server.
        // We post delayed check; if WebView is alive but page didn't paint, user can still use browser.
        webView.postDelayed(new Runnable() {
            @Override public void run() {
                // If webview has no title/progress sign of load, open browser fallback.
                // (On broken renderer devices the app looks dead; this gives a working path.)
                String title = webView.getTitle();
                if ((title == null || title.isEmpty() || "app.local".equals(title)) && port > 0) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("http://127.0.0.1:" + port + "/")));
                    } catch (ActivityNotFoundException ignored) {}
                }
            }
        }, 2500);
    }

    private WebResourceResponse serveAsset(String assetPath) {
        try {
            InputStream in = getAssets().open(assetPath, 0);
            String mime = guessMime(assetPath);
            Map<String, String> headers = new HashMap<String, String>();
            headers.put("Cache-Control", "no-store");
            if (isTextMime(mime)) {
                return new WebResourceResponse(mime, "utf-8", 200, "OK", headers, in);
            }
            return new WebResourceResponse(mime, null, 200, "OK", headers, in);
        } catch (IOException e) {
            if (!assetPath.contains(".")) {
                try {
                    InputStream in = getAssets().open("www/index.html", 0);
                    Map<String, String> headers = new HashMap<String, String>();
                    headers.put("Cache-Control", "no-store");
                    return new WebResourceResponse("text/html", "utf-8", 200, "OK", headers, in);
                } catch (IOException ignored) {}
            }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream("Not found".getBytes()));
        }
    }

    private boolean openExternal(Uri uri) {
        if (uri == null) return true;
        String scheme = uri.getScheme();
        if (scheme == null) return true;
        if ("http".equals(scheme) || "https".equals(scheme) || "mailto".equals(scheme) || "tel".equals(scheme)) {
            try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); } catch (ActivityNotFoundException ignored) {}
        }
        return true;
    }

    static boolean isTextMime(String mime) {
        return mime.startsWith("text/") || mime.equals("application/javascript") || mime.equals("application/json") || mime.equals("image/svg+xml") || mime.equals("application/manifest+json");
    }

    static String guessMime(String path) {
        String ext = "";
        int dot = path.lastIndexOf('.');
        if (dot >= 0 && dot < path.length() - 1) ext = path.substring(dot + 1).toLowerCase(Locale.US);
        if ("html".equals(ext) || "htm".equals(ext)) return "text/html";
        if ("js".equals(ext) || "mjs".equals(ext)) return "application/javascript";
        if ("css".equals(ext)) return "text/css";
        if ("json".equals(ext) || "map".equals(ext)) return "application/json";
        if ("webmanifest".equals(ext) || "manifest".equals(ext)) return "application/manifest+json";
        if ("png".equals(ext)) return "image/png";
        if ("jpg".equals(ext) || "jpeg".equals(ext)) return "image/jpeg";
        if ("svg".equals(ext)) return "image/svg+xml";
        if ("webp".equals(ext)) return "image/webp";
        if ("ico".equals(ext)) return "image/x-icon";
        if ("woff".equals(ext)) return "font/woff";
        if ("woff2".equals(ext)) return "font/woff2";
        if ("ttf".equals(ext)) return "font/ttf";
        String mime = MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
        return mime != null ? mime : "application/octet-stream";
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        if (server != null) server.stop();
        super.onDestroy();
    }

    static class LocalServer {
        private final Activity activity;
        private ServerSocket socket;
        private final AtomicBoolean running = new AtomicBoolean(false);
        LocalServer(Activity activity) { this.activity = activity; }
        int start() {
            try {
                socket = new ServerSocket(18765, 8, InetAddress.getByName("127.0.0.1"));
            } catch (IOException e) {
                try { socket = new ServerSocket(0, 8, InetAddress.getByName("127.0.0.1")); } catch (IOException e2) { return -1; }
            }
            running.set(true);
            Thread t = new Thread(new Runnable() { @Override public void run() { loop(); } }, "grimtarot-http");
            t.setDaemon(true);
            t.start();
            return socket.getLocalPort();
        }
        void stop() { running.set(false); try { if (socket != null) socket.close(); } catch (IOException ignored) {} }
        void loop() {
            while (running.get()) {
                try {
                    final Socket c = socket.accept();
                    Thread h = new Thread(new Runnable() { @Override public void run() { handle(c); } });
                    h.setDaemon(true);
                    h.start();
                } catch (IOException e) { if (!running.get()) break; }
            }
        }
        void handle(Socket c) {
            try {
                InputStream in = c.getInputStream();
                ByteArrayOutputStream req = new ByteArrayOutputStream();
                int b; int prev3=0,prev2=0,prev1=0;
                while ((b = in.read()) != -1) {
                    req.write(b);
                    if (prev3=='\r' && prev2=='\n' && prev1=='\r' && b=='\n') break;
                    prev3=prev2; prev2=prev1; prev1=b;
                    if (req.size() > 8192) break;
                }
                String line = req.toString("ISO-8859-1");
                String path = "/";
                String[] parts = line.split("\r\n")[0].split(" ");
                if (parts.length >= 2) path = parts[1];
                int q = path.indexOf('?'); if (q >= 0) path = path.substring(0,q);
                if (path == null || path.isEmpty() || "/".equals(path)) path = "/index.html";
                String assetPath = "www" + path;
                byte[] body;
                String mime;
                int status = 200;
                String statusText = "OK";
                try {
                    InputStream ain = activity.getAssets().open(assetPath, 0);
                    body = readAll(ain);
                    mime = guessMime(assetPath);
                } catch (IOException e) {
                    if (!assetPath.contains(".")) {
                        try {
                            InputStream ain = activity.getAssets().open("www/index.html", 0);
                            body = readAll(ain);
                            mime = "text/html";
                        } catch (IOException e2) {
                            body = "Not found".getBytes("UTF-8");
                            mime = "text/plain";
                            status = 404; statusText = "Not Found";
                        }
                    } else {
                        body = "Not found".getBytes("UTF-8");
                        mime = "text/plain";
                        status = 404; statusText = "Not Found";
                    }
                }
                OutputStream out = c.getOutputStream();
                String hdr = "HTTP/1.1 " + status + " " + statusText + "\r\n" +
                        "Content-Type: " + mime + (isTextMime(mime) ? "; charset=utf-8" : "") + "\r\n" +
                        "Content-Length: " + body.length + "\r\n" +
                        "Cache-Control: no-store\r\n" +
                        "Connection: close\r\n\r\n";
                out.write(hdr.getBytes("ISO-8859-1"));
                out.write(body);
                out.flush();
            } catch (Exception ignored) {
            } finally {
                try { c.close(); } catch (IOException ignored) {}
            }
        }
        static byte[] readAll(InputStream in) throws IOException {
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            byte[] buf = new byte[16384]; int n;
            while ((n = in.read(buf)) != -1) bos.write(buf, 0, n);
            in.close();
            return bos.toByteArray();
        }
    }
}
