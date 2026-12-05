import { je, m } from '../runtime.js';
import { Ya } from '../i18n/language.js';
import { Cr, Uf, Wf, aA, lg, rC, sA, sC, tA, zc } from '../lib/icons.js';
import { gu } from './ThothCardView.js';

const tF = () => {
  const [r2, i] = je.useState([]);
  const [a, o] = je.useState("");
  const [l, c] = je.useState(null);
  const [f, h] = je.useState(null);
  const {
    t: g,
    language: y,
    getCardName: v,
    getSpreadName: S,
    getElementName: A,
    getPositionTitle: x
  } = Ya();
  je.useEffect(() => {
    i(mg());
  }, []);
  je.useEffect(() => {
    if (!f) {
      return;
    }
    const M = (W) => {
      if (W.key === "Escape") {
        h(null);
      }
    };
    window.addEventListener("keydown", M);
    return () => window.removeEventListener("keydown", M);
  }, [f]);
  const E = (M, W) => {
    W.stopPropagation();
    h(M);
  };
  const _ = () => {
    if (!f) {
      return;
    }
    const M = LM(f);
    i(M);
    if (l === f) {
      c(null);
    }
    h(null);
  };
  const C = r2.filter((M) => {
    const W = M.question ? M.question.toLowerCase().includes(a.toLowerCase()) : false;
    const U = M.spreadName.toLowerCase().includes(a.toLowerCase()) || S(M.spreadId, M.spreadName).toLowerCase().includes(a.toLowerCase());
    const le = M.drawnCards.some((ve) => v(ve.card).toLowerCase().includes(a.toLowerCase()) || ve.card.nameGerman.toLowerCase().includes(a.toLowerCase()) || ve.card.thothTitle && ve.card.thothTitle.toLowerCase().includes(a.toLowerCase()));
    const be = M.notes ? M.notes.toLowerCase().includes(a.toLowerCase()) : false;
    return a === "" || W || U || le || be;
  });
  const R = f ? r2.find((M) => M.id === f) : null;
  return m.jsxDEV("div", {
    className: "space-y-6 pb-28 px-4",
    children: [m.jsxDEV("div", {
      className: "text-center pt-2 space-y-1",
      children: [m.jsxDEV("div", {
        className: "inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#121214] border border-[#c5a059]/30 text-[#c5a059] text-[10px] font-mono uppercase tracking-widest",
        children: [m.jsxDEV(aA, {
          className: "w-3.5 h-3.5"
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingJournal.tsx",
          lineNumber: 70,
          columnNumber: 11
        }, void 0), " ", g("journalBadge", "Offline-Speicher")]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ReadingJournal.tsx",
        lineNumber: 69,
        columnNumber: 9
      }, void 0), m.jsxDEV("h2", {
        className: "text-2xl font-serif font-bold text-[#f4f4f5] pt-1",
        children: g("journalTitle", "Dein Tarot Tagebuch")
      }, void 0, false, {
        fileName: "/app/applet/src/components/ReadingJournal.tsx",
        lineNumber: 72,
        columnNumber: 9
      }, void 0), m.jsxDEV("p", {
        className: "text-xs text-[#a1a1aa] max-w-sm mx-auto leading-relaxed",
        children: g("journalSubtitle", "Alle von dir gespeicherten Legungen und Notizen bleiben lokal auf deinem Ger\xE4t erhalten.")
      }, void 0, false, {
        fileName: "/app/applet/src/components/ReadingJournal.tsx",
        lineNumber: 75,
        columnNumber: 9
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ReadingJournal.tsx",
      lineNumber: 68,
      columnNumber: 7
    }, void 0), r2.length > 0 && m.jsxDEV("div", {
      className: "relative",
      children: [m.jsxDEV(sA, {
        className: "w-4 h-4 text-[#71717a] absolute left-3.5 top-1/2 -translate-y-1/2"
      }, void 0, false, {
        fileName: "/app/applet/src/components/ReadingJournal.tsx",
        lineNumber: 83,
        columnNumber: 11
      }, void 0), m.jsxDEV("input", {
        type: "text",
        value: a,
        onChange: (M) => o(M.target.value),
        placeholder: g("journalSearchPlaceholder", "Tagebuch durchsuchen (Frage, Karte, Datum, Notiz)..."),
        className: "w-full pl-10 pr-4 py-2.5 rounded bg-[#121214] border border-[#27272a] text-xs text-[#f4f4f5] placeholder-[#71717a] focus:outline-none focus:border-[#c5a059]"
      }, void 0, false, {
        fileName: "/app/applet/src/components/ReadingJournal.tsx",
        lineNumber: 84,
        columnNumber: 11
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ReadingJournal.tsx",
      lineNumber: 82,
      columnNumber: 9
    }, void 0), m.jsxDEV("div", {
      className: "space-y-3",
      children: [C.map((M) => {
        const W = l === M.id;
        const U = y === "en" ? "en-US" : y === "de" ? "de-DE" : y;
        const le = new Date(M.timestamp).toLocaleDateString(U, {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });
        const be = S(M.spreadId, M.spreadName);
        const ve = A(M.overallSynthesis.dominantElement);
        return m.jsxDEV("div", {
          onClick: () => c(W ? null : M.id),
          className: "rounded-lg border border-[#27272a] bg-[#121214] overflow-hidden cursor-pointer transition hover:border-[#c5a059]/40",
          children: [m.jsxDEV("div", {
            className: "p-4 flex items-start justify-between gap-3",
            children: [m.jsxDEV("div", {
              className: "space-y-1 flex-1 min-w-0",
              children: [m.jsxDEV("div", {
                className: "flex items-center gap-2 flex-wrap",
                children: [m.jsxDEV("span", {
                  className: "text-sm font-serif font-bold text-[#f4f4f5]",
                  children: be
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingJournal.tsx",
                  lineNumber: 120,
                  columnNumber: 21
                }, void 0), m.jsxDEV("span", {
                  className: "text-[10px] font-mono px-2 py-0.5 rounded bg-[#0a0a0b] text-[#c5a059] border border-[#c5a059]/30 tabular-nums",
                  children: [M.drawnCards.length, " ", g("cardsCountLabel", "Karten")]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ReadingJournal.tsx",
                  lineNumber: 121,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 119,
                columnNumber: 19
              }, void 0), M.question && m.jsxDEV("p", {
                className: "text-xs text-[#c5a059] italic",
                children: ['"', M.question, '"']
              }, void 0, true, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 127,
                columnNumber: 21
              }, void 0), m.jsxDEV("div", {
                className: "flex items-center gap-3 text-[10px] text-[#71717a] font-mono pt-1 tabular-nums",
                children: [m.jsxDEV("span", {
                  className: "flex items-center gap-1",
                  children: [m.jsxDEV($R, {
                    className: "w-3 h-3 text-[#71717a]"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/ReadingJournal.tsx",
                    lineNumber: 132,
                    columnNumber: 23
                  }, void 0), " ", le]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ReadingJournal.tsx",
                  lineNumber: 131,
                  columnNumber: 21
                }, void 0), m.jsxDEV("span", {
                  children: [g("dominantElementTitle", "Dominanz"), ": ", ve]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/ReadingJournal.tsx",
                  lineNumber: 134,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 130,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingJournal.tsx",
              lineNumber: 118,
              columnNumber: 17
            }, void 0), m.jsxDEV("div", {
              className: "flex items-center gap-1.5 shrink-0",
              children: [m.jsxDEV("button", {
                type: "button",
                onClick: (ne) => E(M.id, ne),
                "aria-label": g("deleteBtn", "L\xF6schen"),
                className: "min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#71717a] hover:text-[#ff7b72] hover:bg-[#1a1a1c] transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]",
                title: g("deleteBtn", "L\xF6schen"),
                children: m.jsxDEV(rC, {
                  className: "w-4 h-4"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingJournal.tsx",
                  lineNumber: 146,
                  columnNumber: 21
                }, void 0)
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 139,
                columnNumber: 19
              }, void 0), m.jsxDEV("div", {
                className: "text-[#71717a] p-1",
                children: W ? m.jsxDEV(Wf, {
                  className: "w-4 h-4"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingJournal.tsx",
                  lineNumber: 149,
                  columnNumber: 35
                }, void 0) : m.jsxDEV(Uf, {
                  className: "w-4 h-4"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingJournal.tsx",
                  lineNumber: 149,
                  columnNumber: 71
                }, void 0)
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 148,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingJournal.tsx",
              lineNumber: 138,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingJournal.tsx",
            lineNumber: 117,
            columnNumber: 15
          }, void 0), W && m.jsxDEV("div", {
            className: "p-4 border-t border-[#27272a] bg-[#0a0a0b] space-y-4 text-xs",
            children: [m.jsxDEV("div", {
              children: [m.jsxDEV("span", {
                className: "text-[10px] font-mono uppercase tracking-widest text-[#71717a] block mb-2",
                children: [g("cardsInSpread", "Gezogene Karten"), ":"]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 159,
                columnNumber: 21
              }, void 0), m.jsxDEV("div", {
                className: "flex flex-wrap gap-2",
                children: M.drawnCards.map((ne, H) => {
                  const oe = x(M.spreadId, ne.positionIndex, ne.positionTitle);
                  return m.jsxDEV("div", {
                    className: "flex-shrink-0 text-center",
                    children: [m.jsxDEV(gu, {
                      card: ne.card,
                      size: "sm",
                      isFlipped: true,
                      isReversed: !!ne.isReversed,
                      showDetailsOnTap: true
                    }, void 0, false, {
                      fileName: "/app/applet/src/components/ReadingJournal.tsx",
                      lineNumber: 167,
                      columnNumber: 29
                    }, void 0), m.jsxDEV("div", {
                      className: "mt-1 flex items-center justify-center gap-0.5",
                      children: [ne.isReversed && m.jsxDEV("span", {
                        className: "text-[#e69d45] text-[9px] font-mono",
                        children: "\u21B7"
                      }, void 0, false, {
                        fileName: "/app/applet/src/components/ReadingJournal.tsx",
                        lineNumber: 175,
                        columnNumber: 48
                      }, void 0), m.jsxDEV("span", {
                        className: "text-[9px] font-mono text-[#c5a059] block truncate max-w-[80px]",
                        children: oe
                      }, void 0, false, {
                        fileName: "/app/applet/src/components/ReadingJournal.tsx",
                        lineNumber: 176,
                        columnNumber: 31
                      }, void 0)]
                    }, void 0, true, {
                      fileName: "/app/applet/src/components/ReadingJournal.tsx",
                      lineNumber: 174,
                      columnNumber: 29
                    }, void 0)]
                  }, H, true, {
                    fileName: "/app/applet/src/components/ReadingJournal.tsx",
                    lineNumber: 166,
                    columnNumber: 27
                  }, void 0);
                })
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 162,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingJournal.tsx",
              lineNumber: 158,
              columnNumber: 19
            }, void 0), m.jsxDEV("div", {
              className: "p-3 rounded bg-[#121214] border border-[#27272a] text-[#d4d4d8] leading-relaxed whitespace-pre-line",
              children: [m.jsxDEV("span", {
                className: "font-bold text-[#c5a059] block text-[10px] uppercase font-mono tracking-wider mb-1 flex items-center gap-1",
                children: [m.jsxDEV(Cr, {
                  className: "w-3 h-3 text-[#c5a059]"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingJournal.tsx",
                  lineNumber: 189,
                  columnNumber: 23
                }, void 0), " ", g("synthesisTitle", "Orakel Synthese"), ":"]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 188,
                columnNumber: 21
              }, void 0), M.overallSynthesis.summary]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingJournal.tsx",
              lineNumber: 187,
              columnNumber: 19
            }, void 0), M.notes && m.jsxDEV("div", {
              className: "p-3 rounded bg-[#1a1a1c] border border-[#c5a059]/30 text-[#f4f4f5]",
              children: [m.jsxDEV("span", {
                className: "font-bold text-[#c5a059] block text-[10px] uppercase font-mono tracking-wider mb-1",
                children: [g("notesLabel", "Deine pers\xF6nlichen Notizen"), ":"]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 197,
                columnNumber: 23
              }, void 0), m.jsxDEV("p", {
                className: "italic",
                children: M.notes
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 200,
                columnNumber: 23
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingJournal.tsx",
              lineNumber: 196,
              columnNumber: 21
            }, void 0), m.jsxDEV("div", {
              className: "pt-1",
              children: m.jsxDEV("button", {
                type: "button",
                onClick: (ne) => {
                  ne.stopPropagation();
                  const H = Aw(M.drawnCards, M.spreadId);
                  U7({
                    spreadName: be,
                    question: M.question,
                    timestamp: M.timestamp,
                    drawnCards: M.drawnCards,
                    summaryText: M.overallSynthesis.summary,
                    userNotes: M.notes,
                    dominantElement: M.overallSynthesis.dominantElement,
                    harmonyScore: H.harmonyScore
                  });
                },
                className: "w-full min-h-[44px] py-2.5 px-4 rounded-lg bg-[#18181b] border border-[#c5a059]/40 text-[#c5a059] hover:bg-[#27272a] hover:border-[#c5a059] font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]",
                children: [m.jsxDEV(tA, {
                  className: "w-4 h-4 text-[#c5a059]"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingJournal.tsx",
                  lineNumber: 224,
                  columnNumber: 23
                }, void 0), m.jsxDEV("span", {
                  children: g("exportPdfBtn", "Als PDF Exportieren")
                }, void 0, false, {
                  fileName: "/app/applet/src/components/ReadingJournal.tsx",
                  lineNumber: 225,
                  columnNumber: 23
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 206,
                columnNumber: 21
              }, void 0)
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingJournal.tsx",
              lineNumber: 205,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingJournal.tsx",
            lineNumber: 156,
            columnNumber: 17
          }, void 0)]
        }, M.id, true, {
          fileName: "/app/applet/src/components/ReadingJournal.tsx",
          lineNumber: 111,
          columnNumber: 13
        }, void 0);
      }), C.length === 0 && m.jsxDEV("div", {
        className: "p-8 text-center text-[#71717a] text-xs bg-[#121214] rounded-lg border border-[#27272a]",
        children: r2.length === 0 ? g("noReadingsDesc", "Noch keine Legungen gespeichert. Starte eine Legung und speichere sie!") : g("noCardsFound", "Keine Legung gefunden, die deinem Suchbegriff entspricht.")
      }, void 0, false, {
        fileName: "/app/applet/src/components/ReadingJournal.tsx",
        lineNumber: 235,
        columnNumber: 11
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/ReadingJournal.tsx",
      lineNumber: 95,
      columnNumber: 7
    }, void 0), f && m.jsxDEV("div", {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "delete-reading-dialog-title",
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in",
      onClick: () => h(null),
      children: m.jsxDEV("div", {
        className: "w-full max-w-sm rounded-2xl border border-[#c5a059]/40 bg-[#121214] p-5 space-y-4 shadow-2xl text-left",
        onClick: (M) => M.stopPropagation(),
        children: [m.jsxDEV("div", {
          className: "flex items-start justify-between gap-3",
          children: [m.jsxDEV("div", {
            className: "flex items-center gap-2.5",
            children: [m.jsxDEV("div", {
              className: "p-2 rounded-lg bg-[#2a1215] border border-[#ff7b72]/40 text-[#ff7b72]",
              children: m.jsxDEV(sC, {
                className: "w-4 h-4"
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 259,
                columnNumber: 19
              }, void 0)
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingJournal.tsx",
              lineNumber: 258,
              columnNumber: 17
            }, void 0), m.jsxDEV("div", {
              children: [m.jsxDEV("h3", {
                id: "delete-reading-dialog-title",
                className: "font-serif font-bold text-base text-[#f4f4f5]",
                children: g("deleteReadingTitle", "Legung l\xF6schen")
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 262,
                columnNumber: 19
              }, void 0), R && m.jsxDEV("p", {
                className: "text-[11px] font-mono text-[#a1a1aa] truncate max-w-[210px]",
                children: S(R.spreadId, R.spreadName)
              }, void 0, false, {
                fileName: "/app/applet/src/components/ReadingJournal.tsx",
                lineNumber: 266,
                columnNumber: 21
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/ReadingJournal.tsx",
              lineNumber: 261,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/ReadingJournal.tsx",
            lineNumber: 257,
            columnNumber: 15
          }, void 0), m.jsxDEV("button", {
            type: "button",
            onClick: () => h(null),
            "aria-label": g("closeModal", "Schlie\xDFen"),
            className: "min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#71717a] hover:text-[#f4f4f5] hover:bg-[#1a1a1c] transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]",
            children: m.jsxDEV(zc, {
              className: "w-4 h-4"
            }, void 0, false, {
              fileName: "/app/applet/src/components/ReadingJournal.tsx",
              lineNumber: 278,
              columnNumber: 17
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingJournal.tsx",
            lineNumber: 272,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingJournal.tsx",
          lineNumber: 256,
          columnNumber: 13
        }, void 0), m.jsxDEV("p", {
          className: "text-xs text-[#d4d4d8] leading-relaxed",
          children: g("deleteReadingConfirm", "M\xF6chtest du diese Legung wirklich unwiderruflich aus deinem Tagebuch l\xF6schen?")
        }, void 0, false, {
          fileName: "/app/applet/src/components/ReadingJournal.tsx",
          lineNumber: 282,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "flex items-center gap-2.5 pt-1",
          children: [m.jsxDEV("button", {
            type: "button",
            onClick: () => h(null),
            className: "flex-1 min-h-[44px] py-2 px-4 rounded-lg bg-[#18181b] border border-[#27272a] text-[#d4d4d8] hover:bg-[#27272a] text-xs font-medium transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]",
            children: g("cancelBtn", "Abbrechen")
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingJournal.tsx",
            lineNumber: 287,
            columnNumber: 15
          }, void 0), m.jsxDEV("button", {
            type: "button",
            onClick: _,
            className: "flex-1 min-h-[44px] py-2 px-4 rounded-lg bg-[#ff7b72] text-[#0a0a0b] hover:bg-[#ff948d] text-xs font-bold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7b72]",
            children: g("deleteBtn", "L\xF6schen")
          }, void 0, false, {
            fileName: "/app/applet/src/components/ReadingJournal.tsx",
            lineNumber: 294,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/ReadingJournal.tsx",
          lineNumber: 286,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/ReadingJournal.tsx",
        lineNumber: 252,
        columnNumber: 11
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/ReadingJournal.tsx",
      lineNumber: 245,
      columnNumber: 9
    }, void 0)]
  }, void 0, true, {
    fileName: "/app/applet/src/components/ReadingJournal.tsx",
    lineNumber: 66,
    columnNumber: 5
  }, void 0);
};

export { tF };
