import { je, m } from '../runtime.js';
import { Ya } from '../i18n/language.js';
import { iA, Cr, aA, Gf, q1 } from '../lib/icons.js';
import { uF } from './LanguageSelector.js';

const lF = () => {
  const {
    t: r2
  } = Ya();
  const [i, a] = je.useState(false);
  return m.jsxDEV("div", {
    className: "space-y-6 pb-28 px-4 text-center max-w-md mx-auto animate-fade-in",
    children: [m.jsxDEV("div", {
      className: "pt-2 space-y-1",
      children: [m.jsxDEV("span", {
        className: "text-[10px] font-mono text-[#c5a059] uppercase tracking-[0.2em] bg-[#121214] px-3 py-1 rounded border border-[#c5a059]/30",
        children: r2("infoPageBadge", "System & App Manifest")
      }, void 0, false, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 15,
        columnNumber: 9
      }, void 0), m.jsxDEV("h2", {
        className: "text-2xl font-serif font-bold text-[#f4f4f5] pt-1",
        children: r2("infoTitle", "Info zu GrimTarot")
      }, void 0, false, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 18,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/InfoView.tsx",
      lineNumber: 14,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "flex justify-center items-center my-4",
      children: m.jsxDEV("img", {
        src: "/assets/aistudio/rhodon_dh_chosen_mason_f6d06090.jpeg",
        alt: "GrimTarot Mason Eye Emblem",
        className: "h-[33vh] w-auto max-w-full object-contain rounded-full border-2 border-[#c5a059]/50 shadow-2xl shadow-[#c5a059]/20 hover:border-[#c5a059] transition-all duration-300 transform hover:scale-105"
      }, void 0, false, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 25,
        columnNumber: 9
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/InfoView.tsx",
      lineNumber: 24,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "space-y-1",
      children: [m.jsxDEV("h3", {
        className: "text-3xl font-serif font-bold text-[#f4f4f5] tracking-wide",
        children: "GrimTarot"
      }, void 0, false, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 34,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "inline-block",
        children: m.jsxDEV("span", {
          className: "font-mono text-xs font-bold text-[#c5a059] bg-[#121214] px-3 py-1 rounded-full border border-[#c5a059]/40 shadow-sm",
          children: "1.0.1"
        }, void 0, false, {
          fileName: "/app/applet/src/components/InfoView.tsx",
          lineNumber: 38,
          columnNumber: 11
        }, void 0)
      }, void 0, false, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 37,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/InfoView.tsx",
      lineNumber: 33,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "p-5 rounded-xl bg-[#121214] border border-[#27272a] space-y-4 text-xs text-[#d4d4d8] leading-relaxed shadow-lg",
      children: [m.jsxDEV("div", {
        className: "p-3 rounded-lg bg-[#0a0a0b] border border-[#27272a] space-y-1",
        children: [m.jsxDEV("div", {
          className: "flex items-center justify-center gap-1.5 text-[#c5a059] font-mono text-[10px] uppercase font-bold",
          children: [m.jsxDEV(QD, {
            className: "w-3.5 h-3.5"
          }, void 0, false, {
            fileName: "/app/applet/src/components/InfoView.tsx",
            lineNumber: 48,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            children: "Cross-Platform Engine"
          }, void 0, false, {
            fileName: "/app/applet/src/components/InfoView.tsx",
            lineNumber: 49,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/InfoView.tsx",
          lineNumber: 47,
          columnNumber: 11
        }, void 0), m.jsxDEV("p", {
          className: "text-[#f4f4f5] font-serif text-sm",
          children: "GrimTarot ist eine Plattform\xFCbergreifende (Android/Apple-IPhone/Linux/Windows) Applikation f\xFCr eine Tarot/Orakel-Legung. Direkt auf dem Endger\xE4t des Benutzers mischen, ziehen, legen!"
        }, void 0, false, {
          fileName: "/app/applet/src/components/InfoView.tsx",
          lineNumber: 51,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 46,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "p-3 rounded-lg bg-[#0a0a0b] border border-[#27272a] space-y-1",
        children: [m.jsxDEV("div", {
          className: "flex items-center justify-center gap-1.5 text-[#7ee787] font-mono text-[10px] uppercase font-bold",
          children: [m.jsxDEV(iA, {
            className: "w-3.5 h-3.5"
          }, void 0, false, {
            fileName: "/app/applet/src/components/InfoView.tsx",
            lineNumber: 58,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            children: "100% Lokal & Offline"
          }, void 0, false, {
            fileName: "/app/applet/src/components/InfoView.tsx",
            lineNumber: 59,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/InfoView.tsx",
          lineNumber: 57,
          columnNumber: 11
        }, void 0), m.jsxDEV("p", {
          className: "text-[#d4d4d8]",
          children: "Die Applikation sowie alle anfallenden Daten des Benutzers verbleiben auf seinem Endger\xE4t, eine Internetverbindung zum benutzen ist also nicht notwendig."
        }, void 0, false, {
          fileName: "/app/applet/src/components/InfoView.tsx",
          lineNumber: 61,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 56,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "p-3 rounded-lg bg-[#0a0a0b] border border-[#27272a] space-y-1",
        children: [m.jsxDEV("div", {
          className: "flex items-center justify-center gap-1.5 text-[#58a6ff] font-mono text-[10px] uppercase font-bold",
          children: [m.jsxDEV(qf, {
            className: "w-3.5 h-3.5"
          }, void 0, false, {
            fileName: "/app/applet/src/components/InfoView.tsx",
            lineNumber: 68,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            children: "Werbefrei & Transparent"
          }, void 0, false, {
            fileName: "/app/applet/src/components/InfoView.tsx",
            lineNumber: 69,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/InfoView.tsx",
          lineNumber: 67,
          columnNumber: 11
        }, void 0), m.jsxDEV("p", {
          className: "text-[#d4d4d8]",
          children: "Die Applikation l\xE4uft auf dem Endger\xE4t des Benutzers ohne Werbung/Coins/Credits f\xFCr das legen zu berechnen!"
        }, void 0, false, {
          fileName: "/app/applet/src/components/InfoView.tsx",
          lineNumber: 71,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 66,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/InfoView.tsx",
      lineNumber: 45,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "pt-1",
      children: m.jsxDEV("button", {
        onClick: () => a(true),
        className: "w-full flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r from-[#121214] via-[#1a1a1f] to-[#121214] border border-[#c5a059]/40 hover:border-[#c5a059] shadow-lg hover:shadow-[#c5a059]/10 transition-all cursor-pointer group",
        children: [m.jsxDEV("div", {
          className: "flex items-center gap-3 text-left",
          children: [m.jsxDEV("div", {
            className: "p-2 rounded-lg bg-[#c5a059]/15 border border-[#c5a059]/40 text-[#c5a059] group-hover:scale-105 transition-transform",
            children: m.jsxDEV(qf, {
              className: "w-5 h-5"
            }, void 0, false, {
              fileName: "/app/applet/src/components/InfoView.tsx",
              lineNumber: 85,
              columnNumber: 15
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/InfoView.tsx",
            lineNumber: 84,
            columnNumber: 13
          }, void 0), m.jsxDEV("div", {
            children: [m.jsxDEV("div", {
              className: "font-serif font-bold text-xs text-[#f4f4f5] flex items-center gap-2",
              children: [m.jsxDEV("span", {
                children: "Sicherheits- & H\xE4rtungs-Audit"
              }, void 0, false, {
                fileName: "/app/applet/src/components/InfoView.tsx",
                lineNumber: 89,
                columnNumber: 17
              }, void 0), m.jsxDEV("span", {
                className: "font-mono text-[9px] bg-[#7ee787]/15 text-[#7ee787] px-2 py-0.5 rounded border border-[#7ee787]/30",
                children: "MASVS Aktiv"
              }, void 0, false, {
                fileName: "/app/applet/src/components/InfoView.tsx",
                lineNumber: 90,
                columnNumber: 17
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/InfoView.tsx",
              lineNumber: 88,
              columnNumber: 15
            }, void 0), m.jsxDEV("div", {
              className: "font-mono text-[10px] text-[#a1a1aa] pt-0.5",
              children: "8 S\xE4ulen H\xE4rtungsplan, R8, Keystore-Vault & Zero-Secrets"
            }, void 0, false, {
              fileName: "/app/applet/src/components/InfoView.tsx",
              lineNumber: 94,
              columnNumber: 15
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/InfoView.tsx",
            lineNumber: 87,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/InfoView.tsx",
          lineNumber: 83,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          className: "text-xs text-[#c5a059] font-mono group-hover:translate-x-0.5 transition-transform",
          children: "\u2192"
        }, void 0, false, {
          fileName: "/app/applet/src/components/InfoView.tsx",
          lineNumber: 99,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 79,
        columnNumber: 9
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/InfoView.tsx",
      lineNumber: 78,
      columnNumber: 7
    }, void 0), m.jsxDEV(oF, {
      isOpen: i,
      onClose: () => a(false)
    }, void 0, false, {
      fileName: "/app/applet/src/components/InfoView.tsx",
      lineNumber: 106,
      columnNumber: 7
    }, void 0), m.jsxDEV(sF, {}, void 0, false, {
      fileName: "/app/applet/src/components/InfoView.tsx",
      lineNumber: 112,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "pt-2",
      children: m.jsxDEV("a", {
        href: "https://github.com",
        target: "_blank",
        rel: "noopener noreferrer",
        className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#18181b] border border-[#c5a059]/40 text-[#c5a059] hover:bg-[#27272a] hover:border-[#c5a059] text-xs font-mono font-bold uppercase tracking-wider transition shadow-md cursor-pointer",
        children: [m.jsxDEV(nA, {
          className: "w-4 h-4 text-[#c5a059]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/InfoView.tsx",
          lineNumber: 122,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: "Webseite"
        }, void 0, false, {
          fileName: "/app/applet/src/components/InfoView.tsx",
          lineNumber: 123,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 116,
        columnNumber: 9
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/InfoView.tsx",
      lineNumber: 115,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "pt-4 border-t border-[#27272a] space-y-1 font-mono text-xs text-[#a1a1aa]",
      children: [m.jsxDEV("p", {
        className: "font-semibold text-[#d4d4d8]",
        children: "Copyright \xA9\xAE 2026 GrimTarot"
      }, void 0, false, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 129,
        columnNumber: 9
      }, void 0), m.jsxDEV("p", {
        className: "text-[#c5a059]",
        children: "Copyright \xA9\xAE 2026 Rhodon\u2122"
      }, void 0, false, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 130,
        columnNumber: 9
      }, void 0), m.jsxDEV("p", {
        className: "text-[#c5a059]",
        children: "Copyright \xA9\xAE 2026 D.H.\u2122"
      }, void 0, false, {
        fileName: "/app/applet/src/components/InfoView.tsx",
        lineNumber: 131,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/InfoView.tsx",
      lineNumber: 128,
      columnNumber: 7
    }, void 0)]
  }, void 0, true, {
    fileName: "/app/applet/src/components/InfoView.tsx",
    lineNumber: 12,
    columnNumber: 5
  }, void 0);
};
export { lF };
