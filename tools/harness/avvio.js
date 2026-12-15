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
  const libroHtml = amb.documento.getElementById("app").innerHTML;
  prova("the Percorso page carries the book", /libro-copertina/.test(libroHtml));
  prova("the book shows both pages", /pagina-sin/.test(libroHtml) && /pagina-des/.test(libroHtml));
  prova("the index lists every category",
    (libroHtml.match(/class="capitolo-voce/g) || []).length === Q.CATEGORIE.length);
  prova("every section shows its completion",
    (libroHtml.match(/class="capitolo-fatto"/g) || []).length === Q.CATEGORIE.length);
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

  /* il libro gira: cambio di categoria, apertura di un argomento, ritorno */
  const primaCat = Q.pfadTab();
  const altra = Q.CATEGORIE.filter(function (c) { return c.id !== primaCat; })[0];
  Q.waehlePfadTab(altra.id);
  prova("a category switch turns the chapter", Q.pfadTab() === altra.id && Q.ui().aperta === "");
  Q.waehlePfadTab(primaCat);
  prova("the book carries its ribbon bookmark", /class="segnalibro/.test(amb.documento.getElementById("app").innerHTML));
  prova("the bookmark carries its height and sway phase over a chapter switch",
    (function () {
      Q._segnalibroH = 76;
      Q._segnalibroNato = Date.now() - 3000;
      Q.waehlePfadTab(altra.id);
      var h = amb.documento.getElementById("app").innerHTML;
      var m = h.match(/class="segnalibro[^"]*"[^>]*>/);
      Q.waehlePfadTab(primaCat);
      return !!m && /height:76px/.test(m[0]) && /animation-delay:-/.test(m[0]);
    })());

  prova("the right page carries the day topic at its bottom, full title with refresh, not the index",
    (function () {
      Q.waehlePfadTab(primaCat);
      var h = amb.documento.getElementById("app").innerHTML;
      var chiaveGiorno = Q.argomentoDelGiorno();
      if (!chiaveGiorno) return h.indexOf("tag-block") === -1;
      return h.indexOf('class="tag-block"') !== -1 &&
        h.indexOf("Q.rerollTagThema()") > h.indexOf('class="tag-block"') &&
        h.indexOf("Q.apriArgomentoDelGiorno()") > h.indexOf('class="tag-block"') &&
        h.indexOf(Q.esc(Q.titoloArgomento(chiaveGiorno))) !== -1 &&
        h.indexOf("giorno-link") === -1;
    })());
  prova("following the day link opens the suggested topic in its category and group",
    (function () {
      var chiaveGiorno = Q.argomentoDelGiorno();
      if (!chiaveGiorno) return true;
      var riga = Q.PERCORSO.filter(function (r) { return r.chiave === chiaveGiorno; })[0];
      Q.apriArgomentoDelGiorno();
      var ok = Q.ui().aperta === chiaveGiorno && Q.pfadTab() === riga.cat && Q.ui().gruppo === riga.gruppo;
      Q.chiudiArgomento();
      Q.waehlePfadTab(primaCat);
      return ok;
    })());

  const gruppi = Q.gruppiDi(primaCat) || [];
  if (gruppi.length) {
    Q.apriGruppo(gruppi[0].id);
    const dentroGruppo = amb.documento.getElementById("app").innerHTML;
    prova("a group opens its full topic list", Q.ui().gruppo === gruppi[0].id && /capitolo-titolo/.test(dentroGruppo));
    prova("the left page follows into the category", /lato-categoria/.test(dentroGruppo));
    Q.tornaIndice();
    prova("the bookmark returns to the index", Q.ui().gruppo === "" && Q.ui().aperta === "");
  }

  const chiave = Q.PERCORSO.filter(function (r) { return r.cat === primaCat; })[0].chiave;
  Q.apriArgomento(chiave);
  const pagina = amb.documento.getElementById("app").innerHTML;
  prova("a topic opens on the right page", Q.ui().aperta === chiave && /capitolo-titolo/.test(pagina));
  prova("the topic page carries the tutor block", /blocco-tutore-testo/.test(pagina));
  prova("the topic page shows the quota at the top, no missing-items hint, and no day-topic block inside the topic",
    (function () {
      var q = pagina.indexOf(Q.T('<p class="hint">Quota dell\'argomento: '));
      return q !== -1 && q < pagina.indexOf("blocco-tutore") &&
        pagina.indexOf("Mancano ancora") === -1 && pagina.indexOf("Es fehlen noch") === -1 &&
        pagina.indexOf("tag-block") === -1;
    })());
  Q.chiudiArgomento();
  prova("and closes back", Q.ui().aperta === "");

  /* Every view, checked as a whole: no holes in the text, and every
     inline handler must still be valid JavaScript after a dictionary
     has re-clothed it. */
  let attributi = 0;
  ["percorso", "lessico", "esercizi", "verbi", "strumenti"].forEach(function (vista) {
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
    const sbilanciati = ["div", "section", "button", "p", "b", "span"].filter(function (tag) {
      const a = (html.match(new RegExp("<" + tag + "(?=[\\s>])", "g")) || []).length;
      const c = (html.match(new RegExp("</" + tag + ">", "g")) || []).length;
      return a !== c;
    });
    prova("view renders clean: " + vista,
      !errore && html.length > 0 && !sporco.length && !rotti.length && !sbilanciati.length,
      errore || (sporco.join(", ") + " " + rotti.join(" | ") + " " + (sbilanciati.length ? "unbalanced: " + sbilanciati.join(", ") : "")).trim());
  });
  prova("inline handlers were really checked", attributi > 10, attributi + " handlers");
  prova("the tabs are percorso, lessico, esercizi, verbi, strumenti — Ripasso and Entdecken dissolved",
    Q.TABS.map(function (t) { return t[0]; }).join(",") === "percorso,lessico,esercizi,verbi,strumenti" &&
    !Q.VISTE.ripasso && !Q.VISTE.scopri && !Q.viewRipasso && !Q.viewScopri);
  prova("the Lexikon tab carries Carte, the lexicon card and the old Entdecken content",
    (function () {
      Q._sess = null; Q.vai("lessico");
      var h = amb.documento.getElementById("app").innerHTML;
      return h.indexOf('id="card-lessico"') !== -1 &&
        h.indexOf("<h3>" + Q.T("▣ Carte") + "</h3>") !== -1 &&
        h.indexOf(Q.T("Parola del giorno")) !== -1;
    })());
  prova("the Übungen tab carries the exercise session and Notizen",
    (function () {
      Q._sess = null; Q.vai("esercizi");
      var h = amb.documento.getElementById("app").innerHTML;
      return h.indexOf('id="card-note"') !== -1 &&
        h.indexOf("<h3>" + Q.T("✎ Esercizi") + "</h3>") !== -1;
    })());
  prova("a finished Carte session restarts into the Lexikon tab, an exercise one into Übungen",
    (function () {
      var caseCarte = '<div class="empty">';
      Q._sess = { tipo: "carte", coda: [{ tipo: "carta", c: { it: "x", def: "y" } }], idx: 1, giuste: 1, fatto: false, scelta: -1, opz: [null] };
      var a = Q.viewSessione();
      Q._sess = { tipo: "ex", coda: [{ tipo: "ex", ex: { domanda: "q", risposta: "r" }, lezione: "l" }], idx: 1, giuste: 0, fatto: false, scelta: -1, opz: [null] };
      var b = Q.viewSessione();
      Q._sess = null;
      return a.indexOf("Q.vai('lessico')") !== -1 && a.indexOf("Q.vai('esercizi')") === -1 &&
        b.indexOf("Q.vai('esercizi')") !== -1 && b.indexOf("Q.vai('lessico')") === -1 &&
        a.indexOf(caseCarte) === 0;
    })());
  prova("re-clicking the Lexikon tab mid-Carte-session cancels back to the choice",
    (function () {
      Q._sess = { tipo: "carte", coda: [{ tipo: "carta", c: { it: "x", def: "y" } }], idx: 0, giuste: 0, fatto: false, scelta: -1, opz: [null] };
      Q.vista = "lessico";
      Q.vai("lessico");
      var annullata = Q._sess === null;
      Q._sess = null;
      return annullata;
    })());
  prova("the fan opens on the root with only categories that hold lessons, search box and breadcrumb chips",
    (function () {
      Q.ui().fan = { centro: "", topic: "" }; Q._sess = null; Q.vai("esercizi");
      var h = amb.documento.getElementById("app").innerHTML;
      var idx = Q._fanIndex();
      var con = function (catId) {
        return Q.PERCORSO.some(function (r) { return r.cat === catId && (idx.perChiave[r.chiave] || []).length; });
      };
      return h.indexOf('id="fan-cerca"') !== -1 && h.indexOf('class="fan-rami"') !== -1 &&
        Q.CATEGORIE.every(function (c) {
          var da = "Q.fanCentro('" + c.id + "')";
          return con(c.id) ? h.indexOf(da) !== -1 : h.indexOf(da) === -1;
        }) &&
        h.indexOf('class="fan-chip') !== -1 &&
        h.indexOf('id="fan-leve"') !== -1 && h.indexOf("Q.fanToggleScope('regole')") !== -1 &&
        h.indexOf("Q.fanToggleScope('esercizi')") !== -1 && h.indexOf("Q.fanToggleScope('argomenti')") !== -1;
    })());
  prova("clicking a category recentres the fan on it, only its groups with lessons spread below",
    (function () {
      var idx = Q._fanIndex();
      var cat = Q.CATEGORIE.filter(function (c) {
        return (Q.gruppiDi(c.id) || []).length && Q.PERCORSO.some(function (r) { return r.cat === c.id && (idx.perChiave[r.chiave] || []).length; });
      })[0];
      if (!cat) return true;
      Q.fanCentro(cat.id);
      var h = amb.documento.getElementById("app").innerHTML;
      var conGruppo = function (g) {
        return Q.PERCORSO.some(function (r) { return r.cat === cat.id && r.gruppo === g.id && (idx.perChiave[r.chiave] || []).length; });
      };
      var forme = (Q.gruppiDi(cat.id) || []).every(function (g) {
        var da = "Q.fanCentro('" + cat.id + "/" + g.id + "')";
        return conGruppo(g) ? h.indexOf(da) !== -1 : h.indexOf(da) === -1;
      });
      Q.ui().fan = { centro: "", topic: "" }; Q.vai("esercizi");
      return Q._fanStato().centro === "" && forme &&
        h.indexOf(Q.esc(cat.titolo)) !== -1 &&
        h.lastIndexOf("Q.fanCentro('')") < h.indexOf('class="fan-centro-nodo"');
    })());
  prova("fan rows tile balanced: six as 4+2, five as 3+2, nine as 4+3+2, first row carrying the connector bar",
    (function () {
      var mk = function (n) { var a = []; for (var i = 0; i < n; i++) a.push("N" + i); return Q._fanRighe(a); };
      var grandezze = function (html) {
        var out = [], m, re = /--fan-n:(\d+)/g;
        while ((m = re.exec(html))) out.push(Number(m[1]));
        return out.join(",");
      };
      return grandezze(mk(6)) === "4,2" && grandezze(mk(5)) === "3,2" && grandezze(mk(9)) === "4,3,2" &&
        grandezze(mk(4)) === "4" && grandezze(mk(1)) === "1" && mk(0) === "" &&
        mk(6).indexOf("fan-riga con-barra") !== -1 && mk(1).indexOf("con-barra") === -1;
    })());
  prova("on the book, Kultur orders by date by default and by difficulty on the toggle (not in Notizen)",
    (function () {
      var datiert = Q.PERCORSO.filter(function (r) { return typeof r.jahr === "number"; });
      if (!datiert.length) return true;
      var catId = datiert[0].cat, geschichte = datiert[0].gruppo;
      var minStufe = function (gid) {
        var ts = Q.PERCORSO.filter(function (r) { return r.cat === catId && r.gruppo === gid; });
        return ts.length ? Math.min.apply(null, ts.map(function (r) { return Q._stufeIdx(Q.livelloMinimo(r)); })) : 99;
      };
      var kunst = null;
      (Q.gruppiDi(catId) || []).forEach(function (g) {
        if (g.id !== geschichte && minStufe(g.id) < minStufe(geschichte)) kunst = g.id;
      });
      Q.setzeSortierung("datum");
      Q.ui().sortOffen = true;
      Q.vai("percorso");
      var hDatum = amb.documento.getElementById("app").innerHTML;
      Q.ui().sortOffen = false;
      var gDatum = (Q.gruppiDi(catId) || []).map(function (g) { return g.id; });
      Q.setzeSortierung("stufe");
      var gStufe = (Q.gruppiDi(catId) || []).map(function (g) { return g.id; });
      Q.setzeSortierung("datum");
      Q.vai("esercizi");
      if (kunst === null) return true;
      return Q._sortModus() === "datum" &&
        gDatum[0] === geschichte && gDatum.indexOf(kunst) > 0 &&
        gStufe.indexOf(kunst) < gStufe.indexOf(geschichte) &&
        hDatum.indexOf('class="sort-rad-knopf"') !== -1 &&
        hDatum.indexOf("Q.setzeSortierung('datum')") !== -1 &&
        hDatum.indexOf("Q.setzeSortierung('stufe')") !== -1 &&
        hDatum.indexOf("pfad-sort") === -1;
    })());
  prova("in a group only topic leaves with lessons inside are shown",
    (function () {
      var row = null;
      Q.PERCORSO.forEach(function (r) { if (!row && Q.lezioniDiArgomento(r.chiave).length) row = r; });
      if (!row) return true;
      var leer = Q.PERCORSO.filter(function (r) {
        return r.cat === row.cat && r.gruppo === row.gruppo && r.chiave !== row.chiave && !Q.lezioniDiArgomento(r.chiave).length;
      })[0];
      Q.fanApri(row.chiave);
      var h = amb.documento.getElementById("app").innerHTML;
      Q.ui().fan = { centro: "", topic: "" }; Q.vai("esercizi");
      if (!leer) return true;
      return h.indexOf("fanApri('" + row.chiave + "')") !== -1 &&
        h.indexOf("fanApri('" + leer.chiave + "')") === -1;
    })());
  prova("opening a topic leaf recentres on its group and shows the deduped detail with its exercises",
    (function () {
      var row = null;
      Q.PERCORSO.forEach(function (r) { if (!row && Q.lezioniDiArgomento(r.chiave).length) row = r; });
      if (!row) return true;
      Q.fanApri(row.chiave);
      var h = amb.documento.getElementById("app").innerHTML;
      var ok = Q._fanStato().centro === row.cat + "/" + row.gruppo &&
        h.indexOf('id="fan-dettaglio"') !== -1 && h.indexOf(Q.esc(row.titolo)) !== -1 &&
        h.indexOf("fanApri('" + row.chiave + "')") !== -1 && h.indexOf('class="fan-nodo attivo"') !== -1;
      Q.ui().fan = { centro: "", topic: "" }; Q.vai("esercizi");
      return ok;
    })());
  prova("the same rule stated by two lessons is one deduped entry carrying both lessons",
    (function () {
      var salvate = Q.LEZIONI;
      var l1 = { titolo: "Lektion Eins", argomento: "perfekt", grammatica: [{ titolo: "Perfekt", regola: "Regel alt", esempio: "Beispiel alt" }], esercizi: [], vocabolario: [] };
      var l2 = { titolo: "Lektion Zwei", argomento: "perfekt", grammatica: [{ titolo: "PERFEKT", regola: "Regel neu", esempio: "Beispiel neu" }], esercizi: [], vocabolario: [] };
      Q.LEZIONI = [l1, l2];
      var unite = Q.regoleUnite([l1, l2]);
      var det = Q._fanDettaglio(Q._fanIndex(), "perfekt");
      Q.LEZIONI = salvate;
      return unite.length === 1 && unite[0].lezioni.length === 2 && unite[0].regola === "Regel neu" &&
        det.indexOf("Lektion Eins") !== -1 && det.indexOf("Lektion Zwei") !== -1;
    })());
  prova("a lesson off the roadmap lands in the visible Altro branch, not an invisible bucket",
    (function () {
      var salvate = Q.LEZIONI;
      Q.LEZIONI = [{ titolo: "Verirrte Lektion", argomento: "nicht-im-pfad-xyz", grammatica: [{ titolo: "Sonderregel", regola: "Weil es so ist.", esempio: "" }], esercizi: [], vocabolario: [] }];
      Q.ui().fan = { centro: "", topic: "" }; Q.vai("esercizi");
      var radice = amb.documento.getElementById("app").innerHTML;
      Q.fanCentro("altro");
      var altro = amb.documento.getElementById("app").innerHTML;
      Q.fanApri("nicht-im-pfad-xyz");
      var det = amb.documento.getElementById("app").innerHTML;
      Q.LEZIONI = salvate;
      Q.ui().fan = { centro: "", topic: "" }; Q.vai("esercizi");
      return radice.indexOf("Q.fanCentro('altro')") !== -1 &&
        altro.indexOf("nicht-im-pfad-xyz") !== -1 && det.indexOf("Sonderregel") !== -1;
    })());
  prova("fuzzy search finds rules and exercises by fragment and by subsequence, ranked with their topic",
    (function () {
      var salvate = Q.LEZIONI;
      var chiave = Q.PERCORSO[0].chiave;
      Q.LEZIONI = [{
        titolo: "Suchtest", argomento: chiave,
        grammatica: [{ titolo: "Genitiv Testregel", regola: "Wessen? — die Farbe.", esempio: "" }],
        esercizi: [{ tipo: "completamento", domanda: "Wer hat den Koffer?", risposta: "Ich" }],
        vocabolario: []
      }];
      var tutto = { regole: true, esercizi: true, argomenti: true };
      var perRegel = Q.cercaFanElenco("testregel", tutto);
      var perFrage = Q.cercaFanElenco("koffer", tutto);
      var perFolge = Q.cercaFanElenco("gntv", tutto);
      Q.LEZIONI = salvate;
      return perRegel.some(function (h) { return h.tipo === "Regola" && h.chiave === chiave; }) &&
        perFrage.some(function (h) { return h.tipo === "Esercizio" && h.chiave === chiave; }) &&
        perFolge.some(function (h) { return h.tipo === "Regola" && h.chiave === chiave; });
    })());
  prova("fan search defaults to rules only; the toggles beside the box widen it to exercises and topics",
    (function () {
      var salvate = Q.LEZIONI;
      var chiave = Q.PERCORSO[0].chiave;
      Q.LEZIONI = [{
        titolo: "Leventest", argomento: chiave,
        grammatica: [{ titolo: "Leveregel", regola: "Gilt immer.", esempio: "" }],
        esercizi: [{ tipo: "completamento", domanda: "Wer hat den Hebel?", risposta: "Ich" }],
        vocabolario: []
      }];
      Q.ui().fan = { centro: "", topic: "", cerca: { regole: true, esercizi: false, argomenti: false } };
      Q.vai("esercizi");
      var primaRegel = Q.cercaFanElenco("leveregel");
      var primaFrage = Q.cercaFanElenco("hebel");
      Q.fanToggleScope("esercizi");
      var nachFrage = Q.cercaFanElenco("hebel");
      var scopeOk = Q._fanScope().esercizi === true;
      Q.fanToggleScope("esercizi");
      var scopeZurueck = Q._fanScope().esercizi === false;
      Q.LEZIONI = salvate;
      Q.ui().fan = { centro: "", topic: "", cerca: { regole: true, esercizi: false, argomenti: false } };
      Q.vai("esercizi");
      return primaRegel.some(function (h) { return h.tipo === "Regola"; }) &&
        !primaFrage.some(function (h) { return h.tipo === "Esercizio"; }) &&
        nachFrage.some(function (h) { return h.tipo === "Esercizio" && h.chiave === chiave; }) &&
        scopeOk && scopeZurueck;
    })());
  prova("a topic exercise session draws only that topic's due exercises",
    (function () {
      var salvate = Q.LEZIONI;
      var chiave = Q.PERCORSO[0].chiave;
      Q.LEZIONI = [{
        titolo: "Sessiontest", argomento: chiave,
        grammatica: [], vocabolario: [],
        esercizi: [{ tipo: "completamento", domanda: "Sessiontest-Frage-98765?", risposta: "Antwort" }]
      }];
      Q.iniziaTopic(chiave);
      var ok = !!Q._sess && Q._sess.tipo === "ex" && Q._sess.coda.length === 1 &&
        Q._sess.coda[0].ex.domanda === "Sessiontest-Frage-98765?";
      Q._sess = null;
      Q.LEZIONI = salvate;
      Q.ui().fan = { centro: "", topic: "" }; Q.vai("esercizi");
      return ok;
    })());
  prova("Strumenti puts the tutor block high, backups next, and Schriften-und-Stimme (voice inside it) last",
    (function () {
      Q.vai("strumenti");
      var h = amb.documento.getElementById("app").innerHTML;
      var t = h.indexOf(Q.T('<div class="card"><h3>Il blocco per il tutore</h3>'));
      var b = h.indexOf(Q.T('<div class="card"><h3>Copie di sicurezza</h3>'));
      var c = h.indexOf(Q.T('<div class="card"><h3>Caratteri e voce</h3>'));
      var a = h.indexOf(Q.T('<div class="card"><h3>Lezioni adottate</h3>'));
      var v = h.indexOf("voce-scelta");
      var download = (Q.LINGUA && Q.LINGUA.id === "de") ? "Als Download exportieren" : "Esporta come download";
      var textExport = (Q.LINGUA && Q.LINGUA.id === "de") ? "Als Text exportieren" : "Esporta come testo";
      return t > 0 && b > t && c > b && (a < 0 || c > a) &&
        v > c && h.indexOf(Q.T('<h3 style="margin-top:22px">La voce</h3>')) > c &&
        h.indexOf("⬇") !== -1 && h.indexOf(download) !== -1 &&
        h.indexOf("⧉") !== -1 && h.indexOf(textExport) !== -1 &&
        h.indexOf("display:flex;gap:10px;flex-wrap:wrap;align-items:center") !== -1 &&
        h.indexOf(download) < h.indexOf(textExport) &&
        h.indexOf("⤓") !== -1 && h.indexOf("⬆") !== -1 && h.indexOf("⚠") !== -1 &&
        h.indexOf("In die Zwischenablage kopieren") === -1 && h.indexOf("Copia negli appunti") === -1 &&
        h.indexOf("Die Lektion als Kapsel herunterladen") === -1 && h.indexOf("Scarica la lezione come capsula") === -1;
    })());
  prova("the Übungen tile is the same compact card, centred on its own row",
    (function () {
      Q._sess = null; Q.vai("esercizi");
      var h = amb.documento.getElementById("app").innerHTML;
      return h.indexOf('class="esercizi-cima"') !== -1 &&
        h.indexOf('class="mode klein') !== -1 &&
        h.indexOf('class="mode-grid"') === -1;
    })());
  prova("the Lexikon top tiles a compact Karten card beside Falsche Freunde, above the lexicon",
    (function () {
      Q._sess = null;
      /* Seed the word-of-the-day cache with two words: the card
         in the top row must show exactly one, with a reroll. */
      var seeded = [];
      try {
        var probe = JSON.stringify({ v: 2, giorno: Q.oggi(), fallback: false, parole: [
          { parola: "Testwort", fonte: "Probe", url: "https://example.org/a", spiega: "eins" },
          { parola: "Zweitwort", fonte: "Probe", url: "https://example.org/b", spiega: "zwei" }
        ] });
        ["notizbuch-scopri", "quaderno-scopri"].forEach(function (k) {
          amb.finestra.localStorage.setItem(k, probe); seeded.push(k);
        });
      } catch (e) {}
      Q.vai("lessico");
      var h = amb.documento.getElementById("app").innerHTML;
      var cima = h.indexOf('class="lessico-cima"');
      var falsi = h.search(/Falsche Freunde|Falsi amici/);
      var lex = h.indexOf('id="card-lessico"');
      var css = "";
      try { css = fs.readFileSync(path.join(amb.dir, "../../core/css/base.css"), "utf8"); } catch (e) {}
      var einWort = (h.match(/scopri-parola/g) || []).length === 1 && h.indexOf("Testwort") !== -1;
      var ok = cima !== -1 && h.indexOf('class="mode klein') !== -1 &&
        falsi > cima && lex > falsi &&
        h.indexOf(Q.T("Parola del giorno")) > falsi && h.indexOf(Q.T("Parola del giorno")) < lex &&
        h.indexOf("Q.scopriRiprova()") !== -1 && einWort &&
        h.indexOf('class="card wort-karte"') !== -1 &&
        /\.lessico-cima \{[^}]*align-items: stretch/.test(css) &&
        /\.mode\.klein \{[^}]*justify-content: center/.test(css) &&
        /\.wort-karte \.scopri-spiega \{[^}]*line-clamp: 3/.test(css);
      try { seeded.forEach(function (k) { amb.finestra.localStorage.removeItem(k); }); } catch (e) {}
      return ok;
    })());

  prova("the wheel window always shows at least the minimum words, in sorted order",
    (function () {
      var salvate = Q.LEZIONI;
      var worte = [];
      for (var i = 0; i < 30; i++) {
        worte.push({ it: "Wort" + (i < 10 ? "0" : "") + i, def: "Bedeutung " + i });
      }
      Q.LEZIONI = [{ titolo: "Radprobe", argomento: "perfekt", grammatica: [], esercizi: [], vocabolario: worte }];
      Q._wheelRoh = null; Q.ui().wheel = { winkel: 0, offen: false };
      var st = Q.wheelStand();
      var sortiert = Q.lessicoSortiert().map(function (w) { return w.parola; }).join(",");
      Q.LEZIONI = salvate;
      return st.fenster.length === Q.WHEEL_FENSTER && st.pos === 0 &&
        sortiert.indexOf("Wort00") === 0 && sortiert.indexOf("Wort00,Wort01") === 0;
    })());
  prova("clicking a tooth jumps the wheel to that letter, and releasing a drag snaps to the nearest tooth",
    (function () {
      var salvate = Q.LEZIONI;
      var worte = [];
      ["Apfel", "Birne", "Dach", "Essen", "Fuchs", "Garten", "Haus", "Insel", "Johann", "Koffer",
       "Lampe", "Mond", "Nacht", "Ofen", "Pferd", "Quittung", "Reise", "Stadt", "Tisch", "Ufer",
       "Vogel", "Wasser", "Xylophon", "Yoga", "Zebra", "Zucker", "Zeitung", "Zettel"].forEach(function (w, i) {
        worte.push({ it: w, def: "Sinn " + i });
      });
      Q.LEZIONI = [{ titolo: "Radprobe Zwei", argomento: "perfekt", grammatica: [], esercizi: [], vocabolario: worte }];
      Q._wheelRoh = null; Q.ui().wheel = { winkel: 0, offen: false };
      Q.vai("lessico");
      Q.wheelSpringe("K");
      var nachSprung = Q.wheelStand();
      var step = nachSprung.step;
      Q._wheelRoh = nachSprung.winkel + step * 0.4;
      Q.wheelSnap();
      var gerastet = Q.ui().wheel.winkel;
      var briefOk = Math.abs(((gerastet / step) - Math.round(gerastet / step))) < 1e-9 && Q._wheelRoh === null;
      Q._wheelRoh = null; Q.ui().wheel = { winkel: 0, offen: false };
      Q.LEZIONI = salvate;
      Q.vai("esercizi");
      return nachSprung.buchstabe === "K" && nachSprung.fenster[0].parola === "Koffer" && briefOk;
    })());
  prova("with only a few words the window is everything and turning does nothing",
    (function () {
      var salvate = Q.LEZIONI;
      Q.LEZIONI = [{ titolo: "Radprobe Drei", argomento: "perfekt", grammatica: [], esercizi: [],
        vocabolario: [{ it: "Eins", def: "1" }, { it: "Zwei", def: "2" }, { it: "Drei", def: "3" }] }];
      Q._wheelRoh = 200; Q.ui().wheel = { winkel: 200, offen: false };
      var a = Q.wheelStand().fenster.map(function (w) { return w.parola; }).join(",");
      Q._wheelRoh = 20;
      var b = Q.wheelStand().fenster.map(function (w) { return w.parola; }).join(",");
      Q._wheelRoh = null; Q.ui().wheel = { winkel: 0, offen: false };
      Q.LEZIONI = salvate;
      return a === "Drei,Eins,Zwei" && b === a;
    })());
  prova("the Lexikon card carries the wheel, and the centre letter opens the full list",
    (function () {
      Q._sess = null; Q.ui().wheel = { winkel: 0, offen: false }; Q.vai("lessico");
      var zu = amb.documento.getElementById("app").innerHTML;
      var zahne = (zu.match(/wheel-zahn/g) || []).length;
      Q.wheelAufklappen();
      var auf = amb.documento.getElementById("app").innerHTML;
      var offen = Q._wheelState().offen === true;
      Q.wheelAufklappen();
      Q.vai("esercizi");
      return zu.indexOf('id="wheel-scheibe"') !== -1 && zahne >= 2 &&
        zu.indexOf('id="wheel-fenster"') !== -1 && zu.indexOf("Q.wheelAufklappen()") !== -1 &&
        zu.indexOf('style="display:none"') !== -1 &&
        offen && auf.indexOf('id="wheel-liste"') !== -1 && auf.indexOf('style="display:none"') === -1;
    })());

  prova("clicking a wheel tooth does not start a drag",
    (function () {
      var vorher = Q._wheelRoh;
      var ev = {
        target: { closest: function (s) { return s === ".wheel-zahn" ? {} : null; } },
        currentTarget: { getBoundingClientRect: function () { return { left: 0, top: 0, width: 100, height: 100 }; } },
        clientX: 10, clientY: 10
      };
      var r = Q.radStart(ev);
      var ok = r === true && Q._wheelRoh === vorher;
      Q._wheelRoh = (typeof vorher === "number") ? vorher : null;
      return ok;
    })());
  prova("hovering a wheel tooth fills it, then jumps after the longer wheel delay",
    (function () {
      var salvate = Q.LEZIONI;
      var worte = [];
      ["Apfel", "Birne", "Dach", "Essen", "Fuchs", "Garten", "Haus", "Insel", "Johann", "Koffer",
       "Lampe", "Mond", "Nacht", "Ofen", "Pferd", "Quittung", "Reise", "Stadt", "Tisch", "Ufer",
       "Vogel", "Wasser", "Xylophon", "Yoga", "Zebra", "Zucker", "Zeitung", "Zettel"].forEach(function (w, i) {
        worte.push({ it: w, def: "Sinn " + i });
      });
      Q.LEZIONI = [{ titolo: "Radhover", argomento: "perfekt", grammatica: [], esercizi: [], vocabolario: worte }];
      Q._wheelRoh = null; Q.ui().wheel = { winkel: 0, offen: false };
      Q.vai("lessico");
      var el = { classList: { _s: {},
        add: function (c) { this._s[c] = 1; },
        remove: function (c) { delete this._s[c]; },
        contains: function (c) { return !!this._s[c]; } } };
      Q.fanHoverTooth("K", el);
      var fuellt = el.classList.contains("fan-laden");
      var html = amb.documento.getElementById("app").innerHTML;
      Q.fanHoverAus(el);
      var weg = !el.classList.contains("fan-laden") && Q.wheelStand().buchstabe === "A";
      Q.fanHoverTooth("K", el);
      if (Q._fanHoverCb) Q._fanHoverCb();
      var gesprungen = Q.wheelStand().buchstabe === "K";
      Q._wheelRoh = null; Q.ui().wheel = { winkel: 0, offen: false };
      Q.LEZIONI = salvate;
      Q.vai("esercizi");
      return fuellt && weg && gesprungen && html.indexOf("Q.fanHoverTooth(") !== -1 && Q.WHEEL_HOVER_MS > Q.FAN_LADE_MS;
    })());
  prova("the false-friends refresh picks another pair and remembers it for today",
    (function () {
      if (typeof Q.falsiNeu !== "function" || typeof Q.cardFalsi !== "function") return true;
      var vorher = Q.falsiDelGiorno();
      var html = Q.cardFalsi();
      Q.falsiNeu();
      var nachher = Q.falsiDelGiorno();
      var ov = Q.ui().falsiZufall;
      var reset = Q.ui().falsiZufall = null;
      return html.indexOf("Q.falsiNeu()") !== -1 && html.indexOf("⟳") !== -1 &&
        !!ov && ov.tag === Q.oggi() && (nachher.a !== vorher.a || nachher.b !== vorher.b) && reset === null;
    })());
  prova("rerolling the word of the day asks for a fresh fetch and a random fallback",
    (function () {
      var gesehen = {};
      for (var i = 0; i < 24; i++) {
        var p = Q.scopriFallback(true);
        if (p.length !== 2 || p[0].parola === p[1].parola) return false;
        gesehen[p[0].parola] = true;
      }
      var viele = Object.keys(gesehen).length > 3;
      var tagVorher = Q._scopriReroll;
      Q.scopriRiprova();
      var flagOk = Q._scopriReroll === true;
      Q._scopriReroll = !!tagVorher;
      return viele && flagOk;
    })());

  /* The tutor block: no reviews, no weakest words, and the only CEFR
     level it names is the one from the settings. */
  const blocchi = [Q.bloccoTutor(), Q.bloccoTutor(Q.PERCORSO[0].chiave)];
  prova("the tutor block drops reviews and weakest words",
    blocchi.every(function (b) { return !/Reviews due now/.test(b) && !/Weakest words/.test(b); }));
  prova("the Thema reroll draws only from the exact selected bracket, climbing only when it is exhausted",
    (function () {
      var stufen = Q.NIVEAUS, start = Math.max(0, stufen.indexOf(Q.niveau()));
      var satte = [];
      for (var s = start; s < stufen.length; s++) {
        var pool = Q.PERCORSO.filter(function (r) { return Q.livelloMinimo(r) === stufen[s] && !Q.isFatto(r.chiave); });
        if (pool.length) { satte = pool; break; }
      }
      Q.ui().tagThema = null;
      Q.rerollTagThema();
      var gewaehlt = Q.argomentoDelGiorno();
      var ok = !!Q.ui().tagThema && Q.ui().tagThema.chiave === gewaehlt &&
        (satte.some(function (r) { return r.chiave === gewaehlt; }) || !satte.length);
      Q.ui().tagThema = null;
      Q.vai("percorso");
      return ok;
    })());
  prova("hovering a fan branch recentres it after the intent delay, and leaving cancels",
    (function () {
      var cat = Q.CATEGORIE.filter(function (c) { return (Q.gruppiDi(c.id) || []).length; })[0];
      Q.ui().fan = { centro: "", topic: "" };
      Q.vai("esercizi");
      var htmlVorher = amb.documento.getElementById("app").innerHTML;
      var hatHover = htmlVorher.indexOf("onmouseover=\"Q.fanHoverCentro('" + cat.id + "',this)\"") !== -1;
      var el = { classList: { _s: {},
        add: function (c) { this._s[c] = 1; },
        remove: function (c) { delete this._s[c]; },
        contains: function (c) { return !!this._s[c]; } } };
      Q.fanHoverCentro(cat.id, el);
      var laedt = el.classList.contains("fan-laden");
      var geplant = Q._fanHoverCb;
      Q.fanHoverAus(el);
      var balkenWeg = !el.classList.contains("fan-laden");
      if (geplant) geplant();
      var abgebrochen = Q._fanStato().centro === "";
      Q.fanHoverCentro(cat.id, el);
      if (Q._fanHoverCb) Q._fanHoverCb();
      var ok = hatHover && laedt && balkenWeg && abgebrochen && Q._fanStato().centro === cat.id;
      Q.ui().fan = { centro: "", topic: "" }; Q.vai("esercizi");
      return ok;
    })());
  prova("Alle Notizen aufklappen shows the whole tree at once and folds back",
    (function () {
      Q.ui().fan = { centro: "", topic: "", alleOffen: true };
      Q.vai("esercizi");
      var h = amb.documento.getElementById("app").innerHTML;
      var katzen = Q.CATEGORIE.some(function (c) { return h.indexOf("fan-alle-cat") !== -1; });
      var hatKnopf = h.indexOf("Q.fanAlleToggle()") !== -1;
      Q.fanAlleToggle();
      var zurueck = Q._fanStato().alleOffen === false;
      Q.vai("esercizi");
      return katzen && hatKnopf && zurueck && h.indexOf("fan-alle-thema") !== -1;
    })());
  prova("the tutor block has no honest-stop, no exercises-in-block line, no fresh-material check and no already-covered dump",
    blocchi.every(function (b) {
      return b.indexOf("honest stop") === -1 && b.indexOf("Exercises in block:") === -1 &&
        b.indexOf("Material is fresh") === -1 && b.indexOf("Already covered:") === -1 &&
        b.indexOf("open only if you actually use them") === -1;
    }));
  prova("the references line sits with the named-source rule above student progress, telling the tutor to open and use it",
    (function () {
      var b = blocchi[1];
      var ref = b.indexOf("- References for this topic — open the one you use and teach from it; name a source only if you actually opened it:");
      var regel = b.indexOf("- Every named source is one you actually opened");
      var fortschritt = b.indexOf("Your student's progress:");
      return ref !== -1 && regel !== -1 && fortschritt !== -1 && regel < ref && ref < fortschritt;
    })());
  prova("grammar leads only on grammar topics; content topics teach content and understanding",
    (function () {
      var gram = null, inhalt = null;
      Q.PERCORSO.forEach(function (r) {
        if (!gram && (r.cat === "grammatik" || r.cat === "grammatica")) gram = r.chiave;
        if (!inhalt && (r.cat === "kultur" || r.cat === "cultura")) inhalt = r.chiave;
      });
      if (!gram || !inhalt) return true;
      var bGram = Q.bloccoTutor(gram), bInhalt = Q.bloccoTutor(inhalt);
      return bGram.indexOf("- This is a grammar topic:") !== -1 &&
        /Block targets: \d+ vocab · \d+ grammar ·/.test(bGram) &&
        bInhalt.indexOf("- Content topic: this lesson is about the content and testing understanding of it") !== -1 &&
        bInhalt.indexOf("obvious grammar mistake") !== -1 &&
        !/Block targets:.*grammar ·/.test(bInhalt) &&
        bInhalt.indexOf("already granted") !== -1 &&
        bGram.indexOf("Let the topic decide the weight") === -1 &&
        bInhalt.indexOf("Let the topic decide the weight") === -1;
    })());
  prova("the tutor block keeps only the settings level",
    blocchi.every(function (b) {
      return !/level: [ABC][12]/.test(b) && !/\([ABC][12]\)/.test(b) &&
        b.indexOf("Level " + Q.niveau() + " (") !== -1;
    }));
  prova("the tutor block drops the calibration and completed-topic lines",
    blocchi.every(function (b) {
      return !/Level calibration/.test(b) && !/Roadmap topics already completed/.test(b);
    }));
  prova("the search-first line names the notebook's language",
    blocchi.every(function (b) { return b.indexOf(" in " + Q.LINGUA.nome + " about today's topic") !== -1; }),
    Q.LINGUA.nome);
  prova("corrections no longer demand repetition",
    blocchi.every(function (b) { return !/demand it be repeated/.test(b); }));
  prova("the prompt speaks to the tutor in the second person, with no copy header",
    blocchi.every(function (b) {
      return b.indexOf("THE STUDENT COPIES") === -1 && /You are the .* teacher/.test(b) &&
        /Your student's progress:/.test(b) && !/STUDENT STATUS/.test(b);
    }));
  prova("no correction asks for a repetition",
    blocchi.every(function (b) { return !/repeat it once/.test(b); }));
  prova("the tutor block prints no empty adaptive lines",
    blocchi.every(function (b) {
      return !/- Weak words: none yet/.test(b) && !/- Missed exercises: none yet/.test(b) &&
        !/- Error profile:/.test(b) && !/- Balance:/.test(b) &&
        (!/ADAPTIVE PROFILE:/.test(b) || (/- Weak words:/.test(b) || /- Missed exercises:/.test(b)));
    }));
  /* Phase-1 contract fixes: the head and the tail must agree, the
     format must state what the parser enforces, and the built-in
     shape example must itself parse cleanly. */
  prova("the tutor block bans translation exercises everywhere",
    blocchi.every(function (b) {
      return !/translate-(it|en|de)-/.test(b) && /translation belong to your chat work/.test(b);
    }));
  prova("the tutor block states the one-gap rule for every exercise",
    blocchi.every(function (b) {
      return /exactly one gap written ___/.test(b) && /sentence itself carrying everything needed/.test(b);
    }));
  prova("the tutor block requires the exact roadmap key as topic",
    blocchi.every(function (b) {
      return /topic: exactly the key in parentheses on the Suggested topic line/.test(b);
    }));
  prova("the tutor block carries a shape example that parses cleanly",
    blocchi.every(function (b) {
      var i = b.indexOf("Example of the shape only");
      var j = b.indexOf("Before your final reply, check silently:");
      if (i < 0 || j < 0 || j <= i) return false;
      var l = Q.parseBlocco(b.slice(i, j));
      return !l.problemi.length && l.vocabolario.length === 2 &&
        l.grammatica.length === 1 && l.esercizi.length === 2 &&
        l.esercizi[0].pool && l.esercizi[0].pool.length >= 8;
    }));
  prova("the tutor block guards pools against folded duplicates",
    blocchi.every(function (b) {
      return /distinct after the app folds accents\/umlaut spellings/.test(b);
    }));
  prova("the tutor block counts user messages literally, with no classification",
    blocchi.every(function (b) {
      return /Count your student's later messages/.test(b) && /Every one counts, whatever it contains/.test(b) &&
        /your one task/.test(b) && /correction needs the room/.test(b) &&
        /Reply size: keep teaching replies short/.test(b) && /Counts are ceilings, not targets to fill/.test(b) &&
        /Coherence over completeness/.test(b) && /Correction budget:/.test(b) &&
        /timeless points/.test(b) && /could use themselves/.test(b) &&
        !/substantive attempt/.test(b) && !/several questions per reply/.test(b);
    }));
  prova("search is mandatory: open a source, follow Wikipedia to its cited source, name only what was opened",
    blocchi.every(function (b) {
      return /search the web and open/.test(b) && /name a source only if you actually opened it/.test(b) &&
        !/honest stop/.test(b) && !/NO SOURCE, NO LESSON/.test(b) &&
        /publisher or site if shown/.test(b) && /title or domain alone is enough/.test(b) &&
        /follow its cited sources/.test(b) && /pick up one more good thing nearby/.test(b) && /tied closely to the task that follows/.test(b) &&
        /Culture is half the lesson/.test(b) && /cultural content itself stays rich/.test(b) && !/one brief note/.test(b);
    }));
  prova("the hardest tutor persona opens as a stickler for precision",
    (function () {
      var prima = Q.schwierigkeit();
      Q.waehleSchwierigkeit(Q.SCHWIERIGKEITEN[2].id);
      var b = Q.bloccoTutor();
      Q.waehleSchwierigkeit(prima);
      return /Demand precision — be a stickler for it/.test(b) && /nearly right counts as wrong/.test(b) &&
        /exact word, the exact form/.test(b) && /truly earned it/.test(b);
    })());
  prova("the CEFR level alone switches the language mode, exclusively",
    (function () {
      var prima = Q.niveau();
      Q.waehleNiveau("A1");
      var basso = Q.bloccoTutor();
      Q.waehleNiveau("C2");
      var alto = Q.bloccoTutor();
      Q.waehleNiveau(prima);
      var i = basso.indexOf("Example of the shape only");
      var j = basso.indexOf("Before your final reply, check silently:");
      var es = (i >= 0 && j > i) ? Q.parseBlocco(basso.slice(i, j)) : { problemi: ["no example"], vocabolario: [] };
      return /Language: explain, correct, and ask in English/.test(basso) && !new RegExp("write only " + Q.LINGUA.nome + " to your student").test(basso) &&
        /short English gloss/.test(basso) && !es.problemi.length && es.vocabolario.length === 2 &&
        /the place where people buy/.test((es.vocabolario[0] || {}).def || "") &&
        /Language: write only /.test(alto) && alto.indexOf("write only " + Q.LINGUA.nome + " to your student") !== -1 &&
        !/Language: explain, correct, and ask in English/.test(alto);
    })());
  var profMancanti = [];
  prova("the CEFR profile parameterises counts, mix, sources, and style",
    (function () {
      var prima = Q.niveau();
      var gramKey = null;
      Q.PERCORSO.forEach(function (r) { if (!gramKey && (r.cat === "grammatik" || r.cat === "grammatica")) gramKey = r.chiave; });
      var at = function (nv) { Q.waehleNiveau(nv); return Q.bloccoTutor(gramKey); };
      var a1 = at("A1"), a2 = at("A2"), b2 = at("B2"), c2 = at("C2");
      Q.waehleNiveau(prima);
      function chk(nome, cond) { if (!cond) profMancanti.push(nome); }
      chk("a1-targets", /Block targets: 5 vocab · 1 grammar · \d+ exercises/.test(a1));
      chk("a1-mix", /mostly choice/.test(a1));
      chk("a1-fonte", /dictionary or graded/.test(a1));
      chk("a1-stile", /never academic/.test(a1));
      chk("a1-glossa", /every new word/.test(a1));
      chk("a2-stile", /never academic/.test(a2));
      chk("b2-targets", /Block targets: 8 vocab · 2 grammar · \d+ exercises/.test(b2));
      chk("b2-mix", /mostly fill-blank/.test(b2));
      chk("c2-targets", /Block targets: 9 vocab · 3 grammar · \d+ exercises/.test(c2));
      chk("c2-fonte", /primary or academic/.test(c2));
      chk("c2-stile", /Academic, precise/.test(c2));
      chk("c2-mix", /mostly fill-blank/.test(c2));
      chk("a1-budget", /about 70 words at most/.test(a1) && /one short sentence/.test(a1));
      chk("c2-budget", /about 240 words at most/.test(c2) && /precision and nuance/.test(c2));
      return !profMancanti.length;
    })(), profMancanti.join(", "));
  prova("there is no register setting anymore",
    !Q.REGISTER && typeof Q.registro === "undefined" && typeof Q.waehleRegistro === "undefined" &&
    !/waehleRegistro/.test(Q.menUInhalt()) &&
    blocchi.every(function (b) { return !/^Register:/m.test(b); }));
  prova("the tutor block stays within its length budget",
    blocchi.every(function (b) { return b.split(/\s+/).filter(Boolean).length <= 1700; }),
    blocchi.map(function (b) { return b.split(/\s+/).filter(Boolean).length; }).join(", "));
  prova("speech transliterates German umlauts instead of stripping them",
    (function () {
      var catturato = null;
      var orig = amb.finestra.speechSynthesis.speak;
      amb.finestra.speechSynthesis.speak = function (u) { catturato = u.text; if (u.onend) u.onend(); };
      Q.parla(Q.LINGUA.id === "de" ? "Schön für Äpfel und Übung" : "città più");
      amb.finestra.speechSynthesis.speak = orig;
      return Q.LINGUA.id === "de" ? catturato === "Schoen fuer Aepfel und Uebung" : catturato === "citta piu";
    })());
  prova("every topic resolves a source (own or group)",
    Q.PERCORSO.every(function (r) { return !!Q.fontiDi(r.chiave); }));
  prova("topics are ordered within each group by the book's sort mode: date (dated first, by year) or minimum level",
    (function () {
      var pruefe = function (modus) {
        Q.sortiereNach(modus);
        var last = {};
        for (var i = 0; i < Q.PERCORSO.length; i++) {
          var r = Q.PERCORSO[i], k = r.cat + "/" + r.gruppo;
          var prev = last[k];
          if (prev) {
            var hp = typeof prev.jahr === "number", hr = typeof r.jahr === "number";
            if (modus === "datum") {
              if (hp && hr && r.jahr < prev.jahr) return false;
              if (!hp && hr) return false;
              if (!hp && !hr && r._ord < prev._ord) return false;
            } else {
              if (hp && hr) {
                if (r.jahr < prev.jahr) return false;
              } else if (Q._stufeIdx(Q.livelloMinimo(r)) < Q._stufeIdx(Q.livelloMinimo(prev))) return false;
            }
          }
          last[k] = r;
        }
        return true;
      };
      var datumOk = pruefe("datum"), stufeOk = pruefe("stufe");
      Q.sortiereNach(Q._sortModus());
      return datumOk && stufeOk;
    })());
  prova("group rows carry a progress dot", /gruppo-dot/.test(libroHtml));
  prova("a group dot turns green only when every topic is done",
    (function () {
      var cat0 = Q.CATEGORIE[0], gruppi0 = Q.gruppiDi(cat0.id) || [];
      if (!gruppi0.length) return true;
      var lista0 = Q.PERCORSO.filter(function (r) { return r.cat === cat0.id && r.gruppo === gruppi0[0].id; });
      if (lista0.length < 2) return true;
      var salvate = {};
      lista0.forEach(function (r) { salvate[r.chiave] = Q.stato.lezioniViste[r.chiave]; });
      Q.stato.lezioniViste[lista0[0].chiave] = Date.now();
      var uno = Q.listaGruppi(cat0, gruppi0, "");
      lista0.forEach(function (r) { Q.stato.lezioniViste[r.chiave] = Date.now(); });
      var tutti = Q.listaGruppi(cat0, gruppi0, "");
      lista0.forEach(function (r) {
        if (salvate[r.chiave] === undefined) delete Q.stato.lezioniViste[r.chiave];
        else Q.stato.lezioniViste[r.chiave] = salvate[r.chiave];
      });
      var mUno = uno.match(/gruppo-dot ([a-z]+)/), mTutti = tutti.match(/gruppo-dot ([a-z]+)/);
      return !!mUno && mUno[1] === "corso" && !!mTutti && mTutti[1] === "fatto";
    })());
  prova("every chapter group holds at least four topics",
    Object.keys(Q.GRUPPI).every(function (cat) {
      return Q.GRUPPI[cat].every(function (g) {
        return Q.PERCORSO.filter(function (r) { return r.cat === cat && r.gruppo === g.id; }).length >= 4;
      });
    }));
  prova("the tutor block does not recycle from an empty weak-word list",
    blocchi.every(function (b) {
      return !/bring at least five of these words and one grammar point from earlier lessons/.test(b);
    }));

  /* Phase 3: import problems are reported, exact duplicates across
     lessons are dropped at import (and reported), imported markup
     stays text, and the daily topic respects the CEFR level. */
  const tema0 = Q.PERCORSO[0].chiave;
  const blkProblemi = "[LESSON]\ntitle: Probe Problemi\ntopic: " + tema0 + "\n[/LESSON]\n" +
    "[VOCAB]\nzxsole | stella di prova |\n[/VOCAB]\n" +
    "[EXERCISE]\ntype: choice\nq: Io ___ qui.\na: sono\npool: sei;;siamo\n[/EXERCISE]";
  const esP = Q.adottaTesto(blkProblemi);
  const salvataP = Object.values(Q.stato.lezioniAdottate).find(function (l) { return l.titolo === "Probe Problemi"; });
  prova("import problems are returned instead of dropped silently",
    esP.aggiunte === 1 && esP.problemi.length === 1 && /pool/.test(esP.problemi[0]) &&
    !!salvataP && salvataP.esercizi.length === 0 && salvataP.vocabolario.length === 1,
    JSON.stringify(esP.problemi));
  const blkDup = "[LESSON]\ntitle: Probe Duplicati\ntopic: " + tema0 + "\n[/LESSON]\n" +
    "[VOCAB]\nzxsole | ripetuta |\nzxnuova | nuova |\n[/VOCAB]\n" +
    "[EXERCISE]\ntype: fill-blank\nq: Lei ___ qui.\na: è\n[/EXERCISE]";
  const esD = Q.adottaTesto(blkDup);
  const salvataD = Object.values(Q.stato.lezioniAdottate).find(function (l) { return l.titolo === "Probe Duplicati"; });
  prova("a vocab entry already in another lesson is dropped and reported",
    esD.aggiunte === 1 && esD.problemi.some(function (p) { return p.indexOf("zxsole") !== -1; }) &&
    !!salvataD && salvataD.vocabolario.length === 1 && salvataD.vocabolario[0].it === "zxnuova" && salvataD.esercizi.length === 1,
    JSON.stringify(esD.problemi));
  const blkSic = "[LESSON]\ntitle: <script>alert(1)</" + "script> Prova\ntopic: " + tema0 + "\n[/LESSON]\n" +
    "[VOCAB]\nzxsole2 | <img src=x onerror=alert(2)> |\n[/VOCAB]\n" +
    "[GRAMMAR]\ntitle: <b>Regola</b>\nrule: usa <svg onload=alert(3)> qui\nexample: Il sole brilla.\n[/GRAMMAR]";
  Q.adottaTesto(blkSic);
  Q.vai("percorso");
  Q.apriArgomento(tema0);
  const htmlSic = amb.documento.getElementById("app").innerHTML;
  prova("imported markup stays text on the lesson page",
    htmlSic.indexOf("<script>alert(1)") === -1 && htmlSic.indexOf("<img src=x") === -1 &&
    htmlSic.indexOf("<svg onload") === -1 && htmlSic.indexOf("&lt;script&gt;") !== -1 &&
    htmlSic.indexOf("&lt;img") !== -1);
  prova("the problems summary escapes markup",
    Q.formatoProblemi(["<svg onload=alert(1)> rotto"]).indexOf("<svg") === -1 &&
    Q.formatoProblemi(["<svg onload=alert(1)> rotto"]).indexOf("&lt;svg") !== -1);
  prova("every topic resolves to a valid minimum level",
    Q.PERCORSO.every(function (r) { return Q.NIVEAUS.indexOf(Q.livelloMinimo(r)) >= 0; }));
  prova("the daily topic stays within one level above the chosen CEFR",
    (function () {
      var prima = Q.niveau(), ok = true;
      Q.waehleNiveau("A1");
      for (var d = 1; d <= 31 && ok; d++) {
        amb.data("2026-01-" + String(d).padStart(2, "0"));
        var k = Q.argomentoDelGiorno();
        if (!k) { ok = false; break; }
        var r = Q.PERCORSO.find(function (x) { return x.chiave === k; });
        if (Q._stufeIdx(Q.livelloMinimo(r)) > Q._stufeIdx("A1") + 1) ok = false;
      }
      amb.data("2026-12-14");
      Q.waehleNiveau(prima);
      return ok;
    })());
  prova("copying a harder topic warns on the button first, copies on the second click",
    (function () {
      var prima = Q.niveau();
      var r = Q.PERCORSO.find(function (x) { return Q._stufeIdx(Q.livelloMinimo(x)) > 0; });
      Q.waehleNiveau("A1");
      var el = amb.documento.createElement("button");
      el.classList.add("voce-copia");
      el.innerHTML = "COPY";
      Q.copiaLezione(r.chiave, el);
      var warn = !!el._copiaGewarnt && el.innerHTML.indexOf(Q.livelloMinimo(r) + "+") !== -1;
      Q.copiaLezione(r.chiave, el);
      var rispristinato = !el._copiaGewarnt && el.innerHTML === "COPY";
      Q.waehleNiveau(prima);
      return warn && rispristinato;
    })());
  prova("the tutor tail lists what this topic already has",
    Q.bloccoTutor(tema0).indexOf("- Topic vocab already listed:") !== -1 &&
    Q.bloccoTutor(tema0).indexOf("zxnuova") !== -1);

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

  /* The verb list: five in the given order, the rest alphabetical,
     and the tail only appears when the menu is open. */
  const ordinati = Q.verbiOrdinati();
  const conteggio = {};
  ordinati.forEach(function (v) { conteggio[v.inf] = (conteggio[v.inf] || 0) + 1; });
  prova("the verb list keeps every verb exactly once",
    ordinati.length === Q.VERBI.length &&
    Object.keys(conteggio).every(function (k) { return conteggio[k] === 1; }),
    ordinati.length + " verbs");
  prova("the first five verbs keep their order",
    JSON.stringify(ordinati.slice(0, 5).map(function (v) { return v.inf; })) ===
    JSON.stringify(Q.VERBI.slice(0, 5).map(function (v) { return v.inf; })),
    ordinati.slice(0, 5).map(function (v) { return v.inf; }).join(", "));
  const coda = ordinati.slice(5);
  prova("the rest is alphabetical",
    coda.every(function (v, i) { return i === 0 || coda[i - 1].inf.localeCompare(v.inf, Q.LINGUA.id) <= 0; }),
    coda.slice(0, 5).map(function (v) { return v.inf; }).join(", "));

  Q.vai("verbi");
  const contaChip = function () {
    return (amb.documento.getElementById("app").innerHTML.match(/onclick="Q\.scegliVerbo\(/g) || []).length;
  };
  const posizioni = function () {
    const html = amb.documento.getElementById("app").innerHTML;
    const chip = [];
    const re = /onclick="Q\.scegliVerbo\(/g;
    let m;
    while ((m = re.exec(html))) chip.push(m.index);
    return { chip: chip, menu: html.indexOf('class="verb-dropdown"') };
  };
  prova("the verb list shows five chips and a dropdown, not the full list",
    contaChip() === 5 && amb.documento.getElementById("app").innerHTML.indexOf('class="verb-dropdown"') !== -1 &&
    amb.documento.getElementById("app").innerHTML.indexOf("verbs-more") === -1,
    contaChip() + " chips");
  prova("the dropdown says what it opens and holds every other verb",
    amb.documento.getElementById("app").innerHTML.indexOf(Q.T("Altri verbi")) !== -1 &&
    (amb.documento.getElementById("app").innerHTML.match(/<option value=/g) || []).length === Q.VERBI.length - 5 + 1);
  let pos = posizioni();
  prova("the dropdown sits right after the fifth verb",
    pos.chip.length === 5 && pos.menu > pos.chip[4]);
  const codaVerb = Q.verbiOrdinati()[7].inf;
  Q.scegliVerbo(codaVerb);
  const nachWahl = amb.documento.getElementById("app").innerHTML;
  prova("a verb chosen from the dropdown stays shown in it, still with five chips",
    contaChip() === 5 &&
    nachWahl.indexOf('<option value="' + codaVerb + '" selected>') !== -1 &&
    nachWahl.indexOf(Q.T("Verbo: ")) !== -1);
  Q.scegliVerbo(Q.VERBI[0].inf);
}

module.exports = { avviaQuaderno, proveComuni, onclickRotti, decodifica };
