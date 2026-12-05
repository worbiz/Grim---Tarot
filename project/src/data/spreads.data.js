export const spreads = 
      Ct(t, n);
      tl(t);
      e[Qu] = t.current;
      cv(e);
      return new tb(t);
    };
    Kp.version = "19.3.1";
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function") {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
    }
  })();
  return Kp;
}
var QE;
function _R() {
  if (!QE) {
    QE = 1;
    vy.exports = CR();
  }
  return vy.exports;
}
var VR = _R();
const Co = [{
  id: "tageskarte",
  name: "Tageskarte",
  subtitle: "Der t\xE4gliche Impuls & Fokus",
  cardCount: 1,
  iconName: "Sun",
  description: "Zieht eine Karte als energetischen Leitfaden f\xFCr deinen heutigen Tag. Ideal f\xFCr morgendliche Inspiration und achtsamen Fokus.",
  layoutType: "line",
  positions: [{
    index: 0,
    title: "Impuls des Tages",
    shortLabel: "Tagesfokus",
    description: "Das zentrale Thema, die Energie oder die Lektion, die deinen heutigen Tag begleitet."
  }]
}, {
  id: "drei_karten",
  name: "Drei Karten Legung",
  subtitle: "Zeitlinie oder Situation & Ratschlag",
  cardCount: 3,
  iconName: "Columns3",
  description: "Der Klassiker der Tarot-Legung. Beleuchtet Entwicklungen \xFCber Zeitr\xE4ume hinweg oder kl\xE4rt eine konkrete Situation mit Hindernis und Ratschlag.",
  layoutType: "line",
  positions: [{
    index: 0,
    title: "Vergangenheit / Ausgangslage",
    shortLabel: "Gestern",
    description: "Bisherige Einfl\xFCsse, Ursachen und Erfahrungen, die zu deiner jetzigen Situation gef\xFChrt haben."
  }, {
    index: 1,
    title: "Gegenwart / Kernthema",
    shortLabel: "Heute",
    description: "Die aktuelle Dynamik, der Ist-Zustand und die emotionale oder mentale Realit\xE4t im Hier und Jetzt."
  }, {
    index: 2,
    title: "Zukunft / Perspektive",
    shortLabel: "Morgen",
    description: "Die absehbare Entwicklung, das Potenzial oder der n\xE4chste logische Schritt."
  }]
}, {
  id: "vier_karten",
  name: "Vier Karten Legung",
  subtitle: "Der Kompass / Orientierungskreuz",
  cardCount: 4,
  iconName: "Compass",
  description: "Gibt dir klare Orientierung bei Entscheidungen oder kniffligen Lebensfragen. Zeigt Thema, Warnung, Empfehlung und Ziel.",
  layoutType: "cross",
  positions: [{
    index: 0,
    title: "Das Kernthema",
    shortLabel: "1. Thema",
    description: "Worum es wirklich geht \u2013 der Kern der Frage oder der aktuellen Lebensphase."
  }, {
    index: 1,
    title: "Was du vermeiden solltest",
    shortLabel: "2. Warnung",
    description: "Fallstricke, Illusionen oder Verhaltensweisen, die dir jetzt schaden w\xFCrden."
  }, {
    index: 2,
    title: "Was zu tun ist / Ratschlag",
    shortLabel: "3. Empfehlung",
    description: "Die f\xF6rderliche Haltung oder konkrete Handlung, die dich jetzt weiterbringt."
  }, {
    index: 3,
    title: "Wohin die Reise f\xFChrt",
    shortLabel: "4. Ziel",
    description: "Das Ergebnis oder das l\xE4ngerfristige Potenzial, wenn du dem Ratschlag folgst."
  }]
}, {
  id: "sieben_karten",
  name: "Sieben Karten Legung",
  subtitle: "Das Hufeisen / Tiefe Gesamtschau",
  cardCount: 7,
  iconName: "Sparkles",
  description: "Ein umfassendes Legesystem f\xFCr komplexe Lebensfragen, pers\xF6nliche Transformationen und tiefe Einsichten in Schicksalsmuster.",
  layoutType: "horseshoe",
  positions: [{
    index: 0,
    title: "Vergangener Einfluss",
    shortLabel: "1. Vergangenes",
    description: "Einfl\xFCsse aus der j\xFCngeren Vergangenheit, die noch nachwirken."
  }, {
    index: 1,
    title: "Gegenw\xE4rtige Lage",
    shortLabel: "2. Gegenwart",
    description: "Dein aktueller Standpunkt und deine gef\xFChlte Realit\xE4t."
  }, {
    index: 2,
    title: "Verborgene Einfl\xFCsse",
    shortLabel: "3. Verborgenes",
    description: "Unbewusste Faktoren oder Dinge, die im Verborgenen wirken."
  }, {
    index: 3,
    title: "Der entscheidende Wendepunkt",
    shortLabel: "4. Wendepunkt",
    description: "Die H\xFCrde oder Pr\xFCfung, die es zu meistern gilt."
  }, {
    index: 4,
    title: "\xC4u\xDFeres Umfeld",
    shortLabel: "5. Umfeld",
    description: "Reaktionen von Mitmenschen, Rahmenbedingungen und \xE4u\xDFere Kr\xE4fte."
  }, {
    index: 5,
    title: "Hoffnungen & \xC4ngste",
    shortLabel: "6. Hoffnung & Angst",
    description: "Deine tiefsten Bef\xFCrchtungen oder W\xFCnsche bzgl. des Ausgangs."
  }, {
    index: 6,
    title: "Wahrscheinliches Ergebnis",
    shortLabel: "7. Ausgang",
    description: "Die Gesamtsynthese und der wahrscheinliche Ausgang der Situation."
  }]
}, {
  id: "liebes_beziehung",
  name: "Liebes- & Beziehungslegung",
  subtitle: "Das Partnerschafts-Orakel",
  cardCount: 5,
  iconName: "Heart",
  description: "Analysiert die Dynamik zwischen dir und einem Herzensmenschen (Partner, Schwarm, Ex-Partner oder Wunschbeziehung) auf allen Ebenen.",
  layoutType: "relationship",
  positions: [{
    index: 0,
    title: "Die Beziehungsdynamik",
    shortLabel: "Das Herzst\xFCck",
    description: "Das Band und das gemeinsame Thema, das euch beide derzeit verbindet."
  }, {
    index: 1,
    title: "Deine Haltung & Gef\xFChle",
    shortLabel: "Deine Ebene",
    description: "Was du denkst, f\xFChlst und in diese Verbindung einbringst."
  }, {
    index: 2,
    title: "Die Haltung des Partners",
    shortLabel: "Partner Ebene",
    description: "Was dein Gegen\xFCber f\xFChlt, denkt und welche Energie von ihm/ihr kommt."
  }, {
    index: 3,
    title: "Was die Beziehung st\xE4rkt",
    shortLabel: "Die St\xE4rke",
    description: "Die gemeinsame Ressource, die euch verbindet und Wachstum schenkt."
  }, {
    index: 4,
    title: "Ratschlag f\xFCr die Liebe",
    shortLabel: "Impuls / Rat",
    description: "Der Impuls der Karten f\xFCr harmonisches Miteinander und Herzensweisheit."
  }]
}, {
  id: "thelemisches_kreuz",
  name: "Das Thelemische Kreuz (Die Kern-Analyse)",
  subtitle: "Ausbalancierte Kreuz-Geometrie f\xFCr komplexe Lebensfragen",
  cardCount: 10,
  iconName: "PlusCircle",
  description: "Eine thelemische Weiterentwicklung des keltischen Kreuzes nach Aleister Crowley. Geometrisch exakter auf das Kreuz-Symbol ausbalanciert, enth\xFCllt es das dynamische Zusammenspiel von Wahrem Willen (Thelema), Wurzel, Krone und Quintessenz.",
  layoutType: "thelemic_cross",
  positions: [{
    index: 0,
    title: "Das Herz / Das Zentrum",
    shortLabel: "1. Herz",
    description: "Der prim\xE4re Kern deiner Frage, die gegenw\xE4rtige Grundschwingung und dein energetisches Zentrum."
  }, {
    index: 1,
    title: "Die Kreuzung / Die dynamische Kraft",
    shortLabel: "2. Kreuzung",
    description: "Die Kraft, die das Zentrum kreuzt \u2013 entweder als aktivierender Impuls, Reibung oder als akute Herausforderung."
  }, {
    index: 2,
    title: "Die Basis / Das Fundament",
    shortLabel: "3. Wurzel",
    description: "Das Unterbewusstsein, karmische Ursachen, verdr\xE4ngte Antriebe und die Basis, auf der alles ruht."
  }, {
    index: 3,
    title: "Die Wurzel / Die Vergangenheit",
    shortLabel: "4. Vergangenheit",
    description: "Einfl\xFCsse der j\xFCngsten Vergangenheit, die nun an Kraft verlieren, aber den gegenw\xE4rtigen Boden bereitet haben."
  }, {
    index: 4,
    title: "Die Krone / Das H\xF6here Selbst",
    shortLabel: "5. Krone (Wille)",
    description: "Dein Wahres Wollen (Thelema), das h\xF6chste geistige Potenzial, dein spirituelles Ideal und die g\xF6ttliche F\xFChrung."
  }, {
    index: 5,
    title: "Das N\xE4chste / Die unmittelbare Zukunft",
    shortLabel: "6. N\xE4chster Schritt",
    description: "Die unmittelbar vor dir liegende Phase und die n\xE4chste energetische Weichenstellung."
  }, {
    index: 6,
    title: "Die Selbsteinsch\xE4tzung / Eigene Haltung",
    shortLabel: "7. Fragender",
    description: "Deine bewusste Einstellung, dein Selbstbild, deine psychologische Verfassung und wie du dich selbst siehst."
  }, {
    index: 7,
    title: "Das Umfeld / \xC4u\xDFere Einfl\xFCsse",
    shortLabel: "8. Umfeld",
    description: "Die Mitmenschen, Familie, Partner, Arbeitsumfeld und \xE4u\xDFere Schicksalskr\xE4fte, die auf dich einwirken."
  }, {
    index: 8,
    title: "Hoffnungen & Bef\xFCrchtungen",
    shortLabel: "9. Verborgene Psyche",
    description: "Deine geheimsten W\xFCnsche, Sehns\xFCchte oder verdeckten \xC4ngste bez\xFCglich des m\xF6glichen Ausgangs."
  }, {
    index: 9,
    title: "Die Quintessenz / Das thelemische Resultat",
    shortLabel: "10. Quintessenz",
    description: "Die alchemistische Gesamtsynthese und das Endergebnis im Einklang mit deinem Wahren Willen."
  }]
}, {
  id: "astrologische_haeuser",
  name: "Das astrologische H\xE4user-System (Gesamt\xFCberblick)",
  subtitle: "Die 12 H\xE4user des Zodiaks f\xFCr umfassende Bestandsaufnahmen & Jahreslegungen",
  cardCount: 12,
  iconName: "CircleDot",
  description: "Da das Thoth-Tarot extrem tief mit der Astrologie verkn\xFCpft ist, eignet sich das 12-H\xE4user-System perfekt f\xFCr gro\xDFe Jahreslegungen oder ganzheitliche Lebensanalysen. 12 Karten im kosmischen Kreis der Tierkreiszeichen.",
  layoutType: "zodiac_circle",
  positions: [{
    index: 0,
    title: "1. Haus (Widder) \u2013 Das Selbst, Identit\xE4t & Vitalit\xE4t",
    shortLabel: "I. Selbst (Aszendent)",
    description: "Deine Pers\xF6nlichkeit, Ausstrahlung, k\xF6rperliche Energie, Durchsetzungskraft und Neubeginn (Aszendent)."
  }, {
    index: 1,
    title: "2. Haus (Stier) \u2013 Finanzen, Werte & Materie",
    shortLabel: "II. Finanzen & Werte",
    description: "Materieller Besitz, finanzielle Sicherheit, Selbstwertgef\xFChl, Talente und irdische Stabilit\xE4t."
  }, {
    index: 2,
    title: "3. Haus (Zwillinge) \u2013 Kommunikation, Verstand & Alltag",
    shortLabel: "III. Kommunikation",
    description: "Intellekt, Gedankenaustausch, Lernen, Geschwister, Nahumfeld und allt\xE4gliche Kontakte."
  }, {
    index: 3,
    title: "4. Haus (Krebs) \u2013 Wurzeln, Familie & Seelenheim",
    shortLabel: "IV. Wurzeln (IC)",
    description: "Herkunft, Familie, seelische Geborgenheit, inneres Kind und dein seelisches Zuhause (Imum Coeli)."
  }, {
    index: 4,
    title: "5. Haus (L\xF6we) \u2013 Kreativit\xE4t, Herz & Lebensfreude",
    shortLabel: "V. Herz & Sch\xF6pferkraft",
    description: "Sch\xF6pferische Entfaltung, Flirt, Liebe, Romantik, Sexualit\xE4t, Spiel und spontane Freude."
  }, {
    index: 5,
    title: "6. Haus (Jungfrau) \u2013 Arbeit, Gesundheit & Pflichten",
    shortLabel: "VI. Arbeit & Gesundheit",
    description: "T\xE4gliche Arbeitsroutine, k\xF6rperliche Gesundheit, Ern\xE4hrung, Hygiene und strukturierte Pflichterf\xFCllung."
  }, {
    index: 6,
    title: "7. Haus (Waage) \u2013 Partnerschaft, Beziehungen & Begegnung",
    shortLabel: "VII. Partnerschaft (DC)",
    description: "Feste Partnerschaften, Ehe, Vertr\xE4ge, enge Bindungen und die Spiegelung des Selbst im Du (Deszendent)."
  }, {
    index: 7,
    title: "8. Haus (Skorpion) \u2013 Transformation, Tiefe & Loslassen",
    shortLabel: "VIII. Wandlung & Tiefe",
    description: "Krisen als Katalysator, Loslassen von Altem, gemeinsame Finanzen, Mysterien und psychische Erneuerung."
  }, {
    index: 8,
    title: "9. Haus (Sch\xFCtze) \u2013 Philosophie, Sinnsuche & H\xF6here Erkenntnis",
    shortLabel: "IX. Sinn & Philosophie",
    description: "Weltanschauung, Spiritualit\xE4t, weite Reisen, h\xF6here Bildung, Ethik und die Suche nach Sinn."
  }, {
    index: 9,
    title: "10. Haus (Steinbock) \u2013 Berufung, Karriere & Lebensziel",
    shortLabel: "X. Berufung (MC)",
    description: "Gesellschaftliche Stellung, Lebensaufgabe, beruflicher Gipfel, Anerkennung und Verantwortung (Medium Coeli)."
  }, {
    index: 10,
    title: "11. Haus (Wassermann) \u2013 Visionen, Freunde & Gemeinschaft",
    shortLabel: "XI. Visionen & Freunde",
    description: "Freundeskreis, Netzwerke, Gleichgesinnte, humanit\xE4re Ideale, Hoffnungen und Zukunftsprojekte."
  }, {
    index: 11,
    title: "12. Haus (Fische) \u2013 Das Unbewusste, Transzendenz & Karma",
    shortLabel: "XII. Transzendenz & Karma",
    description: "Stille, Meditation, karmische Abschl\xFCsse, verborgene Kr\xE4fte, Traumwelt und Einheitsbewusstsein."
  }]
}];
/**
* @license lucide-react v0.546.0 - ISC
*
