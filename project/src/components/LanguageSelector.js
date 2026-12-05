import { je, m } from '../runtime.js';
import { nA } from '../lib/icons.js';
import { Ya, Qp } from '../i18n/language.js';

const uF = () => {
  const {
    language: r2,
    setLanguage: i,
    languageMeta: a,
    t: o
  } = Ya();
  const [l, c] = je.useState(false);
  const f = (h) => {
    i(h);
    c(false);
  };
  return m.jsxDEV(m.Fragment, {
    children: [m.jsxDEV("button", {
      onClick: () => c(true),
      title: o("selectLanguage", "Sprache w\xE4hlen"),
      className: "inline-flex items-center gap-1.5 px-2 py-1 rounded bg-[#121214] border border-[#27272a] hover:border-[#c5a059]/60 text-xs text-[#d4d4d8] hover:text-[#f4f4f5] transition cursor-pointer",
      children: [m.jsxDEV("span", {
        className: "text-sm leading-none",
        children: a.flag
      }, void 0, false, {
        fileName: "/app/applet/src/components/LanguageSelector.tsx",
        lineNumber: 24,
        columnNumber: 9
      }, void 0), m.jsxDEV("span", {
        className: "text-[10px] font-mono uppercase text-[#c5a059] font-semibold",
        children: a.code
      }, void 0, false, {
        fileName: "/app/applet/src/components/LanguageSelector.tsx",
        lineNumber: 25,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/LanguageSelector.tsx",
      lineNumber: 19,
      columnNumber: 7
    }, void 0), m.jsxDEV(r0, {
      children: l && m.jsxDEV("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm",
        children: m.jsxDEV(bs.div, {
          initial: {
            opacity: 0,
            scale: 0.95,
            y: 10
          },
          animate: {
            opacity: 1,
            scale: 1,
            y: 0
          },
          exit: {
            opacity: 0,
            scale: 0.95,
            y: 10
          },
          transition: {
            duration: 0.18
          },
          className: "w-full max-w-sm rounded-xl bg-[#121214] border border-[#c5a059]/40 p-5 shadow-2xl relative",
          children: [m.jsxDEV("button", {
            onClick: () => c(false),
            className: "absolute top-4 right-4 p-1.5 rounded-lg text-[#71717a] hover:text-[#f4f4f5] hover:bg-[#27272a] transition cursor-pointer",
            children: m.jsxDEV(zc, {
              className: "w-4 h-4"
            }, void 0, false, {
              fileName: "/app/applet/src/components/LanguageSelector.tsx",
              lineNumber: 46,
              columnNumber: 17
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/LanguageSelector.tsx",
            lineNumber: 42,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "flex items-center gap-2.5 mb-4 pb-3 border-b border-[#27272a]",
            children: [m.jsxDEV("div", {
              className: "w-8 h-8 rounded-lg bg-[#0a0a0b] border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059]",
              children: m.jsxDEV(nA, {
                className: "w-4 h-4"
              }, void 0, false, {
                fileName: "/app/applet/src/components/LanguageSelector.tsx",
                lineNumber: 52,
                columnNumber: 19
              }, void 0)
            }, void 0, false, {
              fileName: "/app/applet/src/components/LanguageSelector.tsx",
              lineNumber: 51,
              columnNumber: 17
            }, void 0), m.jsxDEV("div", {
              children: [m.jsxDEV("h3", {
                className: "font-serif font-bold text-sm text-[#f4f4f5]",
                children: o("selectLanguage", "Sprache w\xE4hlen")
              }, void 0, false, {
                fileName: "/app/applet/src/components/LanguageSelector.tsx",
                lineNumber: 55,
                columnNumber: 19
              }, void 0), m.jsxDEV("p", {
                className: "text-[10px] font-mono text-[#a1a1aa] uppercase tracking-wider",
                children: "8 Languages Available"
              }, void 0, false, {
                fileName: "/app/applet/src/components/LanguageSelector.tsx",
                lineNumber: 58,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/LanguageSelector.tsx",
              lineNumber: 54,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/LanguageSelector.tsx",
            lineNumber: 50,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "grid grid-cols-2 gap-2 max-h-[60vh] overflow-y-auto pr-1",
            children: Qp.map((h) => {
              const g = h.code === r2;
              return m.jsxDEV("button", {
                onClick: () => f(h.code),
                className: `flex items-center justify-between p-2.5 rounded-lg border text-left transition cursor-pointer ${g ? "bg-[#1c1c20] border-[#c5a059] text-[#f4f4f5] shadow-[0_0_12px_rgba(197,160,89,0.15)]" : "bg-[#0a0a0b] border-[#27272a] text-[#a1a1aa] hover:border-[#3f3f46] hover:text-[#d4d4d8] hover:bg-[#151518]"}`,
                children: [m.jsxDEV("div", {
                  className: "flex items-center gap-2",
                  children: [m.jsxDEV("span", {
                    className: "text-base leading-none",
                    children: h.flag
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/LanguageSelector.tsx",
                    lineNumber: 79,
                    columnNumber: 25
                  }, void 0), m.jsxDEV("div", {
                    children: [m.jsxDEV("div", {
                      className: `text-xs font-medium leading-tight ${g ? "text-[#f4f4f5] font-semibold" : ""}`,
                      children: h.nativeName
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/LanguageSelector.tsx",
                      lineNumber: 81,
                      columnNumber: 27
                    }, void 0), m.jsxDEV("div", {
                      className: "text-[9px] text-[#71717a] font-mono",
                      children: h.name
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/LanguageSelector.tsx",
                      lineNumber: 84,
                      columnNumber: 27
                    }, void 0)]
                  }, void 0, true, {
                    fileName: "/app/applet/src/components/LanguageSelector.tsx",
                    lineNumber: 80,
                    columnNumber: 25
                  }, void 0)]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/LanguageSelector.tsx",
                  lineNumber: 78,
                  columnNumber: 23
                }, void 0), g && m.jsxDEV(Gf, {
                  className: "w-3.5 h-3.5 text-[#c5a059] shrink-0"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/LanguageSelector.tsx",
                  lineNumber: 90,
                  columnNumber: 25
                }, void 0)]
              }, h.code, true, {
                fileName: "/app/applet/src/components/LanguageSelector.tsx",
                lineNumber: 69,
                columnNumber: 21
              }, void 0);
            })
          }, void 0, false, {
            fileName: "/app/applet/src/components/LanguageSelector.tsx",
            lineNumber: 65,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "mt-4 pt-3 border-t border-[#27272a] text-center",
            children: m.jsxDEV("span", {
              className: "text-[10px] text-[#71717a] font-mono",
              children: "Offline \u2022 Auto-saved"
            }, void 0, false, {
              fileName: "/app/applet/src/components/LanguageSelector.tsx",
              lineNumber: 99,
              columnNumber: 17
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/LanguageSelector.tsx",
            lineNumber: 98,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/LanguageSelector.tsx",
          lineNumber: 34,
          columnNumber: 13
        }, void 0)
      }, void 0, false, {
        fileName: "/app/applet/src/components/LanguageSelector.tsx",
        lineNumber: 33,
        columnNumber: 11
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/LanguageSelector.tsx",
      lineNumber: 31,
      columnNumber: 7
    }, void 0)]
  }, void 0, true, {
    fileName: "/app/applet/src/components/LanguageSelector.tsx",
    lineNumber: 17,
    columnNumber: 5
  }, void 0);
};

export { uF };
