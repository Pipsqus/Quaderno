/* ============================================================
   Quaderno harness: open a notebook and run the checks that are
   the same for every language. The language files add only what
   differs (dictionary, theme list, storage key).
   ============================================================ */
"use strict";

const fs = require("fs");
const path = require("path");
const { creaAmbiente, prova } = require("./ambiente");

async function avviaQuaderno(id, opzioni) {
  const amb = creaAmbiente(opzioni || {});
  amb.apriQuaderno(id);
  const pronto = await amb.attendiBoot();
  return { amb, Q: amb.Q, pronto };
}

/* Decode the entities a browser would decode before running an
   onclick attribute, then compile it: a syntax error here is a
   broken click for the reader. */
function decodifica(s) {
  return String(s)
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function onclickRotti(html) {
  const rotti = [];
  const re = /\son(?:click|change|input|keydown|submit)="([^"]*)"/g;
  let m;
  while ((m = re.exec(html))) {
    const codice = decodifica(m[1]);
    try {
      new Function("event", codice);
    } catch (e) {
      rotti.push(codice.slice(0, 100) + "  ->  " + e.message);
    }
  }
  return rotti;
}

function contaOnclick(html) {
  const m = String(html).match(/\son(?:click|change|input|keydown|submit)="/g);
  return m ? m.length : 0;
}

function proveComuni(id, Q, amb) {
  prova("boot reaches Percorso", Q.vista === "percorso");
  prova("the shell is rendered",
    amb.documento.getElementById("app").innerHTML.length > 0 &&
    amb.documento.getElementById("nav").innerHTML.length > 0);
  prova("five tabs are in the nav",
    (amb.documento.getElementById("nav").innerHTML.match(/Q\.vai\(/g) || []).length === 5);
  prova("the Percorso page carries the book",
    /libro-quaderno/.test(amb.documento.getElementById("app").innerHTML));
  prova("the sandbox opened with the example lessons",
    amb.finestra.LEZIONI.length >= 2 &&
    amb.finestra.LEZIONI.every(function (l) { return l.esempio === true; }),
    amb.finestra.LEZIONI.length + " lessons");

  /* Import first: a real lesson gives the roadmap rows something to
     open, which is where the click fragments live. */
  const cartella = path.join(amb.dir, Q.LINGUA.nomeEsempi);
  const primo = fs.readdirSync(cartella).filter(function (f) { return /\.js$/.test(f); }).sort()[0];
  const capsula = fs.readFileSync(path.join(cartella, primo), "utf8");
  amb.finestra.LEZIONI = [];
  Q.LEZIONI = [];
  Q.stato = Q.statoFresco();

  const esito = Q.adottaTesto(capsula);
  prova("a capsule is adopted", esito.aggiunte === 1 && !esito.errore, JSON.stringify(esito));
  const adottata = Object.keys(Q.stato.lezioniAdottate)[0];
  prova("the adopted lesson is in LEZIONI",
    !!adottata && Q.LEZIONI.some(function (l) { return l.id === adottata && l._adottata; }));

  const ancora = Q.adottaTesto(capsula);
  prova("re-adopting updates instead of duplicating",
    ancora.aggiornate === 1 && ancora.aggiunte === 0, JSON.stringify(ancora));

  const quante = Q.LEZIONI.length;
  const rotto = Q.adottaTesto("alert(1)");
  prova("garbage is rejected without touching the list",
    !!rotto.errore && Q.LEZIONI.length === quante, rotto.errore);

  const titolo = Q.stato.lezioniAdottate[adottata].titolo;
  Q.stato.nascosti.lezioni[titolo] = true;
  Q.adottaTesto(capsula);
  prova("re-adopting lifts the old hidden flags", !Q.stato.nascosti.lezioni[titolo]);

  /* Every view, checked as a whole: no holes in the text, and every
     inline handler must still be valid JavaScript after a dictionary
     has re-clothed it. */
  let attributi = 0;
  ["percorso", "ripasso", "verbi", "scopri", "strumenti"].forEach(function (vista) {
    let html = "";
    let errore = "";
    try {
      Q.vai(vista);
      html = amb.documento.getElementById("app").innerHTML;
    } catch (e) {
      errore = e && e.message;
    }
    attributi += contaOnclick(html);
    const sporco = (html.match(/undefined|NaN|\[object Object\]/g) || []).slice(0, 3);
    const rotti = onclickRotti(html);
    prova("view renders clean: " + vista,
      !errore && html.length > 0 && !sporco.length && !rotti.length,
      errore || (sporco.join(", ") + " " + rotti.join(" | ")).trim());
  });
  prova("inline handlers were really checked", attributi > 10, attributi + " handlers");

  /* Every theme can switch on and off without throwing. */
  const temiRotti = [];
  Q.TEMI_TUTTI.forEach(function (t) {
    try { Q.scegliTema(t.id); } catch (e) { temiRotti.push(t.id + ": " + e.message); }
  });
  Q.scegliTema(Q.TEMI[0].id);
  prova("every theme applies without throwing", temiRotti.length === 0, temiRotti.slice(0, 3).join("; "));

  /* Every verb can be selected and drawn. */
  Q.vai("verbi");
  const verbiRotti = [];
  Q.VERBI.forEach(function (v) {
    try {
      Q.scegliVerbo(v.inf);
      if (!amb.documento.getElementById("app").innerHTML) verbiRotti.push(v.inf + ": empty");
    } catch (e) { verbiRotti.push(v.inf + ": " + e.message); }
  });
  prova("every verb renders without throwing", verbiRotti.length === 0, verbiRotti.slice(0, 3).join("; "));
}

module.exports = { avviaQuaderno, proveComuni, onclickRotti, decodifica };
