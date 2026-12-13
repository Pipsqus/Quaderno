/* ============================================================
   Notizbuch — Sprache: der deutsche Ausweis der geteilten
   Engine. Der Motor in core/js ist einer für alle Hefte: hier
   bekommt er gesagt, in welcher Sprache er arbeitet — die Worte
   der Meldungen, die Übersetzungstypen, wie Buchstaben für
   Slugs und für den Antwortvergleich gefaltet werden.
   ============================================================ */
window.Q = window.Q || {};
Q.LINGUA = {
  id: "de",

  /* ---- Parser: die Sätze, die der Tutor sieht, wenn er pfuscht ---- */
  lezioneVuota: "Lektion ohne Titel",
  notaGrammatica: "Grammatiknotiz",
  senzaDomanda: "Ein EXERCISE-Block fehlt q: oder a:",
  pocheOpzioni: "Eine Übung der Art choice braucht mindestens zwei Optionen:",

  /* Die Übersetzungstypen, die der Tutor in den Block schreibt,
     mit der Richtung, die die App versteht. */
  traduzioni: { "translate-de-en": "de-en", "translate-en-de": "en-de" },

  /* ---- Slug: das Ausweichwort und die Buchstabenfaltung ---- */
  parolaVuota: "lektion",
  piegaSlug: function (s) {
    return String(s)
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
      .replace(/ß/g, "ss");
  },

  /* ---- Antworten: was beim Vergleichen egal ist ---- */
  piegaRisposta: function (s) {
    return String(s)
      .replace(/[.,!?;:«»„“"]/g, "").replace(/\s+/g, " ")
      .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u")
      .replace(/ß/g, "ss");
  }
};
