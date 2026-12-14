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

  sezione("Notizbuch (de): topic overhaul");
  prova("the roadmap is cut to about 120 anchored topics",
    Q.PERCORSO.length >= 115 && Q.PERCORSO.length <= 140, Q.PERCORSO.length + " topics");
  prova("every topic resolves a source (own or group)",
    Q.PERCORSO.every(function (r) { return !!Q.fontiDi(r.chiave); }));
  prova("the skill chapters are gone",
    !["hoeren", "sprechen", "schreiben", "sprachmittlung", "aussprache", "intonation"]
      .some(function (k) { return Q.PERCORSO.some(function (r) { return r.chiave === k; }); }));
  prova("the four categories are Sprache, Kultur, Wissenschaft, Alltag",
    JSON.stringify(Q.CATEGORIE.map(function (c) { return c.titolo; })) === JSON.stringify(["Sprache", "Kultur", "Wissenschaft", "Alltag"]));
  prova("retired keys alias into surviving topics",
    Q._topicKey("wortstellung") === "verbstellung" && Q._topicKey("praesens-praeteritum") === "perfekt" &&
    Object.keys(Q.LINGUA.aliases || {}).every(function (k) {
      return Q.PERCORSO.some(function (r) { return r.chiave === Q.LINGUA.aliases[k]; });
    }));

  /* L'argomento del giorno pesa le sezioni: se un id non torna, il
     sorteggio cade sempre sull'ultima e nessuno se ne accorge. */
  sezione("Notizbuch (de): topic of the day");
  const visitate = {};
  const giorno = new Date("2026-01-01T12:00:00");
  for (let i = 0; i < 120; i++) {
    amb.data(giorno.toISOString().slice(0, 10));
    const chiave = Q.argomentoDelGiorno();
    const r = Q.PERCORSO.filter(function (x) { return x.chiave === chiave; })[0];
    if (r) visitate[r.cat] = (visitate[r.cat] || 0) + 1;
    giorno.setDate(giorno.getDate() + 1);
  }
  prova("the topic of the day visits every section",
    Object.keys(visitate).length === Q.CATEGORIE.length, JSON.stringify(visitate));
  prova("no section swallows the draw",
    Q.CATEGORIE.every(function (c) { return (visitate[c.id] || 0) < 90; }), JSON.stringify(visitate));

  riepilogo("test-notizbuch");
})();
