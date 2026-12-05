import { je, m } from '../runtime.js';
import { Ya } from '../i18n/language.js';
import { EL, IR, W1, Z1, ZL, c0, lg } from '../lib/icons.js';
import { gu } from './ThothCardView.js';
import { deck as JT } from '../data/deck.js';
import { spreads as Co } from '../data/spreads.js';

const rB = ({
  spread: r2,
  question: i,
  onCompleteReading: a,
  onBack: o
}) => {
  const [l, c] = je.useState([]);
  const [f, h] = je.useState(false);
  const [g, y] = je.useState([]);
  const [v, S] = je.useState(0);
  const {
    t: A,
    getCardName: x,
    getCardThothTitle: E,
    getSpreadName: _,
    getPositionTitle: C,
    getPositionDescription: R
  } = Ya();
  const [M, W] = je.useState(null);
  const [U, le] = je.useState(() => {
    const se = localStorage.getItem("grimtarot_allow_reversed");
    if (se !== null) {
      return se === "true";
    } else {
      return true;
    }
  });
  const [be, ve] = je.useState(false);
  const ne = () => {
    le((se) => {
      const xe = !se;
      localStorage.setItem("grimtarot_allow_reversed", String(xe));
      return xe;
    });
  };
  const H = je.useRef([]);
  const oe = je.useCallback(() => {
    H.current.forEach((se) => window.clearTimeout(se));
    H.current = [];
  }, []);
  const F = je.useCallback((se, xe) => {
    const Be = window.setTimeout(() => {
      H.current = H.current.filter((Se) => Se !== Be);
      se();
    }, xe);
    H.current.push(Be);
    return Be;
  }, []);
  const K = je.useCallback(() => {
    oe();
    h(true);
    W(null);
    F(() => {
      const se = [...JT];
      for (let xe = se.length - 1; xe > 0; xe--) {
        const Be = Math.floor(Math.random() * (xe + 1));
        [se[xe], se[Be]] = [se[Be], se[xe]];
      }
      c(se);
      h(false);
    }, 600);
  }, [oe, F]);
  je.useEffect(() => {
    K();
    return () => oe();
  }, [K, oe]);
  const Y2 = (se) => {
    if (g.length >= r2.cardCount || f || M) {
      return;
    }
    const xe = l[se];
    const Be = r2.positions[v];
    const Se = C(r2.id, Be.index, Be.title);
    const T = U ? Math.random() < 0.35 : false;
    const P = {
      positionIndex: Be.index,
      positionTitle: Se,
      card: xe,
      isReversed: T
    };
    const q = l.filter((re, pe) => pe !== se);
    c(q);
    W({
      drawn: P,
      isFlipped: false
    });
    F(() => {
      W((re) => re ? {
        ...re,
        isFlipped: true
      } : null);
    }, 250);
    F(() => {
      const re = [...g, P];
      y(re);
      W(null);
      if (re.length < r2.cardCount) {
        S((pe) => pe + 1);
      } else {
        F(() => {
          a(re);
        }, 900);
      }
    }, 1700);
  };
  const ee = () => {
    if (f || M || g.length >= r2.cardCount) {
      return;
    }
    const se = r2.cardCount - g.length;
    const Be = l.slice(0, se).map((T, P) => {
      const q = r2.positions[g.length + P];
      return {
        positionIndex: q.index,
        positionTitle: C(r2.id, q.index, q.title),
        card: T,
        isReversed: U ? Math.random() < 0.35 : false
      };
    });
    const Se = [...g, ...Be];
    c((T) => T.slice(se));
    W({
      drawn: Be[Be.length - 1],
      isFlipped: true
    });
    y(Se);
    F(() => {
      W(null);
      a(Se);
    }, 800);
  };
  const ye = r2.positions[v];
  const ce = ye ? C(r2.id, ye.index, ye.title) : "";
  const Ee = ye ? R(r2.id, ye.index, ye.description) : "";
  return m.jsxDEV("div", {
    className: "space-y-6 pb-28 px-4 min-h-[85vh] flex flex-col justify-between select-none",
    children: [m.jsxDEV("div", {
      children: [m.jsxDEV("div", {
        className: "flex items-center justify-between py-2 border-b border-[#27272a]",
        children: [m.jsxDEV("button", {
          onClick: o,
          className: "flex items-center gap-1.5 text-xs text-[#a1a1aa] hover:text-[#f4f4f5] px-3 py-1.5 rounded bg-[#121214] border border-[#27272a] hover:border-[#c5a059]/40 transition cursor-pointer",
          children: [m.jsxDEV(IR, {
            className: "w-3.5 h-3.5"
          }, void 0, false, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 177,
            columnNumber: 13
          }, void 0), " ", A("backToSpreadsBtn", "Zur\xFCck")]
        }, void 0, true, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 173,
          columnNumber: 11
        }, void 0), m.jsxDEV("div", {
          className: "text-right",
          children: [m.jsxDEV("span", {
            className: "text-sm font-serif font-bold text-[#f4f4f5] block",
            children: _(r2.id, r2.name)
          }, void 0, false, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 180,
            columnNumber: 13
          }, void 0), m.jsxDEV("span", {
            className: "text-[10px] text-[#71717a] font-mono uppercase tracking-wider",
            children: [g.length, " / ", r2.cardCount, " ", A("drawnCardsProgress", "gezogen")]
          }, void 0, true, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 183,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 179,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
        lineNumber: 172,
        columnNumber: 9
      }, void 0), i && m.jsxDEV("div", {
        className: "p-3 rounded bg-[#121214] border border-[#c5a059]/30 text-xs text-[#a1a1aa] mt-3",
        children: [m.jsxDEV("span", {
          className: "font-bold text-[#c5a059] block text-[9px] uppercase tracking-widest",
          children: [A("questionAsked", "Deine Frage"), ":"]
        }, void 0, true, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 191,
          columnNumber: 13
        }, void 0), m.jsxDEV("span", {
          className: "text-[#f4f4f5] italic",
          children: ['"', i, '"']
        }, void 0, true, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 194,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
        lineNumber: 190,
        columnNumber: 11
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
      lineNumber: 171,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "flex-1 flex flex-col items-center justify-center my-3 space-y-5",
      children: [g.length < r2.cardCount ? m.jsxDEV("div", {
        className: "text-center space-y-1 max-w-sm",
        children: [m.jsxDEV("div", {
          className: "inline-flex items-center gap-1 text-[10px] font-mono text-[#c5a059] uppercase tracking-[0.2em] bg-[#c5a059]/10 px-3 py-1 rounded border border-[#c5a059]/30",
          children: ["#", v + 1, ": ", ce]
        }, void 0, true, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 204,
          columnNumber: 13
        }, void 0), m.jsxDEV("p", {
          className: "text-xs text-[#a1a1aa] italic pt-1",
          children: Ee
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 207,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
        lineNumber: 203,
        columnNumber: 11
      }, void 0) : m.jsxDEV("div", {
        className: "text-center space-y-2",
        children: [m.jsxDEV(W1, {
          className: "w-8 h-8 text-[#c5a059] mx-auto animate-pulse"
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 211,
          columnNumber: 13
        }, void 0), m.jsxDEV("h3", {
          className: "text-lg font-serif font-bold text-[#f4f4f5]",
          children: A("readingCompletedTitle", "Alle Karten wurden gezogen")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 212,
          columnNumber: 13
        }, void 0), m.jsxDEV("p", {
          className: "text-xs text-[#71717a]",
          children: A("shuffling", "Berechne die kosmische Synthese...")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 215,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
        lineNumber: 210,
        columnNumber: 11
      }, void 0), m.jsxDEV("div", {
        className: "relative w-full max-w-md h-72 flex items-center justify-center",
        children: m.jsxDEV(r0, {
          mode: "wait",
          children: f ? m.jsxDEV(bs.div, {
            initial: {
              scale: 0.8,
              opacity: 0
            },
            animate: {
              scale: 1,
              opacity: 1
            },
            exit: {
              scale: 0.8,
              opacity: 0
            },
            className: "flex flex-col items-center gap-3 text-[#c5a059] text-xs uppercase tracking-widest font-mono",
            children: [m.jsxDEV("div", {
              className: "w-12 h-12 rounded-full border border-[#c5a059]/40 flex items-center justify-center bg-[#121214]",
              children: m.jsxDEV(Z1, {
                className: "w-6 h-6 animate-spin text-[#c5a059]"
              }, void 0, false, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 233,
                columnNumber: 19
              }, void 0)
            }, void 0, false, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 232,
              columnNumber: 17
            }, void 0), m.jsxDEV("span", {
              children: A("shuffling", "Mische das Deck...")
            }, void 0, false, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 235,
              columnNumber: 17
            }, void 0)]
          }, "shuffling", true, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 225,
            columnNumber: 15
          }, void 0) : M ? m.jsxDEV(bs.div, {
            initial: {
              scale: 0.5,
              y: 40,
              opacity: 0
            },
            animate: {
              scale: 1.15,
              y: 0,
              opacity: 1
            },
            exit: {
              scale: 0.6,
              y: -40,
              opacity: 0
            },
            transition: {
              duration: 0.5,
              ease: "easeOut"
            },
            className: "relative flex flex-col items-center justify-center",
            children: [m.jsxDEV("div", {
              className: "absolute -inset-10 bg-[radial-gradient(circle_at_center,#c5a059_0%,transparent_70%)] opacity-30 animate-pulse pointer-events-none"
            }, void 0, false, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 250,
              columnNumber: 17
            }, void 0), m.jsxDEV("div", {
              className: "relative w-44 h-68 perspective-1000",
              children: m.jsxDEV("div", {
                className: `w-full h-full duration-1000 transform-style-3d transition-transform ${M.isFlipped ? "" : "rotate-y-180"}`,
                children: [m.jsxDEV("div", {
                  className: "absolute inset-0 backface-hidden shadow-[0_0_40px_rgba(197,160,89,0.25)] rounded-lg",
                  children: m.jsxDEV(gu, {
                    card: M.drawn.card,
                    size: "lg",
                    isFlipped: true,
                    isReversed: M.drawn.isReversed,
                    positionTitle: M.drawn.positionTitle
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                    lineNumber: 261,
                    columnNumber: 23
                  }, void 0)
                }, void 0, false, {
                  fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                  lineNumber: 260,
                  columnNumber: 21
                }, void 0), m.jsxDEV("div", {
                  className: "absolute inset-0 rounded-lg border-2 border-[#c5a059] bg-[#0a0a0b] p-2 flex flex-col items-center justify-center overflow-hidden rotate-y-180 backface-hidden shadow-[0_0_30px_rgba(0,0,0,0.9)]",
                  children: [m.jsxDEV("img", {
                    src: Bx,
                    alt: "Card Back",
                    referrerPolicy: "no-referrer",
                    className: "w-full h-full object-cover rounded filter contrast-125 brightness-90"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                    lineNumber: 272,
                    columnNumber: 23
                  }, void 0), m.jsxDEV("div", {
                    className: "absolute inset-0 bg-[#c5a059]/10 pointer-events-none"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                    lineNumber: 278,
                    columnNumber: 23
                  }, void 0)]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                  lineNumber: 271,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 254,
                columnNumber: 19
              }, void 0)
            }, void 0, false, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 253,
              columnNumber: 17
            }, void 0), m.jsxDEV(bs.div, {
              initial: {
                opacity: 0,
                y: 10
              },
              animate: {
                opacity: 1,
                y: 0
              },
              transition: {
                delay: 0.4
              },
              className: "mt-2 text-center max-w-xs px-2",
              children: [m.jsxDEV("span", {
                className: "text-[10px] font-mono uppercase tracking-[0.2em] text-[#c5a059] block",
                children: M.drawn.positionTitle
              }, void 0, false, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 289,
                columnNumber: 19
              }, void 0), m.jsxDEV("span", {
                className: "text-sm font-serif font-bold text-[#f4f4f5] block mt-0.5",
                children: [x(M.drawn.card), " ", E(M.drawn.card) ? `\u2022 "${E(M.drawn.card)}"` : ""]
              }, void 0, true, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 292,
                columnNumber: 19
              }, void 0), M.drawn.isReversed && m.jsxDEV("span", {
                className: "inline-flex items-center gap-1 mt-1 text-[10px] font-mono uppercase bg-[#1e1408] text-[#e69d45] border border-[#e69d45]/60 px-2 py-0.5 rounded-full shadow",
                children: ["\u21B7 ", A("orientationReversed", "Umgekehrt (Kopfstand)")]
              }, void 0, true, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 299,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 283,
              columnNumber: 17
            }, void 0)]
          }, "revealing-stage", true, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 241,
            columnNumber: 15
          }, void 0) : m.jsxDEV("div", {
            className: "relative w-full h-full flex items-center justify-center",
            children: l.slice(0, 15).map((se, xe) => {
              const Be = (xe - 7) * 4;
              const Se = (xe - 7) * 11;
              return m.jsxDEV(bs.div, {
                initial: {
                  scale: 0,
                  y: 50
                },
                animate: {
                  scale: 1,
                  y: 0,
                  rotate: Be,
                  x: Se
                },
                whileHover: {
                  y: -24,
                  scale: 1.08,
                  zIndex: 50
                },
                whileTap: {
                  scale: 0.95
                },
                onClick: () => Y2(xe),
                className: "absolute cursor-pointer rounded-lg border border-[#c5a059]/40 bg-[#0a0a0b] w-24 h-40 p-1 shadow-2xl transition-shadow hover:shadow-[0_0_25px_rgba(197,160,89,0.3)] hover:border-[#c5a059]",
                style: {
                  zIndex: 20 - Math.abs(xe - 7)
                },
                children: m.jsxDEV("div", {
                  className: "w-full h-full rounded border border-[#27272a] bg-[#121214] flex flex-col items-center justify-between p-2 relative overflow-hidden",
                  children: [m.jsxDEV("img", {
                    src: Bx,
                    alt: "Deck",
                    referrerPolicy: "no-referrer",
                    className: "absolute inset-0 w-full h-full object-cover opacity-80"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                    lineNumber: 326,
                    columnNumber: 25
                  }, void 0), m.jsxDEV("div", {
                    className: "absolute inset-0 bg-[#0a0a0b]/40 pointer-events-none"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                    lineNumber: 332,
                    columnNumber: 25
                  }, void 0), m.jsxDEV("div", {
                    className: "relative z-10 w-6 h-6 rounded-full border border-[#c5a059]/40 flex items-center justify-center bg-[#0a0a0b]/80 my-auto",
                    children: m.jsxDEV(c0, {
                      className: "w-3.5 h-3.5 text-[#c5a059]"
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                      lineNumber: 334,
                      columnNumber: 27
                    }, void 0)
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                    lineNumber: 333,
                    columnNumber: 25
                  }, void 0)]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                  lineNumber: 325,
                  columnNumber: 23
                }, void 0)
              }, se.id, false, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 315,
                columnNumber: 21
              }, void 0);
            })
          }, void 0, false, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 309,
            columnNumber: 15
          }, void 0)
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 223,
          columnNumber: 11
        }, void 0)
      }, void 0, false, {
        fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
        lineNumber: 222,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "w-full max-w-md mx-auto p-2.5 rounded-lg bg-[#121214] border border-[#27272a] text-xs flex items-center justify-between",
        children: [m.jsxDEV("div", {
          className: "flex items-center gap-2",
          children: [m.jsxDEV(Z1, {
            className: `w-3.5 h-3.5 transition-colors ${U ? "text-[#e69d45]" : "text-[#71717a]"}`
          }, void 0, false, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 348,
            columnNumber: 13
          }, void 0), m.jsxDEV("div", {
            children: [m.jsxDEV("div", {
              className: "flex items-center gap-1.5",
              children: [m.jsxDEV("span", {
                className: "text-[11px] font-mono font-medium text-[#f4f4f5]",
                children: A("allowReversedCards", "Karten auf dem Kopf (Kopfstand)")
              }, void 0, false, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 351,
                columnNumber: 17
              }, void 0), m.jsxDEV("button", {
                type: "button",
                onClick: () => ve(true),
                className: "text-[#c5a059] hover:text-[#f4f4f5] text-[10px] font-mono underline cursor-pointer",
                title: "Deutungs-Philosophie",
                children: "\u2139"
              }, void 0, false, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 354,
                columnNumber: 17
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 350,
              columnNumber: 15
            }, void 0), m.jsxDEV("span", {
              className: "text-[9px] text-[#71717a] block leading-tight",
              children: U ? A("reversedCardsActive", "Aktiv: blockierte, verz\xF6gerte & innere Energie") : A("onlyUprightMode", "Nur aufrechte Karten")
            }, void 0, false, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 363,
              columnNumber: 15
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 349,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 347,
          columnNumber: 11
        }, void 0), m.jsxDEV("button", {
          type: "button",
          onClick: ne,
          className: `px-3 py-1 rounded text-[10px] font-mono uppercase tracking-wider transition cursor-pointer font-bold ${U ? "bg-[#e69d45] text-[#0a0a0b] shadow" : "bg-[#18181b] text-[#71717a] border border-[#27272a] hover:text-[#d4d4d8]"}`,
          children: U ? "AN" : "AUS"
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 370,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
        lineNumber: 346,
        columnNumber: 9
      }, void 0), g.length > 0 && m.jsxDEV("div", {
        className: "w-full max-w-md p-3 rounded-lg bg-[#121214] border border-[#27272a]",
        children: [m.jsxDEV("span", {
          className: "text-[9px] font-mono uppercase tracking-[0.2em] text-[#71717a] block text-center mb-2",
          children: [A("cardsInSpread", "Karten"), " (", g.length, ")"]
        }, void 0, true, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 386,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "flex items-center justify-center gap-2.5 overflow-x-auto py-1",
          children: g.map((se, xe) => m.jsxDEV("div", {
            className: "flex-shrink-0 text-center",
            children: [m.jsxDEV(gu, {
              card: se.card,
              size: "sm",
              isFlipped: true,
              isReversed: se.isReversed,
              showDetailsOnTap: true
            }, void 0, false, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 392,
              columnNumber: 19
            }, void 0), m.jsxDEV("div", {
              className: "mt-1 flex items-center justify-center gap-0.5",
              children: [se.isReversed && m.jsxDEV("span", {
                className: "text-[#e69d45] text-[8px] font-mono",
                children: "\u21B7"
              }, void 0, false, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 400,
                columnNumber: 42
              }, void 0), m.jsxDEV("span", {
                className: "text-[9px] text-[#c5a059] font-mono truncate max-w-[70px]",
                children: se.positionTitle
              }, void 0, false, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 401,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 399,
              columnNumber: 19
            }, void 0)]
          }, xe, true, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 391,
            columnNumber: 17
          }, void 0))
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 389,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
        lineNumber: 385,
        columnNumber: 11
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
      lineNumber: 200,
      columnNumber: 7
    }, void 0), be && m.jsxDEV("div", {
      className: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-fade-in",
      onClick: () => ve(false),
      children: m.jsxDEV("div", {
        className: "w-full max-w-md rounded-xl border border-[#c5a059]/40 bg-[#121214] p-5 space-y-4 text-xs text-[#d4d4d8] shadow-2xl",
        onClick: (se) => se.stopPropagation(),
        children: [m.jsxDEV("div", {
          className: "flex items-start justify-between border-b border-[#27272a] pb-2",
          children: [m.jsxDEV("div", {
            children: [m.jsxDEV("span", {
              className: "text-[9px] font-mono text-[#c5a059] uppercase tracking-widest block",
              children: "GrimTarot Weisheit"
            }, void 0, false, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 424,
              columnNumber: 17
            }, void 0), m.jsxDEV("h4", {
              className: "text-base font-serif font-bold text-[#f4f4f5]",
              children: A("allowReversedCards", "Karten auf dem Kopf (Kopfstand)")
            }, void 0, false, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 427,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 423,
            columnNumber: 15
          }, void 0), m.jsxDEV("button", {
            onClick: () => ve(false),
            className: "text-[#71717a] hover:text-[#f4f4f5] p-1 cursor-pointer",
            children: "\u2715"
          }, void 0, false, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 431,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 422,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "space-y-2.5 text-xs leading-relaxed",
          children: [m.jsxDEV("p", {
            className: "text-[#f4f4f5] font-serif italic bg-[#18181b] p-3 rounded border border-[#c5a059]/20",
            children: '"Wenn eine Tarotkarte auf dem Kopf steht, signalisiert dies in der Regel, dass die Energie der Karte blockiert, verz\xF6gert oder nach innen gerichtet ist. Es bedeutet nicht automatisch das Gegenteil oder eine rein negative Bedeutung, sondern zeigt oft eine Herausforderung an, die bew\xE4ltigt werden muss, oder eine Chance, die noch nicht voll ausgesch\xF6pft ist."'
          }, void 0, false, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 440,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "space-y-1.5 pt-1",
            children: [m.jsxDEV("p", {
              children: [m.jsxDEV("strong", {
                className: "text-[#c5a059] font-mono text-[10px] uppercase",
                children: "Interpretation:"
              }, void 0, false, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 445,
                columnNumber: 19
              }, void 0), " Die umgekehrte Karte kann auf Widerstand, innere Konflikte oder eine andere Perspektive hinweisen."]
            }, void 0, true, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 444,
              columnNumber: 17
            }, void 0), m.jsxDEV("p", {
              children: [m.jsxDEV("strong", {
                className: "text-[#c5a059] font-mono text-[10px] uppercase",
                children: "Umgang:"
              }, void 0, false, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 448,
                columnNumber: 19
              }, void 0), " Einige Kartenleger ignorieren umgedrehte Karten oder deuten sie als verst\xE4rkte Aspekte. Die genaue Deutung h\xE4ngt vom Legemuster und der Intuition ab."]
            }, void 0, true, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 447,
              columnNumber: 17
            }, void 0), m.jsxDEV("p", {
              children: [m.jsxDEV("strong", {
                className: "text-[#c5a059] font-mono text-[10px] uppercase",
                children: "Entstehung:"
              }, void 0, false, {
                fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
                lineNumber: 451,
                columnNumber: 19
              }, void 0), " Karten liegen verkehrt herum, wenn sie beim Mischen (durch Verdrehen des Stapels) auf den Kopf gedreht werden."]
            }, void 0, true, {
              fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
              lineNumber: 450,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
            lineNumber: 443,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 439,
          columnNumber: 13
        }, void 0), m.jsxDEV("button", {
          onClick: () => ve(false),
          className: "w-full py-2 rounded bg-[#c5a059] text-[#0a0a0b] font-bold text-xs uppercase tracking-wider cursor-pointer",
          children: A("closeModal", "Verstanden")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 456,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
        lineNumber: 418,
        columnNumber: 11
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
      lineNumber: 414,
      columnNumber: 9
    }, void 0), m.jsxDEV("div", {
      className: "grid grid-cols-2 gap-3 max-w-md mx-auto w-full",
      children: [m.jsxDEV("button", {
        onClick: K,
        disabled: f || !!M,
        className: "py-3 px-4 rounded border border-[#27272a] bg-[#121214] text-[#d4d4d8] font-sans text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:border-[#c5a059]/40 hover:bg-[#1a1a1c] transition disabled:opacity-40 cursor-pointer",
        children: [m.jsxDEV(ZL, {
          className: "w-3.5 h-3.5 text-[#c5a059]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 473,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: A("shuffleBtn", "Deck neu mischen")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 474,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
        lineNumber: 468,
        columnNumber: 9
      }, void 0), m.jsxDEV("button", {
        onClick: ee,
        disabled: f || !!M || g.length >= r2.cardCount,
        className: "py-3 px-4 rounded bg-[#c5a059] text-[#0a0a0b] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-[#c5a059]/10 hover:bg-[#d8b46e] transition disabled:opacity-40 cursor-pointer",
        children: [m.jsxDEV(EL, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 482,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: r2.cardCount === 1 ? A("dailyRitualButton", "Karte ziehen") : A("cardsCountLabel", "Alle ziehen")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
          lineNumber: 483,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
        lineNumber: 477,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
      lineNumber: 467,
      columnNumber: 7
    }, void 0)]
  }, void 0, true, {
    fileName: "/app/applet/src/components/CardShuffleDraw.tsx",
    lineNumber: 169,
    columnNumber: 5
  }, void 0);
};

export { rB };
