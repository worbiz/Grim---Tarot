import { je, m } from '../runtime.js';
import { Gf, Uf, Wf, eA, i4, iA, lg, lx, z1 } from '../lib/icons.js';
import { lF } from './InfoView.js';
import { oF } from './SecurityAuditModal.js';

const sF = () => {
  const [r2, i] = je.useState(aF);
  const [a, o] = je.useState("all");
  const [l, c] = je.useState(null);
  const [f, h] = je.useState("android");
  je.useEffect(() => {
    fetch("/downloads/installers.json").then((v) => v.json()).then((v) => {
      if (v.packages && v.packages.length > 0) {
        i(v.packages);
      }
    }).catch(() => {
    });
  }, []);
  const g = (v, S) => {
    navigator.clipboard.writeText(v);
    c(S);
    setTimeout(() => c(null), 2500);
  };
  const y = r2.filter((v) => a === "all" ? true : a === "android" ? v.id === "android" : a === "windows" ? v.id === "windows" : a === "linux" ? v.id.startsWith("linux") : true);
  return m.jsxDEV("div", {
    className: "space-y-5 rounded-xl bg-[#121214] border border-[#c5a059]/40 p-5 shadow-2xl text-xs text-left",
    children: [m.jsxDEV("div", {
      className: "border-b border-[#27272a] pb-4",
      children: [m.jsxDEV("div", {
        className: "flex items-center gap-2 text-[#c5a059] font-mono text-[10px] uppercase font-bold tracking-widest mb-1",
        children: [m.jsxDEV(iA, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 117,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: "Standalone Offline-Pakete (100% Autark)"
        }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 118,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 116,
        columnNumber: 9
      }, void 0), m.jsxDEV("h3", {
        className: "text-lg font-serif font-bold text-[#f4f4f5]",
        children: "Installationsdateien f\xFCr alle Plattformen"
      }, void 0, false, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 120,
        columnNumber: 9
      }, void 0), m.jsxDEV("p", {
        className: "text-[#a1a1aa] text-[11px] mt-1 leading-relaxed",
        children: "Jedes Installationspaket enth\xE4lt bereits alle 78 hochaufl\xF6senden Karten, Deutungstexte, Elementarw\xFCrden und die gesamte Tarot-Engine. Keine Internetverbindung zur Nutzung notwendig!"
      }, void 0, false, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 123,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
      lineNumber: 115,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "p-4 rounded-lg bg-gradient-to-r from-[#18150c] to-[#0f1712] border border-[#c5a059]/50 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md",
      children: [m.jsxDEV("div", {
        className: "space-y-1 text-center sm:text-left",
        children: [m.jsxDEV("span", {
          className: "text-[10px] font-mono text-[#c5a059] uppercase tracking-wider font-bold block",
          children: "\u2726 Schnelle 1-Klick Browser-Installation (PWA)"
        }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 131,
          columnNumber: 11
        }, void 0), m.jsxDEV("p", {
          className: "text-[#d4d4d8] text-[11px]",
          children: "Direkt im aktuellen Browser ohne Datei-Download als Desktop- oder Handy-App abspeichern."
        }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 134,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 130,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "flex-shrink-0",
        children: m.jsxDEV(rF, {}, void 0, false, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 139,
          columnNumber: 11
        }, void 0)
      }, void 0, false, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 138,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
      lineNumber: 129,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "flex border-b border-[#27272a] text-[11px] font-mono",
      children: [m.jsxDEV("button", {
        type: "button",
        onClick: () => o("all"),
        className: `py-2 px-3 border-b-2 uppercase tracking-wider transition cursor-pointer ${a === "all" ? "border-[#c5a059] text-[#c5a059] font-bold" : "border-transparent text-[#71717a] hover:text-[#d4d4d8]"}`,
        children: ["Alle (", r2.length, ")"]
      }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 145,
        columnNumber: 9
      }, void 0), m.jsxDEV("button", {
        type: "button",
        onClick: () => o("android"),
        className: `py-2 px-3 border-b-2 uppercase tracking-wider transition flex items-center gap-1.5 cursor-pointer ${a === "android" ? "border-[#c5a059] text-[#c5a059] font-bold" : "border-transparent text-[#71717a] hover:text-[#d4d4d8]"}`,
        children: [m.jsxDEV(lg, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 165,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: "Android"
        }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 166,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 156,
        columnNumber: 9
      }, void 0), m.jsxDEV("button", {
        type: "button",
        onClick: () => o("windows"),
        className: `py-2 px-3 border-b-2 uppercase tracking-wider transition flex items-center gap-1.5 cursor-pointer ${a === "windows" ? "border-[#c5a059] text-[#c5a059] font-bold" : "border-transparent text-[#71717a] hover:text-[#d4d4d8]"}`,
        children: [m.jsxDEV(i4, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 177,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: "Windows"
        }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 178,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 168,
        columnNumber: 9
      }, void 0), m.jsxDEV("button", {
        type: "button",
        onClick: () => o("linux"),
        className: `py-2 px-3 border-b-2 uppercase tracking-wider transition flex items-center gap-1.5 cursor-pointer ${a === "linux" ? "border-[#c5a059] text-[#c5a059] font-bold" : "border-transparent text-[#71717a] hover:text-[#d4d4d8]"}`,
        children: [m.jsxDEV(lx, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 189,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: ["Linux (", r2.filter((v) => v.id.startsWith("linux")).length, ")"]
        }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 190,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 180,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
      lineNumber: 144,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "space-y-3",
      children: y.map((v) => m.jsxDEV("div", {
        className: "p-3.5 rounded-lg bg-[#0a0a0b] border border-[#27272a] hover:border-[#c5a059]/50 transition space-y-2.5",
        children: [m.jsxDEV("div", {
          className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
          children: [m.jsxDEV("div", {
            className: "space-y-0.5",
            children: [m.jsxDEV("div", {
              className: "flex items-center gap-2",
              children: [m.jsxDEV("span", {
                className: "font-serif font-bold text-sm text-[#f4f4f5]",
                children: v.title
              }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
                lineNumber: 204,
                columnNumber: 19
              }, void 0), m.jsxDEV("span", {
                className: "text-[10px] font-mono px-2 py-0.5 rounded bg-[#18181b] border border-[#27272a] text-[#c5a059]",
                children: v.sizeFormatted
              }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
                lineNumber: 207,
                columnNumber: 19
              }, void 0), m.jsxDEV("span", {
                className: "text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#0e1e17] text-[#7ee787] border border-[#7ee787]/30",
                children: "Offline \u2713"
              }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
                lineNumber: 210,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 203,
              columnNumber: 17
            }, void 0), m.jsxDEV("p", {
              className: "text-[11px] text-[#a1a1aa]",
              children: v.description
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 214,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 202,
            columnNumber: 15
          }, void 0), m.jsxDEV("a", {
            href: v.url,
            download: v.filename,
            className: "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#c5a059] text-[#0a0a0b] hover:bg-[#d8b46e] font-mono text-xs font-bold uppercase transition flex-shrink-0 cursor-pointer shadow",
            children: [m.jsxDEV(eA, {
              className: "w-3.5 h-3.5"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 225,
              columnNumber: 17
            }, void 0), m.jsxDEV("span", {
              children: "Herunterladen"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 226,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 220,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 201,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "flex items-center justify-between text-[10px] font-mono bg-[#121214] p-2 rounded border border-[#27272a]/60 text-[#71717a]",
          children: [m.jsxDEV("div", {
            className: "truncate mr-2",
            children: [m.jsxDEV("span", {
              className: "text-[#a1a1aa] font-semibold",
              children: "SHA-256: "
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 233,
              columnNumber: 17
            }, void 0), m.jsxDEV("span", {
              className: "text-[#d4d4d8]",
              children: v.sha256
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 234,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 232,
            columnNumber: 15
          }, void 0), m.jsxDEV("button", {
            type: "button",
            onClick: () => g(v.sha256, v.id),
            className: "inline-flex items-center gap-1 text-[#c5a059] hover:text-[#f4f4f5] flex-shrink-0 cursor-pointer",
            title: "Pr\xFCfsumme kopieren",
            children: l === v.id ? m.jsxDEV(m.Fragment, {
              children: [m.jsxDEV(Gf, {
                className: "w-3 h-3 text-[#7ee787]"
              }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
                lineNumber: 244,
                columnNumber: 21
              }, void 0), m.jsxDEV("span", {
                className: "text-[#7ee787]",
                children: "Kopiert"
              }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
                lineNumber: 245,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 243,
              columnNumber: 19
            }, void 0) : m.jsxDEV(m.Fragment, {
              children: [m.jsxDEV(z1, {
                className: "w-3 h-3"
              }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
                lineNumber: 249,
                columnNumber: 21
              }, void 0), m.jsxDEV("span", {
                children: "Kopieren"
              }, void 0, false, {
                fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
                lineNumber: 250,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 248,
              columnNumber: 19
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 236,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 231,
          columnNumber: 13
        }, void 0)]
      }, v.id, true, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 197,
        columnNumber: 11
      }, void 0))
    }, void 0, false, {
      fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
      lineNumber: 195,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "space-y-2 pt-3 border-t border-[#27272a]",
      children: [m.jsxDEV("h4", {
        className: "text-[11px] font-mono uppercase text-[#c5a059] font-bold",
        children: "Anleitungen zur Offline-Installation:"
      }, void 0, false, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 261,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "rounded-lg border border-[#27272a] bg-[#0a0a0b] overflow-hidden",
        children: [m.jsxDEV("button", {
          type: "button",
          onClick: () => h(f === "android" ? null : "android"),
          className: "w-full p-2.5 flex items-center justify-between font-mono text-xs text-[#f4f4f5] text-left hover:bg-[#121214]",
          children: [m.jsxDEV("span", {
            className: "flex items-center gap-2",
            children: [m.jsxDEV(lg, {
              className: "w-3.5 h-3.5 text-[#7ee787]"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 273,
              columnNumber: 15
            }, void 0), m.jsxDEV("strong", {
              children: "Android (.apk) installieren"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 274,
              columnNumber: 15
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 272,
            columnNumber: 13
          }, void 0), f === "android" ? m.jsxDEV(Wf, {
            className: "w-4 h-4 text-[#c5a059]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 276,
            columnNumber: 44
          }, void 0) : m.jsxDEV(Uf, {
            className: "w-4 h-4 text-[#71717a]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 276,
            columnNumber: 95
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 267,
          columnNumber: 11
        }, void 0), f === "android" && m.jsxDEV("div", {
          className: "p-3 pt-0 text-[11px] text-[#a1a1aa] space-y-1.5 border-t border-[#27272a]/60",
          children: [m.jsxDEV("p", {
            children: ["1. Lade die Datei ", m.jsxDEV("code", {
              children: "grimtarot-1.0.1.apk"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 280,
              columnNumber: 36
            }, void 0), " herunter."]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 280,
            columnNumber: 15
          }, void 0), m.jsxDEV("p", {
            children: "2. \xD6ffne die Datei auf deinem Android-Ger\xE4t (Dateimanager oder Benachrichtigung)."
          }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 281,
            columnNumber: 15
          }, void 0), m.jsxDEV("p", {
            children: ["3. Best\xE4tige bei Bedarf ", m.jsxDEV("em", {
              children: '"Aus dieser Quelle installieren"'
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 282,
              columnNumber: 42
            }, void 0), " (Sideloading)."]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 282,
            columnNumber: 15
          }, void 0), m.jsxDEV("p", {
            children: "4. Die App wird installiert und steht sofort vollst\xE4ndig offline zur Verf\xFCgung."
          }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 283,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 279,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 266,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "rounded-lg border border-[#27272a] bg-[#0a0a0b] overflow-hidden",
        children: [m.jsxDEV("button", {
          type: "button",
          onClick: () => h(f === "windows" ? null : "windows"),
          className: "w-full p-2.5 flex items-center justify-between font-mono text-xs text-[#f4f4f5] text-left hover:bg-[#121214]",
          children: [m.jsxDEV("span", {
            className: "flex items-center gap-2",
            children: [m.jsxDEV(i4, {
              className: "w-3.5 h-3.5 text-[#58a6ff]"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 296,
              columnNumber: 15
            }, void 0), m.jsxDEV("strong", {
              children: "Microsoft Windows (.exe) installieren"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 297,
              columnNumber: 15
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 295,
            columnNumber: 13
          }, void 0), f === "windows" ? m.jsxDEV(Wf, {
            className: "w-4 h-4 text-[#c5a059]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 299,
            columnNumber: 44
          }, void 0) : m.jsxDEV(Uf, {
            className: "w-4 h-4 text-[#71717a]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 299,
            columnNumber: 95
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 290,
          columnNumber: 11
        }, void 0), f === "windows" && m.jsxDEV("div", {
          className: "p-3 pt-0 text-[11px] text-[#a1a1aa] space-y-1.5 border-t border-[#27272a]/60",
          children: [m.jsxDEV("p", {
            children: ["1. Lade ", m.jsxDEV("code", {
              children: "GrimTarot-Setup-1.0.1.exe"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 303,
              columnNumber: 26
            }, void 0), " herunter."]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 303,
            columnNumber: 15
          }, void 0), m.jsxDEV("p", {
            children: "2. Starte das Setup per Doppelklick."
          }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 304,
            columnNumber: 15
          }, void 0), m.jsxDEV("p", {
            children: "3. Folge dem Installationsassistenten. Es werden Desktop- und Startmen\xFC-Verkn\xFCpfungen angelegt."
          }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 305,
            columnNumber: 15
          }, void 0), m.jsxDEV("p", {
            children: "4. Starte GrimTarot \xFCber das Startmen\xFC oder den Desktop. Kein Internet erforderlich!"
          }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 306,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 302,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 289,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "rounded-lg border border-[#27272a] bg-[#0a0a0b] overflow-hidden",
        children: [m.jsxDEV("button", {
          type: "button",
          onClick: () => h(f === "linux" ? null : "linux"),
          className: "w-full p-2.5 flex items-center justify-between font-mono text-xs text-[#f4f4f5] text-left hover:bg-[#121214]",
          children: [m.jsxDEV("span", {
            className: "flex items-center gap-2",
            children: [m.jsxDEV(lx, {
              className: "w-3.5 h-3.5 text-[#e69d45]"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 319,
              columnNumber: 15
            }, void 0), m.jsxDEV("strong", {
              children: ["Linux (", r2.some((v) => v.id === "linux_rpm") ? ".deb, .AppImage, .rpm, .run" : ".deb, .AppImage, .run", ") installieren"]
            }, void 0, true, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 320,
              columnNumber: 15
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 318,
            columnNumber: 13
          }, void 0), f === "linux" ? m.jsxDEV(Wf, {
            className: "w-4 h-4 text-[#c5a059]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 324,
            columnNumber: 42
          }, void 0) : m.jsxDEV(Uf, {
            className: "w-4 h-4 text-[#71717a]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 324,
            columnNumber: 93
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 313,
          columnNumber: 11
        }, void 0), f === "linux" && m.jsxDEV("div", {
          className: "p-3 pt-0 text-[11px] text-[#a1a1aa] space-y-2 border-t border-[#27272a]/60",
          children: [m.jsxDEV("div", {
            children: [m.jsxDEV("strong", {
              className: "text-[#f4f4f5] block",
              children: "Ubuntu / Debian / Mint (.deb):"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 329,
              columnNumber: 17
            }, void 0), m.jsxDEV("code", {
              className: "block bg-[#18181b] p-1.5 rounded text-[10px] text-[#c5a059] mt-0.5",
              children: "sudo dpkg -i grimtarot_1.0.1_amd64.deb"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 330,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 328,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            children: [m.jsxDEV("strong", {
              className: "text-[#f4f4f5] block",
              children: "Universal AppImage (.AppImage):"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 335,
              columnNumber: 17
            }, void 0), m.jsxDEV("code", {
              className: "block bg-[#18181b] p-1.5 rounded text-[10px] text-[#c5a059] mt-0.5",
              children: "chmod +x GrimTarot-1.0.1.AppImage && ./GrimTarot-1.0.1.AppImage"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 336,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 334,
            columnNumber: 15
          }, void 0), r2.some((v) => v.id === "linux_rpm") && m.jsxDEV("div", {
            children: [m.jsxDEV("strong", {
              className: "text-[#f4f4f5] block",
              children: "Fedora / RHEL / SUSE (.rpm):"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 342,
              columnNumber: 19
            }, void 0), m.jsxDEV("code", {
              className: "block bg-[#18181b] p-1.5 rounded text-[10px] text-[#c5a059] mt-0.5",
              children: "sudo rpm -ivh grimtarot-1.0.1-1.x86_64.rpm"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 343,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 341,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            children: [m.jsxDEV("strong", {
              className: "text-[#f4f4f5] block",
              children: "Universal Script (.run):"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 349,
              columnNumber: 17
            }, void 0), m.jsxDEV("code", {
              className: "block bg-[#18181b] p-1.5 rounded text-[10px] text-[#c5a059] mt-0.5",
              children: "chmod +x grimtarot-1.0.1.run && ./grimtarot-1.0.1.run"
            }, void 0, false, {
              fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
              lineNumber: 350,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
            lineNumber: 348,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
          lineNumber: 327,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
        lineNumber: 312,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
      lineNumber: 260,
      columnNumber: 7
    }, void 0)]
  }, void 0, true, {
    fileName: "/app/applet/src/components/OfflineInstallersHub.tsx",
    lineNumber: 113,
    columnNumber: 5
  }, void 0);
};



export { sF };
