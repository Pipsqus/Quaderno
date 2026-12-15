/* ============================================================
   Quaderno — srs: dates, answer checking, spaced repetition.
   The schedule follows the SM-2 family: again = relearn today,
   intervals multiply on good/easy and reset on lapses.
   ============================================================ */
window.Q = window.Q || {};

Q.oggi = function (d) {
  d = d || new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};
Q.aggiungiGiorni = function (n) {
  var d = new Date(); d.setDate(d.getDate() + n); return Q.oggi(d);
};
Q.giorniTra = function (a, b) {
  return Math.round((new Date(b) - new Date(a)) / 86400000);
};

Q.normalizza = function (s) {
  var t = String(s).toLowerCase().trim();
  /* Ogni lingua decide cosa non conta in una risposta: la sua
     punteggiatura e le sue lettere piegate (accenti, umlauti). */
  if (Q.LINGUA && Q.LINGUA.piegaRisposta) return Q.LINGUA.piegaRisposta(t);
  return t
    .replace(/[.,!?;:¡¿]/g, "").replace(/\s+/g, " ")
    .replace(/[èé]/g, "e").replace(/[àá]/g, "a").replace(/[ìí]/g, "i")
    .replace(/[òó]/g, "o").replace(/[ùú]/g, "u");
};

/* Tolerant answer check: ignores accents, punctuation, casing,
   and parentheses like "(ho mangiato)" alternatives. A language may
   add piegaConfronto when the ordinary fold would erase a real
   distinction (German ä/ö/ü against a/o/u). */
Q.rispostaCorretta = function (given, expected) {
  var piega = (Q.LINGUA && Q.LINGUA.piegaConfronto) || Q.normalizza;
  var g = piega(given), e = piega(expected);
  if (g === e) return true;
  var e2 = piega(String(expected).replace(/\(.*?\)/g, ""));
  return g === e2;
};

Q.carteScadenza = function () {
  var t = Q.oggi(), out = [], carte = Q.stato.carte;
  for (var k in carte) if (carte[k].scadenza <= t && !Q.cartaNascosta(carte[k])) out.push(carte[k]);
  out.sort(function (a, b) { return a.scadenza < b.scadenza ? -1 : 1; });
  return out;
};

Q.carteDeboli = function () {
  var out = [], carte = Q.stato.carte;
  for (var k in carte) {
    var c = carte[k];
    if (c.errori > 0 || (c.giuste != null ? c.giuste : (c.ripetizioni || 0)) <= 1) out.push(c);
  }
  out.sort(function (a, b) { return b.errori - a.errori || (a.scadenza < b.scadenza ? -1 : 1); });
  return out.slice(0, 8);
};

/* Anche le carte seguono la scala degli esercizi: indovinata, si
   rivede il giorno dopo; di nuovo indovinata, dopo una settimana;
   poi un mese, e imparata fra sei mesi. Sbagliata, torna in piscina
   subito e la scala riparte da zero. */
Q.valutaCarta = function (carta, g) {
  if (carta.giuste == null) {
    /* Le carte del vecchio algoritmo portano i loro giri fatti. */
    carta.giuste = Math.min(carta.ripetizioni || 0, Q.PASSI_ESERCIZI.length - 1);
  }
  if (g) {
    carta.giuste++;
    carta.scadenza = Q.aggiungiGiorni(Q.PASSI_ESERCIZI[Math.min(carta.giuste - 1, Q.PASSI_ESERCIZI.length - 1)]);
  } else {
    carta.giuste = 0;
    carta.errori = (carta.errori || 0) + 1;
    carta.scadenza = Q.oggi();
  }
  Q.salvaStato();
};

/* Gli esercizi seguono la scala chiesta: indovinato, si rivede
   il giorno dopo; di nuovo indovinato, dopo una settimana; di
   nuovo, dopo due mesi (e lì resta). Sbagliato, torna in piscina
   subito e la scala riparte da zero. */
/* La scala degli esercizi: due giri con le opzioni a un giorno di
   distanza, poi la risposta si scrive — una settimana, un mese —
   e imparato si rivede fra sei mesi. Il recupero riuscito (la
   risposta scritta sbagliata, poi indovinata fra le opzioni)
   prova solo il riconoscimento: niente salto in cima, si torna
   domani al gradino del riconoscimento e lo scritto si rifà. */
Q.PASSI_ESERCIZI = [1, 1, 7, 30, 180];

Q.esercizioScaduto = function (domanda) {
  var e = Q.stato.esercizi[domanda];
  return !e || e.scadenza <= Q.oggi();
};

Q.valutaEsercizio = function (domanda, corretto) {
  var e = Q.stato.esercizi[domanda] || { scadenza: Q.oggi(), giuste: 0 };
  if (corretto) {
    e.giuste = (e.giuste || 0) + 1;
    e.scadenza = Q.aggiungiGiorni(Q.PASSI_ESERCIZI[Math.min(e.giuste - 1, Q.PASSI_ESERCIZI.length - 1)]);
  } else {
    e.giuste = 0;
    e.scadenza = Q.oggi();
  }
  Q.stato.esercizi[domanda] = e;
  Q.salvaStato();
};

Q.toccaSerie = function () {
  var t = Q.oggi(), s = Q.stato.serie;
  if (s.ultimo === t) return;
  s.conteggio = (s.ultimo && Q.giorniTra(s.ultimo, t) === 1) ? s.conteggio + 1 : 1;
  s.ultimo = t;
  Q.salvaStato();
};
