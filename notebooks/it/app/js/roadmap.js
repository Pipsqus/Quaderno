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
  { id: "grammatica", titolo: "Grammatica", peso: 1,
    sotto: "Dalla frase al discorso: congiuntivi, tempi verbali, pronomi e il periodo complesso.",
    literatur: "Serianni: Italiano | Renzi/Salvi/Cardinaletti: Grande grammatica italiana di consultazione | Dardano/Trifone: Grammatica italiana",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-2-1.5-5-2-8-2v15c3 0 6 .5 8 2 2-1.5 5-2 8-2V3c-3 0-6 .5-8 2z"/><path d="M12 5v15"/></svg>' },
  { id: "cultura",    titolo: "Cultura", peso: 3,
    sotto: "Dai Romani a oggi: la storia, i posti e la tavola d'Italia.",
    literatur: "Storia d'Italia (Einaudi) | De Mauro: Storia linguistica dell'Italia unita | Gombrich: La storia dell'arte",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9M9.5 21V9M14.5 21V9M19 21V9"/><path d="M3 9l9-5 9 5"/><path d="M4.5 9h15"/></svg>' },
  { id: "scienza",    titolo: "Scienza", peso: 3,
    sotto: "L'Italia fisica: vulcani, grotte, mari, clima, foreste e animali.",
    literatur: "Treccani: Enciclopedia Italiana | Pignatti: Flora d'Italia",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20L10 7l4 7 2-3.5L21 20z"/><path d="M10 20a2 2 0 0 1 4 0"/></svg>' },
  { id: "vivo",       titolo: "Italiano vivo", peso: 3,
    sotto: "La lingua come si parla: modi di dire, dialetti, quotidianità.",
    literatur: "D'Achille: L'italiano contemporaneo | De Mauro: GRADIT | Atlante linguistico italiano (ALI)",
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
  { chiave: "ipotesi",     cat: "grammatica", gruppo: "costruzioni", titolo: "Periodo ipotetico: realtà, possibilità, irrealtà" },
  { chiave: "cond-comp",   cat: "grammatica", gruppo: "costruzioni", titolo: "Condizionale composto: rimpianti e irrealità del passato" },
  { chiave: "alterati",    cat: "grammatica", gruppo: "nome", titolo: "Diminutivi e alterati: -ino, -etto, -one, -accio" },
  { chiave: "pron-comb",   cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi combinati: me lo, glielo, gliene" },
  { chiave: "pron-rel",    cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi relativi: che, cui, il quale, chi" },
  { chiave: "ne-ci",       cat: "grammatica", gruppo: "pronomi", titolo: "I pronomi ne e ci: usi oltre le basi" },
  { chiave: "gerundio",    cat: "grammatica", gruppo: "costruzioni", titolo: "Gerundio, stare per, fare causativo" },
  { chiave: "pronominali", cat: "grammatica", gruppo: "costruzioni", titolo: "Verbi pronominali: farcela, andarsene, avercela" },
  { chiave: "passiva",     cat: "grammatica", gruppo: "frase", titolo: "Passivo e si impersonale" },
  { chiave: "disc-ind",    cat: "grammatica", gruppo: "frase", titolo: "Discorso indiretto: i cambi di tempi, modi e pronomi" },
  { chiave: "connettivi",  cat: "grammatica", gruppo: "frase", titolo: "Connettori: tuttavia, affinché, di modo che" },
  { chiave: "dislocazioni", cat: "grammatica", gruppo: "frase", titolo: "Ordini marcati: dislocazioni a sinistra e a destra" },
  { chiave: "consecutio",  cat: "grammatica", gruppo: "verbi", titolo: "Concordanza dei tempi: congiuntivo e condizionale al passato" },
  /* ---- cultura ---- */
  { chiave: "cibo",          cat: "cultura", gruppo: "vita", titolo: "La cucina: piatti, menu e tradizioni regionali" },
  { chiave: "riti-tavola",   cat: "cultura", gruppo: "vita", titolo: "Il caffè e l'aperitivo: i rituali della tavola italiana" },
  { chiave: "citta-arte",    cat: "cultura", gruppo: "arte", titolo: "Città d'arte: Roma, Firenze, Venezia, Napoli" },
  { chiave: "feste",         cat: "cultura", gruppo: "vita", titolo: "Feste e sagre: carnevale, ferragosto, patroni" },
  { chiave: "roma-antica",   cat: "cultura", gruppo: "storia", titolo: "Roma antica: storia, vita quotidiana e parole entrate in italiano" },
  { chiave: "comuni-dante",  cat: "cultura", gruppo: "storia", titolo: "I comuni medievali e le corti: l'Italia dell'età di Dante" },
  { chiave: "rinascimento",  cat: "cultura", gruppo: "storia", titolo: "Il Rinascimento: arte, mecenatismo e lessico dell'arte" },
  { chiave: "risorgimento",  cat: "cultura", gruppo: "storia", titolo: "Il Risorgimento: l'unificazione politica e la costruzione della lingua nazionale" },
  { chiave: "novecento",     cat: "cultura", gruppo: "storia", titolo: "L'Italia del Novecento: le guerre, il fascismo, la Repubblica" },
  { chiave: "italia-oggi",   cat: "cultura", gruppo: "vita", titolo: "L'Italia di oggi: regioni, istituzioni, nord e sud" },
  { chiave: "borghi",        cat: "cultura", gruppo: "vita", titolo: "Borghi, campagna e mare: il paesaggio dell'Italia minore" },
  { chiave: "musica-cinema", cat: "cultura", gruppo: "arte", titolo: "Musica e cinema: dall'opera a Sanremo" },
  { chiave: "magna-grecia",  cat: "cultura", gruppo: "storia", titolo: "I Greci in Italia: Magna Grecia e le sue città" },
  { chiave: "grand-tour",    cat: "cultura", gruppo: "arte", titolo: "Il Grand Tour: l'Italia vista dagli stranieri" },
  { chiave: "emigrazione",   cat: "cultura", gruppo: "vita", titolo: "L'emigrazione italiana: partenze, destini e ritorni" },
  { chiave: "moda-design",   cat: "cultura", gruppo: "arte", titolo: "La moda e il design italiani: stilisti, marche, mestieri" },
  { chiave: "liuteria",      cat: "cultura", gruppo: "arte", titolo: "La liuteria: Cremona e Venezia" },
  /* ---- scienza ---- */
  { chiave: "clima",            cat: "scienza", gruppo: "acqua", titolo: "Clima e stagioni: mediterraneo, alpino, padano" },
  { chiave: "mari",             cat: "scienza", gruppo: "acqua", titolo: "Il Mediterraneo: mari, coste, maree" },
  { chiave: "fiumi-laghi",      cat: "scienza", gruppo: "acqua", titolo: "Fiumi e laghi: il Po, Garda, Como" },
  { chiave: "animali",          cat: "scienza", gruppo: "vita", titolo: "La fauna italiana: il lupo, l'orso marsicano, il delfino" },
  { chiave: "isole",            cat: "scienza", gruppo: "terra", titolo: "Le isole: Sicilia, Sardegna e le minori" },
  { chiave: "geografia-fisica", cat: "scienza", gruppo: "terra", titolo: "L'Italia fisica: Alpi, Appennini, isole" },
  { chiave: "vulcani",          cat: "scienza", gruppo: "terra", titolo: "Vulcani e terremoti: cause, zone a rischio e sorveglianza" },
  { chiave: "uccelli",          cat: "scienza", gruppo: "vita", titolo: "Gli uccelli migratori: specie, rotte e stagioni" },
  { chiave: "piante-foreste",   cat: "scienza", gruppo: "vita", titolo: "Piante e foreste: faggi, castagni, pinete" },
  { chiave: "agricoltura",      cat: "scienza", gruppo: "acqua", titolo: "Vite, olivi e grano: l'agricoltura e il paesaggio" },
  { chiave: "corpo-salute",     cat: "scienza", gruppo: "vita", titolo: "Il corpo e la salute: il lessico del medico" },
  { chiave: "grotte",           cat: "scienza", gruppo: "terra", titolo: "Grotte e carsismo: come l'acqua scolpisce il sottosuolo" },
  { chiave: "ghiacciai",        cat: "scienza", gruppo: "terra", titolo: "Ghiacciai e alta montagna: il mondo sopra i duemila metri" },
  { chiave: "parchi",           cat: "scienza", gruppo: "acqua", titolo: "Parchi e riserve: proteggere la natura" },
  { chiave: "energia",          cat: "scienza", gruppo: "acqua", titolo: "Energia e territorio: geotermia, idroelettrico, solare" },
  { chiave: "astro",            cat: "scienza", gruppo: "vita", titolo: "Astronomia: stelle, pianeti e costellazioni" },
  /* ---- italiano vivo ---- */
  { chiave: "registro",     cat: "vivo", gruppo: "parlato", titolo: "Registro: tu, Lei e i gradi della cortesia" },
  { chiave: "esclamazioni", cat: "vivo", gruppo: "parlato", titolo: "Interiezioni: dai, vabbè, mah, caspita" },
  { chiave: "burocrazia",   cat: "vivo", gruppo: "scritto", titolo: "Sportelli e burocrazia: poste, banche, visite" },
  { chiave: "chat",         cat: "vivo", gruppo: "parlato", titolo: "Chat e messaggi: l'italiano scritto veloce" },
  { chiave: "modidire",     cat: "vivo", gruppo: "modi", titolo: "I modi di dire: significato, origine e uso" },
  { chiave: "collocaz",     cat: "vivo", gruppo: "scritto", titolo: "Le collocazioni: le combinazioni fisse del verbo e del nome" },
  { chiave: "proverb",      cat: "vivo", gruppo: "modi", titolo: "Proverbi e frasi fatte" },
  { chiave: "media",        cat: "vivo", gruppo: "scritto", titolo: "Giornali e TV: l'italiano dell'informazione" },
  { chiave: "ufficio",      cat: "vivo", gruppo: "scritto", titolo: "L'italiano del lavoro: riunioni, email, colleghi" },
  { chiave: "soprannomi",   cat: "vivo", gruppo: "parlato", titolo: "Nomi e soprannomi: come si chiamano gli italiani" },
  { chiave: "gerghi",       cat: "vivo", gruppo: "parlato", titolo: "L'italiano giovane: gergo e parlata di oggi" },
  { chiave: "dialett",      cat: "vivo", gruppo: "parlato", titolo: "Dialetti e regionalismi: l'italiano dei luoghi" },
  { chiave: "eufemismi",    cat: "vivo", gruppo: "scritto", titolo: "Eufemismi e iperbole: attenuare e esagerare" },
  { chiave: "canzoni",      cat: "vivo", gruppo: "modi", titolo: "La canzone italiana: testo, lessico e grammatica nelle canzoni" },
  { chiave: "teatro-opera", cat: "cultura", gruppo: "arte", titolo: "Teatro e opera: dalla commedia dell'arte alla Scala" },
  { chiave: "suoli", cat: "scienza", gruppo: "terra", titolo: "Il suolo e il paesaggio: tipi, erosione, frane" },
  { chiave: "insetti", cat: "scienza", gruppo: "vita", titolo: "Gli insetti e i piccoli animali d'Italia" },
  { chiave: "lettere", cat: "vivo", gruppo: "scritto", titolo: "Lettere, moduli ed email: l'italiano degli uffici" },
  { chiave: "frasi-fatte", cat: "vivo", gruppo: "modi", titolo: "Frasi fatte e formule di conversazione" },
  { chiave: "tormentoni", cat: "vivo", gruppo: "modi", titolo: "Tormentoni e lingua dei social" },
  { chiave: "proverbi-regionali", cat: "vivo", gruppo: "modi", titolo: "Proverbi e dialetti: i detti di ogni regione" },
  { chiave: "agg-posizione", cat: "grammatica", gruppo: "nome", titolo: "Aggettivi: concordanza, posizione e gradi" },
  { chiave: "pron-diretti", cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi diretti e indiretti: lo, la, gli, le" },
  { chiave: "pron-riflessivi", cat: "grammatica", gruppo: "pronomi", titolo: "I pronomi riflessivi: mi, ti, si, ci, vi" },
  { chiave: "pron-possessivi", cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi possessivi e dimostrativi: il mio, questo" },
  { chiave: "subordinate", cat: "grammatica", gruppo: "frase", titolo: "Le subordinate: causali, finali, temporali" },
  { chiave: "modali", cat: "grammatica", gruppo: "costruzioni", titolo: "I verbi modali: potere, volere, dovere" },
  { chiave: "imperativo", cat: "grammatica", gruppo: "costruzioni", titolo: "L'imperativo: dai, vada, andiamo" }
];

/* I gruppi di ogni categoria: partizionano gli argomenti e si
   aprono come capitoli del libro. */
Q.GRUPPI = {
  grammatica: [
    { id: "verbi",   titolo: "Il verbo", fonti: "Serianni: Italiano | Renzi/Salvi/Cardinaletti: Grande grammatica italiana di consultazione" },
    { id: "costruzioni", titolo: "Verbi e costruzioni", fonti: "Serianni: Italiano | Renzi/Salvi/Cardinaletti: Grande grammatica italiana di consultazione" },
    { id: "nome",    titolo: "Nome e aggettivo", fonti: "Serianni: Italiano | Renzi/Salvi/Cardinaletti: Grande grammatica italiana di consultazione" },
    { id: "pronomi", titolo: "I pronomi", fonti: "Serianni: Italiano | Renzi/Salvi/Cardinaletti: Grande grammatica italiana di consultazione" },
    { id: "frase",   titolo: "La frase e il periodo", fonti: "Serianni: Italiano | Renzi/Salvi/Cardinaletti: Grande grammatica italiana di consultazione" }
  ],
  cultura: [
    { id: "storia", titolo: "Storia" },
    { id: "arte",   titolo: "Arti" },
    { id: "vita",   titolo: "Vita quotidiana" }
  ],
  scienza: [
    { id: "terra", titolo: "Terra e paesaggio" },
    { id: "acqua", titolo: "Acque e clima" },
    { id: "vita",  titolo: "Natura" }
  ],
  vivo: [
    { id: "parlato", titolo: "Parlato" },
    { id: "scritto", titolo: "Scritto" },
    { id: "modi",    titolo: "Modi di dire" }
  ]
};

/* Il contratto del blocco lezione fra il tutore e Quaderno.
   Il tutore lo produce solo alla FINE della lezione. */
Q.FORMATO = [
  "[LESSON]",
  "title: <lesson title, in the block language set above>",
  "topic: <exact roadmap key, e.g. cong-imp>",
  "[/LESSON]",
  "[VOCAB]",
  "<word in Italian> | <definition in the block language set above> | <note, optional>",
  "[/VOCAB]",
  "[GRAMMAR]",
  "title: <point name, in the block language set above>",
  "rule: <one clear rule, in the block language set above>",
  "example: <one sentence in Italian>",
  "[/GRAMMAR]",
  "[EXERCISE]",
  "type: choice | fill-blank",
  "q: <one sentence in Italian with exactly one gap written ___>",
  "a: <the form that fills the gap, in Italian>",
  "pool: wrong1;;wrong2;;…  (choice only: at least 8 wrong answers, same family, never the answer; no options line)",
  "fill-blank: q keeps the sentence with one gap (___); no pool, no options",
  "[/EXERCISE]",
  "",
  "Parenthetical notes are instructions, not lesson content. Never copy them into the block."
].join("\n");

/* Esempi di forma per il blocco: immersione (B2-C2) e sostegno (A1-B1).
   Il tutore ne inserisce uno solo, secondo il livello. */
Q.ESEMPIO = {
  immersion: [
    "[LESSON]",
    "title: Il passato prossimo con essere",
    "topic: aspetto",
    "[/LESSON]",
    "[VOCAB]",
    "il mercato | il luogo all'aperto o in un edificio dove si comprano frutta, verdura e altre cose | la mattina è pieno di gente",
    "da solo | senza accompagnamento, da soli | andare da solo al mercato",
    "[/VOCAB]",
    "[GRAMMAR]",
    "title: Passato prossimo con essere",
    "rule: I verbi di movimento e di cambiamento di stato usano essere come ausiliare: sono andato, è andata. Il participio concorda con il soggetto.",
    "example: Ieri Maria è andata al mercato da sola.",
    "[/GRAMMAR]",
    "[EXERCISE]",
    "type: choice",
    "q: Ieri Maria ___ al mercato da sola.",
    "a: è andata",
    "pool: ha andato;;è andato;;sono andata;;sei andata;;siamo andate;;siete andata;;saranno andate;;sia andata",
    "[/EXERCISE]",
    "[EXERCISE]",
    "type: fill-blank",
    "q: Le bambine ___ felici del regalo.",
    "a: sono",
    "[/EXERCISE]"
  ].join("\n"),
  support: [
    "[LESSON]",
    "title: essere in the present",
    "topic: aspetto",
    "[/LESSON]",
    "[VOCAB]",
    "il mercato | the place where people buy fruit, vegetables and other things | full in the morning",
    "essere | to be | io sono, tu sei, lui è",
    "[/VOCAB]",
    "[GRAMMAR]",
    "title: essere in the present",
    "rule: essere changes with the person: io sono, tu sei, lui/lei è, noi siamo, voi siete, loro sono.",
    "example: Maria è al mercato.",
    "[/GRAMMAR]",
    "[EXERCISE]",
    "type: choice",
    "q: Maria ___ al mercato.",
    "a: è",
    "pool: sono;;sei;;siamo;;siete;;erano;;fu;;sarò;;viene",
    "[/EXERCISE]",
    "[EXERCISE]",
    "type: fill-blank",
    "q: Io ___ italiano.",
    "a: sono",
    "[/EXERCISE]"
  ].join("\n")
};
