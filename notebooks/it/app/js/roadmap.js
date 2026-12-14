/* ============================================================
   Quaderno — percorso (roadmap) + formato del tutore
   Questo file è dati modificabili a mano. Riordina, rinomina o
   aggiungi argomenti liberamente. Le lezioni si collegano a un
   argomento tramite il loro campo "argomento", che deve
   corrispondere a una "chiave" qui sotto.
   ============================================================ */
window.Q = window.Q || {};

/* Quattro categorie, un filo rosso ciascuna:
   - grammatica: dalla frase al discorso, ogni argomento tiene quello prima;
   - cultura: dai Romani a oggi, la storia, i posti e la tavola;
   - scienza: l'Italia fisica, dal vulcano alla grotta, dal lupo all'olivo;
   - vivo: la lingua come si parla davvero. */
Q.CATEGORIE = [
  { id: "grammatica", titolo: "Grammatica",
    sotto: "Dalla frase al discorso: congiuntivi, tempi verbali, pronomi e il periodo complesso.",
    literatur: "Serianni: Italiano — Grammatica italiana | Renzi/Salvi/Cardinaletti: Grande grammatica italiana di consultazione | Dardano/Trifone: Grammatica italiana | Treccani: La grammatica italiana",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-2-1.5-5-2-8-2v15c3 0 6 .5 8 2 2-1.5 5-2 8-2V3c-3 0-6 .5-8 2z"/><path d="M12 5v15"/></svg>' },
  { id: "cultura",    titolo: "Cultura",
    sotto: "Dai Romani a oggi: la storia, i posti e la tavola d'Italia.",
    literatur: "Storia d'Italia (Einaudi) | De Mauro: Storia linguistica dell'Italia unita | Ginsborg: Storia d'Italia dal dopoguerra a oggi",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9M9.5 21V9M14.5 21V9M19 21V9"/><path d="M3 9l9-5 9 5"/><path d="M4.5 9h15"/></svg>' },
  { id: "scienza",    titolo: "Scienza",
    sotto: "L'Italia fisica: vulcani, grotte, mari, clima, foreste e animali.",
    literatur: "Treccani: Enciclopedia Italiana | Pignatti: Flora d'Italia | ISTAT: Annuario statistico italiano",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20L10 7l4 7 2-3.5L21 20z"/><path d="M10 20a2 2 0 0 1 4 0"/></svg>' },
  { id: "vivo",       titolo: "Italiano vivo",
    sotto: "La lingua come si parla: modi di dire, dialetti, quotidianità.",
    literatur: "De Mauro: GRADIT | Bertinetto/Battacchi: Lessico di frequenza | Atlante linguistico italiano (ALI)",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>' }
];

Q.PERCORSO = [
  /* ---- grammatica ---- */
  { chiave: "aspetto",     cat: "grammatica", gruppo: "verbi", titolo: "Passato prossimo o imperfetto: azione conclusa e azione in corso" },
  { chiave: "cond-pres",   cat: "grammatica", gruppo: "verbi", titolo: "Condizionale presente: cortesia, supposizione, futuro nel passato" },
  { chiave: "futuro",      cat: "grammatica", gruppo: "verbi", titolo: "Futuro semplice e anteriore: previsioni e supposizioni" },
  { chiave: "partitivo",   cat: "grammatica", gruppo: "nome", titolo: "Partitivo e quantità: del, degli, un po' di" },
  { chiave: "prep-art",    cat: "grammatica", gruppo: "nome", titolo: "Preposizioni e articolati: di, a, da, in, su" },
  { chiave: "comparativi", cat: "grammatica", gruppo: "nome", titolo: "Comparativi e superlativi: migliore o più buono, -issimo" },
  { chiave: "indefiniti",  cat: "grammatica", gruppo: "nome", titolo: "Indefiniti: qualcuno, chiunque, niente, ognuno" },
  { chiave: "piacere",     cat: "grammatica", gruppo: "frase", titolo: "Verbi come piacere, mancare, bastare: la costruzione con l'indiretto" },
  { chiave: "cong-imp",    cat: "grammatica", gruppo: "verbi", titolo: "Congiuntivo imperfetto e trapassato" },
  { chiave: "cong-ind",    cat: "grammatica", gruppo: "verbi", titolo: "Congiuntivo o indicativo: la scelta del modo nelle subordinate" },
  { chiave: "pass-rem",    cat: "grammatica", gruppo: "verbi", titolo: "Passato remoto e trapassato remoto" },
  { chiave: "ipotesi",     cat: "grammatica", gruppo: "verbi", titolo: "Periodo ipotetico: realtà, possibilità, irrealtà" },
  { chiave: "cond-comp",   cat: "grammatica", gruppo: "verbi", titolo: "Condizionale composto: rimpianti e irrealità del passato" },
  { chiave: "alterati",    cat: "grammatica", gruppo: "nome", titolo: "Diminutivi e alterati: -ino, -etto, -one, -accio" },
  { chiave: "pron-comb",   cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi combinati: me lo, glielo, gliene" },
  { chiave: "pron-rel",    cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi relativi: che, cui, il quale, chi" },
  { chiave: "ne-ci",       cat: "grammatica", gruppo: "pronomi", titolo: "I pronomi ne e ci: usi oltre le basi" },
  { chiave: "gerundio",    cat: "grammatica", gruppo: "verbi", titolo: "Gerundio, stare per, fare causativo" },
  { chiave: "pronominali", cat: "grammatica", gruppo: "verbi", titolo: "Verbi pronominali: farcela, andarsene, avercela" },
  { chiave: "passiva",     cat: "grammatica", gruppo: "frase", titolo: "Passivo e si impersonale" },
  { chiave: "disc-ind",    cat: "grammatica", gruppo: "frase", titolo: "Discorso indiretto: i cambi di tempi, modi e pronomi" },
  { chiave: "connettivi",  cat: "grammatica", gruppo: "frase", titolo: "Connettori: tuttavia, affinché, di modo che" },
  { chiave: "dislocazioni", cat: "grammatica", gruppo: "frase", titolo: "Ordini marcati: dislocazioni a sinistra e a destra" },
  { chiave: "consecutio",  cat: "grammatica", gruppo: "verbi", titolo: "Concordanza dei tempi: congiuntivo e condizionale al passato" },
  /* ---- cultura ---- */
  { chiave: "cibo",          cat: "cultura", titolo: "La cucina: piatti, menu e tradizioni regionali" },
  { chiave: "riti-tavola",   cat: "cultura", titolo: "Il caffè e l'aperitivo: i rituali della tavola italiana" },
  { chiave: "citta-arte",    cat: "cultura", titolo: "Città d'arte: Roma, Firenze, Venezia, Napoli" },
  { chiave: "feste",         cat: "cultura", titolo: "Feste e sagre: carnevale, ferragosto, patroni" },
  { chiave: "roma-antica",   cat: "cultura", titolo: "Roma antica: storia, vita quotidiana e parole entrate in italiano" },
  { chiave: "comuni-dante",  cat: "cultura", titolo: "I comuni medievali e le corti: l'Italia dell'età di Dante" },
  { chiave: "rinascimento",  cat: "cultura", titolo: "Il Rinascimento: arte, mecenatismo e lessico dell'arte" },
  { chiave: "risorgimento",  cat: "cultura", titolo: "Il Risorgimento: l'unificazione politica e la costruzione della lingua nazionale" },
  { chiave: "novecento",     cat: "cultura", titolo: "L'Italia del Novecento: le guerre, il fascismo, la Repubblica" },
  { chiave: "italia-oggi",   cat: "cultura", titolo: "L'Italia di oggi: regioni, istituzioni, nord e sud" },
  { chiave: "borghi",        cat: "cultura", titolo: "Borghi, campagna e mare: il paesaggio dell'Italia minore" },
  { chiave: "musica-cinema", cat: "cultura", titolo: "Musica e cinema: dall'opera a Sanremo" },
  { chiave: "magna-grecia",  cat: "cultura", titolo: "I Greci in Italia: Magna Grecia e le sue città" },
  { chiave: "grand-tour",    cat: "cultura", titolo: "Il Grand Tour: l'Italia vista dagli stranieri" },
  { chiave: "emigrazione",   cat: "cultura", titolo: "L'emigrazione italiana: partenze, destini e ritorni" },
  { chiave: "moda-design",   cat: "cultura", titolo: "La moda e il design italiani: stilisti, marche, mestieri" },
  { chiave: "liuteria",      cat: "cultura", titolo: "La liuteria: Cremona e Venezia" },
  /* ---- scienza ---- */
  { chiave: "clima",            cat: "scienza", titolo: "Clima e stagioni: mediterraneo, alpino, padano" },
  { chiave: "mari",             cat: "scienza", titolo: "Il Mediterraneo: mari, coste, maree" },
  { chiave: "fiumi-laghi",      cat: "scienza", titolo: "Fiumi e laghi: il Po, Garda, Como" },
  { chiave: "animali",          cat: "scienza", titolo: "La fauna italiana: il lupo, l'orso marsicano, il delfino" },
  { chiave: "isole",            cat: "scienza", titolo: "Le isole: Sicilia, Sardegna e le minori" },
  { chiave: "geografia-fisica", cat: "scienza", titolo: "L'Italia fisica: Alpi, Appennini, isole" },
  { chiave: "vulcani",          cat: "scienza", titolo: "Vulcani e terremoti: cause, zone a rischio e sorveglianza" },
  { chiave: "uccelli",          cat: "scienza", titolo: "Gli uccelli migratori: specie, rotte e stagioni" },
  { chiave: "piante-foreste",   cat: "scienza", titolo: "Piante e foreste: faggi, castagni, pinete" },
  { chiave: "agricoltura",      cat: "scienza", titolo: "Vite, olivi e grano: l'agricoltura e il paesaggio" },
  { chiave: "corpo-salute",     cat: "scienza", titolo: "Il corpo e la salute: il lessico del medico" },
  { chiave: "grotte",           cat: "scienza", titolo: "Grotte e carsismo: come l'acqua scolpisce il sottosuolo" },
  { chiave: "ghiacciai",        cat: "scienza", titolo: "Ghiacciai e alta montagna: il mondo sopra i duemila metri" },
  { chiave: "parchi",           cat: "scienza", titolo: "Parchi e riserve: proteggere la natura" },
  { chiave: "energia",          cat: "scienza", titolo: "Energia e territorio: geotermia, idroelettrico, solare" },
  { chiave: "astro",            cat: "scienza", titolo: "Astronomia: stelle, pianeti e costellazioni" },
  /* ---- italiano vivo ---- */
  { chiave: "registro",     cat: "vivo", titolo: "Registro: tu, Lei e i gradi della cortesia" },
  { chiave: "esclamazioni", cat: "vivo", titolo: "Interiezioni: dai, vabbè, mah, caspita" },
  { chiave: "burocrazia",   cat: "vivo", titolo: "Sportelli e burocrazia: poste, banche, visite" },
  { chiave: "chat",         cat: "vivo", titolo: "Chat e messaggi: l'italiano scritto veloce" },
  { chiave: "modidire",     cat: "vivo", titolo: "I modi di dire: significato, origine e uso" },
  { chiave: "collocaz",     cat: "vivo", titolo: "Le collocazioni: le combinazioni fisse del verbo e del nome" },
  { chiave: "proverb",      cat: "vivo", titolo: "Proverbi e frasi fatte" },
  { chiave: "media",        cat: "vivo", titolo: "Giornali e TV: l'italiano dell'informazione" },
  { chiave: "ufficio",      cat: "vivo", titolo: "L'italiano del lavoro: riunioni, email, colleghi" },
  { chiave: "soprannomi",   cat: "vivo", titolo: "Nomi e soprannomi: come si chiamano gli italiani" },
  { chiave: "gerghi",       cat: "vivo", titolo: "L'italiano giovane: gergo e parlata di oggi" },
  { chiave: "dialett",      cat: "vivo", titolo: "Dialetti e regionalismi: l'italiano dei luoghi" },
  { chiave: "eufemismi",    cat: "vivo", titolo: "Eufemismi e iperbole: attenuare e esagerare" },
  { chiave: "canzoni",      cat: "vivo", titolo: "La canzone italiana: testo, lessico e grammatica nelle canzoni" }
];

/* I gruppi che partizionano la Grammatica. Ogni argomento di
   grammatica porta il suo "gruppo"; gli altri restano interi. */
Q.GRUPPI_GRAMM = [
  { id: "verbi",   titolo: "Verbi e tempi" },
  { id: "nome",    titolo: "Il sostantivo e le parole che lo accompagnano" },
  { id: "pronomi", titolo: "Pronomi e particelle" },
  { id: "frase",   titolo: "Frase e discorso" }
];
/* I gruppi di una categoria: solo la grammatica ne ha; per le
   altre la risposta è null, e la lista resta un'unica colonna. */
Q.gruppiDi = function (catId) { return catId === "grammatica" ? Q.GRUPPI_GRAMM : null; };

/* Il contratto del blocco lezione fra il tutore e Quaderno.
   Il tutore lo produce solo alla FINE della lezione. */
Q.FORMATO = [
  "[LESSON]",
  "title: <lesson title>",
  "topic: <roadmap key like cong-imp, or a short free topic name>",
  "[/LESSON]",
  "[VOCAB]",
  "italiano | definizione IN ITALIANO (no English) | nota (one per line, note optional)",
  "[/VOCAB]",
  "[GRAMMAR]",
  "title: <point name>",
  "rule: <one clear rule>",
  "example: <an example sentence>",
  "[/GRAMMAR]",
  "[EXERCISE]",
  "type: choice | fill-blank",
  "q: <question>",
  "a: <answer>",
  "pool: wrong1;;wrong2;;…  (choice type only, MANDATORY on EVERY choice exercise: at least 8 wrong answers, closely related to the right one — same tense or form family, near-miss spellings; the app shows the right answer plus 4 of these picked at random each round, so do NOT add an options line: the pool is where the wrong answers come from). fill-blank needs no pool",
  "[/EXERCISE]"
].join("\n");
