/* ============================================================
   Notizbuch — ponte dei nomi. Il motore condiviso in core/js
   parla italiano (valutaCarta, salvaStato, …); l'app tedesca
   chiama ancora i nomi storici. Finché l'app non cambia i nomi
   (o il motore non cresce da solo), questo ponte tiene unite
   le due sponde: si smonta pezzo per pezzo.
   ============================================================ */
window.Q = window.Q || {};

/* ---- parser ---- */
Q.lektionZuJS = Q.lezioneToJS;

/* ---- srs ---- */
Q.valutaKarte = Q.valutaCarta;
Q.valutaUebung = Q.valutaEsercizio;
Q.esercizioFaellig = Q.esercizioScaduto;

/* ---- archivio ---- */
Q.frischerZustand = Q.statoFresco;
Q.speichereZustand = Q.salvaStato;
Q.assorbiLektionen = Q.assorbiLezioni;
Q.caricaLektionen = Q.caricaLezioni;
Q.caricaBeispiele = Q.caricaEsempi;
Q.leggiLektion = Q.leggiLezione;
Q.importiereBackup = Q.importaBackup;
Q.exportiereBackup = Q.esportaBackup;
Q.rimuoviAdoptierte = Q.rimuoviAdottata;
Q.fuegeKartenHinzu = Q.aggiungiCarte;

/* Il contatore delle lezioni ha un nome per lingua: il ponte lo
   tiene doppio senza che i due si perdano di vista. */
Object.defineProperty(Q, "maxLektionNum", {
  get: function () { return Q.maxLezioneNum; },
  set: function (v) { Q.maxLezioneNum = v; },
  configurable: true
});
