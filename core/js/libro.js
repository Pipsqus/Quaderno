/* ============================================================
   TACCUIVO — core/libro: la meccanica del libro del Percorso.
   Qui sta solo l'infrastrutto, uguale per ogni quaderno: la
   copertina con la cornice incisa, le due pagine con la gola, i
   nastri segnalibro, le testatine, il filo di pagina, il capitolo
   col fiorone e il tassello ex libris. Ogni quaderno scrive le
   proprie pagine (l'indice e il capitolo, nelle sue parole) e
   chiama Q.libro(...) per rilegarle. Tutto parla in variabili di
   tema: il libro si veste da solo in ogni profilo.
   ============================================================ */
(function () {
  Q.libroCSS = function () {
    return ".libro{position:relative}" +
      ".libro-quaderno{position:relative;border-radius:16px;padding:18px 16px 20px;" +
      "background:linear-gradient(150deg,rgba(0,0,0,.30),rgba(0,0,0,.12)),linear-gradient(160deg,var(--line),var(--bg-soft));" +
      "box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 -3px 9px rgba(0,0,0,.22),0 14px 34px rgba(0,0,0,.22)}" +
      ".libro-quaderno::before{content:'';position:absolute;inset:6px;border-radius:12px;pointer-events:none;border:1px solid var(--accent);opacity:.5}" +
      ".libro-nastri{position:absolute;top:0;left:12px;right:12px;z-index:5;display:flex;gap:6px;align-items:flex-start;flex-wrap:wrap;row-gap:30px}" +
      ".libro-nastri button{pointer-events:auto}" +
      ".libro-fogli{position:relative;display:flex;align-items:stretch;background:var(--card);border-radius:3px 9px 9px 3px;margin-top:30px;" +
      "box-shadow:0 3px 8px rgba(0,0,0,.3),0 14px 34px rgba(0,0,0,.26)}" +
      ".libro-fogli::after{content:'';position:absolute;left:14px;right:14px;bottom:-5px;height:5px;border-radius:0 0 7px 7px;" +
      "background:repeating-linear-gradient(0deg,var(--line) 0 1px,var(--card) 1px 2.5px);opacity:.95}" +
      ".foglio{flex:1 1 0;min-width:0;padding:16px 20px 20px;position:relative}" +
      ".foglio-sin{border-radius:8px 0 0 8px}" +
      ".foglio-des{border-radius:0 8px 8px 0}" +
      ".foglio-sin::after{content:'';position:absolute;top:0;right:0;bottom:0;width:30px;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.13))}" +
      ".foglio-des::before{content:'';position:absolute;top:0;left:0;bottom:0;width:30px;pointer-events:none;background:linear-gradient(270deg,rgba(0,0,0,0),rgba(0,0,0,.13))}" +
      ".cervo{flex:0 0 14px;background:linear-gradient(90deg,rgba(0,0,0,.26),rgba(0,0,0,.07) 45%,rgba(0,0,0,.07) 55%,rgba(0,0,0,.26))}" +
      ".testatina{display:flex;align-items:center;gap:10px;margin:2px 0 12px;color:var(--ink);opacity:.62;font-family:var(--schrift-h,Georgia,serif);font-size:11.5px;letter-spacing:.18em;text-transform:uppercase}" +
      ".testatina i{flex:1;height:1px;background:linear-gradient(90deg,rgba(0,0,0,0),var(--line))}" +
      ".testatina i:last-child{background:linear-gradient(90deg,var(--line),rgba(0,0,0,0))}" +
      ".testatina span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      ".capo{text-align:center;margin:2px 0 16px}" +
      ".capo h4{margin:0;font-family:var(--schrift-h,Georgia,serif);font-size:21px;font-weight:normal;color:var(--ink)}" +
      ".capo-filo{margin-top:7px;color:var(--accent);font-size:13px}" +
      ".filo-pagina{display:flex;align-items:center;gap:10px;margin-top:16px;color:var(--ink);opacity:.55;font-size:12px;font-family:var(--schrift-h,Georgia,serif)}" +
      ".filo-pagina i{flex:1;height:1px;background:linear-gradient(90deg,rgba(0,0,0,0),var(--line))}" +
      ".filo-pagina i:last-child{background:linear-gradient(90deg,var(--line),rgba(0,0,0,0))}" +
      ".tassello{border:1.5px solid var(--muted);border-radius:8px;padding:26px 18px 22px;margin:26px auto 0;max-width:320px;text-align:center;background:var(--bg-soft);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 3px 10px rgba(0,0,0,.12)}" +
      ".tassello-orn{color:var(--accent);font-size:18px;margin-bottom:6px}" +
      ".tassello b{font-family:var(--schrift-h,Georgia,serif);font-size:20px;font-weight:normal;letter-spacing:.08em;color:var(--ink)}" +
      "@media (max-width:760px){" +
      ".libro-nastri{position:static;justify-content:center}" +
      ".libro-fogli{flex-direction:column;margin-top:0}" +
      ".cervo{flex:0 0 10px;background:linear-gradient(180deg,rgba(0,0,0,.26),rgba(0,0,0,.07) 45%,rgba(0,0,0,.07) 55%,rgba(0,0,0,.26))}" +
      ".foglio-sin::after,.foglio-des::before{display:none}" +
      ".foglio{padding:14px 14px 18px}" +
      "}";
  };

  /* I nastri: ogni quaderno ha Q.CATEGORIE, Q.PERCORO, Q.pfadTab e
     Q.waehlePfadTab; il libro sa solo come si cuciono i nastri. */
  Q.libroNastri = function () {
    var h = "";
    Q.CATEGORIE.forEach(function (c2) {
      var attiva = c2.id === Q.pfadTab();
      var n = Q.PERCORSO.filter(function (r) { return r.cat === c2.id; }).length;
      h += '<button type="button" role="tab" aria-selected="' + attiva + '" data-tip="' + Q.esc(c2.titolo) + '"' +
        ' onclick="Q.waehlePfadTab(\'' + c2.id + '\')"' +
        ' style="display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;' +
        'font-family:inherit;font-weight:600;font-size:13.5px;text-align:center;width:112px;height:76px;box-sizing:border-box;' +
        'padding:' + (attiva ? "12px 8px 15px" : "6px 6px 13px") + ';cursor:pointer;border:none;' +
        'margin-top:' + (attiva ? "-44px" : "-34px") + ';align-self:flex-start;' +
        'position:relative;z-index:2;' +
        'clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - 13px),0 100%);' +
        'background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,0) 16%,rgba(0,0,0,0) 72%,rgba(0,0,0,.18)),' +
        'linear-gradient(90deg,rgba(0,0,0,.20),rgba(255,255,255,.10) 22%,rgba(0,0,0,0) 45%,rgba(0,0,0,0) 60%,rgba(255,255,255,.10) 80%,rgba(0,0,0,.20)),' + (attiva ? "var(--accent)" : "var(--card)") + ';"' +
        'color:' + (attiva ? "var(--accent-ink)" : "var(--ink)") + ';">' +
        '<svg viewBox="0 0 18 8" aria-hidden="true" style="position:absolute;top:0;left:50%;transform:translateX(-50%);width:18px;height:8px;pointer-events:none"><path d="M0 0 H18 L9 8 Z" fill="var(--bg)"/></svg>' +
        '<span style="display:inline-flex;width:16px;height:16px">' + (c2.icona || "") + "</span>" +
        '<span style="line-height:1.2">' + Q.esc(c2.titolo) + "</span>" +
        '<span style="font-size:10.5px;font-weight:400;padding:1px 7px;border-radius:999px;' +
        'background:' + (attiva ? "var(--accent-ink)" : "var(--line)") + ";color:" + (attiva ? "var(--accent)" : "var(--ink)") + ';">' + n + "</span></button>";
    });
    return h;
  };

  /* Testatina: maiuscoletto col titolo corrente fra due fili. */
  Q.libroTestatina = function (testo) {
    return '<div class="testatina"><i></i><span>' + Q.esc(testo) + "</span><i></i></div>";
  };

  /* Filo di pagina: la kustode in fondo a ogni pagina. */
  Q.libroFilo = function () {
    return '<div class="filo-pagina"><i></i><span>❦</span><i></i></div>';
  };

  /* Titolo da capitolo, col fiorone sotto. */
  Q.libroCapo = function (titolo) {
    return '<div class="capo"><h4>' + Q.esc(titolo) + '</h4><div class="capo-filo">❦</div></div>';
  };

  /* Tassello ex libris: la pagina destra finché non si sceglie. */
  Q.libroTassello = function (titolo, testo) {
    return '<div class="tassello"><div class="tassello-orn">❦</div><b>' + Q.esc(titolo) + "</b>" +
      '<p class="hint" style="margin:8px 0 0">' + Q.esc(testo) + "</p></div>";
  };

  /* Una pagina: lato "sin" o "des", testatina, contenuto, filo. */
  Q.libroPagina = function (lato, testatina, contenuto) {
    return '<div class="foglio foglio-' + lato + '">' + testatina + contenuto + Q.libroFilo() + "</div>";
  };

  /* La rilegatura: copertina, nastri, le due pagine e la gola.
     I nastri sono cuciti per bene: brevi linguette che spuntano
     poco sopra il taglio superiore della copertina e vi affondano
     sopra, sulla pelle — la copertina tiene un margine (sotto di
     loro) e le pagine cominciano dopo: non coprono nulla e il
     libro non scivola piu in fondo alla pagina. Su schermo stretto
     la fila dei nastri torna nel flusso: anche a capo, non nasconde
     nulla. */
  Q.libro = function (nastri, sinistra, destra) {
    return '<div class="libro"><div class="libro-quaderno">' +
      '<div class="libro-nastri" role="tablist">' + nastri + "</div>" +
      '<div class="libro-fogli">' + sinistra + '<div class="cervo" aria-hidden="true"></div>' + destra + "</div>" +
      "</div></div>";
  };
})();
