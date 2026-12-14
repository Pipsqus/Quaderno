/* ============================================================
   Notizbuch harness: the German notebook.
   Shared boot checks, then the German dictionary's own promises:
   exact keys, no mangled code, no overwritten lines, plus the
   German theme list and storage key.
   ============================================================ */
"use strict";

const { sezione, prova, riepilogo } = require("./harness/ambiente");
const { avviaQuaderno, proveComuni } = require("./harness/avvio");

(async function () {
  sezione("Notizbuch (de): boot");
  const { amb, Q, pronto } = await avviaQuaderno("de");
  const esempiIniziali = amb.finestra.LEZIONI.slice();

  prova("the asynchronous boot finished", pronto === true);
  proveComuni("de", Q, amb);

  sezione("Notizbuch (de): the dictionary");
  prova("the language licence is German", !!Q.LINGUA && Q.LINGUA.id === "de");
  prova("the storage key is notizbuch-v2", Q.STORE_KEY === "notizbuch-v2", Q.STORE_KEY);
  prova("the dictionary is loaded", !!Q.DIZIONARIO && Object.keys(Q.DIZIONARIO).length > 100,
    Object.keys(Q.DIZIONARIO || {}).length + " entries");
  prova("a known UI key is translated", Q.T("Percorso") !== "Percorso", Q.T("Percorso"));
  prova("a theme name is translated", Q.T("Natale") === "Weihnachten", Q.T("Natale"));
  prova("an unknown key stays itself", Q.T("chiave che non esiste") === "chiave che non esiste");
  prova("lookup is exact, no trimming", Q.T(" Percorso") === " Percorso");

  const chiavi = Object.keys(Q.DIZIONARIO);
  const doppi = chiavi.filter(function (k) { return /\'\'/.test(Q.DIZIONARIO[k]); });
  prova("no translation carries a doubled apostrophe", doppi.length === 0,
    doppi.slice(0, 3).map(function (k) { return JSON.stringify(Q.DIZIONARIO[k].slice(0, 70)); }).join(" | "));

  const lunghi = {};
  const uguali = [];
  chiavi.forEach(function (k) {
    const v = Q.DIZIONARIO[k];
    if (v.length > 60) {
      if (lunghi[v]) uguali.push(k);
      lunghi[v] = k;
    }
  });
  prova("no two long translations are identical", uguali.length === 0, uguali.slice(0, 3).join(" | "));

  const calib = chiavi.filter(function (k) { return k.indexOf("- Level calibration") === 0; })[0];
  const rif = chiavi.filter(function (k) { return k.indexOf("- Authoritative references") === 0; })[0];
  prova("the calibration line is not overwritten by the references line",
    !calib || !rif || Q.T(calib) !== Q.T(rif));

  sezione("Notizbuch (de): the German pack");
  prova("the theme list is German (shared themes allowed)",
    Q.TEMI.length > 0 && Q.TEMI.every(function (t) { return !t.lingue || t.lingue.indexOf("de") !== -1; }));
  prova("the Italian themes stay reachable as guests", Q.TEMI_TUTTI.length > Q.TEMI.length,
    Q.TEMI.length + " of " + Q.TEMI_TUTTI.length);
  prova("the home theme is preussen when nothing is saved", Q.tema() === "preussen", Q.tema());
  prova("the examples are German lessons",
    esempiIniziali.length >= 2 && esempiIniziali.every(function (l) {
      return l.esempio && /^Beispiel:/.test(l.titolo);
    }), esempiIniziali.map(function (l) { return l.titolo; }).join(" | "));

  riepilogo("test-notizbuch");
})();
