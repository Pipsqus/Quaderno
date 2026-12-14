/* ============================================================
   Quaderno -- book: the chrome of the Percorso.
   Markup only. Every rule lives once in core/css/base.css and
   dresses itself with the theme variables.
   ============================================================ */
(function () {
  /* Un segnalibro sul taglio: la linguetta della categoria. */
  Q.libroNastro = function (cat, attiva) {
    return '<button type="button" class="nastro' + (attiva ? " attivo" : "") + '"' +
      ' role="tab" aria-selected="' + attiva + '" aria-label="' + Q.esc(cat.titolo) + '"' +
      ' title="' + Q.esc(cat.titolo) + '" data-cat="' + cat.id + '"' +
      ' onclick="Q.waehlePfadTab(\'' + cat.id + '\')">' +
      '<span class="nastro-icona">' + (cat.icona || "") + "</span></button>";
  };

  Q.libroSegnalibri = function () {
    return '<div class="segnalibri" role="tablist">' +
      Q.CATEGORIE.map(function (c) { return Q.libroNastro(c, c.id === Q.pfadTab()); }).join("") +
      "</div>";
  };

  /* Una pagina del libro: lato "sin" o "des", con la sua etichetta. */
  Q.libroPagina = function (lato, contenuto, etichetta) {
    return '<section class="pagina pagina-' + lato + '" id="pagina-' + lato + '"' +
      (etichetta ? ' aria-label="' + Q.esc(etichetta) + '"' : "") + ">" + contenuto + "</section>";
  };

  /* La rilegatura: copertina di pelle, taglio coi segnalibri, le due
     pagine, la gola e il nastro segnalibro. Il foglio dice cosa si sta
     guardando (serve solo sul telefono); il livello decide quanto nastro
     si vede: lungo sull'indice, corto quando si è entrati. */
  Q.libro = function (sinistra, destra, foglio, livello) {
    livello = livello || 0;
    return '<div class="libro" data-foglio="' + (foglio || "indice") + '" data-livello="' + livello + '">' +
      '<div class="libro-copertina">' +
        Q.libroSegnalibri() +
        '<div class="libro-pagine">' +
          '<button type="button" class="segnalibro' + (livello ? "" : " lungo") + '"' +
            ' title="' + Q.esc(Q.T("Indice")) + '" aria-label="' + Q.esc(Q.T("Indice")) + '"' +
            ' onclick="Q.tornaIndice()"><span class="segnalibro-em">❦</span></button>' +
          sinistra + destra +
          '<div class="gola" aria-hidden="true"></div>' +
        "</div>" +
      "</div>" +
    "</div>";
  };
})();
