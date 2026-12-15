/* ============================================================
   Quaderno harness: the archive.
   State and migration, the IndexedDB mirror, capsule adoption,
   strict backup import (whitelist, reject, never repair) and the
   permanent deletions that keep a shutter behind them.
   ============================================================ */
"use strict";

const fs = require("fs");
const path = require("path");
const { creaAmbiente, sezione, prova, riepilogo } = require("./harness/ambiente");

(async function () {
  let risposta = true;
  const amb = creaAmbiente({
    oggi: "2026-01-15",
    indexedDB: true,
    conferma: function () { return risposta; }
  });
  amb.apriQuaderno("it");
  await amb.attendiBoot();
  const Q = amb.Q;
  const capsula = fs.readFileSync(path.join(amb.dir, "esempi", "esempio-01.js"), "utf8");

  sezione("state and migration");
  Q.stato = Q.statoFresco();
  amb.localStorage.clear();
  prova("the storage key is the language's", Q.STORE_KEY === "quaderno-v2", Q.STORE_KEY);
  prova("an empty archive gives a fresh state",
    JSON.stringify(Q.caricaStato()) === JSON.stringify(Q.statoFresco()));
  const migrato = Q.migra({ carte: {} });
  prova("migration fills every missing field",
    ["lezioniViste", "esercizi", "tentativi", "serie", "nascosti", "notifiche", "lezioniDaBackup"]
      .every(function (k) { return migrato[k] !== undefined; }));
  prova("migration turns old true flags into dates",
    typeof Q.migra({ lezioniViste: { vecchia: true } }).lezioniViste.vecchia === "number");
  prova("migration keeps real dates",
    Q.migra({ lezioniViste: { nuova: 123 } }).lezioniViste.nuova === 123);
  amb.localStorage.setItem(Q.STORE_KEY, "{ non json");
  const dopoRotto = Q.caricaStato();
  prova("corrupt storage falls back to a fresh state", !!dopoRotto && !!dopoRotto.carte && !!dopoRotto.serie);

  sezione("the IndexedDB mirror");
  Q.stato = Q.statoFresco();
  Q.stato.lezioniViste.specchio = 123;
  Q.salvaStato();
  await amb.gira(12);
  amb.localStorage.removeItem(Q.STORE_KEY);
  Q.stato = Q.statoFresco();
  await new Promise(function (r) { Q.ripristinaSpecchio(r); });
  prova("an empty state is restored from the mirror", Q.stato.lezioniViste.specchio === 123,
    JSON.stringify(Q.stato.lezioniViste));
  Q.stato.lezioniViste.vivo = 1;
  await new Promise(function (r) { Q.ripristinaSpecchio(r); });
  prova("a full state is never overwritten by the mirror", Q.stato.lezioniViste.vivo === 1);

  sezione("adopting capsules");
  Q.stato = Q.statoFresco();
  amb.finestra.LEZIONI = [];
  Q.assorbiLezioni();
  const esito = Q.adottaTesto(capsula);
  const id = Object.keys(Q.stato.lezioniAdottate)[0];
  prova("a capsule is adopted and saved", esito.aggiunte === 1 && !!id && Q.LEZIONI.some(function (l) { return l.id === id; }));
  const diNuovo = Q.adottaTesto(capsula);
  prova("the same capsule updates", diNuovo.aggiornate === 1 && diNuovo.aggiunte === 0);
  const prima = JSON.stringify(Q.stato.lezioniAdottate);
  const sconosciuto = Q.adottaTesto("alert(1)");
  prova("an unknown file is rejected", !!sconosciuto.errore && JSON.stringify(Q.stato.lezioniAdottate) === prima);
  prova("an invalid lesson is not a lesson",
    !Q.lezioneValida({ titolo: "Vuota", vocabolario: [], grammatica: [], esercizi: [] }));

  sezione("backup export");
  Q.stato.lezioniDaBackup = 5;
  Q.esportaBackup();
  prova("export resets the backup counter", Q.stato.lezioniDaBackup === 0);
  prova("export writes the state to storage",
    JSON.parse(amb.localStorage.getItem(Q.STORE_KEY)).lezioniDaBackup === 0);

  sezione("backup import: strict");
  const buono = JSON.stringify(Q.stato);
  prova("a real backup round-trips", Q.importaBackup(buono) === true);
  /* Restoring through the restore path reloads everything at
     once: the backup's lessons are back in the list and any open
     session is gone, with no manual page reload. (The sandbox
     has no location.reload, so Q.dopoRiserva takes its fallback.) */
  const area = amb.documento.createElement("textarea");
  area.id = "import-area";
  area.value = buono;
  Q.LEZIONI = [];
  Q._sess = { tipo: "ex", coda: [], idx: 0 };
  Q.importa();
  prova("restoring reabsorbs the backup's lessons and clears the session",
    Q.LEZIONI.some(function (l) { return l.id === id; }) && Q._sess === null,
    Q.LEZIONI.map(function (l) { return l.titolo; }).join(", "));
  const primaStato = JSON.stringify(Q.stato);
  const rifiuta = function (nome, testo) {
    let chiamato = false;
    const esito2 = Q.importaBackup(testo, function () { chiamato = true; });
    prova(nome + " is rejected", esito2 === false && chiamato && JSON.stringify(Q.stato) === primaStato);
  };
  rifiuta("non-JSON", "non json");
  rifiuta("an array", "[]");
  rifiuta("null", "null");
  rifiuta("an object without carte", JSON.stringify({ lezioniAdottate: {} }));
  rifiuta("carte as a string", JSON.stringify({ carte: "string" }));
  rifiuta("nascosti without its lists", JSON.stringify({ carte: {}, nascosti: { lezioni: {} } }));
  rifiuta("tentativi as an object", JSON.stringify({ carte: {}, tentativi: {} }));
  rifiuta("a malformed serie", JSON.stringify({ carte: {}, serie: { conteggio: "x" } }));
  rifiuta("an unknown top-level field", JSON.stringify({ carte: {}, malizioso: { a: 1 } }));
  rifiuta("a lesson with an unknown field",
    JSON.stringify({ carte: {}, lezioniAdottate: { x: { titolo: "X", vocabolario: [], grammatica: [], esercizi: [], html: "<b>" } } }));
  rifiuta("a word with an unknown field",
    JSON.stringify({ carte: {}, lezioniAdottate: { x: { titolo: "X", vocabolario: [{ it: "a", def: "b", html: "<b>" }], grammatica: [], esercizi: [] } } }));
  rifiuta("a choice exercise without options",
    JSON.stringify({ carte: {}, lezioniAdottate: { x: { titolo: "X", vocabolario: [], grammatica: [], esercizi: [{ tipo: "scelta", domanda: "d", risposta: "a" }] } } }));

  sezione("removing an adopted lesson");
  const adottata = Q.stato.lezioniAdottate[id];
  Q.stato.carte["k-rim"] = { it: adottata.vocabolario[0].it, def: adottata.vocabolario[0].def, lezione: adottata.titolo, giuste: 0, errori: 0, scadenza: "2026-01-15" };
  Q.stato.esercizi[adottata.esercizi[0].domanda] = { scadenza: "2026-01-15", giuste: 1 };
  prova("the remove confirmation promises cards and exercises go too",
    /con le sue carte e i suoi esercizi/.test(fs.readFileSync(path.join(__dirname, "..", "core/js/app.js"), "utf8")));
  Q.rimuoviAdottata(id);
  prova("it leaves the archive and the list",
    !Q.stato.lezioniAdottate[id] && !Q.LEZIONI.some(function (l) { return l.titolo === adottata.titolo; }));
  prova("its cards and exercise progress leave with it",
    !Q.stato.carte["k-rim"] && !Q.stato.esercizi[adottata.esercizi[0].domanda]);
  prova("a shutter keeps the title out", Q.stato.nascosti.lezioni[adottata.titolo] === true);

  sezione("permanent deletion: a card");
  Q.stato = Q.statoFresco();
  Q.adottaTesto(capsula);
  const id2 = Object.keys(Q.stato.lezioniAdottate)[0];
  const lezione2 = Q.stato.lezioniAdottate[id2];
  const parola = lezione2.vocabolario[0];
  const chiaveCarta = Q.normalizza(parola.it) + "||" + Q.normalizza(parola.def || parola.en);
  Q.stato.carte[chiaveCarta] = { it: parola.it, def: parola.def, lezione: lezione2.titolo, giuste: 0, errori: 0, scadenza: "2026-01-15" };
  Q._sess = { coda: [{ tipo: "carta", c: { it: parola.it, def: parola.def, lezione: lezione2.titolo } }], idx: 0, fatto: true, scelta: 0 };
  risposta = false;
  Q.eliminaCartaCorrente();
  prova("cancelling keeps everything", !!Q.stato.carte[chiaveCarta] && Q._sess.coda.length === 1);
  risposta = true;
  Q.eliminaCartaCorrente();
  prova("confirming deletes the card",
    !Q.stato.carte[chiaveCarta] && Q.stato.nascosti.carte[parola.it + "|" + lezione2.titolo] === true);
  prova("it also leaves the adopted lesson's body",
    !Q.stato.lezioniAdottate[id2].vocabolario.some(function (v) { return v && v.it === parola.it; }));
  prova("the session moves on", Q._sess.coda.length === 0);

  sezione("permanent deletion: an exercise");
  Q.stato = Q.statoFresco();
  Q.adottaTesto(capsula);
  const id3 = Object.keys(Q.stato.lezioniAdottate)[0];
  const lezione3 = Q.stato.lezioniAdottate[id3];
  const esercizio = lezione3.esercizi[0];
  Q.stato.esercizi[esercizio.domanda] = { scadenza: "2026-01-15", giuste: 1 };
  Q._sess = { coda: [{ tipo: "ex", ex: esercizio }], idx: 0, fatto: true, scelta: 0 };
  risposta = false;
  Q.eliminaEsercizioCorrente();
  prova("cancelling keeps everything", !!Q.stato.esercizi[esercizio.domanda]);
  risposta = true;
  Q.eliminaEsercizioCorrente();
  prova("confirming deletes the exercise",
    !Q.stato.esercizi[esercizio.domanda] && Q.stato.nascosti.esercizi[esercizio.domanda] === true);
  prova("it also leaves the adopted lesson's body",
    !Q.stato.lezioniAdottate[id3].esercizi.some(function (e) { return e && e.domanda === esercizio.domanda; }));

  sezione("permanent deletion: a lesson");
  Q.stato = Q.statoFresco();
  Q.adottaTesto(capsula);
  const id4 = Object.keys(Q.stato.lezioniAdottate)[0];
  const lezione4 = Q.stato.lezioniAdottate[id4];
  const suaParola = lezione4.vocabolario[0];
  const suoEsercizio = lezione4.esercizi[0];
  Q.stato.carte["k"] = { it: suaParola.it, def: suaParola.def, lezione: lezione4.titolo, giuste: 0, errori: 0, scadenza: "2026-01-15" };
  Q.stato.esercizi[suoEsercizio.domanda] = { scadenza: "2026-01-15", giuste: 1 };
  risposta = false;
  Q.eliminaLezioneCorrente(encodeURIComponent(lezione4.titolo));
  prova("cancelling keeps the lesson", !!Q.stato.lezioniAdottate[id4]);
  risposta = true;
  Q.eliminaLezioneCorrente(encodeURIComponent(lezione4.titolo));
  prova("confirming removes the lesson and its cards",
    !Q.stato.lezioniAdottate[id4] && !Q.stato.carte.k && !Q.stato.esercizi[suoEsercizio.domanda]);
  prova("a shutter keeps it out for good", Q.stato.nascosti.lezioni[lezione4.titolo] === true && Q.lezioneNascosta(lezione4.titolo));

  sezione("legacy lesson level");
  const legacy = JSON.parse(JSON.stringify(Q.stato));
  legacy.lezioniAdottate = {
    vecchia: { titolo: "Vecchia", livello: "B1", vocabolario: [{ it: "a", def: "b" }], grammatica: [], esercizi: [] }
  };
  prova("a legacy backup with a lesson level still imports", Q.importaBackup(JSON.stringify(legacy)) === true);
  prova("and the level is dropped on the way in", !("livello" in Q.stato.lezioniAdottate.vecchia));

  riepilogo("test-elimina");
})();
