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
  scortaAssente: "Eine Übung der Art choice braucht eine pool-Zeile mit mindestens 8 falschen Antworten:",
  scortaCorta: "Eine Übung der Art choice braucht mindestens 8 verschiedene falsche Antworten in ihrer pool-Zeile:",
  scortaRisposta: "Die pool-Zeile darf die richtige Antwort nicht enthalten:",
  scortaDoppia: "Die pool-Zeile wiederholt eine falsche Antwort:",
  scortaTipo: "Die pool-Zeile enthält etwas, das keine Antwort ist:",
  domandaDoppia: "Die Lektion wiederholt eine Übungsfrage:",
  lacunaMancante: "Eine Übung braucht genau eine Lücke, geschrieben ___ :",
  tipoSconosciuto: "Ein EXERCISE-Block hat einen unbekannten Typ:",
  esempioDoppio: "Die Lektion wiederholt einen Beispielsatz:",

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

  /* ---- risposte scritte: qui l'umlaut conta. ä/ö/ü si confrontano
     con ae/oe/ue, così «haette» vale «hätte» ma «hatte» resta
     un'altra parola. Le chiavi delle carte continuano a usare
     piegaRisposta, che non deve cambiare: i progressi salvati
     restano quelli. ---- */
  piegaConfronto: function (s) {
    return String(s).toLowerCase().trim()
      .replace(/[.,!?;:«»„“"]/g, "").replace(/\s+/g, " ")
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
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
    tipoEsercizio: function (i) { return "Übung " + i + ": ungültiger Typ"; },
    domandaDoppia: function (i) { return "Übung " + i + ": Frage wiederholt"; },
    opzioneDoppia: function (i) { return "Übung " + i + ": Option wiederholt"; },
    rispostaFuori: function (i) { return "Übung " + i + ": die Antwort steht nicht unter den Optionen"; },
    scortaCorta: function (i) { return "Übung " + i + ": die pool-Zeile hat weniger als 8 verschiedene falsche Antworten"; },
    scortaRisposta: function (i) { return "Übung " + i + ": die pool-Zeile enthält die richtige Antwort"; },
    scortaDoppia: function (i) { return "Übung " + i + ": die pool-Zeile wiederholt eine Antwort"; },
    domandaGia: "Übung schon in einer anderen Lektion: ",
    parolaGia: "Wort schon in einer anderen Lektion: ",
    traVirgolette: function (s) { return "„" + s + "“"; }
  },
  /* ---- Die Listen des Tutors: Schwierigkeit und Region.
     Die Engine in core/js zeigt diese, wenn sie da sind; ihre
     italienischen bleiben sonst. Die erste id ist der Anfangswert. ---- */
  schwierigkeiten: [
    { id: "leicht", nome: "Leicht", kurz: "Unterstützend und geduldig." },
    { id: "mittel", nome: "Mittel", kurz: "Hilft und fordert." },
    { id: "schwer", nome: "Schwer", kurz: "Fordert Präzision, korrigiert alles." }
  ],
  difficolta: "mittel",

  varieta: [
    { id: "de", nome: "Deutschland", kurz: "Bundesdeutsches Hochdeutsch" },
    { id: "at", nome: "Österreich",  kurz: "österreichisches Hochdeutsch" },
    { id: "ch", nome: "Schweiz",     kurz: "schweizer Hochdeutsch, ss statt ß" }
  ],
  varietaPrima: "de",
  /* Mindestniveau je Thema, wo die Gruppe nicht reicht. */
  stufen: {
    "praesens": "A1", "sein-haben": "A1", "kasus": "A1", "anrede": "A1", "halligen": "A2",
    "plusquamperfekt": "B2", "partizipien": "B2", "konjunktiv1": "C1", "musik-klassik": "B1",
    "irrealis": "B2", "nominalstil": "C1", "genitiv": "B2", "n-deklination": "C1", "kunst-duerer": "B1",
    "adjektivdekl": "B1",
    "kant": "C2", "hegel": "C2", "wittgenstein": "C2", "heidegger": "C2", "goethezeit": "C1",
    "kunst-ikonographie": "C1", "ns-zeit": "C1",
    "holocaust-erinnerung": "C1", "politik-system": "B2"
  },
  /* Eingezogene Themen-Schlüssel (Umbau): importierte Lektionen
     zählen für das überlebende Thema statt zu verwaisten. */
  aliases: {
    "praesens-praeteritum": "perfekt", "wortstellung": "verbstellung", "tekomolo": "verbstellung",
    "passiversatz": "passiv", "komplexe-attribute": "partizipien", "redewiedergabe": "konjunktiv1",
    "modus-in-texten": "konjunktiv1", "hoeflich-modus": "konjunktiv2", "ersatzinfinitiv": "modalverben",
    "als-wie": "komparativ", "partikelverben": "wortbildung", "nominalisierung": "wortbildung",
    "substantivierung": "wortbildung", "funktionsverbgefuege": "nominalstil",
    "genitivpraepositionen": "praepositionen", "textkohaerenz": "textsorten", "informationsstruktur": "textsorten",
    "neue-sachlichkeit": "kunst-ns", "wiener-secession": "kunst-expressionismus",
    "frauen-literatur": "literatur-gegenwart", "musik-lied": "musik-romantik",
    "musik-kirchenmusik": "musik-barock", "musik-notation": "musik-barock",
    "musik-harmonielehre": "musik-moderne", "musik-formenlehre": "musik-klassik",
    "musik-nach1945": "musik-moderne", "kunst-techniken": "kunst-ikonographie",
    "wetter-jahreszeiten": "wetter", "kuesten": "halligen",
    "dialekte": "koelsch", "sprichwoerter": "redewendungen", "hoeflichkeit": "anrede",
    "podcast": "medien", "digitale-texte": "medien", "werbung": "medien", "chat": "medien",
    "futur": "perfekt", "pronominaladv": "prap-komplett", "komposita": "wortbildung",
    "orthographie-interpunktion": "textsorten", "dativverben": "kasus",
    "kaiserreich": "weimarer-republik", "verkehr": "politik-system", "musik-mittelalter": "musik-barock",
    "kunst-barock": "kunst-romanik-gotik", "schweiz-staat": "oesterreich-staat", "musik-pop": "musik-moderne",
    "hoehlen": "grundwasser", "insekten": "tiere", "namen": "anrede"
  },
  /* Die wenigen Wörter, die sich im Tutorblock ändern: der Text ist
     einer, in core/js/tutor.js. */
  tutor: {
    intestazione: "[GERMAN LESSON CONTEXT]",
    invito: "„Sag es auf Deutsch.“",
    invitoFacile: "„Sag es auf Deutsch: …“",
    esempioArticolo: "„Schau noch mal auf den Artikel …“",
    errori: "endings, case, word order, commas, register, prepositions, umlauts, clumsy phrasing",
    forma: "case",
    coppia: "one letter, one case or one ending, never a difference of umlaut spelling alone (the app folds ae and ä together)",
    mondo: "the German-speaking world",
    altreLingue: " or Italian",
    varieta: {
      de: "Variety: standard German of Germany. Use German usage, institutions, places, and everyday words.",
      at: "Variety: Austrian Standard German. Use Austrian words (Jänner, Sackerl, Paradeiser), institutions, and places. Note differences from Germany.",
      ch: "Variety: Swiss Standard German. Always ss, never ß. Use Swiss words (Velo, Billett), institutions, and places. Note differences. Dialect only labelled as dialect."
    },
    varietaPrima: "de"
  }
};
