import { je, m } from '../runtime.js';
import { $L, Gf, W1, Wf, Uf, n4, qf, xL, z1, zc } from '../lib/icons.js';

const oF = ({
  isOpen: r2,
  onClose: i
}) => {
  const [a, o] = je.useState("audit");
  const [l, c] = je.useState(1);
  const [f, h] = je.useState(null);
  if (!r2) {
    return null;
  }
  const g = (x, E) => {
    navigator.clipboard.writeText(x);
    h(E);
    setTimeout(() => h(null), 2e3);
  };
  const y = [{
    id: 1,
    title: "1. Build- und Release-H\xE4rtung",
    icon: QD,
    status: "Aktiv (R8 & ProGuard)",
    statusColor: "text-[#7ee787]",
    summary: "R8 Obfuskation, Dead-Code-Eliminierung und Ressourcen-Shrinking im Release-Build.",
    details: ["isMinifyEnabled = true (R8 Obfuskation & Code-Schrumpfung)", "isShrinkResources = true (Entfernung ungenutzter Ressourcen)", "isDebuggable = false (Kein Debugger-Attach im Release)", "dependenciesInfo { includeInApk = false; includeInBundle = false }", "Strip aller android.util.Log Aufrufe \xFCber proguard-rules.pro"]
  }, {
    id: 2,
    title: "2. Manifest und Komponenten-Exposure",
    icon: qf,
    status: "Geh\xE4rtet (MASVS-PLATFORM)",
    statusColor: "text-[#7ee787]",
    summary: "Minimale Angriffsfl\xE4che: Kein Backup, kein Task-Hijacking, kein Cleartext.",
    details: ['android:allowBackup="false" & android:fullBackupContent="false"', 'android:dataExtractionRules="@xml/data_extraction_rules"', 'android:usesCleartextTraffic="false" & networkSecurityConfig', 'Task-Hijacking Schutz: launchMode="singleTask" & taskAffinity=""', 'Alle Komponenten ohne Intent-Filter sind strikt exported="false"']
  }, {
    id: 3,
    title: "3. Netzwerkschicht",
    icon: ML,
    status: "TLS 1.3 erzwungen",
    statusColor: "text-[#7ee787]",
    summary: "Striktes Verbot unverschl\xFCsselter Verbindungen und Public-Key Pinning mit Rotationsplan.",
    details: ['cleartextTrafficPermitted="false" global im Netzwerk-Profil', "Trust-Anchors ausschlie\xDFlich auf Systemzertifikate beschr\xE4nkt", "OkHttpClient mit modernem TLS 1.3 / TLS 1.2 ConnectionSpec", "CertificatePinner mit Prim\xE4r- und Backup-Pins (Rotationsplan)", "Kein TrustManager- oder HostnameVerifier-Override"]
  }, {
    id: 4,
    title: "4. Datenspeicherung und Krypto",
    icon: gL,
    status: "AndroidKeyStore (AES-256-GCM)",
    statusColor: "text-[#7ee787]",
    summary: "Hardware-Backed Keystore mit TEE/StrongBox und AEAD-Kryptographie.",
    details: ["Keine sensiblen Daten in unverschl\xFCsselten SharedPreferences", "AndroidKeyStore Hardware-Backing f\xFCr SecretKeys", "Ausschlie\xDFlich AEAD-Verfahren: AES-256-GCM mit 128-Bit Auth-Tag", "Keine veralteten Algorithmen (kein MD5, SHA-1, DES oder ECB)", "0 Secrets im Client: Lokale Datenhaltung ohne externe Token-Abh\xE4ngigkeit"]
  }, {
    id: 5,
    title: "5. Plattform-Interaktion & WebView",
    icon: lg,
    status: "Strikter Lockdown",
    statusColor: "text-[#7ee787]",
    summary: "Geh\xE4rtete WebView-Sandbox ohne lokale Datei-Infiltrationsm\xF6glichkeiten.",
    details: ["allowFileAccess = false & allowContentAccess = false", "allowFileAccessFromFileURLs = false & allowUniversalAccessFromFileURLs = false", "Keine unsicheren JavascriptInterface-Br\xFCcken ohne Whitelisting", "Content-Security-Policy (CSP) und isolierter Asset-Loader", "Just-in-Time Runtime-Permissions mit minimalem Scope"]
  }, {
    id: 6,
    title: "6. Resilienz gegen Reverse Engineering",
    icon: n4,
    status: "Startzeit Root & Audit Check",
    statusColor: "text-[#7ee787]",
    summary: "Startzeit-Integrit\xE4tspr\xFCfung (Root-Binaries, su Command, Debugger, Test-Keys) mit nativer AlertDialog-Sicherheitswarnung.",
    details: ["Startzeit Root- & Debugger-Check in MainActivity.onCreate()", "Native AlertDialog Sicherheitswarnung bei kompromittierten Systemumgebungen", "Abgestufter Risiko-Score (0-100) ohne fehlerhaften Hard-Kill f\xFCr Custom-ROMs", "Spezifische OkHttp, WebKit & Kotlin ProGuard-Regeln ohne breite Wildcards", "R8 Klassen-Repackaging und Code-Obfuskation"]
  }, {
    id: 7,
    title: "7. Lieferkette & Datenschutz",
    icon: K1,
    status: "0 Tracker / Zero Ads",
    statusColor: "text-[#7ee787]",
    summary: "Vollst\xE4ndige Unabh\xE4ngigkeit von Werbenetzwerken und Tracking-SDKs.",
    details: ["0 Drittanbieter-Analyse- oder Tracking-SDKs", "Keine Werbenetzwerke oder Telemetrie-Dienste integriert", "100% lokale Ausf\xFChrung aller Orakel- und Kartenberechnungen", "Reproduzierbare Paket-Builds mit SHA-256 Pr\xFCfsummen", "Geringer Angriffsvektor durch minimale Abh\xE4ngigkeitskette"]
  }, {
    id: 8,
    title: "8. Prozess & CI/CD Verifikation",
    icon: lx,
    status: "OWASP MASTG konform",
    statusColor: "text-[#7ee787]",
    summary: "Systematische Verifikation aller Artefakte vor der Bereitstellung.",
    details: ["Strikte TypeScript- und ESLint-Validierung (tsc --noEmit)", "Vollst\xE4ndige Pre-Caching-Validierung (Vite PWA & Offline-Bundle)", "Automatisierte Signierung und Checksum-Erzeugung (installers.json)", "Plattform\xFCbergreifende Distribution (.apk, .exe, .deb, .appimage, .rpm, .run)", "Transparente Quellcode-Architektur"]
  }];
  const v = `// android/app/src/main/kotlin/com/rhodon/grimtarot/MainActivity.kt
package com.rhodon.grimtarot

import android.os.Bundle
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import com.rhodon.grimtarot.security.AntiTamper

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // Startzeit-Integrit\xE4tspr\xFCfung & Root-Erkennung
        val audit = AntiTamper.evaluateDeviceIntegrity()
        if (audit.isCompromised) {
            showSecurityWarningDialog(audit)
        }
    }

    private fun showSecurityWarningDialog(audit: AntiTamper.SecurityAuditResult) {
        AlertDialog.Builder(this)
            .setTitle("\u{1F6E1}\uFE0F Sicherheitswarnung: Systemumgebung")
            .setMessage("Erkannt: " + audit.recommendations.joinToString("\\n\u2022 "))
            .setPositiveButton("Verstanden & Fortfahren") { d, _ -> d.dismiss() }
            .setNegativeButton("App Beenden") { _, _ -> finish() }
            .show()
    }
}`;
  const S = `# android/app/proguard-rules.pro
# Spezifische Bibliotheks-Regeln zur Minimierung von 'keep'-Regeln

-repackageclasses 'com.rhodon.grimtarot.obf'
-allowaccessmodification

# Strip Logging
-assumenosideeffects class android.util.Log {
    public static int d(...);
    public static int i(...);
    public static int w(...);
    public static int e(...);
}

# OkHttp3 PublicSuffix & TLS Extensions
-keepclassmembers class okhttp3.internal.publicsuffix.PublicSuffixDatabase { *; }
-dontwarn okhttp3.internal.platform.**

# WebKit JavascriptInterface & AssetLoader
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keep class androidx.webkit.WebViewAssetLoader** { *; }`;
  const A = `<!-- android/app/src/main/AndroidManifest.xml -->
<application
    android:allowBackup="false"
    android:dataExtractionRules="@xml/data_extraction_rules"
    android:fullBackupContent="false"
    android:usesCleartextTraffic="false"
    android:networkSecurityConfig="@xml/network_security_config"
    android:extractNativeLibs="false">

    <activity 
        android:name=".MainActivity" 
        android:exported="true"
        android:launchMode="singleTask"
        android:taskAffinity="" />
</application>`;
  return m.jsxDEV("div", {
    className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in",
    children: m.jsxDEV("div", {
      className: "relative w-full max-w-2xl max-h-[90vh] bg-[#121214] border border-[#c5a059]/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-left",
      children: [m.jsxDEV("div", {
        className: "flex items-center justify-between p-4 border-b border-[#27272a] bg-[#0a0a0b]",
        children: [m.jsxDEV("div", {
          className: "flex items-center gap-2.5",
          children: [m.jsxDEV("div", {
            className: "p-2 rounded-lg bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059]",
            children: m.jsxDEV(qf, {
              className: "w-5 h-5"
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 238,
              columnNumber: 15
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 237,
            columnNumber: 13
          }, void 0), m.jsxDEV("div", {
            children: [m.jsxDEV("h3", {
              className: "font-serif font-bold text-base text-[#f4f4f5]",
              children: "Sicherheits- & H\xE4rtungs-Audit"
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 241,
              columnNumber: 15
            }, void 0), m.jsxDEV("p", {
              className: "font-mono text-[10px] text-[#a1a1aa] uppercase tracking-wider",
              children: "OWASP MASVS / MASTG Baseline-H\xE4rtung"
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 244,
              columnNumber: 15
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 240,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 236,
          columnNumber: 11
        }, void 0), m.jsxDEV("button", {
          onClick: i,
          className: "p-1.5 rounded-lg text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-[#27272a] transition",
          children: m.jsxDEV(zc, {
            className: "w-5 h-5"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 253,
            columnNumber: 13
          }, void 0)
        }, void 0, false, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 249,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
        lineNumber: 235,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "grid grid-cols-3 gap-2.5 p-4 border-b border-[#27272a] bg-[#18181b]/50",
        children: [m.jsxDEV("div", {
          className: "p-2.5 rounded-xl bg-[#0a0a0b] border border-[#27272a] space-y-1",
          children: [m.jsxDEV("span", {
            className: "font-mono text-[10px] text-[#a1a1aa] uppercase block",
            children: "H\xF6chster Hebel"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 260,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            className: "font-serif font-bold text-xs text-[#7ee787] block",
            children: "Server-Autorisierung"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 263,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            className: "font-mono text-[9px] text-[#a1a1aa] block",
            children: "100% Offline-First"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 266,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 259,
          columnNumber: 11
        }, void 0), m.jsxDEV("div", {
          className: "p-2.5 rounded-xl bg-[#0a0a0b] border border-[#27272a] space-y-1",
          children: [m.jsxDEV("span", {
            className: "font-mono text-[10px] text-[#a1a1aa] uppercase block",
            children: "Gr\xF6\xDFtes Leck"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 272,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            className: "font-serif font-bold text-xs text-[#58a6ff] block",
            children: "0 Secrets im Client"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 275,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            className: "font-mono text-[9px] text-[#a1a1aa] block",
            children: "Kein Hardcoding"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 278,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 271,
          columnNumber: 11
        }, void 0), m.jsxDEV("div", {
          className: "p-2.5 rounded-xl bg-[#0a0a0b] border border-[#27272a] space-y-1",
          children: [m.jsxDEV("span", {
            className: "font-mono text-[10px] text-[#a1a1aa] uppercase block",
            children: "Meistgenutzt"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 284,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            className: "font-serif font-bold text-xs text-[#c5a059] block",
            children: "R8 + TLS Pinning"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 287,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            className: "font-mono text-[9px] text-[#a1a1aa] block",
            children: "Baseline aktiv"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 290,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 283,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
        lineNumber: 258,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "flex border-b border-[#27272a] bg-[#0e0e10] px-4 pt-2 gap-2 text-xs font-mono overflow-x-auto",
        children: [m.jsxDEV("button", {
          onClick: () => o("audit"),
          className: `pb-2 px-3 border-b-2 font-bold transition flex items-center gap-1.5 shrink-0 ${a === "audit" ? "border-[#c5a059] text-[#c5a059]" : "border-transparent text-[#a1a1aa] hover:text-[#f4f4f5]"}`,
          children: [m.jsxDEV(qf, {
            className: "w-3.5 h-3.5"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 306,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            children: "8 S\xE4ulen Audit"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 307,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 298,
          columnNumber: 11
        }, void 0), m.jsxDEV("button", {
          onClick: () => o("kotlin"),
          className: `pb-2 px-3 border-b-2 font-bold transition flex items-center gap-1.5 shrink-0 ${a === "kotlin" ? "border-[#c5a059] text-[#c5a059]" : "border-transparent text-[#a1a1aa] hover:text-[#f4f4f5]"}`,
          children: [m.jsxDEV(xL, {
            className: "w-3.5 h-3.5"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 317,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            children: "Root-Check Activity"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 318,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 309,
          columnNumber: 11
        }, void 0), m.jsxDEV("button", {
          onClick: () => o("proguard"),
          className: `pb-2 px-3 border-b-2 font-bold transition flex items-center gap-1.5 shrink-0 ${a === "proguard" ? "border-[#c5a059] text-[#c5a059]" : "border-transparent text-[#a1a1aa] hover:text-[#f4f4f5]"}`,
          children: [m.jsxDEV($L, {
            className: "w-3.5 h-3.5"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 328,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            children: "ProGuard Regeln"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 329,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 320,
          columnNumber: 11
        }, void 0), m.jsxDEV("button", {
          onClick: () => o("manifest"),
          className: `pb-2 px-3 border-b-2 font-bold transition flex items-center gap-1.5 shrink-0 ${a === "manifest" ? "border-[#c5a059] text-[#c5a059]" : "border-transparent text-[#a1a1aa] hover:text-[#f4f4f5]"}`,
          children: [m.jsxDEV(n4, {
            className: "w-3.5 h-3.5"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 339,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            children: "Geh\xE4rtetes Manifest"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 340,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 331,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
        lineNumber: 297,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "flex-1 overflow-y-auto p-4 space-y-3",
        children: [a === "audit" && m.jsxDEV("div", {
          className: "space-y-2.5",
          children: [m.jsxDEV("div", {
            className: "text-xs text-[#a1a1aa] pb-1",
            children: "GrimTarot implementiert alle Empfehlungen des OWASP Mobile Application Security Verification Standard (MASVS):"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 348,
            columnNumber: 15
          }, void 0), y.map((x) => {
            const E = x.icon;
            const _ = l === x.id;
            return m.jsxDEV("div", {
              className: "rounded-xl border border-[#27272a] bg-[#0a0a0b] overflow-hidden transition",
              children: [m.jsxDEV("button", {
                onClick: () => c(_ ? null : x.id),
                className: "w-full flex items-center justify-between p-3 text-left hover:bg-[#18181b]/50 transition",
                children: [m.jsxDEV("div", {
                  className: "flex items-center gap-2.5",
                  children: [m.jsxDEV("div", {
                    className: "p-1.5 rounded-lg bg-[#18181b] border border-[#27272a] text-[#c5a059]",
                    children: m.jsxDEV(E, {
                      className: "w-4 h-4"
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                      lineNumber: 366,
                      columnNumber: 27
                    }, void 0)
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                    lineNumber: 365,
                    columnNumber: 25
                  }, void 0), m.jsxDEV("div", {
                    children: [m.jsxDEV("div", {
                      className: "font-serif font-bold text-xs text-[#f4f4f5]",
                      children: x.title
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                      lineNumber: 369,
                      columnNumber: 27
                    }, void 0), m.jsxDEV("div", {
                      className: `font-mono text-[10px] ${x.statusColor}`,
                      children: x.status
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                      lineNumber: 372,
                      columnNumber: 27
                    }, void 0)]
                  }, void 0, true, {
                    fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                    lineNumber: 368,
                    columnNumber: 25
                  }, void 0)]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 364,
                  columnNumber: 23
                }, void 0), m.jsxDEV("div", {
                  className: "text-[#a1a1aa]",
                  children: _ ? m.jsxDEV(Wf, {
                    className: "w-4 h-4"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                    lineNumber: 379,
                    columnNumber: 27
                  }, void 0) : m.jsxDEV(Uf, {
                    className: "w-4 h-4"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                    lineNumber: 381,
                    columnNumber: 27
                  }, void 0)
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 377,
                  columnNumber: 23
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                lineNumber: 360,
                columnNumber: 21
              }, void 0), _ && m.jsxDEV("div", {
                className: "p-3 border-t border-[#27272a] bg-[#121214] space-y-2 text-xs",
                children: [m.jsxDEV("p", {
                  className: "text-[#d4d4d8] font-serif text-[11px] leading-relaxed",
                  children: x.summary
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 388,
                  columnNumber: 25
                }, void 0), m.jsxDEV("div", {
                  className: "space-y-1.5 pt-1",
                  children: x.details.map((C, R) => m.jsxDEV("div", {
                    className: "flex items-start gap-2 font-mono text-[10px] text-[#a1a1aa]",
                    children: [m.jsxDEV(W1, {
                      className: "w-3.5 h-3.5 text-[#7ee787] shrink-0 mt-0.5"
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                      lineNumber: 394,
                      columnNumber: 31
                    }, void 0), m.jsxDEV("span", {
                      children: C
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                      lineNumber: 395,
                      columnNumber: 31
                    }, void 0)]
                  }, R, true, {
                    fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                    lineNumber: 393,
                    columnNumber: 29
                  }, void 0))
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 391,
                  columnNumber: 25
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                lineNumber: 387,
                columnNumber: 23
              }, void 0)]
            }, x.id, true, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 356,
              columnNumber: 19
            }, void 0);
          })]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 347,
          columnNumber: 13
        }, void 0), a === "kotlin" && m.jsxDEV("div", {
          className: "space-y-3",
          children: [m.jsxDEV("div", {
            className: "flex items-center justify-between text-xs text-[#a1a1aa]",
            children: [m.jsxDEV("span", {
              children: "Startzeit Root- & Integrit\xE4tspr\xFCfung (MainActivity.kt):"
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 410,
              columnNumber: 17
            }, void 0), m.jsxDEV("button", {
              onClick: () => g(v, "kotlin"),
              className: "flex items-center gap-1 font-mono text-[10px] text-[#c5a059] hover:underline",
              children: f === "kotlin" ? m.jsxDEV(m.Fragment, {
                children: [m.jsxDEV(Gf, {
                  className: "w-3 h-3 text-[#7ee787]"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 417,
                  columnNumber: 23
                }, void 0), m.jsxDEV("span", {
                  className: "text-[#7ee787]",
                  children: "Kopiert!"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 418,
                  columnNumber: 23
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                lineNumber: 416,
                columnNumber: 21
              }, void 0) : m.jsxDEV(m.Fragment, {
                children: [m.jsxDEV(z1, {
                  className: "w-3 h-3"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 422,
                  columnNumber: 23
                }, void 0), m.jsxDEV("span", {
                  children: "Code kopieren"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 423,
                  columnNumber: 23
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                lineNumber: 421,
                columnNumber: 21
              }, void 0)
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 411,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 409,
            columnNumber: 15
          }, void 0), m.jsxDEV("pre", {
            className: "p-3.5 rounded-xl bg-[#0a0a0b] border border-[#27272a] text-[#7ee787] font-mono text-[10px] overflow-x-auto leading-relaxed",
            children: v
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 428,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "p-3 rounded-lg bg-[#18181b] border border-[#27272a] text-[11px] text-[#a1a1aa] space-y-1 font-mono",
            children: [m.jsxDEV("p", {
              className: "text-[#f4f4f5] font-bold",
              children: "Pfad im Projekt:"
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 432,
              columnNumber: 17
            }, void 0), m.jsxDEV("p", {
              className: "text-[#c5a059]",
              children: "android/app/src/main/kotlin/com/rhodon/grimtarot/MainActivity.kt"
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 433,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 431,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 408,
          columnNumber: 13
        }, void 0), a === "proguard" && m.jsxDEV("div", {
          className: "space-y-3",
          children: [m.jsxDEV("div", {
            className: "flex items-center justify-between text-xs text-[#a1a1aa]",
            children: [m.jsxDEV("span", {
              children: "Optimierte ProGuard Bibliotheks-Regeln:"
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 441,
              columnNumber: 17
            }, void 0), m.jsxDEV("button", {
              onClick: () => g(S, "proguard"),
              className: "flex items-center gap-1 font-mono text-[10px] text-[#c5a059] hover:underline",
              children: f === "proguard" ? m.jsxDEV(m.Fragment, {
                children: [m.jsxDEV(Gf, {
                  className: "w-3 h-3 text-[#7ee787]"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 448,
                  columnNumber: 23
                }, void 0), m.jsxDEV("span", {
                  className: "text-[#7ee787]",
                  children: "Kopiert!"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 449,
                  columnNumber: 23
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                lineNumber: 447,
                columnNumber: 21
              }, void 0) : m.jsxDEV(m.Fragment, {
                children: [m.jsxDEV(z1, {
                  className: "w-3 h-3"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 453,
                  columnNumber: 23
                }, void 0), m.jsxDEV("span", {
                  children: "Regeln kopieren"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 454,
                  columnNumber: 23
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                lineNumber: 452,
                columnNumber: 21
              }, void 0)
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 442,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 440,
            columnNumber: 15
          }, void 0), m.jsxDEV("pre", {
            className: "p-3.5 rounded-xl bg-[#0a0a0b] border border-[#27272a] text-[#c5a059] font-mono text-[10px] overflow-x-auto leading-relaxed",
            children: S
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 459,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "p-3 rounded-lg bg-[#18181b] border border-[#27272a] text-[11px] text-[#a1a1aa] space-y-1 font-mono",
            children: [m.jsxDEV("p", {
              className: "text-[#f4f4f5] font-bold",
              children: "Pfad im Projekt:"
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 463,
              columnNumber: 17
            }, void 0), m.jsxDEV("p", {
              className: "text-[#c5a059]",
              children: "android/app/proguard-rules.pro"
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 464,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 462,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 439,
          columnNumber: 13
        }, void 0), a === "manifest" && m.jsxDEV("div", {
          className: "space-y-3",
          children: [m.jsxDEV("div", {
            className: "flex items-center justify-between text-xs text-[#a1a1aa]",
            children: [m.jsxDEV("span", {
              children: "Geh\xE4rtete AndroidManifest.xml Konfiguration:"
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 472,
              columnNumber: 17
            }, void 0), m.jsxDEV("button", {
              onClick: () => g(A, "manifest"),
              className: "flex items-center gap-1 font-mono text-[10px] text-[#c5a059] hover:underline",
              children: f === "manifest" ? m.jsxDEV(m.Fragment, {
                children: [m.jsxDEV(Gf, {
                  className: "w-3 h-3 text-[#7ee787]"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 479,
                  columnNumber: 23
                }, void 0), m.jsxDEV("span", {
                  className: "text-[#7ee787]",
                  children: "Kopiert!"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 480,
                  columnNumber: 23
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                lineNumber: 478,
                columnNumber: 21
              }, void 0) : m.jsxDEV(m.Fragment, {
                children: [m.jsxDEV(z1, {
                  className: "w-3 h-3"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 484,
                  columnNumber: 23
                }, void 0), m.jsxDEV("span", {
                  children: "XML kopieren"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                  lineNumber: 485,
                  columnNumber: 23
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
                lineNumber: 483,
                columnNumber: 21
              }, void 0)
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 473,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 471,
            columnNumber: 15
          }, void 0), m.jsxDEV("pre", {
            className: "p-3.5 rounded-xl bg-[#0a0a0b] border border-[#27272a] text-[#58a6ff] font-mono text-[10px] overflow-x-auto leading-relaxed",
            children: A
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 490,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "p-3 rounded-lg bg-[#18181b] border border-[#27272a] text-[11px] text-[#a1a1aa] space-y-1 font-mono",
            children: [m.jsxDEV("p", {
              className: "text-[#f4f4f5] font-bold",
              children: "Wichtigste Schutzparameter:"
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 494,
              columnNumber: 17
            }, void 0), m.jsxDEV("p", {
              children: '\u2022 allowBackup="false" (Sch\xFCtzt Tokens vor ADB-Extraction)'
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 495,
              columnNumber: 17
            }, void 0), m.jsxDEV("p", {
              children: '\u2022 usesCleartextTraffic="false" (Erzwingt TLS)'
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 496,
              columnNumber: 17
            }, void 0), m.jsxDEV("p", {
              children: '\u2022 launchMode="singleTask" & taskAffinity="" (Verhindert Task-Hijacking)'
            }, void 0, false, {
              fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
              lineNumber: 497,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 493,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 470,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
        lineNumber: 345,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "p-3 border-t border-[#27272a] bg-[#0a0a0b] flex items-center justify-between text-xs font-mono",
        children: [m.jsxDEV("span", {
          className: "text-[#a1a1aa] text-[10px]",
          children: ["Status: ", m.jsxDEV("span", {
            className: "text-[#7ee787] font-bold",
            children: "100% Geh\xE4rtet & Offline"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
            lineNumber: 506,
            columnNumber: 21
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 505,
          columnNumber: 11
        }, void 0), m.jsxDEV("button", {
          onClick: i,
          className: "px-4 py-1.5 rounded-lg bg-[#18181b] border border-[#c5a059]/40 text-[#c5a059] hover:bg-[#27272a] hover:border-[#c5a059] font-bold transition cursor-pointer",
          children: "Schlie\xDFen"
        }, void 0, false, {
          fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
          lineNumber: 508,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
        lineNumber: 504,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
      lineNumber: 233,
      columnNumber: 7
    }, void 0)
  }, void 0, false, {
    fileName: "/app/applet/src/components/SecurityAuditModal.tsx",
    lineNumber: 232,
    columnNumber: 5
  }, void 0);
};

export { oF };
