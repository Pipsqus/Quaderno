/* ============================================================
   Quaderno harness: written exercises.
   A fill-blank block must survive the parser, the capsule, the
   lesson page, the review session and the printable page — and its
   answer must be checked with the language's own folding.
   ============================================================ */
"use strict";

const { sezione, prova, riepilogo } = require("./harness/ambiente");
const { avviaQuaderno } = require("./harness/avvio");

const CASI = {
  it: {
    topic: "cong-imp",
    q: "Sebbene ___ tardi, ho chiamato.",
    a: "fosse",
    sbagliata: "fossi"
  },
  de: {
    topic: "konjunktiv2",
    q: "Wenn ich mehr Zeit ___, würde ich mehr lesen.",
    a: "hätte",
    sbagliata: "hatte"
  }
};

(async function () {
  for (const id of ["it", "de"]) {
    const caso = CASI[id];
    sezione("written exercises: " + id);
    const { amb, Q, pronto } = await avviaQuaderno(id);
    prova("the asynchronous boot finished", pronto === true);

    const testo = [
      "[LESSON]",
      "title: Übung scritta " + id,
      "topic: " + caso.topic,
      "[/LESSON]",
      "[EXERCISE]",
      "type: fill-blank",
      "q: " + caso.q,
      "a: " + caso.a,
      "[/EXERCISE]"
    ].join("\n");

    const l = Q.parseBlocco(testo);
    const ex = l.esercizi[0];
    prova("fill-blank becomes a written exercise",
      !!ex && ex.tipo === "completamento" && ex.risposta === caso.a,
      JSON.stringify(ex));
    prova("a written exercise carries no pool and no options",
      !!ex && !ex.pool && !ex.opzioni);
    prova("the written exercise is renderable", Q.esercizioMostrabile(ex));
    prova("a choice exercise without options is not renderable",
      !Q.esercizioMostrabile({ tipo: "scelta", domanda: "x", risposta: "a" }));
    prova("a written exercise without an answer is not renderable",
      !Q.esercizioMostrabile({ tipo: "completamento", domanda: "x", risposta: " " }));

    const giro = Q.estraiLezioni(Q.lezioneToJS(l));
    prova("the capsule round-trip keeps the written type",
      giro.length === 1 && giro[0].esercizi[0].tipo === "completamento",
      giro.length + " lesson(s)");

    /* The review pool: a written exercise belongs there, and the
       session must draw the input, not the choice buttons. */
    Q.stato = Q.statoFresco();
    Q.LEZIONI = [l];
    Q._lezEx = null;
    const tutti = Q.eserciziTutti();
    prova("the review pool includes the written exercise",
      tutti.length === 1 && tutti[0].ex.tipo === "completamento",
      tutti.length + " exercise(s)");

    Q._sess = { coda: [{ tipo: "ex", ex: ex, lezione: l.titolo }], idx: 0,
      giuste: 0, fatto: false, scelta: -1, opz: [null] };
    const html = Q.viewEsercizi();
    prova("the review session draws a text input", /id="ex-scritto"/.test(html));
    prova("the review session hides the choice buttons", !/class="choices/.test(html));
    prova("a born written exercise is not framed as an options follow-up",
      (id === "de"
        ? /<p class="hint">Schreib die Antwort\.<\/p>/.test(html)
        : /<p class="hint">Scrivi la risposta\.<\/p>/.test(html)) &&
      !/senza opzioni|ohne Optionen/.test(html),
      html.slice(Math.max(0, html.indexOf("hint") - 20), html.indexOf("hint") + 120));

    /* A correct answer, written with the wrong case and accents,
       must still be accepted — through the language's own folding. */
    const giusta = amb.documento.createElement("input");
    giusta.id = "ex-scritto";
    giusta.value = caso.a.toUpperCase();
    Q.rispondiScritto();
    prova("a typed answer is accepted after language folding",
      Q._sess.fatto === true && Q._sess.scrittoGiusto === true,
      JSON.stringify({ fatto: Q._sess.fatto, giusto: Q._sess.scrittoGiusto }));
    prova("the accepted answer climbs the ladder",
      Q.stato.esercizi[ex.domanda] && Q.stato.esercizi[ex.domanda].giuste === 1,
      JSON.stringify(Q.stato.esercizi[ex.domanda]));
    amb.finestra.clearTimeout(Q._timerRisposta);
    Q._timerRisposta = null;

    /* A wrong written answer returns the exercise to the pool. */
    Q.stato = Q.statoFresco();
    Q._sess = { coda: [{ tipo: "ex", ex: ex, lezione: l.titolo }], idx: 0,
      giuste: 0, fatto: false, scelta: -1, opz: [null] };
    const sbagliata = amb.documento.createElement("input");
    sbagliata.id = "ex-scritto";
    sbagliata.value = caso.sbagliata;
    Q.rispondiScritto();
    prova("a wrong typed answer is rejected",
      Q._sess.fatto === true && Q._sess.scrittoGiusto === false);
    prova("a wrong written exercise returns to the pool",
      Q.stato.esercizi[ex.domanda] && Q.stato.esercizi[ex.domanda].giuste === 0,
      JSON.stringify(Q.stato.esercizi[ex.domanda]));
    amb.finestra.clearTimeout(Q._timerRisposta);
    Q._timerRisposta = null;

    /* Recovery: a choice exercise answered wrong in writing, then
       right among the options, has only proved recognition — it
       is due tomorrow, never in six months. */
    const exScelta = { tipo: "scelta", domanda: "Der ___ Hund läuft.", risposta: "alte",
      opzioni: ["alte", "alten", "alter", "altem"], pool: ["alten", "alter", "altem"] };
    const opzScelta = ["alten", "alte", "alter"];
    const avviaRecupero = function (prima) {
      Q.stato = Q.statoFresco();
      if (prima) Q.stato.esercizi[exScelta.domanda] = prima;
      Q._sess = { coda: [{ tipo: "ex", ex: exScelta, lezione: l.titolo }], idx: 0,
        giuste: 0, fatto: false, scelta: -1, opz: [opzScelta] };
      const inp = amb.documento.createElement("input");
      inp.id = "ex-scritto";
      inp.value = "alter";
      Q.rispondiScritto();
      const offerto = Q._sess.scrittoGiusto === false && !Q._sess.ripreso;
      amb.finestra.clearTimeout(Q._timerRisposta);
      Q.rispondiRipesco(opzScelta.indexOf("alte"));
      amb.finestra.clearTimeout(Q._timerRisposta);
      Q._timerRisposta = null;
      return offerto;
    };
    const domani = Q.aggiungiGiorni(1);
    prova("recovery is offered after a wrong written answer", avviaRecupero(null) === true);
    prova("a recovered first attempt climbs one step only",
      Q.stato.esercizi[exScelta.domanda] && Q.stato.esercizi[exScelta.domanda].giuste === 1,
      JSON.stringify(Q.stato.esercizi[exScelta.domanda]));
    prova("a recovered first attempt is due tomorrow, not in six months",
      Q.stato.esercizi[exScelta.domanda] && Q.stato.esercizi[exScelta.domanda].scadenza === domani,
      JSON.stringify(Q.stato.esercizi[exScelta.domanda]));
    const htmlRecupero = Q.viewEsercizi();
    prova("recovery success says tomorrow, not six months",
      (id === "de"
        ? /morgen wieder/.test(htmlRecupero) && !/domani|sechs Monaten/.test(htmlRecupero)
        : /si rivede domani/.test(htmlRecupero) && !/sei mesi/.test(htmlRecupero)),
      htmlRecupero.slice(htmlRecupero.indexOf("esito"), htmlRecupero.indexOf("esito") + 160));
    avviaRecupero({ giuste: 2, scadenza: Q.oggi() });
    prova("a recovered written exercise stays at the recognition step, due tomorrow",
      Q.stato.esercizi[exScelta.domanda] && Q.stato.esercizi[exScelta.domanda].giuste === 2 &&
      Q.stato.esercizi[exScelta.domanda].scadenza === domani,
      JSON.stringify(Q.stato.esercizi[exScelta.domanda]));
    avviaRecupero({ giuste: 4, scadenza: Q.oggi() });
    prova("recovery never graduates an established exercise to the top step",
      Q.stato.esercizi[exScelta.domanda] && Q.stato.esercizi[exScelta.domanda].giuste <= 2 &&
      Q.stato.esercizi[exScelta.domanda].scadenza === domani,
      JSON.stringify(Q.stato.esercizi[exScelta.domanda]));

    /* No session cap: every due exercise is in the queue. */
    const molti = [];
    for (let i = 0; i < 15; i++) molti.push({ tipo: "completamento", domanda: "Frage " + i + " ___ ?", risposta: "x" });
    const lMolt = { titolo: "Viele Übungen", argomento: caso.topic, grammatica: [], vocabolario: [], esercizi: molti };
    Q.stato = Q.statoFresco();
    Q.LEZIONI = [lMolt];
    Q._lezEx = null;
    prova("the ready-exercise count is not capped",
      Q.eserciziPronti() === 15, String(Q.eserciziPronti()));
    prova("the session queue holds every due exercise",
      Q.costruisciCoda("ex").length === 15, String(Q.costruisciCoda("ex").length));
    Q.iniziaTopic(caso.topic);
    prova("a topic session holds every due exercise of the topic",
      !!Q._sess && Q._sess.coda.length === 15, Q._sess ? String(Q._sess.coda.length) : "no session");
    Q._sess = null;

    /* In the book: an open topic shows its exercises, a completed
       topic does not show them under its lessons anymore. */
    Q.stato = Q.statoFresco();
    Q.LEZIONI = [l];
    Q._lezEx = null;
    const corpoAperto = Q.corpoLezione(l, caso.topic, false, 0);
    prova("an open topic still shows its exercises in the book",
      /lp-u-|lez-ex-/.test(corpoAperto));
    Q.stato.lezioniViste[caso.topic] = Date.now();
    const corpoFatto = Q.corpoLezione(l, caso.topic, false, 0);
    prova("a completed topic shows no exercises in the book",
      !/lp-u-|lez-ex-/.test(corpoFatto) && /Argomento fatto|Thema fertig/.test(corpoFatto),
      corpoFatto.slice(0, 200));
    Q.stato = Q.statoFresco();

    /* Inside the lesson: the same exercise is a row with an input. */
    Q._sess = null;
    Q._lezEx = null;
    const pagina = Q.eserciziLezione(l, "test");
    prova("the lesson page draws the written exercise",
      /id="lez-ex-0"/.test(pagina), pagina.slice(0, 120));

    const dentro = amb.documento.createElement("input");
    dentro.id = "lez-ex-0";
    dentro.value = caso.a;
    Q.rispondiLezScritto(0);
    prova("the written exercise can be solved inside the lesson",
      !!Q._lezEx && Q._lezEx.risolte[0] === true,
      JSON.stringify(Q._lezEx && Q._lezEx.risolte));

    /* The printable page: the written exercise keeps its input and
       a JS answer check. */
    let stampa = "";
    amb.finestra.open = function () {
      return { document: { write: function (h) { stampa += h; }, close: function () {} } };
    };
    Q.LEZIONI = [l];
    Q.apriLezioneNuovaPagina(caso.topic, 0);
    prova("the printable page draws the written exercise",
      /id="ez-0"/.test(stampa) && /function qs\(/.test(stampa),
      stampa.slice(0, 120));
    const jsStampa = (stampa.match(/<script>([\s\S]*?)<\/script>/) || [])[1] || "";
    let compila = false;
    try { new Function(jsStampa); compila = true; } catch (e) { compila = false; }
    prova("the printable page script compiles", compila, jsStampa.slice(0, 120));
  }

  riepilogo("verifica-esercizi");
})();
