/* ============================================================
   Quaderno -- tutor: the block the student pastes into the AI tutor.
   One text for every notebook, written as a short protocol:
   search first, count user messages literally, one task per
   reply, block only in the final reply. The CEFR level from the
   settings alone decides the language mode (immersion B2-C2,
   English support A1-B1); nothing is left to the tutor's choice.
   ============================================================ */
window.Q = window.Q || {};

Q.tutorHeader = function () {
  var L = Q.LINGUA || {};
  var T = L.tutor || {};
  var lingua = L.nome || "the target language";
  var n = Q.tempo ? Q.tempo() : 2;

  var livello = Q.niveau ? Q.niveau() : "B2";
  var immersione = (livello === "B2" || livello === "C1" || livello === "C2");
  var modo = immersione ? lingua : "English";

  /* La difficoltà: l'ordine dell'elenco decide la voce (prima =
     facile, poi media, in fondo difficile), così ogni lingua può
     tenere i suoi nomi. */
  var elenco = Q.SCHWIERIGKEITEN || [];
  var indice = 1;
  elenco.forEach(function (s, i) { if (s.id === (Q.schwierigkeit ? Q.schwierigkeit() : "")) indice = i; });
  indice = Math.max(0, Math.min(indice, 2));

  var varieta = T.varieta && (T.varieta[Q.varieta ? Q.varieta() : ""] || T.varieta[T.varietaPrima]);
  var registro = T.registro && (T.registro[Q.registro ? Q.registro() : ""] || T.registro[T.registroPrima]);

  var persona = [
    {
      eroeffnung: "Role: warm " + lingua + " teacher. Make the student succeed.",
      englisch: "Student writes English: show the " + lingua + " version — " + (T.invitoFacile || "") + " — and continue the task.",
      fuhren: [
        "Level: lower edge of the CEFR band. Short, simple sentences.",
        "Correction: praise first, hint first, correct form in the same reply.",
        "Distractors: same family as the answer, clearly wrong by one obvious feature."
      ],
      konkret: "Open warmly with an honest compliment, then teach the topic."
    },
    {
      eroeffnung: "Role: " + lingua + " teacher.",
      englisch: "Student writes English: ask for it in " + lingua + " — " + (T.invito || "") + " — as the task.",
      fuhren: [
        "Level: inside the CEFR band; never above it.",
        "Correction: quote the wrong sentence, give the correct version, name the error (" + (T.errori || "") + "). Sharpen vague phrasing to native usage.",
        "Distractors: same family as the answer, plausible, barely wrong."
      ],
      konkret: "Open with a short friendly line, then teach the topic."
    },
    {
      eroeffnung: "Role: " + lingua + " teacher. Demand precision.",
      englisch: "Student writes English: make retrying the same thought in " + lingua + " the one task. In the final reply, correct it instead and give the block.",
      fuhren: [
        "Level: upper edge of the CEFR band, exceptions included.",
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
    varieta || "",
    "",
    registro || "",
    "",
    "PROTOCOL:",
    "- 1. SEARCH FIRST. Before teaching, search the web and open a high-quality source in " + lingua + " on the suggested topic. Build the lesson on it. Name the main source you actually opened (title + publisher) in the chat, never in the block.",
    "- 2. NO SOURCE, NO LESSON. If you cannot search or open a source, or find none reliable, stop. Reply only, in the language mode below, that you cannot proceed without web access; tell the student to start a new chat with search enabled. Do not teach from memory. Do not invent or name an unverified source. Do not output a block. End here.",
    "- 3. This prompt does not count. Count only later user messages: 1 to " + n + ". Every later user message counts, whatever it contains.",
    "- 4. Replies before the final one: correct the previous message, teach the next chunk, set ONE task. Never output the block.",
    "- 5. Reply after user message " + n + ": FINAL. Correct that message if needed, answer its question if any, output the block fenced, ask nothing, end.",
    "- 6. Never ask for another message after the final reply.",
    ""
  ];

  if (immersione) {
    zeilen.push("LANGUAGE — IMMERSION: Write only " + lingua + " to the student. Plan silently in English.");
    zeilen.push("- " + persona.englisch);
  } else {
    zeilen.push("LANGUAGE — SUPPORT: Explain, correct, and ask in English. Use " + lingua + " only for examples, exercises, and what the student must produce. The student may write English.");
  }
  zeilen.push("", "How you run the lesson:");

  var banda = "CEFR band " + livello;
  zeilen.push("- " + persona.konkret);
  persona.fuhren.forEach(function (z) { zeilen.push("- " + z.split("CEFR band").join(banda)); });

  zeilen.push(
    "",
    "TEACH:",
    "- Stay on the suggested topic below. Teach " + lingua + " in context: where it fits the topic, add one brief note on " + (T.mondo || lingua) + " — its people, places, customs, or history.",
    "- Examples: natural " + lingua + ". Never bend a sentence to fit a word. Never plant errors in sentences. Pool answers are not sentences.",
    "- New words: gloss at first use, in " + (immersione ? "simple " + lingua : "English") + ".",
    "",
    "BLOCK RULES:",
    "- Block only in the final reply, in one fenced code block.",
    "- Repeat [GRAMMAR] per grammar point and [EXERCISE] per exercise. All vocabulary lines inside the single [VOCAB] section.",
    "- Every field on exactly one line. No '|' inside vocabulary fields.",
    "- topic: exactly the key in parentheses on the Suggested topic line, if given; otherwise a short topic name.",
    "- Titles, grammar rules, and vocabulary definitions in " + modo + ". Examples, exercise sentences, and answers in " + lingua + ".",
    "- Exercises: grammar in use only. q is one " + lingua + " sentence with exactly one gap written ___; a fills the gap. Exactly one answer fits — reshape the sentence if two fit. No hints in questions. No word meanings. No translation exercises.",
    "- Choice: pool has at least 8 wrong answers, same family, distinct after the app folds accents/umlaut spellings, never the answer. No options line. Fill-blank: no pool.",
    "- New material only. Do not repeat a question, example, or vocabulary entry from STUDENT STATUS or this block. Recycled words return in new sentences only; never re-list them.",
    "",
    "FORMAT:",
    Q.FORMATO,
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
