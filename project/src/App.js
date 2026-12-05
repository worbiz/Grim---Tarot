import { je, m, VR } from './runtime.js';
import { Ya, gC } from './i18n/language.js';
import { c0, d0, hC } from './lib/icons.js';
import { Hd } from './lib/tarot-logic.js';
import { bC } from './components/Navbar.js';
import { uF } from './components/LanguageSelector.js';
import { iB } from './components/SpreadSelection.js';
import { rB } from './components/CardShuffleDraw.js';
import { QO } from './components/ReadingResult.js';
import { eF } from './components/CardLexicon.js';
import { tF } from './components/ReadingJournal.js';
import { nF } from './components/ThothGuide.js';
import { lF } from './components/InfoView.js';
import { spreads as Co } from './data/spreads.js';

function cF() {
  const [r2, i] = je.useState("spreads");
  const [a, o] = je.useState(Hd());
  const {
    t: l
  } = Ya();
  const [c, f] = je.useState("select");
  const [h, g] = je.useState(null);
  const [y, v] = je.useState(void 0);
  const [S, A] = je.useState([]);
  je.useEffect(() => {
    const M = () => o(Hd());
    window.addEventListener("focus", M);
    return () => window.removeEventListener("focus", M);
  }, []);
  const x = (M, W) => {
    g(M);
    v(W);
    f("draw");
  };
  const E = () => {
    i("spreads");
    const M = Co.find((W) => W.id === "tageskarte") || Co[0];
    x(M, "Tagesimpuls");
  };
  const _ = (M) => {
    A(M);
    f("result");
    o(Hd());
  };
  const C = () => {
    f("select");
    g(null);
    v(void 0);
    A([]);
    o(Hd());
  };
  const R = (M) => {
    i(M);
  };
  return m.jsxDEV("div", {
    className: "min-h-screen bg-[#0a0a0b] text-[#d4d4d8] flex flex-col justify-between font-sans selection:bg-[#c5a059]/30 selection:text-[#f4f4f5]",
    children: m.jsxDEV("div", {
      className: "w-full max-w-md mx-auto sm:max-w-xl min-h-screen flex flex-col bg-[#0a0a0b] border-x border-[#27272a] shadow-2xl relative",
      children: [m.jsxDEV("header", {
        className: "sticky top-0 z-40 bg-[#0a0a0b]/95 backdrop-blur-md border-b border-[#27272a] px-3.5 py-3 flex items-center justify-between",
        children: [m.jsxDEV("div", {
          className: "flex items-center gap-2.5",
          children: [m.jsxDEV("button", {
            type: "button",
            onClick: () => {
              i("spreads");
              C();
            },
            title: l("selectSpreadTitle", "W\xE4hle dein Legesystem"),
            className: "w-8 h-8 rounded bg-[#121214] border border-[#c5a059]/40 flex items-center justify-center shadow-md hover:border-[#c5a059] transition cursor-pointer",
            children: m.jsxDEV(c0, {
              className: "w-4 h-4 text-[#c5a059]"
            }, void 0, false, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 83,
              columnNumber: 15
            }, this)
          }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 74,
            columnNumber: 13
          }, this), m.jsxDEV("div", {
            className: "cursor-pointer",
            onClick: () => {
              i("spreads");
              C();
            },
            children: [m.jsxDEV("h1", {
              className: "font-serif font-bold text-base text-[#f4f4f5] leading-none tracking-wide",
              children: l("appName", "GrimTarot")
            }, void 0, false, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 94,
              columnNumber: 15
            }, this), m.jsxDEV("span", {
              className: "text-[9px] text-[#c5a059] font-mono uppercase tracking-widest block mt-0.5",
              children: l("appSubtitle", "Thoth Orakel")
            }, void 0, false, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 97,
              columnNumber: 15
            }, this)]
          }, void 0, true, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 87,
            columnNumber: 13
          }, this), m.jsxDEV("button", {
            type: "button",
            onClick: () => i("info"),
            title: l("infoTitle", "Info zu GrimTarot"),
            className: "w-8 h-8 rounded-full border border-[#c5a059]/50 overflow-hidden shadow-md hover:border-[#c5a059] hover:scale-110 transition cursor-pointer flex-shrink-0 bg-[#121214] ml-0.5",
            children: m.jsxDEV("img", {
              src: "/assets/aistudio/rhodon_dh_chosen_mason_f6d06090.jpeg",
              alt: "Info zu GrimTarot",
              className: "w-full h-full object-cover"
            }, void 0, false, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 109,
              columnNumber: 15
            }, this)
          }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 103,
            columnNumber: 13
          }, this)]
        }, void 0, true, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 72,
          columnNumber: 11
        }, this), m.jsxDEV("div", {
          className: "flex items-center gap-2",
          children: [m.jsxDEV("button", {
            type: "button",
            onClick: E,
            title: a.hasDrawnToday ? l("dailyRitualTooltipDone") : l("dailyRitualTooltipPending"),
            className: "relative inline-flex items-center gap-1.5 px-2 py-1 rounded bg-[#121214] border border-[#c5a059]/40 text-xs text-[#d4d4d8] hover:border-[#c5a059] transition cursor-pointer",
            children: [m.jsxDEV(d0, {
              className: `w-3.5 h-3.5 ${a.hasDrawnToday ? "text-emerald-400" : "text-[#c5a059]"}`
            }, void 0, false, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 125,
              columnNumber: 15
            }, this), m.jsxDEV("span", {
              className: "text-[10px] font-mono hidden xs:inline text-[#f4f4f5]",
              children: a.hasDrawnToday ? l("dailyRitualDone", "Ritual \u2713") : l("dailyRitualButton", "Tageskarte")
            }, void 0, false, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 126,
              columnNumber: 15
            }, this), !a.hasDrawnToday && m.jsxDEV("span", {
              className: "absolute -top-1 -right-1 flex h-2.5 w-2.5",
              children: [m.jsxDEV("span", {
                className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"
              }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 131,
                columnNumber: 19
              }, this), m.jsxDEV("span", {
                className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"
              }, void 0, false, {
                fileName: "/app/applet/src/App.tsx",
                lineNumber: 132,
                columnNumber: 19
              }, this)]
            }, void 0, true, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 130,
              columnNumber: 17
            }, this)]
          }, void 0, true, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 119,
            columnNumber: 13
          }, this), m.jsxDEV(uF, {}, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 138,
            columnNumber: 13
          }, this), m.jsxDEV("span", {
            className: "inline-flex items-center gap-1 text-[9px] font-mono px-2 py-1 rounded bg-[#121214] border border-[#27272a] text-[#71717a] uppercase hidden sm:inline-flex",
            children: [m.jsxDEV(hC, {
              className: "w-3 h-3 text-[#c5a059]"
            }, void 0, false, {
              fileName: "/app/applet/src/App.tsx",
              lineNumber: 142,
              columnNumber: 15
            }, this), " ", l("offlineBadge", "Offline")]
          }, void 0, true, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 141,
            columnNumber: 13
          }, this)]
        }, void 0, true, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 117,
          columnNumber: 11
        }, this)]
      }, void 0, true, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 71,
        columnNumber: 9
      }, this), m.jsxDEV("main", {
        className: "flex-1 pt-4",
        children: [r2 === "spreads" && m.jsxDEV(m.Fragment, {
          children: [c === "select" && m.jsxDEV(iB, {
            onSelectSpread: x,
            onGoToJournal: () => i("journal")
          }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 152,
            columnNumber: 17
          }, this), c === "draw" && h && m.jsxDEV(rB, {
            spread: h,
            question: y,
            onCompleteReading: _,
            onBack: C
          }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 158,
            columnNumber: 17
          }, this), c === "result" && h && m.jsxDEV(QO, {
            spread: h,
            drawnCards: S,
            question: y,
            onNewReading: C,
            onGoToJournal: () => i("journal")
          }, void 0, false, {
            fileName: "/app/applet/src/App.tsx",
            lineNumber: 166,
            columnNumber: 17
          }, this)]
        }, void 0, true, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 150,
          columnNumber: 13
        }, this), r2 === "lexicon" && m.jsxDEV(eF, {}, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 177,
          columnNumber: 39
        }, this), r2 === "journal" && m.jsxDEV(tF, {}, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 178,
          columnNumber: 39
        }, this), r2 === "guide" && m.jsxDEV(nF, {}, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 179,
          columnNumber: 37
        }, this), r2 === "info" && m.jsxDEV(lF, {}, void 0, false, {
          fileName: "/app/applet/src/App.tsx",
          lineNumber: 180,
          columnNumber: 36
        }, this)]
      }, void 0, true, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 148,
        columnNumber: 9
      }, this), m.jsxDEV(bC, {
        activeTab: r2,
        onTabChange: R
      }, void 0, false, {
        fileName: "/app/applet/src/App.tsx",
        lineNumber: 184,
        columnNumber: 9
      }, this)]
    }, void 0, true, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 68,
      columnNumber: 7
    }, this)
  }, void 0, false, {
    fileName: "/app/applet/src/App.tsx",
    lineNumber: 66,
    columnNumber: 5
  }, this);
}
function dF() {
  return m.jsxDEV(gC, {
    children: m.jsxDEV(cF, {}, void 0, false, {
      fileName: "/app/applet/src/App.tsx",
      lineNumber: 193,
      columnNumber: 7
    }, this)
  }, void 0, false, {
    fileName: "/app/applet/src/App.tsx",
    lineNumber: 192,
    columnNumber: 5
  }, this);
}
if (typeof window !== "undefined") {
  const r2 = (a) => {
    const o = String(a || "");
    return o.includes("WebSocket closed without opened") || o.includes("failed to connect to websocket") || o.includes("@vite/client") && o.includes("WebSocket");
  };
  window.addEventListener("error", (a) => {
    if (r2(a.message) || r2(a.error)) {
      a.stopImmediatePropagation();
      a.preventDefault();
    }
  });
  window.addEventListener("unhandledrejection", (a) => {
    if (r2(a.reason)) {
      a.stopImmediatePropagation();
      a.preventDefault();
    }
  });
  const i = console.error;
  console.error = (...a) => {
    if (!a.some((o) => r2(o))) {
      i.apply(console, a);
    }
  };
}
VR.createRoot(document.getElementById("root")).render(m.jsxDEV(je.StrictMode, {
  children: m.jsxDEV(dF, {}, void 0, false, {
    fileName: "/app/applet/src/main.tsx",
    lineNumber: 42,
    columnNumber: 5
  }, void 0)
}, void 0, false, {
  fileName: "/app/applet/src/main.tsx",
  lineNumber: 41,
  columnNumber: 3
}, void 0));

