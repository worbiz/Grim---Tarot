import { je, m } from '../runtime.js';
import { iL } from '../lib/icons.js';
import { Ya } from '../i18n/language.js';

function iF() {
  const [r2, i] = je.useState(null);
  const [a, o] = je.useState(false);
  const [l, c] = je.useState(false);
  je.useEffect(() => {
    const h = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    o(h);
    const g = window.navigator.userAgent.toLowerCase();
    const y = /iphone|ipad|ipod/.test(g);
    c(y);
    const v = (A) => {
      A.preventDefault();
      i(A);
    };
    const S = () => {
      o(true);
      i(null);
    };
    window.addEventListener("beforeinstallprompt", v);
    window.addEventListener("appinstalled", S);
    return () => {
      window.removeEventListener("beforeinstallprompt", v);
      window.removeEventListener("appinstalled", S);
    };
  }, []);
  return {
    isInstallable: !!r2,
    isInstalled: a,
    isIOS: l,
    install: async () => {
      if (!r2) {
        return false;
      }
      await r2.prompt();
      const {
        outcome: h
      } = await r2.userChoice;
      if (h === "accepted") {
        o(true);
        i(null);
        return true;
      } else {
        return false;
      }
    }
  };
}
const rF = ({
  variant: r2 = "card"
}) => {
  const {
    isInstallable: i,
    isInstalled: a,
    isIOS: o,
    install: l
  } = iF();
  const [c, f] = je.useState(false);
  const {
    t: h
  } = Ya();
  if (a) {
    if (r2 === "header") {
      return null;
    } else {
      return m.jsxDEV("div", {
        className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0e1e17] border border-[#7ee787]/40 text-[#7ee787] text-xs font-mono",
        children: [m.jsxDEV(iL, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/PWAInstallButton.tsx",
          lineNumber: 15,
          columnNumber: 9
        }, void 0), m.jsxDEV("span", {
          children: h("installedBadge", "App bereits installiert")
        }, void 0, false, {
          fileName: "/app/applet/src/components/PWAInstallButton.tsx",
          lineNumber: 16,
          columnNumber: 9
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/PWAInstallButton.tsx",
        lineNumber: 14,
        columnNumber: 7
      }, void 0);
    }
  } else if (i) {
    return m.jsxDEV("button", {
      type: "button",
      onClick: l,
      className: "inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#c5a059] to-[#d8b46e] px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0a0a0b] shadow-lg hover:brightness-110 transition cursor-pointer",
      children: [m.jsxDEV(eA, {
        className: "w-4 h-4 text-[#0a0a0b]"
      }, void 0, false, {
        fileName: "/app/applet/src/components/PWAInstallButton.tsx",
        lineNumber: 29,
        columnNumber: 9
      }, void 0), m.jsxDEV("span", {
        children: h("installAppBtn", "GrimTarot App Installieren")
      }, void 0, false, {
        fileName: "/app/applet/src/components/PWAInstallButton.tsx",
        lineNumber: 30,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/PWAInstallButton.tsx",
      lineNumber: 24,
      columnNumber: 7
    }, void 0);
  } else if (o) {
    return m.jsxDEV(m.Fragment, {
      children: [m.jsxDEV("button", {
        type: "button",
        onClick: () => f(true),
        className: "inline-flex items-center gap-2 rounded-lg border border-[#c5a059]/50 bg-[#121214] px-3.5 py-2 text-xs font-mono text-[#c5a059] hover:bg-[#1a1a1c] transition cursor-pointer",
        children: [m.jsxDEV(lg, {
          className: "w-4 h-4"
        }, void 0, false, {
          fileName: "/app/applet/src/components/PWAInstallButton.tsx",
          lineNumber: 44,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: h("installOnIOS", "Auf iPhone/iPad installieren")
        }, void 0, false, {
          fileName: "/app/applet/src/components/PWAInstallButton.tsx",
          lineNumber: 45,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/PWAInstallButton.tsx",
        lineNumber: 39,
        columnNumber: 9
      }, void 0), c && m.jsxDEV("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in",
        children: m.jsxDEV("div", {
          className: "w-full max-w-sm rounded-xl bg-[#121214] border border-[#c5a059]/50 p-6 shadow-2xl text-left space-y-4",
          children: [m.jsxDEV("div", {
            className: "flex items-center justify-between border-b border-[#27272a] pb-3",
            children: [m.jsxDEV("h3", {
              className: "font-serif font-bold text-base text-[#f4f4f5] flex items-center gap-2",
              children: [m.jsxDEV(lg, {
                className: "w-4 h-4 text-[#c5a059]"
              }, void 0, false, {
                fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                lineNumber: 53,
                columnNumber: 19
              }, void 0), m.jsxDEV("span", {
                children: "Installation auf iPhone / iPad"
              }, void 0, false, {
                fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                lineNumber: 54,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/PWAInstallButton.tsx",
              lineNumber: 52,
              columnNumber: 17
            }, void 0), m.jsxDEV("button", {
              type: "button",
              onClick: () => f(false),
              className: "text-[#71717a] hover:text-[#f4f4f5]",
              children: m.jsxDEV(zc, {
                className: "w-4 h-4"
              }, void 0, false, {
                fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                lineNumber: 61,
                columnNumber: 19
              }, void 0)
            }, void 0, false, {
              fileName: "/app/applet/src/components/PWAInstallButton.tsx",
              lineNumber: 56,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/PWAInstallButton.tsx",
            lineNumber: 51,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "space-y-3 text-xs text-[#d4d4d8] leading-relaxed",
            children: [m.jsxDEV("p", {
              children: "Safari unterst\xFCtzt direkte Offline-Installation als eigenst\xE4ndige Vollbild-App:"
            }, void 0, false, {
              fileName: "/app/applet/src/components/PWAInstallButton.tsx",
              lineNumber: 66,
              columnNumber: 17
            }, void 0), m.jsxDEV("div", {
              className: "p-3 rounded-lg bg-[#0a0a0b] border border-[#27272a] space-y-2",
              children: [m.jsxDEV("div", {
                className: "flex items-center gap-2 text-[#c5a059]",
                children: [m.jsxDEV(UL, {
                  className: "w-4 h-4"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                  lineNumber: 71,
                  columnNumber: 21
                }, void 0), m.jsxDEV("span", {
                  className: "font-bold",
                  children: "1. Teilen-Button"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                  lineNumber: 72,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                lineNumber: 70,
                columnNumber: 19
              }, void 0), m.jsxDEV("p", {
                className: "text-[11px] text-[#a1a1aa] pl-6",
                children: ["Tippe in der Safari-Symbolleiste unten auf das ", m.jsxDEV("strong", {
                  children: "Teilen"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                  lineNumber: 75,
                  columnNumber: 68
                }, void 0), "-Symbol."]
              }, void 0, true, {
                fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                lineNumber: 74,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/PWAInstallButton.tsx",
              lineNumber: 69,
              columnNumber: 17
            }, void 0), m.jsxDEV("div", {
              className: "p-3 rounded-lg bg-[#0a0a0b] border border-[#27272a] space-y-2",
              children: [m.jsxDEV("div", {
                className: "flex items-center gap-2 text-[#7ee787]",
                children: [m.jsxDEV(eC, {
                  className: "w-4 h-4"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                  lineNumber: 81,
                  columnNumber: 21
                }, void 0), m.jsxDEV("span", {
                  className: "font-bold",
                  children: "2. Zum Home-Bildschirm"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                  lineNumber: 82,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                lineNumber: 80,
                columnNumber: 19
              }, void 0), m.jsxDEV("p", {
                className: "text-[11px] text-[#a1a1aa] pl-6",
                children: ["Scrolle nach unten und w\xE4hle ", m.jsxDEV("strong", {
                  children: '"Zum Home-Bildschirm"'
                }, void 0, false, {
                  fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                  lineNumber: 85,
                  columnNumber: 50
                }, void 0), " aus."]
              }, void 0, true, {
                fileName: "/app/applet/src/components/PWAInstallButton.tsx",
                lineNumber: 84,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/PWAInstallButton.tsx",
              lineNumber: 79,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/PWAInstallButton.tsx",
            lineNumber: 65,
            columnNumber: 15
          }, void 0), m.jsxDEV("button", {
            type: "button",
            onClick: () => f(false),
            className: "w-full py-2.5 rounded-lg bg-[#18181b] border border-[#c5a059]/40 text-xs font-mono text-[#c5a059] hover:bg-[#202024]",
            children: "Verstanden"
          }, void 0, false, {
            fileName: "/app/applet/src/components/PWAInstallButton.tsx",
            lineNumber: 90,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/PWAInstallButton.tsx",
          lineNumber: 50,
          columnNumber: 13
        }, void 0)
      }, void 0, false, {
        fileName: "/app/applet/src/components/PWAInstallButton.tsx",
        lineNumber: 49,
        columnNumber: 11
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/PWAInstallButton.tsx",
      lineNumber: 38,
      columnNumber: 7
    }, void 0);
  } else {
    return null;
  }
};

export { iF, rF };
