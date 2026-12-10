/* ============================================================
   Quaderno — archivio: progressi salvati, backup, caricamento
   lezioni. Le lezioni vivono nella cartella lezioni/ come
   lezione-01.js, lezione-02.js, … L'app le carica in ordine e
   smette dopo tre file mancanti di fila. Per aggiungerne una:
   metti il file in lezioni/ e ricarica la pagina.
   Contratto: ogni file lezione fa
     window.LEZIONI = window.LEZIONI || [];
     window.LEZIONI.push({ … });
   e l'app adotta qui la lista completa.
   ============================================================ */
window.Q = window.Q || {};

Q.STORE_KEY = "quaderno-v2"; /* v2: definizioni in italiano al posto degli glossi inglesi */
Q.storageOK = true;
try { localStorage.setItem("__q", "1"); localStorage.removeItem("__q"); }
catch (e) { Q.storageOK = false; }

Q.statoFresco = function () {
  return { lezioniViste: {}, carte: {}, tentativi: [], serie: { ultimo: null, conteggio: 0 }, lezioniAdottate: {}, nascosti: { lezioni: {}, esercizi: {}, carte: {} }, esercizi: {} };
};
Q.caricaStato = function () {
  if (Q.storageOK) {
    try {
      var raw = localStorage.getItem(Q.STORE_KEY);
      if (raw) return Q.migra(JSON.parse(raw));
    } catch (e) { /* prosegui */ }
  }
  return Q.statoFresco();
};
Q.migra = function (s) {
  var f = Q.statoFresco();
  for (var k in f) if (s[k] === undefined) s[k] = f[k];
  /* I vecchi "fatto" erano segni veri e positivi: diventano data di oggi,
     così l'argomento scade sei mesi da adesso. */
  if (s.lezioniViste) {
    for (var c in s.lezioniViste) {
      var v = s.lezioniViste[c];
      if (typeof v !== "number") s.lezioniViste[c] = Date.now();
    }
  }
  return s;
};
Q.salvaStato = function () {
  if (!Q.storageOK) return;
  try { localStorage.setItem(Q.STORE_KEY, JSON.stringify(Q.stato)); } catch (e) {}
};
Q.stato = Q.caricaStato();

/* ---------- caricamento lezioni ---------- */
Q.LEZIONI = [];        /* adottata da window.LEZIONI dopo ogni caricamento */
Q.maxLezioneNum = 0;   /* numero del file di lezione più alto trovato */
Q.diagnostica = [];    /* traccia di ogni tentativo, per i messaggi d'aiuto */

Q.caricaScript = function (src, ok, err) {
  var s = document.createElement("script");
  var finito = false;
  function unaVolta(fn) {
    return function () { if (finito) return; finito = true; fn(); };
  }
  s.onload = unaVolta(ok);
  s.onerror = unaVolta(err);
  s.src = src;
  document.head.appendChild(s);
  /* In certi ambienti (file://, browser datati) onerror non parte mai:
     senza questo tempo limite il caricamento resterebbe sospeso. */
  setTimeout(unaVolta(err), 5000);
};

/* Lezioni valide: almeno un titolo e un contenuto qualunque. */
Q.lezioneValida = function (l) {
  return l && l.titolo && (l.vocabolario || l.grammatica || l.esercizi);
};

/* La lista completa: le file della cartella lezioni/ più le lezioni
   adottate col trascinamento, che vivono nei progressi. */
Q.assorbiLezioni = function () {
  var cartella = (window.LEZIONI || []).filter(Q.lezioneValida);
  var adottate = Q.stato.lezioniAdottate || {};
  Q.LEZIONI = cartella.concat(Object.keys(adottate).map(function (k) { return adottate[k]; }).filter(Q.lezioneValida));
};

/* Adotta un testo trascinato dentro la finestra: o un file .js di
   lezione (contratto window.LEZIONI.push), o un blocco lezione del
   tutore ([LESSON]…[/EXERCISE]). Le lezioni entrano nei progressi
   e sopravvivono al ricaricamento; gli id uguali aggiornano. */
Q.adottaTesto = function (testo, errCb) {
  var esito = { aggiunte: 0, aggiornate: 0, errore: "" };
  var t = String(testo || ""), lez = [];
  if (/\[\s*(LESSON|VOCAB|GRAMMAR|EXERCISE)\s*\]/i.test(t)) {
    var l = Q.parseBlocco(t);
    if (Q.lezioneValida(l)) lez = [l];
    else esito.errore = "il blocco non contiene nessuna sezione riconoscibile";
  } else {
    var arr = [], vecchie = window.LEZIONI;
    window.LEZIONI = arr;
    try { (new Function(t))(); }
    catch (e) { esito.errore = "file non valido: " + e.message; }
    window.LEZIONI = vecchie;
    lez = arr.filter(Q.lezioneValida);
    if (!lez.length && !esito.errore) esito.errore = "nessuna lezione valida nel file";
  }
  if (!Q.stato.lezioniAdottate) Q.stato.lezioniAdottate = {};
  lez.forEach(function (l) {
    var id = l.id || Q.slug(l.titolo);
    l.id = id;
    l._adottata = true;
    if (Q.stato.lezioniAdottate[id]) esito.aggiornate++;
    else esito.aggiunte++;
    Q.stato.lezioniAdottate[id] = l;
  });
  if (lez.length) { Q.salvaStato(); Q.assorbiLezioni(); }
  else if (errCb) errCb(esito.errore);
  return esito;
};

Q.rimuoviAdottata = function (id) {
  if (Q.stato.lezioniAdottate) delete Q.stato.lezioniAdottate[id];
  Q.salvaStato();
  Q.assorbiLezioni();
};

/* Prova se il file esiste prima di iniettare lo script: in
   rete un fetch a vuoto non riempie la console, mentre lo
   script mancato sì. Su file:// resta la prova con lo script. */
Q.esisteFile = function (src, ok, err) {
  if (typeof fetch === "function" && typeof location === "object" && location && /^https?:/.test(location.protocol || "")) {
    fetch(src).then(function (r) {
      if (r.ok) Q.caricaScript(src, ok, err); else err();
    }).catch(err);
  } else Q.caricaScript(src, ok, err);
};

Q.caricaLezioni = function (fatto) {
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var noto = 0;
  try { noto = parseInt(localStorage.getItem("quaderno-max-lezione") || "0", 10) || 0; } catch (e) {}
  if (noto > Q.maxLezioneNum) Q.maxLezioneNum = noto;
  var num = 1, mancate = 0;
  function passo() {
    /* Oltre il numero già noto basta un solo tentativo a vuoto:
       se il file non c'è, l'elenco è finito. */
    if (num > 99 || mancate >= 3 || (mancate >= 1 && noto > 0 && num > noto)) {
      try { localStorage.setItem("quaderno-max-lezione", String(Q.maxLezioneNum || 0)); } catch (e) {}
      Q.assorbiLezioni();
      /* Niente lezioni vere (né in lezioni/ né adottate)? Allora
         servono gli esempi, e solo allora. */
      if (Q.LEZIONI.length) { fatto(); return; }
      Q.caricaEsempi(fatto);
      return;
    }
    var nome = "lezione-" + pad(num) + ".js";
    var prima = (window.LEZIONI || []).length;
    Q.esisteFile("lezioni/" + nome, function () {
      var dopo = (window.LEZIONI || []).length;
      if (dopo > prima) {
        mancate = 0;
        Q.maxLezioneNum = num;
        Q.diagnostica.push(nome + ": caricata");
      } else {
        mancate++;
        Q.diagnostica.push(nome + ": file letto ma nessuna lezione valida dentro");
      }
      Q.assorbiLezioni();
      num++; passo();
    }, function () {
      mancate++;
      Q.diagnostica.push(nome + ": non trovata");
      num++; passo();
    });
  }
  passo();
};

/* Gli esempi: lezioni dimostrative nella cartella esempi/, caricate
   solo se non c'è nient'altro. Non toccano il numero di lezione
   massimo, così i file scaricati dall'importazione non slittano. */
Q.caricaEsempi = function (fatto) {
  var num = 1, mancate = 0;
  function passo() {
    if (num > 99 || mancate >= 3) { Q.assorbiLezioni(); fatto(); return; }
    var nome = "esempio-" + (num < 10 ? "0" : "") + num + ".js";
    var prima = (window.LEZIONI || []).length;
    Q.esisteFile("esempi/" + nome, function () {
      var dopo = (window.LEZIONI || []).length;
      if (dopo > prima) {
        mancate = 0; Q.diagnostica.push(nome + ": esempio caricato");
        (window.LEZIONI || []).slice(prima).forEach(function (l) { l.esempio = true; });
      }
      else { mancate++; Q.diagnostica.push(nome + ": file letto ma nessuna lezione valida dentro"); }
      num++; passo();
    }, function () {
      mancate++;
      num++; passo();
    });
  }
  passo();
};

Q.lezionePerArgomento = function (chiave) {
  var m = Q.LEZIONI.filter(function (l) { return l.argomento === chiave && !Q.lezioneNascosta(l.titolo); });
  return m.length ? m[m.length - 1] : null;
};

/* ---------- carte ---------- */
Q.aggiungiCarte = function (lezione) {
  if (Q.lezioneEsempio(lezione)) return 0;
  var aggiunte = 0;
  (lezione.vocabolario || []).forEach(function (v) {
    var def = v.def || v.en;
    var k = Q.normalizza(v.it) + "||" + Q.normalizza(def);
    if (Q.stato.carte[k]) return;
    Q.stato.carte[k] = {
      it: v.it, def: def, nota: v.nota || "",
      giuste: 0, errori: 0,
      scadenza: Q.oggi(), lezione: lezione.titolo
    };
    aggiunte++;
  });
  Q.salvaStato();
  return aggiunte;
};

/* ---------- backup ---------- */
Q.esportaBackup = function () {
  try {
    var blob = new Blob([JSON.stringify(Q.stato, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "quaderno-backup.json";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  } catch (e) { alert("Scaricamento non disponibile qui: usa «Copia il testo di riserva»."); }
};
Q.scaricaTesto = function (nomeFile, testo) {
  var aiuto = function () {
    try {
      var blob = new Blob([testo], { type: "text/plain" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = nomeFile;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) { alert("Scaricamento non disponibile qui: copia il testo a mano."); }
  };
  /* Dove il browser lo permette (Chrome, Edge), la finestra
     "Salva con nome" si apre dove vuoi: si sceglie lezioni/ una
     volta e le volte dopo la ricorda. Altrove, scarico normale. */
  if (window.showSaveFilePicker) {
    try {
      Promise.resolve(window.showSaveFilePicker({ suggestedName: nomeFile }))
        .then(function (handle) { return handle.createWritable(); })
        .then(function (flusso) {
          return flusso.write(new Blob([testo], { type: "text/plain" })).then(function () { return flusso.close(); });
        })
        .catch(function (e) { if (!e || e.name !== "AbortError") aiuto(); });
      return;
    } catch (e) {}
  }
  aiuto();
};
Q.importaBackup = function (testo, errCb) {
  try {
    var s = JSON.parse(testo);
    if (!s || typeof s !== "object" || !("carte" in s)) throw new Error("bad");
    Q.stato = Q.migra(s);
    Q.salvaStato();
    return true;
  } catch (e) { if (errCb) errCb(); return false; }
};
