package com.crayonsetpixels.bloom;

import android.app.Activity;
import android.content.pm.ApplicationInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.window.OnBackInvokedDispatcher;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

/** BLOOM en plein écran. Le jeu est lu dans l'application, rien ne passe par Internet. */
public class Jeu extends Activity {
    // Adresse inventée, servie par l'application. NE JAMAIS LA CHANGER : la partie des joueurs y est rattachée.
    private static final String HOTE = "bloom.crayonsetpixels.invalid";
    private static final String DEPART = "https://" + HOTE + "/index.html";

    // Le bouton retour d'Android : ferme la page ouverte, met en pause, et ne quitte que depuis l'écran titre.
    private static final String RETOUR = "(()=>{try{"
        + "if(!document.getElementById('intro')&&!page){"
        + "if(etat=='titre')return'quitte';"
        + "if(etat=='fin'){document.querySelector('#menu [data-page=carte]').click();return'ok'}}"
        + "(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape',bubbles:true,cancelable:true}));"
        + "return'ok'}catch(e){return'quitte'}})()";

    private WebView vue;
    private long arret;

    @Override protected void onCreate(Bundle etat) {
        super.onCreate(etat);
        WindowManager.LayoutParams p = getWindow().getAttributes();
        if (Build.VERSION.SDK_INT >= 30) p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS;
        else if (Build.VERSION.SDK_INT >= 28) p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        getWindow().setAttributes(p);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 33)
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::retour);
        ouvre();
    }

    private void ouvre() {
        vue = new WebView(this);
        vue.setBackgroundColor(Color.rgb(0x1d, 0x16, 0x50));
        vue.setOverScrollMode(View.OVER_SCROLL_NEVER);
        vue.setVerticalScrollBarEnabled(false);
        vue.setHorizontalScrollBarEnabled(false);
        WebSettings r = vue.getSettings();
        r.setJavaScriptEnabled(true);
        r.setDomStorageEnabled(true);
        r.setMediaPlaybackRequiresUserGesture(false);
        r.setAllowFileAccess(false);
        r.setAllowContentAccess(false);
        r.setSupportZoom(false);
        r.setTextZoom(100);
        r.setUserAgentString(r.getUserAgentString() + " BloomAndroid");
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        vue.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest q) { return sert(q.getUrl()); }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest q) { return !HOTE.equals(q.getUrl().getHost()); }
            // si Android arrête l'affichage pour libérer de la mémoire, on rouvre le jeu au lieu de planter
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                if (v != vue) return true;
                ((ViewGroup) v.getParent()).removeView(v);
                v.destroy();
                long maintenant = SystemClock.elapsedRealtime();
                boolean encore = arret > 0 && maintenant - arret < 30000;
                arret = maintenant;
                if (encore) { vue = null; finish(); } else ouvre(); // deux fois de suite : on ferme, plutôt que de tourner en boucle
                return true;
            }
        });
        setContentView(vue, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        vue.requestFocus();
        vue.loadUrl(DEPART);
        pleinEcran();
    }

    private WebResourceResponse sert(Uri u) {
        String chemin = u.getPath();
        if (HOTE.equals(u.getHost()) && chemin != null && !chemin.contains("..")) {
            if (chemin.equals("/")) chemin = "/index.html";
            try {
                Map<String, String> t = new HashMap<>();
                t.put("Cache-Control", "no-cache");
                String type = type(chemin);
                return new WebResourceResponse(type, type.startsWith("text/") ? "utf-8" : null, 200, "OK", t, getAssets().open("jeu" + chemin));
            } catch (IOException absent) { /* réponse 404 ci-dessous */ }
        }
        return new WebResourceResponse("text/plain", "utf-8", 404, "Absent", Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
    }

    private static String type(String c) {
        if (c.endsWith(".html")) return "text/html";
        if (c.endsWith(".css")) return "text/css";
        if (c.endsWith(".js")) return "text/javascript";
        if (c.endsWith(".png")) return "image/png";
        if (c.endsWith(".jpg")) return "image/jpeg";
        if (c.endsWith(".webp")) return "image/webp";
        if (c.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    private void retour() {
        if (vue != null) vue.evaluateJavascript(RETOUR, r -> { if (!"\"ok\"".equals(r)) moveTaskToBack(true); });
    }

    // Android 12 et avant ; au-delà, c'est le rappel enregistré dans onCreate
    @SuppressWarnings("deprecation") @Override public void onBackPressed() { retour(); }

    @SuppressWarnings("deprecation") private void pleinEcran() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c == null) return;
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            c.hide(WindowInsets.Type.systemBars());
        } else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override public void onWindowFocusChanged(boolean actif) { super.onWindowFocusChanged(actif); if (actif) pleinEcran(); }
    // le jeu se met en pause, coupe la musique et garde la partie dès qu'il n'est plus affiché
    @Override protected void onPause() { if (vue != null) vue.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); if (vue != null) vue.onResume(); }
    @Override protected void onDestroy() { if (vue != null) vue.destroy(); super.onDestroy(); }
}
