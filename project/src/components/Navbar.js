import { m } from '../runtime.js';
import { Sl, og, aA, Cr, q1 } from '../lib/icons.js';
import { Ya } from '../i18n/language.js';

const bC = ({
  activeTab: r2,
  onTabChange: i
}) => {
  const {
    t: a
  } = Ya();
  const o = [{
    id: "spreads",
    label: a("navSpreads", "Legung"),
    icon: Sl
  }, {
    id: "lexicon",
    label: a("navLexicon", "78 Karten"),
    icon: og
  }, {
    id: "journal",
    label: a("navJournal", "Tagebuch"),
    icon: aA
  }, {
    id: "guide",
    label: a("navGuide", "Thoth Guide"),
    icon: Cr
  }, {
    id: "info",
    label: a("navInfo", "Info"),
    icon: q1
  }];
  return m.jsxDEV("nav", {
    className: "fixed bottom-0 left-0 right-0 z-40 bg-[#0a0a0b]/95 backdrop-blur-md border-t border-[#27272a] max-w-md mx-auto sm:max-w-xl",
    children: m.jsxDEV("div", {
      className: "flex items-center justify-around h-16 px-2",
      children: o.map((l) => {
        const c = l.icon;
        const f = r2 === l.id;
        return m.jsxDEV("button", {
          onClick: () => i(l.id),
          className: `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${f ? "text-[#c5a059] font-bold" : "text-[#71717a] hover:text-[#d4d4d8]"}`,
          children: [m.jsxDEV("div", {
            className: `relative p-1 rounded ${f ? "bg-[#c5a059]/10" : ""}`,
            children: [m.jsxDEV(c, {
              className: `w-4 h-4 ${f ? "scale-110 text-[#c5a059]" : ""} transition-transform`
            }, void 0, false, {
              fileName: "/app/applet/src/components/Navbar.tsx",
              lineNumber: 38,
              columnNumber: 17
            }, void 0), f && m.jsxDEV("span", {
              className: "absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#c5a059]"
            }, void 0, false, {
              fileName: "/app/applet/src/components/Navbar.tsx",
              lineNumber: 40,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/Navbar.tsx",
            lineNumber: 37,
            columnNumber: 15
          }, void 0), m.jsxDEV("span", {
            className: "text-[10px] tracking-wider font-mono uppercase",
            children: l.label
          }, void 0, false, {
            fileName: "/app/applet/src/components/Navbar.tsx",
            lineNumber: 43,
            columnNumber: 15
          }, void 0)]
        }, l.id, true, {
          fileName: "/app/applet/src/components/Navbar.tsx",
          lineNumber: 30,
          columnNumber: 13
        }, void 0);
      })
    }, void 0, false, {
      fileName: "/app/applet/src/components/Navbar.tsx",
      lineNumber: 25,
      columnNumber: 7
    }, void 0)
  }, void 0, false, {
    fileName: "/app/applet/src/components/Navbar.tsx",
    lineNumber: 24,
    columnNumber: 5
  }, void 0);
};
var Ny = {
  exports: {}
};
var Zp = {};
var o4;

export { bC };
