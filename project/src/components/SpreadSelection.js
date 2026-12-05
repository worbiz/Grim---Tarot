import { je, m } from '../runtime.js';
import { Ya } from '../i18n/language.js';
import { Cr, JD, KD, Sl, XD, d0, lL, lg, rA } from '../lib/icons.js';
import { spreads as Co } from '../data/spreads.js';

const iB = ({
  onSelectSpread: r2,
  onGoToJournal: i
}) => {
  const [a, o] = je.useState("tageskarte");
  const [l, c] = je.useState("");
  const {
    t: f,
    getSpreadName: h,
    getSpreadSubtitle: g,
    getSpreadDescription: y,
    getPositionTitle: v,
    getPositionDescription: S
  } = Ya();
  const A = (_) => {
    switch (_) {
      case "Sun":
        return m.jsxDEV(d0, {
          className: "w-5 h-5 text-[#c5a059]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 29,
          columnNumber: 16
        }, void 0);
      case "Columns3":
        return m.jsxDEV(JD, {
          className: "w-5 h-5 text-[#58a6ff]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 31,
          columnNumber: 16
        }, void 0);
      case "Compass":
        return m.jsxDEV(Sl, {
          className: "w-5 h-5 text-[#c5a059]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 33,
          columnNumber: 16
        }, void 0);
      case "Sparkles":
        return m.jsxDEV(Cr, {
          className: "w-5 h-5 text-[#c5a059]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 35,
          columnNumber: 16
        }, void 0);
      case "Heart":
        return m.jsxDEV(rA, {
          className: "w-5 h-5 text-[#ff7b72]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 37,
          columnNumber: 16
        }, void 0);
      case "PlusCircle":
        return m.jsxDEV(XD, {
          className: "w-5 h-5 text-[#e69d45]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 39,
          columnNumber: 16
        }, void 0);
      case "CircleDot":
        return m.jsxDEV($D, {
          className: "w-5 h-5 text-[#79c0ff]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 41,
          columnNumber: 16
        }, void 0);
      default:
        return m.jsxDEV(Cr, {
          className: "w-5 h-5 text-[#c5a059]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 43,
          columnNumber: 16
        }, void 0);
    }
  };
  const x = Co.find((_) => _.id === a) || Co[0];
  const E = () => {
    r2(x, l.trim() || void 0);
  };
  return m.jsxDEV("div", {
    className: "space-y-6 pb-28",
    children: [m.jsxDEV("div", {
      className: "text-center pt-2 px-4 space-y-2",
      children: [m.jsxDEV("div", {
        className: "inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#121214] border border-[#c5a059]/30 text-[#c5a059] text-[10px] font-mono uppercase tracking-widest",
        children: [m.jsxDEV(Cr, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 58,
          columnNumber: 11
        }, void 0), " ", f("spreadSelectionBadge", "Aleister Crowley Thoth Orakel")]
      }, void 0, true, {
        fileName: "/app/applet/src/components/SpreadSelection.tsx",
        lineNumber: 57,
        columnNumber: 9
      }, void 0), m.jsxDEV("h1", {
        className: "text-2xl sm:text-3xl font-serif font-bold text-[#f4f4f5] tracking-wide",
        children: f("spreadSelectionTitle", "W\xE4hle dein Legesystem")
      }, void 0, false, {
        fileName: "/app/applet/src/components/SpreadSelection.tsx",
        lineNumber: 60,
        columnNumber: 9
      }, void 0), m.jsxDEV("p", {
        className: "text-xs text-[#a1a1aa] max-w-md mx-auto leading-relaxed",
        children: f("spreadSelectionSubtitle", "7 klassische Legemuster nach der authentischen Crowley & Lady Frieda Harris Symbolik. 100% offline nutzbar.")
      }, void 0, false, {
        fileName: "/app/applet/src/components/SpreadSelection.tsx",
        lineNumber: 63,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/SpreadSelection.tsx",
      lineNumber: 56,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "px-4",
      children: m.jsxDEV(nB, {
        onStartDailyDraw: () => {
          const _ = Co.find((C) => C.id === "tageskarte") || Co[0];
          o("tageskarte");
          r2(_, "Tagesimpuls");
        },
        onGoToJournal: i
      }, void 0, false, {
        fileName: "/app/applet/src/components/SpreadSelection.tsx",
        lineNumber: 70,
        columnNumber: 9
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/SpreadSelection.tsx",
      lineNumber: 69,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "px-4",
      children: m.jsxDEV("div", {
        className: "p-4 rounded-lg bg-[#121214] border border-[#27272a] space-y-2",
        children: [m.jsxDEV("label", {
          className: "text-xs font-medium text-[#c5a059] flex items-center gap-1.5 uppercase tracking-wider text-[10px] font-mono",
          children: [m.jsxDEV(lL, {
            className: "w-3.5 h-3.5 text-[#c5a059]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/SpreadSelection.tsx",
            lineNumber: 84,
            columnNumber: 13
          }, void 0), f("questionLabel", "Deine Frage oder Absicht (Optional)")]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 83,
          columnNumber: 11
        }, void 0), m.jsxDEV("input", {
          type: "text",
          value: l,
          onChange: (_) => c(_.target.value),
          placeholder: f("questionPlaceholder", "z.B. Welcher Pfad er\xF6ffnet sich mir jetzt?"),
          className: "w-full px-3.5 py-2.5 rounded bg-[#0a0a0b] border border-[#27272a] text-xs text-[#f4f4f5] placeholder-[#71717a] focus:outline-none focus:border-[#c5a059] transition"
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 87,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/SpreadSelection.tsx",
        lineNumber: 82,
        columnNumber: 9
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/SpreadSelection.tsx",
      lineNumber: 81,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "px-4 space-y-3",
      children: Co.map((_, C) => {
        const R = _.id === a;
        const M = h(_.id, _.name);
        const W = g(_.id, _.subtitle);
        const U = y(_.id, _.description);
        return m.jsxDEV(bs.div, {
          initial: {
            opacity: 0,
            y: 8
          },
          animate: {
            opacity: 1,
            y: 0
          },
          transition: {
            delay: C * 0.04
          },
          onClick: () => o(_.id),
          className: `cursor-pointer p-4 rounded-lg border transition-all duration-200 flex items-start gap-3.5 ${R ? "bg-[#18181b] border-[#c5a059] shadow-[0_0_20px_rgba(197,160,89,0.1)]" : "bg-[#121214] border-[#27272a] hover:border-[#3f3f46] hover:bg-[#151518]"}`,
          children: [m.jsxDEV("div", {
            className: `p-2.5 rounded bg-[#0a0a0b] border ${R ? "border-[#c5a059]/60" : "border-[#27272a]"}`,
            children: A(_.iconName)
          }, void 0, false, {
            fileName: "/app/applet/src/components/SpreadSelection.tsx",
            lineNumber: 118,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "flex-1 min-w-0",
            children: [m.jsxDEV("div", {
              className: "flex items-center justify-between",
              children: [m.jsxDEV("h3", {
                className: "font-serif font-bold text-sm sm:text-base text-[#f4f4f5] truncate",
                children: M
              }, void 0, false, {
                fileName: "/app/applet/src/components/SpreadSelection.tsx",
                lineNumber: 124,
                columnNumber: 19
              }, void 0), m.jsxDEV("span", {
                className: "text-[9px] font-mono px-2 py-0.5 rounded bg-[#0a0a0b] text-[#c5a059] border border-[#c5a059]/30 whitespace-nowrap uppercase",
                children: [_.cardCount, " ", f("cardsCountLabel", "Karten")]
              }, void 0, true, {
                fileName: "/app/applet/src/components/SpreadSelection.tsx",
                lineNumber: 127,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/SpreadSelection.tsx",
              lineNumber: 123,
              columnNumber: 17
            }, void 0), m.jsxDEV("p", {
              className: "text-xs text-[#c5a059]/90 font-medium mb-1",
              children: W
            }, void 0, false, {
              fileName: "/app/applet/src/components/SpreadSelection.tsx",
              lineNumber: 131,
              columnNumber: 17
            }, void 0), m.jsxDEV("p", {
              className: "text-xs text-[#a1a1aa] line-clamp-2 leading-relaxed",
              children: U
            }, void 0, false, {
              fileName: "/app/applet/src/components/SpreadSelection.tsx",
              lineNumber: 132,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/SpreadSelection.tsx",
            lineNumber: 122,
            columnNumber: 15
          }, void 0)]
        }, _.id, true, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 106,
          columnNumber: 13
        }, void 0);
      })
    }, void 0, false, {
      fileName: "/app/applet/src/components/SpreadSelection.tsx",
      lineNumber: 98,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "px-4 pt-1",
      children: m.jsxDEV("div", {
        className: "p-4 rounded-lg bg-[#0a0a0b] border border-[#27272a] space-y-2.5",
        children: [m.jsxDEV("h4", {
          className: "text-[10px] font-mono uppercase tracking-widest text-[#71717a]",
          children: [f("cardsInSpread", "Kartenpositionen"), " (", x.positions.length, ")"]
        }, void 0, true, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 142,
          columnNumber: 11
        }, void 0), m.jsxDEV("div", {
          className: "grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs",
          children: x.positions.map((_) => {
            const C = v(x.id, _.index, _.title);
            const R = S(x.id, _.index, _.description);
            return m.jsxDEV("div", {
              className: "p-2.5 rounded bg-[#121214] border border-[#27272a]",
              children: [m.jsxDEV("span", {
                className: "font-bold text-[#f4f4f5] block text-xs",
                children: C
              }, void 0, false, {
                fileName: "/app/applet/src/components/SpreadSelection.tsx",
                lineNumber: 151,
                columnNumber: 19
              }, void 0), m.jsxDEV("span", {
                className: "text-[11px] text-[#a1a1aa] leading-tight block mt-0.5",
                children: R
              }, void 0, false, {
                fileName: "/app/applet/src/components/SpreadSelection.tsx",
                lineNumber: 152,
                columnNumber: 19
              }, void 0)]
            }, _.index, true, {
              fileName: "/app/applet/src/components/SpreadSelection.tsx",
              lineNumber: 150,
              columnNumber: 17
            }, void 0);
          })
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 145,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/SpreadSelection.tsx",
        lineNumber: 141,
        columnNumber: 9
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/SpreadSelection.tsx",
      lineNumber: 140,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "px-4 pt-1",
      children: m.jsxDEV("button", {
        onClick: E,
        className: "w-full py-3.5 rounded bg-[#c5a059] text-[#0a0a0b] font-bold text-xs uppercase tracking-widest hover:bg-[#d8b46e] transition flex items-center justify-center gap-2 shadow-lg shadow-[#c5a059]/10 cursor-pointer",
        children: [m.jsxDEV("span", {
          children: f("beginReadingBtn", "Legung beginnen")
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 166,
          columnNumber: 11
        }, void 0), m.jsxDEV(KD, {
          className: "w-4 h-4"
        }, void 0, false, {
          fileName: "/app/applet/src/components/SpreadSelection.tsx",
          lineNumber: 167,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/SpreadSelection.tsx",
        lineNumber: 162,
        columnNumber: 9
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/SpreadSelection.tsx",
      lineNumber: 161,
      columnNumber: 7
    }, void 0)]
  }, void 0, true, {
    fileName: "/app/applet/src/components/SpreadSelection.tsx",
    lineNumber: 54,
    columnNumber: 5
  }, void 0);
};
import { deck as JT } from '../data/deck.js';

export { iB };
