/* ============================================================
   Notizbuch — lessico: das lebendige Glossar der App.
   Jedes Wort des Wortschatzes jeder Lektion kommt hier an: die
   gepunkteten Wörter der Texte zeigen ihre Bedeutung beim
   Darüberfahren oder Antippen, und die Karte Lessico unter
   Wiederholen listet sie alle, durchsuchbar.
   ============================================================ */
window.Q = window.Q || {};

Q.lessicoVivo = function () {
  var viste = {}, out = [];
  Q.LEZIONI.forEach(function (l) {
    (l.vocabolario || []).forEach(function (v) {
      var d = v.def;
      if (!v.it || !d) return;
      var k = Q.normalizza(v.it);
      if (!k || viste[k]) return;
      viste[k] = true;
      out.push({ parola: v.it, significato: d + (v.nota ? " · " + v.nota : "") });
    });
  });
  return out;
};
