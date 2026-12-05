import { je, m } from '../runtime.js';
import { Ya } from '../i18n/language.js';
import { Cr, Sl, Tc, Uf, Wf, Yx, lg, q1 } from '../lib/icons.js';

const sB = ({
  drawnCards: r2,
  spreadId: i,
  spreadName: a
}) => {
  const {
    language: o,
    getCardName: l,
    getElementName: c
  } = Ya();
  const [f, h] = je.useState(false);
  const [g, y] = je.useState(0);
  const v = Aw(r2, i);
  const S = o === "en";
  const A = (E) => {
    switch (E) {
      case "Feuer":
        return {
          text: "text-[#e69d45]",
          bg: "bg-[#e69d45]",
          border: "border-[#e69d45]/40",
          badge: "bg-[#29140a]"
        };
      case "Wasser":
        return {
          text: "text-[#58a6ff]",
          bg: "bg-[#58a6ff]",
          border: "border-[#58a6ff]/40",
          badge: "bg-[#0b1a2e]"
        };
      case "Luft":
        return {
          text: "text-[#79c0ff]",
          bg: "bg-[#79c0ff]",
          border: "border-[#79c0ff]/40",
          badge: "bg-[#0d2238]"
        };
      case "Erde":
        return {
          text: "text-[#7ee787]",
          bg: "bg-[#7ee787]",
          border: "border-[#7ee787]/40",
          badge: "bg-[#0f2416]"
        };
      default:
        return {
          text: "text-[#c5a059]",
          bg: "bg-[#c5a059]",
          border: "border-[#c5a059]/40",
          badge: "bg-[#241e10]"
        };
    }
  };
  const x = (E) => {
    switch (E) {
      case "Feuer":
        return m.jsxDEV(Tc, {
          className: "w-3.5 h-3.5 text-[#e69d45]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 47,
          columnNumber: 16
        }, void 0);
      case "Wasser":
        return m.jsxDEV(Sl, {
          className: "w-3.5 h-3.5 text-[#58a6ff]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 49,
          columnNumber: 16
        }, void 0);
      case "Luft":
        return m.jsxDEV(Sl, {
          className: "w-3.5 h-3.5 text-[#79c0ff]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 51,
          columnNumber: 16
        }, void 0);
      case "Erde":
        return m.jsxDEV(Yx, {
          className: "w-3.5 h-3.5 text-[#7ee787]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 53,
          columnNumber: 16
        }, void 0);
      default:
        return m.jsxDEV(Cr, {
          className: "w-3.5 h-3.5 text-[#c5a059]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 55,
          columnNumber: 16
        }, void 0);
    }
  };
  return m.jsxDEV("div", {
    className: "rounded-xl border border-[#c5a059]/40 bg-[#121214] p-5 space-y-6 shadow-xl text-xs",
    children: [m.jsxDEV("div", {
      className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#27272a] pb-4",
      children: [m.jsxDEV("div", {
        children: [m.jsxDEV("div", {
          className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#1e1c12] border border-[#c5a059]/40 text-[#c5a059] text-[9px] font-mono uppercase tracking-widest mb-1.5",
          children: [m.jsxDEV(Cr, {
            className: "w-3 h-3"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 65,
            columnNumber: 13
          }, void 0), S ? "Crowley & Golden Dawn Doctrine" : "Crowley & Golden Dawn Lehre"]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 64,
          columnNumber: 11
        }, void 0), m.jsxDEV("h3", {
          className: "text-lg font-serif font-bold text-[#f4f4f5]",
          children: S ? "Elemental Dignities (Elementarw\xFCrden)" : "Elementarw\xFCrden \u2013 Der Einfluss der Elemente"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 68,
          columnNumber: 11
        }, void 0), m.jsxDEV("p", {
          className: "text-[11px] text-[#a1a1aa] leading-snug",
          children: [a, ": ", S ? "Inter-elemental sympathies, enmities, and mutual reinforcement according to The Book of Thoth." : "Gegenseitige St\xE4rkung, Hemmung und alchemistische Wechselwirkung der gezogenen Karten."]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 71,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
        lineNumber: 63,
        columnNumber: 9
      }, void 0), m.jsxDEV("button", {
        type: "button",
        onClick: () => h(!f),
        className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#27272a] bg-[#18181b] text-[#c5a059] hover:bg-[#202024] hover:border-[#c5a059]/40 text-[10px] font-mono transition cursor-pointer self-start sm:self-auto",
        children: [m.jsxDEV(q1, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 84,
          columnNumber: 11
        }, void 0), m.jsxDEV("span", {
          children: f ? S ? "Hide Guide" : "Regeln verbergen" : S ? "Elemental Rules" : "Deutungsregeln"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 85,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
        lineNumber: 79,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
      lineNumber: 62,
      columnNumber: 7
    }, void 0), f && m.jsxDEV("div", {
      className: "p-4 rounded-lg bg-[#0a0a0b] border border-[#c5a059]/30 space-y-3 animate-fade-in text-xs leading-relaxed text-[#d4d4d8]",
      children: [m.jsxDEV("h4", {
        className: "font-serif font-bold text-[#f4f4f5] text-sm flex items-center gap-2",
        children: [m.jsxDEV(Cr, {
          className: "w-4 h-4 text-[#c5a059]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 93,
          columnNumber: 13
        }, void 0), S ? "The Law of Elemental Dignities (Corax / Crowley)" : "Das Gesetz der Elementarw\xFCrden nach Aleister Crowley"]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
        lineNumber: 92,
        columnNumber: 11
      }, void 0), m.jsxDEV("p", {
        children: S ? "In the Crowley Thoth Tarot, cards never exist in isolation. Their elemental nature (Fire, Water, Air, Earth) interacts directly with neighboring or paired cards in the spread:" : "Im Crowley Thoth Tarot steht keine Karte isoliert f\xFCr sich. Die Elemente (Feuer, Wasser, Luft, Erde) treten in direkten Austausch mit benachbarten oder gegen\xFCberliegenden Karten:"
      }, void 0, false, {
        fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
        lineNumber: 96,
        columnNumber: 11
      }, void 0), m.jsxDEV("div", {
        className: "grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]",
        children: [m.jsxDEV("div", {
          className: "p-2.5 rounded bg-[#18181b] border border-[#27272a] space-y-1",
          children: [m.jsxDEV("span", {
            className: "font-mono text-[#e69d45] font-bold block",
            children: ["\u25B2+\u25B3 ", S ? "Fire + Air: Friendly & Active" : "Feuer + Luft: Befreundet & Aktiv"]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 104,
            columnNumber: 15
          }, void 0), m.jsxDEV("span", {
            className: "text-[#a1a1aa] block",
            children: S ? "Air feeds the flame; Fire expands and heats Air. Ideas ignite rapid creative action." : "Luft n\xE4hrt das Feuer; Feuer erw\xE4rmt die Luft. Pl\xE4ne und Inspiration z\xFCnden sofort."
          }, void 0, false, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 107,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 103,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "p-2.5 rounded bg-[#18181b] border border-[#27272a] space-y-1",
          children: [m.jsxDEV("span", {
            className: "font-mono text-[#7ee787] font-bold block",
            children: ["\u25BC+\u25BD ", S ? "Water + Earth: Friendly & Passive" : "Wasser + Erde: Befreundet & Fruchtbar"]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 115,
            columnNumber: 15
          }, void 0), m.jsxDEV("span", {
            className: "text-[#a1a1aa] block",
            children: S ? "Water moistens soil; Earth holds and gives shape to Water. Stable, fertile manifestation." : "Wasser tr\xE4nkt die Erde; Erde schenkt Form und Halt. Stabile, tiefe Verankerung."
          }, void 0, false, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 118,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 114,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "p-2.5 rounded bg-[#18181b] border border-[#ff7b72]/30 space-y-1",
          children: [m.jsxDEV("span", {
            className: "font-mono text-[#ff7b72] font-bold block",
            children: ["\u25B2\u26A1\u25BC ", S ? "Fire + Water: Contrary & Hostile" : "Feuer + Wasser: Feindlich / Widerstreitend"]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 126,
            columnNumber: 15
          }, void 0), m.jsxDEV("span", {
            className: "text-[#a1a1aa] block",
            children: S ? "Water douses Fire; Fire boils Water into steam. Emotional conflict, burnout, or tension." : "Wasser l\xF6scht Feuer; Feuer bringt Wasser zum Kochen. Heftige emotionale Reibung."
          }, void 0, false, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 129,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 125,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "p-2.5 rounded bg-[#18181b] border border-[#ff9b72]/30 space-y-1",
          children: [m.jsxDEV("span", {
            className: "font-mono text-[#ff9b72] font-bold block",
            children: ["\u25B3\u26A1\u25BD ", S ? "Air + Earth: Contrary & Hostile" : "Luft + Erde: Feindlich / Hemmend"]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 137,
            columnNumber: 15
          }, void 0), m.jsxDEV("span", {
            className: "text-[#a1a1aa] block",
            children: S ? "Earth smothers Air; Air dries Earth into dust. Intellectual theories blocked by rigid reality." : "Erde erstickt den Wind; Wind wirbelt Staub auf. Theorie prallt auf harte Realit\xE4t."
          }, void 0, false, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 140,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 136,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
        lineNumber: 102,
        columnNumber: 11
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
      lineNumber: 91,
      columnNumber: 9
    }, void 0), m.jsxDEV("div", {
      className: "grid grid-cols-1 md:grid-cols-3 gap-4",
      children: [m.jsxDEV("div", {
        className: "p-4 rounded-lg bg-[#0a0a0b] border border-[#27272a] flex flex-col justify-between space-y-3",
        children: [m.jsxDEV("div", {
          children: [m.jsxDEV("span", {
            className: "text-[10px] font-mono text-[#71717a] uppercase tracking-wider block",
            children: S ? "Elemental Harmony Index" : "Elementarer Harmonie-Index"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 155,
            columnNumber: 13
          }, void 0), m.jsxDEV("div", {
            className: "flex items-baseline gap-2 mt-1",
            children: [m.jsxDEV("span", {
              className: "text-3xl font-serif font-bold text-[#c5a059]",
              children: [v.harmonyScore, "%"]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
              lineNumber: 159,
              columnNumber: 15
            }, void 0), m.jsxDEV("span", {
              className: "text-[10px] font-mono text-[#a1a1aa]",
              children: S ? v.harmonyLabelEnglish : v.harmonyLabelGerman
            }, void 0, false, {
              fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
              lineNumber: 162,
              columnNumber: 15
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 158,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 154,
          columnNumber: 11
        }, void 0), m.jsxDEV("div", {
          className: "w-full bg-[#18181b] rounded-full h-2 overflow-hidden border border-[#27272a]",
          children: m.jsxDEV("div", {
            className: `h-full transition-all duration-700 ${v.harmonyScore >= 70 ? "bg-gradient-to-r from-[#c5a059] to-[#7ee787]" : v.harmonyScore >= 45 ? "bg-gradient-to-r from-[#e69d45] to-[#c5a059]" : "bg-gradient-to-r from-[#ff7b72] to-[#e69d45]"}`,
            style: {
              width: `${v.harmonyScore}%`
            }
          }, void 0, false, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 170,
            columnNumber: 13
          }, void 0)
        }, void 0, false, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 169,
          columnNumber: 11
        }, void 0), m.jsxDEV("div", {
          className: "text-[11px] text-[#a1a1aa] leading-snug",
          children: [m.jsxDEV("span", {
            className: "font-mono text-[#c5a059] block font-bold mb-0.5",
            children: [S ? "Dominant Element:" : "Dominierendes Element:", " ", c(v.distribution.dominantElement)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 183,
            columnNumber: 13
          }, void 0), v.distribution.lackingElements.length > 0 && m.jsxDEV("span", {
            className: "text-[#ff9b72] block text-[10px] font-mono",
            children: [S ? "Missing:" : "Fehlt:", " ", v.distribution.lackingElements.map((E) => c(E)).join(", ")]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 187,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 182,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
        lineNumber: 153,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "md:col-span-2 p-4 rounded-lg bg-[#0a0a0b] border border-[#27272a] space-y-3",
        children: [m.jsxDEV("span", {
          className: "text-[10px] font-mono text-[#71717a] uppercase tracking-wider block",
          children: S ? "Elemental Distribution in this Reading" : "Elementare Kr\xE4fteverteilung in der Legung"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 196,
          columnNumber: 11
        }, void 0), m.jsxDEV("div", {
          className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
          children: ["Feuer", "Wasser", "Luft", "Erde"].map((E) => {
            const _ = v.distribution.counts[E];
            const C = v.distribution.percentages[E];
            const R = A(E);
            const M = v.distribution.dominantElement === E;
            return m.jsxDEV("div", {
              className: `p-2.5 rounded-lg border ${M ? `${R.border} ${R.badge} ring-1 ring-[#c5a059]/30` : "border-[#27272a] bg-[#121214]"} space-y-1.5`,
              children: [m.jsxDEV("div", {
                className: "flex items-center justify-between",
                children: [m.jsxDEV("div", {
                  className: "flex items-center gap-1.5",
                  children: [x(E), m.jsxDEV("span", {
                    className: `text-[11px] font-mono font-bold ${R.text}`,
                    children: c(E)
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                    lineNumber: 217,
                    columnNumber: 23
                  }, void 0)]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 215,
                  columnNumber: 21
                }, void 0), m.jsxDEV("span", {
                  className: "text-[10px] font-mono text-[#a1a1aa]",
                  children: [_, "x"]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 221,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                lineNumber: 214,
                columnNumber: 19
              }, void 0), m.jsxDEV("div", {
                className: "w-full bg-[#18181b] rounded-full h-1.5 overflow-hidden",
                children: m.jsxDEV("div", {
                  className: `h-full ${R.bg}`,
                  style: {
                    width: `${C}%`
                  }
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 225,
                  columnNumber: 21
                }, void 0)
              }, void 0, false, {
                fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                lineNumber: 224,
                columnNumber: 19
              }, void 0), m.jsxDEV("div", {
                className: "flex items-center justify-between text-[9px] font-mono text-[#71717a]",
                children: [m.jsxDEV("span", {
                  children: [C, "%"]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 229,
                  columnNumber: 21
                }, void 0), M && m.jsxDEV("span", {
                  className: "text-[#c5a059] font-bold",
                  children: "HERRSCHEND"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 230,
                  columnNumber: 36
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                lineNumber: 228,
                columnNumber: 19
              }, void 0)]
            }, E, true, {
              fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
              lineNumber: 208,
              columnNumber: 17
            }, void 0);
          })
        }, void 0, false, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 200,
          columnNumber: 11
        }, void 0), m.jsxDEV("div", {
          className: "p-2.5 rounded bg-[#18181b] border border-[#27272a] text-[11px] text-[#d4d4d8] leading-relaxed",
          children: [m.jsxDEV("p", {
            className: "text-[#f4f4f5]",
            children: S ? v.crowleySynthesisEnglish : v.crowleySynthesisGerman
          }, void 0, false, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 239,
            columnNumber: 13
          }, void 0), m.jsxDEV("p", {
            className: "text-[#c5a059] font-mono text-[10px] mt-1",
            children: ["\u2726 ", S ? v.elementalActionAdviceEnglish : v.elementalActionAdviceGerman]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 242,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 238,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
        lineNumber: 195,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
      lineNumber: 151,
      columnNumber: 7
    }, void 0), v.keyPairs.length > 0 && m.jsxDEV("div", {
      className: "space-y-3",
      children: [m.jsxDEV("div", {
        className: "flex items-center justify-between",
        children: [m.jsxDEV("h4", {
          className: "text-xs font-mono uppercase tracking-widest text-[#c5a059] flex items-center gap-1.5",
          children: [m.jsxDEV(Cr, {
            className: "w-3.5 h-3.5"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 254,
            columnNumber: 15
          }, void 0), S ? "Crucial Position Pairs & Dignities" : "Schl\xFCssel-Achsen & Elementar-Verbindungen"]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 253,
          columnNumber: 13
        }, void 0), m.jsxDEV("span", {
          className: "text-[10px] font-mono text-[#71717a]",
          children: [v.keyPairs.length, " ", S ? "Axes Evaluated" : "Achsen analysiert"]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
          lineNumber: 257,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
        lineNumber: 252,
        columnNumber: 11
      }, void 0), m.jsxDEV("div", {
        className: "space-y-2",
        children: v.keyPairs.map((E, _) => {
          const C = g === _;
          const R = E.relation;
          const M = l(E.cardA.card);
          const W = l(E.cardB.card);
          const U = c(E.cardA.card.element);
          const le = c(E.cardB.card.element);
          return m.jsxDEV("div", {
            className: `rounded-lg border transition ${C ? "border-[#c5a059]/50 bg-[#161619]" : "border-[#27272a] bg-[#0a0a0b] hover:border-[#3f3f46]"}`,
            children: [m.jsxDEV("button", {
              type: "button",
              onClick: () => y(C ? null : _),
              className: "w-full p-3 flex items-center justify-between text-left cursor-pointer gap-2",
              children: [m.jsxDEV("div", {
                className: "flex items-center gap-2.5 flex-wrap min-w-0",
                children: [m.jsxDEV("span", {
                  className: `text-[10px] font-mono px-2 py-0.5 rounded border uppercase font-bold ${R.badgeBg} ${R.colorClass}`,
                  children: [R.symbol, " ", S ? R.nameEnglish : R.nameGerman]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 284,
                  columnNumber: 23
                }, void 0), m.jsxDEV("span", {
                  className: "text-xs font-serif font-bold text-[#f4f4f5] truncate",
                  children: S ? E.relationshipLabelEnglish : E.relationshipLabelGerman
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 287,
                  columnNumber: 23
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                lineNumber: 283,
                columnNumber: 21
              }, void 0), m.jsxDEV("div", {
                className: "flex items-center gap-2 flex-shrink-0",
                children: [m.jsxDEV("div", {
                  className: "hidden sm:flex items-center gap-1 text-[10px] font-mono text-[#a1a1aa]",
                  children: [m.jsxDEV("span", {
                    className: "text-[#f4f4f5]",
                    children: M
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                    lineNumber: 294,
                    columnNumber: 25
                  }, void 0), m.jsxDEV("span", {
                    className: "text-[#71717a]",
                    children: ["(", U, ")"]
                  }, void 0, true, {
                    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                    lineNumber: 295,
                    columnNumber: 25
                  }, void 0), m.jsxDEV("span", {
                    className: "text-[#c5a059]",
                    children: "\u21C4"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                    lineNumber: 296,
                    columnNumber: 25
                  }, void 0), m.jsxDEV("span", {
                    className: "text-[#f4f4f5]",
                    children: W
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                    lineNumber: 297,
                    columnNumber: 25
                  }, void 0), m.jsxDEV("span", {
                    className: "text-[#71717a]",
                    children: ["(", le, ")"]
                  }, void 0, true, {
                    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                    lineNumber: 298,
                    columnNumber: 25
                  }, void 0)]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 293,
                  columnNumber: 23
                }, void 0), C ? m.jsxDEV(Wf, {
                  className: "w-4 h-4 text-[#c5a059]"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 301,
                  columnNumber: 25
                }, void 0) : m.jsxDEV(Uf, {
                  className: "w-4 h-4 text-[#71717a]"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 303,
                  columnNumber: 25
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                lineNumber: 292,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
              lineNumber: 278,
              columnNumber: 19
            }, void 0), C && m.jsxDEV("div", {
              className: "p-3 pt-0 border-t border-[#27272a] mt-1 space-y-2.5 text-xs",
              children: [m.jsxDEV("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2",
                children: [m.jsxDEV("div", {
                  className: "p-2.5 rounded bg-[#121214] border border-[#27272a] flex items-center gap-3",
                  children: [m.jsxDEV("div", {
                    className: "w-10 flex-shrink-0",
                    children: m.jsxDEV(gu, {
                      card: E.cardA.card,
                      size: "sm",
                      isFlipped: true,
                      isReversed: E.cardA.isReversed
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                      lineNumber: 315,
                      columnNumber: 29
                    }, void 0)
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                    lineNumber: 314,
                    columnNumber: 27
                  }, void 0), m.jsxDEV("div", {
                    className: "min-w-0",
                    children: [m.jsxDEV("span", {
                      className: "text-[9px] font-mono text-[#c5a059] block truncate",
                      children: ["#", E.cardA.positionIndex + 1, ": ", E.cardA.positionTitle]
                    }, void 0, true, {
                      fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                      lineNumber: 323,
                      columnNumber: 29
                    }, void 0), m.jsxDEV("span", {
                      className: "font-serif font-bold text-[#f4f4f5] text-xs block truncate",
                      children: M
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                      lineNumber: 326,
                      columnNumber: 29
                    }, void 0), m.jsxDEV("span", {
                      className: "text-[10px] text-[#a1a1aa] font-mono",
                      children: [U, " \u2022 ", E.cardA.card.astrology]
                    }, void 0, true, {
                      fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                      lineNumber: 329,
                      columnNumber: 29
                    }, void 0)]
                  }, void 0, true, {
                    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                    lineNumber: 322,
                    columnNumber: 27
                  }, void 0)]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 313,
                  columnNumber: 25
                }, void 0), m.jsxDEV("div", {
                  className: "p-2.5 rounded bg-[#121214] border border-[#27272a] flex items-center gap-3",
                  children: [m.jsxDEV("div", {
                    className: "w-10 flex-shrink-0",
                    children: m.jsxDEV(gu, {
                      card: E.cardB.card,
                      size: "sm",
                      isFlipped: true,
                      isReversed: E.cardB.isReversed
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                      lineNumber: 338,
                      columnNumber: 29
                    }, void 0)
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                    lineNumber: 337,
                    columnNumber: 27
                  }, void 0), m.jsxDEV("div", {
                    className: "min-w-0",
                    children: [m.jsxDEV("span", {
                      className: "text-[9px] font-mono text-[#c5a059] block truncate",
                      children: ["#", E.cardB.positionIndex + 1, ": ", E.cardB.positionTitle]
                    }, void 0, true, {
                      fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                      lineNumber: 346,
                      columnNumber: 29
                    }, void 0), m.jsxDEV("span", {
                      className: "font-serif font-bold text-[#f4f4f5] text-xs block truncate",
                      children: W
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                      lineNumber: 349,
                      columnNumber: 29
                    }, void 0), m.jsxDEV("span", {
                      className: "text-[10px] text-[#a1a1aa] font-mono",
                      children: [le, " \u2022 ", E.cardB.card.astrology]
                    }, void 0, true, {
                      fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                      lineNumber: 352,
                      columnNumber: 29
                    }, void 0)]
                  }, void 0, true, {
                    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                    lineNumber: 345,
                    columnNumber: 27
                  }, void 0)]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 336,
                  columnNumber: 25
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                lineNumber: 311,
                columnNumber: 23
              }, void 0), m.jsxDEV("div", {
                className: "p-3 rounded bg-[#0a0a0b] border border-[#27272a] space-y-1.5 leading-relaxed",
                children: [m.jsxDEV("p", {
                  className: "text-[#d4d4d8]",
                  children: S ? R.descriptionEnglish : R.descriptionGerman
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 361,
                  columnNumber: 25
                }, void 0), m.jsxDEV("div", {
                  className: "pt-1 flex items-start gap-1.5 text-[11px] text-[#c5a059]",
                  children: [m.jsxDEV("span", {
                    className: "font-bold font-mono",
                    children: "\u2726 Rat des Thoth:"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                    lineNumber: 365,
                    columnNumber: 27
                  }, void 0), m.jsxDEV("span", {
                    children: S ? R.alchemicalAdviceEnglish : R.alchemicalAdviceGerman
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                    lineNumber: 366,
                    columnNumber: 27
                  }, void 0)]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                  lineNumber: 364,
                  columnNumber: 25
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
                lineNumber: 360,
                columnNumber: 23
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
              lineNumber: 309,
              columnNumber: 21
            }, void 0)]
          }, _, true, {
            fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
            lineNumber: 272,
            columnNumber: 17
          }, void 0);
        })
      }, void 0, false, {
        fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
        lineNumber: 262,
        columnNumber: 11
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
      lineNumber: 251,
      columnNumber: 9
    }, void 0)]
  }, void 0, true, {
    fileName: "/app/applet/src/components/ElementalDignitiesView.tsx",
    lineNumber: 60,
    columnNumber: 5
  }, void 0);
};

export { sB };
