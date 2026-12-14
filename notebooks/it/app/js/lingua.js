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
};
