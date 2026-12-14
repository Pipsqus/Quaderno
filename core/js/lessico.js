/* ============================================================
   TACCUIVO — lessico: il glossario vivo dell'app.
   Ogni parola del vocabolario di ogni lezione entra qui: le
   parole puntinate dei testi mostrano la loro definizione al
   passaggio del mouse o al tocco, e la scheda del lessico
   nell'argomento le elenca tutte, cercabili.
   ============================================================ */
window.Q = window.Q || {};

Q.lessicoVivo = function () {
  var viste = {}, out = [];
  Q.LEZIONI.forEach(function (l) {
    (l.vocabolario || []).forEach(function (v) {
      var d = v.def || v.en;
      if (!v.it || !d) return;
      var k = (typeof Q.piegaScelta === "function" ? Q.piegaScelta(v.it) : Q.normalizza(v.it));
      if (!k || viste[k]) return;
      viste[k] = true;
      out.push({ parola: v.it, significato: d + (v.nota ? " · " + v.nota : "") });
    });
  });
  return out;
};
