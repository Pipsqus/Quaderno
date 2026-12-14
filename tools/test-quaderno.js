/* ============================================================
   Quaderno harness: the Italian notebook.
   Shared boot checks first, then only what makes Quaderno (it)
   different from Notizbuch: no dictionary, Italian themes, the
   Italian storage key.
   ============================================================ */
"use strict";

const { sezione, prova, riepilogo } = require("./harness/ambiente");
const { avviaQuaderno, proveComuni } = require("./harness/avvio");

(async function () {
  sezione("Quaderno (it): boot");
  const { amb, Q, pronto } = await avviaQuaderno("it");
  const esempiIniziali = amb.finestra.LEZIONI.slice();

  prova("the asynchronous boot finished", pronto === true);
  proveComuni("it", Q, amb);

  sezione("Quaderno (it): the Italian pack");
  prova("the language licence is Italian", !!Q.LINGUA && Q.LINGUA.id === "it");
  prova("no dictionary: Q.T is the identity",
    Q.T("Percorso") === "Percorso" && Object.keys(Q.DIZIONARIO).length === 0);
  prova("the storage key is quaderno-v2", Q.STORE_KEY === "quaderno-v2", Q.STORE_KEY);
  prova("the roadmap and its categories are loaded",
    Array.isArray(Q.PERCORSO) && Q.PERCORSO.length > 0 && Array.isArray(Q.CATEGORIE) && Q.CATEGORIE.length > 0);
  prova("the rebuilt roadmap matches the German count and categories",
    Q.PERCORSO.length === 126 &&
    JSON.stringify(Q.CATEGORIE.map(function (c) { return c.titolo; })) === JSON.stringify(["Lingua", "Cultura", "Scienza", "Vita quotidiana"]));
  prova("Firenze and Venezia survived the rebuild",
    Q.PERCORSO.some(function (r) { return r.chiave === "citta-arte" && /^Firenze/.test(r.titolo); }) &&
    Q.PERCORSO.some(function (r) { return r.chiave === "venezia"; }));
  prova("the verbs are loaded", Array.isArray(Q.VERBI) && Q.VERBI.length > 0);
  prova("the theme list is Italian (shared themes allowed)",
    Q.TEMI.length > 0 && Q.TEMI.every(function (t) { return !t.lingue || t.lingue.indexOf("it") !== -1; }));
  prova("the German themes stay reachable as guests", Q.TEMI_TUTTI.length > Q.TEMI.length, Q.TEMI.length + " of " + Q.TEMI_TUTTI.length);
  prova("the home theme is oliva when nothing is saved", Q.tema() === "oliva", Q.tema());
  prova("the examples are Italian lessons",
    esempiIniziali.length >= 2 && esempiIniziali.every(function (l) {
      return l.esempio && /^Esempio:/.test(l.titolo);
    }), esempiIniziali.map(function (l) { return l.titolo; }).join(" | "));

  Q.vai("verbi");
  prova("the verbs view draws a grid",
    /verb-griglia/.test(amb.documento.getElementById("app").innerHTML));
  Q.vai("percorso");
  const h = amb.documento.getElementById("app").innerHTML;
  prova("the book shows every category tab",
    Q.CATEGORIE.every(function (c) { return h.indexOf(Q.esc(c.titolo)) !== -1; }));

  riepilogo("test-quaderno");
})();
