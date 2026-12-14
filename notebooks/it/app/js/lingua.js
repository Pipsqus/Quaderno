/* ============================================================
   Quaderno — lingua: la patente italiana del motore condiviso.
   Il motore in core/js è uno solo per tutti i quaderni: qui gli
   si dice in che lingua lavora — le parole dei messaggi, i tipi
   di esercizio di traduzione, come si piegano le lettere per gli
   slug e per il confronto delle risposte.
   ============================================================ */
window.Q = window.Q || {};
Q.LINGUA = {
  id: "it",

  /* Il nome della lingua in inglese: lo usa il blocco per il tutore. */
  nome: "Italian",

  /* ---- archivio: i nomi dei posti dove si abita. La chiave di
     archivio, lo specchio in IndexedDB, le cartelle e i nomi dei
     file lezione: così i due quaderni non si mescolano mai. ---- */
  chiave: "quaderno",
  specchio: "quaderno-specchio",
  nomeLezioni: "lezioni",
  nomeLezione: "lezione",
  nomeEsempi: "esempi",
  nomeEsempio: "esempio",

  /* ---- parser: le frasi che il tutore vede quando sbaglia ---- */
  lezioneVuota: "Untitled lesson",
  notaGrammatica: "Grammar note",
  senzaDomanda: "An EXERCISE block is missing q: or a:",
  pocheOpzioni: "A choice exercise needs at least two options:",

  /* I tipi di traduzione che il tutore scrive nel blocco, con la
     direzione che l'app capisce. */
  traduzioni: { "translate-it-en": "it-en", "translate-en-it": "en-it" },

  /* ---- slug: la parola di ripiego e come piegare le lettere ---- */
  /* Articoli: non contano quando il lessico si archivia. */
  articoli: /^(il|lo|la|i|gli|le|un|uno|una)\s+|^(l|un)['’]/, 

  parolaVuota: "lezione",
  piegaSlug: function (s) {
    return String(s)
      .replace(/[àá]/g, "a").replace(/[èé]/g, "e").replace(/[ìí]/g, "i")
      .replace(/[òó]/g, "o").replace(/[ùú]/g, "u").replace(/ñ/g, "n");
  },

  /* ---- risposte: cosa si ignora quando si confrontano ---- */
  piegaRisposta: function (s) {
    return String(s)
      .replace(/[.,!?;:¡¿]/g, "").replace(/\s+/g, " ")
      .replace(/[èé]/g, "e").replace(/[àá]/g, "a").replace(/[ìí]/g, "i")
      .replace(/[òó]/g, "o").replace(/[ùú]/g, "u");
  },

  /* ---- frasi dell'archivio: errori d'importo, diagnostica del
     caricamento, avvisi di scaricamento, collaudo delle riserve ---- */
  frasi: {
    copiaNonValida: "copia di sicurezza non valida",
    bloccoVuoto: "il blocco non contiene nessuna sezione riconoscibile",
    fileSconosciuto: "file non riconosciuto: ci vuole il blocco del tutore o il file .js scaricato dall'app, senza modifiche",
    importFallito: function (msg) { return "Import non riuscito: " + msg; },
    titoloImport: null,
    diagCaricata: "caricata",
    diagSenzaLezione: "file letto ma nessuna lezione valida dentro",
    diagNonTrovata: "non trovata",
    diagEsempio: "esempio caricato",
    scaricoManca: "Scaricamento non disponibile qui: usa «Copia il testo di riserva».",
    scaricoManca2: "Scaricamento non disponibile qui: copia il testo a mano.",
    lezioneIlleggibile: "lezione illeggibile",
    titoloMancante: "titolo mancante",
    campoNonPrevisto: function (k) { return "campo «" + k + "» non previsto"; },
    nonElenco: function (k) { return k + ": non è un elenco"; },
    vocabIncompleto: function (i) { return "vocabolario " + i + ": incompleto"; },
    grammIncompleta: function (i) { return "grammatica " + i + ": incompleta"; },
    esercIncompleto: function (i) { return "esercizio " + i + ": incompleto"; },
    opzioniMancanti: function (i) { return "esercizio " + i + ": opzioni mancanti"; },
    poolNonValido: function (i) { return "esercizio " + i + ": pool non valido"; },
    traVirgolette: function (s) { return "«" + s + "»"; }
  }
,
  /* Le poche parole che cambiano nel blocco per il tutore: il testo
     è uno solo, in core/js/tutor.js. */
  tutor: {
    intestazione: "[ITALIANO — TUTOR LESSON CONTEXT]",
    invito: "«Dimmelo in italiano.»",
    invitoFacile: "«Dimmelo in italiano: …»",
    esempioArticolo: "«Guarda ancora l'articolo …»",
    errori: "endings, gender and agreement, word order, commas, register, prepositions, accents, clumsy phrasing",
    forma: "form",
    coppia: "one letter, one ending, one accent",
    mondo: "Italy",
    altreLingue: "",
    varieta: {
      standard: "Language variety: standard Italian (italiano comune) — the usage of national media, institutions and schooling across the whole country.",
      nord: "Language variety: Italian with a northern regional tint (italiano regionale settentrionale): northern vocabulary, realia and everyday expressions, northern institutions and places in the examples; point out where this usage differs from the strict standard, and keep the grammar of the exercises standard.",
      centro: "Language variety: Italian with a central regional tint (italiano regionale centrale): central vocabulary, realia and everyday expressions, central institutions and places in the examples; point out where this usage differs from the strict standard, and keep the grammar of the exercises standard.",
      sud: "Language variety: Italian with a southern regional tint (italiano regionale meridionale): southern vocabulary, realia and everyday expressions, southern institutions and places in the examples; point out where this usage differs from the strict standard, and keep the grammar of the exercises standard."
    },
    varietaPrima: "standard",
    registro: {
      normale: "Language register: normal standard Italian — clear, natural Italian of everyday life and writing. When a word or construction is strongly colloquial or strongly elevated, mark it as such in passing.",
      accademico: "Language register: elevated, academic Italian. Write precise, written-style Italian — the register of essays, lectures and serious newspapers — and hold the student to the same register. Rare words get a brief Italian explanation right away.",
      quotidiano: "Language register: everyday Italian. Teach and speak in relaxed, spoken Italian the way educated people actually talk, still correct. When the written standard differs noticeably from what you said, give the standard form in passing; the grammar in the exercises stays standard."
    },
    registroPrima: "normale"
  }
};
