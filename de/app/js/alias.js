/* ============================================================
   Notizbuch — ponte dei nomi. Il motore condiviso in core/js
   parla italiano (valutaCarta, salvaStato, …); l'app tedesca
   chiama ancora i nomi storici. Finché ogni pezzo dell'engine
   non migra in core, questo ponte tiene unite le due sponde.
   Quando l'app porterà i nomi italiani (o il motore crescerà
   da solo), il ponte si smontà pezzo per pezzo.
   ============================================================ */
window.Q = window.Q || {};

/* ---- parser ---- */
Q.lektionZuJS = Q.lezioneToJS;

/* ---- srs ---- */
Q.valutaKarte = Q.valutaCarta;
Q.valutaUebung = Q.valutaEsercizio;
Q.esercizioFaellig = Q.esercizioScaduto;

/* ---- transitorio: l'archivio tedesco parla ancora tedesco,
   ma il motore chiama Q.salvaStato ---- */
Q.salvaStato = Q.speichereZustand;
