package com.rhodon.grimtarot2;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.webkit.MimeTypeMap;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.Locale;
import java.util.concurrent.atomic.AtomicBoolean;

public class MainActivity extends Activity {
    private LocalServer server;
    private int port = -1;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        server = new LocalServer(this);
        port = server.start();

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.parseColor("#0d0a08"));
        root.setGravity(Gravity.CENTER);
        int pad = dp(24);
        root.setPadding(pad, pad, pad, pad);

        TextView title = new TextView(this);
        title.setText("GrimTarot");
        title.setTextColor(Color.parseColor("#e8dcc8"));
        title.setTextSize(28);
        title.setGravity(Gravity.CENTER);
        root.addView(title);

        TextView sub = new TextView(this);
        sub.setText("Die App wird im Browser geöffnet.\n(Auf diesem Gerät ist die WebView-Renderer-Komponente vom System blockiert.)");
        sub.setTextColor(Color.parseColor("#b8a88a"));
        sub.setTextSize(14);
        sub.setGravity(Gravity.CENTER);
        sub.setPadding(0, dp(16), 0, dp(24));
        root.addView(sub);

        Button open = new Button(this);
        open.setText("Im Browser öffnen");
        open.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) { openBrowser(); }
        });
        root.addView(open);

        Button retry = new Button(this);
        retry.setText("Erneut versuchen");
        retry.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) { openBrowser(); }
        });
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lp.topMargin = dp(12);
        root.addView(retry, lp);

        setContentView(root);

        if (savedInstanceState == null) {
            openBrowser();
        }
    }

    private void openBrowser() {
        if (port <= 0) return;
        try {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("http://127.0.0.1:" + port + "/"));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
        } catch (ActivityNotFoundException ignored) {}
    }

    private int dp(int v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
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
