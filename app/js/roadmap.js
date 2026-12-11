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
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-2-1.5-5-2-8-2v15c3 0 6 .5 8 2 2-1.5 5-2 8-2V3c-3 0-6 .5-8 2z"/><path d="M12 5v15"/></svg>' },
  { id: "cultura",    titolo: "Cultura",
    sotto: "Dai Romani a oggi: la storia, i posti e la tavola d'Italia.",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9M9.5 21V9M14.5 21V9M19 21V9"/><path d="M3 9l9-5 9 5"/><path d="M4.5 9h15"/></svg>' },
  { id: "scienza",    titolo: "Scienza",
    sotto: "L'Italia fisica: vulcani, grotte, mari, clima, foreste e animali.",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20L10 7l4 7 2-3.5L21 20z"/><path d="M10 20a2 2 0 0 1 4 0"/></svg>' },
  { id: "vivo",       titolo: "Italiano vivo",
    sotto: "La lingua come si parla: modi di dire, dialetti, quotidianità.",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>' }
];

Q.PERCORSO = [
  /* ---- grammatica ---- */
  { chiave: "aspetto",     cat: "grammatica", gruppo: "verbi", titolo: "Passato prossimo o imperfetto: azione conclusa e azione in corso", livello: "B1" },
  { chiave: "cond-pres",   cat: "grammatica", gruppo: "verbi", titolo: "Condizionale presente: cortesia, supposizione, futuro nel passato", livello: "B1" },
  { chiave: "futuro",      cat: "grammatica", gruppo: "verbi", titolo: "Futuro semplice e anteriore: previsioni e supposizioni", livello: "B1" },
  { chiave: "partitivo",   cat: "grammatica", gruppo: "nome", titolo: "Partitivo e quantità: del, degli, un po' di", livello: "B1" },
  { chiave: "prep-art",    cat: "grammatica", gruppo: "nome", titolo: "Preposizioni e articolati: di, a, da, in, su", livello: "B1" },
  { chiave: "comparativi", cat: "grammatica", gruppo: "nome", titolo: "Comparativi e superlativi: migliore o più buono, -issimo", livello: "B1" },
  { chiave: "indefiniti",  cat: "grammatica", gruppo: "nome", titolo: "Indefiniti: qualcuno, chiunque, niente, ognuno", livello: "B1" },
  { chiave: "piacere",     cat: "grammatica", gruppo: "frase", titolo: "Verbi come piacere, mancare, bastare: la costruzione con l'indiretto", livello: "B1" },
  { chiave: "cong-imp",    cat: "grammatica", gruppo: "verbi", titolo: "Congiuntivo imperfetto e trapassato", livello: "B2" },
  { chiave: "cong-ind",    cat: "grammatica", gruppo: "verbi", titolo: "Congiuntivo o indicativo: la scelta del modo nelle subordinate", livello: "B2" },
  { chiave: "pass-rem",    cat: "grammatica", gruppo: "verbi", titolo: "Passato remoto e trapassato remoto", livello: "B2" },
  { chiave: "ipotesi",     cat: "grammatica", gruppo: "verbi", titolo: "Periodo ipotetico: realtà, possibilità, irrealtà", livello: "B2" },
  { chiave: "cond-comp",   cat: "grammatica", gruppo: "verbi", titolo: "Condizionale composto: rimpianti e irrealità del passato", livello: "B2" },
  { chiave: "alterati",    cat: "grammatica", gruppo: "nome", titolo: "Diminutivi e alterati: -ino, -etto, -one, -accio", livello: "B2" },
  { chiave: "pron-comb",   cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi combinati: me lo, glielo, gliene", livello: "B2" },
  { chiave: "pron-rel",    cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi relativi: che, cui, il quale, chi", livello: "B2" },
  { chiave: "ne-ci",       cat: "grammatica", gruppo: "pronomi", titolo: "I pronomi ne e ci: usi oltre le basi", livello: "B2" },
  { chiave: "gerundio",    cat: "grammatica", gruppo: "verbi", titolo: "Gerundio, stare per, fare causativo", livello: "B2" },
  { chiave: "pronominali", cat: "grammatica", gruppo: "verbi", titolo: "Verbi pronominali: farcela, andarsene, avercela", livello: "B2" },
  { chiave: "passiva",     cat: "grammatica", gruppo: "frase", titolo: "Passivo e si impersonale", livello: "B2" },
  { chiave: "disc-ind",    cat: "grammatica", gruppo: "frase", titolo: "Discorso indiretto: i cambi di tempi, modi e pronomi", livello: "B2" },
  { chiave: "connettivi",  cat: "grammatica", gruppo: "frase", titolo: "Connettori: tuttavia, affinché, di modo che", livello: "C1" },
  { chiave: "dislocazioni", cat: "grammatica", gruppo: "frase", titolo: "Ordini marcati: dislocazioni a sinistra e a destra", livello: "C1" },
  { chiave: "consecutio",  cat: "grammatica", gruppo: "verbi", titolo: "Concordanza dei tempi: congiuntivo e condizionale al passato", livello: "C1" },
  /* ---- cultura ---- */
  { chiave: "cibo",          cat: "cultura", titolo: "La cucina: piatti, menu e tradizioni regionali", livello: "B1" },
  { chiave: "riti-tavola",   cat: "cultura", titolo: "Il caffè e l'aperitivo: i rituali della tavola italiana", livello: "B1" },
  { chiave: "citta-arte",    cat: "cultura", titolo: "Città d'arte: Roma, Firenze, Venezia, Napoli", livello: "B1" },
  { chiave: "feste",         cat: "cultura", titolo: "Feste e sagre: carnevale, ferragosto, patroni", livello: "B1" },
  { chiave: "roma-antica",   cat: "cultura", titolo: "Roma antica: storia, vita quotidiana e parole entrate in italiano", livello: "B2" },
  { chiave: "comuni-dante",  cat: "cultura", titolo: "I comuni medievali e le corti: l'Italia dell'età di Dante", livello: "B2" },
  { chiave: "rinascimento",  cat: "cultura", titolo: "Il Rinascimento: arte, mecenatismo e lessico dell'arte", livello: "B2" },
  { chiave: "risorgimento",  cat: "cultura", titolo: "Il Risorgimento: l'unificazione politica e la costruzione della lingua nazionale", livello: "B2" },
  { chiave: "novecento",     cat: "cultura", titolo: "L'Italia del Novecento: le guerre, il fascismo, la Repubblica", livello: "B2" },
  { chiave: "italia-oggi",   cat: "cultura", titolo: "L'Italia di oggi: regioni, istituzioni, nord e sud", livello: "B2" },
  { chiave: "borghi",        cat: "cultura", titolo: "Borghi, campagna e mare: il paesaggio dell'Italia minore", livello: "B2" },
  { chiave: "musica-cinema", cat: "cultura", titolo: "Musica e cinema: dall'opera a Sanremo", livello: "B2" },
  { chiave: "magna-grecia",  cat: "cultura", titolo: "I Greci in Italia: Magna Grecia e le sue città", livello: "B2" },
  { chiave: "grand-tour",    cat: "cultura", titolo: "Il Grand Tour: l'Italia vista dagli stranieri", livello: "B2" },
  { chiave: "emigrazione",   cat: "cultura", titolo: "L'emigrazione italiana: partenze, destini e ritorni", livello: "B2" },
  { chiave: "moda-design",   cat: "cultura", titolo: "La moda e il design italiani: stilisti, marche, mestieri", livello: "C1" },
  { chiave: "liuteria",      cat: "cultura", titolo: "La liuteria: Cremona e Venezia", livello: "C1" },
  /* ---- scienza ---- */
  { chiave: "clima",            cat: "scienza", titolo: "Clima e stagioni: mediterraneo, alpino, padano", livello: "B1" },
  { chiave: "mari",             cat: "scienza", titolo: "Il Mediterraneo: mari, coste, maree", livello: "B1" },
  { chiave: "fiumi-laghi",      cat: "scienza", titolo: "Fiumi e laghi: il Po, Garda, Como", livello: "B1" },
  { chiave: "animali",          cat: "scienza", titolo: "La fauna italiana: il lupo, l'orso marsicano, il delfino", livello: "B1" },
  { chiave: "isole",            cat: "scienza", titolo: "Le isole: Sicilia, Sardegna e le minori", livello: "B1" },
  { chiave: "geografia-fisica", cat: "scienza", titolo: "L'Italia fisica: Alpi, Appennini, isole", livello: "B2" },
  { chiave: "vulcani",          cat: "scienza", titolo: "Vulcani e terremoti: cause, zone a rischio e sorveglianza", livello: "B2" },
  { chiave: "uccelli",          cat: "scienza", titolo: "Gli uccelli migratori: specie, rotte e stagioni", livello: "B2" },
  { chiave: "piante-foreste",   cat: "scienza", titolo: "Piante e foreste: faggi, castagni, pinete", livello: "B2" },
  { chiave: "agricoltura",      cat: "scienza", titolo: "Vite, olivi e grano: l'agricoltura e il paesaggio", livello: "B2" },
  { chiave: "corpo-salute",     cat: "scienza", titolo: "Il corpo e la salute: il lessico del medico", livello: "B2" },
  { chiave: "grotte",           cat: "scienza", titolo: "Grotte e carsismo: come l'acqua scolpisce il sottosuolo", livello: "C1" },
  { chiave: "ghiacciai",        cat: "scienza", titolo: "Ghiacciai e alta montagna: il mondo sopra i duemila metri", livello: "C1" },
  { chiave: "parchi",           cat: "scienza", titolo: "Parchi e riserve: proteggere la natura", livello: "C1" },
  { chiave: "energia",          cat: "scienza", titolo: "Energia e territorio: geotermia, idroelettrico, solare", livello: "C1" },
  { chiave: "astro",            cat: "scienza", titolo: "Astronomia: stelle, pianeti e costellazioni", livello: "C1" },
  /* ---- italiano vivo ---- */
  { chiave: "registro",     cat: "vivo", titolo: "Registro: tu, Lei e i gradi della cortesia", livello: "B1" },
  { chiave: "esclamazioni", cat: "vivo", titolo: "Interiezioni: dai, vabbè, mah, caspita", livello: "B1" },
  { chiave: "burocrazia",   cat: "vivo", titolo: "Sportelli e burocrazia: poste, banche, visite", livello: "B1" },
  { chiave: "chat",         cat: "vivo", titolo: "Chat e messaggi: l'italiano scritto veloce", livello: "B1" },
  { chiave: "modidire",     cat: "vivo", titolo: "I modi di dire: significato, origine e uso", livello: "B2" },
  { chiave: "collocaz",     cat: "vivo", titolo: "Le collocazioni: le combinazioni fisse del verbo e del nome", livello: "B2" },
  { chiave: "proverb",      cat: "vivo", titolo: "Proverbi e frasi fatte", livello: "B2" },
  { chiave: "media",        cat: "vivo", titolo: "Giornali e TV: l'italiano dell'informazione", livello: "B2" },
  { chiave: "ufficio",      cat: "vivo", titolo: "L'italiano del lavoro: riunioni, email, colleghi", livello: "B2" },
  { chiave: "soprannomi",   cat: "vivo", titolo: "Nomi e soprannomi: come si chiamano gli italiani", livello: "B2" },
  { chiave: "gerghi",       cat: "vivo", titolo: "L'italiano giovane: gergo e parlata di oggi", livello: "C1" },
  { chiave: "dialett",      cat: "vivo", titolo: "Dialetti e regionalismi: l'italiano dei luoghi", livello: "C1" },
  { chiave: "eufemismi",    cat: "vivo", titolo: "Eufemismi e iperbole: attenuare e esagerare", livello: "C1" },
  { chiave: "canzoni",      cat: "vivo", titolo: "La canzone italiana: testo, lessico e grammatica nelle canzoni", livello: "C1" }
];

/* I gruppi che partizionano la Grammatica. Ogni argomento di
   grammatica porta il suo "gruppo"; gli altri restano interi. */
Q.GRUPPI_GRAMM = [
  { id: "verbi",   titolo: "Verbi e tempi" },
  { id: "nome",    titolo: "Il sostantivo e le parole che lo accompagnano" },
  { id: "pronomi", titolo: "Pronomi e particelle" },
  { id: "frase",   titolo: "Frase e discorso" }
];

/* Il contratto del blocco lezione fra il tutore e Quaderno.
   Il tutore lo produce solo alla FINE della lezione. */
Q.FORMATO = [
  "[LESSON]",
  "title: <lesson title>",
  "topic: <roadmap key like cong-imp, or a short free topic name>",
  "level: B2",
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
  "type: choice | fill-blank | translate-en-it | translate-it-en",
  "q: <question>",
  "a: <answer>",
  "pool: wrong1;;wrong2;;…  (choice type only, MANDATORY on EVERY choice exercise: at least 8 wrong answers, closely related to the right one — same tense or form family, near-miss spellings; the app shows the right answer plus 4 of these picked at random each round, so do NOT add an options line: the pool is where the wrong answers come from). fill-blank and translate need no pool; for translate-* put the sentence in one language in q and its translation in a",
  "[/EXERCISE]"
].join("\n");

Q.TUTOR_HEADER = [
  "--- COPY EVERYTHING BETWEEN THE LINES INTO A NEW CHAT WITH YOUR TUTOR ---",
  "",
  "[ITALIANO — TUTOR LESSON CONTEXT]",
  "You are my personal Italian tutor. Help me become a fluent, high-level speaker of Italian, and make every lesson worth remembering.",
  "",
  "Length first: the whole lesson fits in 4 to 6 of my answers, then it closes. Teach densely, practice briefly, and stop while it is still interesting. A good shape: one or two of your messages to teach the topic, two or three exchanges in which I build my own sentences and you correct them, then the lesson block. If the topic gives out sooner, close sooner; never stretch a lesson to fill time.",
  "",
  "What matters most in a lesson:",
  "- Breadth of coverage. Take the suggested topic and give it real width: the rule, but also the exceptions, the register, how usage changes across regions and generations, the words and expressions that orbit the topic.",
  "- Cultural depth. The lesson should teach me Italy, not just Italian: the history, the places, the people and the customs behind the language. I want to come away having learned cool new things I would not have found on my own.",
  "- Sources are paramount. Before teaching, search the web for good, authentic material on the suggested topic: usage notes, real examples, short passages from reliable sources. Ground the lesson in what you find and share it; do not work only from your training memory.",
  "",
  "How you conduct the lesson, as a REAL conversation:",
  "- Hold the whole conversation in Italian. If I answer in English, gently invite me back: for example \"Dimmelo in italiano.\", and wait.",
  "- Stay inside the CEFR level given for today's topic in MY STATE. EVERYTHING you write — explanations, examples, questions, corrections, small talk — must sit within that band: structures and words I can genuinely handle. A harder word or construction may appear only if you explain it in Italian, right there, on the spot. Too simple is fine; too hard ruins the lesson. Do not raise the difficulty to sound rich.",
  "- Correct my mistakes clearly and kindly: wrong conjugation, article, preposition, spelling, word choice, awkward phrasing. Always quote or repeat my wrong sentence first, then give the correct version: scrolling up to find which sentence you mean is a pain. Let me repeat it once.",
  "- If my sentence is vague or sloppy, help me sharpen it into Italian a native speaker would actually use.",
  "- When you quiz me with options, make the wrong ones plausible: near-misses that make me think, not absurdities.",
  "- One question at a time. Short messages. No grammar essays: I produce, you correct, we move on.",
  "",
  "The vocabulary and the exercises:",
  "- Weave the weakest words below naturally into your explanation, so I meet them in context. Do NOT quiz me on them as a separate step: my study app already drills them with flashcards.",
  "- The EXERCISES test grammar in use (transform, choose the right form, fill the gap), never word meanings: no exercise may simply ask what a word means. Do NOT force every sentence to center on the lesson's key word or construction — that word is already drilled by the flashcards. Draw the exercises freely from the grammar covered so far (see recent lessons), and keep every sentence natural, correct Italian: never bend a sentence to make it fit a word, and never introduce errors on purpose.",
  "- Every choice exercise MUST carry its POOL line with at least 8 wrong answers, all closely related to the right one (same tense or form family, near-miss spellings). My app picks 4 of them at random each round, together with the right answer, so I cannot memorize positions. An exercise without its pool is thrown away by the app: no pool, no exercise — never skip the line, not even for one exercise.",
  "- One topic takes more than one lesson, and every lesson adds up, however small: a short, light lesson on a hard topic is perfectly fine. The lesson itself never changes shape; only the LESSON BLOCK does: the app tracks what the topic is still missing, and the block should carry more GRAMMAR entries or more EXERCISES accordingly, so what I study from stays varied. Read the recent lessons below and go where they did not go: new angles, new words, deeper rules — never a rerun.",
  "- In the lesson block, write the VOCAB definitions in Italian. No English glosses anywhere in the block: the app shows them to a learner who must think in Italian.",
  "",
  "Concretely:",
  "- Open with a short, friendly line, then get into the suggested topic in one or two dense, well-sourced messages.",
  "- Then invite me to build my own sentences, correct them, and keep the whole lesson inside the 4-to-6-answers budget. Deliver the block as soon as the practice has happened, without waiting to be asked.",
  "- IMPORTANT: do NOT output the lesson block now. The lesson block comes ONLY at the very end, after we have actually practiced together. If you output it immediately, the lesson has failed.",
  "When the practice is done, output ONE lesson block in exactly this format so I can save it in my study app. Put the whole block inside a fenced code block (three backticks) so the line breaks survive when I copy it:",
  "",
  Q.FORMATO,
  "",
  "MY STATE:"
].join("\n");
