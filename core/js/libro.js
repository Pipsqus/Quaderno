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
     pagine e la gola. Il foglio dice cosa si sta guardando (serve
     solo sul telefono, dove le pagine sono una alla volta). */
  Q.libro = function (sinistra, destra, foglio) {
    return '<div class="libro" data-foglio="' + (foglio || "indice") + '">' +
      '<div class="libro-copertina">' +
        Q.libroSegnalibri() +
        '<div class="libro-pagine">' +
          sinistra + destra +
          '<div class="gola" aria-hidden="true"></div>' +
        "</div>" +
      "</div>" +
    "</div>";
  };
})();
