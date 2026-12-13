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
  }
};
