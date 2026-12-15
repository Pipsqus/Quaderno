/* ============================================================
   Quaderno harness: the verbs grid.
   The engine draws one flat list of tiles per verb, in a 4-column
   grid: Indicative in the first two columns, Conjunctive beside
   it, the indefinite forms on a new line (aCapo). These checks
   lock that order and the shape of every tile for every verb.
   ============================================================ */
"use strict";

const { creaAmbiente, sezione, prova, riepilogo } = require("./harness/ambiente");

const QUADERNI = {
  it: {
    verbo: "essere",
    presente: ["sono", "sei", "è", "siamo", "siete", "sono"],
    persone: ["io", "tu", "lui/lei", "noi", "voi", "loro"],
    indicativo: "Indicativo",
    congiuntivo: "Congiuntivo",
    imperativo: ["Imperativo", "Presente"],
    ordine: [
      "Indicativo|Presente", "Indicativo|Passato prossimo", "Congiuntivo|Presente", "Congiuntivo|Passato",
      "Indicativo|Imperfetto", "Indicativo|Trapassato prossimo", "Congiuntivo|Imperfetto", "Congiuntivo|Trapassato",
      "Indicativo|Passato remoto", "Indicativo|Trapassato remoto", "Condizionale|Presente", "Condizionale|Composto",
      "Indicativo|Futuro semplice", "Indicativo|Futuro anteriore", "Imperativo|Presente",
      "|Infinito", "|Participio", "|Gerundio"
    ]
  },
  de: {
    verbo: "sein",
    presente: ["bin", "bist", "ist", "sind", "seid", "sind"],
    persone: ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"],
    indicativo: "Indikativ",
    congiuntivo: "Konjunktiv",
    imperativo: ["Imperativ", "Gegenwart"],
    ordine: [
      "Indikativ|Präsens", "Indikativ|Perfekt", "Konjunktiv|I", "Konjunktiv|I Perfekt",
      "Indikativ|Präteritum", "Indikativ|Plusquamperfekt", "Konjunktiv|II", "Konjunktiv|II Perfekt",
      "Indikativ|Futur I", "Indikativ|Futur II", "Imperativ|Gegenwart",
      "|Infinitiv", "|Partizip"
    ]
  }
};

Object.keys(QUADERNI).forEach(function (id) {
  const atteso = QUADERNI[id];
  sezione("verbs: " + id);

  const amb = creaAmbiente({});
  amb.eseguiRel("notebooks/" + id + "/app/js/lingua.js");
  amb.eseguiRel("notebooks/" + id + "/app/js/verbi.js");
  const Q = amb.Q;

  prova("verb list is not empty", Array.isArray(Q.VERBI) && Q.VERBI.length > 0,
    (Q.VERBI || []).length + " verbs");
  prova("verbiGriglia is a function", typeof Q.verbiGriglia === "function");
  prova("verbiPersone matches the language",
    JSON.stringify(Q.verbiPersone()) === JSON.stringify(atteso.persone));

  const visti = {};
  const doppioni = Q.VERBI.filter(function (v) {
    if (visti[v.inf]) return true;
    visti[v.inf] = true;
    return false;
  }).map(function (v) { return v.inf; });
  prova("no duplicate infinitives", doppioni.length === 0, doppioni.join(", "));

  const incompleti = Q.VERBI.filter(function (v) {
    return !(typeof v.inf === "string" && v.inf && v.t && typeof v.pp === "string" && v.pp &&
      (v.regolare === undefined || typeof v.regolare === "boolean"));
  }).map(function (v) { return v.inf; });
  prova("every verb carries inf, t, pp and an optional regolare flag",
    incompleti.length === 0, incompleti.slice(0, 6).join(", "));

  const problemi = {
    forma: [],
    incompleta: [],
    troppeForme: [],
    aCapo: [],
    doppioTitolo: [],
    imperativo: []
  };
  const griglie = new Map();

  Q.VERBI.forEach(function (v) {
    let C = null;
    try { C = Q.composti(v); } catch (e) { problemi.incompleta.push(v.inf + ": composti ha lanciato"); return; }
    let griglia = null;
    try { griglia = Q.verbiGriglia(v, C); } catch (e) { problemi.incompleta.push(v.inf + ": griglia ha lanciato"); return; }
    griglie.set(v.inf, griglia);
    if (!Array.isArray(griglia) || !griglia.length) { problemi.incompleta.push(v.inf + ": griglia vuota"); return; }

    const persone = Q.verbiPersone();
    let capi = 0;
    let vistoCapo = false;
    const coppie = {};
    griglia.forEach(function (b) {
      if (b.nota) {
        if (b.modo || b.titolo || b.forme) problemi.incompleta.push(v.inf + ": nota sporca");
        return;
      }
      if (typeof b.modo !== "string" || typeof b.titolo !== "string" || !b.titolo || !Array.isArray(b.forme)) {
        problemi.incompleta.push(v.inf + ": tessera senza modo/titolo/forme");
        return;
      }
      const ps = b.persone || persone;
      if (b.forme.length > ps.length) problemi.troppeForme.push(v.inf + "/" + b.titolo);
      b.forme.forEach(function (f) {
        if (typeof f !== "string" || !f.trim() || /undefined|NaN|null/.test(f)) {
          problemi.forma.push(v.inf + "/" + b.titolo + ": " + f);
        }
      });
      if (b.aCapo) { capi++; vistoCapo = true; }
      if (vistoCapo && b.modo) problemi.aCapo.push(v.inf + "/" + b.titolo + ": form after aCapo with a mode");
      const chiave = b.modo + "|" + b.titolo;
      if (coppie[chiave]) problemi.doppioTitolo.push(v.inf + ": " + chiave);
      coppie[chiave] = true;
    });
    if (capi > 1) problemi.aCapo.push(v.inf + ": " + capi + " aCapo");

    if (v.t.impr) {
      const c = griglia.filter(function (b) { return b.modo === atteso.imperativo[0] && b.titolo === atteso.imperativo[1]; });
      if (!c.length) problemi.imperativo.push(v.inf + ": manca " + atteso.imperativo.join(" "));
    } else {
      const c = griglia.filter(function (b) { return b.nota; });
      if (!c.length) problemi.imperativo.push(v.inf + ": senza imperativo ma senza nota");
    }
  });

  function elenco(arr) { return arr.slice(0, 4).join("; ") + (arr.length > 4 ? " …" : ""); }
  prova("every verb conjugates into a grid", problemi.incompleta.length === 0, elenco(problemi.incompleta));
  prova("every form is a clean string", problemi.forma.length === 0, elenco(problemi.forma));
  prova("no tile has more forms than people", problemi.troppeForme.length === 0, elenco(problemi.troppeForme));
  prova("aCapo opens the indefinite tail (at most once, no modes after)",
    problemi.aCapo.length === 0, elenco(problemi.aCapo));
  prova("no repeated mode|title inside a grid", problemi.doppioTitolo.length === 0, elenco(problemi.doppioTitolo));
  prova("every verb has its Imperativ tile or an explicit note",
    problemi.imperativo.length === 0, elenco(problemi.imperativo));

  /* The user-dictated order: lock the first verb's whole sequence. */
  const prima = griglie.get(atteso.verbo);
  prova("golden order for the first verb (" + atteso.verbo + ")",
    !!prima && JSON.stringify(prima.map(function (b) { return (b.modo || "") + "|" + (b.titolo || ""); })) === JSON.stringify(atteso.ordine),
    prima ? prima.map(function (b) { return (b.modo || "") + "|" + (b.titolo || ""); }).join(", ") : "missing");

  /* Row one: two Indicative columns, then two Conjunctive columns. */
  const riga = prima ? prima.slice(0, 4).map(function (b) { return b.modo; }) : [];
  prova("first row is Ind, Ind, Cong, Cong",
    JSON.stringify(riga) === JSON.stringify([atteso.indicativo, atteso.indicativo, atteso.congiuntivo, atteso.congiuntivo]),
    riga.join(", "));

  const v = Q.VERBI.filter(function (x) { return x.inf === atteso.verbo; })[0];
  prova("known conjugation: " + atteso.verbo + " present",
    !!v && JSON.stringify(v.t.pres) === JSON.stringify(atteso.presente),
    v ? v.t.pres.join(", ") : "missing");

  /* Le forme irregolari che sbagliavano davvero: restano fissate. */
  const forme = id === "de" ? {
    essen: { prät: ["aß", "aßest", "aß", "aßen", "aßt", "aßen"] },
    nehmen: { prät: ["nahm", "nahmst", "nahm", "nahmen", "nahmt", "nahmen"] },
    lesen: { prät: ["las", "lasest", "las", "lasen", "last", "lasen"] },
    schreiben: { konj2: ["schriebe", "schriebest", "schriebe", "schrieben", "schriebet", "schrieben"] }
  } : {};
  Object.keys(forme).forEach(function (inf) {
    const verbo = Q.VERBI.filter(function (x) { return x.inf === inf; })[0];
    Object.keys(forme[inf]).forEach(function (tempo) {
      prova(inf + " " + tempo + " is right",
        !!verbo && JSON.stringify(verbo.t[tempo]) === JSON.stringify(forme[inf][tempo]),
        verbo && verbo.t[tempo] ? verbo.t[tempo].join(", ") : "missing");
    });
  });

  /* Un verbo già in elenco non è un tentativo del coniugatore: si
     seleziona e resta visibile nella tendina degli altri verbi. */
  sezione("conjugator: a known verb reveals itself: " + id);
  Q.render = function () {};
  const noto = Q.VERBI.filter(function (v) { return v.regolare; })[0];
  const campo = amb.documento.createElement("input");
  campo.id = "verbo-nuovo";
  campo.value = noto.inf;
  Q._verbo = null;
  Q.coniugaCustom();
  prova("a known verb typed in the conjugator is selected",
    Q._verbo === noto.inf, Q._verbo);

  if (id === "de") {
    /* Trennbare Verben: dal coniugatore si costruiscono separati,
       col Partizip II infisso e l'ausiliare dello Stamm. */
    const auf = Q.verboCostruito("aufstehen");
    prova("aufstehen (custom) separates like stehen",
      !!auf && auf.sep === true && auf.t.pres[0] === "stehe auf" && auf.t.pres[2] === "steht auf" &&
      auf.pp === "aufgestanden",
      auf ? auf.t.pres.join(", ") + " / " + auf.pp + " / aux " + auf.aux : "null");
    prova("aufstehen keeps sein-aux from its stem and a zu-form inside",
      !!auf && auf.aux === "sein" && auf.zuInf === "aufzustehen" && auf.t.impr[0] === "steh auf",
      auf ? auf.t.impr.join(", ") + " / " + auf.zuInf : "null");
    const ein = Q.verboCostruito("einkaufen");
    prova("einkaufen (custom) separates like kaufen",
      !!ein && ein.sep === true && ein.t.pres[0] === "kaufe ein" && ein.pp === "eingekauft" && ein.aux === "haben",
      ein ? ein.t.pres.join(", ") + " / " + ein.pp : "null");
    const an = Q.verboCostruito("ankommen");
    prova("ankommen (custom) separates like kommen, with sein",
      !!an && an.sep === true && an.t.pres[0] === "komme an" && an.pp === "angekommen" && an.aux === "sein",
      an ? an.t.pres.join(", ") + " / " + an.pp : "null");
    const schlaf = Q.verboCostruito("einschlafen");
    prova("einschlafen (custom) separates like schlafen",
      !!schlaf && schlaf.t.pres[0] === "schlafe ein" && schlaf.pp === "eingeschlafen" && schlaf.aux === "sein",
      schlaf ? schlaf.t.pres.join(", ") + " / " + schlaf.pp : "null");
    const sichAuf = Q.verboCostruito("sich aufregen");
    prova("sich aufregen (custom) keeps the pronoun before the prefix",
      !!sichAuf && sichAuf.t.pres[0].indexOf("mich auf") !== -1 && sichAuf.t.impr[0].indexOf("dich auf") !== -1,
      sichAuf ? sichAuf.t.pres.join(", ") + " / " + (sichAuf.t.impr || []).join(", ") : "null");

    /* Neue starke Verben: Stammreihen probeweise. */
    const singen = Q.VERBI.filter(function (v) { return v.inf === "singen"; })[0];
    prova("singen prät/konj2 are sang/sänge",
      !!singen && singen.t.prät[0] === "sang" && singen.t.konj2[0] === "sänge" && singen.pp === "gesungen",
      singen ? singen.t.prät.join(", ") : "missing");
    const helfen = Q.VERBI.filter(function (v) { return v.inf === "helfen"; })[0];
    prova("helfen present/prät are hilft/half",
      !!helfen && helfen.t.pres[2] === "hilft" && helfen.t.prät[0] === "half" && helfen.t.impr[0] === "hilf",
      helfen ? helfen.t.pres.join(", ") : "missing");
    const schw = Q.VERBI.filter(function (v) { return v.inf === "schwimmen"; })[0];
    prova("schwimmen takes sein and schwamm/schwämme",
      !!schw && schw.aux === "sein" && schw.t.prät[0] === "schwamm" && schw.t.konj2[0] === "schwämme",
      schw ? schw.aux + " " + schw.t.prät.join(", ") : "missing");
    const kau = Q.verboCostruito("kaufen");
    prova("a plain weak custom verb still conjugates weak with haben",
      !!kau && kau.t.pres[0] === "kaufe" && kau.pp === "gekauft" && kau.aux === "haben",
      kau ? kau.t.pres.join(", ") + " / " + kau.pp : "null");
  }
});

riepilogo("verifica-verbi");
