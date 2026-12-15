/* ============================================================
   Quaderno — archivio: progressi salvati, backup, caricamento
   lezioni. Un archivio solo per ogni lingua: i nomi dei posti
   dove si abita (chiave di archivio, specchio, cartelle, nomi
   dei file) e le frasi dei messaggi arrivano da Q.LINGUA.
   I file lezione sono capsule di dati: una stringa JSON
   dentro un letterale di stringa, quindi non possono contenere
   codice eseguibile. Su http(s) vengono letti con fetch ed
   estratti strict — mai eseguiti; solo su file:// (dove fetch è
   bloccato dal browser) resta il caricamento via script.
   Contratto: ogni file lezione fa
     window.LEZIONI.push("{\"id\":…}");
   e l'app adotta qui la lista completa. Un file che non è
   esattamente questo viene rifiutato per intero.
   ============================================================ */
window.Q = window.Q || {};

/* L'avviso d'importo fallito: ogni lingua lo dice a modo suo —
   in Italia col preambolo, in Germania col titolo. */
function avvisaImport(errore) {
  var f = frasi();
  Q.notifica(f.importFallito ? f.importFallito(errore) : "Import non riuscito: " + errore,
             f.titoloImport || undefined);
}

function lingua() { return Q.LINGUA || {}; }
function frasi() { return lingua().frasi || {}; }

Q.STORE_KEY = (lingua().chiave || "quaderno") + "-v2"; /* v2: definizioni in italiano al posto degli glossi inglesi */
Q.storageOK = true;
try { localStorage.setItem("__q", "1"); localStorage.removeItem("__q"); }
catch (e) { Q.storageOK = false; }

Q.statoFresco = function () {
  return { lezioniViste: {}, carte: {}, tentativi: [], serie: { ultimo: null, conteggio: 0 }, lezioniAdottate: {}, nascosti: { lezioni: {}, esercizi: {}, carte: {} }, esercizi: {}, notifiche: [], lezioniDaBackup: 0 };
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
  /* Il livello della lezione è andato in pensione: quello vero sta
     nelle impostazioni del quaderno. Le riserve vecchie lo portano
     ancora: si scarta entrando, invece di rifiutarle. */
  if (s.lezioniAdottate) {
    for (var idl in s.lezioniAdottate) {
      var ll = s.lezioniAdottate[idl];
      if (ll && typeof ll === "object") delete ll.livello;
    }
  }
  return s;
};
Q.salvaStato = function () {
  if (!Q.storageOK) return;
  try { localStorage.setItem(Q.STORE_KEY, JSON.stringify(Q.stato)); } catch (e) {}
  Q.specchiaStato();
};

/* ---------- specchio in IndexedDB ----------
   Una seconda copia dei progressi, tenuta da parte: se localStorage
   si svuota per un incidente (quota, corruzione, un aggiornamento del
   browser), l'app si rimette da sola. Non regge a «cancella i dati
   del sito», che però è raro; la copia scaricata resta la riserva
   vera. */
Q._dbSpecchio = null;
Q.apriSpecchio = function (fatto) {
  if (Q._dbSpecchio) return fatto(Q._dbSpecchio);
  if (typeof indexedDB === "undefined") return fatto(null);
  var rich = indexedDB.open(lingua().specchio || "quaderno-specchio", 1);
  rich.onupgradeneeded = function () { rich.result.createObjectStore("dati"); };
  rich.onsuccess = function () { Q._dbSpecchio = rich.result; fatto(rich.result); };
  rich.onerror = function () { fatto(null); };
  rich.onblocked = function () { fatto(null); };
};
Q.specchiaStato = function () {
  if (typeof indexedDB === "undefined") return;
  Q.apriSpecchio(function (db) {
    if (!db) return;
    try {
      db.transaction("dati", "readwrite").objectStore("dati").put(
        localStorage.getItem(Q.STORE_KEY) || "", "stato");
    } catch (e) {}
  });
};
Q.ripristinaSpecchio = function (fatto) {
  var s = Q.stato;
  var pieno = Object.keys(s.carte).length || Object.keys(s.esercizi).length ||
    Object.keys(s.lezioniViste).length || Object.keys(s.lezioniAdottate || {}).length ||
    s.tentativi.length;
  if (pieno || !Q.storageOK) return fatto();
  if (typeof indexedDB === "undefined") return fatto();
  Q.apriSpecchio(function (db) {
    if (!db) return fatto();
    try {
      var rich = db.transaction("dati", "readonly").objectStore("dati").get("stato");
      rich.onsuccess = function () {
        if (rich.result) {
          try { Q.stato = Q.migra(JSON.parse(rich.result)); Q.salvaStato(); } catch (e) {}
        }
        fatto();
      };
      rich.onerror = function () { fatto(); };
    } catch (e) { fatto(); }
  });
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

/* Lezioni valide: almeno un titolo e un contenuto vero. */
Q.lezioneValida = function (l) {
  return !!(l && l.titolo &&
    ((l.vocabolario || []).length || (l.grammatica || []).length || (l.esercizi || []).length));
};

/* La lista completa: le file della cartella lezioni/ più le lezioni
   adottate col trascinamento, che vivono nei progressi. */
Q.assorbiLezioni = function () {
  /* La lista delle lezioni cambia: il lessico puntinato la segue. */
  Q._regexLessico = null;
  Q._lessicoMappa = null;
  var cartella = (window.LEZIONI || []).filter(Q.lezioneValida);
  var adottate = Q.stato.lezioniAdottate || {};
  Q.LEZIONI = cartella.concat(Object.keys(adottate).map(function (k) { return adottate[k]; }).filter(Q.lezioneValida));
};

/* Impronta del contenuto di una lezione: stesso titolo ma contenuto
   diverso è una lezione diversa, non un aggiornamento. */
function improntaLezione(l) {
  var s = JSON.stringify({ titolo: l.titolo || "", argomento: l.argomento || "",
    vocabolario: l.vocabolario || [], grammatica: l.grammatica || [], esercizi: l.esercizi || [] });
  var h = 5381;
  for (var i = 0; i < s.length; i++) h = (((h << 5) + h) + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

/* Adotta un testo trascinato dentro la finestra: un file capsula
   generato dall'app, o un blocco lezione del tutore
   ([LESSON]…[/EXERCISE]). I file .js scritti a mano non si
   eseguono più: o sono capsule, o vengono rifiutati. Le lezioni
   entrano nei progressi e sopravvivono al ricaricamento; gli id
   uguali aggiornano. */
Q.adottaTesto = function (testo, errCb) {
  var esito = { aggiunte: 0, aggiornate: 0, errore: "", problemi: [] };
  var t = String(testo || ""), lez = [];
  /* Una copia di sicurezza (il .json con le carte) trascinata o
     incollata: si ripristina, non si adotta. */
  if (/^\s*\{/.test(t)) {
    try {
      var copia = JSON.parse(t);
      if (copia && typeof copia === "object" && ("carte" in copia)) {
        if (Q.importaBackup(t)) { Q.assorbiLezioni(); esito.ripristinata = true; return esito; }
        esito.errore = frasi().copiaNonValida || "copia di sicurezza non valida";
        if (errCb) errCb(esito.errore);
        avvisaImport(esito.errore);
        return esito;
      }
    } catch (e) { /* non è json: si prosegue col resto */ }
  }
  if (/\[\s*(LESSON|VOCAB|GRAMMAR|EXERCISE)\s*\]/i.test(t)) {
    var l = Q.parseBlocco(t);
    esito.problemi = (l.problemi || []).slice();
    delete l.problemi;
    if (Q.lezioneValida(l)) lez = [l];
    else esito.errore = frasi().bloccoVuoto || "il blocco non contiene nessuna sezione riconoscibile";
  } else {
    lez = Q.estraiLezioni(t);
    if (!lez.length) esito.errore = frasi().fileSconosciuto || "file non riconosciuto: ci vuole il blocco del tutore o il file .js scaricato dall'app, senza modifiche";
  }
  if (!Q.stato.lezioniAdottate) Q.stato.lezioniAdottate = {};
  /* Domande e parole già presenti in altre lezioni: un doppione esatto
     non entra due volte (lo segnala, non lo nasconde). */
  var domandeGia = {}, paroleGia = {};
  if (typeof Q.piegaScelta === "function") {
    (Q.LEZIONI || []).forEach(function (alt) {
      /* Gli esempi non contano: fuori da quota e ripasso, non bloccano. */
      if (typeof Q.lezioneEsempio === "function" && Q.lezioneEsempio(alt)) return;
      (alt.esercizi || []).forEach(function (e) { if (e && e.domanda) domandeGia[Q.piegaScelta(e.domanda)] = true; });
      (alt.vocabolario || []).forEach(function (v) { if (v && v.it) paroleGia[Q.piegaScelta(v.it)] = true; });
    });
  }
  lez.forEach(function (l) {
    var id = l.id || Q.slug(l.titolo);
    /* Stesso id ma contenuto diverso: lezione nuova, non un
       aggiornamento — riceve un id con l'argomento (e un numero
       se serve), così non cancella la lezione precedente. */
    var vecchia = Q.stato.lezioniAdottate[id];
    if (vecchia && improntaLezione(vecchia) !== improntaLezione(l)) {
      var base = id + "-" + Q.slug(l.argomento || "lezione"), nn = 2;
      id = base;
      while (Q.stato.lezioniAdottate[id] && improntaLezione(Q.stato.lezioniAdottate[id]) !== improntaLezione(l)) id = base + "-" + (nn++);
    }
    var identica = !!(vecchia && improntaLezione(vecchia) === improntaLezione(l));
    if (!identica && typeof Q.piegaScelta === "function") {
      l.esercizi = (l.esercizi || []).filter(function (e) {
        if (e && e.domanda && domandeGia[Q.piegaScelta(e.domanda)]) {
          esito.problemi.push((frasi().domandaGia || "Exercise already in another lesson: ") + e.domanda);
          return false;
        }
        return true;
      });
      l.vocabolario = (l.vocabolario || []).filter(function (v) {
        if (v && v.it && paroleGia[Q.piegaScelta(v.it)]) {
          esito.problemi.push((frasi().parolaGia || "Word already in another lesson: ") + v.it);
          return false;
        }
        return true;
      });
    }
    if (!Q.lezioneValida(l)) {
      esito.errore = frasi().bloccoVuoto || "il blocco non contiene nessuna sezione riconoscibile";
      return;
    }
    if (typeof Q.piegaScelta === "function") {
      l.esercizi.forEach(function (e) { if (e && e.domanda) domandeGia[Q.piegaScelta(e.domanda)] = true; });
      l.vocabolario.forEach(function (v) { if (v && v.it) paroleGia[Q.piegaScelta(v.it)] = true; });
    }
    l.id = id;
    l._adottata = true;
    delete l.livello;
    /* Chi riadotta una lezione la ri-vive: l'import nuovo solleva
       i vecchi silenzi — la lezione, le sue carte e i suoi
       esercizi tornano visibili. Il silenzio resta solo per le
       lezioni che nessuno riprende. */
    if (Q.stato.nascosti && Q.stato.nascosti.lezioni) delete Q.stato.nascosti.lezioni[l.titolo];
    if (Q.stato.nascosti && Q.stato.nascosti.esercizi) (l.esercizi || []).forEach(function (e) {
      if (e && e.domanda) delete Q.stato.nascosti.esercizi[e.domanda];
    });
    if (Q.stato.nascosti && Q.stato.nascosti.carte) (l.vocabolario || []).forEach(function (v) {
      delete Q.stato.nascosti.carte[(v && v.it ? v.it : "") + "|" + l.titolo];
    });
    if (Q.stato.lezioniAdottate[id]) esito.aggiornate++;
    else { esito.aggiunte++; Q.stato.lezioniDaBackup = (Q.stato.lezioniDaBackup || 0) + 1; }
    Q.stato.lezioniAdottate[id] = l;
  });
  if (lez.length) { Q.salvaStato(); Q.assorbiLezioni(); }
  else if (errCb) errCb(esito.errore);
  if (esito.errore && Q.notifica) avvisaImport(esito.errore);
  return esito;
};

/* Togliere una lezione adottata la toglie tutta: le sue carte,
   la progressione dei suoi esercizi e ogni velo legato al suo
   titolo vanno con lei — come in eliminaLezioneCorrente. Solo
   una reimportazione la riporta in vita (adottaTesto solleva il
   velo e ricrea carte ed esercizi dal blocco). */
Q.rimuoviAdottata = function (id) {
  var adottate = Q.stato.lezioniAdottate || {};
  var l = adottate[id];
  if (l) {
    var titolo = l.titolo;
    (l.esercizi || []).forEach(function (e) {
      if (e && e.domanda) {
        delete Q.stato.esercizi[e.domanda];
        if (Q.stato.nascosti && Q.stato.nascosti.esercizi) delete Q.stato.nascosti.esercizi[e.domanda];
      }
    });
    Object.keys(Q.stato.carte || {}).forEach(function (k) {
      if (Q.stato.carte[k] && Q.stato.carte[k].lezione === titolo) delete Q.stato.carte[k];
    });
    if (Q.stato.nascosti && Q.stato.nascosti.carte) {
      Object.keys(Q.stato.nascosti.carte).forEach(function (k) {
        if (k.slice(-(titolo.length + 1)) === "|" + titolo) delete Q.stato.nascosti.carte[k];
      });
    }
    if (Q.stato.nascosti && Q.stato.nascosti.lezioni) Q.stato.nascosti.lezioni[titolo] = true;
    Object.keys(adottate).forEach(function (k) {
      if (adottate[k] && adottate[k].titolo === titolo) delete adottate[k];
    });
  } else if (Q.stato.lezioniAdottate) delete Q.stato.lezioniAdottate[id];
  Q.salvaStato();
  Q.assorbiLezioni();
};

/* Su http(s) il file si legge con fetch e si estrae strict:
   niente tag script, il contenuto non viene mai eseguito. Solo
   su file:// (fetch bloccato dal browser) resta il vecchio
   caricamento via script, che è l'unico modo lì di leggere un
   file locale. */
Q.leggiLezione = function (src, ok, err) {
  if (typeof fetch === "function" && typeof location === "object" && location && /^https?:/.test(location.protocol || "")) {
    fetch(src).then(function (r) {
      if (!r.ok) { err(); return; }
      return r.text().then(function (t) {
        var lez = Q.estraiLezioni(t);
        if (!lez.length) { err(); return; }
        window.LEZIONI = window.LEZIONI || [];
        lez.forEach(function (l) { window.LEZIONI.push(l); });
        ok();
      });
    }).catch(err);
  } else Q.caricaScript(src, ok, err);
};

Q.caricaLezioni = function (fatto) {
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var noto = 0;
  try { noto = parseInt(localStorage.getItem((lingua().chiave || "quaderno") + "-max-lezione") || "0", 10) || 0; } catch (e) {}
  if (noto > Q.maxLezioneNum) Q.maxLezioneNum = noto;
  var num = 1, mancate = 0;
  function passo() {
    /* Oltre il numero già noto basta un solo tentativo a vuoto:
       se il file non c'è, l'elenco è finito. */
    if (num > 99 || mancate >= 3 || (mancate >= 1 && noto > 0 && num > noto)) {
      try { localStorage.setItem((lingua().chiave || "quaderno") + "-max-lezione", String(Q.maxLezioneNum || 0)); } catch (e) {}
      Q.assorbiLezioni();
      /* Niente lezioni vere (né in lezioni/ né adottate)? Allora
         servono gli esempi, e solo allora. */
      if (Q.LEZIONI.length) { fatto(); return; }
      Q.caricaEsempi(fatto);
      return;
    }
    var nome = (lingua().nomeLezione || "lezione") + "-" + pad(num) + ".js";
    var prima = (window.LEZIONI || []).length;
    Q.leggiLezione((lingua().nomeLezioni || "lezioni") + "/" + nome, function () {
      var dopo = (window.LEZIONI || []).length;
      if (dopo > prima) {
        mancate = 0;
        Q.maxLezioneNum = num;
        Q.diagnostica.push(nome + ": " + (frasi().diagCaricata || "caricata"));
      } else {
        mancate++;
        Q.diagnostica.push(nome + ": " + (frasi().diagSenzaLezione || "file letto ma nessuna lezione valida dentro"));
      }
      Q.assorbiLezioni();
      num++; passo();
    }, function () {
      mancate++;
      Q.diagnostica.push(nome + ": " + (frasi().diagNonTrovata || "non trovata"));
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
    var nome = (lingua().nomeEsempio || "esempio") + "-" + (num < 10 ? "0" : "") + num + ".js";
    var prima = (window.LEZIONI || []).length;
    Q.leggiLezione((lingua().nomeEsempi || "esempi") + "/" + nome, function () {
      var dopo = (window.LEZIONI || []).length;
      if (dopo > prima) {
        mancate = 0; Q.diagnostica.push(nome + ": " + (frasi().diagEsempio || "esempio caricato"));
        (window.LEZIONI || []).slice(prima).forEach(function (l) { l.esempio = true; });
      }
      else { mancate++; Q.diagnostica.push(nome + ": " + (frasi().diagSenzaLezione || "file letto ma nessuna lezione valida dentro")); }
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
    if (Q.stato.carte[k] || Q.cartaNascosta({ it: v.it, lezione: lezione.titolo })) return;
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
    a.download = (lingua().chiave || "quaderno") + "-backup.json";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    Q.stato.lezioniDaBackup = 0;
    Q.salvaStato();
  } catch (e) { alert(frasi().scaricoManca || "Scaricamento non disponibile qui: usa «Copia il testo di riserva»."); }
};
Q.scaricaTesto = function (nomeFile, testo) {
  var aiuto = function () {
    try {
      var blob = new Blob([testo], { type: "text/plain" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = nomeFile;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) { alert(frasi().scaricoManca2 || "Scaricamento non disponibile qui: copia il testo a mano."); }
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
  var problemi = [];
  try {
    var s = JSON.parse(testo);
    if (!s || typeof s !== "object" || Array.isArray(s) || !("carte" in s)) throw new Error("bad");
    s = Q.migra(s);
    if (!Q.statoValido(s)) { if (errCb) errCb(); return false; }
    Object.keys(s.lezioniAdottate || {}).forEach(function (id) {
      Q.lezionePura(s.lezioniAdottate[id]).forEach(function (p) {
        problemi.push((frasi().traVirgolette || function (s2) { return "«" + s2 + "»"; })(id) + ": " + p);
      });
    });
    if (problemi.length) { if (errCb) errCb(problemi); return false; }
    Q.stato = s;
    Q.salvaStato();
    return true;
  } catch (e) { if (errCb) errCb(); return false; }
};

/* Una riserva entra solo se ha la forma che l'app sa leggere: i campi
   noti, i tipi giusti, niente di ignoto. Come per le lezioni: o è tua
   o non entra. I campi aggiunti a mano dai tempi (audio, quotaFatto,
   weihnachtenEinladung) sono noti anche loro. */
Q.statoValido = function (s) {
  var oggetto = function (v) { return !!v && typeof v === "object" && !Array.isArray(v); };
  if (!oggetto(s)) return false;
  var noti = ["lezioniViste", "carte", "tentativi", "serie", "lezioniAdottate", "nascosti",
              "esercizi", "notifiche", "lezioniDaBackup", "audio", "quotaFatto", "weihnachtenEinladung",
              "carnevaleEinladung"];
  if (Object.keys(s).some(function (k) { return noti.indexOf(k) === -1; })) return false;
  if (!oggetto(s.lezioniViste) || !oggetto(s.carte) || !oggetto(s.serie) ||
      !oggetto(s.lezioniAdottate) || !oggetto(s.nascosti) || !oggetto(s.esercizi)) return false;
  if (!Array.isArray(s.tentativi) || !Array.isArray(s.notifiche)) return false;
  if (s.notifiche.some(function (n) { return !oggetto(n) || typeof n.t !== "string" || (n.d !== undefined && typeof n.d !== "string"); })) return false;
  if (typeof s.lezioniDaBackup !== "number") return false;
  if (!oggetto(s.nascosti.lezioni) || !oggetto(s.nascosti.esercizi) || !oggetto(s.nascosti.carte)) return false;
  if (s.audio !== undefined && !oggetto(s.audio)) return false;
  if (s.quotaFatto !== undefined && !oggetto(s.quotaFatto)) return false;
  if (s.weihnachtenEinladung !== undefined && typeof s.weihnachtenEinladung !== "number") return false;
  if (s.serie.ultimo !== undefined && s.serie.ultimo !== null && typeof s.serie.ultimo !== "string") return false;
  if (s.serie.conteggio !== undefined && typeof s.serie.conteggio !== "number") return false;
  if (Object.keys(s.carte).some(function (k) { return !oggetto(s.carte[k]); })) return false;
  if (Object.keys(s.esercizi).some(function (k) { return !oggetto(s.esercizi[k]); })) return false;
  return true;
};

/* Una lezione ammessa in una riserva: solo i campi noti, con le
   forme giuste. Qualunque cosa di diverso — un campo ignoto, un
   flag «html», una struttura strana — rifiuta la riserva per
   intero: le riserve non si riparano, o sono tue o non entrano. */
Q.lezionePura = function (l) {
  var f = frasi();
  if (!l || typeof l !== "object" || Array.isArray(l)) return [f.lezioneIlleggibile || "lezione illeggibile"];
  var p = [];
  var noti = ["id", "titolo", "argomento", "vocabolario", "grammatica", "esercizi", "_adottata", "esempio"];
  if (typeof l.titolo !== "string" || !l.titolo) p.push(f.titoloMancante || "titolo mancante");
  Object.keys(l).forEach(function (k) {
    if (noti.indexOf(k) === -1) p.push(f.campoNonPrevisto ? f.campoNonPrevisto(k) : "campo «" + k + "» non previsto");
  });
  ["vocabolario", "grammatica", "esercizi"].forEach(function (k) {
    if (l[k] !== undefined && !Array.isArray(l[k])) p.push(f.nonElenco ? f.nonElenco(k) : k + ": non è un elenco");
  });
  (l.vocabolario || []).forEach(function (v, i) {
    if (!v || typeof v !== "object" || typeof v.it !== "string") { p.push(f.vocabIncompleto ? f.vocabIncompleto(i + 1) : "vocabolario " + (i + 1) + ": incompleto"); return; }
    Object.keys(v).forEach(function (k) {
      if (["it", "def", "en", "nota"].indexOf(k) === -1) p.push((f.vocabIncompleto ? f.vocabIncompleto(i + 1).split(":")[0] : "vocabolario " + (i + 1)) + ": " + (f.campoNonPrevisto ? f.campoNonPrevisto(k) : "campo «" + k + "» non previsto"));
    });
  });
  (l.grammatica || []).forEach(function (g, i) {
    if (!g || typeof g !== "object") { p.push(f.grammIncompleta ? f.grammIncompleta(i + 1) : "grammatica " + (i + 1) + ": incompleta"); return; }
    Object.keys(g).forEach(function (k) {
      if (["titolo", "regola", "esempio"].indexOf(k) === -1) p.push((f.grammIncompleta ? f.grammIncompleta(i + 1).split(":")[0] : "grammatica " + (i + 1)) + ": " + (f.campoNonPrevisto ? f.campoNonPrevisto(k) : "campo «" + k + "» non previsto"));
    });
  });
  (l.esercizi || []).forEach(function (e, i) {
    if (!e || typeof e !== "object" || typeof e.domanda !== "string" || typeof e.risposta !== "string") { p.push(f.esercIncompleto ? f.esercIncompleto(i + 1) : "esercizio " + (i + 1) + ": incompleto"); return; }
    Object.keys(e).forEach(function (k) {
      if (["tipo", "domanda", "risposta", "opzioni", "pool", "direzione"].indexOf(k) === -1) p.push((f.esercIncompleto ? f.esercIncompleto(i + 1).split(":")[0] : "esercizio " + (i + 1)) + ": " + (f.campoNonPrevisto ? f.campoNonPrevisto(k) : "campo «" + k + "» non previsto"));
    });
    if (e.tipo === "scelta") {
      if (!Array.isArray(e.opzioni)) p.push(f.opzioniMancanti ? f.opzioniMancanti(i + 1) : "esercizio " + (i + 1) + ": opzioni mancanti");
      if (e.pool !== undefined && !Array.isArray(e.pool)) p.push(f.poolNonValido ? f.poolNonValido(i + 1) : "esercizio " + (i + 1) + ": pool non valido");
    }
  });
  return p;
};
