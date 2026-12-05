import { je, m } from '../runtime.js';
import { Ya } from '../i18n/language.js';
import { Cr, Tc, c0, lg, og } from '../lib/icons.js';
import { iF, rF } from './PWAInstallButton.js';

const nF = () => {
  const {
    language: r2
  } = Ya();
  const i = WD[r2] || WD.de;
  return m.jsxDEV("div", {
    className: "space-y-6 pb-28 px-4 text-[#d4d4d8]",
    children: [m.jsxDEV("div", {
      className: "text-center pt-2 space-y-1",
      children: [m.jsxDEV("div", {
        className: "inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#121214] border border-[#c5a059]/30 text-[#c5a059] text-[10px] font-mono uppercase tracking-widest",
        children: [m.jsxDEV(Cr, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 351,
          columnNumber: 11
        }, void 0), " ", i.badge]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 350,
        columnNumber: 9
      }, void 0), m.jsxDEV("h2", {
        className: "text-2xl font-serif font-bold text-[#f4f4f5] pt-1",
        children: i.title
      }, void 0, false, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 353,
        columnNumber: 9
      }, void 0), m.jsxDEV("p", {
        className: "text-xs text-[#a1a1aa] max-w-sm mx-auto leading-relaxed",
        children: i.subtitle
      }, void 0, false, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 356,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ThothGuide.tsx",
      lineNumber: 349,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "p-5 rounded-lg bg-[#121214] border border-[#27272a] space-y-3 text-xs leading-relaxed",
      children: [m.jsxDEV("h3", {
        className: "text-sm font-serif font-bold text-[#f4f4f5] flex items-center gap-2",
        children: [m.jsxDEV(c0, {
          className: "w-4 h-4 text-[#c5a059]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 364,
          columnNumber: 11
        }, void 0), " ", i.bookTitle]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 363,
        columnNumber: 9
      }, void 0), m.jsxDEV("p", {
        className: "text-[#a1a1aa]",
        children: i.bookDesc1
      }, void 0, false, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 366,
        columnNumber: 9
      }, void 0), m.jsxDEV("p", {
        className: "text-[#a1a1aa]",
        children: i.bookDesc2
      }, void 0, false, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 367,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ThothGuide.tsx",
      lineNumber: 362,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "p-5 rounded-lg bg-[#121214] border border-[#27272a] space-y-3 text-xs leading-relaxed",
      children: [m.jsxDEV("h3", {
        className: "text-sm font-serif font-bold text-[#c5a059] flex items-center gap-2",
        children: [m.jsxDEV(og, {
          className: "w-4 h-4 text-[#c5a059]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 373,
          columnNumber: 11
        }, void 0), " ", i.atuTitle]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 372,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "space-y-2",
        children: i.atus.map((a, o) => m.jsxDEV("div", {
          className: "p-3 rounded bg-[#0a0a0b] border border-[#27272a]",
          children: [m.jsxDEV("span", {
            className: "font-bold text-[#f4f4f5] block",
            children: a.title
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 378,
            columnNumber: 15
          }, void 0), m.jsxDEV("span", {
            className: "text-[#a1a1aa] mt-0.5 block",
            children: a.desc
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 379,
            columnNumber: 15
          }, void 0)]
        }, o, true, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 377,
          columnNumber: 13
        }, void 0))
      }, void 0, false, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 375,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ThothGuide.tsx",
      lineNumber: 371,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "p-5 rounded-lg bg-[#121214] border border-[#27272a] space-y-3 text-xs leading-relaxed",
      children: [m.jsxDEV("h3", {
        className: "text-sm font-serif font-bold text-[#f4f4f5]",
        children: i.courtTitle
      }, void 0, false, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 387,
        columnNumber: 9
      }, void 0), m.jsxDEV("p", {
        className: "text-[#a1a1aa]",
        children: i.courtDesc
      }, void 0, false, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 390,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "grid grid-cols-2 gap-2",
        children: i.courtCards.map((a, o) => m.jsxDEV("div", {
          className: "p-3 rounded bg-[#0a0a0b] border border-[#27272a]",
          children: [m.jsxDEV("span", {
            className: "font-bold text-[#c5a059] block",
            children: a.name
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 394,
            columnNumber: 15
          }, void 0), m.jsxDEV("span", {
            className: "text-[#71717a] block text-[10px] uppercase font-mono",
            children: a.element
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 395,
            columnNumber: 15
          }, void 0), m.jsxDEV("span", {
            className: "text-[#a1a1aa] mt-1 block",
            children: a.desc
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 396,
            columnNumber: 15
          }, void 0)]
        }, o, true, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 393,
          columnNumber: 13
        }, void 0))
      }, void 0, false, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 391,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ThothGuide.tsx",
      lineNumber: 386,
      columnNumber: 7
    }, void 0), m.jsxDEV("div", {
      className: "p-5 rounded-lg bg-[#0e1620] border border-[#58a6ff]/40 space-y-3.5 text-xs leading-relaxed",
      children: [m.jsxDEV("div", {
        className: "flex items-center gap-2 text-[#58a6ff]",
        children: [m.jsxDEV(Tc, {
          className: "w-4 h-4 text-[#e69d45]"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 405,
          columnNumber: 11
        }, void 0), m.jsxDEV("h3", {
          className: "text-sm font-serif font-bold text-[#f4f4f5]",
          children: r2 === "de" ? "Elementarw\xFCrden \u2013 Der Einfluss der Elemente (Elemental Dignities)" : "Elemental Dignities \u2013 The Interplay of Elements"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 406,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 404,
        columnNumber: 9
      }, void 0), m.jsxDEV("p", {
        className: "text-[#a1a1aa]",
        children: r2 === "de" ? m.jsxDEV(m.Fragment, {
          children: ["In der Tradition des Hermetic Order of the Golden Dawn und im Crowley Thoth Tarot besitzen Karten keine statische Bedeutung. Ihre Wirkungskraft wird durch die alchemistische Beziehung der vier Elemente (", m.jsxDEV("strong", {
            className: "text-[#e69d45]",
            children: "Feuer"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 415,
            columnNumber: 218
          }, void 0), ", ", m.jsxDEV("strong", {
            className: "text-[#58a6ff]",
            children: "Wasser"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 415,
            columnNumber: 269
          }, void 0), ", ", m.jsxDEV("strong", {
            className: "text-[#79c0ff]",
            children: "Luft"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 415,
            columnNumber: 321
          }, void 0), ", ", m.jsxDEV("strong", {
            className: "text-[#7ee787]",
            children: "Erde"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 415,
            columnNumber: 371
          }, void 0), ") zu ihren Nachbarkarten gest\xE4rkt, abgeschw\xE4cht oder neutralisiert."]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 414,
          columnNumber: 13
        }, void 0) : m.jsxDEV(m.Fragment, {
          children: ["In the Hermetic Order of the Golden Dawn and Crowley Thoth tradition, cards never carry a static meaning alone. Their strength is amplified, weakened, or neutralized through the alchemical interaction of the four elements (", m.jsxDEV("strong", {
            className: "text-[#e69d45]",
            children: "Fire"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 419,
            columnNumber: 238
          }, void 0), ", ", m.jsxDEV("strong", {
            className: "text-[#58a6ff]",
            children: "Water"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 419,
            columnNumber: 288
          }, void 0), ", ", m.jsxDEV("strong", {
            className: "text-[#79c0ff]",
            children: "Air"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 419,
            columnNumber: 339
          }, void 0), ", ", m.jsxDEV("strong", {
            className: "text-[#7ee787]",
            children: "Earth"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 419,
            columnNumber: 388
          }, void 0), ") with neighboring cards."]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 418,
          columnNumber: 13
        }, void 0)
      }, void 0, false, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 412,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1",
        children: [m.jsxDEV("div", {
          className: "p-3 rounded bg-[#0a0a0b] border border-[#27272a] space-y-1",
          children: [m.jsxDEV("span", {
            className: "font-mono text-[#e69d45] font-bold text-[11px] block",
            children: r2 === "de" ? "\u25B2+\u25B3 Feuer & Luft (Aktiv & Befreundet)" : "\u25B2+\u25B3 Fire & Air (Active & Friendly)"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 426,
            columnNumber: 13
          }, void 0), m.jsxDEV("p", {
            className: "text-[#d4d4d8] text-[11px]",
            children: r2 === "de" ? "Luft n\xE4hrt das Feuer; Feuer erw\xE4rmt die Luft. Ideen werden zu feurigen Taten; Inspiration verbrennt Zweifel." : "Air feeds the fire; Fire warms and expands Air. Ideas ignite decisive action; inspiration burns away doubt."
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 429,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 425,
          columnNumber: 11
        }, void 0), m.jsxDEV("div", {
          className: "p-3 rounded bg-[#0a0a0b] border border-[#27272a] space-y-1",
          children: [m.jsxDEV("span", {
            className: "font-mono text-[#7ee787] font-bold text-[11px] block",
            children: r2 === "de" ? "\u25BC+\u25BD Wasser & Erde (Passiv & Fruchtbar)" : "\u25BC+\u25BD Water & Earth (Passive & Fertile)"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 437,
            columnNumber: 13
          }, void 0), m.jsxDEV("p", {
            className: "text-[#d4d4d8] text-[11px]",
            children: r2 === "de" ? "Wasser tr\xE4nkt die Erde; Erde verleiht dem Wasser Form. Tiefe Gef\xFChle kristallisieren in greifbarer Form." : "Water nourishes Earth; Earth gives container and form to Water. Deep feelings crystallize into tangible results."
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 440,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 436,
          columnNumber: 11
        }, void 0), m.jsxDEV("div", {
          className: "p-3 rounded bg-[#0a0a0b] border border-[#ff7b72]/30 space-y-1",
          children: [m.jsxDEV("span", {
            className: "font-mono text-[#ff7b72] font-bold text-[11px] block",
            children: r2 === "de" ? "\u25B2\u26A1\u25BC Feuer & Wasser (Feindlich / Gegens\xE4tzlich)" : "\u25B2\u26A1\u25BC Fire & Water (Contrary / Hostile)"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 448,
            columnNumber: 13
          }, void 0), m.jsxDEV("p", {
            className: "text-[#d4d4d8] text-[11px]",
            children: r2 === "de" ? "Wasser l\xF6scht Feuer; Feuer bringt Wasser zum Kochen. Emotionale Reibung, Leidenschaft versus Gef\xFChlsk\xE4lte." : "Water extinguishes Fire; Fire boils Water into steam. Emotional friction, passion versus guarded restraint."
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 451,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 447,
          columnNumber: 11
        }, void 0), m.jsxDEV("div", {
          className: "p-3 rounded bg-[#0a0a0b] border border-[#ff9b72]/30 space-y-1",
          children: [m.jsxDEV("span", {
            className: "font-mono text-[#ff9b72] font-bold text-[11px] block",
            children: r2 === "de" ? "\u25B3\u26A1\u25BD Luft & Erde (Feindlich / Hemmend)" : "\u25B3\u26A1\u25BD Air & Earth (Contrary / Inhibiting)"
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 459,
            columnNumber: 13
          }, void 0), m.jsxDEV("p", {
            className: "text-[#d4d4d8] text-[11px]",
            children: r2 === "de" ? "Erde erstickt den Wind; Wind wirbelt Staub auf. Abstrakte Pl\xE4ne prallen auf starre materielle Widerst\xE4nde." : "Earth smothers Air; Air scatters Earth as dust. Abstract theories collide with rigid material resistance."
          }, void 0, false, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 462,
            columnNumber: 13
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 458,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 424,
        columnNumber: 9
      }, void 0), m.jsxDEV("div", {
        className: "p-3 rounded bg-[#0a0a0b] border border-[#c5a059]/30 space-y-1",
        children: [m.jsxDEV("span", {
          className: "font-mono text-[10px] text-[#c5a059] uppercase font-bold block",
          children: r2 === "de" ? "\u2726 Alchemistische Quintessenz in GrimTarot" : "\u2726 Alchemical Quintessence in GrimTarot"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 471,
          columnNumber: 11
        }, void 0), m.jsxDEV("p", {
          className: "text-[#d4d4d8] text-[11px]",
          children: r2 === "de" ? m.jsxDEV(m.Fragment, {
            children: ["In GrimTarot berechnet das System f\xFCr jede Legung automatisch den ", m.jsxDEV("strong", {
              children: "Elementaren Harmonie-Index (0-100%)"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothGuide.tsx",
              lineNumber: 477,
              columnNumber: 83
            }, void 0), ", ermittelt fehlende und herrschende Elemente und liefert spezifischen alchemistischen Rat nach Crowleys Book of Thoth."]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 476,
            columnNumber: 15
          }, void 0) : m.jsxDEV(m.Fragment, {
            children: ["GrimTarot automatically computes the ", m.jsxDEV("strong", {
              children: "Elemental Harmony Index (0-100%)"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ThothGuide.tsx",
              lineNumber: 481,
              columnNumber: 54
            }, void 0), " for every spread, identifies dominant and missing elements, and delivers tailored alchemical guidance from Crowley's Book of Thoth."]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ThothGuide.tsx",
            lineNumber: 480,
            columnNumber: 15
          }, void 0)
        }, void 0, false, {
          fileName: "/app/applet/src/components/ThothGuide.tsx",
          lineNumber: 474,
          columnNumber: 11
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ThothGuide.tsx",
        lineNumber: 470,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ThothGuide.tsx",
      lineNumber: 403,
      columnNumber: 7
    }, void 0)]
  }, void 0, true, {
    fileName: "/app/applet/src/components/ThothGuide.tsx",
    lineNumber: 347,
    columnNumber: 5
  }, void 0);
};


export { nF };
