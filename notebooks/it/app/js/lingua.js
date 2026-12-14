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
  scortaAssente: "A choice exercise needs a pool of at least 8 wrong answers:",
  scortaCorta: "A choice exercise needs at least 8 distinct wrong answers in its pool:",
  scortaRisposta: "The pool must not contain the correct answer:",
  scortaDoppia: "The pool repeats a wrong answer:",
  scortaTipo: "The pool contains something that is not an answer:",
  domandaDoppia: "The lesson repeats an exercise question:",
  lacunaMancante: "An exercise needs exactly one gap written ___ :",
  tipoSconosciuto: "An EXERCISE block has an unknown type:",
  esempioDoppio: "The lesson repeats an example sentence:",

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
    tipoEsercizio: function (i) { return "esercizio " + i + ": tipo non valido"; },
    domandaDoppia: function (i) { return "esercizio " + i + ": domanda ripetuta"; },
    opzioneDoppia: function (i) { return "esercizio " + i + ": opzione ripetuta"; },
    rispostaFuori: function (i) { return "esercizio " + i + ": la risposta non è tra le opzioni"; },
    scortaCorta: function (i) { return "esercizio " + i + ": la scorta ha meno di 8 risposte sbagliate distinte"; },
    scortaRisposta: function (i) { return "esercizio " + i + ": la scorta contiene la risposta giusta"; },
    scortaDoppia: function (i) { return "esercizio " + i + ": la scorta ripete una risposta"; },
    domandaGia: "Esercizio già in un'altra lezione: ",
    parolaGia: "Parola già in un'altra lezione: ",
    traVirgolette: function (s) { return "«" + s + "»"; }
  },
  /* Livello minimo indicativo per argomento dove il gruppo non basta. */
  livelli: {
    "cong-imp": "B2", "cong-ind": "B2", "pass-rem": "B2", "ipotesi": "B2", "cond-comp": "B2",
    "disc-ind": "B2", "dislocazioni": "C1", "consecuitio": "C1", "pron-rel": "B2", "alterati": "B2",
    "ne-ci": "B2", "pronominali": "B2", "gerundio": "B2", "passiva": "B2", "indefiniti": "B1",
    "pron-diretti": "A2", "pron-riflessivi": "A2", "pron-possessivi": "A2", "modali": "A2", "imperativo": "A2",
    "citta-arte": "A2", "roma-antica": "B1", "emigrazione": "B1", "borghi": "B1", "italia-oggi": "B1",
    "liuteria": "B2", "clima": "A2", "dialett": "B2", "gerghi": "B2", "registro": "A2",
    "presente": "A1", "articoli": "A1", "plurale": "A1", "nomi-genere": "A2", "negazione": "A1",
    "interrogative": "A2", "cong-pres": "B1", "avverbi": "B1", "connettivi": "B2", "fraseologici": "B2",
    "dante": "B2", "manzoni": "B2", "gramsci": "C1", "pasolini": "C1", "machiavelli": "C1"
  },
  /* Chiavi ritirate del percorso: le lezioni già importate contano
     per il tema superstite. */
  aliases: {
    "proverbi-regionali": "proverb", "eufemismi": "registro",
    "canzoni": "sanremo", "musica-cinema": "neorealismo", "coordinanti": "connettivi"
  },
  /* Le poche parole che cambiano nel blocco per il tutore: il testo
     è uno solo, in core/js/tutor.js. */
  tutor: {
    intestazione: "[ITALIANO — TUTOR LESSON CONTEXT]",
    invito: "«Dimmelo in italiano.»",
    invitoFacile: "«Dimmelo in italiano: …»",
    esempioArticolo: "«Guarda ancora l'articolo …»",
    errori: "endings, gender and agreement, word order, commas, register, prepositions, accents, clumsy phrasing",
    forma: "form",
    coppia: "one letter or one ending, never a difference of accent alone (the app folds accents, so è and e are the same answer there)",
    mondo: "Italy",
    altreLingue: "",
    varieta: {
      standard: "Variety: standard Italian (italiano comune), national usage.",
      nord: "Variety: northern regional tint in vocabulary, realia, institutions, and places. Note differences from standard. Exercise grammar stays standard.",
      centro: "Variety: central regional tint in vocabulary, realia, institutions, and places. Note differences from standard. Exercise grammar stays standard.",
      sud: "Variety: southern regional tint in vocabulary, realia, institutions, and places. Note differences from standard. Exercise grammar stays standard."
    },
    varietaPrima: "standard"
  }
};
