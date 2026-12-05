// Extra position-specific interpretation templates for spreads that had no bespoke per-card text.
// Keys: spreadId -> positionIndex -> { role, focus, advicePrefix }
// Used as a content layer to improve TM() fallback quality.
export const EXTRA_SPREAD_POSITIONS = {
  thelemisches_kreuz: {
    0: { role: "Kern der Frage", focus: "general", advicePrefix: "Im Zentrum gilt:" },
    1: { role: "Aktive Herausforderung", focus: "career", advicePrefix: "Begegne dieser Kraft bewusst:" },
    2: { role: "Wurzel & Unterbewusstsein", focus: "spiritual", advicePrefix: "Prüfe das Fundament:" },
    3: { role: "Nachwirkender Einfluss", focus: "general", advicePrefix: "Löse die Vergangenheit bewusst:" },
    4: { role: "Wahrer Wille (Thelema)", focus: "spiritual", advicePrefix: "Richte dich nach deinem Willen aus:" },
    5: { role: "Nächste Phase", focus: "advice", advicePrefix: "Nächster Schritt:" },
    6: { role: "Deine innere Haltung", focus: "love", advicePrefix: "Sei ehrlich zu dir:" },
    7: { role: "Außenwelt & Mitmenschen", focus: "career", advicePrefix: "Grenze dich klar ab:" },
    8: { role: "Verborgene Psyche", focus: "shadow", advicePrefix: "Integriere Hoffnung und Angst:" },
    9: { role: "Synthese & Ergebnis", focus: "general", advicePrefix: "Fasse alles zusammen:" }
  },
  astrologische_haeuser: {
    0: { role: "Selbst & Auftritt", focus: "general", advicePrefix: "Zeige dich klar:" },
    1: { role: "Werte & Besitz", focus: "career", advicePrefix: "Ordne deine Werte:" },
    2: { role: "Denken & Austausch", focus: "advice", advicePrefix: "Kommuniziere bewusst:" },
    3: { role: "Wurzeln & Inneres", focus: "spiritual", advicePrefix: "Stärke deine Basis:" },
    4: { role: "Herz & Ausdruck", focus: "love", advicePrefix: "Lebe deine Freude:" },
    5: { role: "Alltag & Gesundheit", focus: "career", advicePrefix: "Pflege Struktur:" },
    6: { role: "Beziehung & Spiegel", focus: "love", advicePrefix: "Begegne im Dialog:" },
    7: { role: "Wandlung & Tiefe", focus: "shadow", advicePrefix: "Lass Altes los:" },
    8: { role: "Sinn & Horizont", focus: "spiritual", advicePrefix: "Suche echten Sinn:" },
    9: { role: "Berufung & Ziel", focus: "career", advicePrefix: "Geh deinen Weg:" },
    10:{ role: "Netzwerk & Zukunft", focus: "advice", advicePrefix: "Verbinde dich:" },
    11:{ role: "Transzendenz & Loslassen", focus: "spiritual", advicePrefix: "Vertraue dem Abschluss:" }
  }
};
