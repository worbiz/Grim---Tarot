import { je, m } from '../runtime.js';
import { Ya } from '../i18n/language.js';
import { lg, og, sA } from '../lib/icons.js';
import { gu } from './ThothCardView.js';
import { deck as JT } from '../data/deck.js';

const eF = () => {
  const [r2, i] = je.useState("");
  const [a, o] = je.useState("all");
  const [l, c] = je.useState("all");
  const {
    t: f,
    getCardName: h,
    getCardThothTitle: g
  } = Ya();
  const y = JT.filter((v) => {
    const S = h(v).toLowerCase();
    const A = (g(v) || "").toLowerCase();
    const x = r2.toLowerCase().trim();
    const E = x === "" || S.includes(x) || A.includes(x) || v.nameGerman.toLowerCase().includes(x) || v.nameEnglish.toLowerCase().includes(x) || v.thothTitle && v.thothTitle.toLowerCase().includes(x) || v.keywords.some((R) => R.toLowerCase().includes(x)) || v.astrology.toLowerCase().includes(x);
    const _ = a === "all" || v.arcana === a;
    const C = l === "all" || v.suit === l;
    return E && _ && C;
  });
  return m.jsxDEV("div", {
    className: "space-y-6 pb-28 px-4",
    children: [m.jsxDEV("div", {
      className: "text-center pt-2 space-y-1",
      children: [m.jsxDEV("div", {
        className: "inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#121214] border border-[#c5a059]/30 text-[#c5a059] text-[10px] font-mono uppercase tracking-widest",
        children: [m.jsxDEV(og, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardLexicon.tsx",
          lineNumber: 43,
          columnNumber: 11
        }, void 0), " ", f("lexiconBadge", "Enzyklop\xE4die")]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardLexicon.tsx",
        lineNumber: 42,
        columnNumber: 9
      }, void 0), m.jsxDEV("h2", {
        className: "text-2xl font-serif font-bold text-[#f4f4f5] pt-1",
        children: f("lexiconTitle", "Aleister Crowley Thoth Kartendeck")
      }, void 0, false, {
        fileName: "/app/applet/src/components/CardLexicon.tsx",
        lineNumber: 45,
        columnNumber: 9
      }, void 0), m.jsxDEV("p", {
        className: "text-xs text-[#a1a1aa] max-w-sm mx-auto leading-relaxed",
        children: f("lexiconSubtitle", "Alle 78 Karten mit tiefgr\xFCndigen Deutungen f\xFCr alle 7 Legesysteme, Crowley-Symbolik & Astrologie.")
      }, void 0, false, {
        fileName: "/app/applet/src/components/CardLexicon.tsx",
        lineNumber: 48,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/CardLexicon.tsx",
      lineNumber: 41,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "relative",
      children: [m.jsxDEV(sA, {
        className: "w-4 h-4 text-[#71717a] absolute left-3.5 top-1/2 -translate-y-1/2"
      }, void 0, false, {
        fileName: "/app/applet/src/components/CardLexicon.tsx",
        lineNumber: 55,
        columnNumber: 9
      }, void 0), m.jsxDEV("input", {
        type: "text",
        value: r2,
        onChange: (v) => i(v.target.value),
        placeholder: f("searchPlaceholder", "Suche nach Name, Crowley-Titel (z.B. Tugend), Widder..."),
        className: "w-full pl-10 pr-4 py-2.5 rounded bg-[#121214] border border-[#27272a] text-xs text-[#f4f4f5] placeholder-[#71717a] focus:outline-none focus:border-[#c5a059] transition font-sans"
      }, void 0, false, {
        fileName: "/app/applet/src/components/CardLexicon.tsx",
        lineNumber: 56,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/CardLexicon.tsx",
      lineNumber: 54,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "space-y-2",
      children: [m.jsxDEV("div", {
        className: "flex gap-2 text-xs overflow-x-auto pb-1",
        children: [m.jsxDEV("button", {
          onClick: () => {
            o("all");
            c("all");
          },
          className: `px-3 py-1.5 rounded border text-[11px] font-mono uppercase transition cursor-pointer ${a === "all" ? "bg-[#c5a059] text-[#0a0a0b] font-bold border-[#c5a059]" : "bg-[#121214] text-[#71717a] border-[#27272a] hover:text-[#d4d4d8]"}`,
          children: f("filterAll", "Alle 78 Karten")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardLexicon.tsx",
          lineNumber: 69,
          columnNumber: 11
        }, void 0), m.jsxDEV("button", {
          onClick: () => {
            o("major");
            c("all");
          },
          className: `px-3 py-1.5 rounded border text-[11px] font-mono uppercase transition cursor-pointer ${a === "major" ? "bg-[#c5a059] text-[#0a0a0b] font-bold border-[#c5a059]" : "bg-[#121214] text-[#71717a] border-[#27272a] hover:text-[#d4d4d8]"}`,
          children: f("filterMajor", "Gro\xDFe Arkana (Atu)")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardLexicon.tsx",
          lineNumber: 82,
          columnNumber: 11
        }, void 0), m.jsxDEV("button", {
          onClick: () => o("minor"),
          className: `px-3 py-1.5 rounded border text-[11px] font-mono uppercase transition cursor-pointer ${a === "minor" ? "bg-[#c5a059] text-[#0a0a0b] font-bold border-[#c5a059]" : "bg-[#121214] text-[#71717a] border-[#27272a] hover:text-[#d4d4d8]"}`,
          children: f("filterMinor", "Kleine Arkana")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardLexicon.tsx",
          lineNumber: 95,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardLexicon.tsx",
        lineNumber: 68,
        columnNumber: 9
      }, void 0), a !== "major" && m.jsxDEV("div", {
        className: "flex gap-2 text-xs overflow-x-auto pb-1",
        children: [m.jsxDEV("button", {
          onClick: () => c("all"),
          className: `px-2.5 py-1 rounded border text-[10px] font-mono uppercase cursor-pointer ${l === "all" ? "bg-[#27272a] text-[#f4f4f5] border-[#c5a059]/40" : "bg-[#121214] text-[#71717a] border-[#27272a]"}`,
          children: f("filterAll", "Alle")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardLexicon.tsx",
          lineNumber: 110,
          columnNumber: 13
        }, void 0), m.jsxDEV("button", {
          onClick: () => c("wands"),
          className: `px-2.5 py-1 rounded border text-[10px] font-mono uppercase cursor-pointer ${l === "wands" ? "bg-[#1e1212] text-[#e69d45] border-[#e69d45]/50" : "bg-[#121214] text-[#71717a] border-[#27272a]"}`,
          children: f("filterWands", "St\xE4be (Feuer)")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardLexicon.tsx",
          lineNumber: 120,
          columnNumber: 13
        }, void 0), m.jsxDEV("button", {
          onClick: () => c("cups"),
          className: `px-2.5 py-1 rounded border text-[10px] font-mono uppercase cursor-pointer ${l === "cups" ? "bg-[#0f172a] text-[#58a6ff] border-[#58a6ff]/50" : "bg-[#121214] text-[#71717a] border-[#27272a]"}`,
          children: f("filterCups", "Kelche (Wasser)")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardLexicon.tsx",
          lineNumber: 130,
          columnNumber: 13
        }, void 0), m.jsxDEV("button", {
          onClick: () => c("swords"),
          className: `px-2.5 py-1 rounded border text-[10px] font-mono uppercase cursor-pointer ${l === "swords" ? "bg-[#0c1a24] text-[#79c0ff] border-[#79c0ff]/50" : "bg-[#121214] text-[#71717a] border-[#27272a]"}`,
          children: f("filterSwords", "Schwerter (Luft)")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardLexicon.tsx",
          lineNumber: 140,
          columnNumber: 13
        }, void 0), m.jsxDEV("button", {
          onClick: () => c("disks"),
          className: `px-2.5 py-1 rounded border text-[10px] font-mono uppercase cursor-pointer ${l === "disks" ? "bg-[#0e1e17] text-[#7ee787] border-[#7ee787]/50" : "bg-[#121214] text-[#71717a] border-[#27272a]"}`,
          children: f("filterDisks", "Scheiben (Erde)")
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardLexicon.tsx",
          lineNumber: 150,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardLexicon.tsx",
        lineNumber: 109,
        columnNumber: 11
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/CardLexicon.tsx",
      lineNumber: 66,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "flex items-center justify-between text-[11px] text-[#71717a] border-b border-[#27272a] pb-2 font-mono",
      children: [m.jsxDEV("span", {
        children: [f("cardsFoundCount", "Gefundene Karten"), ": ", y.length]
      }, void 0, true, {
        fileName: "/app/applet/src/components/CardLexicon.tsx",
        lineNumber: 166,
        columnNumber: 9
      }, void 0), m.jsxDEV("span", {
        children: f("tapCardDetailsHint", "Tippe f\xFCr Details")
      }, void 0, false, {
        fileName: "/app/applet/src/components/CardLexicon.tsx",
        lineNumber: 167,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/CardLexicon.tsx",
      lineNumber: 165,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
      children: y.map((v) => m.jsxDEV("div", {
        className: "flex justify-center",
        children: m.jsxDEV(gu, {
          card: v,
          size: "md",
          isFlipped: true,
          showDetailsOnTap: true
        }, void 0, false, {
          fileName: "/app/applet/src/components/CardLexicon.tsx",
          lineNumber: 174,
          columnNumber: 13
        }, void 0)
      }, v.id, false, {
        fileName: "/app/applet/src/components/CardLexicon.tsx",
        lineNumber: 173,
        columnNumber: 11
      }, void 0))
    }, void 0, false, {
      fileName: "/app/applet/src/components/CardLexicon.tsx",
      lineNumber: 171,
      columnNumber: 7
    }, void 0), y.length === 0 && m.jsxDEV("div", {
      className: "p-8 text-center text-[#71717a] text-xs bg-[#121214] rounded-lg border border-[#27272a]",
      children: f("noCardsFound", "Keine Tarot-Karte mit deinen Filtereinstellungen gefunden.")
    }, void 0, false, {
      fileName: "/app/applet/src/components/CardLexicon.tsx",
      lineNumber: 180,
      columnNumber: 9
    }, void 0)]
  }, void 0, true, {
    fileName: "/app/applet/src/components/CardLexicon.tsx",
    lineNumber: 39,
    columnNumber: 5
  }, void 0);
};
import { tF } from './ReadingJournal.js';

export { eF };
