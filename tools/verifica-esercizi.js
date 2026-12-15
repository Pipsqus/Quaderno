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
