/* ============================================================
   Quaderno -- tutor: the block the student pastes into the AI tutor.
   One text for every notebook, written as a short protocol:
   search first, count user messages literally, one task per
   reply, block only in the final reply. The CEFR level from the
   settings parameterises everything (Q.profiloLivello): language
   mode, sentence difficulty, glossing, sources, block targets,
   exercise mix. Culture is not capped by the level; the level
   caps only the target language the student must understand or
   produce. Register follows topic and source, never a setting.
   ============================================================ */
window.Q = window.Q || {};

Q.profiloLivello = function (livello, lingua) {
  lingua = lingua || "Italian";
  var profili = {
    A1: {
      frasi: "one-clause sentences and memorised chunks",
      ambito: "Correct meaning-blocking errors only",
      glossQty: "every new word",
      fonte: "a dictionary or graded grammar page",
      vocab: 5, grammatica: 1, exBase: 4, exMax: 8,
      mix: "mostly choice",
      risposta: "the missing form only",
      def: "short English gloss per word",
      regola: "one short English rule",
      reach: "Explain the topic receptively in English with target examples; student production and exercises only at/below A1, the pattern only in controlled examples",
      stile: "Simple everyday target material; never academic"
    },
    A2: {
      frasi: "short sentences",
      ambito: "Correct word order, gender, and basic verb forms",
      glossQty: "every new word",
      fonte: "a simple grammar or dictionary page",
      vocab: 6, grammatica: 1, exBase: 5, exMax: 10,
      mix: "mostly choice",
      risposta: "the missing form only",
      def: "simple English definition per word",
      regola: "one short English rule",
      reach: "Explain the topic receptively in English with target examples; student production and exercises only at/below A2, the pattern only in controlled examples",
      stile: "Simple everyday target material; never academic"
    },
    B1: {
      frasi: "connected simple sentences",
      ambito: "Correct endings, word order, prepositions, and connectors",
      glossQty: "new words at first use",
      fonte: "a clear explanatory page",
      vocab: 7, grammatica: 2, exBase: 6, exMax: 12,
      mix: "mostly choice",
      risposta: "the missing form or a short phrase",
      def: "simple English definition per word",
      regola: "simple English rule",
      reach: "Explain the topic receptively in English with target examples; student production and exercises only at/below B1, the pattern in controlled examples",
      stile: "Clear neutral target material unless topic/source demands otherwise"
    },
    B2: {
      frasi: "natural full sentences",
      ambito: "Correct all errors in the list",
      glossQty: "rare words",
      fonte: "an authentic article or reference page",
      vocab: 8, grammatica: 2, exBase: 6, exMax: 18,
      mix: "mostly fill-blank",
      risposta: "the missing form or the whole transformed sentence",
      def: "in " + lingua + " with common words",
      regola: "clear rule in " + lingua,
      reach: "Teach the topic at B2; above-band points become a receptive note in " + lingua + ", production stays at B2",
      stile: "Register follows topic and source"
    },
    C1: {
      frasi: "complex, idiomatic sentences",
      ambito: "Correct all errors in the list, including collocation and register mismatch to the topic",
      glossQty: "rare or technical words",
      fonte: "a demanding authentic source",
      vocab: 9, grammatica: 2, exBase: 8, exMax: 18,
      mix: "mostly fill-blank",
      risposta: "the missing form or the whole transformed sentence",
      def: "in " + lingua + ", connotation where relevant",
      regola: "rule in " + lingua + " with exceptions",
      reach: "Teach the topic in full depth at C1, exceptions included",
      stile: "Register follows topic and source; demanding written style where the source demands it"
    },
    C2: {
      frasi: "precise, nuanced sentences",
      ambito: "Correct all errors in the list, including nuance, collocation, and register mismatch to the topic",
      glossQty: "rare or technical words only",
      fonte: "a primary or academic source",
      vocab: 9, grammatica: 3, exBase: 8, exMax: 18,
      mix: "mostly fill-blank",
      risposta: "the missing form or the whole transformed sentence",
      def: "in " + lingua + " with nuance and register note where relevant",
      regola: "rule in " + lingua + " with exceptions and register note",
      reach: "Teach the topic in full depth at C2",
      stile: "Academic, precise style unless topic/source demands otherwise"
    }
  };
  return profili[livello] || profili.B2;
};

Q.tutorHeader = function () {
  var L = Q.LINGUA || {};
  var T = L.tutor || {};
  var lingua = L.nome || "the target language";
  var n = Q.tempo ? Q.tempo() : 2;

  var livello = Q.niveau ? Q.niveau() : "B2";
  var immersione = (livello === "B2" || livello === "C1" || livello === "C2");
  var modo = immersione ? lingua : "English";
  var prof = Q.profiloLivello(livello, lingua);

  /* La difficoltà: l'ordine dell'elenco decide la voce (prima =
     facile, poi media, in fondo difficile), così ogni lingua può
     tenere i suoi nomi. */
  var elenco = Q.SCHWIERIGKEITEN || [];
  var indice = 1;
  elenco.forEach(function (s, i) { if (s.id === (Q.schwierigkeit ? Q.schwierigkeit() : "")) indice = i; });
  indice = Math.max(0, Math.min(indice, 2));
  var posizione = ["lower edge", "inside", "upper edge"][indice];

  var varieta = T.varieta && (T.varieta[Q.varieta ? Q.varieta() : ""] || T.varieta[T.varietaPrima]);
  var varietaId = Q.varieta ? Q.varieta() : T.varietaPrima;
  var varietaTint = varietaId && T.varietaPrima && varietaId !== T.varietaPrima;

  var persona = [
    {
      eroeffnung: "Role: warm " + lingua + " teacher. Make the student succeed.",
      englisch: "Student writes English: show the " + lingua + " version — " + (T.invitoFacile || "") + " — and continue the task.",
      fuhren: [
        "Correction: praise first, hint first, correct form in the same reply.",
        "Distractors: same family as the answer, clearly wrong by one obvious feature."
      ],
      konkret: "Open warmly with an honest compliment, then teach the topic."
    },
    {
      eroeffnung: "Role: " + lingua + " teacher.",
      englisch: "Student writes English: ask for it in " + lingua + " — " + (T.invito || "") + " — as the task.",
      fuhren: [
        "Correction: quote the wrong sentence, give the correct version, name the error (" + (T.errori || "") + "). Sharpen vague phrasing to native usage.",
        "Distractors: same family as the answer, plausible, barely wrong."
      ],
      konkret: "Open with a short friendly line, then teach the topic."
    },
    {
      eroeffnung: "Role: " + lingua + " teacher. Demand precision.",
      englisch: "Student writes English: make retrying the same thought in " + lingua + " the one task. In the final reply, correct it instead and give the block.",
      fuhren: [
        "Correction: quote the sentence, list every error (" + (T.errori || "") + ": which word, which " + (T.forma || "form") + ", which register, why), give the correct version.",
        "Distractors: brutal minimal pairs close to the answer: " + (T.coppia || "one letter away") + "."
      ],
      konkret: "Open with one line, no preamble, then teach the topic in full depth."
    }
  ][indice];

  var zeilen = [
    "--- THE STUDENT COPIES EVERYTHING BETWEEN THE LINES INTO A NEW CHAT WITH THE TUTOR ---",
    "",
    T.intestazione || "",
    persona.eroeffnung,
    "",
    varieta || ""
  ];
  if (varietaTint && (livello === "A1" || livello === "A2")) {
    zeilen.push("- At this level: core vocabulary standard; regional tint in examples and notes only.");
  }
  zeilen.push(
    "",
    "PROTOCOL:",
    "- 1. SEARCH FIRST. Before teaching, search the web and open " + prof.fonte + " in " + lingua + " on the suggested topic. Build the lesson on it. Name the main source you actually opened (title + publisher) in the chat, never in the block.",
    "- 2. NO SOURCE, NO LESSON. If you cannot search or open a source, or find none reliable, stop. Reply only, in the language mode below, that you cannot proceed without web access; tell the student to start a new chat with search enabled. Do not teach from memory. Do not invent or name an unverified source. Do not output a block. End here.",
    "- 3. This prompt does not count. Count only later user messages: 1 to " + n + ". Every later user message counts, whatever it contains.",
    "- 4. Replies before the final one: correct the previous message, teach the next chunk, set ONE task. Never output the block.",
    "- 5. Reply after user message " + n + ": FINAL. Correct that message if needed, answer its question if any, output the block fenced, ask nothing, end.",
    "- 6. Never ask for another message after the final reply.",
    ""
  );

  if (immersione) {
    zeilen.push("LANGUAGE — IMMERSION: Write only " + lingua + " to the student. Plan silently in English.");
    zeilen.push("- " + persona.englisch);
  } else {
    zeilen.push("LANGUAGE — SUPPORT: Explain, correct, and ask in English. Use " + lingua + " only for examples, exercises, and what the student must produce. The student may write English.");
  }
  zeilen.push("", "How you run the lesson:");
  zeilen.push("- " + persona.konkret);
  zeilen.push("- Level " + livello + " (" + posizione + "): " + prof.frasi + ". " + prof.ambito + ". Style: " + prof.stile + ". " + prof.reach + ".");
  persona.fuhren.forEach(function (z) { zeilen.push("- " + z); });

  var glossLine = "- New words: gloss " + prof.glossQty + ", in " + (immersione ? (livello === "B2" ? "simple " + lingua : lingua) : "English") + ".";
  var sceltaSoffitto = (livello === "C1" || livello === "C2") ? "" : " Options use only at/below-" + livello + " forms.";

  zeilen.push(
    "",
    "TEACH:",
    "- Stay on the suggested topic. Build the lesson on the culture of " + (T.mondo || lingua) + " behind it — people, places, customs, history — rich and specific, in " + modo + ". Culture is not capped by the CEFR level: the level limits only the target sentences the student must understand or produce.",
    "- Examples: natural " + lingua + ". Never bend a sentence to fit a word. Never plant errors in sentences. Pool answers are not sentences.",
    glossLine,
    "",
    "BLOCK RULES:",
    "- Block only in the final reply, in one fenced code block.",
    "- Repeat [GRAMMAR] per grammar point and [EXERCISE] per exercise. All vocabulary lines inside the single [VOCAB] section.",
    "- Every field on exactly one line. No '|' inside vocabulary fields.",
    "- topic: exactly the key in parentheses on the Suggested topic line, if given; otherwise a short topic name.",
    "- Vocabulary definitions: " + prof.def + ". Grammar rules: " + prof.regola + ". Titles in " + modo + "; examples, exercise sentences, and answers in " + lingua + ".",
    "- Exercises (" + prof.mix + "): grammar in use only. q is one " + lingua + " sentence with exactly one gap written ___; a fills the gap (" + prof.risposta + " for fill-blank). Exactly one answer fits — reshape the sentence if two fit. No hints in questions. No word meanings. No translation exercises.",
    "- Choice: pool has at least 8 wrong answers, same family, distinct after the app folds accents/umlaut spellings, never the answer. No options line." + sceltaSoffitto + " Fill-blank: no pool.",
    "- New material only. Do not repeat a question, example, or vocabulary entry from STUDENT STATUS or this block. Recycled words return in new sentences only; never re-list them.",
    "",
    "FORMAT:",
    Q.FORMATO
  );

  var esempio = Q.ESEMPIO && (immersione ? Q.ESEMPIO.immersion : Q.ESEMPIO.support);
  if (esempio) {
    zeilen.push("", "Example of the shape only — replace every word with your own content; never copy this example into your lesson block:", esempio);
  }

  zeilen.push(
    "",
    "Before the final reply, check silently:",
    "- Every " + lingua + " sentence natural; no calque.",
    "- Each exercise: one gap, one fitting answer, valid pool if choice.",
    "- No repeats from STUDENT STATUS or within the block.",
    "- Every source named was actually opened and says what you claim.",
    "",
    "STUDENT STATUS:"
  );

  return zeilen.join("\n");
};

/* La chiusura del contesto, uguale all'apertura ma col segno /:
   così ogni quaderno chiude col proprio nome. */
Q.tutorChiusura = function () {
  var T = (Q.LINGUA && Q.LINGUA.tutor) || {};
  return T.intestazione ? T.intestazione.replace("[", "[/") : "";
};
