import { je, m } from '../runtime.js';
import { Ya } from '../i18n/language.js';
import { Cr, Gf, IL, K1, PL, Sl, Tc, YD, Yx, Z1, ZD, lg, og, tA } from '../lib/icons.js';
import { gu } from './ThothCardView.js';
import { eF } from './CardLexicon.js';
import { sB } from './ElementalDignitiesView.js';
import { Aw, RM, fg, zM } from '../lib/tarot-logic.js';

const QO = ({
  spread: r2,
  drawnCards: i,
  question: a,
  onNewReading: o,
  onGoToJournal: l
}) => {
  var T;
  const [c, f] = je.useState(((T = i[0]) == null ? void 0 : T.positionIndex) ?? 0);
  const [h, g] = je.useState("");
  const [y, v] = je.useState(false);
  const [S, A] = je.useState(null);
  const [x, E] = je.useState(false);
  const [_, C] = je.useState("cards");
  const [R, M] = je.useState("current_position");
  const [W, U] = je.useState(() => {
    const P = {};
    i.forEach((q) => {
      P[q.positionIndex] = !!q.isReversed;
    });
    return P;
  });
  const le = (P) => {
    U((q) => ({
      ...q,
      [P]: !q[P]
    }));
  };
  const {
    t: be,
    getCardName: ve,
    getCardThothTitle: ne,
    getElementName: H,
    getSpreadName: oe,
    getPositionTitle: F,
    getPositionShortLabel: K
  } = Ya();
  const Y2 = oe(r2.id, r2.name);
  const ee = i.map((P) => ({
    ...P,
    isReversed: !!W[P.positionIndex]
  }));
  const ye = ee.find((P) => P.positionIndex === c) || ee[0];
  const ce = zM(ee, Y2, a, r2.id);
  const Ee = Aw(ee, r2.id);
  const se = () => {
    const P = {
      id: `reading_${Date.now()}`,
      timestamp: Date.now(),
      spreadId: r2.id,
      spreadName: Y2,
      question: a,
      drawnCards: ee,
      notes: h,
      overallSynthesis: {
        dominantElement: ce.dominantElement,
        majorCount: ce.majorCount,
        summary: ce.summary,
        elementalAdvice: ce.elementalAdvice
      }
    };
    RM(P);
    v(true);
  };
  const xe = async () => {
    E(true);
    try {
      if (location.hostname === "app.local" || location.protocol === "file:") {
        A(be("aiAnalysisErrorFallback", "Die Online-KI-Analyse ist in dieser Offline-Version nicht verf\xFCgbar (kein Backend). Deine lokale Orakel-Deutung ist vollst\xE4ndig und wurde gespeichert."));
        return;
      }
      const P = await fetch("/api/tarot-ai-interpretation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          spreadName: Y2,
          question: a,
          drawnCards: ee.map((re) => ({
            position: F(r2.id, re.positionIndex, re.positionTitle),
            cardName: ve(re.card),
            thothTitle: ne(re.card),
            element: H(re.card.element),
            astrology: re.card.astrology,
            keywords: re.card.keywords,
            isReversed: re.isReversed
          }))
        })
      });
      if (!P.ok) {
        throw new Error("AI analysis API returned error");
      }
      const q = await P.json();
      A(q.interpretation);
    } catch {
      A(be("aiAnalysisErrorFallback", "Die Online-KI-Analyse ist in dieser Offline-Version nicht verf\xFCgbar (kein Backend). Deine lokale Orakel-Deutung ist vollst\xE4ndig und wurde gespeichert."));
    } finally {
      E(false);
    }
  };
  const Be = (P) => {
    const q = H(P);
    switch (P) {
      case "Feuer":
        return m.jsxDEV("span", {
          className: "inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-[#1e1212] text-[#e69d45] border border-[#e69d45]/30 uppercase font-mono",
          children: [m.jsxDEV(Tc, {
            className: "w-3 h-3 text-[#e69d45]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 142,
            columnNumber: 172
          }, void 0), " ", q]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 142,
          columnNumber: 16
        }, void 0);
      case "Wasser":
        return m.jsxDEV("span", {
          className: "inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-[#0f172a] text-[#58a6ff] border border-[#58a6ff]/30 uppercase font-mono",
          children: [m.jsxDEV(Sl, {
            className: "w-3 h-3 text-[#58a6ff]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 144,
            columnNumber: 172
          }, void 0), " ", q]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 144,
          columnNumber: 16
        }, void 0);
      case "Luft":
        return m.jsxDEV("span", {
          className: "inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-[#0c1a24] text-[#79c0ff] border border-[#79c0ff]/30 uppercase font-mono",
          children: [m.jsxDEV(Sl, {
            className: "w-3 h-3 text-[#79c0ff]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 146,
            columnNumber: 172
          }, void 0), " ", q]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 146,
          columnNumber: 16
        }, void 0);
      case "Erde":
        return m.jsxDEV("span", {
          className: "inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-[#0e1e17] text-[#7ee787] border border-[#7ee787]/30 uppercase font-mono",
          children: [m.jsxDEV(Yx, {
            className: "w-3 h-3 text-[#7ee787]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 148,
            columnNumber: 172
          }, void 0), " ", q]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 148,
          columnNumber: 16
        }, void 0);
      default:
        return m.jsxDEV("span", {
          className: "inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-[#1c1c1f] text-[#c5a059] border border-[#c5a059]/30 uppercase font-mono",
          children: [m.jsxDEV(Cr, {
            className: "w-3 h-3 text-[#c5a059]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 150,
            columnNumber: 172
          }, void 0), " ", q]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 150,
          columnNumber: 16
        }, void 0);
    }
  };
  const Se = (P, q = false) => {
    const re = ye.positionIndex === P.positionIndex;
    const pe = K(r2.id, P.positionIndex, P.positionTitle);
    const De = !!W[P.positionIndex];
    return m.jsxDEV(bs.div, {
      whileHover: {
        scale: 1.05
      },
      onClick: () => f(P.positionIndex),
      className: `relative cursor-pointer p-1 rounded-lg transition text-center ${re ? "ring-1 ring-[#c5a059] bg-[#c5a059]/15" : "opacity-85 hover:opacity-100"}`,
      children: [m.jsxDEV(gu, {
        card: P.card,
        size: "sm",
        isFlipped: true,
        isReversed: De
      }, void 0, false, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 169,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "mt-1 flex items-center justify-center gap-0.5",
        children: [De && m.jsxDEV("span", {
          className: "text-[#e69d45] text-[9px] font-mono",
          children: "\u21B7"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 176,
          columnNumber: 30
        }, void 0), m.jsxDEV("span", {
          className: "text-[9px] font-mono text-[#d4d4d8] block text-center truncate max-w-[80px]",
          children: pe
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 177,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 175,
        columnNumber: 9
      }, void 0)]
    }, P.positionIndex, true, {
      fileName: "/app/applet/src/components/ReadingResult.tsx",
      lineNumber: 161,
      columnNumber: 7
    }, void 0);
  };
  return m.jsxDEV("div", {
    className: "space-y-6 pb-28 px-4",
    children: [m.jsxDEV("div", {
      className: "text-center pt-2 space-y-1",
      children: [m.jsxDEV("span", {
        className: "text-[10px] font-mono text-[#c5a059] uppercase tracking-[0.2em] bg-[#121214] px-3 py-1 rounded border border-[#c5a059]/30",
        children: be("readingCompletedTitle", "Deine Legung ist vollendet")
      }, void 0, false, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 189,
        columnNumber: 9
      }, void 0), m.jsxDEV("h2", {
        className: "text-2xl font-serif font-bold text-[#f4f4f5] pt-1",
        children: Y2
      }, void 0, false, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 192,
        columnNumber: 9
      }, void 0), a && m.jsxDEV("p", {
        className: "text-xs text-[#a1a1aa] italic max-w-sm mx-auto",
        children: ['"', a, '"']
      }, void 0, true, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 193,
        columnNumber: 22
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ReadingResult.tsx",
      lineNumber: 188,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "flex justify-center border-b border-[#27272a] text-xs max-w-lg mx-auto bg-[#121214] rounded-lg p-1 border",
      children: [m.jsxDEV("button", {
        type: "button",
        onClick: () => C("cards"),
        className: `flex-1 py-2 font-mono text-[10px] uppercase tracking-wider text-center rounded transition flex items-center justify-center gap-1.5 cursor-pointer ${_ === "cards" ? "bg-[#c5a059] text-[#0a0a0b] font-bold shadow" : "text-[#a1a1aa] hover:text-[#f4f4f5]"}`,
        children: [m.jsxDEV(K1, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 207,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: ["Karten (", ee.length, ")"]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 208,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 198,
        columnNumber: 9
      }, void 0), m.jsxDEV("button", {
        type: "button",
        onClick: () => C("elemental"),
        className: `flex-1 py-2 font-mono text-[10px] uppercase tracking-wider text-center rounded transition flex items-center justify-center gap-1.5 cursor-pointer ${_ === "elemental" ? "bg-[#c5a059] text-[#0a0a0b] font-bold shadow" : "text-[#a1a1aa] hover:text-[#f4f4f5]"}`,
        children: [m.jsxDEV(Tc, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 219,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: "Elementarw\xFCrden"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 220,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          className: `text-[9px] px-1.5 py-0.2 rounded font-mono ${_ === "elemental" ? "bg-[#0a0a0b] text-[#c5a059]" : "bg-[#1e1c12] text-[#c5a059] border border-[#c5a059]/30"}`,
          children: [Ee.harmonyScore, "%"]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 221,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 210,
        columnNumber: 9
      }, void 0), m.jsxDEV("button", {
        type: "button",
        onClick: () => C("synthesis"),
        className: `flex-1 py-2 font-mono text-[10px] uppercase tracking-wider text-center rounded transition flex items-center justify-center gap-1.5 cursor-pointer ${_ === "synthesis" ? "bg-[#c5a059] text-[#0a0a0b] font-bold shadow" : "text-[#a1a1aa] hover:text-[#f4f4f5]"}`,
        children: [m.jsxDEV(Cr, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 234,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: "Synthese"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 235,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 225,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ReadingResult.tsx",
      lineNumber: 197,
      columnNumber: 7
    }, void 0), _ === "cards" && m.jsxDEV("div", {
      className: "space-y-6 animate-fade-in",
      children: m.jsxDEV("div", {
        className: "p-4 rounded-lg bg-[#121214] border border-[#27272a] space-y-3 overflow-x-auto",
        children: [m.jsxDEV("h3", {
          className: "text-[10px] font-mono text-[#71717a] uppercase tracking-widest text-center",
          children: be("tapCardDetailsHint", "Tippe auf eine Karte f\xFCr tiefe Positionssymbolik")
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 244,
          columnNumber: 13
        }, void 0), r2.layoutType === "thelemic_cross" && ee.length >= 10 ? m.jsxDEV("div", {
          className: "py-2 flex flex-col md:flex-row items-center justify-center gap-6 min-w-[320px]",
          children: [m.jsxDEV("div", {
            className: "relative grid grid-cols-3 gap-2 items-center justify-items-center p-2 bg-[#0a0a0b]/60 rounded-xl border border-[#c5a059]/20",
            children: [m.jsxDEV("div", {
              className: "col-start-2",
              children: Se(ee[4])
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 254,
              columnNumber: 19
            }, void 0), m.jsxDEV("div", {
              className: "col-start-1 row-start-2",
              children: Se(ee[3])
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 258,
              columnNumber: 19
            }, void 0), m.jsxDEV("div", {
              className: "col-start-2 row-start-2 relative",
              children: [Se(ee[0]), m.jsxDEV("div", {
                className: "absolute top-0 right-0 bg-[#e69d45] text-[#0a0a0b] font-mono text-[9px] font-bold px-1 rounded shadow border border-[#0a0a0b]",
                children: "+Pos 2"
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 265,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 261,
              columnNumber: 19
            }, void 0), m.jsxDEV("div", {
              className: "col-start-3 row-start-2",
              children: Se(ee[5])
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 269,
              columnNumber: 19
            }, void 0), m.jsxDEV("div", {
              className: "col-start-2 row-start-3",
              children: Se(ee[2])
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 273,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 252,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "flex flex-col-reverse md:flex-col gap-2 p-2 bg-[#0a0a0b]/60 rounded-xl border border-[#c5a059]/20",
            children: [m.jsxDEV("span", {
              className: "text-[9px] font-mono uppercase text-[#c5a059] text-center block",
              children: "Der Stab / Pfad"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 280,
              columnNumber: 19
            }, void 0), m.jsxDEV("div", {
              className: "grid grid-cols-2 md:grid-cols-1 gap-2",
              children: [Se(ee[9]), Se(ee[8]), Se(ee[7]), Se(ee[6])]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 283,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 279,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 250,
          columnNumber: 15
        }, void 0) : r2.layoutType === "zodiac_circle" && ee.length >= 12 ? m.jsxDEV("div", {
          className: "py-3 space-y-3",
          children: [m.jsxDEV("div", {
            className: "text-center",
            children: m.jsxDEV("span", {
              className: "text-[9px] font-mono text-[#c5a059] uppercase tracking-wider bg-[#0a0a0b] px-2.5 py-0.5 rounded border border-[#c5a059]/30",
              children: "Der Zodiak-Kreis \u2022 12 H\xE4user"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 295,
              columnNumber: 19
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 294,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 py-2",
            children: ee.map((P) => Se(P))
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 299,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 293,
          columnNumber: 15
        }, void 0) : m.jsxDEV("div", {
          className: "flex flex-wrap items-center justify-center gap-3 py-2",
          children: ee.map((P) => {
            const q = ye.positionIndex === P.positionIndex;
            const re = F(r2.id, P.positionIndex, P.positionTitle);
            const pe = !!W[P.positionIndex];
            return m.jsxDEV(bs.div, {
              whileHover: {
                scale: 1.04
              },
              onClick: () => f(P.positionIndex),
              className: `relative cursor-pointer p-1 rounded-lg transition ${q ? "ring-1 ring-[#c5a059] bg-[#c5a059]/10" : "opacity-80 hover:opacity-100"}`,
              children: [m.jsxDEV(gu, {
                card: P.card,
                size: "sm",
                isFlipped: true,
                isReversed: pe
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 319,
                columnNumber: 23
              }, void 0), m.jsxDEV("div", {
                className: "mt-1 flex items-center justify-center gap-0.5",
                children: [pe && m.jsxDEV("span", {
                  className: "text-[#e69d45] text-[9px] font-mono",
                  children: "\u21B7"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingResult.tsx",
                  lineNumber: 326,
                  columnNumber: 44
                }, void 0), m.jsxDEV("span", {
                  className: "text-[9px] font-mono text-[#d4d4d8] block text-center truncate max-w-[85px]",
                  children: re
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingResult.tsx",
                  lineNumber: 327,
                  columnNumber: 25
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 325,
                columnNumber: 23
              }, void 0)]
            }, P.positionIndex, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 311,
              columnNumber: 21
            }, void 0);
          })
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 305,
          columnNumber: 15
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 243,
        columnNumber: 11
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/ReadingResult.tsx",
      lineNumber: 241,
      columnNumber: 9
    }, void 0), _ === "elemental" && m.jsxDEV("div", {
      className: "animate-fade-in",
      children: m.jsxDEV(sB, {
        drawnCards: ee,
        spreadId: r2.id,
        spreadName: Y2
      }, void 0, false, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 343,
        columnNumber: 11
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/ReadingResult.tsx",
      lineNumber: 342,
      columnNumber: 9
    }, void 0), _ === "cards" && ye && (() => {
      const P = !!W[ye.positionIndex];
      const q = fg(ye.card, r2.id, ye.positionIndex, P);
      const re = ve(ye.card);
      const pe = ne(ye.card);
      const De = F(r2.id, ye.positionIndex, ye.positionTitle);
      return m.jsxDEV(bs.div, {
        initial: {
          opacity: 0,
          y: 8
        },
        animate: {
          opacity: 1,
          y: 0
        },
        className: "p-5 rounded-lg bg-[#121214] border border-[#c5a059]/40 shadow-2xl space-y-4",
        children: [m.jsxDEV("div", {
          className: "flex items-start justify-between border-b border-[#27272a] pb-3",
          children: [m.jsxDEV("div", {
            children: [m.jsxDEV("div", {
              className: "flex items-center gap-2 flex-wrap mb-1",
              children: [m.jsxDEV("span", {
                className: "text-[10px] font-mono text-[#c5a059] uppercase tracking-wider bg-[#0a0a0b] px-2 py-0.5 rounded border border-[#c5a059]/30",
                children: [be("selectedCardPosition", "Position"), " #", ye.positionIndex + 1, ": ", De]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 375,
                columnNumber: 19
              }, void 0), m.jsxDEV("span", {
                className: "text-[9px] font-mono text-[#f4f4f5] uppercase px-2 py-0.5 rounded bg-[#1e1e24] border border-[#3f3f46]",
                children: q.positionRole
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 378,
                columnNumber: 19
              }, void 0), m.jsxDEV("button", {
                type: "button",
                onClick: () => le(ye.positionIndex),
                className: `inline-flex items-center gap-1 text-[9px] font-mono uppercase px-2 py-0.5 rounded border transition cursor-pointer ${P ? "bg-[#27170a] text-[#e69d45] border-[#e69d45]/50 hover:bg-[#341f0d]" : "bg-[#121214] text-[#a1a1aa] border-[#27272a] hover:text-[#f4f4f5]"}`,
                title: be("rotateCardAction", "Karte drehen (180\xB0)"),
                children: [m.jsxDEV(Z1, {
                  className: "w-2.5 h-2.5"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingResult.tsx",
                  lineNumber: 392,
                  columnNumber: 21
                }, void 0), m.jsxDEV("span", {
                  children: P ? `\u21B7 ${be("orientationReversed", "Umgekehrt")}` : `\u2726 ${be("orientationUpright", "Aufrecht")}`
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingResult.tsx",
                  lineNumber: 393,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 382,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 374,
              columnNumber: 17
            }, void 0), m.jsxDEV("h3", {
              className: "text-xl font-serif font-bold text-[#f4f4f5]",
              children: re
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 396,
              columnNumber: 17
            }, void 0), m.jsxDEV("p", {
              className: "text-xs text-[#a1a1aa] italic",
              children: [ye.card.nameEnglish, " ", pe ? `\u2022 "${pe}"` : ""]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 399,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 373,
            columnNumber: 15
          }, void 0), Be(ye.card.element)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 372,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-medium",
          children: [m.jsxDEV("div", {
            className: "p-2.5 rounded bg-[#0a0a0b] border border-[#27272a]",
            children: [m.jsxDEV("span", {
              className: "text-[#71717a] block text-[9px] font-mono uppercase",
              children: be("astrologyLabel", "Astrologie")
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 409,
              columnNumber: 17
            }, void 0), m.jsxDEV("span", {
              className: "text-[#d4d4d8] font-mono text-[11px] truncate block",
              children: ye.card.astrology
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 410,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 408,
            columnNumber: 15
          }, void 0), ye.card.hebrewLetter && m.jsxDEV("div", {
            className: "p-2.5 rounded bg-[#0a0a0b] border border-[#27272a]",
            children: [m.jsxDEV("span", {
              className: "text-[#71717a] block text-[9px] font-mono uppercase",
              children: be("hebrewLetterLabel", "Hebr\xE4isch")
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 414,
              columnNumber: 19
            }, void 0), m.jsxDEV("span", {
              className: "text-[#c5a059] font-mono text-[11px]",
              children: ye.card.hebrewLetter
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 415,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 413,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "p-2.5 rounded bg-[#0a0a0b] border border-[#27272a] col-span-2 sm:col-span-1",
            children: [m.jsxDEV("span", {
              className: "text-[#71717a] block text-[9px] font-mono uppercase",
              children: "Arkana"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 419,
              columnNumber: 17
            }, void 0), m.jsxDEV("span", {
              className: "text-[#a1a1aa] text-[11px]",
              children: ye.card.arcana === "major" ? be("filterMajor", "Gro\xDFe Arkana") : be("filterMinor", "Kleine Arkana")
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 420,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 418,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 407,
          columnNumber: 13
        }, void 0), P && q.reversedDynamic && m.jsxDEV("div", {
          className: "p-4 rounded-lg bg-[#1a1208] border border-[#e69d45]/60 text-xs space-y-2.5 animate-fade-in shadow-lg",
          children: [m.jsxDEV("div", {
            className: "flex items-center justify-between border-b border-[#e69d45]/20 pb-1.5",
            children: [m.jsxDEV("span", {
              className: "font-mono text-[10px] uppercase font-bold text-[#e69d45] flex items-center gap-1.5 tracking-wider",
              children: [m.jsxDEV(YD, {
                className: "w-3.5 h-3.5"
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 431,
                columnNumber: 21
              }, void 0), be("reversedEnergyHeading", "Umgekehrte Energie (Kopfstand)")]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 430,
              columnNumber: 19
            }, void 0), m.jsxDEV("span", {
              className: "text-[9px] font-mono text-[#f4d19b] bg-[#271b0c] px-2 py-0.5 rounded border border-[#e69d45]/30",
              children: "Blockiert \u2022 Verz\xF6gert \u2022 Verinnerlicht"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 434,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 429,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "space-y-1",
            children: [m.jsxDEV("span", {
              className: "text-[9px] font-mono uppercase tracking-wider text-[#e69d45] block font-semibold",
              children: "Herausforderung & Widerstand:"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 440,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "text-[#f4d19b] leading-relaxed",
              children: q.reversedDynamic.blockedEnergy
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 443,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 439,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "space-y-1",
            children: [m.jsxDEV("span", {
              className: "text-[9px] font-mono uppercase tracking-wider text-[#e69d45] block font-semibold",
              children: "Verinnerlichter Prozess & neue Perspektive:"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 449,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "text-[#f4f4f5] leading-relaxed",
              children: q.reversedDynamic.internalizedFocus
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 452,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 448,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "pt-2 border-t border-[#e69d45]/20 space-y-1 bg-[#120d06]/60 p-2.5 rounded border border-[#e69d45]/30",
            children: [m.jsxDEV("span", {
              className: "text-[9px] font-mono uppercase tracking-wider text-[#e69d45] block font-bold flex items-center gap-1",
              children: ["\u2726 ", be("unblockAdvice", "Weg zur Entblockung & L\xF6sung"), ":"]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 458,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "text-[#d4d4d8] leading-relaxed italic",
              children: q.reversedDynamic.unblockAdvice
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 461,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 457,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 428,
          columnNumber: 15
        }, void 0), m.jsxDEV("div", {
          className: "flex border-b border-[#27272a] text-xs",
          children: [m.jsxDEV("button", {
            type: "button",
            onClick: () => M("current_position"),
            className: `flex-1 py-2 font-mono text-[10px] uppercase tracking-wider text-center border-b-2 transition flex items-center justify-center gap-1.5 cursor-pointer ${R === "current_position" ? "border-[#c5a059] text-[#c5a059] font-bold bg-[#c5a059]/5" : "border-transparent text-[#71717a] hover:text-[#d4d4d8]"}`,
            children: [m.jsxDEV(Sl, {
              className: "w-3 h-3"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 479,
              columnNumber: 17
            }, void 0), " ", be("positionInterpretationsTab", "Position & Deutung")]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 470,
            columnNumber: 15
          }, void 0), m.jsxDEV("button", {
            type: "button",
            onClick: () => M("all_positions"),
            className: `flex-1 py-2 font-mono text-[10px] uppercase tracking-wider text-center border-b-2 transition flex items-center justify-center gap-1.5 cursor-pointer ${R === "all_positions" ? "border-[#c5a059] text-[#c5a059] font-bold bg-[#c5a059]/5" : "border-transparent text-[#71717a] hover:text-[#d4d4d8]"}`,
            children: [m.jsxDEV(K1, {
              className: "w-3 h-3"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 490,
              columnNumber: 17
            }, void 0), " ", Y2]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 481,
            columnNumber: 15
          }, void 0), m.jsxDEV("button", {
            type: "button",
            onClick: () => M("symbolism"),
            className: `flex-1 py-2 font-mono text-[10px] uppercase tracking-wider text-center border-b-2 transition flex items-center justify-center gap-1.5 cursor-pointer ${R === "symbolism" ? "border-[#c5a059] text-[#c5a059] font-bold bg-[#c5a059]/5" : "border-transparent text-[#71717a] hover:text-[#d4d4d8]"}`,
            children: [m.jsxDEV(og, {
              className: "w-3 h-3"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 501,
              columnNumber: 17
            }, void 0), " ", be("symbolismTab", "Buch Thoth")]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 492,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 469,
          columnNumber: 13
        }, void 0), R === "current_position" && m.jsxDEV("div", {
          className: "space-y-3 text-xs leading-relaxed animate-fade-in",
          children: [m.jsxDEV("div", {
            className: "p-4 rounded-lg bg-[#18181b] border border-[#c5a059]/40 space-y-2",
            children: [m.jsxDEV("div", {
              className: "text-[10px] font-mono uppercase tracking-widest text-[#c5a059] font-bold flex items-center justify-between",
              children: [m.jsxDEV("span", {
                className: "flex items-center gap-1.5",
                children: [m.jsxDEV(Sl, {
                  className: "w-3.5 h-3.5 text-[#c5a059]"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingResult.tsx",
                  lineNumber: 511,
                  columnNumber: 23
                }, void 0), " ", De]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 510,
                columnNumber: 21
              }, void 0), m.jsxDEV("span", {
                className: "text-[9px] text-[#a1a1aa] normal-case font-sans",
                children: [Y2, " \u2022 Pos. #", ye.positionIndex + 1]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 513,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 509,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "text-sm font-serif leading-relaxed text-[#f4f4f5] pt-1",
              children: q.interpretation
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 517,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 508,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "p-3.5 rounded-lg bg-[#0a0a0b] border border-[#27272a] space-y-1",
            children: [m.jsxDEV("span", {
              className: "font-mono text-[9px] uppercase tracking-wider text-[#c5a059] font-bold block flex items-center gap-1",
              children: [m.jsxDEV(Cr, {
                className: "w-3 h-3 text-[#c5a059]"
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 524,
                columnNumber: 21
              }, void 0), " ", be("cosmicAdvice", "Ratschlag des Thoth"), ":"]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 523,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "text-[#d4d4d8] leading-relaxed italic",
              children: q.actionAdvice
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 526,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 522,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "p-3 rounded-lg bg-[#0a0a0b] border border-[#27272a] space-y-1",
            children: [m.jsxDEV("span", {
              className: "font-mono text-[9px] uppercase tracking-wider text-[#71717a] block",
              children: [be("symbolismTab", "Esoterischer Crowley-Kontext"), ":"]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 532,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "text-[#a1a1aa] font-mono text-[11px] leading-relaxed",
              children: q.esotericContext
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 535,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 531,
            columnNumber: 17
          }, void 0), q.shadowWarning && m.jsxDEV("div", {
            className: "p-3 rounded-lg bg-[#1e1215] border border-[#ff7b72]/40 text-xs space-y-1",
            children: [m.jsxDEV("span", {
              className: "font-mono text-[9px] uppercase tracking-wider text-[#ff7b72] font-bold flex items-center gap-1.5",
              children: [m.jsxDEV(ZD, {
                className: "w-3.5 h-3.5"
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 543,
                columnNumber: 23
              }, void 0), " ", be("shadowSide", "Schattenseite & Herausforderung"), ":"]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 542,
              columnNumber: 21
            }, void 0), m.jsxDEV("p", {
              className: "text-[#d2a8a8] leading-relaxed",
              children: q.shadowWarning
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 545,
              columnNumber: 21
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 541,
            columnNumber: 19
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 507,
          columnNumber: 15
        }, void 0), R === "all_positions" && m.jsxDEV("div", {
          className: "space-y-3 text-xs leading-relaxed animate-fade-in",
          children: [m.jsxDEV("p", {
            className: "text-[11px] text-[#a1a1aa] italic",
            children: ['"', re, '" \u2014 ', Y2, ":"]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 556,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "space-y-2.5 max-h-96 overflow-y-auto pr-1",
            children: r2.positions.map((ke) => {
              const Ce = fg(ye.card, r2.id, ke.index, P);
              const Oe = ke.index === ye.positionIndex;
              const $e = F(r2.id, ke.index, ke.title);
              return m.jsxDEV("div", {
                className: `p-3 rounded-lg border transition ${Oe ? "bg-[#18181b] border-[#c5a059]/60 ring-1 ring-[#c5a059]/30" : "bg-[#0a0a0b] border-[#27272a]"}`,
                children: [m.jsxDEV("div", {
                  className: "flex items-center justify-between mb-1",
                  children: [m.jsxDEV("span", {
                    className: `text-[10px] font-mono uppercase font-bold ${Oe ? "text-[#c5a059]" : "text-[#a1a1aa]"}`,
                    children: ["#", ke.index + 1, ": ", $e, " ", Oe && "\u2190"]
                  }, void 0, true, {
                    fileName: "/app/applet/src/components/ReadingResult.tsx",
                    lineNumber: 574,
                    columnNumber: 27
                  }, void 0), m.jsxDEV("span", {
                    className: "text-[9px] font-mono text-[#71717a] px-1.5 py-0.5 rounded bg-[#121214] border border-[#27272a]",
                    children: Ce.positionRole
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/ReadingResult.tsx",
                    lineNumber: 577,
                    columnNumber: 27
                  }, void 0)]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ReadingResult.tsx",
                  lineNumber: 573,
                  columnNumber: 25
                }, void 0), m.jsxDEV("p", {
                  className: "text-xs text-[#d4d4d8] leading-relaxed mt-1",
                  children: Ce.interpretation
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingResult.tsx",
                  lineNumber: 581,
                  columnNumber: 25
                }, void 0), m.jsxDEV("p", {
                  className: "text-[11px] text-[#c5a059] italic mt-1.5",
                  children: [be("cosmicAdvice", "Rat"), ": ", Ce.actionAdvice]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ReadingResult.tsx",
                  lineNumber: 584,
                  columnNumber: 25
                }, void 0)]
              }, ke.index, true, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 565,
                columnNumber: 23
              }, void 0);
            })
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 559,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 555,
          columnNumber: 15
        }, void 0), R === "symbolism" && m.jsxDEV("div", {
          className: "space-y-3 text-xs leading-relaxed animate-fade-in",
          children: [m.jsxDEV("div", {
            className: "p-3.5 rounded bg-[#0a0a0b] border border-[#27272a] text-[#a1a1aa] space-y-1",
            children: [m.jsxDEV("span", {
              className: "font-bold text-[#f4f4f5] block mb-1 text-[10px] uppercase font-mono tracking-wider",
              children: [be("symbolismTab", "Symbolik nach Aleister Crowley & Lady Frieda Harris"), ":"]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 598,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "leading-relaxed",
              children: ye.card.description
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 601,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 597,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "p-3 rounded bg-[#0a0a0b] border border-[#27272a] space-y-1",
            children: [m.jsxDEV("span", {
              className: "font-bold text-[#c5a059] block text-[10px] uppercase font-mono tracking-wider",
              children: "Schl\xFCsselbegriffe:"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 605,
              columnNumber: 19
            }, void 0), m.jsxDEV("div", {
              className: "flex flex-wrap gap-1.5 pt-1",
              children: ye.card.keywords.map((ke, Ce) => m.jsxDEV("span", {
                className: "text-[10px] px-2 py-0.5 rounded bg-[#18181b] border border-[#3f3f46] text-[#d4d4d8]",
                children: ke
              }, Ce, false, {
                fileName: "/app/applet/src/components/ReadingResult.tsx",
                lineNumber: 610,
                columnNumber: 23
              }, void 0))
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 608,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 604,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            className: "p-3 rounded bg-[#1e1215] border border-[#ff5555]/30",
            children: [m.jsxDEV("span", {
              className: "text-[9px] uppercase tracking-wider text-[#ff7b72] font-bold block mb-1",
              children: [be("shadowSide", "Schattenseite & Herausforderung"), ":"]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 618,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "text-[#d2a8a8]",
              children: ye.card.shadowMeaning
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 621,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 617,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 596,
          columnNumber: 15
        }, void 0)]
      }, `${ye.positionIndex}_${P}`, true, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 365,
        columnNumber: 11
      }, void 0);
    })(), (_ === "synthesis" || _ === "cards") && m.jsxDEV("div", {
      className: "space-y-6",
      children: [m.jsxDEV("div", {
        className: "p-5 rounded-lg bg-[#121214] border border-[#27272a] space-y-3.5",
        children: [m.jsxDEV("h3", {
          className: "text-xs font-mono uppercase tracking-[0.2em] text-[#c5a059] flex items-center justify-between",
          children: [m.jsxDEV("span", {
            className: "flex items-center gap-2",
            children: [m.jsxDEV(Cr, {
              className: "w-3.5 h-3.5 text-[#c5a059]"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 636,
              columnNumber: 17
            }, void 0), " ", be("synthesisTitle", "Gesamtsynthese der Legung")]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 635,
            columnNumber: 15
          }, void 0), m.jsxDEV("span", {
            className: "text-[10px] font-mono text-[#a1a1aa] normal-case",
            children: ["Harmonie-Index: ", m.jsxDEV("strong", {
              className: "text-[#c5a059]",
              children: [Ee.harmonyScore, "%"]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 639,
              columnNumber: 33
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 638,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 634,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: `grid ${ce.reversedCount > 0 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"} gap-2 text-center text-xs`,
          children: [m.jsxDEV("div", {
            className: "p-2.5 rounded bg-[#0a0a0b] border border-[#27272a]",
            children: [m.jsxDEV("span", {
              className: "text-[#71717a] block text-[9px] font-mono uppercase",
              children: be("dominantElementTitle", "Dominanz")
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 645,
              columnNumber: 17
            }, void 0), m.jsxDEV("span", {
              className: "font-bold text-[#c5a059]",
              children: H(ce.dominantElement)
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 646,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 644,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "p-2.5 rounded bg-[#0a0a0b] border border-[#27272a]",
            children: [m.jsxDEV("span", {
              className: "text-[#71717a] block text-[9px] font-mono uppercase",
              children: be("majorArcanaTitle", "Gro\xDFe Arkana")
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 649,
              columnNumber: 17
            }, void 0), m.jsxDEV("span", {
              className: "font-bold text-[#d4d4d8]",
              children: [ce.majorCount, " ", be("cardsCountLabel", "Karten")]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 650,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 648,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "p-2.5 rounded bg-[#0a0a0b] border border-[#27272a]",
            children: [m.jsxDEV("span", {
              className: "text-[#71717a] block text-[9px] font-mono uppercase",
              children: be("filterMinor", "Kleine Arkana")
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 653,
              columnNumber: 17
            }, void 0), m.jsxDEV("span", {
              className: "font-bold text-[#a1a1aa]",
              children: [ce.minorCount, " ", be("cardsCountLabel", "Karten")]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 654,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 652,
            columnNumber: 15
          }, void 0), ce.reversedCount > 0 && m.jsxDEV("div", {
            className: "p-2.5 rounded bg-[#1a1208] border border-[#e69d45]/40",
            children: [m.jsxDEV("span", {
              className: "text-[#e69d45] block text-[9px] font-mono uppercase",
              children: be("reversedCountSummary", "Umgekehrt")
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 658,
              columnNumber: 19
            }, void 0), m.jsxDEV("span", {
              className: "font-bold text-[#e69d45]",
              children: ["\u21B7 ", ce.reversedCount, " ", be("cardsCountLabel", "Karten")]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 659,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 657,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 643,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "p-3.5 rounded bg-[#0a0a0b] border border-[#27272a] text-xs text-[#d4d4d8] leading-relaxed whitespace-pre-line",
          children: ce.summary
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 664,
          columnNumber: 13
        }, void 0), S ? m.jsxDEV("div", {
          className: "p-3.5 rounded bg-[#1a1a1c] border border-[#c5a059]/40 text-xs text-[#f4f4f5] space-y-1",
          children: [m.jsxDEV("span", {
            className: "font-bold text-[#c5a059] block text-[9px] uppercase font-mono tracking-widest",
            children: [be("cosmicAdvice", "KI-Reflexion"), ":"]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 681,
            columnNumber: 17
          }, void 0), m.jsxDEV("p", {
            className: "leading-relaxed",
            children: S
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 684,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 680,
          columnNumber: 15
        }, void 0) : m.jsxDEV("button", {
          type: "button",
          onClick: xe,
          disabled: x,
          className: "w-full py-2.5 px-3 rounded bg-[#1a1a1c] border border-[#c5a059]/30 text-[#c5a059] text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#27272a] transition disabled:opacity-50 cursor-pointer",
          children: [m.jsxDEV(Cr, {
            className: "w-3.5 h-3.5 text-[#c5a059]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 676,
            columnNumber: 17
          }, void 0), m.jsxDEV("span", {
            children: x ? "..." : be("spreadSelectionBadge", "KI-Tiefenanalyse")
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 677,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 670,
          columnNumber: 15
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 633,
        columnNumber: 11
      }, void 0), m.jsxDEV("div", {
        className: "p-4 rounded-lg bg-[#121214] border border-[#27272a] space-y-3",
        children: [m.jsxDEV("h3", {
          className: "text-[10px] font-mono uppercase tracking-widest text-[#c5a059] flex items-center gap-1.5",
          children: [m.jsxDEV(og, {
            className: "w-3.5 h-3.5 text-[#c5a059]"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 692,
            columnNumber: 15
          }, void 0), " ", be("notesLabel", "Pers\xF6nliche Notizen zu dieser Legung")]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 691,
          columnNumber: 13
        }, void 0), m.jsxDEV("textarea", {
          value: h,
          onChange: (P) => g(P.target.value),
          placeholder: be("notesPlaceholder", "Was bedeuten diese Karten f\xFCr dich in diesem Moment?..."),
          rows: 3,
          className: "w-full p-3 rounded bg-[#0a0a0b] border border-[#27272a] text-xs text-[#f4f4f5] placeholder-[#71717a] focus:outline-none focus:border-[#c5a059]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 694,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "flex flex-col sm:flex-row gap-2",
          children: [m.jsxDEV("button", {
            type: "button",
            onClick: se,
            disabled: y,
            className: `flex-1 py-3 px-3 rounded text-xs font-mono uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition cursor-pointer ${y ? "bg-[#12281a] text-[#7ee787] border border-[#7ee787]/40" : "bg-[#c5a059] text-[#0a0a0b] hover:bg-[#d8b46e]"}`,
            children: [y ? m.jsxDEV(Gf, {
              className: "w-3.5 h-3.5"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 713,
              columnNumber: 28
            }, void 0) : m.jsxDEV(IL, {
              className: "w-3.5 h-3.5"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 713,
              columnNumber: 64
            }, void 0), m.jsxDEV("span", {
              children: y ? be("savedToJournal", "\u2713 Im Tagebuch gespeichert") : be("saveToJournalBtn", "Im Tagebuch speichern")
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 714,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 703,
            columnNumber: 15
          }, void 0), m.jsxDEV("button", {
            type: "button",
            onClick: () => {
              U7({
                spreadName: Y2,
                question: a,
                timestamp: Date.now(),
                drawnCards: ee,
                summaryText: ce.summary,
                userNotes: h,
                dominantElement: ce.dominantElement,
                harmonyScore: Ee.harmonyScore,
                aiAnalysis: S
              });
            },
            className: "py-3 px-4 rounded bg-[#1a1a1c] border border-[#c5a059]/40 text-[#c5a059] hover:bg-[#27272a] hover:border-[#c5a059] text-xs font-mono uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-md",
            children: [m.jsxDEV(tA, {
              className: "w-4 h-4 text-[#c5a059]"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 734,
              columnNumber: 17
            }, void 0), m.jsxDEV("span", {
              children: be("exportPdfBtn", "PDF Exportieren")
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingResult.tsx",
              lineNumber: 735,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 717,
            columnNumber: 15
          }, void 0), y && m.jsxDEV("button", {
            type: "button",
            onClick: l,
            className: "py-3 px-4 rounded bg-[#1a1a1c] border border-[#27272a] text-[#d4d4d8] text-xs font-mono uppercase tracking-wider hover:border-[#c5a059]/40 cursor-pointer",
            children: be("viewJournalBtn", "Tagebuch \xF6ffnen")
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingResult.tsx",
            lineNumber: 739,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 702,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 690,
        columnNumber: 11
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ReadingResult.tsx",
      lineNumber: 631,
      columnNumber: 9
    }, void 0), m.jsxDEV("div", {
      children: m.jsxDEV("button", {
        type: "button",
        onClick: o,
        className: "w-full py-3.5 rounded border border-[#27272a] bg-[#121214] text-[#d4d4d8] font-mono text-xs uppercase tracking-wider hover:border-[#c5a059]/40 hover:bg-[#1a1a1c] transition flex items-center justify-center gap-2 cursor-pointer",
        children: [m.jsxDEV(PL, {
          className: "w-3.5 h-3.5 text-[#c5a059]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 759,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: be("newReadingBtn", "Neue Tarot Legung starten")
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingResult.tsx",
          lineNumber: 760,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ReadingResult.tsx",
        lineNumber: 754,
        columnNumber: 9
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/ReadingResult.tsx",
      lineNumber: 753,
      columnNumber: 7
    }, void 0)]
  }, void 0, true, {
    fileName: "/app/applet/src/components/ReadingResult.tsx",
    lineNumber: 186,
    columnNumber: 5
  }, void 0);
};


export { QO };
