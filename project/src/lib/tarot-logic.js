import { je } from '../runtime.js';
import { spreads as Co } from '../data/spreads.js';
import { DM } from '../data/meanings.js';

function AM(r2) {
  return DM[r2];
}
function TM(r2, i, a) {
  const o = AM(r2.id);
  if (!o) {
    return {
      spreadId: i,
      spreadName: i,
      positionIndex: a,
      positionTitle: `Position ${a + 1}`,
      positionRole: "Allgemeine Deutung",
      interpretation: r2.uprightMeaning.general,
      esotericContext: `${r2.element} \u2022 ${r2.astrology} ${r2.thothTitle ? `\u2022 "${r2.thothTitle}"` : ""}`,
      actionAdvice: r2.uprightMeaning.advice,
      shadowWarning: r2.shadowMeaning
    };
  }
  if (i === "tageskarte") {
    return {
      spreadId: i,
      spreadName: "Tageskarte",
      positionIndex: 0,
      positionTitle: "Impuls des Tages",
      positionRole: "Tagesfokus & Tagesenergie",
      interpretation: o.tageskarte.fokus,
      esotericContext: o.tageskarte.energie,
      actionAdvice: o.tageskarte.ratschlag,
      shadowWarning: r2.shadowMeaning
    };
  }
  if (i === "drei_karten") {
    if (a === 0) {
      return {
        spreadId: i,
        spreadName: "Drei Karten Legung",
        positionIndex: 0,
        positionTitle: "Vergangenheit / Ausgangslage",
        positionRole: "Ursprung & karmische Wurzeln",
        interpretation: o.drei_karten.vergangenheit,
        esotericContext: `Fundament der Energie: ${r2.element} im Lichte von ${r2.astrology}`,
        actionAdvice: "Erkenne die Lektion der Vergangenheit an, um heute frei handeln zu k\xF6nnen.",
        shadowWarning: r2.shadowMeaning
      };
    } else if (a === 1) {
      return {
        spreadId: i,
        spreadName: "Drei Karten Legung",
        positionIndex: 1,
        positionTitle: "Gegenwart / Kernthema",
        positionRole: "Aktueller Brennpunkt & Realit\xE4t",
        interpretation: o.drei_karten.gegenwart,
        esotericContext: `Aktive Crowley-Dynamik: "${r2.thothTitle || r2.nameGerman}"`,
        actionAdvice: r2.uprightMeaning.advice,
        shadowWarning: r2.shadowMeaning
      };
    } else {
      return {
        spreadId: i,
        spreadName: "Drei Karten Legung",
        positionIndex: 2,
        positionTitle: "Zukunft / Perspektive",
        positionRole: "K\xFCnftige Entwicklung & Potenzial",
        interpretation: o.drei_karten.zukunft,
        esotericContext: `Zielgerichteter Impuls: ${r2.nameEnglish} als Wegweiser`,
        actionAdvice: "Richte deine Aufmerksamkeit proaktiv auf diese sich anbahnende Energie aus.",
        shadowWarning: r2.shadowMeaning
      };
    }
  }
  if (i === "vier_karten") {
    if (a === 0) {
      return {
        spreadId: i,
        spreadName: "Vier Karten Legung",
        positionIndex: 0,
        positionTitle: "Das Kernthema",
        positionRole: "Das zentrale Anliegen / Essenz",
        interpretation: o.vier_karten.thema,
        esotericContext: `Astrologische Signatur: ${r2.astrology} (${r2.element})`,
        actionAdvice: r2.uprightMeaning.advice,
        shadowWarning: r2.shadowMeaning
      };
    } else if (a === 1) {
      return {
        spreadId: i,
        spreadName: "Vier Karten Legung",
        positionIndex: 1,
        positionTitle: "Was du vermeiden solltest",
        positionRole: "Warnung, Schatten & Fallstrick",
        interpretation: o.vier_karten.vermeiden,
        esotericContext: `Elementare Schattenw\xFCrde: ${r2.shadowMeaning}`,
        actionAdvice: "Tritt bewusst einen Schritt zur\xFCck und meide dieses Verhaltensmuster konsequent.",
        shadowWarning: o.vier_karten.vermeiden
      };
    } else if (a === 2) {
      return {
        spreadId: i,
        spreadName: "Vier Karten Legung",
        positionIndex: 2,
        positionTitle: "Was zu tun ist / Ratschlag",
        positionRole: "Konstruktive Tatkraft & Heilung",
        interpretation: o.vier_karten.ratschlag,
        esotericContext: `Sch\xF6pferischer Wille: Tugend der Karte "${r2.thothTitle || r2.nameGerman}"`,
        actionAdvice: o.vier_karten.ratschlag,
        shadowWarning: void 0
      };
    } else {
      return {
        spreadId: i,
        spreadName: "Vier Karten Legung",
        positionIndex: 3,
        positionTitle: "Wohin die Reise f\xFChrt",
        positionRole: "Ziel, Ertrag & Vollendung",
        interpretation: o.vier_karten.ziel,
        esotericContext: `Telos & Manifestation: Vollendung im Element ${r2.element}`,
        actionAdvice: "Vertraue darauf, dass sich dieser Zustand manifestiert, wenn du dem Rat folgst.",
        shadowWarning: r2.shadowMeaning
      };
    }
  }
  if (i === "sieben_karten") {
    switch (a) {
      case 0:
        return {
          spreadId: i,
          spreadName: "Sieben Karten Legung",
          positionIndex: 0,
          positionTitle: "Vergangener Einfluss",
          positionRole: "Nachwirkende Ursache",
          interpretation: o.sieben_karten.vergangenheit,
          esotericContext: `Fr\xFCheres Fundament: ${r2.nameGerman} (${r2.astrology})`,
          actionAdvice: "Integriere diese Lektion, ohne in der Nostalgie oder dem Groll zu verharren."
        };
      case 1:
        return {
          spreadId: i,
          spreadName: "Sieben Karten Legung",
          positionIndex: 1,
          positionTitle: "Gegenw\xE4rtige Lage",
          positionRole: "Der Ist-Zustand",
          interpretation: o.sieben_karten.gegenwart,
          esotericContext: `Brennender Moment: "${r2.thothTitle || r2.nameGerman}"`,
          actionAdvice: r2.uprightMeaning.advice
        };
      case 2:
        return {
          spreadId: i,
          spreadName: "Sieben Karten Legung",
          positionIndex: 2,
          positionTitle: "Verborgene Einfl\xFCsse",
          positionRole: "Unbewusste Str\xF6mungen",
          interpretation: o.sieben_karten.verborgen,
          esotericContext: `Hinter dem Schleier: Geheimnisvolle Kraft im Element ${r2.element}`,
          actionAdvice: "Mache dir diesen unbewussten Antrieb bewusst, um nicht von ihm fremdgesteuert zu werden."
        };
      case 3:
        return {
          spreadId: i,
          spreadName: "Sieben Karten Legung",
          positionIndex: 3,
          positionTitle: "Der entscheidende Wendepunkt",
          positionRole: "Pr\xFCfung & Initiationsschwelle",
          interpretation: o.sieben_karten.wendepunkt,
          esotericContext: `Die Schwelle: Meisterschaft \xFCber die Polarit\xE4t von ${r2.nameEnglish}`,
          actionAdvice: "Hier entscheidet sich dein Schicksal: Stelle dich der Pr\xFCfung mit festem Willen.",
          shadowWarning: r2.shadowMeaning
        };
      case 4:
        return {
          spreadId: i,
          spreadName: "Sieben Karten Legung",
          positionIndex: 4,
          positionTitle: "\xC4u\xDFeres Umfeld",
          positionRole: "Einfluss von Mitmenschen & Welt",
          interpretation: o.sieben_karten.umfeld,
          esotericContext: `Das soziale & materielle Spiegelbild: Resonanz mit ${r2.astrology}`,
          actionAdvice: "Lass dich nicht von \xE4u\xDFeren Stimmen beirren, sondern nutze das Feedback konstruktiv."
        };
      case 5:
        return {
          spreadId: i,
          spreadName: "Sieben Karten Legung",
          positionIndex: 5,
          positionTitle: "Hoffnungen & \xC4ngste",
          positionRole: "Innere Projektionen",
          interpretation: o.sieben_karten.hoffnungAngst,
          esotericContext: `Spannungsfeld der Seele: Sehnsucht nach ${r2.keywords.slice(0, 2).join(" / ")}`,
          actionAdvice: "Entlarve deine Angst als blo\xDFe Energie; wandle sie in reine Wachheit um.",
          shadowWarning: r2.shadowMeaning
        };
      case 6:
      default:
        return {
          spreadId: i,
          spreadName: "Sieben Karten Legung",
          positionIndex: 6,
          positionTitle: "Wahrscheinliches Ergebnis",
          positionRole: "Die Quintessenz der Legung",
          interpretation: o.sieben_karten.ergebnis,
          esotericContext: `Vollendung des Zyklus: ${r2.nameGerman} als finales Siegel`,
          actionAdvice: "Dies ist der h\xF6chste Pfad deines Handelns: Begr\xFC\xDFe die Vollendung mit Demut und Stolz."
        };
    }
  }
  if (i === "liebes_beziehung") {
    switch (a) {
      case 0:
        return {
          spreadId: i,
          spreadName: "Liebes- & Beziehungslegung",
          positionIndex: 0,
          positionTitle: "Die Beziehungsdynamik",
          positionRole: "Das Herzst\xFCck & verbindende Band",
          interpretation: o.liebes_beziehung.dynamik,
          esotericContext: `Verbindende Schwingung: ${r2.element} \u2022 ${r2.astrology}`,
          actionAdvice: "Nehmt das verbindende Thema als Chance, um gemeinsam zu wachsen."
        };
      case 1:
        return {
          spreadId: i,
          spreadName: "Liebes- & Beziehungslegung",
          positionIndex: 1,
          positionTitle: "Deine Haltung & Gef\xFChle",
          positionRole: "Deine innere Seelenwelt",
          interpretation: o.liebes_beziehung.selbst,
          esotericContext: `Dein emotionaler Standpunkt: "${r2.nameGerman}"`,
          actionAdvice: "Sei absolut ehrlich zu dir selbst \xFCber deine wahren Bed\xFCrfnisse."
        };
      case 2:
        return {
          spreadId: i,
          spreadName: "Liebes- & Beziehungslegung",
          positionIndex: 2,
          positionTitle: "Die Haltung des Partners",
          positionRole: "Perspektive & Herz deines Gegen\xFCbers",
          interpretation: o.liebes_beziehung.partner,
          esotericContext: `Der Partner-Spiegel: ${r2.nameEnglish} im Herzen des anderen`,
          actionAdvice: "H\xF6re zu, ohne sofort zu urteilen; respektiere die Gef\xFChlswelt deines Gegen\xFCbers."
        };
      case 3:
        return {
          spreadId: i,
          spreadName: "Liebes- & Beziehungslegung",
          positionIndex: 3,
          positionTitle: "Was die Beziehung st\xE4rkt",
          positionRole: "Die gemeinsame Ressource & St\xE4rke",
          interpretation: o.liebes_beziehung.staerke,
          esotericContext: `Alchemistische Kraftquelle: ${r2.thothTitle || r2.nameGerman}`,
          actionAdvice: "Besinnt euch auf diese St\xE4rke, besonders wenn St\xFCrme aufziehen."
        };
      case 4:
      default:
        return {
          spreadId: i,
          spreadName: "Liebes- & Beziehungslegung",
          positionIndex: 4,
          positionTitle: "Ratschlag f\xFCr die Liebe",
          positionRole: "Orakel-Impuls f\xFCr das Herz",
          interpretation: o.liebes_beziehung.rat,
          esotericContext: "Herzensweisheit nach Crowley: Der Weg der reinen Liebe",
          actionAdvice: o.liebes_beziehung.rat
        };
    }
  }
  if (i === "thelemisches_kreuz") {
    const pos = [
      { title: "Das Herz / Das Zentrum", role: "Kern der Frage", text: r2.uprightMeaning.general, ctx: `Herzimpuls: ${r2.element} \u2022 ${r2.astrology}`, advice: r2.uprightMeaning.advice },
      { title: "Die Kreuzung / Die dynamische Kraft", role: "Aktive Herausforderung", text: r2.uprightMeaning.career, ctx: `Kreuzende Kraft: ${r2.thothTitle || r2.nameGerman}`, advice: "Begegne dieser Kraft bewusst, statt sie zu verdr\u00E4ngen oder blind zu bek\u00E4mpfen." },
      { title: "Die Basis / Das Fundament", role: "Wurzel & Unterbewusstsein", text: r2.uprightMeaning.spiritual, ctx: `Fundament: ${r2.element} \u2022 ${r2.astrology}`, advice: "Pr\u00FCfe, welches unbewusste Muster hier die Basis bildet." },
      { title: "Die Wurzel / Die Vergangenheit", role: "Nachwirkender Einfluss", text: r2.uprightMeaning.general, ctx: `Vergangene Pr\u00E4gung: ${r2.thothTitle || r2.nameGerman}`, advice: "Erkenne, was aus der Vergangenheit noch wirkt, und l\u00F6se dich bewusst davon." },
      { title: "Die Krone / Das H\u00F6here Selbst", role: "Wahrer Wille (Thelema)", text: r2.uprightMeaning.spiritual, ctx: `Krone / Thelema: ${r2.astrology}`, advice: "Richte dich nach deinem wahren Willen aus, nicht nach blo\u00DFer Gewohnheit." },
      { title: "Das N\u00E4chste / Die unmittelbare Zukunft", role: "N\u00E4chste Phase", text: r2.uprightMeaning.advice, ctx: `N\u00E4chster Schritt: ${r2.element}`, advice: r2.uprightMeaning.advice },
      { title: "Die Selbsteinsch\u00E4tzung / Eigene Haltung", role: "Deine innere Haltung", text: r2.uprightMeaning.love, ctx: `Selbstbild: ${r2.thothTitle || r2.nameGerman}`, advice: "Sei ehrlich dazu, wie du dich selbst in dieser Lage siehst und verh\u00E4ltst." },
      { title: "Das Umfeld / \u00C4u\u00DFere Einfl\u00FCsse", role: "Au\u00DFenwelt & Mitmenschen", text: r2.uprightMeaning.career, ctx: `Umfeld: ${r2.element} \u2022 ${r2.astrology}`, advice: "Unterscheide klar zwischen deinem eigenen Impuls und fremden Erwartungen." },
      { title: "Hoffnungen & Bef\u00FCrchtungen", role: "Verborgene Psyche", text: r2.shadowMeaning, ctx: `Innere Spannung: Schattenaspekt von ${r2.nameGerman}`, advice: "Nutze diese Einsicht, um Hoffnung und Angst bewusst zu integrieren." },
      { title: "Die Quintessenz / Das thelemische Resultat", role: "Synthese & Ergebnis", text: `${r2.uprightMeaning.general} ${r2.uprightMeaning.spiritual}`, ctx: `Quintessenz: ${r2.element} \u2022 ${r2.astrology} \u2022 ${r2.thothTitle || r2.nameGerman}`, advice: "Fasse alle Impulse zu einer bewussten, stimmigen Handlung zusammen." }
    ];
    const p = pos[a] || pos[0];
    return { spreadId: i, spreadName: "Das Thelemische Kreuz (Die Kern-Analyse)", positionIndex: a, positionTitle: p.title, positionRole: p.role, interpretation: p.text, esotericContext: p.ctx, actionAdvice: p.advice, shadowWarning: r2.shadowMeaning };
  }
  if (i === "astrologische_haeuser") {
    const pos = [
      { title: "1. Haus (Widder) \u2013 Das Selbst, Identit\u00E4t & Vitalit\u00E4t", role: "Selbst & Auftritt", text: r2.uprightMeaning.general, ctx: `1. Haus: ${r2.element} \u2022 ${r2.astrology}` },
      { title: "2. Haus (Stier) \u2013 Finanzen, Werte & Materie", role: "Werte & Besitz", text: r2.uprightMeaning.career, ctx: `2. Haus: Materie \u2022 ${r2.astrology}` },
      { title: "3. Haus (Zwillinge) \u2013 Kommunikation, Verstand & Alltag", role: "Denken & Austausch", text: r2.uprightMeaning.advice, ctx: `3. Haus: Kommunikation \u2022 ${r2.element}` },
      { title: "4. Haus (Krebs) \u2013 Wurzeln, Familie & Seelenheim", role: "Wurzeln & Inneres", text: r2.uprightMeaning.spiritual, ctx: `4. Haus: Wurzeln \u2022 ${r2.astrology}` },
      { title: "5. Haus (L\u00F6we) \u2013 Kreativit\u00E4t, Herz & Lebensfreude", role: "Herz & Ausdruck", text: r2.uprightMeaning.love, ctx: `5. Haus: Freude \u2022 ${r2.element}` },
      { title: "6. Haus (Jungfrau) \u2013 Arbeit, Gesundheit & Pflichten", role: "Alltag & Gesundheit", text: r2.uprightMeaning.career, ctx: `6. Haus: Ordnung \u2022 ${r2.astrology}` },
      { title: "7. Haus (Waage) \u2013 Partnerschaft, Beziehungen & Begegnung", role: "Beziehung & Spiegel", text: r2.uprightMeaning.love, ctx: `7. Haus: Beziehung \u2022 ${r2.element}` },
      { title: "8. Haus (Skorpion) \u2013 Transformation, Tiefe & Loslassen", role: "Wandlung & Tiefe", text: r2.shadowMeaning, ctx: `8. Haus: Transformation \u2022 ${r2.astrology}` },
      { title: "9. Haus (Sch\u00FCtze) \u2013 Philosophie, Sinnsuche & H\xF6here Erkenntnis", role: "Sinn & Horizont", text: r2.uprightMeaning.spiritual, ctx: `9. Haus: Sinn \u2022 ${r2.element}` },
      { title: "10. Haus (Steinbock) \u2013 Berufung, Karriere & Lebensziel", role: "Berufung & Ziel", text: r2.uprightMeaning.career, ctx: `10. Haus: Berufung \u2022 ${r2.astrology}` },
      { title: "11. Haus (Wassermann) \u2013 Visionen, Freunde & Gemeinschaft", role: "Netzwerk & Zukunft", text: r2.uprightMeaning.advice, ctx: `11. Haus: Gemeinschaft \u2022 ${r2.element}` },
      { title: "12. Haus (Fische) \u2013 Das Unbewusste, Transzendenz & Karma", role: "Transzendenz & Loslassen", text: r2.uprightMeaning.spiritual, ctx: `12. Haus: Karma \u2022 ${r2.astrology}` }
    ];
    const p = pos[a] || pos[0];
    return { spreadId: i, spreadName: "Das astrologische H\u00E4user-System (Gesamt\u00FCberblick)", positionIndex: a, positionTitle: p.title, positionRole: p.role, interpretation: p.text, esotericContext: p.ctx, actionAdvice: r2.uprightMeaning.advice, shadowWarning: r2.shadowMeaning };
  }
  const l = Co.find((f) => f.id === i);
  const c = l == null ? void 0 : l.positions.find((f) => f.index === a);
  return {
    spreadId: i,
    spreadName: (l == null ? void 0 : l.name) || i,
    positionIndex: a,
    positionTitle: (c == null ? void 0 : c.title) || `Position ${a + 1}`,
    positionRole: (c == null ? void 0 : c.shortLabel) || "Positionsdeutung",
    interpretation: c ? `Im Fokus „${c.title}“ (${c.description}): ${r2.uprightMeaning.general}` : r2.uprightMeaning.general,
    esotericContext: c ? `${r2.element} \u2022 ${r2.astrology} \u2022 ${c.shortLabel || c.title}` : `${r2.element} \u2022 ${r2.astrology}`,
    actionAdvice: c ? `${r2.uprightMeaning.advice} Beziehe diesen Impuls konkret auf „${c.shortLabel || c.title}“.` : r2.uprightMeaning.advice,
    shadowWarning: r2.shadowMeaning
  };
}
function fg(r2, i, a, o = false) {
  const l = TM(r2, i, a);
  if (!o) {
    return l;
  }
  const c = WT(r2);
  return {
    ...l,
    isReversed: true,
    reversedDynamic: c,
    interpretation: `${l.interpretation}

[Umgekehrte Energie / Kopfstand]: Die Energie der Karte ist derzeit blockiert, verz\xF6gert oder nach innen gerichtet. ${c.blockedEnergy} ${c.internalizedFocus}`,
    actionAdvice: `${c.unblockAdvice} (Aufrecht: ${l.actionAdvice})`,
    shadowWarning: c.hiddenOpportunity || l.shadowWarning
  };
}
function zM(r2, i, a, o) {
  const l = {
    Feuer: 0,
    Wasser: 0,
    Luft: 0,
    Erde: 0,
    Geist: 0
  };
  let c = 0;
  let f = 0;
  let h = 0;
  r2.forEach((U) => {
    const le = U.card.element;
    if (l[le] !== void 0) {
      l[le]++;
    } else {
      l.Feuer++;
    }
    if (U.card.arcana === "major") {
      c++;
    } else {
      f++;
    }
    if (U.isReversed) {
      h++;
    }
  });
  let g = "Feuer";
  let y = -1;
  ["Feuer", "Wasser", "Luft", "Erde", "Geist"].forEach((U) => {
    if (l[U] > y) {
      y = l[U];
      g = U;
    }
  });
  let S = "";
  if (g === "Feuer") {
    S = "Die Legung wird vom feurigen Element (Atu/St\xE4be) beherrscht. Deine Situation verlangt Mut, Leidenschaft, Entschlossenheit und tatkr\xE4ftige Initiative. Vermeide Z\xF6gern und brenne f\xFCr dein Ziel!";
  } else if (g === "Wasser") {
    S = "Dominanz des Wassers (Atu/Kelche): Gef\xFChle, Intuition, Herzensangelegenheiten und emotionale Kl\xE4rung stehen im Vordergrund. Horche auf deine Tr\xE4ume und vertraue deinem Bauchgef\xFChl.";
  } else if (g === "Luft") {
    S = "Starker Einfluss der Luft (Atu/Schwerter): Dein Verstand, klare Worte, Objektivit\xE4t und geistige Sch\xE4rfe sind gefordert. Schneide Altlasten ab und suche nach der ungeschminkten Wahrheit.";
  } else if (g === "Erde") {
    S = "Pr\xE4gung durch das Element Erde (Atu/Scheiben): Stabilit\xE4t, Finanzen, K\xF6rperbewusstsein und geduldige Ausdauer sind der Schl\xFCssel. Baue auf solidem Fundament auf.";
  } else {
    S = "Ausgewogene Verteilung der Elemente. Deine Situation fordert das harmonische Zusammenwirken von Geist, Gef\xFChl, Verstand und K\xF6rperlichkeit.";
  }
  let A = "";
  const x = r2.length;
  if ((x > 0 ? c / x : 0) >= 0.5) {
    A = `Hohe Dichte an Gro\xDFen Arkana (${c} von ${x} Karten). Dies deutet darauf hin, dass essenzielle schicksalhafte Wendepunkte, karmische Lektionen oder tiefe Transformationsphasen in deinem Leben wirken.`;
  } else if (c > 0) {
    A = `Die Mischung aus ${c} Gro\xDFer/n Arkana und ${f} Kleiner/n Arkana zeigt, dass grundlegende Lebenslektionen mit konkreten Alltagssituationen verwoben sind.`;
  } else {
    A = `Ausnahmslos Kleine Arkana (${f} Karten). Das Thema liegt stark im praktischen Handlungsspielraum deines t\xE4glichen Lebens und kann von dir direkt beeinflusst werden.`;
  }
  let _ = "";
  let C = "";
  if (h > 0) {
    if (h === x) {
      C = `Alle ${h} Karten liegen auf dem Kopf. Deine Energien sind gegenw\xE4rtig fast vollst\xE4ndig nach innen gerichtet oder pausieren. Erzwinge nichts im Au\xDFen; betrachte die Herausforderungen als Reifungsprozess.`;
    } else if (h >= Math.ceil(x / 2)) {
      C = `${h} von ${x} Karten liegen umgekehrt (Kopfstand). Dies signalisiert innere Konflikte, Widerst\xE4nde oder verz\xF6gerte Abl\xE4ufe. Es ist kein negatives Omen, sondern verweist auf ungenutzte Chancen, die durch ehrliche Selbstreflexion freigesetzt werden k\xF6nnen.`;
    } else {
      C = `${h} Karte(n) liegen auf dem Kopf. An diesen Stellen stockt der gewohnte Fluss. Ein bewusster Perspektivwechsel hilft, die Blockade aufzul\xF6sen.`;
    }
    _ = `

Orientierung & Dynamik:
${C}`;
  }
  const R = r2.map((U) => `"${U.card.nameGerman}"${U.isReversed ? " (Umgekehrt)" : ""} (${U.positionTitle})`).join(", ");
  let M = "";
  if (o) {
    M = `

Zentrale Impulse der Positionen:
${r2.map((le) => {
      const be = fg(le.card, o, le.positionIndex, !!le.isReversed);
      const ve = le.isReversed ? " [Kopfstand/Umgekehrt]" : "";
      return `\u2022 ${le.positionTitle} ("${le.card.nameGerman}"${ve}): ${be.actionAdvice}`;
    }).join(`
`)}`;
  }
  let W = `F\xFCr die Legung "${i}" ${a ? `zur Frage "${a}"` : ""} wurden die Karten ${R} gezogen.

${A}

Elementares \xDCbergewicht: ${g}. ${S}${_}${M}`;
  return {
    dominantElement: g,
    elementCounts: l,
    majorCount: c,
    minorCount: f,
    reversedCount: h,
    summary: W,
    elementalAdvice: S,
    reversedAdvice: C
  };
}
function RM(r2) {
  try {
    const i = mg();
    const a = [r2, ...i];
    localStorage.setItem("grimtarot_journal", JSON.stringify(a));
  } catch (i) {
    console.error("Failed to save reading to localStorage", i);
  }
}
function mg() {
  try {
    const r2 = localStorage.getItem("grimtarot_journal");
    if (r2) {
      return JSON.parse(r2);
    } else {
      return [];
    }
  } catch (r2) {
    console.error("Failed to load readings from localStorage", r2);
    return [];
  }
}
function LM(r2) {
  try {
    const a = mg().filter((o) => o.id !== r2);
    localStorage.setItem("grimtarot_journal", JSON.stringify(a));
    return a;
  } catch (i) {
    console.error("Failed to delete reading", i);
    return mg();
  }
}
const qT = "grimtarot_daily_ritual_settings";
const Oy = {
  enabled: true,
  reminderTime: "08:30",
  browserNotificationsEnabled: false,
  soundAlert: true,
  lastNotifiedDate: null
};
function jx() {
  try {
    const r2 = localStorage.getItem(qT);
    if (!r2) {
      return Oy;
    }
    const i = JSON.parse(r2);
    return {
      ...Oy,
      ...i
    };
  } catch (r2) {
    console.error("Failed to load daily ritual settings:", r2);
    return Oy;
  }
}
function tg(r2) {
  try {
    localStorage.setItem(qT, JSON.stringify(r2));
  } catch (i) {
    console.error("Failed to save daily ritual settings:", i);
  }
}
function Hd() {
  const r2 = mg();
  const i = (/* @__PURE__ */ new Date()).toDateString();
  const a = r2.find((y) => new Date(y.timestamp).toDateString() === i && (y.spreadId === "tageskarte" || y.spreadName.toLowerCase().includes("tageskarte"))) || null;
  const o = !!a;
  const l = /* @__PURE__ */ new Set();
  r2.forEach((y) => {
    const v = new Date(y.timestamp);
    const S = `${v.getFullYear()}-${String(v.getMonth() + 1).padStart(2, "0")}-${String(v.getDate()).padStart(2, "0")}`;
    l.add(S);
  });
  const c = l.size;
  let f = 0;
  const h = /* @__PURE__ */ new Date();
  let g = new Date(h.getFullYear(), h.getMonth(), h.getDate());
  for (o || g.setDate(g.getDate() - 1); ; ) {
    const y = `${g.getFullYear()}-${String(g.getMonth() + 1).padStart(2, "0")}-${String(g.getDate()).padStart(2, "0")}`;
    if (l.has(y)) {
      f++;
      g.setDate(g.getDate() - 1);
    } else {
      break;
    }
  }
  return {
    hasDrawnToday: o,
    todayReading: a,
    streak: f,
    totalDaysWithDraws: c
  };
}
function Dw() {
  return typeof window !== "undefined" && "Notification" in window;
}
function A3() {
  if (!Dw()) {
    return "unsupported";
  }
  try {
    return Notification.permission;
  } catch {
    return "unsupported";
  }
}
async function CM() {
  if (!Dw()) {
    return "unsupported";
  }
  try {
    return await Notification.requestPermission();
  } catch (r2) {
    console.warn("Could not request Notification permission (likely iframe sandbox restrictions):", r2);
    return "unsupported";
  }
}
function P1() {
  try {
    const r2 = window.AudioContext || window.webkitAudioContext;
    if (!r2) {
      return;
    }
    const i = new r2();
    const a = i.currentTime;
    [{
      freq: 432,
      gain: 0.25,
      decay: 2.5
    }, {
      freq: 864,
      gain: 0.12,
      decay: 2
    }, {
      freq: 1296,
      gain: 0.06,
      decay: 1.4
    }].forEach(({
      freq: l,
      gain: c,
      decay: f
    }) => {
      const h = i.createOscillator();
      const g = i.createGain();
      h.type = "sine";
      h.frequency.setValueAtTime(l, a);
      g.gain.setValueAtTime(1e-3, a);
      g.gain.exponentialRampToValueAtTime(c, a + 0.04);
      g.gain.exponentialRampToValueAtTime(1e-4, a + f);
      h.connect(g);
      g.connect(i.destination);
      h.start(a);
      h.stop(a + f);
    });
  } catch (r2) {
    console.warn("Audio chime skipped:", r2);
  }
}
function Mx(r2, i) {
  if (Dw() && Notification.permission === "granted") {
    try {
      new Notification(r2, {
        body: i,
        badge: "/pwa-192x192.png",
        icon: "/pwa-192x192.png",
        tag: "grimtarot-daily-ritual"
      });
      return true;
    } catch (a) {
      console.warn("Browser notification failed to dispatch:", a);
    }
  }
  return false;
}
function T3() {
  const r2 = jx();
  if (!r2.enabled || Hd().hasDrawnToday) {
    return false;
  }
  const a = /* @__PURE__ */ new Date();
  const o = `${a.getFullYear()}-${String(a.getMonth() + 1).padStart(2, "0")}-${String(a.getDate()).padStart(2, "0")}`;
  if (r2.lastNotifiedDate === o) {
    return false;
  }
  const [l, c] = r2.reminderTime.split(":").map(Number);
  const f = /* @__PURE__ */ new Date();
  f.setHours(l || 8, c || 30, 0, 0);
  if (a >= f) {
    tg({
      ...r2,
      lastNotifiedDate: o
    });
    if (r2.soundAlert) {
      P1();
    }
    if (r2.browserNotificationsEnabled) {
      Mx("GrimTarot \u2022 T\xE4gliches Ritual", "Der Schleier des Tages wartet auf dich. Ziehe deine heutige Thoth-Tageskarte.");
    }
    return true;
  } else {
    return false;
  }
}
const _M = "/assets/grim_thoth_fool_1788023353854-sy7sQa_6.jpg";
const VM = "/assets/grim_thoth_magus_1788023313616-BaloP_Ro.jpg";
const jM = "/assets/grim_thoth_priestess_1788023416965-DCAWmPvU.jpg";
const MM = "/assets/grim_thoth_empress_1788024542362-CpxZ_ETn.jpg";
const BM = "/assets/grim_thoth_emperor_1788024524957-TGi3hlWf.jpg";
const PM = "/assets/grim_thoth_hierophant_1788024682645-HLwFRvzF.jpg";
const OM = "/assets/grim_thoth_lovers_1788024666001-C0YVs0bp.jpg";
const FM = "/assets/grim_thoth_chariot_1788024695044-D-Hj7cVm.jpg";
const IM = "/assets/grim_thoth_adjustment_1788024707917-DBVivaaC.jpg";
const HM = "/assets/grim_thoth_hermit_1788024653113-D60KCeoV.jpg";
const GM = "/assets/grim_thoth_fortune_1788024721171-B-q2Wqc5.jpg";
const UM = "/assets/grim_thoth_lust_1788023403490-B7NXX1RZ.jpg";
const WM = "/assets/grim_thoth_hanged_man_1788024736881-BC729jqB.jpg";
const qM = "/assets/grim_thoth_death_1788024556900-BIxpkZCl.jpg";
const KM = "/assets/grim_thoth_art_1788023327937-CnC1Mnvd.jpg";
const ZM = "/assets/grim_thoth_devil_1788024583863-DU-e8Fy2.jpg";
const YM = "/assets/grim_thoth_tower_1788024570560--beIgfIT.jpg";
const $M = "/assets/grim_thoth_star_1788024608769-BkOyhrou.jpg";
const XM = "/assets/grim_thoth_moon_1788024597001-D2A4l7yC.jpg";
const JM = "/assets/grim_thoth_sun_1788024626629-DDZ1_68C.jpg";
const QM = "/assets/grim_thoth_aeon_1788024639461-B52UYfX9.jpg";
const eB = "/assets/grim_thoth_universe_1788023341342-CLt5PcB9.jpg";

 
function aB(r2, i) {
  if (r2 === "Geist" || i === "Geist") {
    return {
      quality: "transcendent",
      score: 2,
      nameGerman: "Transzendent (Quintessenz)",
      nameEnglish: "Transcendent (Quintessence)",
      symbol: "\u2726",
      colorClass: "text-[#e69d45]",
      badgeBg: "bg-[#2a1e0b] border-[#e69d45]/40",
      descriptionGerman: "Geist erhebt und heiligt die irdischen Elemente und f\xFChrt Gegens\xE4tze zur Vereinigung.",
      descriptionEnglish: "Spirit elevates and consecrates the earthly elements, uniting polarities into oneness.",
      alchemicalAdviceGerman: "Vertraue der h\xF6heren geistigen F\xFChrung deines Wahren Willens.",
      alchemicalAdviceEnglish: "Align with the higher spiritual guidance of your True Will."
    };
  }
  if (r2 === i) {
    const a = {
      Feuer: "Zweifaches Feuer entfacht einen gewaltigen Brand: Leidenschaft und Dynamik steigen ins Unermessliche, bergen aber die Gefahr von Hektik oder Verbrennung.",
      Wasser: "Zweifaches Wasser vertieft Gef\xFChle und Intuition bis zum Meeresgrund, droht jedoch emotionale Fluten und passive Tr\xE4umerei auszul\xF6sen.",
      Luft: "Zweifache Luft sch\xE4rft den Intellekt zu blitzartiger Klarheit, birgt jedoch das Risiko von \xDCberanalysieren, Nervosit\xE4t und k\xFChler Distanz.",
      Erde: "Zweifache Erde schenkt unverr\xFCckbare Stabilit\xE4t, Ausdauer und Reichtum, birgt aber die Gefahr von Starrheit, Bequemlichkeit und Tr\xE4gheit."
    };
    const o = {
      Feuer: "Double Fire ignites immense passion and dynamic force, but risks recklessness or burnout.",
      Wasser: "Double Water plunges deep into intuition and emotional depths, risking tidal overwhelm and dreamy passivity.",
      Luft: "Double Air refines the intellect into lightning clarity, but risks overthinking, detachment, and nervous unrest.",
      Erde: "Double Earth grants unshakeable stability, endurance, and material wealth, but risks stubbornness and stagnation."
    };
    return {
      quality: "reinforcing",
      score: 1,
      nameGerman: "Verst\xE4rkend (Gleiches Element)",
      nameEnglish: "Reinforcing (Same Element)",
      symbol: "\u21C8",
      colorClass: "text-[#c5a059]",
      badgeBg: "bg-[#1e1c12] border-[#c5a059]/40",
      descriptionGerman: a[r2] || "Zwei gleiche Elemente potenzieren ihre St\xE4rke und dr\xE4ngen auf bewusste Lenkung.",
      descriptionEnglish: o[r2] || "Two identical elements multiply their inherent power and demand mindful direction.",
      alchemicalAdviceGerman: "Nutze die enorme Kraftkonzentration, achte aber darauf, Gegenpole zur Erdung zu setzen.",
      alchemicalAdviceEnglish: "Harness this intense concentration of energy, balancing it with grounding complementary elements."
    };
  }
  if (r2 === "Feuer" && i === "Luft" || r2 === "Luft" && i === "Feuer") {
    return {
      quality: "friendly",
      score: 2,
      nameGerman: "Befreundet & F\xF6rdernd (Feuer + Luft)",
      nameEnglish: "Friendly & Active (Fire + Air)",
      symbol: "\u25B2+\u25B3",
      colorClass: "text-[#e69d45]",
      badgeBg: "bg-[#24170a] border-[#e69d45]/40",
      descriptionGerman: "Feuer und Luft sind aktive, zeugende Elemente. Die Luft facht das Feuer an; das Feuer erw\xE4rmt und bewegt die Luft. Ideen werden augenblicklich zu z\xFCndender Tatkraft.",
      descriptionEnglish: "Fire and Air are active, generative elements. Air fans Fire into blazing life; Fire warms and circulates Air. Inspiration rapidly transmutes into decisive action.",
      alchemicalAdviceGerman: "Perfekter Zeitpunkt f\xFCr mutige Schritte, Neuanf\xE4nge und kreative Sch\xF6pfung.",
      alchemicalAdviceEnglish: "Prime momentum for bold initiatives, inspired breakthroughs, and creative will."
    };
  } else if (r2 === "Wasser" && i === "Erde" || r2 === "Erde" && i === "Wasser") {
    return {
      quality: "friendly",
      score: 2,
      nameGerman: "Befreundet & Fruchtbar (Wasser + Erde)",
      nameEnglish: "Friendly & Passive (Water + Earth)",
      symbol: "\u25BC+\u25BD",
      colorClass: "text-[#7ee787]",
      badgeBg: "bg-[#0f1f14] border-[#7ee787]/40",
      descriptionGerman: "Wasser und Erde sind empfangende, n\xE4hrende Elemente. Das Wasser tr\xE4nkt die durstige Erde; die Erde gibt dem Wasser Form, Flussbett und Gestalt. Fruchtbares Wachstum und Manifestation.",
      descriptionEnglish: "Water and Earth are receptive, nurturing elements. Water moistens the soil; Earth channels and holds the emotional waters. Deep fertility, healing, and lasting manifestation.",
      alchemicalAdviceGerman: "Gib deinen Gef\xFChlen Raum und lass Vorhaben geduldig und stetig reifen.",
      alchemicalAdviceEnglish: "Allow feelings to take tangible form; nurture endeavors with patience and organic pacing."
    };
  } else if (r2 === "Feuer" && i === "Wasser" || r2 === "Wasser" && i === "Feuer") {
    return {
      quality: "contrary",
      score: -2,
      nameGerman: "Widerstreitend (Feuer + Wasser)",
      nameEnglish: "Contrary & Hostile (Fire + Water)",
      symbol: "\u25B2\u26A1\u25BC",
      colorClass: "text-[#ff7b72]",
      badgeBg: "bg-[#291212] border-[#ff7b72]/40",
      descriptionGerman: "Feuer und Wasser stehen in fundamentaler Feindschaft: Wasser l\xF6scht das Feuer; Feuer bringt das Wasser zum Kochen und verfl\xFCchtigt es als Dampf. Extreme seelische Spannungen oder blockierter Antrieb.",
      descriptionEnglish: "Fire and Water stand in primal opposition: Water quenches Fire; Fire boils Water into escaping vapor. Conflict between raw emotional needs and willful burning ambition.",
      alchemicalAdviceGerman: "Vermeide \xFCberst\xFCrzte Entscheidungen in aufgew\xFChlten Momenten. Transformiere die Reibung durch Selbsterkenntnis zur Kunst (Atu XIV).",
      alchemicalAdviceEnglish: "Avoid rash choices amidst turbulence. Sublimate the friction into alchemical balance through conscious Art (Atu XIV)."
    };
  } else if (r2 === "Luft" && i === "Erde" || r2 === "Erde" && i === "Luft") {
    return {
      quality: "contrary",
      score: -2,
      nameGerman: "Widerstreitend (Luft + Erde)",
      nameEnglish: "Contrary & Hostile (Air + Earth)",
      symbol: "\u25B3\u26A1\u25BD",
      colorClass: "text-[#ff9b72]",
      badgeBg: "bg-[#26150c] border-[#ff9b72]/40",
      descriptionGerman: "Luft und Erde hemmen einander: Starre Erde erstickt den freien Wind; der Wind wirbelt trockenen Staub auf. Hohe geistige Ideale scheitern an b\xFCrokratischer H\xE4rte oder materieller Tr\xE4gheit.",
      descriptionEnglish: "Air and Earth constrain one another: Dense Earth smothers the intellect; howling wind scatters dry dust. Abstract intellectual theories clash against hard material reality.",
      alchemicalAdviceGerman: "Pr\xFCfe deine Pl\xE4ne auf n\xFCchterne Machbarkeit. Verbei\xDFe dich nicht in Theorien, sondern gehe schrittweise vor.",
      alchemicalAdviceEnglish: "Ground abstract ideas in practical reality. Avoid rigid cynicism and take pragmatic incremental steps."
    };
  } else if (r2 === "Feuer" && i === "Erde" || r2 === "Erde" && i === "Feuer") {
    return {
      quality: "neutral",
      score: 0,
      nameGerman: "Neutral / Indifferent (Feuer + Erde)",
      nameEnglish: "Neutral (Fire + Earth)",
      symbol: "\u25B2\xB7\u25BD",
      colorClass: "text-[#d4d4d8]",
      badgeBg: "bg-[#18181b] border-[#27272a]",
      descriptionGerman: "Feuer und Erde verhalten sich zueinander indifferent. Das Feuer erw\xE4rmt den Boden oder brennt ihn aus; die Erde bietet dem Feuer einen Herd, n\xE4hrt es aber nicht aktiv.",
      descriptionEnglish: "Fire and Earth coexist indifferently. Fire warms or bakes the ground; Earth hosts the flame without actively fueling it.",
      alchemicalAdviceGerman: "Praktisches Handeln funktioniert, ben\xF6tigt jedoch bewussten Krafteinsatz ohne Selbstl\xE4ufer-Dynamik.",
      alchemicalAdviceEnglish: "Pragmatic execution works steadily, requiring steady deliberate discipline rather than spontaneous ease."
    };
  } else {
    return {
      quality: "neutral",
      score: 0,
      nameGerman: "Neutral / Indifferent (Wasser + Luft)",
      nameEnglish: "Neutral (Water + Air)",
      symbol: "\u25BC\xB7\u25B3",
      colorClass: "text-[#79c0ff]",
      badgeBg: "bg-[#0e1a24] border-[#79c0ff]/30",
      descriptionGerman: "Wasser und Luft begegnen einander wie Nebel und Wolken. Gef\xFChle und Gedanken durchdringen sich fl\xFCchtig, ohne sich gegenseitig zu zerst\xF6ren oder explosionsartig zu entz\xFCnden.",
      descriptionEnglish: "Water and Air interact like mist and clouds. Emotions and ideas permeate each other fluidly without destructive warfare or explosive ignition.",
      alchemicalAdviceGerman: "Nutze den Dialog zwischen Verstand und Herz, um unklare Ahnungen in Worte zu fassen.",
      alchemicalAdviceEnglish: "Bridge heart and intellect through articulate reflection and poetic honesty."
    };
  }
}
function Aw(r2, i) {
  const a = {
    Feuer: 0,
    Wasser: 0,
    Luft: 0,
    Erde: 0,
    Geist: 0
  };
  r2.forEach((le) => {
    const be = le.card.element;
    if (a[be] !== void 0) {
      a[be]++;
    } else {
      a.Erde++;
    }
  });
  const o = Math.max(1, r2.length);
  const l = {
    Feuer: Math.round(a.Feuer / o * 100),
    Wasser: Math.round(a.Wasser / o * 100),
    Luft: Math.round(a.Luft / o * 100),
    Erde: Math.round(a.Erde / o * 100),
    Geist: Math.round(a.Geist / o * 100)
  };
  const c = Object.keys(a).filter((le) => le !== "Geist").sort((le, be) => a[be] - a[le]);
  const f = c[0];
  const h = a[c[1]] > 0 ? c[1] : void 0;
  const g = Object.keys(a).filter((le) => le !== "Geist" && a[le] === 0);
  const y = [];
  const v = (le, be, ve, ne) => {
    const H = r2.find((F) => F.positionIndex === le);
    const oe = r2.find((F) => F.positionIndex === be);
    if (H && oe) {
      const F = aB(H.card.element, oe.card.element);
      y.push({
        cardA: H,
        cardB: oe,
        relationshipLabelGerman: ve,
        relationshipLabelEnglish: ne,
        relation: F
      });
    }
  };
  if (i === "thelemisches_kreuz") {
    v(0, 1, "Zentrum & Kreuzung (Der Dreh- & Angelpunkt)", "Center & Cross (The Core Dynamic)");
    v(2, 4, "Wurzel & Krone (Achse des Wahren Willens)", "Root & Crown (Axis of True Will)");
    v(3, 5, "Vergangenheit & Zukunft (Zeit-Achse)", "Past & Future (Chronological Axis)");
    v(6, 7, "Selbsteinsch\xE4tzung & Umfeld (Spiegel der Realit\xE4t)", "Self & Environment (Mirror of Reality)");
    v(8, 9, "Verborgene Psyche & Quintessenz (Endergebnis)", "Hidden Psyche & Quintessence (Final Synthesis)");
  } else if (i === "astrologische_haeuser") {
    v(0, 6, "1. Haus vs. 7. Haus (Achse der Begegnung: Widder \u2013 Waage)", "1st vs 7th House (Axis of Encounter: Aries \u2013 Libra)");
    v(3, 9, "4. Haus vs. 10. Haus (Achse der Bestimmung: IC \u2013 MC)", "4th vs 10th House (Axis of Destiny: IC \u2013 MC)");
    v(0, 1, "1. Haus & 2. Haus (Vom Impuls zur Manifestation)", "1st & 2nd House (From Impulse to Matter)");
    v(4, 10, "5. Haus & 11. Haus (Achse der Sch\xF6pferkraft & Visionen)", "5th & 11th House (Axis of Creativity & Visions)");
    v(7, 11, "8. Haus & 12. Haus (Mysterien & Karma)", "8th & 12th House (Occult Mysteries & Transcendence)");
  } else if (i === "drei_karten") {
    v(0, 1, "Vergangenheit \u2192 Gegenwart", "Past \u2192 Present");
    v(1, 2, "Gegenwart \u2192 Zukunft", "Present \u2192 Future");
    v(0, 2, "Vergangenheit \u21C4 Zukunft", "Past \u21C4 Future");
  } else if (i === "vier_karten") {
    v(0, 3, "Kernthema \u21C4 Ziel", "Core Theme \u21C4 Goal");
    v(1, 2, "Warnung \u21C4 Ratschlag", "Warning \u21C4 Counsel");
    v(0, 1, "Thema & Fallstrick", "Theme & Trap");
  } else if (i === "sieben_karten") {
    v(0, 1, "Vergangenheit \u21C4 Gegenwart", "Past \u21C4 Present");
    v(2, 3, "Verborgenes \u21C4 Wendepunkt", "Hidden \u21C4 Turning Point");
    v(4, 6, "Umfeld \u21C4 Endergebnis", "Environment \u21C4 Outcome");
    v(5, 6, "Hoffnung/Angst \u21C4 Ergebnis", "Hopes/Fears \u21C4 Outcome");
  } else if (i === "liebes_beziehung") {
    v(1, 2, "Deine Ebene \u21C4 Partner-Ebene", "Your Soul \u21C4 Partner Soul");
    v(0, 3, "Beziehungsdynamik \u21C4 St\xE4rke", "Core Bond \u21C4 Inner Strength");
    v(0, 4, "Dynamik \u21C4 Liebesratschlag", "Dynamic \u21C4 Love Advice");
  } else if (r2.length >= 2) {
    v(0, 1, "Karten-Beziehung", "Card Interaction");
  }
  let S = 0;
  let A = 0;
  if (y.length > 0) {
    y.forEach((le) => {
      S += le.relation.score;
      A += 2;
    });
  } else {
    S = 2;
    A = 2;
  }
  const x = Math.min(100, Math.max(0, Math.round((S + A) / (A * 2) * 100)));
  let E = "harmonious";
  let _ = "Harmonisch & Tragf\xE4hig";
  let C = "Harmonious & Stable";
  if (x >= 75) {
    E = "harmonious";
    _ = "Sehr Harmonisch & Tragf\xE4hig (+)";
    C = "Highly Harmonious & Constructive (+)";
  } else if (x >= 50) {
    E = "dynamic";
    _ = "Ausbalanciert & Dynamisch (~)";
    C = "Balanced & Energetically Dynamic (~)";
  } else if (x >= 30) {
    E = "tense";
    _ = "Spannungsgeladen / Gegens\xE4tzlich (\u26A1)";
    C = "Tense Polarities / Frictional (\u26A1)";
  } else {
    E = "chaotic";
    _ = "Elementarer Widerstreit / Blockiert (\u2715)";
    C = "Elemental Clash / Conflicted (\u2715)";
  }
  let R = "";
  let M = "";
  let W = "";
  let U = "";
  if (l.Feuer > 40) {
    R = `Das Element Feuer dominiert diese Legung mit ${l.Feuer}% der Energien. Aleister Crowley ordnet Feuer dem hebr\xE4ischen Yod, dem Willen und der kreativen Urkraft (Chokmah) zu. Deine Lage ist von hoher Dringlichkeit, brennender Leidenschaft und dynamischem Wandel gepr\xE4gt.`;
    M = `The element Fire dominates this reading with ${l.Feuer}% of the cosmic forces. Crowley assigns Fire to the divine Yod, the active True Will, and kinetic power. Your situation is charged with urgency, burning ambition, and swift change.`;
  } else if (l.Wasser > 40) {
    R = `Das Element Wasser herrscht vor (${l.Wasser}%). Es repr\xE4sentiert das He, die g\xF6ttliche Mutter (Binah), das Unbewusste und die Tiefe der Empfindungen. Es geht hier weniger um \xE4u\xDFere Aktion als um seelische Kl\xE4rung, Hingabe und das Erl\xF6sen alter Verstrickungen.`;
    M = `The element Water prevails (${l.Wasser}%). Correlating to primal He, the Great Sea of Binah, the subconscious, and deep emotional currents. Outer ambition recedes; internal alignment, surrender, and emotional reconciliation hold the key.`;
  } else if (l.Luft > 40) {
    R = `Das Element Luft steht im Mittelpunkt (${l.Luft}%). Crowley assoziiert Luft mit dem hebr\xE4ischen Vav, dem menschlichen Verstand, Sprache und scharfsinniger Analyse (Tiphareth). Es gilt, Objektivit\xE4t zu wahren, Zweifel zu durchschneiden und Entscheidungen rational zu begr\xFCnden.`;
    M = `The element Air forms the center (${l.Luft}%). Representing the Hebrew letter Vav, clear mental acuity, speech, and objective discernment. Cut through confusion with decisive intellectual honesty and reasoned logic.`;
  } else if (l.Erde > 40) {
    R = `Das Element Erde tr\xE4gt das Hauptgewicht (${l.Erde}%). Es entspricht dem abschlie\xDFenden He, der materiellen Welt (Malkuth) und handfesten Tatsachen. Hier fordern die Karten Disziplin, Ausdauer, finanzielle Umsicht und messbare Taten.`;
    M = `The element Earth carries prime weight (${l.Erde}%). Assigned to the final He, the physical kingdom of Malkuth. Demanding grounded patience, discipline, economic sobriety, and tangible proof.`;
  } else {
    R = `Deine Legung weist eine facettenreiche Verteilung der Elemente auf (${l.Feuer}% Feuer, ${l.Wasser}% Wasser, ${l.Luft}% Luft, ${l.Erde}% Erde). Die verschiedenen Lebensbereiche stimulieren einander gegenseitig.`;
    M = `Your spread reveals a multifaceted elemental equilibrium (${l.Feuer}% Fire, ${l.Wasser}% Water, ${l.Luft}% Air, ${l.Erde}% Earth). Different spheres of consciousness interact continuously.`;
  }
  if (g.length > 0) {
    const le = g.join(", ");
    W = `Hinweis: Es fehlt das Element ${le}. Achte bewusst darauf, diese fehlende Qualit\xE4t im Alltag aktiv zu integrieren (z.B. ${g.includes("Erde") ? "Erdung & Struktur" : g.includes("Wasser") ? "Mitgef\xFChl & Herzens\xF6ffnung" : g.includes("Feuer") ? "Mut & Entschlossenheit" : "Klarheit & Dialog"}).`;
    U = `Notice: The element ${le} is absent. Consciously invoke its medicine into your daily rhythm (e.g. ${g.includes("Erde") ? "grounding & structure" : g.includes("Wasser") ? "compassion & emotional flow" : g.includes("Feuer") ? "courage & decisive passion" : "clarity & transparent communication"}).`;
  } else {
    W = "Alle vier irdischen Elemente sind vertreten \u2013 eine alchemistische Vollst\xE4ndigkeit, die ein ganzheitliches Gelingen beg\xFCnstigt.";
    U = "All four earthly elements are actively present\u2014an alchemical completeness that supports holistic integration.";
  }
  return {
    distribution: {
      counts: a,
      percentages: l,
      dominantElement: f,
      secondaryElement: h,
      lackingElements: g
    },
    harmonyScore: x,
    harmonyTier: E,
    harmonyLabelGerman: _,
    harmonyLabelEnglish: C,
    keyPairs: y,
    crowleySynthesisGerman: R,
    crowleySynthesisEnglish: M,
    elementalActionAdviceGerman: W,
    elementalActionAdviceEnglish: U
  };
}
const oB = "modulepreload";

export { AM, TM, fg, zM, RM, mg, LM, jx, tg, Hd, Dw, aB, Aw };
