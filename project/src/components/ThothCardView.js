import { je, m } from '../runtime.js';
import { Ya } from '../i18n/language.js';
import { Cr, JD, K1, Sl, Tc, VL, XD, YD, YR, Yx, Z1, d0, lg, nA, q1, rA, sA, zc } from '../lib/icons.js';

const gu = ({
  card: r2,
  isFlipped: i = true,
  size: a = "md",
  showDetailsOnTap: o = false,
  onCardClick: l,
  positionTitle: c,
  isReversed: f = false,
  className: h = ""
}) => {
  const [g, y] = je.useState(false);
  const [v, S] = je.useState("spreads");
  const [A, x] = je.useState(f);
  const [E, _] = je.useState("tageskarte");
  je.useEffect(() => {
    x(f);
  }, [f]);
  const {
    t: C,
    getCardName: R,
    getCardThothTitle: M,
    getElementName: W,
    getSpreadName: U,
    getPositionTitle: le
  } = Ya();
  const be = {
    sm: "w-24 h-40 text-[10px]",
    md: "w-36 h-60 text-xs",
    lg: "w-48 h-80 text-sm",
    xl: "w-64 h-96 text-base"
  };
  const ve = (Y2, ee) => ee === "Feuer" || Y2 === "wands" ? m.jsxDEV(Tc, {
    className: "w-3 h-3 text-[#e69d45]"
  }, void 0, false, {
    fileName: "/app/applet/src/components/ThothCardView.tsx",
    lineNumber: 56,
    columnNumber: 57
  }, void 0) : ee === "Wasser" || Y2 === "cups" ? m.jsxDEV(VL, {
    className: "w-3 h-3 text-[#58a6ff]"
  }, void 0, false, {
    fileName: "/app/applet/src/components/ThothCardView.tsx",
    lineNumber: 57,
    columnNumber: 57
  }, void 0) : ee === "Luft" || Y2 === "swords" ? m.jsxDEV(Sl, {
    className: "w-3 h-3 text-[#79c0ff]"
  }, void 0, false, {
    fileName: "/app/applet/src/components/ThothCardView.tsx",
    lineNumber: 58,
    columnNumber: 57
  }, void 0) : ee === "Erde" || Y2 === "disks" ? m.jsxDEV(Yx, {
    className: "w-3 h-3 text-[#7ee787]"
  }, void 0, false, {
    fileName: "/app/applet/src/components/ThothCardView.tsx",
    lineNumber: 59,
    columnNumber: 56
  }, void 0) : m.jsxDEV(Cr, {
    className: "w-3 h-3 text-[#c5a059]"
  }, void 0, false, {
    fileName: "/app/applet/src/components/ThothCardView.tsx",
    lineNumber: 60,
    columnNumber: 12
  }, void 0);
  const ne = r2.imageUrl || tB(r2.id, r2.suit);
  const H = R(r2);
  const oe = M(r2);
  const F = W(r2.element);
  const K = () => {
    if (l) {
      l();
    } else if (o) {
      y(true);
    }
  };
  return m.jsxDEV(m.Fragment, {
    children: [m.jsxDEV("div", {
      className: `relative cursor-pointer select-none perspective-1000 ${be[a]} ${h}`,
      onClick: K,
      children: [m.jsxDEV("div", {
        className: `w-full h-full duration-700 transform-style-3d transition-transform ${i ? "" : "rotate-y-180"}`,
        children: [m.jsxDEV("div", {
          className: `absolute inset-0 rounded-lg border border-[#c5a059]/40 bg-[#121214] overflow-hidden flex flex-col justify-between p-1.5 shadow-[0_4px_25px_rgba(0,0,0,0.8)] backface-hidden transition-transform duration-500 ${f ? "rotate-180" : ""}`,
          children: [m.jsxDEV("div", {
            className: "absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(ellipse_at_top,_#c5a059_0%,_transparent_70%)]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 96,
            columnNumber: 13
          }, void 0), m.jsxDEV("div", {
            className: "relative z-10 flex items-center justify-between px-1 py-0.5 border-b border-[#27272a] text-[9px] font-mono text-[#d4d4d8]",
            children: [m.jsxDEV("div", {
              className: "flex items-center gap-1",
              children: [m.jsxDEV("span", {
                className: "text-[#c5a059] font-serif font-bold",
                children: r2.number
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 101,
                columnNumber: 17
              }, void 0), r2.hebrewLetter && m.jsxDEV("span", {
                className: "text-[#a1a1aa] text-[9px]",
                children: r2.hebrewLetter.split(" ")[0]
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 103,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 100,
              columnNumber: 15
            }, void 0), m.jsxDEV("div", {
              className: "flex items-center gap-1 text-[#a1a1aa] truncate max-w-[70px]",
              children: [ve(r2.suit, r2.element), m.jsxDEV("span", {
                className: "truncate",
                children: r2.astrology
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 108,
                columnNumber: 17
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 106,
              columnNumber: 15
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 99,
            columnNumber: 13
          }, void 0), m.jsxDEV("div", {
            className: "relative z-10 flex-1 my-1 rounded bg-[#0a0a0b] border border-[#27272a] overflow-hidden flex flex-col items-center justify-center",
            children: [ne ? m.jsxDEV("div", {
              className: "relative w-full h-full",
              children: [m.jsxDEV("img", {
                src: ne,
                alt: H,
                referrerPolicy: "no-referrer",
                className: "w-full h-full object-cover filter contrast-110 brightness-90 hover:brightness-100 transition-all duration-300"
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 117,
                columnNumber: 19
              }, void 0), m.jsxDEV("div", {
                className: "absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-transparent to-black/30 pointer-events-none"
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 123,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 116,
              columnNumber: 17
            }, void 0) : m.jsxDEV("div", {
              className: "relative w-full h-full flex flex-col items-center justify-center p-2 text-center bg-[radial-gradient(circle_at_center,_#1c1c1f_0%,_#0a0a0b_100%)]",
              children: [m.jsxDEV("div", {
                className: "absolute inset-0 opacity-10 bg-[repeating-linear-gradient(45deg,#c5a059,#c5a059_1px,transparent_1px,transparent_8px)] pointer-events-none"
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 129,
                columnNumber: 19
              }, void 0), m.jsxDEV("div", {
                className: "w-10 h-10 rounded-full border border-[#c5a059]/30 flex items-center justify-center mb-1 bg-[#121214]/60",
                children: m.jsxDEV("span", {
                  className: "text-base font-serif italic text-[#c5a059]/70",
                  children: r2.number
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 131,
                  columnNumber: 21
                }, void 0)
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 130,
                columnNumber: 19
              }, void 0), oe && m.jsxDEV("span", {
                className: "text-[8px] uppercase tracking-widest text-[#c5a059] block font-semibold truncate max-w-full px-1",
                children: ['"', oe, '"']
              }, void 0, true, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 134,
                columnNumber: 21
              }, void 0), m.jsxDEV("span", {
                className: "text-[10px] font-serif uppercase tracking-wider text-[#f4f4f5] font-bold line-clamp-1",
                children: H
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 138,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 127,
              columnNumber: 17
            }, void 0), m.jsxDEV("div", {
              className: "absolute bottom-0 inset-x-0 bg-[#0a0a0b]/85 backdrop-blur-xs px-1.5 py-0.5 text-center border-t border-[#27272a]",
              children: [oe && m.jsxDEV("div", {
                className: "text-[8px] uppercase tracking-widest text-[#c5a059] truncate font-medium",
                children: ['"', oe, '"']
              }, void 0, true, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 147,
                columnNumber: 19
              }, void 0), m.jsxDEV("div", {
                className: "text-[9px] font-serif font-bold text-[#f4f4f5] tracking-wide truncate",
                children: H
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 151,
                columnNumber: 17
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 145,
              columnNumber: 15
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 113,
            columnNumber: 13
          }, void 0), m.jsxDEV("div", {
            className: "relative z-10 px-1 pt-0.5 border-t border-[#27272a] text-center",
            children: c ? m.jsxDEV("span", {
              className: "text-[8px] uppercase tracking-wider text-[#c5a059] font-mono block truncate",
              children: c
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 160,
              columnNumber: 17
            }, void 0) : m.jsxDEV("div", {
              className: "flex items-center justify-between text-[8px] text-[#71717a] font-mono",
              children: [m.jsxDEV("span", {
                className: "uppercase",
                children: F
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 165,
                columnNumber: 19
              }, void 0), m.jsxDEV("span", {
                className: "text-[#c5a059]/60",
                children: "THOTH"
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 166,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 164,
              columnNumber: 17
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 158,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothCardView.tsx",
          lineNumber: 90,
          columnNumber: 11
        }, void 0), m.jsxDEV("div", {
          className: "absolute inset-0 rounded-lg border border-[#c5a059]/50 bg-[#0a0a0b] p-1.5 flex flex-col items-center justify-center overflow-hidden rotate-y-180 shadow-[0_4px_30px_rgba(0,0,0,0.9)] backface-hidden",
          children: [m.jsxDEV("img", {
            src: Bx,
            alt: "Grim Tarot Card Back",
            referrerPolicy: "no-referrer",
            className: "w-full h-full object-cover rounded filter contrast-125 brightness-90"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 176,
            columnNumber: 13
          }, void 0), m.jsxDEV("div", {
            className: "absolute inset-0 bg-[#0a0a0b]/20 pointer-events-none rounded"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 182,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothCardView.tsx",
          lineNumber: 175,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ThothCardView.tsx",
        lineNumber: 82,
        columnNumber: 9
      }, void 0), f && i && m.jsxDEV("div", {
        className: "absolute -top-1.5 -right-1 z-20 pointer-events-none",
        children: m.jsxDEV("span", {
          className: "inline-flex items-center gap-0.5 px-1 py-0.2 text-[8px] font-mono font-bold uppercase bg-[#18181b]/95 text-[#e69d45] border border-[#e69d45]/70 rounded shadow-lg backdrop-blur-xs",
          children: "\u21B7"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ThothCardView.tsx",
          lineNumber: 189,
          columnNumber: 13
        }, void 0)
      }, void 0, false, {
        fileName: "/app/applet/src/components/ThothCardView.tsx",
        lineNumber: 188,
        columnNumber: 11
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ThothCardView.tsx",
      lineNumber: 78,
      columnNumber: 7
    }, void 0), g && m.jsxDEV("div", {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in",
      onClick: () => y(false),
      children: m.jsxDEV("div", {
        className: "relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl border border-[#c5a059]/40 bg-[#121214] text-[#d4d4d8] p-6 shadow-2xl space-y-5",
        onClick: (Y2) => Y2.stopPropagation(),
        children: [m.jsxDEV("div", {
          className: "flex items-start justify-between border-b border-[#27272a] pb-4",
          children: [m.jsxDEV("div", {
            children: [m.jsxDEV("span", {
              className: "text-[10px] font-mono text-[#c5a059] uppercase tracking-[0.2em]",
              children: ["Atu / Thoth #", r2.number]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 211,
              columnNumber: 17
            }, void 0), m.jsxDEV("h3", {
              className: "text-2xl font-serif font-bold text-[#f4f4f5] mt-0.5",
              children: H
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 214,
              columnNumber: 17
            }, void 0), m.jsxDEV("p", {
              className: "text-xs text-[#a1a1aa] italic",
              children: [r2.nameEnglish, " ", oe ? `\u2022 "${oe}"` : ""]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 215,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 210,
            columnNumber: 15
          }, void 0), m.jsxDEV("button", {
            onClick: () => y(false),
            className: "p-2 rounded-lg border border-[#27272a] bg-[#1a1a1c] text-[#a1a1aa] hover:text-[#f4f4f5] hover:border-[#c5a059]/40 transition cursor-pointer",
            children: m.jsxDEV(zc, {
              className: "w-4 h-4"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 223,
              columnNumber: 17
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 219,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothCardView.tsx",
          lineNumber: 209,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "flex items-center justify-between p-2.5 rounded-lg bg-[#0a0a0b] border border-[#27272a]",
          children: [m.jsxDEV("span", {
            className: "text-[10px] font-mono text-[#71717a] uppercase tracking-wider",
            children: "Orientierung / Kopfstand:"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 229,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "flex items-center gap-1.5",
            children: [m.jsxDEV("button", {
              type: "button",
              onClick: () => x(false),
              className: `px-3 py-1 rounded text-[11px] font-mono uppercase transition cursor-pointer ${A ? "bg-[#18181b] text-[#a1a1aa] hover:text-[#f4f4f5] border border-[#27272a]" : "bg-[#c5a059] text-[#0a0a0b] font-bold shadow"}`,
              children: ["\u2726 ", C("orientationUpright", "Aufrecht")]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 233,
              columnNumber: 17
            }, void 0), m.jsxDEV("button", {
              type: "button",
              onClick: () => x(true),
              className: `px-3 py-1 rounded text-[11px] font-mono uppercase transition flex items-center gap-1 cursor-pointer ${A ? "bg-[#e69d45] text-[#0a0a0b] font-bold shadow" : "bg-[#18181b] text-[#a1a1aa] hover:text-[#f4f4f5] border border-[#27272a]"}`,
              children: [m.jsxDEV(Z1, {
                className: "w-3 h-3"
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 253,
                columnNumber: 19
              }, void 0), " \u21B7 ", C("orientationReversed", "Umgekehrt")]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 244,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 232,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothCardView.tsx",
          lineNumber: 228,
          columnNumber: 13
        }, void 0), A && (() => {
          const Y2 = WT(r2);
          return m.jsxDEV("div", {
            className: "p-3.5 rounded-lg bg-[#1a1208] border border-[#e69d45]/50 text-xs space-y-2 animate-fade-in",
            children: [m.jsxDEV("div", {
              className: "flex items-center gap-1.5 text-[#e69d45] font-mono text-[10px] uppercase font-bold tracking-wider",
              children: [m.jsxDEV(YD, {
                className: "w-3.5 h-3.5"
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 264,
                columnNumber: 21
              }, void 0), C("reversedEnergyHeading", "Umgekehrte Energie (Kopfstand)")]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 263,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "text-[#f4d19b] leading-relaxed",
              children: [Y2.blockedEnergy, " ", Y2.internalizedFocus]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 267,
              columnNumber: 19
            }, void 0), m.jsxDEV("div", {
              className: "pt-1.5 border-t border-[#e69d45]/20 text-[#d4d4d8] space-y-1",
              children: [m.jsxDEV("span", {
                className: "text-[10px] font-mono text-[#e69d45] block font-semibold",
                children: ["\u2726 ", C("unblockAdvice", "Weg zur Kl\xE4rung & Entblockung"), ":"]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 271,
                columnNumber: 21
              }, void 0), m.jsxDEV("p", {
                className: "italic text-[#f4f4f5]",
                children: Y2.unblockAdvice
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 274,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 270,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 262,
            columnNumber: 17
          }, void 0);
        })(), m.jsxDEV("div", {
          className: "flex flex-col sm:flex-row items-center gap-4 p-4 rounded-lg bg-[#0a0a0b] border border-[#27272a]",
          children: [m.jsxDEV("div", {
            className: `w-32 h-52 flex-shrink-0 rounded-lg overflow-hidden border border-[#c5a059]/40 shadow-lg transition-transform duration-500 ${A ? "rotate-180" : ""}`,
            children: ne ? m.jsxDEV("img", {
              src: ne,
              alt: H,
              referrerPolicy: "no-referrer",
              className: "w-full h-full object-cover"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 284,
              columnNumber: 19
            }, void 0) : m.jsxDEV("div", {
              className: "w-full h-full flex flex-col items-center justify-center p-2 text-center bg-[#121214]",
              children: [m.jsxDEV("span", {
                className: "text-3xl font-serif text-[#c5a059]/50",
                children: r2.number
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 292,
                columnNumber: 21
              }, void 0), m.jsxDEV("span", {
                className: "text-xs font-serif text-[#f4f4f5] mt-2",
                children: H
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 293,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 291,
              columnNumber: 19
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 282,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "flex-1 space-y-2 text-xs",
            children: [m.jsxDEV("div", {
              className: "grid grid-cols-2 gap-2",
              children: [m.jsxDEV("div", {
                className: "p-2 rounded bg-[#121214] border border-[#27272a]",
                children: [m.jsxDEV("span", {
                  className: "text-[9px] text-[#71717a] block uppercase font-mono",
                  children: C("elementLabel", "Element")
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 301,
                  columnNumber: 21
                }, void 0), m.jsxDEV("span", {
                  className: "font-semibold text-[#c5a059] flex items-center gap-1",
                  children: [ve(r2.suit, r2.element), " ", F]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 304,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 300,
                columnNumber: 19
              }, void 0), m.jsxDEV("div", {
                className: "p-2 rounded bg-[#121214] border border-[#27272a]",
                children: [m.jsxDEV("span", {
                  className: "text-[9px] text-[#71717a] block uppercase font-mono",
                  children: C("astrologyLabel", "Astrologie")
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 309,
                  columnNumber: 21
                }, void 0), m.jsxDEV("span", {
                  className: "font-semibold text-[#d4d4d8]",
                  children: r2.astrology
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 312,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 308,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 299,
              columnNumber: 17
            }, void 0), r2.hebrewLetter && m.jsxDEV("div", {
              className: "p-2 rounded bg-[#121214] border border-[#27272a]",
              children: [m.jsxDEV("span", {
                className: "text-[9px] text-[#71717a] block uppercase font-mono",
                children: C("hebrewLetterLabel", "Hebr\xE4ischer Pfad")
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 318,
                columnNumber: 21
              }, void 0), m.jsxDEV("span", {
                className: "font-semibold text-[#c5a059]",
                children: r2.hebrewLetter
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 321,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 317,
              columnNumber: 19
            }, void 0), m.jsxDEV("div", {
              className: "flex flex-wrap gap-1 pt-1",
              children: r2.keywords.map((Y2, ee) => m.jsxDEV("span", {
                className: "text-[9px] px-2 py-0.5 rounded bg-[#1a1a1c] border border-[#27272a] text-[#a1a1aa]",
                children: Y2
              }, ee, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 327,
                columnNumber: 21
              }, void 0))
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 325,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 298,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothCardView.tsx",
          lineNumber: 281,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "flex border-b border-[#27272a] text-xs",
          children: [m.jsxDEV("button", {
            onClick: () => S("spreads"),
            className: `flex-1 py-2 font-mono text-[11px] uppercase tracking-wider text-center border-b-2 transition flex items-center justify-center gap-1.5 cursor-pointer ${v === "spreads" ? "border-[#c5a059] text-[#c5a059] font-bold bg-[#c5a059]/5" : "border-transparent text-[#71717a] hover:text-[#d4d4d8]"}`,
            children: [m.jsxDEV(K1, {
              className: "w-3.5 h-3.5"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 345,
              columnNumber: 17
            }, void 0), " ", C("positionInterpretationsTab", "7 Legesysteme")]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 337,
            columnNumber: 15
          }, void 0), m.jsxDEV("button", {
            onClick: () => S("symbolism"),
            className: `flex-1 py-2 font-mono text-[11px] uppercase tracking-wider text-center border-b-2 transition flex items-center justify-center gap-1.5 cursor-pointer ${v === "symbolism" ? "border-[#c5a059] text-[#c5a059] font-bold bg-[#c5a059]/5" : "border-transparent text-[#71717a] hover:text-[#d4d4d8]"}`,
            children: [m.jsxDEV(q1, {
              className: "w-3.5 h-3.5"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 355,
              columnNumber: 17
            }, void 0), " ", C("symbolismTab", "Crowley-Symbolik")]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 347,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothCardView.tsx",
          lineNumber: 336,
          columnNumber: 13
        }, void 0), v === "spreads" && m.jsxDEV("div", {
          className: "space-y-4 text-xs leading-relaxed animate-fade-in",
          children: [m.jsxDEV("div", {
            className: "flex gap-1.5 overflow-x-auto pb-1 text-[10px] font-mono scrollbar-none",
            children: Co.map((Y2) => {
              const ee = E === Y2.id;
              const ye = U(Y2.id, Y2.name);
              return m.jsxDEV("button", {
                onClick: () => _(Y2.id),
                className: `px-2.5 py-1.5 rounded border whitespace-nowrap transition uppercase flex items-center gap-1 cursor-pointer ${ee ? "bg-[#c5a059] text-[#0a0a0b] font-bold border-[#c5a059]" : "bg-[#0a0a0b] text-[#a1a1aa] border-[#27272a] hover:text-[#f4f4f5]"}`,
                children: [Y2.id === "tageskarte" && m.jsxDEV(d0, {
                  className: "w-3 h-3"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 377,
                  columnNumber: 51
                }, void 0), Y2.id === "drei_karten" && m.jsxDEV(JD, {
                  className: "w-3 h-3"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 378,
                  columnNumber: 52
                }, void 0), Y2.id === "vier_karten" && m.jsxDEV(Sl, {
                  className: "w-3 h-3"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 379,
                  columnNumber: 52
                }, void 0), Y2.id === "sieben_karten" && m.jsxDEV(Cr, {
                  className: "w-3 h-3"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 380,
                  columnNumber: 54
                }, void 0), Y2.id === "liebes_beziehung" && m.jsxDEV(rA, {
                  className: "w-3 h-3"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 381,
                  columnNumber: 57
                }, void 0), Y2.id === "thelemisches_kreuz" && m.jsxDEV(XD, {
                  className: "w-3 h-3"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 382,
                  columnNumber: 59
                }, void 0), Y2.id === "astrologische_haeuser" && m.jsxDEV($D, {
                  className: "w-3 h-3"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 383,
                  columnNumber: 62
                }, void 0), m.jsxDEV("span", {
                  children: ye
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 384,
                  columnNumber: 25
                }, void 0)]
              }, Y2.id, true, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 368,
                columnNumber: 23
              }, void 0);
            })
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 363,
            columnNumber: 17
          }, void 0), (() => {
            const Y2 = Co.find((ye) => ye.id === E) || Co[0];
            const ee = U(Y2.id, Y2.name);
            return m.jsxDEV("div", {
              className: "space-y-3",
              children: [m.jsxDEV("div", {
                className: "flex items-center justify-between text-[10px] font-mono text-[#c5a059] border-b border-[#27272a] pb-1.5",
                children: [m.jsxDEV("span", {
                  className: "font-bold",
                  children: [ee, " (", Y2.cardCount, " ", C("cardsCountLabel", "Karten"), ")"]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 397,
                  columnNumber: 25
                }, void 0), m.jsxDEV("span", {
                  className: "text-[#71717a]",
                  children: Y2.subtitle
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ThothCardView.tsx",
                  lineNumber: 398,
                  columnNumber: 25
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 396,
                columnNumber: 23
              }, void 0), m.jsxDEV("div", {
                className: "space-y-2.5 max-h-72 overflow-y-auto pr-1",
                children: Y2.positions.map((ye) => {
                  const ce = le(Y2.id, ye.index, ye.title);
                  const Ee = fg(r2, Y2.id, ye.index, A);
                  return m.jsxDEV("div", {
                    className: "p-3 rounded-lg bg-[#0a0a0b] border border-[#27272a] space-y-1.5",
                    children: [m.jsxDEV("div", {
                      className: "flex items-center justify-between",
                      children: [m.jsxDEV("span", {
                        className: "font-bold text-[#f4f4f5] text-[11px] font-serif",
                        children: ["#", ye.index + 1, ": ", ce]
                      }, void 0, true, {
                        fileName: "/app/applet/src/components/ThothCardView.tsx",
                        lineNumber: 408,
                        columnNumber: 33
                      }, void 0), m.jsxDEV("span", {
                        className: "text-[9px] font-mono text-[#c5a059] px-2 py-0.5 rounded bg-[#18181b] border border-[#c5a059]/30 uppercase",
                        children: Ee.positionRole
                      }, void 0, false, {
                        fileName: "/app/applet/src/components/ThothCardView.tsx",
                        lineNumber: 411,
                        columnNumber: 33
                      }, void 0)]
                    }, void 0, true, {
                      fileName: "/app/applet/src/components/ThothCardView.tsx",
                      lineNumber: 407,
                      columnNumber: 31
                    }, void 0), m.jsxDEV("p", {
                      className: "text-xs text-[#d4d4d8] leading-relaxed",
                      children: Ee.interpretation
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/ThothCardView.tsx",
                      lineNumber: 415,
                      columnNumber: 31
                    }, void 0), m.jsxDEV("div", {
                      className: "pt-1 flex items-center justify-between text-[10px] text-[#c5a059] italic border-t border-[#1a1a1c]",
                      children: m.jsxDEV("span", {
                        children: [C("cosmicAdvice", "Rat"), ": ", Ee.actionAdvice]
                      }, void 0, true, {
                        fileName: "/app/applet/src/components/ThothCardView.tsx",
                        lineNumber: 419,
                        columnNumber: 33
                      }, void 0)
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/ThothCardView.tsx",
                      lineNumber: 418,
                      columnNumber: 31
                    }, void 0), Ee.shadowWarning && m.jsxDEV("p", {
                      className: "text-[10px] text-[#ff7b72] bg-[#1e1215] px-2 py-1 rounded border border-[#ff7b72]/20",
                      children: [C("shadowSide", "Achtung"), ": ", Ee.shadowWarning]
                    }, void 0, true, {
                      fileName: "/app/applet/src/components/ThothCardView.tsx",
                      lineNumber: 422,
                      columnNumber: 33
                    }, void 0)]
                  }, ye.index, true, {
                    fileName: "/app/applet/src/components/ThothCardView.tsx",
                    lineNumber: 406,
                    columnNumber: 29
                  }, void 0);
                })
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 401,
                columnNumber: 23
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 395,
              columnNumber: 21
            }, void 0);
          })()]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothCardView.tsx",
          lineNumber: 361,
          columnNumber: 15
        }, void 0), v === "symbolism" && m.jsxDEV("div", {
          className: "space-y-4 text-xs leading-relaxed animate-fade-in",
          children: [m.jsxDEV("div", {
            children: [m.jsxDEV("h4", {
              className: "text-[10px] uppercase text-[#71717a] tracking-wider mb-1.5 font-bold flex items-center gap-1",
              children: [m.jsxDEV(q1, {
                className: "w-3.5 h-3.5 text-[#c5a059]"
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 441,
                columnNumber: 21
              }, void 0), " ", C("symbolismTab", "Symbolik nach Aleister Crowley & Frieda Harris")]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 440,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "p-3.5 rounded bg-[#0a0a0b] border border-[#27272a] text-[#a1a1aa] leading-relaxed",
              children: r2.description
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 443,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 439,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            children: [m.jsxDEV("h4", {
              className: "text-[10px] uppercase text-[#71717a] tracking-wider mb-1.5 font-bold",
              children: C("generalMeaning", "Allgemeine Bedeutung")
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 449,
              columnNumber: 19
            }, void 0), m.jsxDEV("div", {
              className: "p-3.5 rounded bg-[#1a1a1c] border border-[#c5a059]/30 space-y-2",
              children: [m.jsxDEV("p", {
                className: "text-[#f4f4f5]",
                children: r2.uprightMeaning.general
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 453,
                columnNumber: 21
              }, void 0), m.jsxDEV("p", {
                className: "text-[#c5a059] italic",
                children: [C("cosmicAdvice", "Ratschlag"), ": ", r2.uprightMeaning.advice]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 454,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 452,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 448,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
            children: [m.jsxDEV("div", {
              className: "p-3 rounded bg-[#0a0a0b] border border-[#27272a]",
              children: [m.jsxDEV("span", {
                className: "text-[9px] uppercase tracking-wider text-[#e69d45] font-bold block mb-1",
                children: C("loveMeaning", "Liebe & Partnerschaft")
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 460,
                columnNumber: 21
              }, void 0), m.jsxDEV("p", {
                className: "text-[#a1a1aa]",
                children: r2.uprightMeaning.love
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 463,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 459,
              columnNumber: 19
            }, void 0), m.jsxDEV("div", {
              className: "p-3 rounded bg-[#0a0a0b] border border-[#27272a]",
              children: [m.jsxDEV("span", {
                className: "text-[9px] uppercase tracking-wider text-[#58a6ff] font-bold block mb-1",
                children: C("careerMeaning", "Beruf & Schaffen")
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 466,
                columnNumber: 21
              }, void 0), m.jsxDEV("p", {
                className: "text-[#a1a1aa]",
                children: r2.uprightMeaning.career
              }, void 0, false, {
                fileName: "/app/applet/src/components/ThothCardView.tsx",
                lineNumber: 469,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 465,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 458,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "p-3 rounded bg-[#1e1215] border border-[#ff5555]/30",
            children: [m.jsxDEV("span", {
              className: "text-[9px] uppercase tracking-wider text-[#ff7b72] font-bold block mb-1",
              children: C("shadowSide", "Schattenseite & Elementare W\xFCrde")
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 474,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "text-[#d2a8a8]",
              children: r2.shadowMeaning
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothCardView.tsx",
              lineNumber: 477,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothCardView.tsx",
            lineNumber: 473,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothCardView.tsx",
          lineNumber: 438,
          columnNumber: 15
        }, void 0), m.jsxDEV("button", {
          onClick: () => y(false),
          className: "w-full py-3 rounded border border-[#c5a059] text-[#c5a059] text-xs uppercase tracking-widest hover:bg-[#c5a059] hover:text-[#0a0a0b] transition-colors font-bold cursor-pointer",
          children: C("closeModal", "Schlie\xDFen")
        }, void 0, false, {
          fileName: "/app/applet/src/components/ThothCardView.tsx",
          lineNumber: 482,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ThothCardView.tsx",
        lineNumber: 204,
        columnNumber: 11
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/ThothCardView.tsx",
      lineNumber: 200,
      columnNumber: 9
    }, void 0)]
  }, void 0, true, {
    fileName: "/app/applet/src/components/ThothCardView.tsx",
    lineNumber: 77,
    columnNumber: 5
  }, void 0);
};

export { gu };
