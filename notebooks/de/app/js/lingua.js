/* ============================================================
   Notizbuch — Sprache: der deutsche Ausweis der geteilten
   Engine. Der Motor in core/js ist einer für alle Hefte: hier
   bekommt er gesagt, in welcher Sprache er arbeitet — die Worte
   der Meldungen, die Übersetzungstypen, wie Buchstaben für
   Slugs und für den Antwortvergleich gefaltet werden.
   ============================================================ */
window.Q = window.Q || {};
Q.LINGUA = {
  id: "de",

  /* Il nome della lingua in inglese: lo usa il blocco per il tutore. */
  nome: "German",

  /* ---- Archiv: die Namen der Orte, wo man wohnt. Der
     Archivschlüssel, der Spiegel in IndexedDB, die Ordner und
     die Namen der Lektionsdateien — so vermischen sich die
     Hefte nie. ---- */
  chiave: "notizbuch",
  specchio: "notizbuch-spiegel",
  nomeLezioni: "lektionen",
  nomeLezione: "lektion",
  nomeEsempi: "beispiele",
  nomeEsempio: "beispiel",

  /* ---- Parser: die Sätze, die der Tutor sieht, wenn er pfuscht ---- */
  lezioneVuota: "Lektion ohne Titel",
  notaGrammatica: "Grammatiknotiz",
  senzaDomanda: "Ein EXERCISE-Block fehlt q: oder a:",
  pocheOpzioni: "Eine Übung der Art choice braucht mindestens zwei Optionen:",

  /* Die Übersetzungstypen, die der Tutor in den Block schreibt,
     mit der Richtung, die die App versteht. */
  traduzioni: { "translate-de-en": "de-en", "translate-en-de": "en-de" },

  /* ---- Slug: das Ausweichwort und die Buchstabenfaltung ---- */
  parolaVuota: "lektion",

  /* ---- Artikel: was beim Einsortieren ins Lexikon nicht zählt.
     Der Koffer steht unter K, die Reise unter R — geschrieben
     bleiben sie mit Artikel, sortiert ohne. ---- */
  articoli: /^(der|die|das|des|dem|den|ein|eine|einen|einem|einer)\s+/,
  piegaSlug: function (s) {
    return String(s)
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
      .replace(/ß/g, "ss");
  },

  /* ---- Antworten: was beim Vergleichen egal ist ---- */
  piegaRisposta: function (s) {
    return String(s)
      .replace(/[.,!?;:«»„“"]/g, "").replace(/\s+/g, " ")
      .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u")
      .replace(/ß/g, "ss");
  },

  /* ---- Sätze des Archivs: Importfehler, Ladediagnostik,
     Download-Hinweise, die Backup-Prüfung ---- */
  frasi: {
    copiaNonValida: "Das Backup ist ungültig.",
    bloccoVuoto: "Der Block enthält keinen erkennbaren Abschnitt.",
    fileSconosciuto: "Die Datei wurde nicht erkannt — sie muss der Block des Tutors oder die von der App heruntergeladene .js-Datei sein, ohne jede Änderung.",
    importFallito: function (msg) { return msg; },
    titoloImport: "Import fehlgeschlagen",
    diagCaricata: "geladen",
    diagSenzaLezione: "Datei gelesen, aber keine gültige Lektion darin",
    diagNonTrovata: "nicht gefunden",
    diagEsempio: "Beispiel geladen",
    scaricoManca: "Herunterladen ist hier nicht möglich: benutze „Reservetext kopieren“.",
    scaricoManca2: "Herunterladen ist hier nicht möglich: kopiere den Text von Hand.",
    lezioneIlleggibile: "Lektion unlesbar",
    titoloMancante: "Titel fehlt",
    campoNonPrevisto: function (k) { return "Feld „" + k + "“ nicht vorgesehen"; },
    nonElenco: function (k) { return k + ": ist keine Liste"; },
    vocabIncompleto: function (i) { return "Wortschatz " + i + ": unvollständig"; },
    grammIncompleta: function (i) { return "Grammatik " + i + ": unvollständig"; },
    esercIncompleto: function (i) { return "Übung " + i + ": unvollständig"; },
    opzioniMancanti: function (i) { return "Übung " + i + ": Optionen fehlen"; },
    poolNonValido: function (i) { return "Übung " + i + ": pool ungültig"; },
    traVirgolette: function (s) { return "„" + s + "“"; }
  },
  /* ---- Die Listen des Tutors: Schwierigkeit, Register, Region.
     Die Engine in core/js zeigt diese, wenn sie da sind; ihre
     italienischen bleiben sonst. Die erste id ist der Anfangswert. ---- */
  schwierigkeiten: [
    { id: "leicht", nome: "Leicht", kurz: "Unterstützend und geduldig." },
    { id: "mittel", nome: "Mittel", kurz: "Hilft und fordert." },
    { id: "schwer", nome: "Schwer", kurz: "Fordert Präzision, korrigiert alles." }
  ],
  difficolta: "mittel",

  registri: [
    { id: "alltag",     nome: "Alltag",     kurz: "locker, wie gesprochen" },
    { id: "normal",     nome: "Normal",     kurz: "Standard von Alltag und Schrift" },
    { id: "akademisch", nome: "Akademisch", kurz: "gehoben und präzise" }
  ],
  registroPrima: "normal",

  varieta: [
    { id: "de", nome: "Deutschland", kurz: "Bundesdeutsches Hochdeutsch" },
    { id: "at", nome: "Österreich",  kurz: "österreichisches Hochdeutsch" },
    { id: "ch", nome: "Schweiz",     kurz: "schweizer Hochdeutsch, ss statt ß" }
  ],
  varietaPrima: "de"
,
  /* Die wenigen Wörter, die sich im Tutorblock ändern: der Text ist
     einer, in core/js/tutor.js. */
  tutor: {
    intestazione: "[GERMAN LESSON CONTEXT]",
    invito: "„Sag es auf Deutsch.“",
    invitoFacile: "„Sag es auf Deutsch: …“",
    esempioArticolo: "„Schau noch mal auf den Artikel …“",
    errori: "endings, case, word order, commas, register, prepositions, umlauts, clumsy phrasing",
    forma: "case",
    coppia: "one letter, one case, one ending",
    mondo: "the German-speaking world",
    altreLingue: " or Italian",
    varieta: {
      de: "Language variety: the standard German of Germany (Bundesdeutsches Hochdeutsch). Use German usage, institutions, places and everyday words in your examples.",
      at: "Language variety: Austrian Standard German. Use Austrian vocabulary and usage consistently (Jänner instead of Januar, Sackerl instead of Tüte, Paradeiser instead of Tomate), Austrian institutions and places in the examples, and point out where Austrian German differs from what Germany uses.",
      ch: "Language variety: Swiss Standard German. Always write ss instead of ß, use Swiss vocabulary (Velo instead of Fahrrad, Billett instead of Fahrkarte) and Swiss institutions and places in the examples, and point out where Swiss usage differs. Dialect words appear only marked as dialect; the lesson itself stays in standard Swiss German."
    },
    varietaPrima: "de",
    registro: {
      normal: "Language register: normal standard German — clear, natural Hochdeutsch of everyday life and writing. When a word or construction is strongly colloquial or strongly elevated, mark it as such in passing.",
      akademisch: "Language register: gehoben, academic. Write elevated, precise, written-style German — the register of essays, lectures and serious newspapers — and hold the student to the same register. Rare words get a brief German explanation right away.",
      alltag: "Language register: everyday German (Alltag). Teach and speak in relaxed, spoken German the way educated people actually talk, still correct. When the written standard differs noticeably from what you said, give the standard form in passing; the grammar in the exercises stays standard."
    },
    registroPrima: "normal"
  }
};
