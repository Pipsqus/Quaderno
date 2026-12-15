/* ============================================================
   Quaderno -- book: the chrome of the Percorso.
   Markup only. Every rule lives once in core/css/base.css and
   dresses itself with the theme variables.
   ============================================================ */
(function () {
  /* Una pagina del libro: lato "sin" o "des", con la sua etichetta. */
  Q.libroPagina = function (lato, contenuto, etichetta) {
    return '<section class="pagina pagina-' + lato + '" id="pagina-' + lato + '"' +
      (etichetta ? ' aria-label="' + Q.esc(etichetta) + '"' : "") + ">" + contenuto + "</section>";
  };

  /* La rilegatura: copertina di pelle, le due pagine, la gola e il
     nastro segnalibro. Il foglio dice cosa si sta
     guardando (serve solo sul telefono); il livello decide quanto nastro
     si vede: lungo sull'indice, corto quando si è entrati. */
  Q.libro = function (sinistra, destra, foglio, livello) {
    livello = livello || 0;
    /* Il libro si ricostruisce a ogni render: il nastro sarebbe un
       elemento nuovo a ogni capitolo, e salterebbe alto 304↔76 e
       ricomincerebbe l'oscillazione da capo. Invece parte dall'
       altezza di prima (Q._segnalibroH, poi Q.render lo porta
       alla meta in transizione) e l'oscillazione continua in fase:
       il ritardo negativo dice al nuovo elemento quanto tempo è
       passato. Sul telefono il nastro è fermo e corto: niente. */
    var alto = livello ? 76 : 304;
    var ora = Date.now();
    if (!Q._segnalibroNato) Q._segnalibroNato = ora;
    var prima = Q._segnalibroH;
    Q._segnalibroH = alto;
    var piccolo = false, ridotto = false;
    try { piccolo = window.matchMedia("(max-width: 900px)").matches; } catch (e) {}
    try { ridotto = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    var stile = "";
    if (!piccolo && !ridotto) {
      if (prima && prima !== alto) stile += "height:" + prima + "px;";
      var fase = ((ora - Q._segnalibroNato) / 1000) % 14;
      if (fase > 0.05) stile += "animation-delay:-" + fase.toFixed(2) + "s;";
    }
    return '<div class="libro" data-foglio="' + (foglio || "indice") + '" data-livello="' + livello + '">' +
      '<div class="libro-copertina">' +
        '<div class="libro-pagine">' +
          '<button type="button" class="segnalibro' + (livello ? "" : " lungo") + '"' +
          (stile ? ' style="' + stile + '"' : "") +
            ' title="' + Q.esc(Q.T("Indice")) + '" aria-label="' + Q.esc(Q.T("Indice")) + '"' +
            ' onclick="Q.tornaIndice()"><span class="segnalibro-em">❦</span></button>' +
          sinistra + destra +
          '<div class="gola" aria-hidden="true"></div>' +
        "</div>" +
      "</div>" +
    "</div>";
  };
})();
