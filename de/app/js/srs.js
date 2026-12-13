/* ============================================================
   Notizbuch — srs: Daten, Antwortprüfung, verteilte Wiederholung.
   Der Kalender folgt der SM-2-Familie: nochmal = heute neu lernen,
   die Abstände multiplizieren sich bei gut/leicht und setzen
   sich beim Verpassen zurück.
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
  return String(s).toLowerCase().trim()
    .replace(/[.,!?;:«»„“"]/g, "").replace(/\s+/g, " ")
    .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u")
    .replace(/ß/g, "ss");
};

/* Tolerante Antwortprüfung: ignoriert Umlaute vs. Grundbuchstaben
   (ae vs ä), Groß- und Kleinschreibung, Zeichensetzung und
   Klammern wie „(hatte gemacht)“ als Alternativen. */
Q.rispostaCorretta = function (given, expected) {
  var g = Q.normalizza(given), e = Q.normalizza(expected);
  if (g === e) return true;
  var e2 = e.replace(/\(.*?\)/g, "").replace(/\s+/g, " ").trim();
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

/* Auch die Karten folgen der Treppe der Übungen: richtig geraten,
   sieht man sie am nächsten Tag wieder; wieder richtig, nach einer
   Woche; dann ein Monat, und gelernt nach sechs Monaten. Falsch,
   springt sie sofort zurück in den Pool, und die Treppe fängt bei
   null an. */
Q.valutaKarte = function (carta, g) {
  if (carta.giuste == null) {
    /* Die Karten des alten Algorithmus tragen ihre gemachten Runden. */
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
  Q.speichereZustand();
};

/* Die Übungen folgen der geforderten Treppe: richtig geraten, sieht
   man sie am nächsten Tag wieder; wieder richtig, nach einer Woche;
   wieder, nach zwei Monaten (und da bleibt sie). Falsch, springt sie
   sofort zurück in den Pool, und die Treppe fängt bei null an. */
/* Die Treppe der Übungen: zwei Runden mit den Optionen im
   Tagesabstand, dann wird die Antwort geschrieben — eine Woche,
   ein Monat — und gelernt sieht man sie wieder nach sechs Monaten.
   Die gelungene Nachholprobe springt geradewegs auf die oberste
   Stufe. */
Q.PASSI_ESERCIZI = [1, 1, 7, 30, 180];

Q.esercizioFaellig = function (domanda) {
  var e = Q.stato.esercizi[domanda];
  return !e || e.scadenza <= Q.oggi();
};

Q.valutaUebung = function (domanda, corretto) {
  var e = Q.stato.esercizi[domanda] || { scadenza: Q.oggi(), giuste: 0 };
  if (corretto) {
    e.giuste = (e.giuste || 0) + 1;
    e.scadenza = Q.aggiungiGiorni(Q.PASSI_ESERCIZI[Math.min(e.giuste - 1, Q.PASSI_ESERCIZI.length - 1)]);
  } else {
    e.giuste = 0;
    e.scadenza = Q.oggi();
  }
  Q.stato.esercizi[domanda] = e;
  Q.speichereZustand();
};

Q.toccaSerie = function () {
  var t = Q.oggi(), s = Q.stato.serie;
  if (s.ultimo === t) return;
  s.conteggio = (s.ultimo && Q.giorniTra(s.ultimo, t) === 1) ? s.conteggio + 1 : 1;
  s.ultimo = t;
  Q.speichereZustand();
};
