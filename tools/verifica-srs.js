/* ============================================================
   Quaderno harness: dates, answers and spaced repetition.
   A fixed clock keeps the ladder checks exact (no midnight or
   DST flakiness); the German notebook adds its own folding.
   ============================================================ */
"use strict";

const { creaAmbiente, sezione, prova, riepilogo } = require("./harness/ambiente");

(async function () {
  sezione("dates and answers (it)");
  const amb = creaAmbiente({ oggi: "2026-01-15" });
  amb.apriQuaderno("it");
  await amb.attendiBoot();
  const Q = amb.Q;
  Q.stato = Q.statoFresco();

  prova("today is the fixed day", Q.oggi() === "2026-01-15", Q.oggi());
  prova("today pads month and day", Q.oggi(new Date(2026, 0, 5)) === "2026-01-05");
  prova("add one day", Q.aggiungiGiorni(1) === "2026-01-16", Q.aggiungiGiorni(1));
  prova("add across the month end", Q.aggiungiGiorni(20) === "2026-02-04", Q.aggiungiGiorni(20));
  prova("days between", Q.giorniTra("2026-01-15", "2026-02-14") === 30, String(Q.giorniTra("2026-01-15", "2026-02-14")));
  prova("days between, backwards", Q.giorniTra("2026-02-14", "2026-01-15") === -30);

  prova("answer folding drops case, punctuation and accents",
    Q.normalizza("  Perché, Ciao! ") === "perche ciao", Q.normalizza("  Perché, Ciao! "));
  prova("exact answer", Q.rispostaCorretta("ho mangiato", "ho mangiato"));
  prova("tolerant answer", Q.rispostaCorretta(" Ho mangiato! ", "ho mangiato"));
  prova("parenthesised alternative is optional",
    Q.rispostaCorretta("sono andato", "sono andato (sono partito)"));
  prova("wrong answer stays wrong", !Q.rispostaCorretta("sono partito", "sono andato (sono partito)"));
  prova("empty answer does not match a real one", !Q.rispostaCorretta("", "ciao"));

  sezione("exercise ladder (it)");
  prova("the ladder is [1, 1, 7, 30, 180]", JSON.stringify(Q.PASSI_ESERCIZI) === JSON.stringify([1, 1, 7, 30, 180]));

  Q.stato = Q.statoFresco();
  prova("unknown exercise is due", Q.esercizioScaduto("mai vista"));
  Q.valutaEsercizio("d1", true);
  prova("first hit: one step, due tomorrow",
    Q.stato.esercizi.d1.giuste === 1 && Q.stato.esercizi.d1.scadenza === "2026-01-16",
    JSON.stringify(Q.stato.esercizi.d1));
  prova("it is no longer due", !Q.esercizioScaduto("d1"));
  Q.valutaEsercizio("d1", true);
  prova("second hit: still one day", Q.stato.esercizi.d1.scadenza === "2026-01-16");
  Q.valutaEsercizio("d1", true);
  prova("third hit: one week", Q.stato.esercizi.d1.scadenza === "2026-01-22", Q.stato.esercizi.d1.scadenza);
  Q.valutaEsercizio("d1", true);
  prova("fourth hit: one month", Q.stato.esercizi.d1.scadenza === "2026-02-14", Q.stato.esercizi.d1.scadenza);
  Q.valutaEsercizio("d1", true);
  prova("fifth hit: six months", Q.stato.esercizi.d1.scadenza === "2026-07-14", Q.stato.esercizi.d1.scadenza);
  Q.valutaEsercizio("d1", true);
  prova("the ladder caps at six months", Q.stato.esercizi.d1.scadenza === "2026-07-14");
  Q.valutaEsercizio("d1", false);
  prova("a miss resets and returns today",
    Q.stato.esercizi.d1.giuste === 0 && Q.stato.esercizi.d1.scadenza === "2026-01-15");

  sezione("card ladder (it)");
  Q.stato = Q.statoFresco();
  const carta = { it: "ciao", def: "hello", lezione: "L1", giuste: 0, errori: 0, scadenza: "2026-01-15" };
  Q.stato.carte["ciao||hello"] = carta;
  Q.valutaCarta(carta, true);
  prova("first hit: due tomorrow", carta.giuste === 1 && carta.scadenza === "2026-01-16", JSON.stringify(carta));
  for (let i = 0; i < 4; i++) Q.valutaCarta(carta, true);
  prova("fifth hit: six months", carta.scadenza === "2026-07-14", carta.scadenza);
  Q.valutaCarta(carta, false);
  prova("a miss resets, counts the error, returns today",
    carta.giuste === 0 && carta.errori === 1 && carta.scadenza === "2026-01-15");

  const vecchia = { it: "vecchia", lezione: "L1", ripetizioni: 3, errori: 0, scadenza: "2026-01-15" };
  Q.valutaCarta(vecchia, true);
  prova("legacy card migrates its repetitions, then climbs",
    vecchia.giuste === 4 && vecchia.scadenza === "2026-02-14", JSON.stringify(vecchia));

  sezione("due, hidden and weak cards (it)");
  Q.stato = Q.statoFresco();
  Q.stato.carte = {
    ieri: { it: "ieri", lezione: "L1", scadenza: "2026-01-14", errori: 0, giuste: 3 },
    oggi: { it: "oggi", lezione: "L1", scadenza: "2026-01-15", errori: 0, giuste: 3 },
    domani: { it: "domani", lezione: "L1", scadenza: "2026-01-16", errori: 0, giuste: 3 },
    nascosta: { it: "nascosta", lezione: "L1", scadenza: "2026-01-14", errori: 0, giuste: 3 }
  };
  Q.stato.nascosti.carte["nascosta|L1"] = true;
  const scad = Q.carteScadenza().map(function (c) { return c.it; });
  prova("due cards only, oldest first, hidden excluded",
    JSON.stringify(scad) === JSON.stringify(["ieri", "oggi"]), scad.join(", "));

  Q.stato = Q.statoFresco();
  Q.stato.carte = {};
  for (let i = 0; i < 10; i++) {
    Q.stato.carte["w" + i] = { it: "w" + i, lezione: "L1", errori: i === 9 ? 5 : 0,
      giuste: i < 8 ? 0 : 5, scadenza: "2026-01-15" };
  }
  const deboli = Q.carteDeboli();
  prova("weak cards: errors and new cards, capped at eight",
    deboli.length === 8 && deboli[0].it === "w9", deboli.map(function (c) { return c.it; }).join(", "));

  sezione("streak (it)");
  Q.stato = Q.statoFresco();
  Q.toccaSerie();
  prova("first day: streak one", Q.stato.serie.conteggio === 1 && Q.stato.serie.ultimo === "2026-01-15");
  Q.toccaSerie();
  prova("same day does not grow it", Q.stato.serie.conteggio === 1);
  amb.data("2026-01-16");
  Q.toccaSerie();
  prova("next day: streak two", Q.stato.serie.conteggio === 2);
  amb.data("2026-01-18");
  Q.toccaSerie();
  prova("a skipped day starts over", Q.stato.serie.conteggio === 1);

  sezione("Carnevale season");
  amb.data("2026-01-31");
  prova("January is out of season", Q.carnevaleZeit() === false);
  amb.data("2026-02-01");
  prova("February opens it", Q.carnevaleZeit() === true);
  amb.data("2026-03-15");
  prova("mid-March is the last day", Q.carnevaleZeit() === true);
  amb.data("2026-03-16");
  prova("after mid-March it closes", Q.carnevaleZeit() === false);
  prova("the season is the year", Q.carnevaleSaison() === 2026);

  sezione("German answer folding");
  const ambDe = creaAmbiente({});
  ambDe.eseguiRel("notebooks/de/app/js/lingua.js");
  ambDe.eseguiRel("core/js/srs.js");
  const QD = ambDe.Q;
  prova("umlauts fold", QD.normalizza("Mädchen") === "madchen", QD.normalizza("Mädchen"));
  prova("eszett folds", QD.normalizza("Straße") === "strasse", QD.normalizza("Straße"));
  prova("German quotes are ignored", QD.normalizza("„Guten Tag“") === "guten tag", QD.normalizza("„Guten Tag“"));
  prova("German answer check is tolerant", QD.rispostaCorretta("Ich habe das Buch gelesen!", "ich habe das Buch gelesen"));
  prova("German written answers keep umlaut distinctions",
    QD.rispostaCorretta("haette", "hätte") && QD.rispostaCorretta("HÄTTE", "hätte") && !QD.rispostaCorretta("hatte", "hätte"));

  riepilogo("verifica-srs");
})();
