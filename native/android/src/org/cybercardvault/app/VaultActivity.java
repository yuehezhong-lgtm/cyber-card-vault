package org.cybercardvault.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Collections;

/** A privileged offline origin only serves files packaged in this APK. */
public final class VaultActivity extends Activity implements SensorEventListener {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String PATH = "/assets/www/";
    private static final String HOME = "https://" + HOST + PATH + "index.html";
    private WebView view;
    private SensorManager sensors;
    private Sensor rotation;
    private boolean wantsMotion, resumed, observing, waitingForBack;
    private long lastSample;
    private final float[] matrix = new float[9], angles = new float[3];

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        int background = Color.rgb(9, 9, 11);
        getWindow().setStatusBarColor(background);
        getWindow().setNavigationBarColor(background);
        sensors = (SensorManager) getSystemService(SENSOR_SERVICE);
        rotation = sensors.getDefaultSensor(Sensor.TYPE_GAME_ROTATION_VECTOR);
        if (rotation == null) rotation = sensors.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR);
        view = new WebView(this);
        view.setBackgroundColor(background);
        view.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        WebSettings settings = view.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        view.addJavascriptInterface(new MotionControl(), "CyberVaultMotion");
        view.setWebViewClient(new LocalClient());
        setContentView(view);
        if (android.os.Build.VERSION.SDK_INT >= 33) registerBackGesture();
        String prior = state == null ? null : state.getString("vaultPage");
        view.loadUrl(prior != null && prior.startsWith(HOME + "#") ? prior : HOME);
    }

    private boolean isLocal(Uri url) {
        return "https".equals(url.getScheme()) && HOST.equals(url.getHost()) && url.getPort() == -1;
    }

    private final class LocalClient extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView browser, WebResourceRequest request) {
            Uri uri = request.getUrl();
            String path = uri.getPath();
            if (isLocal(uri) && path != null && path.startsWith(PATH) && "GET".equals(request.getMethod())) {
                String name = path.substring(PATH.length());
                if (name.matches("[a-zA-Z0-9][a-zA-Z0-9._-]*")) {
                    try {
                        InputStream bytes = getAssets().open("www/" + name);
                        String type = name.endsWith(".html") ? "text/html" : name.endsWith(".png") ? "image/png" :
                            name.endsWith(".svg") ? "image/svg+xml" : name.endsWith(".webmanifest") ?
                            "application/manifest+json" : name.endsWith(".js") ? "application/javascript" : "text/plain";
                        return new WebResourceResponse(type, type.equals("image/png") ? null : "UTF-8", bytes);
                    } catch (IOException absent) { /* Serve an explicit missing response. */ }
                }
            }
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
        }

        @Override public boolean shouldOverrideUrlLoading(WebView browser, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (isLocal(uri)) return false;
            if (request.isForMainFrame() && request.hasGesture() &&
                    ("https".equals(uri.getScheme()) || "http".equals(uri.getScheme()))) {
                try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); } catch (ActivityNotFoundException ignored) {}
            }
            return true;
        }
    }

    public final class MotionControl {
        @JavascriptInterface public boolean available() { return rotation != null; }
        @JavascriptInterface public void setEnabled(final boolean enabled) {
            runOnUiThread(() -> { wantsMotion = enabled; updateSensors(); });
        }
    }

    private void updateSensors() {
        boolean next = resumed && wantsMotion && rotation != null;
        if (next == observing) return;
        if (next) {
            lastSample = 0;
            observing = sensors.registerListener(this, rotation, SensorManager.SENSOR_DELAY_GAME);
        } else {
            sensors.unregisterListener(this);
            observing = false;
        }
    }

    @Override public void onSensorChanged(SensorEvent event) {
        if (!observing || view == null || event.timestamp - lastSample < 32000000L) return;
        lastSample = event.timestamp;
        SensorManager.getRotationMatrixFromVector(matrix, event.values);
        SensorManager.getOrientation(matrix, angles);
        double beta = -Math.toDegrees(angles[1]), gamma = Math.toDegrees(angles[2]);
        view.evaluateJavascript("window.dispatchEvent(new CustomEvent('vault:tilt',{detail:{beta:" +
            beta + ",gamma:" + gamma + "}}))", null);
    }
    @Override public void onAccuracyChanged(Sensor sensor, int accuracy) {}
    @Override public void onResume() {
        super.onResume(); resumed = true; view.onResume(); updateSensors();
    }
    @Override public void onPause() {
        resumed = false; updateSensors(); view.onPause(); super.onPause();
    }
    @Override public void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out); out.putString("vaultPage", view.getUrl());
    }
    @android.annotation.TargetApi(33)
    private void registerBackGesture() {
        getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
            android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::requestVaultBack);
    }
    @Override public void onBackPressed() { requestVaultBack(); }
    private void requestVaultBack() {
        if (waitingForBack) return;
        waitingForBack = true;
        view.evaluateJavascript("window.dispatchEvent(new Event('vault:native-back',{cancelable:true}))",
            value -> { waitingForBack = false; if (!"false".equals(value) && !isFinishing()) finish(); });
    }
    @Override public void onDestroy() {
        wantsMotion = false; updateSensors();
        view.removeJavascriptInterface("CyberVaultMotion");
        ((android.view.ViewGroup)view.getParent()).removeView(view);
        view.destroy();
        view = null;
        super.onDestroy();
    }
}
