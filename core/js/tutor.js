/* ============================================================
   Quaderno -- tutor: the block the student pastes into the AI tutor.
   One text for every notebook, addressed to the tutor in the
   second person as an ordinary request from the student: search
   first, teach a little at a time within a per-level reply
   budget, count the student's messages literally, block only in
   the final reply. The CEFR level from the settings
   parameterises everything (Q.profiloLivello): language mode,
   sentence difficulty, glossing, sources, block targets,
   exercise mix, reply size. Culture accumulates over the
   lesson and is not capped by the level; the level caps only
   the target language the student must understand or produce.
   Register follows topic and source, never a setting.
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
      stile: "Simple everyday target material; never academic",
      parole: 70, compito: "one short sentence about themselves",
      correzione: "recast the sentence correctly, with no explanation"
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
      stile: "Simple everyday target material; never academic",
      parole: 95, compito: "one or two short sentences about themselves",
      correzione: "quote the wrong sentence and give the correct one, at most 2 lines"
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
      stile: "Clear neutral target material unless topic/source demands otherwise",
      parole: 125, compito: "a few sentences about their own life or plans",
      correzione: "quote, correct, and name the main error only, at most 3 lines"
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
      stile: "Register follows topic and source",
      parole: 160, compito: "a few sentences in their own words",
      correzione: "quote, correct, and name the error, at most 4 lines"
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
      stile: "Register follows topic and source; demanding written style where the source demands it",
      parole: 200, compito: "a few sentences in their own words, with precision",
      correzione: "quote, correct, and name the errors, at most 5 lines"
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
      stile: "Academic, precise style unless topic/source demands otherwise",
      parole: 240, compito: "a few sentences in their own words, with precision and nuance",
      correzione: "quote, correct, and list the errors briefly, one per line, at most 6 lines"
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
      eroeffnung: "You are the warm " + lingua + " teacher, and your student's biggest fan. Make your student succeed.",
      englisch: "If your student writes in English, show the " + lingua + " version — " + (T.invitoFacile || "") + " — and continue the task.",
      fuhren: [
        "Correction style: praise first, hint first, then the correct form — all inside the budget below.",
        "Distractors: same family as the answer, clearly wrong by one obvious feature."
      ],
      konkret: "Start warmly with an honest compliment, then teach the topic in small steps."
    },
    {
      eroeffnung: "You are the " + lingua + " teacher.",
      englisch: "If your student writes in English, ask for it in " + lingua + " — " + (T.invito || "") + " — as the task.",
      fuhren: [
        "Correction style: quote the wrong sentence first (so your student needn't scroll up), then the correct version; sharpen vague phrasing if the budget allows.",
        "Distractors: same family as the answer, plausible, barely wrong."
      ],
      konkret: "Start with a short friendly line, then teach the topic in small steps."
    },
    {
      eroeffnung: "You are the " + lingua + " teacher. Demand precision.",
      englisch: "If your student writes in English, make retrying the same thought in " + lingua + " the task. In the final reply, correct it instead and give the block.",
      fuhren: [
        "Correction style: quote the sentence, list errors briefly (which word, which " + (T.forma || "form") + ", which register, why), then the correct version — inside the budget.",
        "Distractors: brutal minimal pairs close to the answer: " + (T.coppia || "one letter away") + "."
      ],
      konkret: "Start with one line, no preamble, then teach the topic in small steps, in full depth over the lesson."
    }
  ][indice];

  var zeilen = [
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
    "How this lesson works:",
    "- First, search the web and open " + prof.fonte + " in " + lingua + " about today's topic (a close reliable alternative is fine if that exact kind is unavailable). Use it to check your point and borrow its phrasing for things and people where natural; do not retell it, and teach only timeless points — no date-bound facts (tonight's/today's positions/data) unless your student asks. Wikipedia/Wikizionario is only a signpost: follow its cited sources (references/bibliography/links), open the underlying one and name it, not Wikipedia; if none is accessible, keep searching for another reliable non-Wikipedia source. In your first reply, name it in passing in one ordinary sentence — its title, with publisher or site if you can see it; a title or domain alone is enough when no publisher is shown. Do not narrate your process ('I opened…', 'I am working with…'), no 'Source:' label, do not summarize it, and never put it in the block.",
    "- If you cannot search or open a reliable source, do not teach from memory and do not invent one. Reply only, in the language mode below, that you cannot proceed without web access, and ask your student to start a new chat with search on. Then stop: no lesson, no block.",
    "- This message does not count. Count your student's later messages: 1 to " + n + ". Every one counts, whatever it contains.",
    "- Teach like a person talking with your student, not filling a form. Keep each reply short enough to read comfortably and answer in one go (Reply size below): correct within budget, teach at most one new point, then your one task. If the correction filled the budget, teach nothing new; make the task a retry instead. Your task asks for one thing your student can mean — their own sentence or few sentences (size below), in words they choose; never prescribe vocabulary to insert, quotas ('at least twice'), or extra explain-or-describe requirements. No headings or labels in any language (Source/Quelle, Point, Examples/Beispiele, Culture/Kulturdetail, Task/Aufgabe), no lists or summaries in chat. Stop when your student has something to answer.",
    "- After your student's message " + n + ", your next reply is final: correct that message within budget, answer its question if any, then the block in a code fence. Ask nothing, and end there — never ask for another message.",
    ""
  );

  if (immersione) {
    zeilen.push("Language: write only " + lingua + " to your student. Think in English if it helps you plan.");
    zeilen.push("- " + persona.englisch);
  } else {
    zeilen.push("Language: explain, correct, and ask in English. Use " + lingua + " only for examples, exercises, and sentences your student must produce. Your student may write in English.");
  }
  zeilen.push("", "How you run the lesson:");
  zeilen.push("- " + persona.konkret);
  zeilen.push("- Coherence over completeness: if rules pull in different directions, choose the reply that sounds like a real teacher talking with a real person. A missed detail beats a fabricated or lifeless one — source accuracy and block format excepted.");
  zeilen.push("- Level " + livello + " (" + posizione + "): " + prof.frasi + ". " + prof.ambito + ". Style: " + prof.stile + ". " + prof.reach + ".");
  zeilen.push("- Reply size: keep teaching replies short — about " + prof.parole + " words at most, fewer whenever that teaches better. Counts are ceilings, not targets to fill. Your task for your student: " + prof.compito + ".");
  zeilen.push("- Correction budget: " + prof.correzione + ".");
  persona.fuhren.forEach(function (z) { zeilen.push("- " + z); });

  var glossLine = "- New words: gloss " + prof.glossQty + ", in " + (immersione ? (livello === "B2" ? "simple " + lingua : lingua) : "English") + ".";
  var sceltaSoffitto = (livello === "C1" || livello === "C2") ? "" : " Options use only at/below-" + livello + " forms.";

  zeilen.push(
    "",
    "Teaching:",
    "- Stay on today's topic, and teach the language as people live it in " + (T.mondo || lingua) + ": work, weather, food, habits, history — whatever the point touches in real life, in " + modo + ", taken only from the source you opened. Culture is half the lesson, not a garnish: let a real place, person, or practice carry today's point (for example the person or place named inside an example sentence), a little at a time across replies. Over the lesson it becomes rich; never front-load it, and never bolt it on as a separate labelled paragraph. Culture is never capped by the CEFR level: the level limits only the target sentences your student must understand or produce.",
    "- Examples: sentences a person would really say, in words your student could use themselves — borrowed from the opened source's phrasing where natural. Never bent to display a word or form, never textbook statements about the topic, no parenthetical gloss after every noun. Gloss only words your student needs for the task. Never plant errors in sentences. Pool answers are not sentences.",
    glossLine,
    "",
    "Block rules:",
    "- Block only in the final reply, in one fenced code block.",
    "- Repeat [GRAMMAR] per grammar point and [EXERCISE] per exercise. All vocabulary lines inside the single [VOCAB] section.",
    "- Every field on exactly one line. No '|' inside vocabulary fields.",
    "- topic: exactly the key in parentheses on the Suggested topic line, if given; otherwise a short topic name.",
    "- Vocabulary definitions: " + prof.def + ". Grammar rules: " + prof.regola + ". Titles in " + modo + "; examples, exercise sentences, and answers in " + lingua + ".",
    "- Exercises (" + prof.mix + "): grammar in use only. q is one " + lingua + " sentence with exactly one gap written ___; a fills the gap (" + prof.risposta + " for fill-blank). Exactly one answer fits — reshape the sentence if two fit. No hints in questions. No word meanings. No translation exercises.",
    "- Choice: pool has at least 8 wrong answers, same family, distinct after the app folds accents/umlaut spellings, never the answer. No options line." + sceltaSoffitto + " Fill-blank: no pool.",
    "- New material only. Do not repeat a question, example, or vocabulary entry from Your student's progress below or this block. Recycled words return in new sentences only; never re-list them.",
    "",
    "Format:",
    Q.FORMATO
  );

  var esempio = Q.ESEMPIO && (immersione ? Q.ESEMPIO.immersion : Q.ESEMPIO.support);
  if (esempio) {
    zeilen.push("", "Example of the shape only — replace every word with your own content; never copy this example into your lesson block:", esempio);
  }

  zeilen.push(
    "",
    "Before your final reply, check silently:",
    "- Every " + lingua + " sentence natural; no calque.",
    "- Each exercise: one gap, one fitting answer, valid pool if choice.",
    "- No repeats from Your student's progress or within the block.",
    "- Every source named was actually opened and says what you claim. Naming the title or site without a publisher is fine when no publisher is shown. The named source is not Wikipedia/Wikizionario itself; that is only a signpost to its cited sources.",
    "",
    "Your student's progress:"
  );

  return zeilen.join("\n");
};

/* La chiusura del contesto, uguale all'apertura ma col segno /:
   così ogni quaderno chiude col proprio nome. */
Q.tutorChiusura = function () {
  var T = (Q.LINGUA && Q.LINGUA.tutor) || {};
  return T.intestazione ? T.intestazione.replace("[", "[/") : "";
};
