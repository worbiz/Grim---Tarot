import { je, m } from '../runtime.js';
import { Ya } from '../i18n/language.js';
import { Cr, KD, Tc, UR, W1, ZD, c0, cC, cL, d0, lC, lg, qR, qf, t4, zc } from '../lib/icons.js';
import { gu } from './ThothCardView.js';

const nB = ({
  onStartDailyDraw: r2,
  onGoToJournal: i
}) => {
  var F;
  var K;
  const [a, o] = je.useState(Hd());
  const [l, c] = je.useState(jx());
  const [f, h] = je.useState(false);
  const [g, y] = je.useState(A3());
  const [v, S] = je.useState(null);
  const [A, x] = je.useState(false);
  const {
    t: E,
    language: _,
    getCardName: C,
    getCardThothTitle: R
  } = Ya();
  je.useEffect(() => {
    const Y2 = () => {
      o(Hd());
      c(jx());
      y(A3());
    };
    Y2();
    window.addEventListener("focus", Y2);
    if (T3()) {
      S(E("dailyCardNotDrawn", "Zeit f\xFCr dein t\xE4gliches Ritual: Ziehe deine heutige Thoth-Tageskarte."));
    }
    const ye = setInterval(() => {
      if (T3()) {
        S(E("dailyCardNotDrawn", "Zeit f\xFCr dein t\xE4gliches Ritual: Ziehe deine heutige Thoth-Tageskarte."));
      }
    }, 6e4);
    return () => {
      window.removeEventListener("focus", Y2);
      clearInterval(ye);
    };
  }, []);
  const M = (Y2) => {
    const ee = {
      ...l,
      enabled: Y2
    };
    c(ee);
    tg(ee);
  };
  const W = (Y2) => {
    const ee = {
      ...l,
      reminderTime: Y2
    };
    c(ee);
    tg(ee);
  };
  const U = (Y2) => {
    const ee = {
      ...l,
      soundAlert: Y2
    };
    c(ee);
    tg(ee);
    if (Y2) {
      P1();
    }
  };
  const le = async () => {
    const Y2 = await CM();
    y(Y2);
    if (Y2 === "granted") {
      const ee = {
        ...l,
        browserNotificationsEnabled: true
      };
      c(ee);
      tg(ee);
      Mx("GrimTarot", E("notificationsActive", "Benachrichtigungen sind aktiv"));
      S(E("notificationsActive", "Browser-Benachrichtigungen erfolgreich autorisiert!"));
    } else if (Y2 === "denied") {
      S(E("notificationsBlocked", "Browser-Benachrichtigungen sind blockiert."));
    }
  };
  const be = () => {
    if (l.soundAlert) {
      P1();
    }
    const Y2 = Mx("GrimTarot", E("dailyCardNotDrawn", "Der Schleier ist bereit: Ziehe deine heutige Thoth-Tageskarte."));
    S(Y2 ? E("notificationTestDispatched", "Test-Benachrichtigung gesendet") : E("dailyRitualTitle", "GrimTarot Ritual"));
  };
  const ve = (K = (F = a.todayReading) == null ? void 0 : F.drawnCards[0]) == null ? void 0 : K.card;
  const ne = ve ? fg(ve, "tageskarte", 0) : null;
  const H = _ === "en" ? "en-US" : _ === "de" ? "de-DE" : _;
  const oe = (/* @__PURE__ */ new Date()).toLocaleDateString(H, {
    weekday: "short",
    day: "2-digit",
    month: "short"
  });
  return m.jsxDEV("div", {
    className: "w-full",
    children: [m.jsxDEV(r0, {
      children: v && m.jsxDEV(bs.div, {
        initial: {
          opacity: 0,
          y: -20
        },
        animate: {
          opacity: 1,
          y: 0
        },
        exit: {
          opacity: 0,
          y: -20
        },
        className: "fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md p-3.5 rounded-lg bg-[#18181b] border border-[#c5a059] shadow-2xl flex items-center justify-between gap-3 text-xs text-[#f4f4f5]",
        children: [m.jsxDEV("div", {
          className: "flex items-center gap-2.5",
          children: [m.jsxDEV(Cr, {
            className: "w-4 h-4 text-[#c5a059] shrink-0"
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 159,
            columnNumber: 15
          }, void 0), m.jsxDEV("span", {
            children: v
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 160,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
          lineNumber: 158,
          columnNumber: 13
        }, void 0), m.jsxDEV("button", {
          onClick: () => S(null),
          className: "p-1 text-[#71717a] hover:text-[#f4f4f5] transition cursor-pointer",
          children: m.jsxDEV(zc, {
            className: "w-3.5 h-3.5"
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 166,
            columnNumber: 15
          }, void 0)
        }, void 0, false, {
          fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
          lineNumber: 162,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
        lineNumber: 152,
        columnNumber: 11
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
      lineNumber: 150,
      columnNumber: 7
    }, void 0), a.hasDrawnToday ? m.jsxDEV(bs.div, {
      initial: {
        opacity: 0,
        y: 6
      },
      animate: {
        opacity: 1,
        y: 0
      },
      className: "relative overflow-hidden rounded-xl border border-[#c5a059]/30 bg-[#121214] p-4 sm:p-5 shadow-lg",
      children: m.jsxDEV("div", {
        className: "relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
        children: [m.jsxDEV("div", {
          className: "space-y-1.5 flex-1",
          children: [m.jsxDEV("div", {
            className: "flex items-center gap-2 flex-wrap",
            children: [m.jsxDEV("span", {
              className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 text-[10px] font-mono uppercase tracking-wider",
              children: [m.jsxDEV(W1, {
                className: "w-3 h-3 text-emerald-400"
              }, void 0, false, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 243,
                columnNumber: 19
              }, void 0), " ", E("dailyRitualDone", "Ritual vollendet")]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 242,
              columnNumber: 17
            }, void 0), m.jsxDEV("span", {
              className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1e1e24] border border-[#3f3f46] text-[#e4e4e7] text-[10px] font-mono",
              children: [m.jsxDEV(Tc, {
                className: "w-3 h-3 text-amber-500 fill-amber-500"
              }, void 0, false, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 246,
                columnNumber: 19
              }, void 0), " ", a.streak, " ", E("daysCount", "Tage"), " ", E("activeStreak", "Serie")]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 245,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 241,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "flex items-baseline gap-2 pt-0.5",
            children: [m.jsxDEV("h3", {
              className: "font-serif font-bold text-sm sm:text-base text-[#f4f4f5]",
              children: [E("dailyCardDrawn", "Dein heutiger Begleiter"), ":"]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 252,
              columnNumber: 17
            }, void 0), m.jsxDEV("span", {
              className: "text-sm font-serif text-[#c5a059] font-medium",
              children: [ve && C(ve), ve && R(ve) && ` (${R(ve)})`]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 255,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 251,
            columnNumber: 15
          }, void 0), ne && m.jsxDEV("p", {
            className: "text-xs text-[#a1a1aa] italic line-clamp-1 border-l-2 border-[#c5a059]/40 pl-2 mt-1",
            children: ["\u201E", ne.actionAdvice, "\u201C"]
          }, void 0, true, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 262,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
          lineNumber: 240,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "flex items-center gap-2 self-start sm:self-center shrink-0",
          children: [m.jsxDEV("button", {
            onClick: () => h(true),
            title: E("reminderSettingsTitle", "Erinnerung & Ritual konfigurieren"),
            className: "p-2.5 rounded-lg bg-[#0a0a0b] border border-[#27272a] text-[#a1a1aa] hover:text-[#c5a059] transition cursor-pointer",
            children: m.jsxDEV(t4, {
              className: "w-4 h-4 text-[#c5a059]"
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 275,
              columnNumber: 17
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 270,
            columnNumber: 15
          }, void 0), ve && m.jsxDEV("button", {
            onClick: () => x(true),
            className: "px-3 py-2 rounded-lg bg-[#1a1a1c] border border-[#c5a059]/50 text-[#f4f4f5] text-xs hover:bg-[#242428] transition flex items-center gap-1.5 cursor-pointer",
            children: [m.jsxDEV(c0, {
              className: "w-3.5 h-3.5 text-[#c5a059]"
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 283,
              columnNumber: 19
            }, void 0), m.jsxDEV("span", {
              children: E("viewTodayCardBtn", "Karte ansehen")
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 284,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 279,
            columnNumber: 17
          }, void 0), i && m.jsxDEV("button", {
            onClick: i,
            className: "px-3 py-2 rounded-lg bg-[#0a0a0b] border border-[#27272a] text-[#a1a1aa] hover:text-[#f4f4f5] text-xs transition cursor-pointer",
            children: E("navJournal", "Tagebuch")
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 289,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
          lineNumber: 269,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
        lineNumber: 239,
        columnNumber: 11
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
      lineNumber: 234,
      columnNumber: 9
    }, void 0) : m.jsxDEV(bs.div, {
      initial: {
        opacity: 0,
        y: 6
      },
      animate: {
        opacity: 1,
        y: 0
      },
      className: "relative overflow-hidden rounded-xl border border-[#c5a059]/40 bg-gradient-to-br from-[#18181c] via-[#121214] to-[#0d0d0f] p-4 sm:p-5 shadow-xl shadow-[#000000]/40 group",
      children: [m.jsxDEV("div", {
        className: "absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,#c5a059_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"
      }, void 0, false, {
        fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
        lineNumber: 181,
        columnNumber: 11
      }, void 0), m.jsxDEV("div", {
        className: "relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
        children: [m.jsxDEV("div", {
          className: "space-y-1.5 flex-1",
          children: [m.jsxDEV("div", {
            className: "flex items-center gap-2 flex-wrap",
            children: [m.jsxDEV("span", {
              className: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/40 text-[#c5a059] text-[10px] font-mono uppercase tracking-wider",
              children: [m.jsxDEV(d0, {
                className: "w-3 h-3 text-[#c5a059] animate-pulse"
              }, void 0, false, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 187,
                columnNumber: 19
              }, void 0), " ", E("dailyRitualTitle", "T\xE4gliches Ritual")]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 186,
              columnNumber: 17
            }, void 0), a.streak > 0 && m.jsxDEV("span", {
              className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1e1e24] border border-[#3f3f46] text-[#e4e4e7] text-[10px] font-mono",
              children: [m.jsxDEV(Tc, {
                className: "w-3 h-3 text-amber-500 fill-amber-500"
              }, void 0, false, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 191,
                columnNumber: 21
              }, void 0), " ", a.streak, " ", E("daysCount", "Tage"), " ", E("activeStreak", "Serie")]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 190,
              columnNumber: 19
            }, void 0), m.jsxDEV("span", {
              className: "text-[10px] text-[#71717a] font-mono",
              children: oe
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 195,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 185,
            columnNumber: 15
          }, void 0), m.jsxDEV("h3", {
            className: "font-serif font-bold text-base sm:text-lg text-[#f4f4f5] tracking-wide",
            children: E("dailyCardNotDrawn", "Tagesimpuls noch unenth\xFCllt")
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 200,
            columnNumber: 15
          }, void 0), m.jsxDEV("p", {
            className: "text-xs text-[#a1a1aa] leading-relaxed max-w-lg",
            children: E("spreadSelectionSubtitle", "Ziehe deine Crowley-Tageskarte, um den kosmischen Fokus des Tages zu entschl\xFCsseln.")
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 203,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
          lineNumber: 184,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "flex items-center gap-2 self-start sm:self-center shrink-0",
          children: [m.jsxDEV("button", {
            onClick: () => h(true),
            title: E("reminderSettingsTitle", "Erinnerung & Ritual konfigurieren"),
            className: "p-2.5 rounded-lg bg-[#0a0a0b] border border-[#27272a] text-[#a1a1aa] hover:text-[#c5a059] hover:border-[#c5a059]/50 transition cursor-pointer",
            children: l.enabled ? m.jsxDEV(t4, {
              className: "w-4 h-4 text-[#c5a059]"
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 216,
              columnNumber: 19
            }, void 0) : m.jsxDEV(UR, {
              className: "w-4 h-4 text-[#71717a]"
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 218,
              columnNumber: 19
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 210,
            columnNumber: 15
          }, void 0), m.jsxDEV("button", {
            onClick: r2,
            className: "px-4 py-2.5 rounded-lg bg-[#c5a059] text-[#0a0a0b] font-serif font-bold text-xs uppercase tracking-wider hover:bg-[#d8b46e] transition shadow-md shadow-[#c5a059]/10 flex items-center gap-1.5 cursor-pointer active:scale-95",
            children: [m.jsxDEV("span", {
              children: E("performRitualBtn", "Tageskarte ziehen")
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 226,
              columnNumber: 17
            }, void 0), m.jsxDEV(KD, {
              className: "w-3.5 h-3.5"
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 227,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 222,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
          lineNumber: 209,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
        lineNumber: 183,
        columnNumber: 11
      }, void 0)]
    }, void 0, true, {
      fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
      lineNumber: 175,
      columnNumber: 9
    }, void 0), m.jsxDEV(r0, {
      children: f && m.jsxDEV("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0a0b]/80 backdrop-blur-sm",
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
          className: "w-full max-w-md bg-[#121214] border border-[#c5a059]/40 rounded-xl p-5 shadow-2xl space-y-5 text-xs text-[#d4d4d8] max-h-[90vh] overflow-y-auto",
          children: [m.jsxDEV("div", {
            className: "flex items-center justify-between border-b border-[#27272a] pb-3",
            children: [m.jsxDEV("div", {
              className: "flex items-center gap-2",
              children: [m.jsxDEV("div", {
                className: "p-1.5 rounded bg-[#0a0a0b] border border-[#c5a059]/40 text-[#c5a059]",
                children: m.jsxDEV(qR, {
                  className: "w-4 h-4"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 315,
                  columnNumber: 21
                }, void 0)
              }, void 0, false, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 314,
                columnNumber: 19
              }, void 0), m.jsxDEV("div", {
                children: [m.jsxDEV("h4", {
                  className: "font-serif font-bold text-sm text-[#f4f4f5]",
                  children: E("reminderSettingsTitle", "T\xE4gliches Ritual & Erinnerung")
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 318,
                  columnNumber: 21
                }, void 0), m.jsxDEV("p", {
                  className: "text-[10px] text-[#71717a]",
                  children: E("offlineBadge", "Offline")
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 321,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 317,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 313,
              columnNumber: 17
            }, void 0), m.jsxDEV("button", {
              onClick: () => h(false),
              className: "p-1 text-[#71717a] hover:text-[#f4f4f5] transition cursor-pointer",
              children: m.jsxDEV(zc, {
                className: "w-4 h-4"
              }, void 0, false, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 330,
                columnNumber: 19
              }, void 0)
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 326,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 312,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "grid grid-cols-2 gap-2.5 p-3 rounded-lg bg-[#0a0a0b] border border-[#27272a]",
            children: [m.jsxDEV("div", {
              children: [m.jsxDEV("span", {
                className: "text-[10px] text-[#71717a] block uppercase font-mono",
                children: "Status"
              }, void 0, false, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 337,
                columnNumber: 19
              }, void 0), m.jsxDEV("span", {
                className: "font-bold text-xs flex items-center gap-1 mt-0.5",
                children: a.hasDrawnToday ? m.jsxDEV("span", {
                  className: "text-emerald-400 flex items-center gap-1",
                  children: [m.jsxDEV(W1, {
                    className: "w-3.5 h-3.5"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                    lineNumber: 341,
                    columnNumber: 25
                  }, void 0), " ", E("dailyRitualDone", "Vollendet")]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 340,
                  columnNumber: 23
                }, void 0) : m.jsxDEV("span", {
                  className: "text-amber-400 flex items-center gap-1",
                  children: [m.jsxDEV(ZD, {
                    className: "w-3.5 h-3.5"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                    lineNumber: 345,
                    columnNumber: 25
                  }, void 0), " ", E("dailyCardNotDrawn", "Noch offen")]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 344,
                  columnNumber: 23
                }, void 0)
              }, void 0, false, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 338,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 336,
              columnNumber: 17
            }, void 0), m.jsxDEV("div", {
              children: [m.jsxDEV("span", {
                className: "text-[10px] text-[#71717a] block uppercase font-mono",
                children: E("activeStreak", "Aktuelle Serie")
              }, void 0, false, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 351,
                columnNumber: 19
              }, void 0), m.jsxDEV("span", {
                className: "font-bold text-xs text-[#f4f4f5] flex items-center gap-1 mt-0.5",
                children: [m.jsxDEV(Tc, {
                  className: "w-3.5 h-3.5 text-amber-500 fill-amber-500"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 353,
                  columnNumber: 21
                }, void 0), a.streak, " ", E("daysCount", "Tage")]
              }, void 0, true, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 352,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 350,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 335,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "space-y-4",
            children: [m.jsxDEV("div", {
              className: "flex items-center justify-between p-3 rounded-lg bg-[#18181c] border border-[#27272a]",
              children: [m.jsxDEV("div", {
                children: [m.jsxDEV("span", {
                  className: "font-bold text-[#f4f4f5] block",
                  children: E("reminderSettingsTitle", "T\xE4gliche Erinnerung")
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 363,
                  columnNumber: 21
                }, void 0), m.jsxDEV("span", {
                  className: "text-[11px] text-[#a1a1aa] block mt-0.5",
                  children: E("dailyRitualTitle", "Tageskarten-Ritual")
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 364,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 362,
                columnNumber: 19
              }, void 0), m.jsxDEV("button", {
                onClick: () => M(!l.enabled),
                className: `relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${l.enabled ? "bg-[#c5a059]" : "bg-[#27272a]"}`,
                children: m.jsxDEV("span", {
                  className: `inline-block h-4 w-4 transform rounded-full bg-[#0a0a0b] transition-transform ${l.enabled ? "translate-x-6" : "translate-x-1"}`
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 374,
                  columnNumber: 21
                }, void 0)
              }, void 0, false, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 368,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 361,
              columnNumber: 17
            }, void 0), m.jsxDEV("div", {
              className: "p-3 rounded-lg bg-[#18181c] border border-[#27272a] space-y-2",
              children: [m.jsxDEV("div", {
                className: "flex items-center justify-between",
                children: [m.jsxDEV("label", {
                  className: "font-bold text-[#f4f4f5] flex items-center gap-1.5 text-xs",
                  children: [m.jsxDEV(cL, {
                    className: "w-3.5 h-3.5 text-[#c5a059]"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                    lineNumber: 386,
                    columnNumber: 23
                  }, void 0), E("reminderTimeLabel", "Uhrzeit der Erinnerung")]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 385,
                  columnNumber: 21
                }, void 0), m.jsxDEV("span", {
                  className: "text-[10px] font-mono text-[#c5a059]",
                  children: l.reminderTime
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 389,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 384,
                columnNumber: 19
              }, void 0), m.jsxDEV("div", {
                className: "grid grid-cols-4 gap-1.5 pt-1",
                children: ["07:00", "08:30", "12:00", "20:30"].map((Y2) => m.jsxDEV("button", {
                  onClick: () => W(Y2),
                  className: `py-1.5 rounded text-[11px] font-mono border transition cursor-pointer ${l.reminderTime === Y2 ? "bg-[#c5a059]/20 border-[#c5a059] text-[#f4f4f5]" : "bg-[#0a0a0b] border-[#27272a] text-[#71717a] hover:border-[#3f3f46]"}`,
                  children: Y2
                }, Y2, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 394,
                  columnNumber: 23
                }, void 0))
              }, void 0, false, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 392,
                columnNumber: 19
              }, void 0), m.jsxDEV("div", {
                className: "pt-2 flex items-center gap-2",
                children: [m.jsxDEV("span", {
                  className: "text-[10px] text-[#71717a]",
                  children: [E("reminderTimeLabel", "Uhrzeit"), ":"]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 409,
                  columnNumber: 21
                }, void 0), m.jsxDEV("input", {
                  type: "time",
                  value: l.reminderTime,
                  onChange: (Y2) => W(Y2.target.value),
                  className: "px-2 py-1 rounded bg-[#0a0a0b] border border-[#27272a] text-[#f4f4f5] text-xs focus:outline-none focus:border-[#c5a059]"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 410,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 408,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 383,
              columnNumber: 17
            }, void 0), m.jsxDEV("div", {
              className: "flex items-center justify-between p-3 rounded-lg bg-[#18181c] border border-[#27272a]",
              children: [m.jsxDEV("div", {
                className: "flex items-center gap-2",
                children: [l.soundAlert ? m.jsxDEV(lC, {
                  className: "w-4 h-4 text-[#c5a059]"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 423,
                  columnNumber: 23
                }, void 0) : m.jsxDEV(cC, {
                  className: "w-4 h-4 text-[#71717a]"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 425,
                  columnNumber: 23
                }, void 0), m.jsxDEV("div", {
                  children: [m.jsxDEV("span", {
                    className: "font-bold text-[#f4f4f5] block",
                    children: E("soundLabel", "Mystischer Glockenklang (432 Hz)")
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                    lineNumber: 428,
                    columnNumber: 23
                  }, void 0), m.jsxDEV("span", {
                    className: "text-[11px] text-[#a1a1aa] block mt-0.5",
                    children: "432 Hz Chime"
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                    lineNumber: 429,
                    columnNumber: 23
                  }, void 0)]
                }, void 0, true, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 427,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 421,
                columnNumber: 19
              }, void 0), m.jsxDEV("div", {
                className: "flex items-center gap-2",
                children: [m.jsxDEV("button", {
                  onClick: () => P1(),
                  className: "px-2 py-1 text-[10px] rounded bg-[#0a0a0b] border border-[#27272a] text-[#c5a059] hover:border-[#c5a059]/50 transition cursor-pointer",
                  children: E("testChimeBtn", "Test")
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 435,
                  columnNumber: 21
                }, void 0), m.jsxDEV("button", {
                  onClick: () => U(!l.soundAlert),
                  className: `relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${l.soundAlert ? "bg-[#c5a059]" : "bg-[#27272a]"}`,
                  children: m.jsxDEV("span", {
                    className: `inline-block h-4 w-4 transform rounded-full bg-[#0a0a0b] transition-transform ${l.soundAlert ? "translate-x-6" : "translate-x-1"}`
                  }, void 0, false, {
                    fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                    lineNumber: 447,
                    columnNumber: 23
                  }, void 0)
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 441,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 434,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 420,
              columnNumber: 17
            }, void 0), m.jsxDEV("div", {
              className: "p-3 rounded-lg bg-[#18181c] border border-[#27272a] space-y-2",
              children: [m.jsxDEV("div", {
                className: "flex items-center justify-between",
                children: [m.jsxDEV("span", {
                  className: "font-bold text-[#f4f4f5]",
                  children: E("enableNotifications", "Browser-Benachrichtigungen")
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 459,
                  columnNumber: 21
                }, void 0), m.jsxDEV("span", {
                  className: `text-[10px] font-mono px-2 py-0.5 rounded border uppercase ${g === "granted" ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-400" : g === "denied" ? "bg-red-950/40 border-red-500/40 text-red-400" : "bg-[#0a0a0b] border-[#27272a] text-[#71717a]"}`,
                  children: g === "granted" ? "Active" : g === "denied" ? "Blocked" : "Offline"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 460,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 458,
                columnNumber: 19
              }, void 0), m.jsxDEV("div", {
                className: "flex items-center gap-2 pt-1",
                children: [g !== "granted" && g !== "unsupported" && m.jsxDEV("button", {
                  onClick: le,
                  className: "px-3 py-1.5 rounded bg-[#c5a059] text-[#0a0a0b] font-bold text-[11px] uppercase tracking-wider hover:bg-[#d8b46e] transition cursor-pointer",
                  children: E("enableNotifications", "Erlaubnis erteilen")
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 479,
                  columnNumber: 23
                }, void 0), m.jsxDEV("button", {
                  onClick: be,
                  className: "px-3 py-1.5 rounded bg-[#0a0a0b] border border-[#c5a059]/40 text-[#c5a059] text-[11px] hover:bg-[#1a1a1c] transition cursor-pointer",
                  children: E("testChimeBtn", "Signal testen")
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 487,
                  columnNumber: 21
                }, void 0)]
              }, void 0, true, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 477,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 457,
              columnNumber: 17
            }, void 0), m.jsxDEV("div", {
              className: "p-3 rounded bg-[#0a0a0b] border border-[#27272a] flex items-start gap-2.5",
              children: [m.jsxDEV(qf, {
                className: "w-4 h-4 text-[#c5a059] shrink-0 mt-0.5"
              }, void 0, false, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 498,
                columnNumber: 19
              }, void 0), m.jsxDEV("p", {
                className: "text-[10px] text-[#71717a] leading-relaxed",
                children: [m.jsxDEV("strong", {
                  className: "text-[#a1a1aa]",
                  children: "100% Offline:"
                }, void 0, false, {
                  fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                  lineNumber: 500,
                  columnNumber: 21
                }, void 0), " ", E("journalSubtitle", "Alle Einstellungen bleiben ausschlie\xDFlich lokal auf deinem Ger\xE4t gespeichert.")]
              }, void 0, true, {
                fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
                lineNumber: 499,
                columnNumber: 19
              }, void 0)]
            }, void 0, true, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 497,
              columnNumber: 17
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 360,
            columnNumber: 15
          }, void 0), m.jsxDEV("div", {
            className: "pt-2",
            children: m.jsxDEV("button", {
              onClick: () => h(false),
              className: "w-full py-2.5 rounded bg-[#1a1a1c] border border-[#27272a] text-[#f4f4f5] text-xs font-bold hover:bg-[#242428] transition cursor-pointer",
              children: E("closeModal", "Fertig")
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 507,
              columnNumber: 17
            }, void 0)
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 506,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
          lineNumber: 305,
          columnNumber: 13
        }, void 0)
      }, void 0, false, {
        fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
        lineNumber: 304,
        columnNumber: 11
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
      lineNumber: 302,
      columnNumber: 7
    }, void 0), A && ve && m.jsxDEV("div", {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0a0b]/85 backdrop-blur-sm",
      children: m.jsxDEV("div", {
        className: "relative w-full max-w-sm max-h-[92vh] overflow-y-auto rounded-xl bg-[#121214] border border-[#c5a059]/50 p-4 shadow-2xl",
        children: [m.jsxDEV("button", {
          onClick: () => x(false),
          className: "absolute top-3 right-3 p-1 rounded-full bg-[#0a0a0b] border border-[#27272a] text-[#71717a] hover:text-[#f4f4f5] z-30 transition cursor-pointer",
          children: m.jsxDEV(zc, {
            className: "w-4 h-4"
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 527,
            columnNumber: 15
          }, void 0)
        }, void 0, false, {
          fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
          lineNumber: 523,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "text-center pt-2 pb-3",
          children: [m.jsxDEV("span", {
            className: "text-[10px] font-mono uppercase tracking-widest text-[#c5a059]",
            children: E("dailyRitualButton", "Heutige Tageskarte")
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 531,
            columnNumber: 15
          }, void 0), m.jsxDEV("h3", {
            className: "font-serif font-bold text-lg text-[#f4f4f5]",
            children: C(ve)
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 534,
            columnNumber: 15
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
          lineNumber: 530,
          columnNumber: 13
        }, void 0), m.jsxDEV("div", {
          className: "flex justify-center pb-4",
          children: m.jsxDEV(gu, {
            card: ve,
            size: "lg",
            showDetailsOnTap: true,
            positionTitle: E("dailyRitualButton", "Tagesimpuls")
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 540,
            columnNumber: 15
          }, void 0)
        }, void 0, false, {
          fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
          lineNumber: 539,
          columnNumber: 13
        }, void 0), ne && m.jsxDEV("div", {
          className: "space-y-3 p-3.5 rounded-lg bg-[#0a0a0b] border border-[#27272a] text-xs",
          children: [m.jsxDEV("div", {
            children: [m.jsxDEV("span", {
              className: "font-bold text-[#c5a059] block uppercase text-[10px] tracking-wider",
              children: E("generalMeaning", "Bedeutung")
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 551,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "text-[#f4f4f5] leading-relaxed mt-0.5",
              children: ne.interpretation
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 554,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 550,
            columnNumber: 17
          }, void 0), m.jsxDEV("div", {
            children: [m.jsxDEV("span", {
              className: "font-bold text-[#c5a059] block uppercase text-[10px] tracking-wider",
              children: E("cosmicAdvice", "Ratschlag")
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 557,
              columnNumber: 19
            }, void 0), m.jsxDEV("p", {
              className: "text-[#a1a1aa] leading-relaxed mt-0.5",
              children: ne.actionAdvice
            }, void 0, false, {
              fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
              lineNumber: 560,
              columnNumber: 19
            }, void 0)]
          }, void 0, true, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 556,
            columnNumber: 17
          }, void 0)]
        }, void 0, true, {
          fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
          lineNumber: 549,
          columnNumber: 15
        }, void 0), m.jsxDEV("div", {
          className: "pt-4",
          children: m.jsxDEV("button", {
            onClick: () => x(false),
            className: "w-full py-2.5 rounded bg-[#c5a059] text-[#0a0a0b] font-bold text-xs uppercase tracking-wider hover:bg-[#d8b46e] transition cursor-pointer",
            children: E("closeModal", "Schlie\xDFen")
          }, void 0, false, {
            fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
            lineNumber: 566,
            columnNumber: 15
          }, void 0)
        }, void 0, false, {
          fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
          lineNumber: 565,
          columnNumber: 13
        }, void 0)]
      }, void 0, true, {
        fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
        lineNumber: 522,
        columnNumber: 11
      }, void 0)
    }, void 0, false, {
      fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
      lineNumber: 521,
      columnNumber: 9
    }, void 0)]
  }, void 0, true, {
    fileName: "/app/applet/src/components/DailyRitualReminder.tsx",
    lineNumber: 148,
    columnNumber: 5
  }, void 0);
};

export { nB };
