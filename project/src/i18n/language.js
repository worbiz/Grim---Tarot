import { je, m } from '../runtime.js';

const Qp = [{
  code: "de",
  name: "German",
  nativeName: "Deutsch",
  flag: "\u{1F1E9}\u{1F1EA}"
}];
const r4 = {
  de: {
    appName: "GrimTarot",
    appSubtitle: "Thoth Orakel",
    offlineBadge: "Offline",
    dailyRitualButton: "Tageskarte",
    dailyRitualDone: "Ritual \u2713",
    dailyRitualTooltipPending: "Tageskarte noch unenth\xFCllt",
    dailyRitualTooltipDone: "Tagesritual heute vollendet",
    selectLanguage: "Sprache w\xE4hlen",
    navSpreads: "Legung",
    navLexicon: "78 Karten",
    navJournal: "Tagebuch",
    navGuide: "Thoth Guide",
    navInfo: "Info",
    infoTitle: "Info zu GrimTarot",
    infoPageBadge: "System & Manifest",
    spreadSelectionBadge: "Aleister Crowley Thoth Orakel",
    spreadSelectionTitle: "W\xE4hle dein Legesystem",
    spreadSelectionSubtitle: "7 klassische Legemuster nach der authentischen Crowley & Lady Frieda Harris Symbolik. 100% offline nutzbar.",
    questionLabel: "Deine Frage oder Absicht (Optional)",
    questionPlaceholder: "z.B. Welcher Pfad er\xF6ffnet sich mir jetzt?",
    cardsCountLabel: "Karten",
    beginReadingBtn: "Legung beginnen",
    drawingForPosition: "Ziehe Karte f\xFCr Position",
    shuffleBtn: "Deck neu mischen",
    shuffling: "Mische das Deck...",
    tapCardToDraw: "Ber\xFChre eine verdeckte Karte, um sie zu ziehen",
    drawnCardsProgress: "gezogen",
    cardRevealed: "Karte enth\xFCllt",
    backToSpreadsBtn: "Zur\xFCck zur Auswahl",
    allowReversedCards: "Karten auf dem Kopf (Kopfstand)",
    reversedCardsActive: "Aktiv: blockierte, verz\xF6gerte & innere Energie",
    onlyUprightMode: "Nur aufrechte Karten",
    orientationUpright: "Aufrecht",
    orientationReversed: "Umgekehrt (Kopfstand)",
    reversedBadge: "Umgekehrt",
    reversedEnergyHeading: "Umgekehrte Energie (Kopfstand)",
    unblockAdvice: "Weg zur Entblockung & L\xF6sung",
    rotateCardAction: "Karte drehen (180\xB0)",
    reversedCountSummary: "Umgekehrt",
    readingCompletedTitle: "Deine Legung ist vollendet",
    questionAsked: "Deine Frage",
    dominantElementTitle: "Dominantes Element",
    majorArcanaTitle: "Gro\xDFe Arkana",
    cardsRevealed: "Karten enth\xFCllt",
    synthesisTitle: "Gesamtsynthese & Kosmischer Rat",
    cardsInSpread: "Karten der Legung",
    tapCardDetailsHint: "Tippe auf eine Karte f\xFCr tiefe Positionssymbolik & Crowley-Bedeutung",
    selectedCardPosition: "Position",
    generalMeaning: "Allgemeine Bedeutung",
    loveMeaning: "Liebe & Beziehung",
    careerMeaning: "Beruf & Lebensweg",
    cosmicAdvice: "Ratschlag des Thoth",
    shadowSide: "Schattenseite & Herausforderung",
    astrologyLabel: "Astrologie",
    elementLabel: "Element",
    hebrewLetterLabel: "Hebr\xE4ischer Buchstabe",
    crowleyTitleLabel: "Crowley-Titel",
    notesLabel: "Pers\xF6nliche Notizen zu dieser Legung",
    notesPlaceholder: "Was bedeuten diese Karten f\xFCr dich in diesem Moment? Schreibe deine Intuition auf...",
    saveToJournalBtn: "Im Tagebuch speichern",
    savedToJournal: "\u2713 Im Tagebuch gespeichert",
    newReadingBtn: "Neue Legung",
    viewJournalBtn: "Zum Tagebuch",
    lexiconBadge: "Enzyklop\xE4die",
    lexiconTitle: "Aleister Crowley Thoth Kartendeck",
    lexiconSubtitle: "Alle 78 Karten mit tiefgr\xFCndigen Deutungen f\xFCr alle 7 Legesysteme, Crowley-Symbolik & Astrologie.",
    searchPlaceholder: "Suche nach Name, Crowley-Titel (z.B. Tugend), Widder...",
    filterAll: "Alle",
    filterMajor: "Gro\xDFe Arkana (Atu)",
    filterMinor: "Kleine Arkana",
    filterWands: "St\xE4be (Feuer)",
    filterCups: "Kelche (Wasser)",
    filterSwords: "Schwerter (Luft)",
    filterDisks: "Scheiben (Erde)",
    noCardsFound: "Keine Karten gefunden f\xFCr diese Suchkriterien.",
    cardsFoundCount: "Karten gefunden",
    journalBadge: "Offline-Speicher",
    journalTitle: "Dein Tarot Tagebuch",
    journalSubtitle: "Alle von dir gespeicherten Legungen und Notizen bleiben lokal auf deinem Ger\xE4t erhalten.",
    journalSearchPlaceholder: "Tagebuch durchsuchen (Frage, Karte, Datum, Notiz)...",
    noReadingsTitle: "Noch keine Legungen gespeichert",
    noReadingsDesc: "Vollende eine Kartenlegung und speichere sie, um deinen spirituellen Pfad \xFCber die Zeit hinweg zu dokumentieren.",
    startFirstReadingBtn: "Erste Legung durchf\xFChren",
    deleteReadingConfirm: "M\xF6chtest du diese Legung wirklich aus deinem Tagebuch l\xF6schen?",
    deleteBtn: "L\xF6schen",
    readingsSavedTotal: "Legungen im Archiv",
    dailyRitualTitle: "T\xE4gliches Thoth Ritual",
    activeStreak: "Aktive Serie",
    daysCount: "Tage",
    dailyCardDrawn: "Deine heutige Karte ist enth\xFCllt",
    dailyCardNotDrawn: "Ziehe heute deinen Impuls aus dem \xC4ther",
    performRitualBtn: "Tageskarte ziehen",
    viewTodayCardBtn: "Heutige Karte ansehen",
    reminderSettingsTitle: "Ritual-Erinnerung & Glocke",
    enableNotifications: "Browser-Benachrichtigungen aktivieren",
    notificationsActive: "Benachrichtigungen sind aktiv",
    soundLabel: "Mystischer 432Hz Gong",
    reminderTimeLabel: "Erinnerungszeit",
    saveSettings: "Einstellungen speichern",
    testChimeBtn: "Klang testen",
    closeModal: "Schlie\xDFen",
    positionInterpretationsTab: "In Legesystemen",
    symbolismTab: "Symbolik & Atu"
  },
  en: {
    appName: "GrimTarot",
    appSubtitle: "Thoth Oracle",
    offlineBadge: "Offline",
    dailyRitualButton: "Daily Card",
    dailyRitualDone: "Ritual \u2713",
    dailyRitualTooltipPending: "Daily card not yet revealed",
    dailyRitualTooltipDone: "Daily ritual completed for today",
    selectLanguage: "Select Language",
    navSpreads: "Spreads",
    navLexicon: "78 Cards",
    navJournal: "Journal",
    navGuide: "Thoth Guide",
    spreadSelectionBadge: "Aleister Crowley Thoth Oracle",
    spreadSelectionTitle: "Choose Your Spread",
    spreadSelectionSubtitle: "7 classical spread patterns based on authentic Crowley & Lady Frieda Harris symbolism. 100% offline.",
    questionLabel: "Your Question or Intention (Optional)",
    questionPlaceholder: "e.g. Which path is opening for me now?",
    cardsCountLabel: "Cards",
    beginReadingBtn: "Begin Spread",
    drawingForPosition: "Draw Card for Position",
    shuffleBtn: "Reshuffle Deck",
    shuffling: "Shuffling deck...",
    tapCardToDraw: "Touch a face-down card to draw it",
    drawnCardsProgress: "drawn",
    cardRevealed: "Card revealed",
    viewInterpretationBtn: "View Complete Interpretation",
    backToSpreadsBtn: "Back to Spreads",
    allowReversedCards: "Reversed Cards (Inverted)",
    reversedCardsActive: "Active: blocked, delayed & inner energy",
    onlyUprightMode: "Upright cards only",
    orientationUpright: "Upright",
    orientationReversed: "Reversed",
    reversedBadge: "Reversed",
    reversedEnergyHeading: "Reversed Energy (Inverted)",
    unblockAdvice: "Path to Unblock & Align",
    rotateCardAction: "Rotate card (180\xB0)",
    reversedCountSummary: "Reversed",
    readingCompletedTitle: "Your Reading Is Complete",
    questionAsked: "Your Question",
    dominantElementTitle: "Dominant Element",
    majorArcanaTitle: "Major Arcana",
    cardsRevealed: "Cards Revealed",
    synthesisTitle: "Overall Synthesis & Cosmic Counsel",
    cardsInSpread: "Cards in Spread",
    tapCardDetailsHint: "Tap any card for deep positional symbolism & Crowley insight",
    selectedCardPosition: "Position",
    generalMeaning: "General Meaning",
    loveMeaning: "Love & Relationships",
    careerMeaning: "Career & Path",
    cosmicAdvice: "Counsel of Thoth",
    shadowSide: "Shadow Aspect & Challenge",
    astrologyLabel: "Astrology",
    elementLabel: "Element",
    hebrewLetterLabel: "Hebrew Letter",
    crowleyTitleLabel: "Crowley Title",
    notesLabel: "Personal Notes on this Reading",
    notesPlaceholder: "What do these cards evoke for you in this moment? Record your intuition...",
    saveToJournalBtn: "Save to Journal",
    savedToJournal: "\u2713 Saved to Journal",
    newReadingBtn: "New Reading",
    viewJournalBtn: "Go to Journal",
    lexiconBadge: "Encyclopedia",
    lexiconTitle: "Aleister Crowley Thoth Tarot Deck",
    lexiconSubtitle: "All 78 cards with in-depth interpretations for all 7 spreads, Crowley symbolism & astrology.",
    searchPlaceholder: "Search by name, Crowley title (e.g. Virtue), Aries...",
    filterAll: "All",
    filterMajor: "Major Arcana (Atu)",
    filterMinor: "Minor Arcana",
    filterWands: "Wands (Fire)",
    filterCups: "Cups (Water)",
    filterSwords: "Swords (Air)",
    filterDisks: "Disks (Earth)",
    noCardsFound: "No cards match these search criteria.",
    cardsFoundCount: "Cards found",
    journalBadge: "Offline Storage",
    journalTitle: "Your Tarot Journal",
    journalSubtitle: "All your saved spreads and reflections remain securely stored on your local device.",
    journalSearchPlaceholder: "Search journal (question, card, date, notes)...",
    noReadingsTitle: "No Readings Saved Yet",
    noReadingsDesc: "Complete a reading and save it to document your spiritual journey over time.",
    startFirstReadingBtn: "Perform First Reading",
    deleteReadingConfirm: "Do you really want to delete this reading from your journal?",
    deleteBtn: "Delete",
    readingsSavedTotal: "Readings archived",
    dailyRitualTitle: "Daily Thoth Ritual",
    activeStreak: "Active Streak",
    daysCount: "Days",
    dailyCardDrawn: "Your card for today has been revealed",
    dailyCardNotDrawn: "Draw your daily impulse from the ether",
    performRitualBtn: "Draw Daily Card",
    viewTodayCardBtn: "View Today's Card",
    reminderSettingsTitle: "Ritual Reminder & Sound",
    enableNotifications: "Enable Browser Notifications",
    notificationsActive: "Notifications are active",
    soundLabel: "Mystical 432Hz Chime",
    reminderTimeLabel: "Reminder Time",
    saveSettings: "Save Settings",
    testChimeBtn: "Test Chime",
    closeModal: "Close",
    positionInterpretationsTab: "In Spread Positions",
    symbolismTab: "Symbolism & Atu"
  },
  es: {
    appName: "GrimTarot",
    appSubtitle: "Or\xE1culo de Thoth",
    offlineBadge: "Sin conexi\xF3n",
    dailyRitualButton: "Carta Diaria",
    dailyRitualDone: "Ritual \u2713",
    dailyRitualTooltipPending: "Carta diaria a\xFAn no revelada",
    dailyRitualTooltipDone: "Ritual diario completado hoy",
    selectLanguage: "Seleccionar idioma",
    navSpreads: "Tirada",
    navLexicon: "78 Cartas",
    navJournal: "Diario",
    navGuide: "Gu\xEDa Thoth",
    spreadSelectionBadge: "Or\xE1culo Thoth de Aleister Crowley",
    spreadSelectionTitle: "Elige tu Tirada",
    spreadSelectionSubtitle: "7 patrones cl\xE1sicos de tiradas basados en el simbolismo de Crowley y Lady Frieda Harris. 100% offline.",
    questionLabel: "Tu pregunta o intenci\xF3n (Opcional)",
    questionPlaceholder: "ej. \xBFQu\xE9 camino se abre ante m\xED ahora?",
    cardsCountLabel: "Cartas",
    beginReadingBtn: "Comenzar tirada",
    drawingForPosition: "Roba carta para la posici\xF3n",
    shuffleBtn: "Barajar de nuevo",
    shuffling: "Barajando el mazo...",
    tapCardToDraw: "Toca una carta boca abajo para robarla",
    drawnCardsProgress: "robadas",
    cardRevealed: "Carta revelada",
    viewInterpretationBtn: "Ver interpretaci\xF3n completa",
    backToSpreadsBtn: "Volver a tiradas",
    allowReversedCards: "Cartas invertidas (Al rev\xE9s)",
    reversedCardsActive: "Activo: energ\xEDa bloqueada, retrasada o interior",
    onlyUprightMode: "Solo cartas al derecho",
    orientationUpright: "Al derecho",
    orientationReversed: "Invertida (Al rev\xE9s)",
    reversedBadge: "Invertida",
    reversedEnergyHeading: "Energ\xEDa Invertida (Al rev\xE9s)",
    unblockAdvice: "Camino para desbloquear y alinear",
    rotateCardAction: "Girar carta (180\xB0)",
    reversedCountSummary: "Invertidas",
    readingCompletedTitle: "Tu tirada est\xE1 completa",
    questionAsked: "Tu pregunta",
    dominantElementTitle: "Elemento dominante",
    majorArcanaTitle: "Arcanos Mayores",
    cardsRevealed: "Cartas reveladas",
    synthesisTitle: "S\xEDntesis global y consejo c\xF3smico",
    cardsInSpread: "Cartas en la tirada",
    tapCardDetailsHint: "Toca cualquier carta para ver el simbolismo y la visi\xF3n de Crowley",
    selectedCardPosition: "Posici\xF3n",
    generalMeaning: "Significado general",
    loveMeaning: "Amor y relaciones",
    careerMeaning: "Profesi\xF3n y camino",
    cosmicAdvice: "Consejo de Thoth",
    shadowSide: "Aspecto sombr\xEDo y desaf\xEDo",
    astrologyLabel: "Astrolog\xEDa",
    elementLabel: "Elemento",
    hebrewLetterLabel: "Letra hebrea",
    crowleyTitleLabel: "T\xEDtulo de Crowley",
    notesLabel: "Notas personales sobre esta tirada",
    notesPlaceholder: "\xBFQu\xE9 despiertan estas cartas en ti ahora? Anota tu intuici\xF3n...",
    saveToJournalBtn: "Guardar en el diario",
    savedToJournal: "\u2713 Guardado en el diario",
    newReadingBtn: "Nueva tirada",
    viewJournalBtn: "Ir al diario",
    lexiconBadge: "Enciclopedia",
    lexiconTitle: "Baraja Thoth de Aleister Crowley",
    lexiconSubtitle: "Las 78 cartas con interpretaciones para las 7 tiradas, simbolismo de Crowley y astrolog\xEDa.",
    searchPlaceholder: "Buscar por nombre, t\xEDtulo de Crowley (ej. Virtud), Aries...",
    filterAll: "Todas",
    filterMajor: "Arcanos Mayores (Atu)",
    filterMinor: "Arcanos Menores",
    filterWands: "Bastos (Fuego)",
    filterCups: "Copas (Agua)",
    filterSwords: "Espadas (Aire)",
    filterDisks: "Discos (Tierra)",
    noCardsFound: "No se encontraron cartas con esos criterios.",
    cardsFoundCount: "Cartas encontradas",
    journalBadge: "Memoria local",
    journalTitle: "Tu Diario de Tarot",
    journalSubtitle: "Todas tus tiradas y reflexiones se conservan localmente en tu dispositivo.",
    journalSearchPlaceholder: "Buscar en diario (pregunta, carta, fecha, nota)...",
    noReadingsTitle: "Sin tiradas guardadas todav\xEDa",
    noReadingsDesc: "Realiza una tirada y gu\xE1rdala para registrar tu camino espiritual a trav\xE9s del tiempo.",
    startFirstReadingBtn: "Hacer primera tirada",
    deleteReadingConfirm: "\xBFSeguro que deseas eliminar esta tirada de tu diario?",
    deleteBtn: "Eliminar",
    readingsSavedTotal: "Tiradas archivadas",
    dailyRitualTitle: "Ritual Diario de Thoth",
    activeStreak: "Racha activa",
    daysCount: "D\xEDas",
    dailyCardDrawn: "Tu carta de hoy ha sido revelada",
    dailyCardNotDrawn: "Roba hoy tu impulso del \xE9ter",
    performRitualBtn: "Robar carta diaria",
    viewTodayCardBtn: "Ver carta de hoy",
    reminderSettingsTitle: "Recordatorio y campana",
    enableNotifications: "Activar notificaciones del navegador",
    notificationsActive: "Notificaciones activadas",
    soundLabel: "Campana m\xEDstica 432Hz",
    reminderTimeLabel: "Hora del recordatorio",
    saveSettings: "Guardar ajustes",
    testChimeBtn: "Probar campana",
    closeModal: "Cerrar",
    positionInterpretationsTab: "Por posici\xF3n de tirada",
    symbolismTab: "Simbolismo y Atu"
  },
  fr: {
    appName: "GrimTarot",
    appSubtitle: "Oracle de Thoth",
    offlineBadge: "Hors-ligne",
    dailyRitualButton: "Carte du Jour",
    dailyRitualDone: "Rituel \u2713",
    dailyRitualTooltipPending: "Carte du jour pas encore d\xE9voil\xE9e",
    dailyRitualTooltipDone: "Rituel du jour accompli",
    selectLanguage: "Choisir la langue",
    navSpreads: "Tirage",
    navLexicon: "78 Cartes",
    navJournal: "Journal",
    navGuide: "Guide Thoth",
    spreadSelectionBadge: "Oracle Thoth d'Aleister Crowley",
    spreadSelectionTitle: "Choisissez Votre Tirage",
    spreadSelectionSubtitle: "7 tirages classiques fond\xE9s sur la symbolique de Crowley & Lady Frieda Harris. 100% hors-ligne.",
    questionLabel: "Votre question ou intention (Optionnel)",
    questionPlaceholder: "ex. Quel sentier s'ouvre \xE0 moi maintenant ?",
    cardsCountLabel: "Cartes",
    beginReadingBtn: "Commencer le tirage",
    drawingForPosition: "Tirez une carte pour la position",
    shuffleBtn: "Rebattre le jeu",
    shuffling: "M\xE9lange des cartes...",
    tapCardToDraw: "Touchez une carte face cach\xE9e pour la tirer",
    drawnCardsProgress: "tir\xE9es",
    cardRevealed: "Carte r\xE9v\xE9l\xE9e",
    viewInterpretationBtn: "Voir l'interpr\xE9tation compl\xE8te",
    backToSpreadsBtn: "Retour aux tirages",
    allowReversedCards: "Cartes renvers\xE9es (\xC0 l\u2019envers)",
    reversedCardsActive: "Actif : \xE9nergie bloqu\xE9e, retard\xE9e ou int\xE9rieure",
    onlyUprightMode: "Cartes droites uniquement",
    orientationUpright: "\xC0 l\u2019endroit",
    orientationReversed: "Renvers\xE9e (\xC0 l\u2019envers)",
    reversedBadge: "Renvers\xE9e",
    reversedEnergyHeading: "\xC9nergie Renvers\xE9e (\xC0 l\u2019envers)",
    unblockAdvice: "Chemin de d\xE9blocage et d\u2019alignement",
    rotateCardAction: "Tourner la carte (180\xB0)",
    reversedCountSummary: "Renvers\xE9es",
    readingCompletedTitle: "Votre tirage est achev\xE9",
    questionAsked: "Votre question",
    dominantElementTitle: "\xC9l\xE9ment dominant",
    majorArcanaTitle: "Arcanes Majeurs",
    cardsRevealed: "Cartes d\xE9voil\xE9es",
    synthesisTitle: "Synth\xE8se globale & conseil cosmique",
    cardsInSpread: "Cartes du tirage",
    tapCardDetailsHint: "Touchez une carte pour le symbolisme profond de Crowley",
    selectedCardPosition: "Position",
    generalMeaning: "Signification g\xE9n\xE9rale",
    loveMeaning: "Amour & relations",
    careerMeaning: "Carri\xE8re & chemin de vie",
    cosmicAdvice: "Conseil de Thoth",
    shadowSide: "Ombre & d\xE9fi",
    astrologyLabel: "Astrologie",
    elementLabel: "\xC9l\xE9ment",
    hebrewLetterLabel: "Lettre h\xE9bra\xEFque",
    crowleyTitleLabel: "Titre de Crowley",
    notesLabel: "Notes personnelles sur ce tirage",
    notesPlaceholder: "Que vous inspirent ces arcanes en cet instant ? Notez votre intuition...",
    saveToJournalBtn: "Enregistrer dans le journal",
    savedToJournal: "\u2713 Enregistr\xE9 dans le journal",
    newReadingBtn: "Nouveau tirage",
    viewJournalBtn: "Voir le journal",
    lexiconBadge: "Encyclop\xE9die",
    lexiconTitle: "Tarot Thoth d'Aleister Crowley",
    lexiconSubtitle: "Les 78 arcanes avec interpr\xE9tations d\xE9taill\xE9es pour les 7 tirages, symbolisme et astrologie.",
    searchPlaceholder: "Rechercher par nom, titre de Crowley (ex. Vertu), B\xE9lier...",
    filterAll: "Toutes",
    filterMajor: "Arcanes Majeurs (Atu)",
    filterMinor: "Arcanes Mineurs",
    filterWands: "B\xE2tons (Feu)",
    filterCups: "Coupes (Eau)",
    filterSwords: "\xC9p\xE9es (Air)",
    filterDisks: "Disques (Terre)",
    noCardsFound: "Aucune carte trouv\xE9e pour ces crit\xE8res.",
    cardsFoundCount: "Cartes trouv\xE9es",
    journalBadge: "M\xE9moire locale",
    journalTitle: "Votre Journal de Tarot",
    journalSubtitle: "Tous vos tirages et r\xE9flexions restent stock\xE9s localement sur votre appareil.",
    journalSearchPlaceholder: "Chercher dans le journal (question, carte, date, note)...",
    noReadingsTitle: "Aucun tirage enregistr\xE9",
    noReadingsDesc: "Effectuez un tirage et enregistrez-le pour documenter votre cheminement initiatique.",
    startFirstReadingBtn: "Faire un premier tirage",
    deleteReadingConfirm: "Voulez-vous vraiment supprimer ce tirage de votre journal ?",
    deleteBtn: "Supprimer",
    readingsSavedTotal: "Tirages archiv\xE9s",
    dailyRitualTitle: "Rituel Quotidien de Thoth",
    activeStreak: "S\xE9rie active",
    daysCount: "Jours",
    dailyCardDrawn: "Votre carte du jour est r\xE9v\xE9l\xE9e",
    dailyCardNotDrawn: "Puisez aujourd'hui votre impulsion dans l'\xE9ther",
    performRitualBtn: "Tirer la carte du jour",
    viewTodayCardBtn: "Voir la carte du jour",
    reminderSettingsTitle: "Rappel & cloche rituelle",
    enableNotifications: "Activer les notifications du navigateur",
    notificationsActive: "Notifications actives",
    soundLabel: "Carillon mystique 432Hz",
    reminderTimeLabel: "Heure du rappel",
    saveSettings: "Enregistrer r\xE9glages",
    testChimeBtn: "Tester le carillon",
    closeModal: "Fermer",
    positionInterpretationsTab: "Par position de tirage",
    symbolismTab: "Symbolisme & Atu"
  },
  ru: {
    appName: "GrimTarot",
    appSubtitle: "\u041E\u0440\u0430\u043A\u0443\u043B \u0422\u043E\u0442\u0430",
    offlineBadge: "\u041E\u0444\u043B\u0430\u0439\u043D",
    dailyRitualButton: "\u041A\u0430\u0440\u0442\u0430 \u0434\u043D\u044F",
    dailyRitualDone: "\u0420\u0438\u0442\u0443\u0430\u043B \u2713",
    dailyRitualTooltipPending: "\u041A\u0430\u0440\u0442\u0430 \u0434\u043D\u044F \u0435\u0449\u0435 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u0430",
    dailyRitualTooltipDone: "\u0414\u043D\u0435\u0432\u043D\u043E\u0439 \u0440\u0438\u0442\u0443\u0430\u043B \u0441\u0435\u0433\u043E\u0434\u043D\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D",
    selectLanguage: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044F\u0437\u044B\u043A",
    navSpreads: "\u0420\u0430\u0441\u043A\u043B\u0430\u0434",
    navLexicon: "78 \u041A\u0430\u0440\u0442",
    navJournal: "\u0414\u043D\u0435\u0432\u043D\u0438\u043A",
    navGuide: "\u0413\u0430\u0439\u0434 \u0422\u043E\u0442\u0430",
    spreadSelectionBadge: "\u041E\u0440\u0430\u043A\u0443\u043B \u0422\u043E\u0442\u0430 \u0410\u043B\u0438\u0441\u0442\u0435\u0440\u0430 \u041A\u0440\u043E\u0443\u043B\u0438",
    spreadSelectionTitle: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u0430\u0441\u043A\u043B\u0430\u0434",
    spreadSelectionSubtitle: "7 \u043A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u043E\u0432 \u043F\u043E \u0430\u0443\u0442\u0435\u043D\u0442\u0438\u0447\u043D\u043E\u0439 \u0441\u0438\u043C\u0432\u043E\u043B\u0438\u043A\u0435 \u041A\u0440\u043E\u0443\u043B\u0438 \u0438 \u043B\u0435\u0434\u0438 \u0424\u0440\u0438\u0434\u044B \u0425\u0430\u0440\u0440\u0438\u0441. 100% \u043E\u0444\u043B\u0430\u0439\u043D.",
    questionLabel: "\u0412\u0430\u0448 \u0432\u043E\u043F\u0440\u043E\u0441 \u0438\u043B\u0438 \u043D\u0430\u043C\u0435\u0440\u0435\u043D\u0438\u0435 (\u041D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E)",
    questionPlaceholder: "\u043D\u0430\u043F\u0440., \u041A\u0430\u043A\u043E\u0439 \u043F\u0443\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u0434\u043E \u043C\u043D\u043E\u0439 \u0441\u0435\u0439\u0447\u0430\u0441?",
    cardsCountLabel: "\u041A\u0430\u0440\u0442",
    beginReadingBtn: "\u041D\u0430\u0447\u0430\u0442\u044C \u0440\u0430\u0441\u043A\u043B\u0430\u0434",
    drawingForPosition: "\u0422\u044F\u043D\u0438\u0442\u0435 \u043A\u0430\u0440\u0442\u0443 \u0434\u043B\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u0438",
    shuffleBtn: "\u041F\u0435\u0440\u0435\u0442\u0430\u0441\u043E\u0432\u0430\u0442\u044C \u043A\u043E\u043B\u043E\u0434\u0443",
    shuffling: "\u0422\u0430\u0441\u043E\u0432\u043A\u0430 \u043A\u043E\u043B\u043E\u0434\u044B...",
    tapCardToDraw: "\u041A\u043E\u0441\u043D\u0438\u0442\u0435\u0441\u044C \u0437\u0430\u043A\u0440\u044B\u0442\u043E\u0439 \u043A\u0430\u0440\u0442\u044B, \u0447\u0442\u043E\u0431\u044B \u0432\u044B\u0442\u044F\u043D\u0443\u0442\u044C \u0435\u0451",
    drawnCardsProgress: "\u0432\u044B\u0442\u044F\u043D\u0443\u0442\u043E",
    cardRevealed: "\u041A\u0430\u0440\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430",
    viewInterpretationBtn: "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043E\u043B\u043D\u043E\u0435 \u0442\u043E\u043B\u043A\u043E\u0432\u0430\u043D\u0438\u0435",
    backToSpreadsBtn: "\u041D\u0430\u0437\u0430\u0434 \u043A \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u0430\u043C",
    allowReversedCards: "\u041F\u0435\u0440\u0435\u0432\u0451\u0440\u043D\u0443\u0442\u044B\u0435 \u043A\u0430\u0440\u0442\u044B",
    reversedCardsActive: "\u0410\u043A\u0442\u0438\u0432\u043D\u043E: \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u0438\u043B\u0438 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u044F\u044F \u044D\u043D\u0435\u0440\u0433\u0438\u044F",
    onlyUprightMode: "\u0422\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u044F\u043C\u044B\u0435 \u043A\u0430\u0440\u0442\u044B",
    orientationUpright: "\u041F\u0440\u044F\u043C\u0430\u044F",
    orientationReversed: "\u041F\u0435\u0440\u0435\u0432\u0451\u0440\u043D\u0443\u0442\u0430\u044F",
    reversedBadge: "\u041F\u0435\u0440\u0435\u0432\u0451\u0440\u043D\u0443\u0442\u0430",
    reversedEnergyHeading: "\u041F\u0435\u0440\u0435\u0432\u0451\u0440\u043D\u0443\u0442\u0430\u044F \u044D\u043D\u0435\u0440\u0433\u0438\u044F",
    unblockAdvice: "\u041F\u0443\u0442\u044C \u043A \u043F\u0440\u0435\u043E\u0434\u043E\u043B\u0435\u043D\u0438\u044E \u0431\u043B\u043E\u043A\u0430",
    rotateCardAction: "\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043A\u0430\u0440\u0442\u0443 (180\xB0)",
    reversedCountSummary: "\u041F\u0435\u0440\u0435\u0432\u0451\u0440\u043D\u0443\u0442\u043E",
    readingCompletedTitle: "\u0412\u0430\u0448 \u0440\u0430\u0441\u043A\u043B\u0430\u0434 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D",
    questionAsked: "\u0412\u0430\u0448 \u0432\u043E\u043F\u0440\u043E\u0441",
    dominantElementTitle: "\u0414\u043E\u043C\u0438\u043D\u0438\u0440\u0443\u044E\u0449\u0430\u044F \u0441\u0442\u0438\u0445\u0438\u044F",
    majorArcanaTitle: "\u0421\u0442\u0430\u0440\u0448\u0438\u0435 \u0410\u0440\u043A\u0430\u043D\u044B",
    cardsRevealed: "\u041E\u0442\u043A\u0440\u044B\u0442\u043E \u043A\u0430\u0440\u0442",
    synthesisTitle: "\u041E\u0431\u0449\u0438\u0439 \u0441\u0438\u043D\u0442\u0435\u0437 \u0438 \u043A\u043E\u0441\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0441\u043E\u0432\u0435\u0442",
    cardsInSpread: "\u041A\u0430\u0440\u0442\u044B \u0432 \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u0435",
    tapCardDetailsHint: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0430\u0440\u0442\u0443 \u0434\u043B\u044F \u0433\u043B\u0443\u0431\u043E\u043A\u043E\u0433\u043E \u0440\u0430\u0437\u0431\u043E\u0440\u0430 \u043F\u043E\u0437\u0438\u0446\u0438\u0438 \u0438 \u0441\u0438\u043C\u0432\u043E\u043B\u0438\u043A\u0438 \u041A\u0440\u043E\u0443\u043B\u0438",
    selectedCardPosition: "\u041F\u043E\u0437\u0438\u0446\u0438\u044F",
    generalMeaning: "\u041E\u0431\u0449\u0435\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
    loveMeaning: "\u041B\u044E\u0431\u043E\u0432\u044C \u0438 \u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F",
    careerMeaning: "\u041A\u0430\u0440\u044C\u0435\u0440\u0430 \u0438 \u043F\u0443\u0442\u044C",
    cosmicAdvice: "\u0421\u043E\u0432\u0435\u0442 \u0422\u043E\u0442\u0430",
    shadowSide: "\u0422\u0435\u043D\u044C \u0438 \u0432\u044B\u0437\u043E\u0432",
    astrologyLabel: "\u0410\u0441\u0442\u0440\u043E\u043B\u043E\u0433\u0438\u044F",
    elementLabel: "\u0421\u0442\u0438\u0445\u0438\u044F",
    hebrewLetterLabel: "\u0415\u0432\u0440\u0435\u0439\u0441\u043A\u0430\u044F \u0431\u0443\u043A\u0432\u0430",
    crowleyTitleLabel: "\u0422\u0438\u0442\u0443\u043B \u041A\u0440\u043E\u0443\u043B\u0438",
    notesLabel: "\u041B\u0438\u0447\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438 \u043A \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u0443",
    notesPlaceholder: "\u0427\u0442\u043E \u0437\u043D\u0430\u0447\u0430\u0442 \u044D\u0442\u0438 \u043A\u0430\u0440\u0442\u044B \u0434\u043B\u044F \u0432\u0430\u0441 \u0441\u0435\u0439\u0447\u0430\u0441? \u0417\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u0438\u043D\u0442\u0443\u0438\u0446\u0438\u044E...",
    saveToJournalBtn: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432 \u0434\u043D\u0435\u0432\u043D\u0438\u043A",
    savedToJournal: "\u2713 \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u0432 \u0434\u043D\u0435\u0432\u043D\u0438\u043A\u0435",
    newReadingBtn: "\u041D\u043E\u0432\u044B\u0439 \u0440\u0430\u0441\u043A\u043B\u0430\u0434",
    viewJournalBtn: "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u0432 \u0434\u043D\u0435\u0432\u043D\u0438\u043A",
    lexiconBadge: "\u042D\u043D\u0446\u0438\u043A\u043B\u043E\u043F\u0435\u0434\u0438\u044F",
    lexiconTitle: "\u041A\u043E\u043B\u043E\u0434\u0430 \u0422\u0430\u0440\u043E \u0422\u043E\u0442\u0430 \u0410\u043B\u0438\u0441\u0442\u0435\u0440\u0430 \u041A\u0440\u043E\u0443\u043B\u0438",
    lexiconSubtitle: "\u0412\u0441\u0435 78 \u043A\u0430\u0440\u0442 \u0441 \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u043C \u0442\u043E\u043B\u043A\u043E\u0432\u0430\u043D\u0438\u0435\u043C \u0434\u043B\u044F \u0432\u0441\u0435\u0445 7 \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u043E\u0432, \u0441\u0438\u043C\u0432\u043E\u043B\u0438\u043A\u043E\u0439 \u0438 \u0430\u0441\u0442\u0440\u043E\u043B\u043E\u0433\u0438\u0435\u0439.",
    searchPlaceholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0438\u043C\u0435\u043D\u0438, \u0442\u0438\u0442\u0443\u043B\u0443 (\u043D\u0430\u043F\u0440., \u0414\u043E\u0431\u0440\u043E\u0434\u0435\u0442\u0435\u043B\u044C), \u041E\u0432\u0435\u043D...",
    filterAll: "\u0412\u0441\u0435",
    filterMajor: "\u0421\u0442\u0430\u0440\u0448\u0438\u0435 \u0410\u0440\u043A\u0430\u043D\u044B (\u0410\u0442\u0443)",
    filterMinor: "\u041C\u043B\u0430\u0434\u0448\u0438\u0435 \u0410\u0440\u043A\u0430\u043D\u044B",
    filterWands: "\u0416\u0435\u0437\u043B\u044B (\u041E\u0433\u043E\u043D\u044C)",
    filterCups: "\u0427\u0430\u0448\u0438 (\u0412\u043E\u0434\u0430)",
    filterSwords: "\u041C\u0435\u0447\u0438 (\u0412\u043E\u0437\u0434\u0443\u0445)",
    filterDisks: "\u0414\u0438\u0441\u043A\u0438 (\u0417\u0435\u043C\u043B\u044F)",
    noCardsFound: "\u041A\u0430\u0440\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B.",
    cardsFoundCount: "\u041D\u0430\u0439\u0434\u0435\u043D\u043E \u043A\u0430\u0440\u0442",
    journalBadge: "\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435",
    journalTitle: "\u0412\u0430\u0448 \u0422\u0430\u0440\u043E-\u0414\u043D\u0435\u0432\u043D\u0438\u043A",
    journalSubtitle: "\u0412\u0441\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043D\u044B\u0435 \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0438 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u0432\u0430\u0448\u0435\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E.",
    journalSearchPlaceholder: "\u041F\u043E\u0438\u0441\u043A \u0432 \u0434\u043D\u0435\u0432\u043D\u0438\u043A\u0435 (\u0432\u043E\u043F\u0440\u043E\u0441, \u043A\u0430\u0440\u0442\u0430, \u0434\u0430\u0442\u0430, \u0437\u0430\u043C\u0435\u0442\u043A\u0430)...",
    noReadingsTitle: "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043D\u044B\u0445 \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u043E\u0432",
    noReadingsDesc: "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0440\u0430\u0441\u043A\u043B\u0430\u0434 \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435 \u0435\u0433\u043E, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u0441\u043B\u0435\u0436\u0438\u0432\u0430\u0442\u044C \u0441\u0432\u043E\u0439 \u0434\u0443\u0445\u043E\u0432\u043D\u044B\u0439 \u043F\u0443\u0442\u044C.",
    startFirstReadingBtn: "\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u043F\u0435\u0440\u0432\u044B\u0439 \u0440\u0430\u0441\u043A\u043B\u0430\u0434",
    deleteReadingConfirm: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u043E\u0442 \u0440\u0430\u0441\u043A\u043B\u0430\u0434 \u0438\u0437 \u0434\u043D\u0435\u0432\u043D\u0438\u043A\u0430?",
    deleteBtn: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
    readingsSavedTotal: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u043E\u0432",
    dailyRitualTitle: "\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u044B\u0439 \u0440\u0438\u0442\u0443\u0430\u043B \u0422\u043E\u0442\u0430",
    activeStreak: "\u0421\u0435\u0440\u0438\u044F \u0434\u043D\u0435\u0439",
    daysCount: "\u0414\u043D\u0435\u0439",
    dailyCardDrawn: "\u0412\u0430\u0448\u0430 \u043A\u0430\u0440\u0442\u0430 \u043D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430",
    dailyCardNotDrawn: "\u0412\u044B\u0442\u044F\u043D\u0438\u0442\u0435 \u0441\u0435\u0433\u043E\u0434\u043D\u044F \u0441\u0432\u043E\u0439 \u0438\u043C\u043F\u0443\u043B\u044C\u0441 \u0438\u0437 \u044D\u0444\u0438\u0440\u0430",
    performRitualBtn: "\u0412\u044B\u0442\u044F\u043D\u0443\u0442\u044C \u043A\u0430\u0440\u0442\u0443 \u0434\u043D\u044F",
    viewTodayCardBtn: "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0430\u0440\u0442\u0443 \u0434\u043D\u044F",
    reminderSettingsTitle: "\u041D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u043D\u0438\u0435 \u0438 \u0440\u0438\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B",
    enableNotifications: "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430",
    notificationsActive: "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0430\u043A\u0442\u0438\u0432\u043D\u044B",
    soundLabel: "\u041C\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0433\u043E\u043D\u0433 432\u0413\u0446",
    reminderTimeLabel: "\u0412\u0440\u0435\u043C\u044F \u043D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u043D\u0438\u044F",
    saveSettings: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
    testChimeBtn: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0437\u0432\u0443\u043A",
    closeModal: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
    positionInterpretationsTab: "\u0412 \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u0430\u0445",
    symbolismTab: "\u0421\u0438\u043C\u0432\u043E\u043B\u0438\u0437\u043C \u0438 \u0410\u0442\u0443"
  },
  tr: {
    appName: "GrimTarot",
    appSubtitle: "Thoth Kehaneti",
    offlineBadge: "\xC7evrimd\u0131\u015F\u0131",
    dailyRitualButton: "G\xFCn\xFCn Kart\u0131",
    dailyRitualDone: "Rit\xFCel \u2713",
    dailyRitualTooltipPending: "G\xFCn\xFCn kart\u0131 hen\xFCz a\xE7\u0131lmad\u0131",
    dailyRitualTooltipDone: "Bug\xFCnk\xFC g\xFCnl\xFCk rit\xFCel tamamland\u0131",
    selectLanguage: "Dil Se\xE7",
    navSpreads: "A\xE7\u0131l\u0131m",
    navLexicon: "78 Kart",
    navJournal: "G\xFCnl\xFCk",
    navGuide: "Thoth Rehberi",
    spreadSelectionBadge: "Aleister Crowley Thoth Kehaneti",
    spreadSelectionTitle: "A\xE7\u0131l\u0131m D\xFCzenini Se\xE7",
    spreadSelectionSubtitle: "Crowley ve Leydi Frieda Harris sembolizmine dayanan 7 klasik a\xE7\u0131l\u0131m. %100 \xE7evrimd\u0131\u015F\u0131.",
    questionLabel: "Sorunuz veya Niyetiniz (\u0130ste\u011Fe ba\u011Fl\u0131)",
    questionPlaceholder: "\xF6r. \u015Eimdi \xF6n\xFCmde hangi yol a\xE7\u0131l\u0131yor?",
    cardsCountLabel: "Kart",
    beginReadingBtn: "A\xE7\u0131l\u0131ma Ba\u015Fla",
    drawingForPosition: "Pozisyon i\xE7in kart \xE7ekin",
    shuffleBtn: "Desteyi Kar\u0131\u015Ft\u0131r",
    shuffling: "Deste kar\u0131\u015Ft\u0131r\u0131l\u0131yor...",
    tapCardToDraw: "\xC7ekmek i\xE7in kapal\u0131 bir karta dokunun",
    drawnCardsProgress: "\xE7ekildi",
    cardRevealed: "Kart a\xE7\u0131ld\u0131",
    viewInterpretationBtn: "Tam Yorumu G\xF6r\xFCnt\xFCle",
    backToSpreadsBtn: "A\xE7\u0131l\u0131mlara D\xF6n",
    allowReversedCards: "Ters Kartlar",
    reversedCardsActive: "Aktif: engellenmi\u015F, gecikmi\u015F veya i\xE7sel enerji",
    onlyUprightMode: "Yaln\u0131zca d\xFCz kartlar",
    orientationUpright: "D\xFCz",
    orientationReversed: "Ters",
    reversedBadge: "Ters",
    reversedEnergyHeading: "Ters Kart Enerjisi",
    unblockAdvice: "Engeli a\u015Fma ve denge yolu",
    rotateCardAction: "Kart\u0131 \xE7evir (180\xB0)",
    reversedCountSummary: "Ters Kartlar",
    readingCompletedTitle: "A\xE7\u0131l\u0131m\u0131n\u0131z Tamamland\u0131",
    questionAsked: "Sorunuz",
    dominantElementTitle: "Bask\u0131n Element",
    majorArcanaTitle: "B\xFCy\xFCk Arkana",
    cardsRevealed: "A\xE7\u0131lan Kartlar",
    synthesisTitle: "Genel Sentez ve Kozmik Tavsiye",
    cardsInSpread: "A\xE7\u0131l\u0131mdaki Kartlar",
    tapCardDetailsHint: "Derin pozisyon sembolizmi ve Crowley yorumu i\xE7in karta dokunun",
    selectedCardPosition: "Pozisyon",
    generalMeaning: "Genel Anlam",
    loveMeaning: "A\u015Fk ve \u0130li\u015Fkiler",
    careerMeaning: "Kariyer ve Ya\u015Fam Yolu",
    cosmicAdvice: "Thoth'un \xD6\u011F\xFCd\xFC",
    shadowSide: "G\xF6lge Y\xF6n ve Zorluk",
    astrologyLabel: "Astroloji",
    elementLabel: "Element",
    hebrewLetterLabel: "\u0130brani Harfi",
    crowleyTitleLabel: "Crowley Ba\u015Fl\u0131\u011F\u0131",
    notesLabel: "Bu A\xE7\u0131l\u0131ma Dair Ki\u015Fisel Notlar",
    notesPlaceholder: "Bu kartlar \u015Fu an size ne hissettiriyor? Sezgilerinizi not edin...",
    saveToJournalBtn: "G\xFCnl\xFC\u011Fe Kaydet",
    savedToJournal: "\u2713 G\xFCnl\xFC\u011Fe Kaydedildi",
    newReadingBtn: "Yeni A\xE7\u0131l\u0131m",
    viewJournalBtn: "G\xFCnl\xFC\u011Fe Git",
    lexiconBadge: "Ansiklopedi",
    lexiconTitle: "Aleister Crowley Thoth Tarot Destesi",
    lexiconSubtitle: "7 a\xE7\u0131l\u0131m i\xE7in derin yorumlar, Crowley sembolizmi ve astrolojiyle t\xFCm 78 kart.",
    searchPlaceholder: "\u0130sim, Crowley unvan\u0131 (\xF6r. Erdem), Ko\xE7 ile ara...",
    filterAll: "T\xFCm\xFC",
    filterMajor: "B\xFCy\xFCk Arkana (Atu)",
    filterMinor: "K\xFC\xE7\xFCk Arkana",
    filterWands: "Asalar (Ate\u015F)",
    filterCups: "Kupalar (Su)",
    filterSwords: "K\u0131l\u0131\xE7lar (Hava)",
    filterDisks: "Diskler (Toprak)",
    noCardsFound: "Bu kriterlere uyan kart bulunamad\u0131.",
    cardsFoundCount: "Kart bulundu",
    journalBadge: "\xC7evrimd\u0131\u015F\u0131 Bellek",
    journalTitle: "Tarot G\xFCnl\xFC\u011F\xFCn\xFCz",
    journalSubtitle: "Kaydedilen t\xFCm a\xE7\u0131l\u0131mlar\u0131n\u0131z ve notlar\u0131n\u0131z yerel olarak cihaz\u0131n\u0131zda saklan\u0131r.",
    journalSearchPlaceholder: "G\xFCnl\xFCkte ara (soru, kart, tarih, not)...",
    noReadingsTitle: "Hen\xFCz kay\u0131tl\u0131 a\xE7\u0131l\u0131m yok",
    noReadingsDesc: "Ruhsal yolculu\u011Funuzu takip etmek i\xE7in bir a\xE7\u0131l\u0131m yap\u0131n ve kaydedin.",
    startFirstReadingBtn: "\u0130lk A\xE7\u0131l\u0131m\u0131 Yap",
    deleteReadingConfirm: "Bu a\xE7\u0131l\u0131m\u0131 g\xFCnl\xFC\u011F\xFCn\xFCzden silmek istedi\u011Finize emin misiniz?",
    deleteBtn: "Sil",
    readingsSavedTotal: "Kay\u0131tl\u0131 a\xE7\u0131l\u0131m",
    dailyRitualTitle: "G\xFCnl\xFCk Thoth Rit\xFCeli",
    activeStreak: "Aktif Seri",
    daysCount: "G\xFCn",
    dailyCardDrawn: "G\xFCn\xFCn kart\u0131 a\xE7\u0131ld\u0131",
    dailyCardNotDrawn: "Bug\xFCnk\xFC kozmik ilham\u0131n\u0131z\u0131 \xE7ekin",
    performRitualBtn: "G\xFCn\xFCn Kart\u0131n\u0131 \xC7ek",
    viewTodayCardBtn: "G\xFCn\xFCn Kart\u0131n\u0131 \u0130ncele",
    reminderSettingsTitle: "Rit\xFCel Hat\u0131rlat\u0131c\u0131 ve \xC7an",
    enableNotifications: "Taray\u0131c\u0131 bildirimlerini etkinle\u015Ftir",
    notificationsActive: "Bildirimler etkin",
    soundLabel: "Mistik 432Hz \xC7an Sesi",
    reminderTimeLabel: "Hat\u0131rlatma Saati",
    saveSettings: "Ayarlar\u0131 Kaydet",
    testChimeBtn: "Sesi Dene",
    closeModal: "Kapat",
    positionInterpretationsTab: "A\xE7\u0131l\u0131m Pozisyonlar\u0131nda",
    symbolismTab: "Sembolizm ve Atu"
  },
  zh: {
    appName: "GrimTarot",
    appSubtitle: "\u6258\u7279\u795E\u8C15",
    offlineBadge: "\u79BB\u7EBF\u6A21\u5F0F",
    dailyRitualButton: "\u6BCF\u65E5\u4E00\u724C",
    dailyRitualDone: "\u4EEA\u5F0F \u2713",
    dailyRitualTooltipPending: "\u4ECA\u65E5\u724C\u9762\u5C1A\u672A\u63ED\u6653",
    dailyRitualTooltipDone: "\u4ECA\u65E5\u6BCF\u65E5\u4EEA\u5F0F\u5DF2\u5B8C\u6210",
    selectLanguage: "\u9009\u62E9\u8BED\u8A00",
    navSpreads: "\u724C\u9635",
    navLexicon: "78\u5F20\u724C",
    navJournal: "\u65E5\u5FD7",
    navGuide: "\u6258\u7279\u6307\u5357",
    spreadSelectionBadge: "\u963F\u83B1\u65AF\u7279\xB7\u514B\u52B3\u5229 \u6258\u7279\u5854\u7F57\u795E\u8C15",
    spreadSelectionTitle: "\u9009\u62E9\u60A8\u7684\u724C\u9635",
    spreadSelectionSubtitle: "\u57FA\u4E8E\u514B\u52B3\u5229\u4E0E\u8299\u91CC\u8FBE\xB7\u54C8\u91CC\u65AF\u592B\u4EBA\u7684\u7EAF\u6B63\u795E\u79D8\u8C61\u5F81\u5B66\uFF0C\u7CBE\u90097\u5927\u7ECF\u5178\u724C\u9635\u3002100%\u79BB\u7EBF\u53EF\u7528\u3002",
    questionLabel: "\u60A8\u7684\u95EE\u9898\u6216\u610F\u56FE (\u53EF\u9009)",
    questionPlaceholder: "\u4F8B\u5982\uFF1A\u5F53\u4E0B\u6211\u8BE5\u8D70\u5411\u4F55\u65B9\uFF1F",
    cardsCountLabel: "\u5F20\u724C",
    beginReadingBtn: "\u5F00\u59CB\u5360\u535C",
    drawingForPosition: "\u62BD\u53D6\u6B64\u4F4D\u7F6E\u7684\u724C",
    shuffleBtn: "\u91CD\u65B0\u6D17\u724C",
    shuffling: "\u6B63\u5728\u6D17\u724C...",
    tapCardToDraw: "\u70B9\u51FB\u6697\u724C\u8FDB\u884C\u62BD\u53D6",
    drawnCardsProgress: "\u5DF2\u62BD\u53D6",
    cardRevealed: "\u724C\u9762\u5DF2\u63ED\u6653",
    viewInterpretationBtn: "\u67E5\u770B\u5B8C\u6574\u6DF1\u5EA6\u89E3\u8BFB",
    backToSpreadsBtn: "\u8FD4\u56DE\u724C\u9635\u9009\u62E9",
    allowReversedCards: "\u5141\u8BB8\u9006\u4F4D\u724C (\u5012\u7F6E)",
    reversedCardsActive: "\u5DF2\u5F00\u542F\uFF1A\u963B\u6EDE\u3001\u5EF6\u8FDF\u4E0E\u5185\u5728\u53CD\u7701\u80FD\u91CF",
    onlyUprightMode: "\u4EC5\u6B63\u4F4D\u724C",
    orientationUpright: "\u6B63\u4F4D",
    orientationReversed: "\u9006\u4F4D (\u5012\u7F6E)",
    reversedBadge: "\u9006\u4F4D",
    reversedEnergyHeading: "\u9006\u4F4D\u80FD\u91CF (\u5012\u7F6E)",
    unblockAdvice: "\u758F\u901A\u4E0E\u8F6C\u5316\u6307\u5F15",
    rotateCardAction: "\u65CB\u8F6C\u5361\u724C (180\xB0)",
    reversedCountSummary: "\u9006\u4F4D\u5361\u724C",
    readingCompletedTitle: "\u5360\u535C\u4EEA\u5F0F\u5DF2\u5B8C\u6210",
    questionAsked: "\u60A8\u7684\u95EE\u9898",
    dominantElementTitle: "\u4E3B\u5BFC\u5143\u7D20",
    majorArcanaTitle: "\u5927\u963F\u5361\u7EB3",
    cardsRevealed: "\u63ED\u793A\u724C\u6570",
    synthesisTitle: "\u5168\u5C40\u7EFC\u5408\u89E3\u6790\u4E0E\u5B87\u5B99\u6307\u5F15",
    cardsInSpread: "\u724C\u9635\u4E2D\u7684\u724C",
    tapCardDetailsHint: "\u70B9\u51FB\u4EFB\u610F\u5361\u724C\u67E5\u770B\u6DF1\u5EA6\u4F4D\u7F6E\u8C61\u5F81\u4E0E\u514B\u52B3\u5229\u91CA\u4E49",
    selectedCardPosition: "\u4F4D\u7F6E",
    generalMeaning: "\u7EFC\u5408\u542B\u4E49",
    loveMeaning: "\u7231\u60C5\u4E0E\u4EBA\u9645",
    careerMeaning: "\u4E8B\u4E1A\u4E0E\u6307\u5F15",
    cosmicAdvice: "\u6258\u7279\u7684\u8C0F\u8A00",
    shadowSide: "\u9634\u5F71\u9762\u5411\u4E0E\u6311\u6218",
    astrologyLabel: "\u5360\u661F\u5BF9\u5E94",
    elementLabel: "\u5143\u7D20",
    hebrewLetterLabel: "\u5E0C\u4F2F\u6765\u5B57\u6BCD",
    crowleyTitleLabel: "\u514B\u52B3\u5229\u4E13\u5C5E\u5934\u8854",
    notesLabel: "\u5173\u4E8E\u672C\u6B21\u5360\u535C\u7684\u5FC3\u5F97\u7B14\u8BB0",
    notesPlaceholder: "\u8FD9\u4E9B\u5361\u724C\u5728\u6B64\u523B\u5524\u8D77\u4E86\u4F60\u600E\u6837\u7684\u76F4\u89C9\uFF1F\u5728\u6B64\u8BB0\u5F55...",
    saveToJournalBtn: "\u4FDD\u5B58\u81F3\u65E5\u5FD7",
    savedToJournal: "\u2713 \u5DF2\u4FDD\u5B58\u81F3\u65E5\u5FD7",
    newReadingBtn: "\u8FDB\u884C\u65B0\u5360\u535C",
    viewJournalBtn: "\u524D\u5F80\u65E5\u5FD7",
    lexiconBadge: "\u767E\u79D1\u5168\u4E66",
    lexiconTitle: "\u963F\u83B1\u65AF\u7279\xB7\u514B\u52B3\u5229 \u6258\u7279\u5854\u7F57\u724C\u5168\u96C6",
    lexiconSubtitle: "\u6536\u5F55\u5168\u90E878\u5F20\u724C\uFF0C\u5305\u542B\u4E03\u5927\u724C\u9635\u6DF1\u5EA6\u91CA\u4E49\u3001\u514B\u52B3\u5229\u539F\u7248\u8C61\u5F81\u5B66\u53CA\u5360\u661F\u5BF9\u5E94\u3002",
    searchPlaceholder: "\u641C\u7D22\u724C\u540D\u3001\u4E13\u5C5E\u5934\u8854\uFF08\u5982\uFF1A\u7F8E\u5FB7\uFF09\u3001\u767D\u7F8A\u5EA7...",
    filterAll: "\u5168\u90E8",
    filterMajor: "\u5927\u963F\u5361\u7EB3 (Atu)",
    filterMinor: "\u5C0F\u963F\u5361\u7EB3",
    filterWands: "\u6743\u6756 (\u706B)",
    filterCups: "\u5723\u676F (\u6C34)",
    filterSwords: "\u5B9D\u5251 (\u98CE)",
    filterDisks: "\u5706\u76D8 (\u571F)",
    noCardsFound: "\u672A\u627E\u5230\u7B26\u5408\u6761\u4EF6\u7684\u5361\u724C\u3002",
    cardsFoundCount: "\u5F20\u5361\u724C",
    journalBadge: "\u672C\u5730\u5B58\u50A8",
    journalTitle: "\u60A8\u7684\u5854\u7F57\u65E5\u8BB0",
    journalSubtitle: "\u6240\u6709\u4FDD\u5B58\u7684\u5360\u535C\u8BB0\u5F55\u4E0E\u7B14\u8BB0\u5747\u5B8C\u6574\u4FDD\u5B58\u5728\u60A8\u7684\u672C\u5730\u8BBE\u5907\u4E0A\u3002",
    journalSearchPlaceholder: "\u641C\u7D22\u65E5\u5FD7 (\u95EE\u9898\u3001\u5361\u724C\u3001\u65E5\u671F\u3001\u7B14\u8BB0)...",
    noReadingsTitle: "\u6682\u65E0\u4FDD\u5B58\u7684\u5360\u535C\u8BB0\u5F55",
    noReadingsDesc: "\u5B8C\u6210\u4E00\u6B21\u5360\u535C\u5E76\u4FDD\u5B58\uFF0C\u4EE5\u6C89\u6DC0\u8BB0\u5F55\u60A8\u7684\u7075\u6027\u89C9\u9192\u5386\u7A0B\u3002",
    startFirstReadingBtn: "\u5F00\u542F\u7B2C\u4E00\u6B21\u5360\u535C",
    deleteReadingConfirm: "\u60A8\u786E\u5B9A\u8981\u4ECE\u65E5\u8BB0\u4E2D\u5220\u9664\u8FD9\u6761\u8BB0\u5F55\u5417\uFF1F",
    deleteBtn: "\u5220\u9664",
    readingsSavedTotal: "\u5DF2\u5B58\u6863\u5360\u535C",
    dailyRitualTitle: "\u6BCF\u65E5\u6258\u7279\u51A5\u60F3\u4EEA\u5F0F",
    activeStreak: "\u8FDE\u7EED\u6253\u5361",
    daysCount: "\u5929",
    dailyCardDrawn: "\u4ECA\u65E5\u6307\u5F15\u4E4B\u724C\u5DF2\u663E\u73B0",
    dailyCardNotDrawn: "\u4ECE\u4EE5\u592A\u4E4B\u6D77\u62BD\u53D6\u4ECA\u65E5\u6307\u5F15",
    performRitualBtn: "\u62BD\u53D6\u4ECA\u65E5\u724C",
    viewTodayCardBtn: "\u67E5\u770B\u4ECA\u65E5\u724C",
    reminderSettingsTitle: "\u4EEA\u5F0F\u63D0\u9192\u4E0E\u949F\u58F0",
    enableNotifications: "\u5F00\u542F\u6D4F\u89C8\u5668\u63A8\u9001\u63D0\u9192",
    notificationsActive: "\u63D0\u9192\u5DF2\u6FC0\u6D3B",
    soundLabel: "432Hz\u795E\u79D8\u7597\u6108\u9882\u94B5",
    reminderTimeLabel: "\u6BCF\u65E5\u63D0\u9192\u65F6\u95F4",
    saveSettings: "\u4FDD\u5B58\u8BBE\u7F6E",
    testChimeBtn: "\u8BD5\u542C\u949F\u58F0",
    closeModal: "\u5173\u95ED",
    positionInterpretationsTab: "\u5728\u724C\u9635\u4F4D\u7F6E\u4E2D",
    symbolismTab: "\u8C61\u5F81\u5B66\u4E0EAtu"
  },
  ja: {
    appName: "GrimTarot",
    appSubtitle: "\u30C8\u30FC\u30C8\u30FB\u30AA\u30E9\u30AF\u30EB",
    offlineBadge: "\u30AA\u30D5\u30E9\u30A4\u30F3",
    dailyRitualButton: "\u30C7\u30A4\u30EA\u30FC\u30AB\u30FC\u30C9",
    dailyRitualDone: "\u5100\u5F0F\u5B8C\u4E86 \u2713",
    dailyRitualTooltipPending: "\u672C\u65E5\u306E\u30AB\u30FC\u30C9\u306F\u307E\u3060\u5F15\u304B\u308C\u3066\u3044\u307E\u305B\u3093",
    dailyRitualTooltipDone: "\u672C\u65E5\u306E\u30C7\u30A4\u30EA\u30FC\u5100\u5F0F\u306F\u5B8C\u4E86\u3057\u307E\u3057\u305F",
    selectLanguage: "\u8A00\u8A9E\u3092\u9078\u629E",
    navSpreads: "\u30B9\u30D7\u30EC\u30C3\u30C9",
    navLexicon: "78\u679A\u306E\u30AB\u30FC\u30C9",
    navJournal: "\u65E5\u8A8C",
    navGuide: "\u30C8\u30FC\u30C8\u624B\u5F15",
    spreadSelectionBadge: "\u30A2\u30EC\u30A4\u30B9\u30BF\u30FC\u30FB\u30AF\u30ED\u30FC\u30EA\u30FC \u30C8\u30FC\u30C8\u30FB\u30AA\u30E9\u30AF\u30EB",
    spreadSelectionTitle: "\u30B9\u30D7\u30EC\u30C3\u30C9\u3092\u9078\u629E",
    spreadSelectionSubtitle: "\u30AF\u30ED\u30FC\u30EA\u30FC\u3068\u30EC\u30C7\u30A3\u30FB\u30D5\u30EA\u30FC\u30C0\u30FB\u30CF\u30EA\u30B9\u306E\u8C61\u5FB4\u4F53\u7CFB\u306B\u57FA\u3065\u304F7\u3064\u306E\u4F1D\u7D71\u30B9\u30D7\u30EC\u30C3\u30C9\u3002100%\u30AA\u30D5\u30E9\u30A4\u30F3\u5BFE\u5FDC\u3002",
    questionLabel: "\u3042\u306A\u305F\u306E\u554F\u3044\u30FB\u610F\u56F3 (\u4EFB\u610F)",
    questionPlaceholder: "\u4F8B\uFF1A\u4ECA\u3001\u79C1\u306E\u524D\u306B\u958B\u304B\u308C\u3066\u3044\u308B\u9053\u306F\uFF1F",
    cardsCountLabel: "\u679A",
    beginReadingBtn: "\u30EA\u30FC\u30C7\u30A3\u30F3\u30B0\u3092\u958B\u59CB",
    drawingForPosition: "\u3053\u306E\u4F4D\u7F6E\u306E\u30AB\u30FC\u30C9\u3092\u5F15\u304F",
    shuffleBtn: "\u30C7\u30C3\u30AD\u3092\u30B7\u30E3\u30C3\u30D5\u30EB",
    shuffling: "\u30C7\u30C3\u30AD\u3092\u30B7\u30E3\u30C3\u30D5\u30EB\u4E2D...",
    tapCardToDraw: "\u88CF\u5411\u304D\u306E\u30AB\u30FC\u30C9\u3092\u30BF\u30C3\u30D7\u3057\u3066\u5F15\u304F",
    drawnCardsProgress: "\u679A\u5C55\u958B\u6E08",
    cardRevealed: "\u30AB\u30FC\u30C9\u304C\u9855\u73FE\u3057\u307E\u3057\u305F",
    viewInterpretationBtn: "\u5B8C\u5168\u306A\u89E3\u91C8\u3092\u898B\u308B",
    backToSpreadsBtn: "\u30B9\u30D7\u30EC\u30C3\u30C9\u9078\u629E\u306B\u623B\u308B",
    allowReversedCards: "\u9006\u4F4D\u7F6E\u30AB\u30FC\u30C9\u3092\u8A31\u53EF",
    reversedCardsActive: "\u6709\u52B9\uFF1A\u505C\u6EDE\u30FB\u9045\u5EF6\u30FB\u5185\u5411\u306E\u30A8\u30CD\u30EB\u30AE\u30FC",
    onlyUprightMode: "\u6B63\u4F4D\u7F6E\u306E\u307F",
    orientationUpright: "\u6B63\u4F4D\u7F6E",
    orientationReversed: "\u9006\u4F4D\u7F6E",
    reversedBadge: "\u9006\u4F4D\u7F6E",
    reversedEnergyHeading: "\u9006\u4F4D\u7F6E\u306E\u30A8\u30CD\u30EB\u30AE\u30FC",
    unblockAdvice: "\u89E3\u653E\u3068\u7D71\u5408\u3078\u306E\u9053",
    rotateCardAction: "\u30AB\u30FC\u30C9\u3092\u56DE\u8EE2 (180\xB0)",
    reversedCountSummary: "\u9006\u4F4D\u7F6E\u30AB\u30FC\u30C9",
    readingCompletedTitle: "\u30EA\u30FC\u30C7\u30A3\u30F3\u30B0\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F",
    questionAsked: "\u3042\u306A\u305F\u306E\u554F\u3044",
    dominantElementTitle: "\u652F\u914D\u7684\u306A\u30A8\u30EC\u30E1\u30F3\u30C8",
    majorArcanaTitle: "\u5927\u30A2\u30EB\u30AB\u30CA",
    cardsRevealed: "\u9855\u73FE\u3057\u305F\u30AB\u30FC\u30C9",
    synthesisTitle: "\u5168\u4F53\u7D71\u5408\u3068\u5B87\u5B99\u306E\u30A2\u30C9\u30D0\u30A4\u30B9",
    cardsInSpread: "\u30B9\u30D7\u30EC\u30C3\u30C9\u5185\u306E\u30AB\u30FC\u30C9",
    tapCardDetailsHint: "\u30AB\u30FC\u30C9\u3092\u30BF\u30C3\u30D7\u3057\u3066\u4F4D\u7F6E\u3054\u3068\u306E\u6DF1\u3044\u8C61\u5FB4\u3068\u30AF\u30ED\u30FC\u30EA\u30FC\u306E\u89E3\u91C8\u3092\u78BA\u8A8D",
    selectedCardPosition: "\u4F4D\u7F6E",
    generalMeaning: "\u5168\u822C\u7684\u306A\u610F\u5473",
    loveMeaning: "\u611B\u3068\u4EBA\u9593\u95A2\u4FC2",
    careerMeaning: "\u4ED5\u4E8B\u3068\u4EBA\u751F\u306E\u9053",
    cosmicAdvice: "\u30C8\u30FC\u30C8\u306E\u52A9\u8A00",
    shadowSide: "\u5F71\u306E\u5074\u9762\u3068\u8AB2\u984C",
    astrologyLabel: "\u5360\u661F\u8853\u5BFE\u5FDC",
    elementLabel: "\u30A8\u30EC\u30E1\u30F3\u30C8",
    hebrewLetterLabel: "\u30D8\u30D6\u30E9\u30A4\u6587\u5B57",
    crowleyTitleLabel: "\u30AF\u30ED\u30FC\u30EA\u30FC\u56FA\u6709\u306E\u79F0\u53F7",
    notesLabel: "\u3053\u306E\u30EA\u30FC\u30C7\u30A3\u30F3\u30B0\u306B\u95A2\u3059\u308B\u30E1\u30E2",
    notesPlaceholder: "\u3053\u306E\u30AB\u30FC\u30C9\u304B\u3089\u4F55\u3092\u611F\u3058\u307E\u3057\u305F\u304B\uFF1F \u76F4\u611F\u3092\u8A18\u9332\u3057\u3066\u304F\u3060\u3055\u3044...",
    saveToJournalBtn: "\u65E5\u8A8C\u306B\u4FDD\u5B58",
    savedToJournal: "\u2713 \u65E5\u8A8C\u306B\u4FDD\u5B58\u3057\u307E\u3057\u305F",
    newReadingBtn: "\u65B0\u3057\u3044\u30EA\u30FC\u30C7\u30A3\u30F3\u30B0",
    viewJournalBtn: "\u65E5\u8A8C\u3092\u898B\u308B",
    lexiconBadge: "\u4E8B\u5178",
    lexiconTitle: "\u30C8\u30FC\u30C8\u30FB\u30BF\u30ED\u30C3\u30C8 78\u679A\u5168\u89E3\u91C8",
    lexiconSubtitle: "\u516878\u679A\u306E\u30AB\u30FC\u30C9\u30017\u5927\u30B9\u30D7\u30EC\u30C3\u30C9\u3067\u306E\u4F4D\u7F6E\u5225\u89E3\u91C8\u3001\u30AF\u30ED\u30FC\u30EA\u30FC\u306E\u8C61\u5FB4\u3068\u5360\u661F\u8853\u5BFE\u5FDC\u3002",
    searchPlaceholder: "\u30AB\u30FC\u30C9\u540D\u3001\u79F0\u53F7\uFF08\u4F8B\uFF1A\u5FB3\uFF09\u3001\u7261\u7F8A\u5EA7\u3067\u691C\u7D22...",
    filterAll: "\u3059\u3079\u3066",
    filterMajor: "\u5927\u30A2\u30EB\u30AB\u30CA (Atu)",
    filterMinor: "\u5C0F\u30A2\u30EB\u30AB\u30CA",
    filterWands: "\u30EF\u30F3\u30C9 (\u706B)",
    filterCups: "\u30AB\u30C3\u30D7 (\u6C34)",
    filterSwords: "\u30BD\u30FC\u30C9 (\u98A8)",
    filterDisks: "\u30C7\u30A3\u30B9\u30AF (\u5730)",
    noCardsFound: "\u6761\u4EF6\u306B\u4E00\u81F4\u3059\u308B\u30AB\u30FC\u30C9\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
    cardsFoundCount: "\u679A\u306E\u30AB\u30FC\u30C9",
    journalBadge: "\u30ED\u30FC\u30AB\u30EB\u4FDD\u5B58",
    journalTitle: "\u30BF\u30ED\u30C3\u30C8\u65E5\u8A8C",
    journalSubtitle: "\u4FDD\u5B58\u3055\u308C\u305F\u3059\u3079\u3066\u306E\u30EA\u30FC\u30C7\u30A3\u30F3\u30B0\u3068\u30E1\u30E2\u306F\u7AEF\u672B\u5185\u306B\u30ED\u30FC\u30AB\u30EB\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002",
    journalSearchPlaceholder: "\u65E5\u8A8C\u3092\u691C\u7D22 (\u554F\u3044\u3001\u30AB\u30FC\u30C9\u3001\u65E5\u4ED8\u3001\u30E1\u30E2)...",
    noReadingsTitle: "\u4FDD\u5B58\u3055\u308C\u305F\u8A18\u9332\u306F\u3042\u308A\u307E\u305B\u3093",
    noReadingsDesc: "\u30EA\u30FC\u30C7\u30A3\u30F3\u30B0\u3092\u884C\u3044\u4FDD\u5B58\u3059\u308B\u3053\u3068\u3067\u3001\u7CBE\u795E\u7684\u306A\u65C5\u306E\u6B69\u307F\u3092\u8A18\u9332\u3067\u304D\u307E\u3059\u3002",
    startFirstReadingBtn: "\u6700\u521D\u306E\u30EA\u30FC\u30C7\u30A3\u30F3\u30B0\u3092\u884C\u3046",
    deleteReadingConfirm: "\u3053\u306E\u8A18\u9332\u3092\u65E5\u8A8C\u304B\u3089\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F",
    deleteBtn: "\u524A\u9664",
    readingsSavedTotal: "\u4EF6\u306E\u8A18\u9332",
    dailyRitualTitle: "\u30C7\u30A4\u30EA\u30FC\u30FB\u30C8\u30FC\u30C8\u5100\u5F0F",
    activeStreak: "\u9023\u7D9A\u65E5\u6570",
    daysCount: "\u65E5",
    dailyCardDrawn: "\u672C\u65E5\u306E\u30AB\u30FC\u30C9\u304C\u9855\u73FE\u3057\u307E\u3057\u305F",
    dailyCardNotDrawn: "\u30A8\u30FC\u30C6\u30EB\u304B\u3089\u4ECA\u65E5\u306E\u4E00\u679A\u3092\u5F15\u304D\u307E\u3057\u3087\u3046",
    performRitualBtn: "\u30C7\u30A4\u30EA\u30FC\u30AB\u30FC\u30C9\u3092\u5F15\u304F",
    viewTodayCardBtn: "\u672C\u65E5\u306E\u30AB\u30FC\u30C9\u3092\u898B\u308B",
    reminderSettingsTitle: "\u30EA\u30DE\u30A4\u30F3\u30C0\u30FC\u3068\u9418\u306E\u8A2D\u5B9A",
    enableNotifications: "\u30D6\u30E9\u30A6\u30B6\u901A\u77E5\u3092\u6709\u52B9\u306B\u3059\u308B",
    notificationsActive: "\u901A\u77E5\u306F\u6709\u52B9\u3067\u3059",
    soundLabel: "432Hz \u795E\u79D8\u306E\u97F3\u53C9\u30C1\u30E3\u30A4\u30E0",
    reminderTimeLabel: "\u901A\u77E5\u6642\u523B",
    saveSettings: "\u8A2D\u5B9A\u3092\u4FDD\u5B58",
    testChimeBtn: "\u97F3\u3092\u30C6\u30B9\u30C8",
    closeModal: "\u9589\u3058\u308B",
    positionInterpretationsTab: "\u30B9\u30D7\u30EC\u30C3\u30C9\u4F4D\u7F6E\u5225\u89E3\u91C8",
    symbolismTab: "\u8C61\u5FB4\u4F53\u7CFB\u3068Atu"
  }
};
const Lf = {
  de: {
    tageskarte: {
      name: "Tageskarte",
      subtitle: "Der t\xE4gliche Impuls & Fokus",
      description: "Zieht eine Karte als energetischen Leitfaden f\xFCr deinen heutigen Tag. Ideal f\xFCr morgendliche Inspiration und achtsamen Fokus.",
      positions: [{
        title: "Impuls des Tages",
        shortLabel: "Tagesfokus",
        description: "Das zentrale Thema, die Energie oder die Lektion, die deinen heutigen Tag begleitet."
      }]
    },
    drei_karten: {
      name: "Drei Karten Legung",
      subtitle: "Zeitlinie oder Situation & Ratschlag",
      description: "Der Klassiker der Tarot-Legung. Beleuchtet Entwicklungen \xFCber Zeitr\xE4ume hinweg oder kl\xE4rt eine konkrete Situation mit Hindernis und Ratschlag.",
      positions: [{
        title: "Vergangenheit / Ausgangslage",
        shortLabel: "Gestern",
        description: "Bisherige Einfl\xFCsse, Ursachen und Erfahrungen, die zu deiner jetzigen Situation gef\xFChrt haben."
      }, {
        title: "Gegenwart / Kernthema",
        shortLabel: "Heute",
        description: "Die aktuelle Dynamik, der Ist-Zustand und die emotionale oder mentale Realit\xE4t im Hier und Jetzt."
      }, {
        title: "Zukunft / Perspektive",
        shortLabel: "Morgen",
        description: "Die absehbare Entwicklung, das Potenzial oder der n\xE4chste logische Schritt."
      }]
    },
    vier_karten: {
      name: "Vier Karten Legung",
      subtitle: "Der Kompass / Orientierungskreuz",
      description: "Gibt dir klare Orientierung bei Entscheidungen oder kniffligen Lebensfragen. Zeigt Thema, Warnung, Empfehlung und Ziel.",
      positions: [{
        title: "Das Kernthema",
        shortLabel: "1. Thema",
        description: "Worum es wirklich geht \u2013 der Kern der Frage oder der aktuellen Lebensphase."
      }, {
        title: "Was du vermeiden solltest",
        shortLabel: "2. Warnung",
        description: "Fallstricke, Illusionen oder Verhaltensweisen, die dir jetzt schaden w\xFCrden."
      }, {
        title: "Was zu tun ist / Ratschlag",
        shortLabel: "3. Empfehlung",
        description: "Die f\xF6rderliche Haltung oder konkrete Handlung, die dich jetzt weiterbringt."
      }, {
        title: "Wohin die Reise f\xFChrt",
        shortLabel: "4. Ziel",
        description: "Das Ergebnis oder das l\xE4ngerfristige Potenzial, wenn du dem Ratschlag folgst."
      }]
    },
    sieben_karten: {
      name: "Sieben Karten Legung",
      subtitle: "Das Hufeisen / Tiefe Gesamtschau",
      description: "Ein umfassendes Legesystem f\xFCr komplexe Lebensfragen, pers\xF6nliche Transformationen und tiefe Einsichten in Schicksalsmuster.",
      positions: [{
        title: "Vergangener Einfluss",
        shortLabel: "1. Vergangenes",
        description: "Einfl\xFCsse aus der j\xFCngeren Vergangenheit, die noch nachwirken."
      }, {
        title: "Gegenw\xE4rtige Situation",
        shortLabel: "2. Gegenwart",
        description: "Der aktuelle energetische Zustand und deine bewusste Wahrnehmung."
      }, {
        title: "Verborgene Einfl\xFCsse",
        shortLabel: "3. Verborgenes",
        description: "Unbewusste Str\xF6mungen, verdr\xE4ngte \xC4ngste oder unsichtbare Faktoren."
      }, {
        title: "Der Wendepunkt / Hindernis",
        shortLabel: "4. Wendepunkt",
        description: "Die zentrale Herausforderung, die es zu meistern gilt."
      }, {
        title: "\xC4u\xDFeres Umfeld",
        shortLabel: "5. Umfeld",
        description: "Die Haltung anderer Menschen und \xE4u\xDFere Rahmenbedingungen."
      }, {
        title: "Hoffnungen und Bef\xFCrchtungen",
        shortLabel: "6. Psyche",
        description: "Deine innerste emotionale Erwartung oder unbewusste Blockaden."
      }, {
        title: "Das Endergebnis / Synthese",
        shortLabel: "7. Ausgang",
        description: "Die nat\xFCrliche Konsequenz des Weges bei jetzigem Erkenntnisstand."
      }]
    },
    liebes_beziehung: {
      name: "Liebes- & Beziehungslegung",
      subtitle: "Seelenpartner & Beziehungsdynamik",
      description: "Analysiert die energetische Verbindung zwischen zwei Seelen: Deine Haltung, die Haltung deines Gegen\xFCbers und das gemeinsame Schicksal.",
      positions: [{
        title: "Dein innerer Zustand / Deine Erwartung",
        shortLabel: "Du",
        description: "Deine wahren Gef\xFChle, W\xFCnsche und bewussten wie unbewussten Absichten in dieser Partnerschaft."
      }, {
        title: "Das verbindende Band / Die gemeinsame Energie",
        shortLabel: "Die Bindung",
        description: "Das zentrale energetische Thema, die alchemistische Hochzeit oder die gemeinsame Lernaufgabe."
      }, {
        title: "Zustand & Haltung des Partners / Gegen\xFCbers",
        shortLabel: "Dein Gegen\xFCber",
        description: "Die seelische Verfassung, Projektionen und Gef\xFChle deines Gegen\xFCbers dir gegen\xFCber."
      }, {
        title: "Die gemeinsame Perspektive / Das Schicksal",
        shortLabel: "Zukunft",
        description: "Wohin diese Liebesverbindung f\xFChrt und welche Reifung sie f\xFCr beide Seelen bereith\xE4lt."
      }]
    },
    thelemisches_kreuz: {
      name: "Das Thelemische Kreuz (Die Kern-Analyse)",
      subtitle: "Ausbalancierte Kreuz-Geometrie f\xFCr komplexe Lebensfragen",
      description: "Eine thelemische Weiterentwicklung des keltischen Kreuzes nach Aleister Crowley. Geometrisch exakter auf das Kreuz-Symbol ausbalanciert, enth\xFCllt es das dynamische Zusammenspiel von Wahrem Willen (Thelema), Wurzel, Krone und Quintessenz.",
      positions: [{
        title: "Das Herz / Das Zentrum",
        shortLabel: "1. Herz",
        description: "Der prim\xE4re Kern deiner Frage, die gegenw\xE4rtige Grundschwingung und dein energetisches Zentrum."
      }, {
        title: "Die Kreuzung / Die dynamische Kraft",
        shortLabel: "2. Kreuzung",
        description: "Die Kraft, die das Zentrum kreuzt \u2013 entweder als aktivierender Impuls, Reibung oder als akute Herausforderung."
      }, {
        title: "Die Basis / Das Fundament",
        shortLabel: "3. Wurzel",
        description: "Das Unterbewusstsein, karmische Ursachen, verdr\xE4ngte Antriebe und die Basis, auf der alles ruht."
      }, {
        title: "Die Wurzel / Die Vergangenheit",
        shortLabel: "4. Vergangenheit",
        description: "Einfl\xFCsse der j\xFCngsten Vergangenheit, die nun an Kraft verlieren, aber den gegenw\xE4rtigen Boden bereitet haben."
      }, {
        title: "Die Krone / Das H\xF6here Selbst",
        shortLabel: "5. Krone (Wille)",
        description: "Dein Wahres Wollen (Thelema), das h\xF6chste geistige Potenzial, dein spirituelles Ideal und die g\xF6ttliche F\xFChrung."
      }, {
        title: "Das N\xE4chste / Die unmittelbare Zukunft",
        shortLabel: "6. N\xE4chster Schritt",
        description: "Die unmittelbar vor dir liegende Phase und die n\xE4chste energetische Weichenstellung."
      }, {
        title: "Die Selbsteinsch\xE4tzung / Eigene Haltung",
        shortLabel: "7. Fragender",
        description: "Deine bewusste Einstellung, dein Selbstbild, deine psychologische Verfassung und wie du dich selbst siehst."
      }, {
        title: "Das Umfeld / \xC4u\xDFere Einfl\xFCsse",
        shortLabel: "8. Umfeld",
        description: "Die Mitmenschen, Familie, Partner, Arbeitsumfeld und \xE4u\xDFere Schicksalskr\xE4fte, die auf dich einwirken."
      }, {
        title: "Hoffnungen & Bef\xFCrchtungen",
        shortLabel: "9. Verborgene Psyche",
        description: "Deine geheimsten W\xFCnsche, Sehns\xFCchte oder verdeckten \xC4ngste bez\xFCglich des m\xF6glichen Ausgangs."
      }, {
        title: "Die Quintessenz / Das thelemische Resultat",
        shortLabel: "10. Quintessenz",
        description: "Die alchemistische Gesamtsynthese und das Endergebnis im Einklang mit deinem Wahren Willen."
      }]
    },
    astrologische_haeuser: {
      name: "Das astrologische H\xE4user-System (Gesamt\xFCberblick)",
      subtitle: "Die 12 H\xE4user des Zodiaks f\xFCr umfassende Bestandsaufnahmen & Jahreslegungen",
      description: "Da das Thoth-Tarot extrem tief mit der Astrologie verkn\xFCpft ist, eignet sich das 12-H\xE4user-System perfekt f\xFCr gro\xDFe Jahreslegungen oder ganzheitliche Lebensanalysen. 12 Karten im kosmischen Kreis der Tierkreiszeichen.",
      positions: [{
        title: "1. Haus (Widder) \u2013 Das Selbst, Identit\xE4t & Vitalit\xE4t",
        shortLabel: "I. Selbst (Aszendent)",
        description: "Deine Pers\xF6nlichkeit, Ausstrahlung, k\xF6rperliche Energie, Durchsetzungskraft und Neubeginn (Aszendent)."
      }, {
        title: "2. Haus (Stier) \u2013 Finanzen, Werte & Materie",
        shortLabel: "II. Finanzen & Werte",
        description: "Materieller Besitz, finanzielle Sicherheit, Selbstwertgef\xFChl, Talente und irdische Stabilit\xE4t."
      }, {
        title: "3. Haus (Zwillinge) \u2013 Kommunikation, Verstand & Alltag",
        shortLabel: "III. Kommunikation",
        description: "Intellekt, Gedankenaustausch, Lernen, Geschwister, Nahumfeld und allt\xE4gliche Kontakte."
      }, {
        title: "4. Haus (Krebs) \u2013 Wurzeln, Familie & Seelenheim",
        shortLabel: "IV. Wurzeln (IC)",
        description: "Herkunft, Familie, seelische Geborgenheit, inneres Kind und dein seelisches Zuhause (Imum Coeli)."
      }, {
        title: "5. Haus (L\xF6we) \u2013 Kreativit\xE4t, Herz & Lebensfreude",
        shortLabel: "V. Herz & Sch\xF6pferkraft",
        description: "Sch\xF6pferische Entfaltung, Flirt, Liebe, Romantik, Sexualit\xE4t, Spiel und spontane Freude."
      }, {
        title: "6. Haus (Jungfrau) \u2013 Arbeit, Gesundheit & Pflichten",
        shortLabel: "VI. Arbeit & Gesundheit",
        description: "T\xE4gliche Arbeitsroutine, k\xF6rperliche Gesundheit, Ern\xE4hrung, Hygiene und strukturierte Pflichterf\xFCllung."
      }, {
        title: "7. Haus (Waage) \u2013 Partnerschaft, Beziehungen & Begegnung",
        shortLabel: "VII. Partnerschaft (DC)",
        description: "Feste Partnerschaften, Ehe, Vertr\xE4ge, enge Bindungen und die Spiegelung des Selbst im Du (Deszendent)."
      }, {
        title: "8. Haus (Skorpion) \u2013 Transformation, Tiefe & Loslassen",
        shortLabel: "VIII. Wandlung & Tiefe",
        description: "Krisen als Katalysator, Loslassen von Altem, gemeinsame Finanzen, Mysterien und psychische Erneuerung."
      }, {
        title: "9. Haus (Sch\xFCtze) \u2013 Philosophie, Sinnsuche & H\xF6here Erkenntnis",
        shortLabel: "IX. Sinn & Philosophie",
        description: "Weltanschauung, Spiritualit\xE4t, weite Reisen, h\xF6here Bildung, Ethik und die Suche nach Sinn."
      }, {
        title: "10. Haus (Steinbock) \u2013 Berufung, Karriere & Lebensziel",
        shortLabel: "X. Berufung (MC)",
        description: "Gesellschaftliche Stellung, Lebensaufgabe, beruflicher Gipfel, Anerkennung und Verantwortung (Medium Coeli)."
      }, {
        title: "11. Haus (Wassermann) \u2013 Visionen, Freunde & Gemeinschaft",
        shortLabel: "XI. Visionen & Freunde",
        description: "Freundeskreis, Netzwerke, Gleichgesinnte, humanit\xE4re Ideale, Hoffnungen und Zukunftsprojekte."
      }, {
        title: "12. Haus (Fische) \u2013 Das Unbewusste, Transzendenz & Karma",
        shortLabel: "XII. Transzendenz & Karma",
        description: "Stille, Meditation, karmische Abschl\xFCsse, verborgene Kr\xE4fte, Traumwelt und Einheitsbewusstsein."
      }]
    }
  },
  en: {
    tageskarte: {
      name: "Daily Card",
      subtitle: "Daily Impulse & Mindful Focus",
      description: "Draws a single card as an energetic guide for your day. Ideal for morning inspiration and centered awareness.",
      positions: [{
        title: "Impulse of the Day",
        shortLabel: "Daily Focus",
        description: "The core theme, energy, or spiritual lesson accompanying you today."
      }]
    },
    drei_karten: {
      name: "Three Card Spread",
      subtitle: "Timeline or Situation & Counsel",
      description: "The classic tarot spread. Illuminates chronological progression or clarifies a situation with challenge and advice.",
      positions: [{
        title: "Past / Foundation",
        shortLabel: "Yesterday",
        description: "Past influences, roots, and formative experiences leading to your current standing."
      }, {
        title: "Present / Core Theme",
        shortLabel: "Today",
        description: "Current dynamics, present circumstances, and emotional reality here and now."
      }, {
        title: "Future / Trajectory",
        shortLabel: "Tomorrow",
        description: "Upcoming developments, emerging potential, or the natural next step."
      }]
    },
    vier_karten: {
      name: "Four Card Spread",
      subtitle: "The Compass / Decision Cross",
      description: "Provides decisive orientation in dilemmas and crossroads. Highlights theme, warning, guidance, and destination.",
      positions: [{
        title: "The Core Theme",
        shortLabel: "1. Theme",
        description: "The real essence of your inquiry or current life phase."
      }, {
        title: "What to Avoid",
        shortLabel: "2. Warning",
        description: "Pitfalls, illusions, or detrimental habits to steer clear of."
      }, {
        title: "Action to Take / Counsel",
        shortLabel: "3. Advice",
        description: "The constructive attitude or practical action that will advance you."
      }, {
        title: "Destination / Outcome",
        shortLabel: "4. Goal",
        description: "The long-term realization when honoring the advice."
      }]
    },
    sieben_karten: {
      name: "Seven Card Horseshoe",
      subtitle: "The Horseshoe / Comprehensive View",
      description: "An expansive spread for complex inquiries, inner transformation, and deep insight into fateful cycles.",
      positions: [{
        title: "Past Influence",
        shortLabel: "1. Past",
        description: "Residual energetic ripples from the recent past."
      }, {
        title: "Present Situation",
        shortLabel: "2. Present",
        description: "Your current energetic state and conscious outlook."
      }, {
        title: "Hidden Influences",
        shortLabel: "3. Hidden",
        description: "Subconscious currents, latent fears, or concealed variables."
      }, {
        title: "The Turning Point / Obstacle",
        shortLabel: "4. Pivot",
        description: "The central trial that must be transcended."
      }, {
        title: "External Environment",
        shortLabel: "5. Environment",
        description: "Attitudes of others and surrounding external circumstances."
      }, {
        title: "Hopes & Fears",
        shortLabel: "6. Psyche",
        description: "Innermost emotional expectations or subconscious blocks."
      }, {
        title: "Final Outcome / Synthesis",
        shortLabel: "7. Outcome",
        description: "The natural crystallization of your path based on current awareness."
      }]
    },
    liebes_beziehung: {
      name: "Love & Relationship Spread",
      subtitle: "Soul Connection & Interpersonal Dynamics",
      description: "Analyzes the sacred energetic bond between two souls: your state, your partner's state, and shared destiny.",
      positions: [{
        title: "Your Inner State / Expectation",
        shortLabel: "You",
        description: "Your true feelings, desires, and conscious or subconscious intentions in this bond."
      }, {
        title: "The Connecting Bond / Shared Energy",
        shortLabel: "The Bond",
        description: "The alchemical meeting point, mutual challenge, or spiritual lesson uniting both."
      }, {
        title: "Partner's State & Stance",
        shortLabel: "The Partner",
        description: "The emotional mindset, projections, and feelings of your partner toward you."
      }, {
        title: "Shared Trajectory / Destiny",
        shortLabel: "Future",
        description: "Where this relational alchemy is leading and the soul maturation it provides."
      }]
    },
    thelemisches_kreuz: {
      name: "The Thelemic Cross (Core Analysis)",
      subtitle: "Balanced Cross Geometry for Complex Life Inquiries",
      description: "An advanced Thelemic evolution of the Celtic Cross according to Aleister Crowley. Geometrically balanced on the equal-armed cross, revealing True Will (Thelema), Root, Crown, and Quintessence.",
      positions: [{
        title: "The Heart / The Center",
        shortLabel: "1. Heart",
        description: "The primary core of your inquiry, present vibration, and energetic center."
      }, {
        title: "The Crossing / Dynamic Force",
        shortLabel: "2. Crossing",
        description: "The force crossing the center\u2014either as an activating catalyst or friction."
      }, {
        title: "The Basis / Foundation",
        shortLabel: "3. Root",
        description: "Subconscious motivations, karmic origins, and the soil upon which all rests."
      }, {
        title: "The Root / The Past",
        shortLabel: "4. Past",
        description: "Influences from the recent past now receding but having established current ground."
      }, {
        title: "The Crown / Higher Self",
        shortLabel: "5. Crown (Will)",
        description: "Your True Will (Thelema), highest spiritual potential, and divine inspiration."
      }, {
        title: "The Next / Immediate Future",
        shortLabel: "6. Next Step",
        description: "The phase lying directly ahead and the next energetic turning point."
      }, {
        title: "Self-Perception / Stance",
        shortLabel: "7. Querent",
        description: "Your conscious attitude, self-image, and psychological orientation."
      }, {
        title: "Environment / External Forces",
        shortLabel: "8. Environment",
        description: "Surrounding people, family, workplace, and external fateful forces."
      }, {
        title: "Hopes & Fears",
        shortLabel: "9. Hidden Psyche",
        description: "Your secret desires or subconscious anxieties regarding the outcome."
      }, {
        title: "The Quintessence / Thelemic Result",
        shortLabel: "10. Quintessence",
        description: "The ultimate alchemical synthesis in alignment with your True Will."
      }]
    },
    astrologische_haeuser: {
      name: "The Astrological Houses System (Overview)",
      subtitle: "The 12 Houses of the Zodiac for Comprehensive Life Audits & Annual Readings",
      description: "Because the Thoth Tarot is deeply linked with Western Astrology, the 12-House Wheel spread is ideal for annual readings and holistic life reviews across all 12 zodiacal houses.",
      positions: [{
        title: "1st House (Aries) \u2013 Self, Identity & Vitality",
        shortLabel: "I. Self (Ascendant)",
        description: "Your personality, outward energy, physical body, drive, and new beginnings."
      }, {
        title: "2nd House (Taurus) \u2013 Finances, Values & Matter",
        shortLabel: "II. Wealth & Values",
        description: "Material possessions, financial security, self-worth, and tangible stability."
      }, {
        title: "3rd House (Gemini) \u2013 Communication, Intellect & Environment",
        shortLabel: "III. Communication",
        description: "Mind, dialogue, learning, siblings, and immediate daily surroundings."
      }, {
        title: "4th House (Cancer) \u2013 Roots, Family & Soul Home",
        shortLabel: "IV. Roots (IC)",
        description: "Ancestry, family, emotional security, inner child, and foundation."
      }, {
        title: "5th House (Leo) \u2013 Creativity, Romance & Joy",
        shortLabel: "V. Heart & Joy",
        description: "Creative self-expression, romance, sexuality, play, and authentic passion."
      }, {
        title: "6th House (Virgo) \u2013 Health, Duty & Daily Work",
        shortLabel: "VI. Work & Health",
        description: "Daily routines, physical health, self-care, and structured duty."
      }, {
        title: "7th House (Libra) \u2013 Partnerships & Relationships",
        shortLabel: "VII. Union (DC)",
        description: "Committed relationships, marriage, contracts, and reflection through the other."
      }, {
        title: "8th House (Scorpio) \u2013 Transformation, Depth & Rebirth",
        shortLabel: "VIII. Rebirth & Depth",
        description: "Catalytic crises, shared finances, letting go of old paradigms, and esoteric depth."
      }, {
        title: "9th House (Sagittarius) \u2013 Philosophy, Vision & Meaning",
        shortLabel: "IX. Philosophy",
        description: "Worldview, spirituality, higher learning, long journeys, and truth-seeking."
      }, {
        title: "10th House (Capricorn) \u2013 Vocation, Standing & Ambition",
        shortLabel: "X. Vocation (MC)",
        description: "Public career, life calling, social recognition, and pinnacle responsibility."
      }, {
        title: "11th House (Aquarius) \u2013 Vision, Friends & Community",
        shortLabel: "XI. Alliances",
        description: "Friendships, collective networks, humanitarian ideals, and future aspirations."
      }, {
        title: "12th House (Pisces) \u2013 Subconscious, Transcendence & Karma",
        shortLabel: "XII. Karma & Silence",
        description: "Solitude, meditation, karmic completion, dream life, and cosmic oneness."
      }]
    }
  },
  es: {
    tageskarte: {
      name: "Carta Diaria",
      subtitle: "Impulso y Enfoque Cotidiano",
      description: "Roba una carta como gu\xEDa energ\xE9tica para tu d\xEDa. Ideal para inspiraci\xF3n matutina y atenci\xF3n plena.",
      positions: [{
        title: "Impulso del D\xEDa",
        shortLabel: "Enfoque",
        description: "El tema central, la energ\xEDa o la lecci\xF3n que te acompa\xF1a hoy."
      }]
    },
    drei_karten: {
      name: "Tirada de Tres Cartas",
      subtitle: "L\xEDnea de Tiempo o Situaci\xF3n y Consejo",
      description: "El cl\xE1sico del tarot. Ilumina el curso temporal o aclara una situaci\xF3n con su obst\xE1culo y consejo.",
      positions: [{
        title: "Pasado / Origen",
        shortLabel: "Ayer",
        description: "Influencias previas, causas y vivencias que condujeron a tu situaci\xF3n actual."
      }, {
        title: "Presente / N\xFAcleo",
        shortLabel: "Hoy",
        description: "La din\xE1mica actual, el estado presente y la realidad emocional del aqu\xED y ahora."
      }, {
        title: "Futuro / Perspectiva",
        shortLabel: "Ma\xF1ana",
        description: "El desarrollo venidero, el potencial latente o el siguiente paso natural."
      }]
    },
    vier_karten: {
      name: "Tirada de Cuatro Cartas",
      subtitle: "La Br\xFAjula / Cruz de Orientaci\xF3n",
      description: "Otorga claridad ante decisiones y dilemas. Muestra tema, advertencia, consejo y meta.",
      positions: [{
        title: "El Tema Central",
        shortLabel: "1. Tema",
        description: "De qu\xE9 se trata realmente la situaci\xF3n o etapa actual."
      }, {
        title: "Lo que debes evitar",
        shortLabel: "2. Aviso",
        description: "Trampas, ilusiones o actitudes perjudiciales."
      }, {
        title: "Acci\xF3n a tomar / Consejo",
        shortLabel: "3. Consejo",
        description: "La actitud constructiva o acci\xF3n concreta que te impulsar\xE1."
      }, {
        title: "Hacia d\xF3nde conduce",
        shortLabel: "4. Meta",
        description: "El desenlace y fruto a largo plazo al seguir el consejo."
      }]
    },
    sieben_karten: {
      name: "Tirada de Siete Cartas",
      subtitle: "La Herradura / Visi\xF3n Integral",
      description: "Sistema profundo para cuestiones complejas, metamorfosis personal y patrones k\xE1rmicos.",
      positions: [{
        title: "Influencia Pasada",
        shortLabel: "1. Pasado",
        description: "Ecos del pasado reciente que a\xFAn resuenan."
      }, {
        title: "Situaci\xF3n Presente",
        shortLabel: "2. Presente",
        description: "El estado energ\xE9tico actual y tu percepci\xF3n consciente."
      }, {
        title: "Fuerzas Ocultas",
        shortLabel: "3. Oculto",
        description: "Corrientes inconscientes, temores velados o variables invisibles."
      }, {
        title: "El Punto de Inflexi\xF3n",
        shortLabel: "4. Giro",
        description: "El desaf\xEDo crucial que debes transformar."
      }, {
        title: "Entorno Exterior",
        shortLabel: "5. Entorno",
        description: "La postura de los dem\xE1s y factores circunstanciales."
      }, {
        title: "Esperanzas y Temores",
        shortLabel: "6. Psique",
        description: "Tus expectativas m\xE1s \xEDntimas y bloqueos emocionales."
      }, {
        title: "Resultado Final / S\xEDntesis",
        shortLabel: "7. Desenlace",
        description: "La culminaci\xF3n natural del sendero seg\xFAn la conciencia actual."
      }]
    },
    liebes_beziehung: {
      name: "Tirada de Amor y Pareja",
      subtitle: "Conexi\xF3n \xC1lmica y Din\xE1mica Vincular",
      description: "Examina la vibraci\xF3n entre dos almas: tu estado, el de tu pareja y el destino compartido.",
      positions: [{
        title: "Tu Estado y Expectativa",
        shortLabel: "T\xFA",
        description: "Tus verdaderos sentimientos, anhelos e intenciones."
      }, {
        title: "El V\xEDnculo Conector",
        shortLabel: "El Lazo",
        description: "El punto de encuentro alqu\xEDmico y la lecci\xF3n compartida."
      }, {
        title: "Estado de la Otra Persona",
        shortLabel: "Tu Pareja",
        description: "Sentimientos, estado an\xEDmico y proyecciones hacia ti."
      }, {
        title: "Perspectiva y Destino Com\xFAn",
        shortLabel: "Futuro",
        description: "Hacia d\xF3nde madura esta uni\xF3n del alma."
      }]
    }
  },
  fr: {
    tageskarte: {
      name: "Carte du Jour",
      subtitle: "Impulsion Quotidienne & Clart\xE9",
      description: "Tire une carte comme phare \xE9nerg\xE9tique pour votre journ\xE9e. Id\xE9al pour l'inspiration matinale.",
      positions: [{
        title: "Impulsion du Jour",
        shortLabel: "Focus",
        description: "Le th\xE8me central, l'\xE9nergie ou la le\xE7on qui accompagne votre journ\xE9e."
      }]
    },
    drei_karten: {
      name: "Tirage \xE0 Trois Cartes",
      subtitle: "Ligne Temporelle ou Situation & Conseil",
      description: "Le grand classique du tarot. R\xE9v\xE8le le d\xE9roulement temporel ou \xE9claire une situation avec son d\xE9fi et son conseil.",
      positions: [{
        title: "Pass\xE9 / Origine",
        shortLabel: "Hier",
        description: "Influences pass\xE9es, racines et v\xE9cus ayant men\xE9 \xE0 votre \xE9tat pr\xE9sent."
      }, {
        title: "Pr\xE9sent / C\u0153ur du Sujet",
        shortLabel: "Aujourd'hui",
        description: "Dynamique active, r\xE9alit\xE9 concr\xE8te et \xE9motionnelle dans l'ici et maintenant."
      }, {
        title: "Futur / Perspective",
        shortLabel: "Demain",
        description: "\xC9volution probable, potentiel naissant ou prochaine \xE9tape naturelle."
      }]
    },
    vier_karten: {
      name: "Tirage \xE0 Quatre Cartes",
      subtitle: "La Boussole / Croix d'Orientation",
      description: "Offre une boussole limpide face aux choix cruciaux. R\xE9v\xE8le th\xE8me, pi\xE8ge, conseil et aboutissement.",
      positions: [{
        title: "Le Th\xE8me Central",
        shortLabel: "1. Th\xE8me",
        description: "Le v\xE9ritable enjeu de votre question ou de votre cycle de vie."
      }, {
        title: "Ce qu'il faut \xE9viter",
        shortLabel: "2. Pi\xE8ge",
        description: "Illusions, pi\xE8ges d'ego ou comportements nuisibles."
      }, {
        title: "Action \xE0 Entreprendre / Conseil",
        shortLabel: "3. Conseil",
        description: "L'attitude bienfaisante et l'acte concret qui vous \xE9l\xE8vera."
      }, {
        title: "Aboutissement / Horizon",
        shortLabel: "4. But",
        description: "L'aboutissement durable en suivant la guidance."
      }]
    },
    sieben_karten: {
      name: "Tirage du Fer \xE0 Cheval",
      subtitle: "Sept Cartes / Vision Totale",
      description: "Tirage profond pour questions complexes, initiations personnelles et sch\xE9mas du destin.",
      positions: [{
        title: "Influence Pass\xE9e",
        shortLabel: "1. Pass\xE9",
        description: "\xC9nergies r\xE9centes dont l'\xE9cho persiste encore."
      }, {
        title: "Situation Pr\xE9sente",
        shortLabel: "2. Pr\xE9sent",
        description: "L'\xE9tat vibratoire actuel et votre regard lucide."
      }, {
        title: "Forces Invisibles",
        shortLabel: "3. Cach\xE9",
        description: "Courants inconscients, peurs refoul\xE9es ou facteurs occultes."
      }, {
        title: "Le Point de Bascule / Obstacle",
        shortLabel: "4. Pivot",
        description: "L'\xE9preuve initiatique centrale \xE0 transmuter."
      }, {
        title: "Environnement Ext\xE9rieur",
        shortLabel: "5. Entourage",
        description: "Posture des autres et circonstances ambiantes."
      }, {
        title: "Espoirs et Craintes",
        shortLabel: "6. Psych\xE9",
        description: "Vos attentes intimes ou blocages \xE9motionnels profonds."
      }, {
        title: "R\xE9sultat Ultime / Synth\xE8se",
        shortLabel: "7. Issue",
        description: "La concr\xE9tisation naturelle de votre voie selon votre conscience actuelle."
      }]
    },
    liebes_beziehung: {
      name: "Tirage d'Amour & Relation",
      subtitle: "Alchimie des \xC2mes & Dynamique du C\u0153ur",
      description: "Analyse la reliance entre deux \xEAtres : votre \xE9tat, celui de votre partenaire et le destin partag\xE9.",
      positions: [{
        title: "Votre \xC9tat Int\xE9rieur / Attente",
        shortLabel: "Vous",
        description: "Vos sentiments r\xE9els, d\xE9sirs profonds et intentions dans ce lien."
      }, {
        title: "Le Lien F\xE9d\xE9rateur / \xC9nergie Commune",
        shortLabel: "Le Lien",
        description: "Le creuset alchimique et l'apprentissage commun."
      }, {
        title: "\xC9tat & Posture du Partenaire",
        shortLabel: "L'Autre",
        description: "Ressentis, dispositions d'esprit et projections vers vous."
      }, {
        title: "Perspective Partag\xE9e / Destin\xE9e",
        shortLabel: "Futur",
        description: "Vers quelle maturation cette rencontre sacr\xE9e vous m\xE8ne."
      }]
    }
  },
  ru: {
    tageskarte: {
      name: "\u041A\u0430\u0440\u0442\u0430 \u0434\u043D\u044F",
      subtitle: "\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u044B\u0439 \u0438\u043C\u043F\u0443\u043B\u044C\u0441 \u0438 \u043E\u0441\u043E\u0437\u043D\u0430\u043D\u043D\u043E\u0441\u0442\u044C",
      description: "\u0412\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442 \u043E\u0434\u043D\u0443 \u043A\u0430\u0440\u0442\u0443 \u043A\u0430\u043A \u044D\u043D\u0435\u0440\u0433\u0435\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440 \u043D\u0430 \u0434\u0435\u043D\u044C. \u0418\u0434\u0435\u0430\u043B\u044C\u043D\u043E \u0434\u043B\u044F \u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u043E\u0437\u0430\u0440\u0435\u043D\u0438\u044F.",
      positions: [{
        title: "\u0418\u043C\u043F\u0443\u043B\u044C\u0441 \u0434\u043D\u044F",
        shortLabel: "\u0424\u043E\u043A\u0443\u0441 \u0434\u043D\u044F",
        description: "\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u0442\u0435\u043C\u0430, \u044D\u043D\u0435\u0440\u0433\u0438\u044F \u0438\u043B\u0438 \u0443\u0440\u043E\u043A, \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0430\u044E\u0449\u0438\u0439 \u0432\u0430\u0441 \u0441\u0435\u0433\u043E\u0434\u043D\u044F."
      }]
    },
    drei_karten: {
      name: "\u0420\u0430\u0441\u043A\u043B\u0430\u0434 \u043D\u0430 3 \u043A\u0430\u0440\u0442\u044B",
      subtitle: "\u0412\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F \u043B\u0438\u043D\u0438\u044F \u0438\u043B\u0438 \u0441\u0438\u0442\u0443\u0430\u0446\u0438\u044F \u0438 \u0441\u043E\u0432\u0435\u0442",
      description: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0430\u0441\u043A\u043B\u0430\u0434. \u041E\u0441\u0432\u0435\u0449\u0430\u0435\u0442 \u0440\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u0432\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0438\u043B\u0438 \u043F\u0440\u043E\u044F\u0441\u043D\u044F\u0435\u0442 \u0441\u0438\u0442\u0443\u0430\u0446\u0438\u044E \u0441 \u043F\u0440\u0435\u0433\u0440\u0430\u0434\u043E\u0439 \u0438 \u0441\u043E\u0432\u0435\u0442\u043E\u043C.",
      positions: [{
        title: "\u041F\u0440\u043E\u0448\u043B\u043E\u0435 / \u0418\u0441\u0442\u043E\u043A\u0438",
        shortLabel: "\u0412\u0447\u0435\u0440\u0430",
        description: "\u041F\u0440\u0435\u0436\u043D\u0438\u0435 \u0432\u043B\u0438\u044F\u043D\u0438\u044F, \u0432\u044B\u0437\u0432\u0430\u0432\u0448\u0438\u0435 \u0442\u0435\u043A\u0443\u0449\u0435\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0434\u0435\u043B."
      }, {
        title: "\u041D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0435 / \u0421\u0443\u0442\u044C",
        shortLabel: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F",
        description: "\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430, \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0434\u0435\u043B \u0438 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0437\u0434\u0435\u0441\u044C \u0438 \u0441\u0435\u0439\u0447\u0430\u0441."
      }, {
        title: "\u0411\u0443\u0434\u0443\u0449\u0435\u0435 / \u041F\u0435\u0440\u0441\u043F\u0435\u043A\u0442\u0438\u0432\u0430",
        shortLabel: "\u0417\u0430\u0432\u0442\u0440\u0430",
        description: "\u041F\u0440\u0435\u0434\u0441\u0442\u043E\u044F\u0449\u0435\u0435 \u0440\u0430\u0437\u0432\u0438\u0442\u0438\u0435, \u0441\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u043E\u0442\u0435\u043D\u0446\u0438\u0430\u043B \u0438\u043B\u0438 \u0435\u0441\u0442\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0448\u0430\u0433."
      }]
    },
    vier_karten: {
      name: "\u0420\u0430\u0441\u043A\u043B\u0430\u0434 \u043D\u0430 4 \u043A\u0430\u0440\u0442\u044B",
      subtitle: "\u041A\u043E\u043C\u043F\u0430\u0441 / \u041A\u0440\u0435\u0441\u0442 \u0440\u0435\u0448\u0435\u043D\u0438\u0439",
      description: "\u0414\u0430\u0435\u0442 \u044F\u0441\u043D\u0443\u044E \u043E\u0440\u0438\u0435\u043D\u0442\u0430\u0446\u0438\u044E \u043F\u0440\u0438 \u0432\u044B\u0431\u043E\u0440\u0435. \u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0442\u0435\u043C\u0443, \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0435\u0440\u0435\u0436\u0435\u043D\u0438\u0435, \u0441\u043E\u0432\u0435\u0442 \u0438 \u0446\u0435\u043B\u044C.",
      positions: [{
        title: "\u041A\u043B\u044E\u0447\u0435\u0432\u0430\u044F \u0442\u0435\u043C\u0430",
        shortLabel: "1. \u0422\u0435\u043C\u0430",
        description: "\u0421\u0443\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441\u0430 \u0438\u043B\u0438 \u0442\u0435\u043A\u0443\u0449\u0435\u0433\u043E \u0436\u0438\u0437\u043D\u0435\u043D\u043D\u043E\u0433\u043E \u044D\u0442\u0430\u043F\u0430."
      }, {
        title: "\u0427\u0435\u0433\u043E \u0438\u0437\u0431\u0435\u0433\u0430\u0442\u044C",
        shortLabel: "2. \u041B\u043E\u0432\u0443\u0448\u043A\u0430",
        description: "\u0418\u043B\u043B\u044E\u0437\u0438\u0438, \u0441\u043E\u0431\u043B\u0430\u0437\u043D\u044B \u0438\u043B\u0438 \u0432\u0440\u0435\u0434\u043D\u044B\u0435 \u043F\u0430\u0442\u0442\u0435\u0440\u043D\u044B \u043F\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u044F."
      }, {
        title: "\u0427\u0442\u043E \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u043D\u044F\u0442\u044C / \u0421\u043E\u0432\u0435\u0442",
        shortLabel: "3. \u0421\u043E\u0432\u0435\u0442",
        description: "\u0421\u043E\u0437\u0438\u0434\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0434\u0445\u043E\u0434 \u0438\u043B\u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u043F\u0440\u043E\u0434\u0432\u0438\u043D\u0435\u0442 \u0432\u0430\u0441."
      }, {
        title: "\u041A \u0447\u0435\u043C\u0443 \u0432\u0435\u0434\u0435\u0442 \u043F\u0443\u0442\u044C",
        shortLabel: "4. \u0418\u0442\u043E\u0433",
        description: "\u0414\u043E\u043B\u0433\u043E\u0441\u0440\u043E\u0447\u043D\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u044F \u0441\u043E\u0432\u0435\u0442\u0443."
      }]
    },
    sieben_karten: {
      name: "\u0420\u0430\u0441\u043A\u043B\u0430\u0434 \u041F\u043E\u0434\u043A\u043E\u0432\u0430 (7 \u043A\u0430\u0440\u0442)",
      subtitle: "\u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u043E\u0431\u0437\u043E\u0440 \u0441\u0443\u0434\u044C\u0431\u044B",
      description: "\u041C\u0430\u0441\u0448\u0442\u0430\u0431\u043D\u044B\u0439 \u0440\u0430\u0441\u043A\u043B\u0430\u0434 \u0434\u043B\u044F \u0441\u043B\u043E\u0436\u043D\u044B\u0445 \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432, \u043B\u0438\u0447\u043D\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438 \u0438 \u0443\u0440\u043E\u043A\u043E\u0432 \u0441\u0443\u0434\u044C\u0431\u044B.",
      positions: [{
        title: "\u0412\u043B\u0438\u044F\u043D\u0438\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E",
        shortLabel: "1. \u041F\u0440\u043E\u0448\u043B\u043E\u0435",
        description: "\u041D\u0435\u0434\u0430\u0432\u043D\u0438\u0435 \u0441\u043E\u0431\u044B\u0442\u0438\u044F, \u044D\u0445\u043E \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u0432\u0441\u0435 \u0435\u0449\u0435 \u0437\u0432\u0443\u0447\u0438\u0442."
      }, {
        title: "\u0422\u0435\u043A\u0443\u0449\u0435\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435",
        shortLabel: "2. \u041D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0435",
        description: "\u042D\u043D\u0435\u0440\u0433\u0435\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0438 \u043E\u0441\u043E\u0437\u043D\u0430\u043D\u043D\u043E\u0435 \u0432\u043E\u0441\u043F\u0440\u0438\u044F\u0442\u0438\u0435."
      }, {
        title: "\u0421\u043A\u0440\u044B\u0442\u044B\u0435 \u0432\u043B\u0438\u044F\u043D\u0438\u044F",
        shortLabel: "3. \u0422\u0430\u0439\u043D\u043E\u0435",
        description: "\u041F\u043E\u0434\u0441\u043E\u0437\u043D\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0438\u043C\u043F\u0443\u043B\u044C\u0441\u044B, \u0441\u0442\u0440\u0430\u0445\u0438 \u0438\u043B\u0438 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u0444\u0430\u043A\u0442\u043E\u0440\u044B."
      }, {
        title: "\u041F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u044B\u0439 \u043F\u0443\u043D\u043A\u0442 / \u041F\u0440\u0435\u0433\u0440\u0430\u0434\u0430",
        shortLabel: "4. \u041F\u0435\u0440\u0435\u043B\u043E\u043C",
        description: "\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0432\u044B\u0437\u043E\u0432, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E \u043F\u0440\u0435\u043E\u0434\u043E\u043B\u0435\u0442\u044C."
      }, {
        title: "\u0412\u043D\u0435\u0448\u043D\u0435\u0435 \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0435",
        shortLabel: "5. \u0421\u0440\u0435\u0434\u0430",
        description: "\u041E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 \u043E\u043A\u0440\u0443\u0436\u0430\u044E\u0449\u0438\u0445 \u0438 \u0432\u043D\u0435\u0448\u043D\u0438\u0435 \u043E\u0431\u0441\u0442\u043E\u044F\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430."
      }, {
        title: "\u041D\u0430\u0434\u0435\u0436\u0434\u044B \u0438 \u0441\u0442\u0440\u0430\u0445\u0438",
        shortLabel: "6. \u041F\u0441\u0438\u0445\u0438\u043A\u0430",
        description: "\u0413\u043B\u0443\u0431\u0438\u043D\u043D\u044B\u0435 \u044D\u043C\u043E\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F \u0438 \u0431\u043B\u043E\u043A\u0438."
      }, {
        title: "\u041A\u043E\u043D\u0435\u0447\u043D\u044B\u0439 \u0438\u0442\u043E\u0433 / \u0421\u0438\u043D\u0442\u0435\u0437",
        shortLabel: "7. \u0418\u0441\u0445\u043E\u0434",
        description: "\u0415\u0441\u0442\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043F\u0443\u0442\u0438 \u043F\u0440\u0438 \u0442\u0435\u043A\u0443\u0449\u0435\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u043E\u0441\u043E\u0437\u043D\u0430\u043D\u043D\u043E\u0441\u0442\u0438."
      }]
    },
    liebes_beziehung: {
      name: "\u0420\u0430\u0441\u043A\u043B\u0430\u0434 \u043D\u0430 \u043B\u044E\u0431\u043E\u0432\u044C \u0438 \u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F",
      subtitle: "\u0421\u0432\u044F\u0437\u044C \u0434\u0443\u0448 \u0438 \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430 \u0441\u043E\u044E\u0437\u0430",
      description: "\u0418\u0441\u0441\u043B\u0435\u0434\u0443\u0435\u0442 \u044D\u043D\u0435\u0440\u0433\u0435\u0442\u0438\u0447\u0435\u0441\u043A\u0443\u044E \u0441\u0432\u044F\u0437\u044C \u043C\u0435\u0436\u0434\u0443 \u043F\u0430\u0440\u0442\u043D\u0435\u0440\u0430\u043C\u0438: \u0432\u0430\u0448\u0438 \u0447\u0443\u0432\u0441\u0442\u0432\u0430, \u043F\u043E\u0437\u0438\u0446\u0438\u044F \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u0438\u043A\u0430 \u0438 \u0431\u0443\u0434\u0443\u0449\u0435\u0435 \u0441\u043E\u044E\u0437\u0430.",
      positions: [{
        title: "\u0412\u0430\u0448\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0438 \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F",
        shortLabel: "\u0412\u044B",
        description: "\u0412\u0430\u0448\u0438 \u0438\u0441\u0442\u0438\u043D\u043D\u044B\u0435 \u0447\u0443\u0432\u0441\u0442\u0432\u0430, \u0436\u0435\u043B\u0430\u043D\u0438\u044F \u0438 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043D\u0430\u043C\u0435\u0440\u0435\u043D\u0438\u044F."
      }, {
        title: "\u0421\u0432\u044F\u0437\u0443\u044E\u0449\u0430\u044F \u043D\u0438\u0442\u044C / \u041E\u0431\u0449\u0430\u044F \u044D\u043D\u0435\u0440\u0433\u0438\u044F",
        shortLabel: "\u0421\u0432\u044F\u0437\u044C",
        description: "\u0422\u043E\u0447\u043A\u0430 \u0430\u043B\u0445\u0438\u043C\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u0432\u0441\u0442\u0440\u0435\u0447\u0438 \u0438 \u0441\u043E\u0432\u043C\u0435\u0441\u0442\u043D\u044B\u0439 \u0434\u0443\u0445\u043E\u0432\u043D\u044B\u0439 \u0443\u0440\u043E\u043A."
      }, {
        title: "\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0438 \u043C\u044B\u0441\u043B\u0438 \u043F\u0430\u0440\u0442\u043D\u0435\u0440\u0430",
        shortLabel: "\u041F\u0430\u0440\u0442\u043D\u0435\u0440",
        description: "\u0427\u0443\u0432\u0441\u0442\u0432\u0430, \u043D\u0430\u0441\u0442\u0440\u043E\u0439 \u0438 \u043F\u0440\u043E\u0435\u043A\u0446\u0438\u0438 \u043F\u0430\u0440\u0442\u043D\u0435\u0440\u0430 \u043D\u0430 \u0432\u0430\u0441."
      }, {
        title: "\u0421\u043E\u0432\u043C\u0435\u0441\u0442\u043D\u043E\u0435 \u0431\u0443\u0434\u0443\u0449\u0435\u0435 / \u0421\u0443\u0434\u044C\u0431\u0430",
        shortLabel: "\u0411\u0443\u0434\u0443\u0449\u0435\u0435",
        description: "\u041A \u043A\u0430\u043A\u043E\u043C\u0443 \u0440\u0430\u0437\u0432\u0438\u0442\u0438\u044E \u0438 \u0441\u043E\u0437\u0440\u0435\u0432\u0430\u043D\u0438\u044E \u0432\u0435\u0434\u0435\u0442 \u044D\u0442\u043E\u0442 \u0441\u043E\u044E\u0437."
      }]
    }
  },
  tr: {
    tageskarte: {
      name: "G\xFCn\xFCn Kart\u0131",
      subtitle: "G\xFCnl\xFCk \u0130lham ve Odak",
      description: "G\xFCn\xFCn\xFCz i\xE7in rehber niteli\u011Finde tek bir kart \xE7eker. Sabah fark\u0131ndal\u0131\u011F\u0131 i\xE7in idealdir.",
      positions: [{
        title: "G\xFCn\xFCn \u0130lham\u0131",
        shortLabel: "G\xFCn\xFCn Oda\u011F\u0131",
        description: "Bug\xFCn size e\u015Flik eden ana tema, enerji veya ruhsal ders."
      }]
    },
    drei_karten: {
      name: "\xDC\xE7 Kart A\xE7\u0131l\u0131m\u0131",
      subtitle: "Zaman \xC7izelgesi ya da Durum ve \xD6\u011F\xFCt",
      description: "Tarotun klasi\u011Fi. Zaman ak\u0131\u015F\u0131n\u0131 ayd\u0131nlat\u0131r ya da engeller ve tavsiyelerle durumu netle\u015Ftirir.",
      positions: [{
        title: "Ge\xE7mi\u015F / Temel",
        shortLabel: "D\xFCn",
        description: "Mevcut duruma yol a\xE7an ge\xE7mi\u015F etkiler ve deneyimler."
      }, {
        title: "\u015Eimdi / Ana Konu",
        shortLabel: "Bug\xFCn",
        description: "\u015Eimdiki dinamikler ve an\u0131n getirdi\u011Fi duygusal ger\xE7eklik."
      }, {
        title: "Gelecek / Perspektif",
        shortLabel: "Yar\u0131n",
        description: "Olas\u0131 geli\u015Fmeler, beliren potansiyel veya bir sonraki ad\u0131m."
      }]
    },
    vier_karten: {
      name: "D\xF6rt Kart A\xE7\u0131l\u0131m\u0131",
      subtitle: "Pusula / Karar Ha\xE7\u0131",
      description: "Karar anlar\u0131nda net y\xF6n verir. Konu, uyar\u0131, tavsiye ve hedefi g\xF6sterir.",
      positions: [{
        title: "Ana Konu",
        shortLabel: "1. Konu",
        description: "Meselenin \xF6z\xFC ya da ya\u015Fam d\xF6ng\xFCn\xFCz\xFCn ana temas\u0131."
      }, {
        title: "Ka\xE7\u0131n\u0131lmas\u0131 Gereken",
        shortLabel: "2. Uyar\u0131",
        description: "Tuzaklar, yan\u0131lsamalar ya da zarar verebilecek tutumlar."
      }, {
        title: "Yap\u0131lmas\u0131 Gereken / Tavsiye",
        shortLabel: "3. Tavsiye",
        description: "Sizi ileriye ta\u015F\u0131yacak yap\u0131c\u0131 tutum ve eylem."
      }, {
        title: "Yolun Gitti\u011Fi Yer / Sonu\xE7",
        shortLabel: "4. Hedef",
        description: "Tavsiyeye uyuldu\u011Funda ortaya \xE7\u0131kacak uzun vadeli sonu\xE7."
      }]
    },
    sieben_karten: {
      name: "Yedi Kart Nal\u0131",
      subtitle: "Derin Ya\u015Fam Tablosu",
      description: "Karma\u015F\u0131k sorular, d\xF6n\xFC\u015F\xFCm ve kader d\xF6ng\xFCleri i\xE7in kapsaml\u0131 a\xE7\u0131l\u0131m.",
      positions: [{
        title: "Ge\xE7mi\u015Fin Etkisi",
        shortLabel: "1. Ge\xE7mi\u015F",
        description: "Hala yank\u0131s\u0131 s\xFCren yak\u0131n ge\xE7mi\u015F etkileri."
      }, {
        title: "\u015Eimdiki Durum",
        shortLabel: "2. \u015Eimdi",
        description: "Mevcut enerjiniz ve bilin\xE7li alg\u0131n\u0131z."
      }, {
        title: "Gizli Etkenler",
        shortLabel: "3. Gizli",
        description: "Bilin\xE7d\u0131\u015F\u0131 ak\u0131nt\u0131lar, bast\u0131r\u0131lm\u0131\u015F korkular ve g\xF6r\xFCnmeyenler."
      }, {
        title: "D\xF6n\xFCm Noktas\u0131 / Engel",
        shortLabel: "4. D\xF6n\xFCm",
        description: "A\u015F\u0131lmas\u0131 gereken temel s\u0131nav."
      }, {
        title: "D\u0131\u015F \xC7evre",
        shortLabel: "5. \xC7evre",
        description: "Ba\u015Fkalar\u0131n\u0131n tutumu ve d\u0131\u015Fsal ko\u015Fullar."
      }, {
        title: "Umutlar ve Korkular",
        shortLabel: "6. Ruh Hali",
        description: "\u0130\xE7sel beklentileriniz ya da gizli blokajlar."
      }, {
        title: "Nihai Sonu\xE7 / Sentez",
        shortLabel: "7. Sonu\xE7",
        description: "\u015Eimdiki fark\u0131ndal\u0131kla ula\u015F\u0131lan do\u011Fal sonu\xE7."
      }]
    },
    liebes_beziehung: {
      name: "A\u015Fk ve \u0130li\u015Fki A\xE7\u0131l\u0131m\u0131",
      subtitle: "Ruh Ba\u011F\u0131 ve \u0130li\u015Fki Dinamikleri",
      description: "\u0130ki ruh aras\u0131ndaki enerjiyi inceler: sizin durumunuz, partnerin duru\u015Fu ve ortak kader.",
      positions: [{
        title: "\u0130\xE7sel Durumunuz ve Beklentiniz",
        shortLabel: "Sen",
        description: "\u0130li\u015Fkideki ger\xE7ek duygular\u0131n\u0131z ve niyetleriniz."
      }, {
        title: "Ba\u011Flay\u0131c\u0131 Enerji / Ortak Ders",
        shortLabel: "Ba\u011F",
        description: "\u0130ki insan\u0131 bulu\u015Fturan kimya ve ruhsal \xF6\u011Frenim."
      }, {
        title: "Partnerin Durumu ve Yakla\u015F\u0131m\u0131",
        shortLabel: "Partner",
        description: "Kar\u015F\u0131 taraf\u0131n size y\xF6nelik hisleri ve bak\u0131\u015F a\xE7\u0131s\u0131."
      }, {
        title: "Gelecek ve Ortak Kader",
        shortLabel: "Gelecek",
        description: "Bu ili\u015Fkinin ruhsal olarak ta\u015F\u0131d\u0131\u011F\u0131 nihai olgunluk."
      }]
    }
  },
  zh: {
    tageskarte: {
      name: "\u6BCF\u65E5\u4E00\u724C",
      subtitle: "\u6BCF\u65E5\u80FD\u91CF\u542F\u793A\u4E0E\u89C9\u5BDF",
      description: "\u62BD\u53D6\u4E00\u5F20\u724C\u4F5C\u4E3A\u5F53\u5929\u7684\u80FD\u91CF\u6307\u5F15\uFF0C\u7279\u522B\u9002\u5408\u6E05\u6668\u5524\u9192\u7075\u611F\u4E0E\u4E13\u6CE8\u3002",
      positions: [{
        title: "\u4ECA\u65E5\u542F\u793A",
        shortLabel: "\u4ECA\u65E5\u7126\u70B9",
        description: "\u4F34\u968F\u4F60\u4ECA\u5929\u7684\u6838\u5FC3\u8BAE\u9898\u3001\u80FD\u91CF\u6D41\u52A8\u6216\u7CBE\u795E\u8BFE\u9898\u3002"
      }]
    },
    drei_karten: {
      name: "\u4E09\u724C\u65F6\u95F4\u6D41\u724C\u9635",
      subtitle: "\u8FC7\u53BB\xB7\u73B0\u5728\xB7\u672A\u6765 \u6216 \u72B6\u51B5\u4E0E\u5EFA\u8BAE",
      description: "\u5854\u7F57\u7ECF\u5178\u724C\u9635\uFF0C\u6E05\u6670\u5C55\u73B0\u65F6\u95F4\u8109\u7EDC\u6216\u5256\u6790\u5F53\u4E0B\u56F0\u5883\u4E0E\u884C\u52A8\u5EFA\u8BAE\u3002",
      positions: [{
        title: "\u8FC7\u53BB / \u8D77\u56E0\u80CC\u666F",
        shortLabel: "\u6628\u65E5",
        description: "\u5BFC\u81F4\u5F53\u524D\u5C40\u9762\u7684\u5F80\u6614\u5F71\u54CD\u3001\u7ECF\u9A8C\u4E0E\u6839\u6E90\u3002"
      }, {
        title: "\u73B0\u5728 / \u6838\u5FC3\u8BAE\u9898",
        shortLabel: "\u4ECA\u65E5",
        description: "\u5F53\u4E0B\u7684\u5185\u5728\u72B6\u6001\u3001\u73B0\u5B9E\u6311\u6218\u4EE5\u53CA\u6B64\u65F6\u6B64\u5730\u7684\u80FD\u91CF\u573A\u3002"
      }, {
        title: "\u672A\u6765 / \u53D1\u5C55\u8FDC\u666F",
        shortLabel: "\u660E\u65E5",
        description: "\u53EF\u9884\u89C1\u7684\u53D1\u5C55\u8D8B\u52BF\u3001\u6F5C\u5728\u53EF\u80FD\u6216\u4E0B\u4E00\u6B65\u81EA\u7136\u7ED3\u679C\u3002"
      }]
    },
    vier_karten: {
      name: "\u56DB\u724C\u6307\u5F15\u5341\u5B57\u724C\u9635",
      subtitle: "\u4EBA\u751F\u7F57\u76D8 / \u6289\u62E9\u5341\u5B57",
      description: "\u5728\u9762\u4E34\u6289\u62E9\u6216\u56F0\u60D1\u65F6\u63D0\u4F9B\u6E05\u6670\u65B9\u5411\uFF1A\u63ED\u793A\u4E3B\u9898\u3001\u8BEF\u533A\u3001\u884C\u52A8\u5EFA\u8BAE\u4E0E\u957F\u8FDC\u76EE\u6807\u3002",
      positions: [{
        title: "\u6838\u5FC3\u4E3B\u9898",
        shortLabel: "1. \u4E3B\u9898",
        description: "\u5F53\u524D\u4EBA\u751F\u9636\u6BB5\u6216\u95EE\u9898\u7684\u672C\u8D28\u6838\u5FC3\u6240\u5728\u3002"
      }, {
        title: "\u5E94\u907F\u514D\u7684\u9677\u9631",
        shortLabel: "2. \u8B66\u793A",
        description: "\u53EF\u80FD\u4EA7\u751F\u963B\u788D\u7684\u5E7B\u8C61\u3001\u6267\u5FF5\u6216\u4E0D\u5229\u884C\u4E3A\u6A21\u5F0F\u3002"
      }, {
        title: "\u5E94\u91C7\u53D6\u7684\u884C\u52A8 / \u5EFA\u8BAE",
        shortLabel: "3. \u5EFA\u8BAE",
        description: "\u80FD\u52A9\u4F60\u7A81\u7834\u74F6\u9888\u7684\u79EF\u6781\u5FC3\u6001\u4E0E\u5177\u4F53\u5B9E\u8DF5\u3002"
      }, {
        title: "\u901A\u5F80\u7684\u7ED3\u679C / \u613F\u666F",
        shortLabel: "4. \u76EE\u6807",
        description: "\u8DF5\u884C\u5EFA\u8BAE\u540E\u5C06\u81EA\u7136\u663E\u73B0\u7684\u957F\u8FDC\u6536\u83B7\u3002"
      }]
    },
    sieben_karten: {
      name: "\u4E03\u724C\u9A6C\u8E44\u94C1\u6DF1\u5EA6\u724C\u9635",
      subtitle: "\u547D\u8FD0\u5168\u666F\u900F\u89C6",
      description: "\u9002\u7528\u4E8E\u590D\u6742\u4EBA\u751F\u8BAE\u9898\u3001\u5185\u5728\u8715\u53D8\u4E0E\u547D\u8FD0\u89C4\u5F8B\u7684\u5168\u9762\u6DF1\u9083\u63A2\u67E5\u3002",
      positions: [{
        title: "\u8FC7\u53BB\u9057\u5B58\u7684\u5F71\u54CD",
        shortLabel: "1. \u5F80\u6614",
        description: "\u4ECD\u5728\u4EA7\u751F\u4F59\u6CE2\u7684\u8FD1\u671F\u4E8B\u4EF6\u4E0E\u5FC3\u7406\u70D9\u5370\u3002"
      }, {
        title: "\u5F53\u4E0B\u7684\u771F\u5B9E\u5904\u5883",
        shortLabel: "2. \u73B0\u51B5",
        description: "\u76EE\u524D\u7684\u80FD\u91CF\u72B6\u6001\u53CA\u6E05\u9192\u7684\u663E\u610F\u8BC6\u8BA4\u77E5\u3002"
      }, {
        title: "\u6F5C\u85CF\u7684\u9690\u6027\u529B\u91CF",
        shortLabel: "3. \u9690\u79D8",
        description: "\u6F5C\u610F\u8BC6\u6F5C\u6D41\u3001\u6DF1\u5C42\u6050\u60E7\u6216\u672A\u88AB\u89C9\u5BDF\u7684\u5BA2\u89C2\u53D8\u91CF\u3002"
      }, {
        title: "\u8F6C\u6298\u70B9 / \u6838\u5FC3\u5173\u5361",
        shortLabel: "4. \u5173\u53E3",
        description: "\u5FC5\u987B\u8DE8\u8D8A\u6216\u70BC\u5316\u7684\u6838\u5FC3\u6311\u6218\u3002"
      }, {
        title: "\u5916\u90E8\u4EBA\u9645\u4E0E\u73AF\u5883",
        shortLabel: "5. \u73AF\u5883",
        description: "\u4ED6\u4EBA\u5BF9\u4F60\u7684\u6001\u5EA6\u4EE5\u53CA\u5916\u5728\u5BA2\u89C2\u6761\u4EF6\u3002"
      }, {
        title: "\u5E0C\u671B\u4E0E\u5185\u5FC3\u6050\u60E7",
        shortLabel: "6. \u5FC3\u667A",
        description: "\u6700\u771F\u5B9E\u7684\u60C5\u611F\u671F\u76FC\u6216\u81EA\u6211\u53D7\u9650\u7684\u5361\u70B9\u3002"
      }, {
        title: "\u6700\u7EC8\u8D70\u5411 / \u7EFC\u5408\u679C\u62A5",
        shortLabel: "7. \u5F52\u5BBF",
        description: "\u4EE5\u5F53\u524D\u8BA4\u77E5\u4E0E\u80FD\u91CF\u81EA\u7136\u6C47\u805A\u7684\u7EC8\u5C40\u3002"
      }]
    },
    liebes_beziehung: {
      name: "\u7075\u9B42\u4F34\u4FA3\u4E0E\u53CC\u4EBA\u5173\u7CFB\u724C\u9635",
      subtitle: "\u7075\u9B42\u8054\u7ED3\u4E0E\u60C5\u611F\u70BC\u91D1",
      description: "\u6DF1\u5165\u5206\u6790\u4E24\u9897\u5FC3\u7075\u4E4B\u95F4\u7684\u80FD\u91CF\u573A\uFF1A\u4F60\u7684\u6001\u5EA6\u3001\u4F34\u4FA3\u7684\u5FC3\u5883\u4E0E\u5171\u540C\u547D\u8FD0\u3002",
      positions: [{
        title: "\u4F60\u7684\u5185\u5FC3\u72B6\u6001\u4E0E\u671F\u76FC",
        shortLabel: "\u4F60",
        description: "\u4F60\u5728\u8FD9\u6BB5\u5173\u7CFB\u4E2D\u771F\u5B9E\u7684\u611F\u53D7\u3001\u6E34\u671B\u4E0E\u6F5C\u85CF\u610F\u56FE\u3002"
      }, {
        title: "\u8054\u7ED3\u7684\u7EBD\u5E26 / \u5171\u540C\u80FD\u91CF",
        shortLabel: "\u7EBD\u5E26",
        description: "\u4E24\u9897\u7075\u9B42\u76F8\u9047\u7684\u70BC\u91D1\u4EA4\u6C47\u70B9\u4E0E\u5171\u540C\u6210\u957F\u529F\u8BFE\u3002"
      }, {
        title: "\u5BF9\u65B9\u7684\u5FC3\u6001\u4E0E\u6001\u5EA6",
        shortLabel: "\u5BF9\u65B9",
        description: "\u4F34\u4FA3\u5185\u5FC3\u7684\u8D77\u4F0F\u3001\u5BF9\u4F60\u7684\u6295\u5C04\u4EE5\u53CA\u771F\u5B9E\u60C5\u611F\u3002"
      }, {
        title: "\u5171\u540C\u7684\u672A\u6765\u8FDC\u666F / \u547D\u8FD0\u5BBF\u547D",
        shortLabel: "\u672A\u6765",
        description: "\u8FD9\u6BB5\u795E\u5723\u4EA4\u6C47\u5C06\u628A\u5F7C\u6B64\u5F15\u5411\u4F55\u79CD\u7075\u9B42\u6210\u719F\u4E4B\u5883\u3002"
      }]
    }
  },
  ja: {
    tageskarte: {
      name: "\u30C7\u30A4\u30EA\u30FC\u30AB\u30FC\u30C9",
      subtitle: "\u65E5\u3005\u306E\u30A4\u30F3\u30B9\u30D4\u30EC\u30FC\u30B7\u30E7\u30F3\u3068\u7126\u70B9",
      description: "\u4E00\u65E5\u306E\u5C0E\u304D\u3068\u306A\u308B\u30A8\u30CD\u30EB\u30AE\u30FC\u3092\u5F15\u304D\u307E\u3059\u3002\u671D\u306E\u7791\u60F3\u3084\u6C17\u4ED8\u304D\u306B\u6700\u9069\u3067\u3059\u3002",
      positions: [{
        title: "\u672C\u65E5\u306E\u30A4\u30F3\u30D1\u30EB\u30B9",
        shortLabel: "\u4ECA\u65E5\u306E\u7126\u70B9",
        description: "\u4ECA\u65E5\u4E00\u65E5\u3092\u53F8\u308B\u4E2D\u5FC3\u7684\u30C6\u30FC\u30DE\u3001\u30A8\u30CD\u30EB\u30AE\u30FC\u3001\u307E\u305F\u306F\u9B42\u306E\u5B66\u3073\u3002"
      }]
    },
    drei_karten: {
      name: "\u30B9\u30EA\u30FC\u30AB\u30FC\u30C9\uFF083\u679A\u5F15\u304D\uFF09",
      subtitle: "\u904E\u53BB\u30FB\u73FE\u5728\u30FB\u672A\u6765 \u307E\u305F\u306F \u72B6\u6CC1\u3068\u52A9\u8A00",
      description: "\u30BF\u30ED\u30C3\u30C8\u306E\u4F1D\u7D71\u7684\u30B9\u30D7\u30EC\u30C3\u30C9\u3002\u6642\u9593\u8EF8\u306E\u5C55\u958B\u3084\u3001\u969C\u5BB3\u3068\u52A9\u8A00\u3092\u660E\u78BA\u306B\u793A\u3057\u307E\u3059\u3002",
      positions: [{
        title: "\u904E\u53BB / \u80CC\u666F\u30FB\u8981\u56E0",
        shortLabel: "\u6628\u65E5",
        description: "\u73FE\u5728\u306E\u72B6\u6CC1\u3092\u3082\u305F\u3089\u3057\u305F\u904E\u53BB\u306E\u5F71\u97FF\u3068\u7D4C\u9A13\u3002"
      }, {
        title: "\u73FE\u5728 / \u6838\u5FC3\u306E\u30C6\u30FC\u30DE",
        shortLabel: "\u4ECA\u65E5",
        description: "\u73FE\u5728\u306E\u30C0\u30A4\u30CA\u30DF\u30AF\u30B9\u3001\u73FE\u72B6\u306E\u611F\u60C5\u3084\u610F\u8B58\u306E\u3042\u308A\u65B9\u3002"
      }, {
        title: "\u672A\u6765 / \u5C55\u671B\u3068\u53EF\u80FD\u6027",
        shortLabel: "\u660E\u65E5",
        description: "\u4E88\u6E2C\u3055\u308C\u308B\u5C55\u958B\u3001\u6F5C\u5728\u7684\u306A\u53EF\u80FD\u6027\u3001\u307E\u305F\u306F\u6B21\u306E\u4E00\u6B69\u3002"
      }]
    },
    vier_karten: {
      name: "\u30D5\u30A9\u30FC\u30AB\u30FC\u30C9\uFF084\u679A\u5F15\u304D\uFF09",
      subtitle: "\u4EBA\u751F\u306E\u7F85\u91DD\u76E4 / \u6C7A\u65AD\u306E\u30AF\u30ED\u30B9",
      description: "\u5C90\u8DEF\u306B\u7ACB\u3063\u305F\u6642\u306B\u660E\u78BA\u306A\u65B9\u5411\u6027\u3092\u793A\u3057\u307E\u3059\u3002\u30C6\u30FC\u30DE\u3001\u8B66\u544A\u3001\u52A9\u8A00\u3001\u5230\u9054\u70B9\u3002",
      positions: [{
        title: "\u4E2D\u6838\u306E\u30C6\u30FC\u30DE",
        shortLabel: "1. \u30C6\u30FC\u30DE",
        description: "\u73FE\u5728\u76F4\u9762\u3057\u3066\u3044\u308B\u554F\u3044\u306E\u672C\u8CEA\u3002"
      }, {
        title: "\u907F\u3051\u308B\u3079\u304D\u3053\u3068",
        shortLabel: "2. \u8B66\u544A",
        description: "\u9665\u308A\u3084\u3059\u3044\u7F60\u3001\u5E7B\u60F3\u3001\u3042\u308B\u3044\u306F\u6709\u5BB3\u306A\u57F7\u7740\u3002"
      }, {
        title: "\u70BA\u3059\u3079\u304D\u3053\u3068 / \u52A9\u8A00",
        shortLabel: "3. \u52A9\u8A00",
        description: "\u524D\u9032\u3092\u4FC3\u3059\u5EFA\u8A2D\u7684\u306A\u614B\u5EA6\u3084\u5177\u4F53\u7684\u306A\u884C\u52D5\u3002"
      }, {
        title: "\u5230\u9054\u3059\u308B\u672A\u6765 / \u76EE\u7684\u5730",
        shortLabel: "4. \u76EE\u6A19",
        description: "\u52A9\u8A00\u306B\u5F93\u3046\u3053\u3068\u3067\u5F97\u3089\u308C\u308B\u9577\u671F\u7684\u306A\u679C\u5B9F\u3002"
      }]
    },
    sieben_karten: {
      name: "\u30DB\u30FC\u30B9\u30B7\u30E5\u30FC\uFF087\u679A\u5F15\u304D\uFF09",
      subtitle: "\u6DF1\u5C64\u306E\u5168\u4F53\u5C55\u671B",
      description: "\u8907\u96D1\u306A\u4EBA\u751F\u306E\u554F\u3044\u3001\u5185\u9762\u306E\u5909\u5BB9\u3001\u904B\u547D\u306E\u30D1\u30BF\u30FC\u30F3\u3092\u8AAD\u307F\u89E3\u304F\u6DF1\u9060\u306A\u30B9\u30D7\u30EC\u30C3\u30C9\u3002",
      positions: [{
        title: "\u904E\u53BB\u306E\u5F71\u97FF",
        shortLabel: "1. \u904E\u53BB",
        description: "\u3044\u307E\u3060\u5F71\u97FF\u3092\u53CA\u307C\u3057\u3066\u3044\u308B\u8FD1\u3044\u904E\u53BB\u306E\u4F59\u6CE2\u3002"
      }, {
        title: "\u73FE\u5728\u306E\u72B6\u6CC1",
        shortLabel: "2. \u73FE\u5728",
        description: "\u73FE\u5728\u306E\u30A8\u30CD\u30EB\u30AE\u30FC\u72B6\u614B\u3068\u9855\u5728\u610F\u8B58\u3067\u306E\u8A8D\u8B58\u3002"
      }, {
        title: "\u96A0\u3055\u308C\u305F\u5F71\u97FF",
        shortLabel: "3. \u6F5C\u5728\u610F\u8B58",
        description: "\u7121\u610F\u8B58\u306E\u6D41\u308C\u3001\u6050\u308C\u3001\u307E\u305F\u306F\u76EE\u306B\u898B\u3048\u306A\u3044\u8981\u56E0\u3002"
      }, {
        title: "\u8EE2\u63DB\u70B9 / \u969C\u5BB3",
        shortLabel: "4. \u5C90\u8DEF",
        description: "\u4E57\u308A\u8D8A\u3048\u308B\u3079\u304D\u4E2D\u6838\u7684\u306A\u8A66\u7DF4\u3002"
      }, {
        title: "\u5468\u56F2\u306E\u74B0\u5883",
        shortLabel: "5. \u74B0\u5883",
        description: "\u5468\u56F2\u306E\u4EBA\u3005\u306E\u59FF\u52E2\u3084\u5916\u90E8\u306E\u5BA2\u89B3\u7684\u72B6\u6CC1\u3002"
      }, {
        title: "\u5E0C\u671B\u3068\u6050\u308C",
        shortLabel: "6. \u5FC3\u60C5",
        description: "\u5FC3\u306E\u5965\u5E95\u306B\u3042\u308B\u671F\u5F85\u3084\u7121\u610F\u8B58\u306E\u30D6\u30ED\u30C3\u30AF\u3002"
      }, {
        title: "\u6700\u7D42\u7D50\u679C / \u7D71\u5408",
        shortLabel: "7. \u7D50\u672B",
        description: "\u73FE\u5728\u306E\u610F\u8B58\u3068\u884C\u52D5\u304C\u81EA\u7136\u306B\u3082\u305F\u3089\u3059\u672A\u6765\u306E\u7D50\u5B9F\u3002"
      }]
    },
    liebes_beziehung: {
      name: "\u611B\u3068\u7D46\u306E\u30B9\u30D7\u30EC\u30C3\u30C9",
      subtitle: "\u9B42\u306E\u5171\u9CF4\u3068\u30D1\u30FC\u30C8\u30CA\u30FC\u30B7\u30C3\u30D7",
      description: "\u4E8C\u3064\u306E\u9B42\u306E\u9593\u306B\u6D41\u308C\u308B\u30A8\u30CD\u30EB\u30AE\u30FC\u3092\u8AAD\u307F\u89E3\u304D\u307E\u3059\uFF1A\u3042\u306A\u305F\u3001\u76F8\u624B\u3001\u305D\u3057\u3066\u5171\u901A\u306E\u904B\u547D\u3002",
      positions: [{
        title: "\u3042\u306A\u305F\u306E\u5185\u9762\u30FB\u671F\u5F85",
        shortLabel: "\u3042\u306A\u305F",
        description: "\u3053\u306E\u95A2\u4FC2\u306B\u304A\u3051\u308B\u3042\u306A\u305F\u306E\u771F\u306E\u60F3\u3044\u3001\u9858\u3044\u3001\u610F\u56F3\u3002"
      }, {
        title: "\u7D50\u3073\u3064\u304F\u7D46 / \u5171\u901A\u306E\u30A8\u30CD\u30EB\u30AE\u30FC",
        shortLabel: "\u7D46",
        description: "\u4E8C\u4EBA\u3092\u7D50\u3073\u3064\u3051\u308B\u932C\u91D1\u8853\u7684\u4EA4\u70B9\u3068\u9B42\u306E\u8AB2\u984C\u3002"
      }, {
        title: "\u76F8\u624B\u306E\u72B6\u614B\u30FB\u59FF\u52E2",
        shortLabel: "\u304A\u76F8\u624B",
        description: "\u76F8\u624B\u306E\u3042\u306A\u305F\u306B\u5BFE\u3059\u308B\u611F\u60C5\u3001\u5FC3\u60C5\u3001\u6295\u5F71\u3002"
      }, {
        title: "\u4E8C\u4EBA\u306E\u5C55\u671B / \u904B\u547D\u306E\u5C0E\u304D",
        shortLabel: "\u672A\u6765",
        description: "\u3053\u306E\u795E\u8056\u306A\u7D50\u3073\u3064\u304D\u304C\u3082\u305F\u3089\u3059\u9B42\u306E\u6210\u9577\u3068\u672A\u6765\u3002"
      }]
    }
  }
};
const mC = {
  de: {
    Feuer: "Feuer",
    Wasser: "Wasser",
    Luft: "Luft",
    Erde: "Erde",
    Geist: "Geist"
  },
  en: {
    Feuer: "Fire",
    Wasser: "Water",
    Luft: "Air",
    Erde: "Earth",
    Geist: "Spirit"
  },
  es: {
    Feuer: "Fuego",
    Wasser: "Agua",
    Luft: "Aire",
    Erde: "Tierra",
    Geist: "Esp\xEDritu"
  },
  fr: {
    Feuer: "Feu",
    Wasser: "Eau",
    Luft: "Air",
    Erde: "Terre",
    Geist: "Esprit"
  },
  ru: {
    Feuer: "\u041E\u0433\u043E\u043D\u044C",
    Wasser: "\u0412\u043E\u0434\u0430",
    Luft: "\u0412\u043E\u0437\u0434\u0443\u0445",
    Erde: "\u0417\u0435\u043C\u043B\u044F",
    Geist: "\u0414\u0443\u0445"
  },
  tr: {
    Feuer: "Ate\u015F",
    Wasser: "Su",
    Luft: "Hava",
    Erde: "Toprak",
    Geist: "Ruh"
  },
  zh: {
    Feuer: "\u706B",
    Wasser: "\u6C34",
    Luft: "\u98CE",
    Erde: "\u571F",
    Geist: "\u7075"
  },
  ja: {
    Feuer: "\u706B",
    Wasser: "\u6C34",
    Luft: "\u98A8",
    Erde: "\u5730",
    Geist: "\u970A"
  }
};
const pC = {
  de: {
    wands: "St\xE4be",
    cups: "Kelche",
    swords: "Schwerter",
    disks: "Scheiben"
  },
  en: {
    wands: "Wands",
    cups: "Cups",
    swords: "Swords",
    disks: "Disks"
  },
  es: {
    wands: "Bastos",
    cups: "Copas",
    swords: "Espadas",
    disks: "Discos"
  },
  fr: {
    wands: "B\xE2tons",
    cups: "Coupes",
    swords: "\xC9p\xE9es",
    disks: "Disques"
  },
  ru: {
    wands: "\u0416\u0435\u0437\u043B\u044B",
    cups: "\u0427\u0430\u0448\u0438",
    swords: "\u041C\u0435\u0447\u0438",
    disks: "\u0414\u0438\u0441\u043A\u0438"
  },
  tr: {
    wands: "Asalar",
    cups: "Kupalar",
    swords: "K\u0131l\u0131\xE7lar",
    disks: "Diskler"
  },
  zh: {
    wands: "\u6743\u6756",
    cups: "\u5723\u676F",
    swords: "\u5B9D\u5251",
    disks: "\u5706\u76D8"
  },
  ja: {
    wands: "\u30EF\u30F3\u30C9",
    cups: "\u30AB\u30C3\u30D7",
    swords: "\u30BD\u30FC\u30C9",
    disks: "\u30C7\u30A3\u30B9\u30AF"
  }
};
const a4 = {
  de: {
    "atu-0": {
      name: "Der Narr"
    },
    "atu-1": {
      name: "Der Magier"
    },
    "atu-2": {
      name: "Die Hohepriesterin"
    },
    "atu-3": {
      name: "Die Kaiserin"
    },
    "atu-4": {
      name: "Der Kaiser"
    },
    "atu-5": {
      name: "Der Hierophant"
    },
    "atu-6": {
      name: "Die Liebenden"
    },
    "atu-7": {
      name: "Der Wagen"
    },
    "atu-8": {
      name: "Ausgleichung"
    },
    "atu-9": {
      name: "Der Eremit"
    },
    "atu-10": {
      name: "Gl\xFCcksrad"
    },
    "atu-11": {
      name: "Lust"
    },
    "atu-12": {
      name: "Der Geh\xE4ngte"
    },
    "atu-13": {
      name: "Der Tod"
    },
    "atu-14": {
      name: "Kunst"
    },
    "atu-15": {
      name: "Der Teufel"
    },
    "atu-16": {
      name: "Der Turm"
    },
    "atu-17": {
      name: "Der Stern"
    },
    "atu-18": {
      name: "Der Mond"
    },
    "atu-19": {
      name: "Die Sonne"
    },
    "atu-20": {
      name: "Das \xC4on"
    },
    "atu-21": {
      name: "Das Universum"
    },
    "wands-1": {
      name: "Ass der St\xE4be",
      thothTitle: "Wurzel des Feuers"
    },
    "wands-2": {
      name: "Zwei der St\xE4be",
      thothTitle: "Herrschaft"
    },
    "wands-3": {
      name: "Drei der St\xE4be",
      thothTitle: "Tugend"
    },
    "wands-4": {
      name: "Vier der St\xE4be",
      thothTitle: "Vollendung"
    },
    "wands-5": {
      name: "F\xFCnf der St\xE4be",
      thothTitle: "Streit"
    },
    "wands-6": {
      name: "Sechs der St\xE4be",
      thothTitle: "Sieg"
    },
    "wands-7": {
      name: "Sieben der St\xE4be",
      thothTitle: "Tapferkeit"
    },
    "wands-8": {
      name: "Acht der St\xE4be",
      thothTitle: "Schnelligkeit"
    },
    "wands-9": {
      name: "Neun der St\xE4be",
      thothTitle: "St\xE4rke"
    },
    "wands-10": {
      name: "Zehn der St\xE4be",
      thothTitle: "Unterdr\xFCckung"
    },
    "wands-knight": {
      name: "Ritter der St\xE4be",
      thothTitle: "Feuriger Teil des Feuers"
    },
    "wands-queen": {
      name: "K\xF6nigin der St\xE4be",
      thothTitle: "W\xE4ssriger Teil des Feuers"
    },
    "wands-prince": {
      name: "Prinz der St\xE4be",
      thothTitle: "Luftiger Teil des Feuers"
    },
    "wands-princess": {
      name: "Prinzessin der St\xE4be",
      thothTitle: "Erdiger Teil des Feuers"
    },
    "cups-1": {
      name: "Ass der Kelche",
      thothTitle: "Wurzel des Wassers"
    },
    "cups-2": {
      name: "Zwei der Kelche",
      thothTitle: "Liebe"
    },
    "cups-3": {
      name: "Drei der Kelche",
      thothTitle: "F\xFClle"
    },
    "cups-4": {
      name: "Vier der Kelche",
      thothTitle: "Luxus"
    },
    "cups-5": {
      name: "F\xFCnf der Kelche",
      thothTitle: "Entt\xE4uschung"
    },
    "cups-6": {
      name: "Sechs der Kelche",
      thothTitle: "Freude"
    },
    "cups-7": {
      name: "Sieben der Kelche",
      thothTitle: "Verderbnis"
    },
    "cups-8": {
      name: "Acht der Kelche",
      thothTitle: "Tr\xE4gheit"
    },
    "cups-9": {
      name: "Neun der Kelche",
      thothTitle: "Gl\xFCck"
    },
    "cups-10": {
      name: "Zehn der Kelche",
      thothTitle: "S\xE4ttigung"
    },
    "cups-knight": {
      name: "Ritter der Kelche",
      thothTitle: "Feuriger Teil des Wassers"
    },
    "cups-queen": {
      name: "K\xF6nigin der Kelche",
      thothTitle: "W\xE4ssriger Teil des Wassers"
    },
    "cups-prince": {
      name: "Prinz der Kelche",
      thothTitle: "Luftiger Teil des Wassers"
    },
    "cups-princess": {
      name: "Prinzessin der Kelche",
      thothTitle: "Erdiger Teil des Wassers"
    },
    "swords-1": {
      name: "Ass der Schwerter",
      thothTitle: "Wurzel der Luft"
    },
    "swords-2": {
      name: "Zwei der Schwerter",
      thothTitle: "Frieden"
    },
    "swords-3": {
      name: "Drei der Schwerter",
      thothTitle: "Kummer"
    },
    "swords-4": {
      name: "Vier der Schwerter",
      thothTitle: "Waffenstillstand"
    },
    "swords-5": {
      name: "F\xFCnf der Schwerter",
      thothTitle: "Niederlage"
    },
    "swords-6": {
      name: "Sechs der Schwerter",
      thothTitle: "Wissenschaft"
    },
    "swords-7": {
      name: "Sieben der Schwerter",
      thothTitle: "Vergeblichkeit"
    },
    "swords-8": {
      name: "Acht der Schwerter",
      thothTitle: "Einmischung"
    },
    "swords-9": {
      name: "Neun der Schwerter",
      thothTitle: "Grausamkeit"
    },
    "swords-10": {
      name: "Zehn der Schwerter",
      thothTitle: "Untergang"
    },
    "swords-knight": {
      name: "Ritter der Schwerter",
      thothTitle: "Feuriger Teil der Luft"
    },
    "swords-queen": {
      name: "K\xF6nigin der Schwerter",
      thothTitle: "W\xE4ssriger Teil der Luft"
    },
    "swords-prince": {
      name: "Prinz der Schwerter",
      thothTitle: "Luftiger Teil der Luft"
    },
    "swords-princess": {
      name: "Prinzessin der Schwerter",
      thothTitle: "Erdiger Teil der Luft"
    },
    "disks-1": {
      name: "Ass der Scheiben",
      thothTitle: "Wurzel der Erde"
    },
    "disks-2": {
      name: "Zwei der Scheiben",
      thothTitle: "Wechsel"
    },
    "disks-3": {
      name: "Drei der Scheiben",
      thothTitle: "Werke"
    },
    "disks-4": {
      name: "Vier der Scheiben",
      thothTitle: "Macht"
    },
    "disks-5": {
      name: "F\xFCnf der Scheiben",
      thothTitle: "Sorge"
    },
    "disks-6": {
      name: "Sechs der Scheiben",
      thothTitle: "Erfolg"
    },
    "disks-7": {
      name: "Sieben der Scheiben",
      thothTitle: "Fehlschlag"
    },
    "disks-8": {
      name: "Acht der Scheiben",
      thothTitle: "Umsicht"
    },
    "disks-9": {
      name: "Neun der Scheiben",
      thothTitle: "Gewinn"
    },
    "disks-10": {
      name: "Zehn der Scheiben",
      thothTitle: "Reichtum"
    },
    "disks-knight": {
      name: "Ritter der Scheiben",
      thothTitle: "Feuriger Teil der Erde"
    },
    "disks-queen": {
      name: "K\xF6nigin der Scheiben",
      thothTitle: "W\xE4ssriger Teil der Erde"
    },
    "disks-prince": {
      name: "Prinz der Scheiben",
      thothTitle: "Luftiger Teil der Erde"
    },
    "disks-princess": {
      name: "Prinzessin der Scheiben",
      thothTitle: "Erdiger Teil der Erde"
    }
  },
  en: {
    "atu-0": {
      name: "The Fool"
    },
    "atu-1": {
      name: "The Magus"
    },
    "atu-2": {
      name: "The High Priestess"
    },
    "atu-3": {
      name: "The Empress"
    },
    "atu-4": {
      name: "The Emperor"
    },
    "atu-5": {
      name: "The Hierophant"
    },
    "atu-6": {
      name: "The Lovers"
    },
    "atu-7": {
      name: "The Chariot"
    },
    "atu-8": {
      name: "Adjustment"
    },
    "atu-9": {
      name: "The Hermit"
    },
    "atu-10": {
      name: "Fortune"
    },
    "atu-11": {
      name: "Lust"
    },
    "atu-12": {
      name: "The Hanged Man"
    },
    "atu-13": {
      name: "Death"
    },
    "atu-14": {
      name: "Art"
    },
    "atu-15": {
      name: "The Devil"
    },
    "atu-16": {
      name: "The Tower"
    },
    "atu-17": {
      name: "The Star"
    },
    "atu-18": {
      name: "The Moon"
    },
    "atu-19": {
      name: "The Sun"
    },
    "atu-20": {
      name: "The Aeon"
    },
    "atu-21": {
      name: "The Universe"
    },
    "wands-1": {
      name: "Ace of Wands",
      thothTitle: "Root of Fire"
    },
    "wands-2": {
      name: "Two of Wands",
      thothTitle: "Dominion"
    },
    "wands-3": {
      name: "Three of Wands",
      thothTitle: "Virtue"
    },
    "wands-4": {
      name: "Four of Wands",
      thothTitle: "Completion"
    },
    "wands-5": {
      name: "Five of Wands",
      thothTitle: "Strife"
    },
    "wands-6": {
      name: "Six of Wands",
      thothTitle: "Victory"
    },
    "wands-7": {
      name: "Seven of Wands",
      thothTitle: "Valour"
    },
    "wands-8": {
      name: "Eight of Wands",
      thothTitle: "Swiftness"
    },
    "wands-9": {
      name: "Nine of Wands",
      thothTitle: "Strength"
    },
    "wands-10": {
      name: "Ten of Wands",
      thothTitle: "Oppression"
    },
    "wands-knight": {
      name: "Knight of Wands",
      thothTitle: "Fiery Part of Fire"
    },
    "wands-queen": {
      name: "Queen of Wands",
      thothTitle: "Watery Part of Fire"
    },
    "wands-prince": {
      name: "Prince of Wands",
      thothTitle: "Airy Part of Fire"
    },
    "wands-princess": {
      name: "Princess of Wands",
      thothTitle: "Earthy Part of Fire"
    },
    "cups-1": {
      name: "Ace of Cups",
      thothTitle: "Root of Water"
    },
    "cups-2": {
      name: "Two of Cups",
      thothTitle: "Love"
    },
    "cups-3": {
      name: "Three of Cups",
      thothTitle: "Abundance"
    },
    "cups-4": {
      name: "Four of Cups",
      thothTitle: "Luxury"
    },
    "cups-5": {
      name: "Five of Cups",
      thothTitle: "Disappointment"
    },
    "cups-6": {
      name: "Six of Cups",
      thothTitle: "Pleasure"
    },
    "cups-7": {
      name: "Seven of Cups",
      thothTitle: "Debauch"
    },
    "cups-8": {
      name: "Eight of Cups",
      thothTitle: "Indolence"
    },
    "cups-9": {
      name: "Nine of Cups",
      thothTitle: "Happiness"
    },
    "cups-10": {
      name: "Ten of Cups",
      thothTitle: "Satiety"
    },
    "cups-knight": {
      name: "Knight of Cups",
      thothTitle: "Fiery Part of Water"
    },
    "cups-queen": {
      name: "Queen of Cups",
      thothTitle: "Watery Part of Water"
    },
    "cups-prince": {
      name: "Prince of Cups",
      thothTitle: "Airy Part of Water"
    },
    "cups-princess": {
      name: "Princess of Cups",
      thothTitle: "Earthy Part of Water"
    },
    "swords-1": {
      name: "Ace of Swords",
      thothTitle: "Root of Air"
    },
    "swords-2": {
      name: "Two of Swords",
      thothTitle: "Peace"
    },
    "swords-3": {
      name: "Three of Swords",
      thothTitle: "Sorrow"
    },
    "swords-4": {
      name: "Four of Swords",
      thothTitle: "Truce"
    },
    "swords-5": {
      name: "Five of Swords",
      thothTitle: "Defeat"
    },
    "swords-6": {
      name: "Six of Swords",
      thothTitle: "Science"
    },
    "swords-7": {
      name: "Seven of Swords",
      thothTitle: "Futility"
    },
    "swords-8": {
      name: "Eight of Swords",
      thothTitle: "Interference"
    },
    "swords-9": {
      name: "Nine of Swords",
      thothTitle: "Cruelty"
    },
    "swords-10": {
      name: "Ten of Swords",
      thothTitle: "Ruin"
    },
    "swords-knight": {
      name: "Knight of Swords",
      thothTitle: "Fiery Part of Air"
    },
    "swords-queen": {
      name: "Queen of Swords",
      thothTitle: "Watery Part of Air"
    },
    "swords-prince": {
      name: "Prince of Swords",
      thothTitle: "Airy Part of Air"
    },
    "swords-princess": {
      name: "Princess of Swords",
      thothTitle: "Earthy Part of Air"
    },
    "disks-1": {
      name: "Ace of Disks",
      thothTitle: "Root of Earth"
    },
    "disks-2": {
      name: "Two of Disks",
      thothTitle: "Change"
    },
    "disks-3": {
      name: "Three of Disks",
      thothTitle: "Works"
    },
    "disks-4": {
      name: "Four of Disks",
      thothTitle: "Power"
    },
    "disks-5": {
      name: "Five of Disks",
      thothTitle: "Worry"
    },
    "disks-6": {
      name: "Six of Disks",
      thothTitle: "Success"
    },
    "disks-7": {
      name: "Seven of Disks",
      thothTitle: "Failure"
    },
    "disks-8": {
      name: "Eight of Disks",
      thothTitle: "Prudence"
    },
    "disks-9": {
      name: "Nine of Disks",
      thothTitle: "Gain"
    },
    "disks-10": {
      name: "Ten of Disks",
      thothTitle: "Wealth"
    },
    "disks-knight": {
      name: "Knight of Disks",
      thothTitle: "Fiery Part of Earth"
    },
    "disks-queen": {
      name: "Queen of Disks",
      thothTitle: "Watery Part of Earth"
    },
    "disks-prince": {
      name: "Prince of Disks",
      thothTitle: "Airy Part of Earth"
    },
    "disks-princess": {
      name: "Princess of Disks",
      thothTitle: "Earthy Part of Earth"
    }
  },
  es: {
    "atu-0": {
      name: "El Loco"
    },
    "atu-1": {
      name: "El Mago"
    },
    "atu-2": {
      name: "La Sacerdotisa"
    },
    "atu-3": {
      name: "La Emperatriz"
    },
    "atu-4": {
      name: "El Emperador"
    },
    "atu-5": {
      name: "El Hierofante"
    },
    "atu-6": {
      name: "Los Enamorados"
    },
    "atu-7": {
      name: "El Carro"
    },
    "atu-8": {
      name: "Ajuste"
    },
    "atu-9": {
      name: "El Ermita\xF1o"
    },
    "atu-10": {
      name: "La Fortuna"
    },
    "atu-11": {
      name: "Deseo"
    },
    "atu-12": {
      name: "El Colgado"
    },
    "atu-13": {
      name: "La Muerte"
    },
    "atu-14": {
      name: "Arte"
    },
    "atu-15": {
      name: "El Diablo"
    },
    "atu-16": {
      name: "La Torre"
    },
    "atu-17": {
      name: "La Estrella"
    },
    "atu-18": {
      name: "La Luna"
    },
    "atu-19": {
      name: "El Sol"
    },
    "atu-20": {
      name: "El E\xF3n"
    },
    "atu-21": {
      name: "El Universo"
    },
    "wands-1": {
      name: "As de Bastos",
      thothTitle: "Ra\xEDz del Fuego"
    },
    "wands-2": {
      name: "Dos de Bastos",
      thothTitle: "Dominio"
    },
    "wands-3": {
      name: "Tres de Bastos",
      thothTitle: "Virtud"
    },
    "wands-4": {
      name: "Cuatro de Bastos",
      thothTitle: "Consumaci\xF3n"
    },
    "wands-5": {
      name: "Cinco de Bastos",
      thothTitle: "Lucha"
    },
    "wands-6": {
      name: "Seis de Bastos",
      thothTitle: "Victoria"
    },
    "wands-7": {
      name: "Siete de Bastos",
      thothTitle: "Valor"
    },
    "wands-8": {
      name: "Ocho de Bastos",
      thothTitle: "Rapidez"
    },
    "wands-9": {
      name: "Nueve de Bastos",
      thothTitle: "Fuerza"
    },
    "wands-10": {
      name: "Diez de Bastos",
      thothTitle: "Opresi\xF3n"
    },
    "wands-knight": {
      name: "Caballero de Bastos",
      thothTitle: "Parte \xCDgnea del Fuego"
    },
    "wands-queen": {
      name: "Reina de Bastos",
      thothTitle: "Parte Acu\xE1tica del Fuego"
    },
    "wands-prince": {
      name: "Pr\xEDncipe de Bastos",
      thothTitle: "Parte A\xE9rea del Fuego"
    },
    "wands-princess": {
      name: "Princesa de Bastos",
      thothTitle: "Parte Terrenal del Fuego"
    },
    "cups-1": {
      name: "As de Copas",
      thothTitle: "Ra\xEDz del Agua"
    },
    "cups-2": {
      name: "Dos de Copas",
      thothTitle: "Amor"
    },
    "cups-3": {
      name: "Tres de Copas",
      thothTitle: "Abundancia"
    },
    "cups-4": {
      name: "Cuatro de Copas",
      thothTitle: "Lujo"
    },
    "cups-5": {
      name: "Cinco de Copas",
      thothTitle: "Desilusi\xF3n"
    },
    "cups-6": {
      name: "Seis de Copas",
      thothTitle: "Placer"
    },
    "cups-7": {
      name: "Siete de Copas",
      thothTitle: "Corrupci\xF3n"
    },
    "cups-8": {
      name: "Ocho de Copas",
      thothTitle: "Indolencia"
    },
    "cups-9": {
      name: "Nueve de Copas",
      thothTitle: "Dicha"
    },
    "cups-10": {
      name: "Diez de Copas",
      thothTitle: "Saciedad"
    },
    "cups-knight": {
      name: "Caballero de Copas",
      thothTitle: "Parte \xCDgnea del Agua"
    },
    "cups-queen": {
      name: "Reina de Copas",
      thothTitle: "Parte Acu\xE1tica del Agua"
    },
    "cups-prince": {
      name: "Pr\xEDncipe de Copas",
      thothTitle: "Parte A\xE9rea del Agua"
    },
    "cups-princess": {
      name: "Princesa de Copas",
      thothTitle: "Parte Terrenal del Agua"
    },
    "swords-1": {
      name: "As de Espadas",
      thothTitle: "Ra\xEDz del Aire"
    },
    "swords-2": {
      name: "Dos de Espadas",
      thothTitle: "Paz"
    },
    "swords-3": {
      name: "Tres de Espadas",
      thothTitle: "Pena"
    },
    "swords-4": {
      name: "Cuatro de Espadas",
      thothTitle: "Tregua"
    },
    "swords-5": {
      name: "Cinco de Espadas",
      thothTitle: "Derrota"
    },
    "swords-6": {
      name: "Seis de Espadas",
      thothTitle: "Ciencia"
    },
    "swords-7": {
      name: "Siete de Espadas",
      thothTitle: "Futilidad"
    },
    "swords-8": {
      name: "Ocho de Espadas",
      thothTitle: "Interferencia"
    },
    "swords-9": {
      name: "Nueve de Espadas",
      thothTitle: "Crueldad"
    },
    "swords-10": {
      name: "Diez de Espadas",
      thothTitle: "Ruina"
    },
    "swords-knight": {
      name: "Caballero de Espadas",
      thothTitle: "Parte \xCDgnea del Aire"
    },
    "swords-queen": {
      name: "Reina de Espadas",
      thothTitle: "Parte Acu\xE1tica del Aire"
    },
    "swords-prince": {
      name: "Pr\xEDncipe de Espadas",
      thothTitle: "Parte A\xE9rea del Aire"
    },
    "swords-princess": {
      name: "Princesa de Espadas",
      thothTitle: "Parte Terrenal del Aire"
    },
    "disks-1": {
      name: "As de Discos",
      thothTitle: "Ra\xEDz de la Tierra"
    },
    "disks-2": {
      name: "Dos de Discos",
      thothTitle: "Cambio"
    },
    "disks-3": {
      name: "Tres de Discos",
      thothTitle: "Obras"
    },
    "disks-4": {
      name: "Cuatro de Discos",
      thothTitle: "Poder"
    },
    "disks-5": {
      name: "Cinco de Discos",
      thothTitle: "Preocupaci\xF3n"
    },
    "disks-6": {
      name: "Seis de Discos",
      thothTitle: "\xC9xito"
    },
    "disks-7": {
      name: "Siete de Discos",
      thothTitle: "Fracaso"
    },
    "disks-8": {
      name: "Ocho de Discos",
      thothTitle: "Prudencia"
    },
    "disks-9": {
      name: "Nueve de Discos",
      thothTitle: "Ganancia"
    },
    "disks-10": {
      name: "Diez de Discos",
      thothTitle: "Riqueza"
    },
    "disks-knight": {
      name: "Caballero de Discos",
      thothTitle: "Parte \xCDgnea de la Tierra"
    },
    "disks-queen": {
      name: "Reina de Discos",
      thothTitle: "Parte Acu\xE1tica de la Tierra"
    },
    "disks-prince": {
      name: "Pr\xEDncipe de Discos",
      thothTitle: "Parte A\xE9rea de la Tierra"
    },
    "disks-princess": {
      name: "Princesa de Discos",
      thothTitle: "Parte Terrenal de la Tierra"
    }
  },
  fr: {
    "atu-0": {
      name: "Le Mat"
    },
    "atu-1": {
      name: "Le Mage"
    },
    "atu-2": {
      name: "La Papesse"
    },
    "atu-3": {
      name: "L'Imp\xE9ratrice"
    },
    "atu-4": {
      name: "L'Empereur"
    },
    "atu-5": {
      name: "Le Hi\xE9rophante"
    },
    "atu-6": {
      name: "Les Amoureux"
    },
    "atu-7": {
      name: "Le Chariot"
    },
    "atu-8": {
      name: "Ajustement"
    },
    "atu-9": {
      name: "L'Ermite"
    },
    "atu-10": {
      name: "La Fortune"
    },
    "atu-11": {
      name: "D\xE9sir"
    },
    "atu-12": {
      name: "Le Pendu"
    },
    "atu-13": {
      name: "La Mort"
    },
    "atu-14": {
      name: "L'Art"
    },
    "atu-15": {
      name: "Le Diable"
    },
    "atu-16": {
      name: "La Tour"
    },
    "atu-17": {
      name: "L'\xC9toile"
    },
    "atu-18": {
      name: "La Lune"
    },
    "atu-19": {
      name: "Le Soleil"
    },
    "atu-20": {
      name: "L'\xC9on"
    },
    "atu-21": {
      name: "L'Univers"
    },
    "wands-1": {
      name: "As de B\xE2tons",
      thothTitle: "Racine du Feu"
    },
    "wands-2": {
      name: "Deux de B\xE2tons",
      thothTitle: "Domination"
    },
    "wands-3": {
      name: "Trois de B\xE2tons",
      thothTitle: "Vertu"
    },
    "wands-4": {
      name: "Quatre de B\xE2tons",
      thothTitle: "Ach\xE8vement"
    },
    "wands-5": {
      name: "Cinq de B\xE2tons",
      thothTitle: "Conflit"
    },
    "wands-6": {
      name: "Six de B\xE2tons",
      thothTitle: "Victoire"
    },
    "wands-7": {
      name: "Sept de B\xE2tons",
      thothTitle: "Vaillance"
    },
    "wands-8": {
      name: "Huit de B\xE2tons",
      thothTitle: "C\xE9l\xE9rit\xE9"
    },
    "wands-9": {
      name: "Neuf de B\xE2tons",
      thothTitle: "Force"
    },
    "wands-10": {
      name: "Dix de B\xE2tons",
      thothTitle: "Oppression"
    },
    "wands-knight": {
      name: "Chevalier de B\xE2tons",
      thothTitle: "Part Ign\xE9e du Feu"
    },
    "wands-queen": {
      name: "Reine de B\xE2tons",
      thothTitle: "Part Aqueuse du Feu"
    },
    "wands-prince": {
      name: "Prince de B\xE2tons",
      thothTitle: "Part A\xE9rienne du Feu"
    },
    "wands-princess": {
      name: "Princesse de B\xE2tons",
      thothTitle: "Part Terrestre du Feu"
    },
    "cups-1": {
      name: "As de Coupes",
      thothTitle: "Racine de l'Eau"
    },
    "cups-2": {
      name: "Deux de Coupes",
      thothTitle: "Amour"
    },
    "cups-3": {
      name: "Trois de Coupes",
      thothTitle: "Abondance"
    },
    "cups-4": {
      name: "Quatre de Coupes",
      thothTitle: "Luxe"
    },
    "cups-5": {
      name: "Cinq de Coupes",
      thothTitle: "D\xE9ception"
    },
    "cups-6": {
      name: "Six de Coupes",
      thothTitle: "Plaisir"
    },
    "cups-7": {
      name: "Sept de Coupes",
      thothTitle: "D\xE9bauche"
    },
    "cups-8": {
      name: "Huit de Coupes",
      thothTitle: "Indolence"
    },
    "cups-9": {
      name: "Neuf de Coupes",
      thothTitle: "Bonheur"
    },
    "cups-10": {
      name: "Dix de Coupes",
      thothTitle: "Sati\xE9t\xE9"
    },
    "cups-knight": {
      name: "Chevalier de Coupes",
      thothTitle: "Part Ign\xE9e de l'Eau"
    },
    "cups-queen": {
      name: "Reine de Coupes",
      thothTitle: "Part Aqueuse de l'Eau"
    },
    "cups-prince": {
      name: "Prince de Coupes",
      thothTitle: "Part A\xE9rienne de l'Eau"
    },
    "cups-princess": {
      name: "Princesse de Coupes",
      thothTitle: "Part Terrestre de l'Eau"
    },
    "swords-1": {
      name: "As d'\xC9p\xE9es",
      thothTitle: "Racine de l'Air"
    },
    "swords-2": {
      name: "Deux d'\xC9p\xE9es",
      thothTitle: "Paix"
    },
    "swords-3": {
      name: "Trois d'\xC9p\xE9es",
      thothTitle: "Chagrin"
    },
    "swords-4": {
      name: "Quatre d'\xC9p\xE9es",
      thothTitle: "Tr\xEAve"
    },
    "swords-5": {
      name: "Cinq d'\xC9p\xE9es",
      thothTitle: "D\xE9faite"
    },
    "swords-6": {
      name: "Six d'\xC9p\xE9es",
      thothTitle: "Science"
    },
    "swords-7": {
      name: "Sept d'\xC9p\xE9es",
      thothTitle: "Futilit\xE9"
    },
    "swords-8": {
      name: "Huit d'\xC9p\xE9es",
      thothTitle: "Ing\xE9rence"
    },
    "swords-9": {
      name: "Neuf d'\xC9p\xE9es",
      thothTitle: "Cruaut\xE9"
    },
    "swords-10": {
      name: "Dix d'\xC9p\xE9es",
      thothTitle: "Ruine"
    },
    "swords-knight": {
      name: "Chevalier d'\xC9p\xE9es",
      thothTitle: "Part Ign\xE9e de l'Air"
    },
    "swords-queen": {
      name: "Reine d'\xC9p\xE9es",
      thothTitle: "Part Aqueuse de l'Air"
    },
    "swords-prince": {
      name: "Prince d'\xC9p\xE9es",
      thothTitle: "Part A\xE9rienne de l'Air"
    },
    "swords-princess": {
      name: "Princesse d'\xC9p\xE9es",
      thothTitle: "Part Terrestre de l'Air"
    },
    "disks-1": {
      name: "As de Disques",
      thothTitle: "Racine de la Terre"
    },
    "disks-2": {
      name: "Deux de Disques",
      thothTitle: "Changement"
    },
    "disks-3": {
      name: "Trois de Disques",
      thothTitle: "Travaux"
    },
    "disks-4": {
      name: "Quatre de Disques",
      thothTitle: "Pouvoir"
    },
    "disks-5": {
      name: "Cinq de Disques",
      thothTitle: "Inqui\xE9tude"
    },
    "disks-6": {
      name: "Six de Disques",
      thothTitle: "Succ\xE8s"
    },
    "disks-7": {
      name: "Sept de Disques",
      thothTitle: "\xC9chec"
    },
    "disks-8": {
      name: "Huit de Disques",
      thothTitle: "Prudence"
    },
    "disks-9": {
      name: "Neuf de Disques",
      thothTitle: "Gain"
    },
    "disks-10": {
      name: "Dix de Disques",
      thothTitle: "Richesse"
    },
    "disks-knight": {
      name: "Chevalier de Disques",
      thothTitle: "Part Ign\xE9e de la Terre"
    },
    "disks-queen": {
      name: "Reine de Disques",
      thothTitle: "Part Aqueuse de la Terre"
    },
    "disks-prince": {
      name: "Prince de Disques",
      thothTitle: "Part A\xE9rienne de la Terre"
    },
    "disks-princess": {
      name: "Princesse de Disques",
      thothTitle: "Part Terrestre de la Terre"
    }
  },
  ru: {
    "atu-0": {
      name: "\u0414\u0443\u0440\u0430\u043A"
    },
    "atu-1": {
      name: "\u041C\u0430\u0433"
    },
    "atu-2": {
      name: "\u0412\u0435\u0440\u0445\u043E\u0432\u043D\u0430\u044F \u0416\u0440\u0438\u0446\u0430"
    },
    "atu-3": {
      name: "\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u0430"
    },
    "atu-4": {
      name: "\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440"
    },
    "atu-5": {
      name: "\u0418\u0435\u0440\u043E\u0444\u0430\u043D\u0442"
    },
    "atu-6": {
      name: "\u0412\u043B\u044E\u0431\u043B\u0435\u043D\u043D\u044B\u0435"
    },
    "atu-7": {
      name: "\u041A\u043E\u043B\u0435\u0441\u043D\u0438\u0446\u0430"
    },
    "atu-8": {
      name: "\u0420\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435"
    },
    "atu-9": {
      name: "\u041E\u0442\u0448\u0435\u043B\u044C\u043D\u0438\u043A"
    },
    "atu-10": {
      name: "\u0424\u043E\u0440\u0442\u0443\u043D\u0430"
    },
    "atu-11": {
      name: "\u0412\u043E\u0436\u0434\u0435\u043B\u0435\u043D\u0438\u0435"
    },
    "atu-12": {
      name: "\u041F\u043E\u0432\u0435\u0448\u0435\u043D\u043D\u044B\u0439"
    },
    "atu-13": {
      name: "\u0421\u043C\u0435\u0440\u0442\u044C"
    },
    "atu-14": {
      name: "\u0418\u0441\u043A\u0443\u0441\u0441\u0442\u0432\u043E"
    },
    "atu-15": {
      name: "\u0414\u044C\u044F\u0432\u043E\u043B"
    },
    "atu-16": {
      name: "\u0411\u0430\u0448\u043D\u044F"
    },
    "atu-17": {
      name: "\u0417\u0432\u0435\u0437\u0434\u0430"
    },
    "atu-18": {
      name: "\u041B\u0443\u043D\u0430"
    },
    "atu-19": {
      name: "\u0421\u043E\u043B\u043D\u0446\u0435"
    },
    "atu-20": {
      name: "\u042D\u043E\u043D"
    },
    "atu-21": {
      name: "\u0412\u0441\u0435\u043B\u0435\u043D\u043D\u0430\u044F"
    },
    "wands-1": {
      name: "\u0422\u0443\u0437 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u041A\u043E\u0440\u0435\u043D\u044C \u041E\u0433\u043D\u044F"
    },
    "wands-2": {
      name: "\u0414\u0432\u043E\u0439\u043A\u0430 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u0412\u043B\u0430\u0441\u0442\u044C"
    },
    "wands-3": {
      name: "\u0422\u0440\u043E\u0439\u043A\u0430 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u0414\u043E\u0431\u0440\u043E\u0434\u0435\u0442\u0435\u043B\u044C"
    },
    "wands-4": {
      name: "\u0427\u0435\u0442\u0432\u0435\u0440\u043A\u0430 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u0435"
    },
    "wands-5": {
      name: "\u041F\u044F\u0442\u0435\u0440\u043A\u0430 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u0411\u043E\u0440\u044C\u0431\u0430"
    },
    "wands-6": {
      name: "\u0428\u0435\u0441\u0442\u0435\u0440\u043A\u0430 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u041F\u043E\u0431\u0435\u0434\u0430"
    },
    "wands-7": {
      name: "\u0421\u0435\u043C\u0435\u0440\u043A\u0430 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u0414\u043E\u0431\u043B\u0435\u0441\u0442\u044C"
    },
    "wands-8": {
      name: "\u0412\u043E\u0441\u044C\u043C\u0435\u0440\u043A\u0430 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u0411\u044B\u0441\u0442\u0440\u043E\u0442\u0430"
    },
    "wands-9": {
      name: "\u0414\u0435\u0432\u044F\u0442\u043A\u0430 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u0421\u0438\u043B\u0430"
    },
    "wands-10": {
      name: "\u0414\u0435\u0441\u044F\u0442\u043A\u0430 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u0423\u0433\u043D\u0435\u0442\u0435\u043D\u0438\u0435"
    },
    "wands-knight": {
      name: "\u0420\u044B\u0446\u0430\u0440\u044C \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u041E\u0433\u043D\u044F"
    },
    "wands-queen": {
      name: "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0430 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u0412\u043E\u0434\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u041E\u0433\u043D\u044F"
    },
    "wands-prince": {
      name: "\u041F\u0440\u0438\u043D\u0446 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u041E\u0433\u043D\u044F"
    },
    "wands-princess": {
      name: "\u041F\u0440\u0438\u043D\u0446\u0435\u0441\u0441\u0430 \u0416\u0435\u0437\u043B\u043E\u0432",
      thothTitle: "\u0417\u0435\u043C\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u041E\u0433\u043D\u044F"
    },
    "cups-1": {
      name: "\u0422\u0443\u0437 \u0427\u0430\u0448",
      thothTitle: "\u041A\u043E\u0440\u0435\u043D\u044C \u0412\u043E\u0434\u044B"
    },
    "cups-2": {
      name: "\u0414\u0432\u043E\u0439\u043A\u0430 \u0427\u0430\u0448",
      thothTitle: "\u041B\u044E\u0431\u043E\u0432\u044C"
    },
    "cups-3": {
      name: "\u0422\u0440\u043E\u0439\u043A\u0430 \u0427\u0430\u0448",
      thothTitle: "\u0418\u0437\u043E\u0431\u0438\u043B\u0438\u0435"
    },
    "cups-4": {
      name: "\u0427\u0435\u0442\u0432\u0435\u0440\u043A\u0430 \u0427\u0430\u0448",
      thothTitle: "\u0420\u043E\u0441\u043A\u043E\u0448\u044C"
    },
    "cups-5": {
      name: "\u041F\u044F\u0442\u0435\u0440\u043A\u0430 \u0427\u0430\u0448",
      thothTitle: "\u0420\u0430\u0437\u043E\u0447\u0430\u0440\u043E\u0432\u0430\u043D\u0438\u0435"
    },
    "cups-6": {
      name: "\u0428\u0435\u0441\u0442\u0435\u0440\u043A\u0430 \u0427\u0430\u0448",
      thothTitle: "\u0423\u0434\u043E\u0432\u043E\u043B\u044C\u0441\u0442\u0432\u0438\u0435"
    },
    "cups-7": {
      name: "\u0421\u0435\u043C\u0435\u0440\u043A\u0430 \u0427\u0430\u0448",
      thothTitle: "\u0420\u0430\u0441\u043F\u0443\u0442\u0441\u0442\u0432\u043E"
    },
    "cups-8": {
      name: "\u0412\u043E\u0441\u044C\u043C\u0435\u0440\u043A\u0430 \u0427\u0430\u0448",
      thothTitle: "\u041F\u0440\u0430\u0437\u0434\u043D\u043E\u0441\u0442\u044C"
    },
    "cups-9": {
      name: "\u0414\u0435\u0432\u044F\u0442\u043A\u0430 \u0427\u0430\u0448",
      thothTitle: "\u0421\u0447\u0430\u0441\u0442\u044C\u0435"
    },
    "cups-10": {
      name: "\u0414\u0435\u0441\u044F\u0442\u043A\u0430 \u0427\u0430\u0448",
      thothTitle: "\u041F\u0440\u0435\u0441\u044B\u0449\u0435\u043D\u0438\u0435"
    },
    "cups-knight": {
      name: "\u0420\u044B\u0446\u0430\u0440\u044C \u0427\u0430\u0448",
      thothTitle: "\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0412\u043E\u0434\u044B"
    },
    "cups-queen": {
      name: "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0430 \u0427\u0430\u0448",
      thothTitle: "\u0412\u043E\u0434\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0412\u043E\u0434\u044B"
    },
    "cups-prince": {
      name: "\u041F\u0440\u0438\u043D\u0446 \u0427\u0430\u0448",
      thothTitle: "\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0412\u043E\u0434\u044B"
    },
    "cups-princess": {
      name: "\u041F\u0440\u0438\u043D\u0446\u0435\u0441\u0441\u0430 \u0427\u0430\u0448",
      thothTitle: "\u0417\u0435\u043C\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0412\u043E\u0434\u044B"
    },
    "swords-1": {
      name: "\u0422\u0443\u0437 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u041A\u043E\u0440\u0435\u043D\u044C \u0412\u043E\u0437\u0434\u0443\u0445\u0430"
    },
    "swords-2": {
      name: "\u0414\u0432\u043E\u0439\u043A\u0430 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u041C\u0438\u0440"
    },
    "swords-3": {
      name: "\u0422\u0440\u043E\u0439\u043A\u0430 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u0421\u043A\u043E\u0440\u0431\u044C"
    },
    "swords-4": {
      name: "\u0427\u0435\u0442\u0432\u0435\u0440\u043A\u0430 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u041F\u0435\u0440\u0435\u043C\u0438\u0440\u0438\u0435"
    },
    "swords-5": {
      name: "\u041F\u044F\u0442\u0435\u0440\u043A\u0430 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435"
    },
    "swords-6": {
      name: "\u0428\u0435\u0441\u0442\u0435\u0440\u043A\u0430 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u041D\u0430\u0443\u043A\u0430"
    },
    "swords-7": {
      name: "\u0421\u0435\u043C\u0435\u0440\u043A\u0430 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u0422\u0449\u0435\u0442\u043D\u043E\u0441\u0442\u044C"
    },
    "swords-8": {
      name: "\u0412\u043E\u0441\u044C\u043C\u0435\u0440\u043A\u0430 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u0412\u043C\u0435\u0448\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E"
    },
    "swords-9": {
      name: "\u0414\u0435\u0432\u044F\u0442\u043A\u0430 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u0416\u0435\u0441\u0442\u043E\u043A\u043E\u0441\u0442\u044C"
    },
    "swords-10": {
      name: "\u0414\u0435\u0441\u044F\u0442\u043A\u0430 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u041A\u0440\u0430\u0445"
    },
    "swords-knight": {
      name: "\u0420\u044B\u0446\u0430\u0440\u044C \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0412\u043E\u0437\u0434\u0443\u0445\u0430"
    },
    "swords-queen": {
      name: "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0430 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u0412\u043E\u0434\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0412\u043E\u0437\u0434\u0443\u0445\u0430"
    },
    "swords-prince": {
      name: "\u041F\u0440\u0438\u043D\u0446 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0412\u043E\u0437\u0434\u0443\u0445\u0430"
    },
    "swords-princess": {
      name: "\u041F\u0440\u0438\u043D\u0446\u0435\u0441\u0441\u0430 \u041C\u0435\u0447\u0435\u0439",
      thothTitle: "\u0417\u0435\u043C\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0412\u043E\u0437\u0434\u0443\u0445\u0430"
    },
    "disks-1": {
      name: "\u0422\u0443\u0437 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u041A\u043E\u0440\u0435\u043D\u044C \u0417\u0435\u043C\u043B\u0438"
    },
    "disks-2": {
      name: "\u0414\u0432\u043E\u0439\u043A\u0430 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u041F\u0435\u0440\u0435\u043C\u0435\u043D\u0430"
    },
    "disks-3": {
      name: "\u0422\u0440\u043E\u0439\u043A\u0430 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u0422\u0440\u0443\u0434\u044B"
    },
    "disks-4": {
      name: "\u0427\u0435\u0442\u0432\u0435\u0440\u043A\u0430 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u0412\u043B\u0430\u0441\u0442\u044C"
    },
    "disks-5": {
      name: "\u041F\u044F\u0442\u0435\u0440\u043A\u0430 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u0422\u0440\u0435\u0432\u043E\u0433\u0430"
    },
    "disks-6": {
      name: "\u0428\u0435\u0441\u0442\u0435\u0440\u043A\u0430 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u0423\u0441\u043F\u0435\u0445"
    },
    "disks-7": {
      name: "\u0421\u0435\u043C\u0435\u0440\u043A\u0430 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u041D\u0435\u0443\u0434\u0430\u0447\u0430"
    },
    "disks-8": {
      name: "\u0412\u043E\u0441\u044C\u043C\u0435\u0440\u043A\u0430 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u041E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C"
    },
    "disks-9": {
      name: "\u0414\u0435\u0432\u044F\u0442\u043A\u0430 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u041F\u0440\u0438\u0431\u044B\u043B\u044C"
    },
    "disks-10": {
      name: "\u0414\u0435\u0441\u044F\u0442\u043A\u0430 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u0411\u043E\u0433\u0430\u0442\u0441\u0442\u0432\u043E"
    },
    "disks-knight": {
      name: "\u0420\u044B\u0446\u0430\u0440\u044C \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0417\u0435\u043C\u043B\u0438"
    },
    "disks-queen": {
      name: "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0430 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u0412\u043E\u0434\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0417\u0435\u043C\u043B\u0438"
    },
    "disks-prince": {
      name: "\u041F\u0440\u0438\u043D\u0446 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0417\u0435\u043C\u043B\u0438"
    },
    "disks-princess": {
      name: "\u041F\u0440\u0438\u043D\u0446\u0435\u0441\u0441\u0430 \u0414\u0438\u0441\u043A\u043E\u0432",
      thothTitle: "\u0417\u0435\u043C\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u0417\u0435\u043C\u043B\u0438"
    }
  },
  tr: {
    "atu-0": {
      name: "Mecnun"
    },
    "atu-1": {
      name: "B\xFCy\xFCc\xFC"
    },
    "atu-2": {
      name: "Ba\u015Frahibe"
    },
    "atu-3": {
      name: "\u0130mparatori\xE7e"
    },
    "atu-4": {
      name: "\u0130mparator"
    },
    "atu-5": {
      name: "Aziz"
    },
    "atu-6": {
      name: "\xC2\u015F\u0131klar"
    },
    "atu-7": {
      name: "Sava\u015F Arabas\u0131"
    },
    "atu-8": {
      name: "Dengeleme"
    },
    "atu-9": {
      name: "Ermi\u015F"
    },
    "atu-10": {
      name: "Kader \xC7ark\u0131"
    },
    "atu-11": {
      name: "Arzu"
    },
    "atu-12": {
      name: "As\u0131lm\u0131\u015F Adam"
    },
    "atu-13": {
      name: "\xD6l\xFCm"
    },
    "atu-14": {
      name: "Sanat"
    },
    "atu-15": {
      name: "\u015Eeytan"
    },
    "atu-16": {
      name: "Y\u0131k\u0131lan Kule"
    },
    "atu-17": {
      name: "Y\u0131ld\u0131z"
    },
    "atu-18": {
      name: "Ay"
    },
    "atu-19": {
      name: "G\xFCne\u015F"
    },
    "atu-20": {
      name: "\xC7a\u011F"
    },
    "atu-21": {
      name: "Evren"
    },
    "wands-1": {
      name: "Asa As\u0131",
      thothTitle: "Ate\u015Fin K\xF6k\xFC"
    },
    "wands-2": {
      name: "Asa \u0130kilisi",
      thothTitle: "H\xFCk\xFCmranl\u0131k"
    },
    "wands-3": {
      name: "Asa \xDC\xE7l\xFCs\xFC",
      thothTitle: "Erdem"
    },
    "wands-4": {
      name: "Asa D\xF6rtl\xFCs\xFC",
      thothTitle: "Tamamlanma"
    },
    "wands-5": {
      name: "Asa Be\u015Flisi",
      thothTitle: "\xC7eki\u015Fme"
    },
    "wands-6": {
      name: "Asa Alt\u0131l\u0131s\u0131",
      thothTitle: "Zafer"
    },
    "wands-7": {
      name: "Asa Yedilisi",
      thothTitle: "Cesaret"
    },
    "wands-8": {
      name: "Asa Sekizlisi",
      thothTitle: "S\xFCrat"
    },
    "wands-9": {
      name: "Asa Dokuzlusu",
      thothTitle: "G\xFC\xE7"
    },
    "wands-10": {
      name: "Asa Onlusu",
      thothTitle: "Bask\u0131"
    },
    "wands-knight": {
      name: "Asa \u015E\xF6valyesi",
      thothTitle: "Ate\u015Fin Ate\u015Fli Y\xF6n\xFC"
    },
    "wands-queen": {
      name: "Asa Krali\xE7esi",
      thothTitle: "Ate\u015Fin Sulu Y\xF6n\xFC"
    },
    "wands-prince": {
      name: "Asa Prensi",
      thothTitle: "Ate\u015Fin Havai Y\xF6n\xFC"
    },
    "wands-princess": {
      name: "Asa Prensesi",
      thothTitle: "Ate\u015Fin Topraks\u0131 Y\xF6n\xFC"
    },
    "cups-1": {
      name: "Kupa As\u0131",
      thothTitle: "Suyun K\xF6k\xFC"
    },
    "cups-2": {
      name: "Kupa \u0130kilisi",
      thothTitle: "A\u015Fk"
    },
    "cups-3": {
      name: "Kupa \xDC\xE7l\xFCs\xFC",
      thothTitle: "Bolluk"
    },
    "cups-4": {
      name: "Kupa D\xF6rtl\xFCs\xFC",
      thothTitle: "L\xFCks"
    },
    "cups-5": {
      name: "Kupa Be\u015Flisi",
      thothTitle: "Hayal K\u0131r\u0131kl\u0131\u011F\u0131"
    },
    "cups-6": {
      name: "Kupa Alt\u0131l\u0131s\u0131",
      thothTitle: "Zevk"
    },
    "cups-7": {
      name: "Kupa Yedilisi",
      thothTitle: "Sefahat"
    },
    "cups-8": {
      name: "Kupa Sekizlisi",
      thothTitle: "Uyu\u015Fukluk"
    },
    "cups-9": {
      name: "Kupa Dokuzlusu",
      thothTitle: "Mutluluk"
    },
    "cups-10": {
      name: "Kupa Onlusu",
      thothTitle: "Doygunluk"
    },
    "cups-knight": {
      name: "Kupa \u015E\xF6valyesi",
      thothTitle: "Suyun Ate\u015Fli Y\xF6n\xFC"
    },
    "cups-queen": {
      name: "Kupa Krali\xE7esi",
      thothTitle: "Suyun Sulu Y\xF6n\xFC"
    },
    "cups-prince": {
      name: "Kupa Prensi",
      thothTitle: "Suyun Havai Y\xF6n\xFC"
    },
    "cups-princess": {
      name: "Kupa Prensesi",
      thothTitle: "Suyun Topraks\u0131 Y\xF6n\xFC"
    },
    "swords-1": {
      name: "K\u0131l\u0131\xE7 As\u0131",
      thothTitle: "Havan\u0131n K\xF6k\xFC"
    },
    "swords-2": {
      name: "K\u0131l\u0131\xE7 \u0130kilisi",
      thothTitle: "Bar\u0131\u015F"
    },
    "swords-3": {
      name: "K\u0131l\u0131\xE7 \xDC\xE7l\xFCs\xFC",
      thothTitle: "Keder"
    },
    "swords-4": {
      name: "K\u0131l\u0131\xE7 D\xF6rtl\xFCs\xFC",
      thothTitle: "Ate\u015Fkes"
    },
    "swords-5": {
      name: "K\u0131l\u0131\xE7 Be\u015Flisi",
      thothTitle: "Yenilgi"
    },
    "swords-6": {
      name: "K\u0131l\u0131\xE7 Alt\u0131l\u0131s\u0131",
      thothTitle: "Bilim"
    },
    "swords-7": {
      name: "K\u0131l\u0131\xE7 Yedilisi",
      thothTitle: "Nafilelik"
    },
    "swords-8": {
      name: "K\u0131l\u0131\xE7 Sekizlisi",
      thothTitle: "M\xFCdahale"
    },
    "swords-9": {
      name: "K\u0131l\u0131\xE7 Dokuzlusu",
      thothTitle: "Zul\xFCm"
    },
    "swords-10": {
      name: "K\u0131l\u0131\xE7 Onlusu",
      thothTitle: "Y\u0131k\u0131m"
    },
    "swords-knight": {
      name: "K\u0131l\u0131\xE7 \u015E\xF6valyesi",
      thothTitle: "Havan\u0131n Ate\u015Fli Y\xF6n\xFC"
    },
    "swords-queen": {
      name: "K\u0131l\u0131\xE7 Krali\xE7esi",
      thothTitle: "Havan\u0131n Sulu Y\xF6n\xFC"
    },
    "swords-prince": {
      name: "K\u0131l\u0131\xE7 Prensi",
      thothTitle: "Havan\u0131n Havai Y\xF6n\xFC"
    },
    "swords-princess": {
      name: "K\u0131l\u0131\xE7 Prensesi",
      thothTitle: "Havan\u0131n Topraks\u0131 Y\xF6n\xFC"
    },
    "disks-1": {
      name: "Disk As\u0131",
      thothTitle: "Topra\u011F\u0131n K\xF6k\xFC"
    },
    "disks-2": {
      name: "Disk \u0130kilisi",
      thothTitle: "De\u011Fi\u015Fim"
    },
    "disks-3": {
      name: "Disk \xDC\xE7l\xFCs\xFC",
      thothTitle: "Eserler"
    },
    "disks-4": {
      name: "Disk D\xF6rtl\xFCs\xFC",
      thothTitle: "G\xFC\xE7"
    },
    "disks-5": {
      name: "Disk Be\u015Flisi",
      thothTitle: "Kayg\u0131"
    },
    "disks-6": {
      name: "Disk Alt\u0131l\u0131s\u0131",
      thothTitle: "Ba\u015Far\u0131"
    },
    "disks-7": {
      name: "Disk Yedilisi",
      thothTitle: "Ba\u015Far\u0131s\u0131zl\u0131k"
    },
    "disks-8": {
      name: "Disk Sekizlisi",
      thothTitle: "\u0130htiyat"
    },
    "disks-9": {
      name: "Disk Dokuzlusu",
      thothTitle: "Kazan\xE7"
    },
    "disks-10": {
      name: "Disk Onlusu",
      thothTitle: "Zenginlik"
    },
    "disks-knight": {
      name: "Disk \u015E\xF6valyesi",
      thothTitle: "Topra\u011F\u0131n Ate\u015Fli Y\xF6n\xFC"
    },
    "disks-queen": {
      name: "Disk Krali\xE7esi",
      thothTitle: "Topra\u011F\u0131n Sulu Y\xF6n\xFC"
    },
    "disks-prince": {
      name: "Disk Prensi",
      thothTitle: "Topra\u011F\u0131n Havai Y\xF6n\xFC"
    },
    "disks-princess": {
      name: "Disk Prensesi",
      thothTitle: "Topra\u011F\u0131n Topraks\u0131 Y\xF6n\xFC"
    }
  },
  zh: {
    "atu-0": {
      name: "\u611A\u8005"
    },
    "atu-1": {
      name: "\u9B54\u672F\u5E08"
    },
    "atu-2": {
      name: "\u5973\u796D\u53F8"
    },
    "atu-3": {
      name: "\u7687\u540E"
    },
    "atu-4": {
      name: "\u7687\u5E1D"
    },
    "atu-5": {
      name: "\u6559\u7687"
    },
    "atu-6": {
      name: "\u604B\u4EBA"
    },
    "atu-7": {
      name: "\u6218\u8F66"
    },
    "atu-8": {
      name: "\u8C03\u8282"
    },
    "atu-9": {
      name: "\u9690\u58EB"
    },
    "atu-10": {
      name: "\u547D\u8FD0\u4E4B\u8F6E"
    },
    "atu-11": {
      name: "\u6B32\u671B"
    },
    "atu-12": {
      name: "\u5012\u540A\u4EBA"
    },
    "atu-13": {
      name: "\u6B7B\u795E"
    },
    "atu-14": {
      name: "\u827A\u672F"
    },
    "atu-15": {
      name: "\u6076\u9B54"
    },
    "atu-16": {
      name: "\u9AD8\u5854"
    },
    "atu-17": {
      name: "\u661F\u661F"
    },
    "atu-18": {
      name: "\u6708\u4EAE"
    },
    "atu-19": {
      name: "\u592A\u9633"
    },
    "atu-20": {
      name: "\u65B0\u7EAA\u5143 (\u6C38\u6052)"
    },
    "atu-21": {
      name: "\u5B87\u5B99"
    },
    "wands-1": {
      name: "\u6743\u6756\u738B\u724C",
      thothTitle: "\u706B\u4E4B\u6839\u6E90"
    },
    "wands-2": {
      name: "\u6743\u6756\u4E8C",
      thothTitle: "\u652F\u914D"
    },
    "wands-3": {
      name: "\u6743\u6756\u4E09",
      thothTitle: "\u7F8E\u5FB7"
    },
    "wands-4": {
      name: "\u6743\u6756\u56DB",
      thothTitle: "\u5706\u6EE1"
    },
    "wands-5": {
      name: "\u6743\u6756\u4E94",
      thothTitle: "\u51B2\u7A81"
    },
    "wands-6": {
      name: "\u6743\u6756\u516D",
      thothTitle: "\u80DC\u5229"
    },
    "wands-7": {
      name: "\u6743\u6756\u4E03",
      thothTitle: "\u82F1\u52C7"
    },
    "wands-8": {
      name: "\u6743\u6756\u516B",
      thothTitle: "\u8FC5\u75BE"
    },
    "wands-9": {
      name: "\u6743\u6756\u4E5D",
      thothTitle: "\u529B\u91CF"
    },
    "wands-10": {
      name: "\u6743\u6756\u5341",
      thothTitle: "\u538B\u8FEB"
    },
    "wands-knight": {
      name: "\u6743\u6756\u9A91\u58EB",
      thothTitle: "\u706B\u4E2D\u4E4B\u706B"
    },
    "wands-queen": {
      name: "\u6743\u6756\u738B\u540E",
      thothTitle: "\u6C34\u4E2D\u4E4B\u706B"
    },
    "wands-prince": {
      name: "\u6743\u6756\u738B\u5B50",
      thothTitle: "\u98CE\u4E2D\u4E4B\u706B"
    },
    "wands-princess": {
      name: "\u6743\u6756\u516C\u4E3B",
      thothTitle: "\u571F\u4E2D\u4E4B\u706B"
    },
    "cups-1": {
      name: "\u5723\u676F\u738B\u724C",
      thothTitle: "\u6C34\u4E4B\u6839\u6E90"
    },
    "cups-2": {
      name: "\u5723\u676F\u4E8C",
      thothTitle: "\u7231"
    },
    "cups-3": {
      name: "\u5723\u676F\u4E09",
      thothTitle: "\u4E30\u76DB"
    },
    "cups-4": {
      name: "\u5723\u676F\u56DB",
      thothTitle: "\u5962\u9761"
    },
    "cups-5": {
      name: "\u5723\u676F\u4E94",
      thothTitle: "\u5931\u671B"
    },
    "cups-6": {
      name: "\u5723\u676F\u516D",
      thothTitle: "\u6109\u60A6"
    },
    "cups-7": {
      name: "\u5723\u676F\u4E03",
      thothTitle: "\u6C89\u6CA6"
    },
    "cups-8": {
      name: "\u5723\u676F\u516B",
      thothTitle: "\u6020\u60F0"
    },
    "cups-9": {
      name: "\u5723\u676F\u4E5D",
      thothTitle: "\u5E78\u798F"
    },
    "cups-10": {
      name: "\u5723\u676F\u5341",
      thothTitle: "\u9971\u8DB3"
    },
    "cups-knight": {
      name: "\u5723\u676F\u9A91\u58EB",
      thothTitle: "\u706B\u4E2D\u4E4B\u6C34"
    },
    "cups-queen": {
      name: "\u5723\u676F\u738B\u540E",
      thothTitle: "\u6C34\u4E2D\u4E4B\u6C34"
    },
    "cups-prince": {
      name: "\u5723\u676F\u738B\u5B50",
      thothTitle: "\u98CE\u4E2D\u4E4B\u6C34"
    },
    "cups-princess": {
      name: "\u5723\u676F\u516C\u4E3B",
      thothTitle: "\u571F\u4E2D\u4E4B\u6C34"
    },
    "swords-1": {
      name: "\u5B9D\u5251\u738B\u724C",
      thothTitle: "\u98CE\u4E4B\u6839\u6E90"
    },
    "swords-2": {
      name: "\u5B9D\u5251\u4E8C",
      thothTitle: "\u548C\u5E73"
    },
    "swords-3": {
      name: "\u5B9D\u5251\u4E09",
      thothTitle: "\u60B2\u4F24"
    },
    "swords-4": {
      name: "\u5B9D\u5251\u56DB",
      thothTitle: "\u4F11\u6218"
    },
    "swords-5": {
      name: "\u5B9D\u5251\u4E94",
      thothTitle: "\u632B\u8D25"
    },
    "swords-6": {
      name: "\u5B9D\u5251\u516D",
      thothTitle: "\u79D1\u5B66"
    },
    "swords-7": {
      name: "\u5B9D\u5251\u4E03",
      thothTitle: "\u5F92\u52B3"
    },
    "swords-8": {
      name: "\u5B9D\u5251\u516B",
      thothTitle: "\u5E72\u6270"
    },
    "swords-9": {
      name: "\u5B9D\u5251\u4E5D",
      thothTitle: "\u6B8B\u9177"
    },
    "swords-10": {
      name: "\u5B9D\u5251\u5341",
      thothTitle: "\u7834\u706D"
    },
    "swords-knight": {
      name: "\u5B9D\u5251\u9A91\u58EB",
      thothTitle: "\u706B\u4E2D\u4E4B\u98CE"
    },
    "swords-queen": {
      name: "\u5B9D\u5251\u738B\u540E",
      thothTitle: "\u6C34\u4E2D\u4E4B\u98CE"
    },
    "swords-prince": {
      name: "\u5B9D\u5251\u738B\u5B50",
      thothTitle: "\u98CE\u4E2D\u4E4B\u98CE"
    },
    "swords-princess": {
      name: "\u5B9D\u5251\u516C\u4E3B",
      thothTitle: "\u571F\u4E2D\u4E4B\u98CE"
    },
    "disks-1": {
      name: "\u5706\u76D8\u738B\u724C",
      thothTitle: "\u571F\u4E4B\u6839\u6E90"
    },
    "disks-2": {
      name: "\u5706\u76D8\u4E8C",
      thothTitle: "\u53D8\u5316"
    },
    "disks-3": {
      name: "\u5706\u76D8\u4E09",
      thothTitle: "\u529F\u4F5C"
    },
    "disks-4": {
      name: "\u5706\u76D8\u56DB",
      thothTitle: "\u529B\u91CF"
    },
    "disks-5": {
      name: "\u5706\u76D8\u4E94",
      thothTitle: "\u5FE7\u8651"
    },
    "disks-6": {
      name: "\u5706\u76D8\u516D",
      thothTitle: "\u6210\u529F"
    },
    "disks-7": {
      name: "\u5706\u76D8\u4E03",
      thothTitle: "\u5931\u8D25"
    },
    "disks-8": {
      name: "\u5706\u76D8\u516B",
      thothTitle: "\u5BA1\u614E"
    },
    "disks-9": {
      name: "\u5706\u76D8\u4E5D",
      thothTitle: "\u6536\u76CA"
    },
    "disks-10": {
      name: "\u5706\u76D8\u5341",
      thothTitle: "\u8D22\u5BCC"
    },
    "disks-knight": {
      name: "\u5706\u76D8\u9A91\u58EB",
      thothTitle: "\u706B\u4E2D\u4E4B\u571F"
    },
    "disks-queen": {
      name: "\u5706\u76D8\u738B\u540E",
      thothTitle: "\u6C34\u4E2D\u4E4B\u571F"
    },
    "disks-prince": {
      name: "\u5706\u76D8\u738B\u5B50",
      thothTitle: "\u98CE\u4E2D\u4E4B\u571F"
    },
    "disks-princess": {
      name: "\u5706\u76D8\u516C\u4E3B",
      thothTitle: "\u571F\u4E2D\u4E4B\u571F"
    }
  },
  ja: {
    "atu-0": {
      name: "\u611A\u8005"
    },
    "atu-1": {
      name: "\u9B54\u8853\u5E2B"
    },
    "atu-2": {
      name: "\u5973\u6559\u7687"
    },
    "atu-3": {
      name: "\u5973\u5E1D"
    },
    "atu-4": {
      name: "\u7687\u5E1D"
    },
    "atu-5": {
      name: "\u6CD5\u738B"
    },
    "atu-6": {
      name: "\u604B\u4EBA"
    },
    "atu-7": {
      name: "\u6226\u8ECA"
    },
    "atu-8": {
      name: "\u8ABF\u6574"
    },
    "atu-9": {
      name: "\u96A0\u8005"
    },
    "atu-10": {
      name: "\u904B\u547D\u306E\u8F2A"
    },
    "atu-11": {
      name: "\u6B32\u671B"
    },
    "atu-12": {
      name: "\u540A\u308B\u3055\u308C\u305F\u7537"
    },
    "atu-13": {
      name: "\u6B7B\u795E"
    },
    "atu-14": {
      name: "\u6280\u82B8"
    },
    "atu-15": {
      name: "\u60AA\u9B54"
    },
    "atu-16": {
      name: "\u5854"
    },
    "atu-17": {
      name: "\u661F"
    },
    "atu-18": {
      name: "\u6708"
    },
    "atu-19": {
      name: "\u592A\u967D"
    },
    "atu-20": {
      name: "\u6C38\u52AB"
    },
    "atu-21": {
      name: "\u5B87\u5B99"
    },
    "wands-1": {
      name: "\u30EF\u30F3\u30C9\u306E\u30A8\u30FC\u30B9",
      thothTitle: "\u706B\u306E\u6839\u6E90"
    },
    "wands-2": {
      name: "\u30EF\u30F3\u30C9\u306E2",
      thothTitle: "\u652F\u914D"
    },
    "wands-3": {
      name: "\u30EF\u30F3\u30C9\u306E3",
      thothTitle: "\u5FB3"
    },
    "wands-4": {
      name: "\u30EF\u30F3\u30C9\u306E4",
      thothTitle: "\u5B8C\u6210"
    },
    "wands-5": {
      name: "\u30EF\u30F3\u30C9\u306E5",
      thothTitle: "\u95D8\u4E89"
    },
    "wands-6": {
      name: "\u30EF\u30F3\u30C9\u306E6",
      thothTitle: "\u52DD\u5229"
    },
    "wands-7": {
      name: "\u30EF\u30F3\u30C9\u306E7",
      thothTitle: "\u52C7\u6C17"
    },
    "wands-8": {
      name: "\u30EF\u30F3\u30C9\u306E8",
      thothTitle: "\u8FC5\u901F"
    },
    "wands-9": {
      name: "\u30EF\u30F3\u30C9\u306E9",
      thothTitle: "\u5F37\u3055"
    },
    "wands-10": {
      name: "\u30EF\u30F3\u30C9\u306E10",
      thothTitle: "\u6291\u5727"
    },
    "wands-knight": {
      name: "\u30EF\u30F3\u30C9\u306E\u9A0E\u58EB",
      thothTitle: "\u706B\u306E\u4E2D\u306E\u706B"
    },
    "wands-queen": {
      name: "\u30EF\u30F3\u30C9\u306E\u5973\u738B",
      thothTitle: "\u706B\u306E\u4E2D\u306E\u6C34"
    },
    "wands-prince": {
      name: "\u30EF\u30F3\u30C9\u306E\u738B\u5B50",
      thothTitle: "\u706B\u306E\u4E2D\u306E\u98A8"
    },
    "wands-princess": {
      name: "\u30EF\u30F3\u30C9\u306E\u738B\u5973",
      thothTitle: "\u706B\u306E\u4E2D\u306E\u5730"
    },
    "cups-1": {
      name: "\u30AB\u30C3\u30D7\u306E\u30A8\u30FC\u30B9",
      thothTitle: "\u6C34\u306E\u6839\u6E90"
    },
    "cups-2": {
      name: "\u30AB\u30C3\u30D7\u306E2",
      thothTitle: "\u611B"
    },
    "cups-3": {
      name: "\u30AB\u30C3\u30D7\u306E3",
      thothTitle: "\u8C4A\u7A63"
    },
    "cups-4": {
      name: "\u30AB\u30C3\u30D7\u306E4",
      thothTitle: "\u8D05\u6CA2"
    },
    "cups-5": {
      name: "\u30AB\u30C3\u30D7\u306E5",
      thothTitle: "\u5931\u671B"
    },
    "cups-6": {
      name: "\u30AB\u30C3\u30D7\u306E6",
      thothTitle: "\u559C\u3073"
    },
    "cups-7": {
      name: "\u30AB\u30C3\u30D7\u306E7",
      thothTitle: "\u5815\u843D"
    },
    "cups-8": {
      name: "\u30AB\u30C3\u30D7\u306E8",
      thothTitle: "\u6020\u60F0"
    },
    "cups-9": {
      name: "\u30AB\u30C3\u30D7\u306E9",
      thothTitle: "\u5E78\u798F"
    },
    "cups-10": {
      name: "\u30AB\u30C3\u30D7\u306E10",
      thothTitle: "\u98FD\u98DF"
    },
    "cups-knight": {
      name: "\u30AB\u30C3\u30D7\u306E\u9A0E\u58EB",
      thothTitle: "\u6C34\u306E\u4E2D\u306E\u706B"
    },
    "cups-queen": {
      name: "\u30AB\u30C3\u30D7\u306E\u5973\u738B",
      thothTitle: "\u6C34\u306E\u4E2D\u306E\u6C34"
    },
    "cups-prince": {
      name: "\u30AB\u30C3\u30D7\u306E\u738B\u5B50",
      thothTitle: "\u6C34\u306E\u4E2D\u306E\u98A8"
    },
    "cups-princess": {
      name: "\u30AB\u30C3\u30D7\u306E\u738B\u5973",
      thothTitle: "\u6C34\u306E\u4E2D\u306E\u5730"
    },
    "swords-1": {
      name: "\u30BD\u30FC\u30C9\u306E\u30A8\u30FC\u30B9",
      thothTitle: "\u98A8\u306E\u6839\u6E90"
    },
    "swords-2": {
      name: "\u30BD\u30FC\u30C9\u306E2",
      thothTitle: "\u5E73\u548C"
    },
    "swords-3": {
      name: "\u30BD\u30FC\u30C9\u306E3",
      thothTitle: "\u60B2\u54C0"
    },
    "swords-4": {
      name: "\u30BD\u30FC\u30C9\u306E4",
      thothTitle: "\u4F11\u6226"
    },
    "swords-5": {
      name: "\u30BD\u30FC\u30C9\u306E5",
      thothTitle: "\u6557\u5317"
    },
    "swords-6": {
      name: "\u30BD\u30FC\u30C9\u306E6",
      thothTitle: "\u79D1\u5B66"
    },
    "swords-7": {
      name: "\u30BD\u30FC\u30C9\u306E7",
      thothTitle: "\u7121\u76CA"
    },
    "swords-8": {
      name: "\u30BD\u30FC\u30C9\u306E8",
      thothTitle: "\u59A8\u5BB3"
    },
    "swords-9": {
      name: "\u30BD\u30FC\u30C9\u306E9",
      thothTitle: "\u6B8B\u8650"
    },
    "swords-10": {
      name: "\u30BD\u30FC\u30C9\u306E10",
      thothTitle: "\u7834\u6EC5"
    },
    "swords-knight": {
      name: "\u30BD\u30FC\u30C9\u306E\u9A0E\u58EB",
      thothTitle: "\u98A8\u306E\u4E2D\u306E\u706B"
    },
    "swords-queen": {
      name: "\u30BD\u30FC\u30C9\u306E\u5973\u738B",
      thothTitle: "\u98A8\u306E\u4E2D\u306E\u6C34"
    },
    "swords-prince": {
      name: "\u30BD\u30FC\u30C9\u306E\u738B\u5B50",
      thothTitle: "\u98A8\u306E\u4E2D\u306E\u98A8"
    },
    "swords-princess": {
      name: "\u30BD\u30FC\u30C9\u306E\u738B\u5973",
      thothTitle: "\u98A8\u306E\u4E2D\u306E\u5730"
    },
    "disks-1": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E\u30A8\u30FC\u30B9",
      thothTitle: "\u5730\u306E\u6839\u6E90"
    },
    "disks-2": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E2",
      thothTitle: "\u5909\u5316"
    },
    "disks-3": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E3",
      thothTitle: "\u696D\uFF08\u308F\u3056\uFF09"
    },
    "disks-4": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E4",
      thothTitle: "\u529B"
    },
    "disks-5": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E5",
      thothTitle: "\u5FC3\u914D"
    },
    "disks-6": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E6",
      thothTitle: "\u6210\u529F"
    },
    "disks-7": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E7",
      thothTitle: "\u5931\u6557"
    },
    "disks-8": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E8",
      thothTitle: "\u614E\u91CD"
    },
    "disks-9": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E9",
      thothTitle: "\u7372\u5F97"
    },
    "disks-10": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E10",
      thothTitle: "\u5BCC"
    },
    "disks-knight": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E\u9A0E\u58EB",
      thothTitle: "\u5730\u306E\u4E2D\u306E\u706B"
    },
    "disks-queen": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E\u5973\u738B",
      thothTitle: "\u5730\u306E\u4E2D\u306E\u6C34"
    },
    "disks-prince": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E\u738B\u5B50",
      thothTitle: "\u5730\u306E\u4E2D\u306E\u98A8"
    },
    "disks-princess": {
      name: "\u30C7\u30A3\u30B9\u30AF\u306E\u738B\u5973",
      thothTitle: "\u5730\u306E\u4E2D\u306E\u5730"
    }
  }
};
const s4 = "grimtarot_language";
const oA = je.createContext(void 0);
const gC = ({
  children: r2
}) => {
  const [i, a] = je.useState(() => {
    try {
      const C = localStorage.getItem(s4);
      if (C && Qp.some((W) => W.code === C)) {
        return C;
      }
      const R = navigator.language.slice(0, 2).toLowerCase();
      const M = Qp.find((W) => W.code === R);
      if (M) {
        return M.code;
      }
    } catch {
    }
    return "de";
  });
  const o = (C) => {
    a(C);
    try {
      localStorage.setItem(s4, C);
    } catch {
    }
  };
  je.useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = i;
    }
  }, [i]);
  const l = Qp.find((C) => C.code === i) || Qp[0];
  const c = (C, R) => {
    const M = r4[i];
    if (M && M[C]) {
      return M[C];
    }
    const W = r4.de;
    if (W && W[C]) {
      return W[C];
    } else {
      return R || C;
    }
  };
  const f = (C) => {
    var M;
    const R = (M = a4[i]) == null ? void 0 : M[C.id];
    if (R != null && R.name) {
      return R.name;
    } else if (i === "en") {
      return C.nameEnglish;
    } else {
      return C.nameGerman;
    }
  };
  const h = (C) => {
    var M;
    const R = (M = a4[i]) == null ? void 0 : M[C.id];
    if (R != null && R.thothTitle) {
      return R.thothTitle;
    } else {
      return C.thothTitle;
    }
  };
  const g = (C) => {
    var R;
    return ((R = mC[i]) == null ? void 0 : R[C]) || C;
  };
  const y = (C) => {
    var R;
    if (C) {
      return ((R = pC[i]) == null ? void 0 : R[C]) || C;
    } else {
      return "";
    }
  };
  const v = (C, R) => {
    var W;
    const M = (W = Lf[i]) == null ? void 0 : W[C];
    return (M == null ? void 0 : M.name) || R || C;
  };
  const S = (C, R) => {
    var W;
    const M = (W = Lf[i]) == null ? void 0 : W[C];
    return (M == null ? void 0 : M.subtitle) || R || "";
  };
  const A = (C, R) => {
    var W;
    const M = (W = Lf[i]) == null ? void 0 : W[C];
    return (M == null ? void 0 : M.description) || R || "";
  };
  const x = (C, R, M) => {
    var U;
    var le;
    var be;
    const W = (U = Lf[i]) == null ? void 0 : U[C];
    return ((be = (le = W == null ? void 0 : W.positions) == null ? void 0 : le[R]) == null ? void 0 : be.title) || M || `Position ${R + 1}`;
  };
  const E = (C, R, M) => {
    var U;
    var le;
    var be;
    const W = (U = Lf[i]) == null ? void 0 : U[C];
    return ((be = (le = W == null ? void 0 : W.positions) == null ? void 0 : le[R]) == null ? void 0 : be.shortLabel) || M || `${R + 1}`;
  };
  const _ = (C, R, M) => {
    var U;
    var le;
    var be;
    const W = (U = Lf[i]) == null ? void 0 : U[C];
    return ((be = (le = W == null ? void 0 : W.positions) == null ? void 0 : le[R]) == null ? void 0 : be.description) || M || "";
  };
  return m.jsxDEV(oA.Provider, {
    value: {
      language: i,
      setLanguage: o,
      languageMeta: l,
      t: c,
      getCardName: f,
      getCardThothTitle: h,
      getElementName: g,
      getSuitName: y,
      getSpreadName: v,
      getSpreadSubtitle: S,
      getSpreadDescription: A,
      getPositionTitle: x,
      getPositionShortLabel: E,
      getPositionDescription: _
    },
    children: r2
  }, void 0, false, {
    fileName: "/app/applet/src/i18n/LanguageContext.tsx",
    lineNumber: 127,
    columnNumber: 5
  }, void 0);
};
const Ya = () => {
  const r2 = je.useContext(oA);
  if (!r2) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return r2;
};

export { Lf, Qp, Ya, a4, gC, mC, oA, pC, r4, s4 };
