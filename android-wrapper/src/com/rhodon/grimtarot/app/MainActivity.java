package com.rhodon.grimtarot.app;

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
import android.webkit.WebChromeClient;
import android.webkit.ConsoleMessage;
import android.util.Log;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

public class MainActivity extends Activity {
    private static final String APP_BASE = "https://app.local/";
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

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
                if (uri != null && "app.local".equalsIgnoreCase(uri.getHost()) && "https".equalsIgnoreCase(uri.getScheme())) {
                    return false;
                }
                return openExternal(uri);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                if (url != null && url.startsWith(APP_BASE)) return false;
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
                String assetPath = "www" + path;
                Log.i("GrimTarot", "REQ " + assetPath);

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
                    Log.w("GrimTarot", "MISS " + assetPath + " : " + e);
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

            @Override
            public void onPageFinished(WebView view, String url) {
                Log.i("GrimTarot", "PAGE FINISHED " + url);
            }

            @Override
            public void onReceivedError(WebView view, int errorCode, String description, String failingUrl) {
                Log.e("GrimTarot", "ERR " + errorCode + " " + description + " " + failingUrl);
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
                Log.i("GrimTarotJS", consoleMessage.messageLevel() + " " + consoleMessage.message() + " @" + consoleMessage.sourceId() + ":" + consoleMessage.lineNumber());
                return true;
            }
        });

        setContentView(webView);
        if (savedInstanceState == null) {
            webView.loadUrl(APP_BASE);
        } else {
            webView.restoreState(savedInstanceState);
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
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) webView.saveState(outState);
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }
}
