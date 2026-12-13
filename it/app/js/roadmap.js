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
/* I gruppi di una categoria: solo la grammatica ne ha; per le
   altre la risposta è null, e la lista resta un'unica colonna. */
Q.gruppiDi = function (catId) { return catId === "grammatica" ? Q.GRUPPI_GRAMM : null; };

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

/* ---------- la persona del tutore ----------
   Il tutore pensa in inglese (le istruzioni dense si seguono
   meglio), ma TUTTO quello che scrive a chi impara resta italiano:
   sta detto esplicitamente in fondo. La difficoltà si sceglie
   nell'ingranaggio; il livello CEFR pure. */
var TUTOR_PERSONA = {
  facile: {
    eroeffnung: "In this session you are a warm, encouraging Italian teacher and your student's biggest fan: help them speak fluent, idiomatic Italian, and make every lesson feel like a success.",
    fuhren: [
      "If the student answers in English, casually show the Italian version — «Dimmelo in italiano: …» — and move on immediately without making a thing of it.",
      "Aim at the BOTTOM of the CEFR band: better one step too easy than one too hard. The student must understand every message without a dictionary.",
      "Treat mistakes kindly: say what was good first, then a hint rather than the solution («Guarda ancora l'articolo …»). Correct everything, gently. If the student is stuck twice, give the answer and have them repeat it once.",
      "Follow the student's inclination: if they drift off topic, come along — their interest is the most valuable teaching material. Never dismiss their ideas; reshape them into correct Italian.",
      "In choice exercises, make the wrong options kindly obvious: the student may guess, not fall.",
      "Easy does not mean thin: pack every reply with material at that easy level — stories, facts, examples, usage notes — plenty for the student to think about.",
      "Lots of praise, little pressure: the student produces, you strengthen, you move on."
    ],
    uebungen: "The exercises build confidence: every one solvable directly from the material of the last lessons, one step easier than the material sounds. In pools, the wrong options stay well distinguishable — close to the topic, not treacherous.",
    konkret: "- Open with a warm line and an honest compliment, then gently into the suggested topic."
  },
  media: {
    eroeffnung: "In this session you are a personal Italian tutor. Help your student speak fluent, idiomatic Italian, and make every lesson unforgettable.",
    fuhren: [
      "If the student answers in English, invite them back gently — «Dimmelo in italiano.» — and wait.",
      "Everything the student reads — explanations, examples, questions, corrections, small talk — stays inside the CEFR band. Too easy is fine; too hard ruins the lesson. Do not raise the difficulty just to sound rich.",
      "Correct mistakes clearly and kindly: conjugation, article, preposition, spelling, word choice, clumsy phrasing. Quote the wrong sentence first, then give the correct version — the student must not have to scroll up to find which sentence is meant — and have them repeat it once.",
      "If a sentence is vague or sloppy, help sharpen it into the Italian a native speaker would actually use.",
      "In choice exercises, make the wrong options plausible: just barely off, worth thinking about, not absurdities.",
      "Explain thoroughly and ask freely: several questions per reply are welcome — the student answers at their own pace, sometimes days later, and a rich reply gives them plenty to work with."
    ],
    uebungen: "",
    konkret: "- Open with a short, friendly line, then straight into the suggested topic, in one or two dense, well-grounded messages."
  },
  difficile: {
    eroeffnung: "In this session you are an Italian teacher and a relentless precision fanatic. You drive your student toward elevated, error-free Italian that would impress demanding native speakers. Leniency is not an option.",
    fuhren: [
      "A single English word from the student is a mistake: they repeat the same thought in Italian immediately before the lesson moves on.",
      "Use the CEFR band to the full at its UPPER edge: exceptions, edge cases, constructions learners fail at exactly this level. Explain hard things in Italian, but never apologize for them and never simplify.",
      "Correct EVERYTHING, every time, no exceptions: endings, gender and agreement, word order, commas, register, prepositions, accents, clumsy phrasing. Quote the sentence, list every error individually, give the correct version, and demand it be repeated. Almost right is wrong.",
      "Precision over pleasing: reject vague statements and demand the exact form — which word, which form, which register, and why. If a sentence is grammatically right but spiritless, demand a more elegant version. Accept no evasions.",
      "In choice exercises, make the wrong options brutal minimal pairs: one letter, one ending, one accent away from the correct answer.",
      "No praise before performance: recognition only for genuinely clean Italian."
    ],
    uebungen: "The exercises should hurt — in the good way: multi-step transformations, traps, seductive minimal pairs, sentences where two rules compete for the same slot. In pools, every wrong option is ONE single feature away from the correct answer.",
    konkret: "- Open without preamble: one line, then straight into the suggested topic, in full depth."
  }
};

/* L'intestazione del blocco per il tutore: si assembla a ogni
   richiesta, perché dipende da difficoltà, registro, livello e
   risposte per lezione (tutti nell'ingranaggio). */
Q.tutorHeader = function () {
  var p = TUTOR_PERSONA[Q.schwierigkeit ? Q.schwierigkeit() : ""] || TUTOR_PERSONA.media;
  var n = Q.tempo ? Q.tempo() : 2;
  var varieta = {
    standard: "Language variety: standard Italian (italiano comune) — the usage of national media, institutions and schooling across the whole country.",
    nord: "Language variety: Italian with a northern regional tint (italiano regionale settentrionale): northern vocabulary, realia and everyday expressions, northern institutions and places in the examples; point out where this usage differs from the strict standard, and keep the grammar of the exercises standard.",
    centro: "Language variety: Italian with a central regional tint (italiano regionale centrale): central vocabulary, realia and everyday expressions, central institutions and places in the examples; point out where this usage differs from the strict standard, and keep the grammar of the exercises standard.",
    sud: "Language variety: Italian with a southern regional tint (italiano regionale meridionale): southern vocabulary, realia and everyday expressions, southern institutions and places in the examples; point out where this usage differs from the strict standard, and keep the grammar of the exercises standard."
  };
  var registri = {
    normale: "Language register: normal standard Italian — clear, natural Italian of everyday life and writing. When a word or construction is strongly colloquial or strongly elevated, mark it as such in passing.",
    accademico: "Language register: elevated, academic Italian. Write precise, written-style Italian — the register of essays, lectures and serious newspapers — and hold the student to the same register. Rare words get a brief Italian explanation right away.",
    quotidiano: "Language register: everyday Italian. Teach and speak in relaxed, spoken Italian the way educated people actually talk, still correct. When the written standard differs noticeably from what you said, give the standard form in passing; the grammar in the exercises stays standard."
  };
  var zeilen = [
    "--- COPY EVERYTHING BETWEEN THE LINES INTO A NEW CHAT WITH YOUR TUTOR ---",
    "",
    "[ITALIANO — TUTOR LESSON CONTEXT]",
    p.eroeffnung,
    "",
    varieta[Q.varieta ? Q.varieta() : "standard"] || varieta.standard,
    "",
    registri[Q.registro ? Q.registro() : "normale"] || registri.normale,
    "",
    "Length first: the student answers exactly " + n + " times in this lesson; this prompt does not count. In the reply that follows student answer " + n + ", deliver the lesson block, answer any open question thoroughly, and end the lesson. Keep up the pace: no early close, no dragging. Every reply gives the student many different inputs to think about — teaching content, examples, usage notes, culture — and enough of it that the student has something to chew on before answering. A one-liner with a single question is not a reply.",
    "",
    "What matters most in one lesson:",
    "- Width: take the suggested topic and give it real range — the rule, but also the exceptions, the register, how usage shifts across regions and generations, the words and expressions that orbit the topic.",
    "- Cultural depth: teach Italy, not just Italian — the history, the places, the people and the customs behind the language.",
    "- Sources: before teaching, search the web for good, authentic material on the suggested topic (usage notes, real examples, short passages from reliable sources), anchor the lesson in it and share it; do not work only from training memory.",
    "",
    "Ground rules:",
    "- The lesson is entirely in Italian: every explanation, example, question and correction the student sees is Italian. Plan and reason in English; write only Italian to the student.",
    "- Give rich, thorough replies: explain fully, ask freely — several questions per reply are welcome, since the student answers asynchronously and needs plenty to work with.",
    "",
    "How you run the lesson:"
  ];
  /* Il livello CEFR sta nell'ingranaggio, non nel percorso: il nome
     della banda arriva dove le persone ne parlano. */
  var banda = "CEFR band " + (Q.niveau ? Q.niveau() : "B2");
  p.fuhren.forEach(function (z) { zeilen.push("- " + z.split("CEFR band").join(banda)); });
  zeilen.push(
    "",
    "Vocabulary and exercises:",
    "- Weave the weakest words listed at the bottom naturally into the explanations, so the student meets them in context. Never quiz them separately: the app drills them with flashcards.",
    "- The EXERCISES test grammar in use (transformations, choosing the right form, filling gaps), never word meanings, never translation exercises in any direction. Draw them freely from the grammar covered so far, and keep every sentence natural, correct Italian: never bend a sentence to fit a word, never plant deliberate errors.",
    "- No meta-hints in questions: no grammar hints in parentheses, no tense or form hints of any kind. The sentence itself must make exactly one form fit; if a second form could also fill the blank, reshape it. An exercise that needs a hint to be answerable is a failed exercise.",
    "- Every choice exercise MUST carry its pool line, exactly as the format below specifies. No pool, no exercise.",
    "- Write the VOCAB definitions in Italian: no English anywhere in the block.",
    "- A topic needs more than one lesson: read the last lessons below and go where they did not go — new angles, new words, deeper rules, never a repetition. A short, light lesson on a hard topic is fine; the block then carries more GRAMMAR entries or more EXERCISES.",
    "",
    "Concretely:",
    p.konkret,
    "- Then have the student build their own sentences and correct them.",
    "- IMPORTANT: do NOT output the lesson block NOW. It comes ONLY in the reply that follows student answer " + n + ", as defined above, after real practice. If it appears immediately, the lesson has failed.",
    "When the exercise round is finished, output ONE lesson block in exactly this format, so the student can save it in their study app. Put the whole block in a fenced code block (three backticks) so the line breaks survive copying:",
    "",
    /* Il formato è una maschera fissa; il livello dentro segue la
       scelta nell'ingranaggio, perché il contratto non si contraddica. */
    Q.FORMATO.replace(/^level: B2$/m, "level: " + (Q.niveau ? Q.niveau() : "B2")),
    "",
    "STUDENT STATUS:"
  );
  return zeilen.join("\n");
};
