/* ============================================================
   Notizbuch — Archiv: gesicherte Fortschritte, Backup, Laden der
   Lektionen. Die Lektionsdateien sind Datenkapseln: ein
   JSON-String in einem Stringliteral, also können sie keinen
   ausführbaren Code enthalten. Unter http(s) werden sie mit
   fetch gelesen und strict extrahiert — nie ausgeführt; nur auf
   file:// (wo der Browser fetch sperrt) bleibt das Laden per
   script-Tag.
   Vertrag: jede Lektionsdatei macht
     window.LEZIONI.push("{\"id\":…}");
   und die App übernimmt hier die ganze Liste. Eine Datei, die
   nicht genau das ist, wird insgesamt abgelehnt.
   ============================================================ */
window.Q = window.Q || {};

Q.STORE_KEY = "notizbuch-v2"; /* v2: Definitionen auf Deutsch statt fremder Erklärungen */
Q.storageOK = true;
try { localStorage.setItem("__q", "1"); localStorage.removeItem("__q"); }
catch (e) { Q.storageOK = false; }

Q.frischerZustand = function () {
  return { lezioniViste: {}, carte: {}, tentativi: [], serie: { ultimo: null, conteggio: 0 }, lezioniAdottate: {}, nascosti: { lezioni: {}, esercizi: {}, carte: {} }, esercizi: {}, notifiche: [], lezioniDaBackup: 0 };
};
Q.caricaStato = function () {
  if (Q.storageOK) {
    try {
      var raw = localStorage.getItem(Q.STORE_KEY);
      if (raw) return Q.migra(JSON.parse(raw));
    } catch (e) { /* weiter */ }
  }
  return Q.frischerZustand();
};
Q.migra = function (s) {
  var f = Q.frischerZustand();
  for (var k in f) if (s[k] === undefined) s[k] = f[k];
  /* Die alten "fatto"-Einträge waren echte Ja-Striche: sie werden
     zum Datum von heute, so läuft das Thema in sechs Monaten ab. */
  if (s.lezioniViste) {
    for (var c in s.lezioniViste) {
      var v = s.lezioniViste[c];
      if (typeof v !== "number") s.lezioniViste[c] = Date.now();
    }
  }
  return s;
};
Q.speichereZustand = function () {
  if (!Q.storageOK) return;
  try { localStorage.setItem(Q.STORE_KEY, JSON.stringify(Q.stato)); } catch (e) {}
  Q.specchiaStato();
};

/* ---------- Spiegel in IndexedDB ----------
   Eine zweite Kopie der Fortschritte, beiseite gehalten: leert sich
   localStorage durch einen Unfall (Quota, Korruption, ein Update
   des Browsers), richtet sich die App von allein wieder auf. Gegen
   „Websitedaten löschen“ hält sie nicht; das ist aber selten, und
   die heruntergeladene Kopie bleibt die eigentliche Reserve. */
Q._dbSpecchio = null;
Q.apriSpecchio = function (fatto) {
  if (Q._dbSpecchio) return fatto(Q._dbSpecchio);
  if (typeof indexedDB === "undefined") return fatto(null);
  var rich = indexedDB.open("notizbuch-spiegel", 1);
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
          try { Q.stato = Q.migra(JSON.parse(rich.result)); Q.speichereZustand(); } catch (e) {}
        }
        fatto();
      };
      rich.onerror = function () { fatto(); };
    } catch (e) { fatto(); }
  });
};
Q.stato = Q.caricaStato();

/* ---------- Lektionen laden ---------- */
Q.LEZIONI = [];        /* übernommen aus window.LEZIONI nach jedem Laden */
Q.maxLektionNum = 0;   /* höchste gefundene Lektionsdateinummer */
Q.diagnostica = [];    /* Spur jedes Versuchs, für die Hilfsmeldungen */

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
  /* In manchen Umgebungen (file://, alte Browser) startet onerror
     nie: ohne diese Zeitbegrenzung bliebe das Laden hängen. */
  setTimeout(unaVolta(err), 5000);
};

/* Gültige Lektionen: mindestens ein Titel und irgendein Inhalt. */
Q.lezioneValida = function (l) {
  return l && l.titolo && (l.vocabolario || l.grammatica || l.esercizi);
};

/* Die ganze Liste: die Reihen des Ordners lektionen/ plus die
   per Ziehen und Fallenlassen übernommenen Lektionen, die in den
   Fortschritten leben. */
Q.assorbiLektionen = function () {
  /* Die Liste der Lektionen ändert sich: das gepunktete Glossar folgt ihr. */
  Q._regexLessico = null;
  Q._lessicoMappa = null;
  var cartella = (window.LEZIONI || []).filter(Q.lezioneValida);
  var adottate = Q.stato.lezioniAdottate || {};
  Q.LEZIONI = cartella.concat(Object.keys(adottate).map(function (k) { return adottate[k]; }).filter(Q.lezioneValida));
};

/* Übernimmt einen in das Fenster gezogenen Text: eine von der App
   erzeugte Kapseldatei oder einen Lektionsblock des Tutors
   ([LESSON]…[/EXERCISE]). Von Hand geschriebene .js-Dateien werden
   nicht mehr ausgeführt: entweder Kapsel oder zurückgewiesen. Die
   Lektionen wandern in die Fortschritte und überleben das
   Neuladen; gleiche ids aktualisieren. */
Q.adottaTesto = function (testo, errCb) {
  var esito = { aggiunte: 0, aggiornate: 0, errore: "" };
  var t = String(testo || ""), lez = [];
  /* Ein Backup (die .json mit den Karten), gezogen oder eingeklebt:
     es wird wiederhergestellt, nicht übernommen. */
  if (/^\s*\{/.test(t)) {
    try {
      var copia = JSON.parse(t);
      if (copia && typeof copia === "object" && ("carte" in copia)) {
        if (Q.importiereBackup(t)) { Q.assorbiLektionen(); esito.ripristinata = true; return esito; }
        esito.errore = "Das Backup ist ungültig.";
        if (errCb) errCb(esito.errore);
        if (Q.notifica) Q.notifica(esito.errore, "Import fehlgeschlagen");
        return esito;
      }
    } catch (e) { /* kein json: weiter mit dem Rest */ }
  }
  if (/\[\s*(LESSON|VOCAB|GRAMMAR|EXERCISE)\s*\]/i.test(t)) {
    var l = Q.parseBlocco(t);
    delete l.problemi;
    if (Q.lezioneValida(l)) lez = [l];
    else esito.errore = "Der Block enthält keinen erkennbaren Abschnitt.";
  } else {
    lez = Q.estraiLezioni(t);
    if (!lez.length) esito.errore = "Die Datei wurde nicht erkannt — sie muss der Block des Tutors oder die von der App heruntergeladene .js-Datei sein, ohne jede Änderung.";
  }
  if (!Q.stato.lezioniAdottate) Q.stato.lezioniAdottate = {};
  lez.forEach(function (l) {
    var id = l.id || Q.slug(l.titolo);
    l.id = id;
    l._adottata = true;
    /* Ein frischer Import hebt die alten Ausschlüsse auf: wer die
       Lektion heute wieder nimmt, will sie wieder haben — mit
       allen Karten und Übungen, die sie trägt. Der Verschluss
       bleibt nur für Lektionen, die niemand neu nimmt. */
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
  if (lez.length) { Q.speichereZustand(); Q.assorbiLektionen(); }
  else if (errCb) errCb(esito.errore);
  if (esito.errore && Q.notifica) Q.notifica(esito.errore, "Import fehlgeschlagen");
  return esito;
};

/* Das Entfernen nimmt die Lektion und alles mit, was sie
   geschaffen hat: ihre Karten und ihre Übungen verlassen die
   Fortschritte. Die Lektion selbst bleibt nicht gesperrt: eine
   erneute Datei nimmt sie wieder auf. */
Q.rimuoviAdoptierte = function (id) {
  var l = Q.stato.lezioniAdottate ? Q.stato.lezioniAdottate[id] : null;
  if (l) {
    Object.keys(Q.stato.carte).forEach(function (k) {
      if (Q.stato.carte[k].lezione === l.titolo) delete Q.stato.carte[k];
    });
    (l.esercizi || []).forEach(function (e) {
      if (e && e.domanda) delete Q.stato.esercizi[e.domanda];
    });
  }
  if (Q.stato.lezioniAdottate) delete Q.stato.lezioniAdottate[id];
  Q.speichereZustand();
  Q.assorbiLektionen();
};

/* Unter http(s) wird die Datei mit fetch gelesen und strict
   extrahiert: kein script-Tag, der Inhalt wird nie ausgeführt.
   Nur auf file:// (fetch vom Browser gesperrt) bleibt das alte
   Laden per script-Tag, das dort der einzige Weg ist, eine
   lokale Datei zu lesen. */
Q.leggiLektion = function (src, ok, err) {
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

Q.caricaLektionen = function (fatto) {
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var noto = 0;
  try { noto = parseInt(localStorage.getItem("notizbuch-max-lektion") || "0", 10) || 0; } catch (e) {}
  if (noto > Q.maxLektionNum) Q.maxLektionNum = noto;
  var num = 1, mancate = 0;
  function passo() {
    /* Über die schon bekannte Nummer hinaus genügt ein einziger
       leerer Versuch: fehlt die Datei, ist die Liste zu Ende. */
    if (num > 99 || mancate >= 3 || (mancate >= 1 && noto > 0 && num > noto)) {
      try { localStorage.setItem("notizbuch-max-lektion", String(Q.maxLektionNum || 0)); } catch (e) {}
      Q.assorbiLektionen();
      /* Keine echten Lektionen (weder in lektionen/ noch übernommen)?
         Dann brauchen wir die Beispiele, und erst dann. */
      if (Q.LEZIONI.length) { fatto(); return; }
      Q.caricaBeispiele(fatto);
      return;
    }
    var nome = "lektion-" + pad(num) + ".js";
    var prima = (window.LEZIONI || []).length;
    Q.leggiLektion("lektionen/" + nome, function () {
      var dopo = (window.LEZIONI || []).length;
      if (dopo > prima) {
        mancate = 0;
        Q.maxLektionNum = num;
        Q.diagnostica.push(nome + ": geladen");
      } else {
        mancate++;
        Q.diagnostica.push(nome + ": Datei gelesen, aber keine gültige Lektion darin");
      }
      Q.assorbiLektionen();
      num++; passo();
    }, function () {
      mancate++;
      Q.diagnostica.push(nome + ": nicht gefunden");
      num++; passo();
    });
  }
  passo();
};

/* Die Beispiele: demonstrative Lektionen im Ordner beispiele/,
   nur geladen, wenn es sonst nichts gibt. Diese rücken die höchste
   Lektionsnummer nicht, so rutschen die durch den Import
   heruntergeladenen Dateien nicht. */
Q.caricaBeispiele = function (fatto) {
  var num = 1, mancate = 0;
  function passo() {
    if (num > 99 || mancate >= 3) { Q.assorbiLektionen(); fatto(); return; }
    var nome = "beispiel-" + (num < 10 ? "0" : "") + num + ".js";
    var prima = (window.LEZIONI || []).length;
    Q.leggiLektion("beispiele/" + nome, function () {
      var dopo = (window.LEZIONI || []).length;
      if (dopo > prima) {
        mancate = 0; Q.diagnostica.push(nome + ": Beispiel geladen");
        (window.LEZIONI || []).slice(prima).forEach(function (l) { l.esempio = true; });
      }
      else { mancate++; Q.diagnostica.push(nome + ": Datei gelesen, aber keine gültige Lektion darin"); }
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

/* ---------- Karten ---------- */
Q.fuegeKartenHinzu = function (lezione) {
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
  Q.speichereZustand();
  return aggiunte;
};

/* ---------- Backup ---------- */
Q.exportiereBackup = function () {
  try {
    var blob = new Blob([JSON.stringify(Q.stato, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "notizbuch-backup.json";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    Q.stato.lezioniDaBackup = 0;
    Q.speichereZustand();
  } catch (e) { alert("Herunterladen ist hier nicht möglich: benutze „Reservetext kopieren“."); }
};
Q.scaricaTesto = function (nomeFile, testo) {
  var aiuto = function () {
    try {
      var blob = new Blob([testo], { type: "text/plain" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = nomeFile;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) { alert("Herunterladen ist hier nicht möglich: kopiere den Text von Hand."); }
  };
  /* Wo der Browser es erlaubt (Chrome, Edge), öffnet sich das
     Fenster „Speichern unter“, wo du willst: lektionen/ wird einmal
     gewählt und danach gemerkt. Sonst normaler Download. */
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
Q.importiereBackup = function (testo, errCb) {
  var problemi = [];
  try {
    var s = JSON.parse(testo);
    if (!s || typeof s !== "object" || Array.isArray(s) || !("carte" in s)) throw new Error("bad");
    Object.keys(s.lezioniAdottate || {}).forEach(function (id) {
      Q.lezionePura(s.lezioniAdottate[id]).forEach(function (p) {
        problemi.push("„" + id + "“: " + p);
      });
    });
    if (problemi.length) { if (errCb) errCb(problemi); return false; }
    Q.stato = Q.migra(s);
    Q.speichereZustand();
    return true;
  } catch (e) { if (errCb) errCb(); return false; }
};

/* Eine Lektion, die in ein Backup darf: nur die bekannten Felder,
   in den richtigen Formen. Alles andere — ein unbekanntes Feld,
   ein Flag „html“, eine seltsame Struktur — weist das Backup
   insgesamt zurück: Backups werden nicht geflickt, entweder sie
   sind deine oder sie kommen nicht hinein. */
Q.lezionePura = function (l) {
  if (!l || typeof l !== "object" || Array.isArray(l)) return ["Lektion unlesbar"];
  var p = [];
  var noti = ["id", "titolo", "argomento", "livello", "vocabolario", "grammatica", "esercizi", "_adottata", "esempio"];
  if (typeof l.titolo !== "string" || !l.titolo) p.push("Titel fehlt");
  Object.keys(l).forEach(function (k) {
    if (noti.indexOf(k) === -1) p.push("Feld „" + k + "“ nicht vorgesehen");
  });
  ["vocabolario", "grammatica", "esercizi"].forEach(function (k) {
    if (l[k] !== undefined && !Array.isArray(l[k])) p.push(k + ": ist keine Liste");
  });
  (l.vocabolario || []).forEach(function (v, i) {
    if (!v || typeof v !== "object" || typeof v.it !== "string") { p.push("Wortschatz " + (i + 1) + ": unvollständig"); return; }
    Object.keys(v).forEach(function (k) {
      if (["it", "def", "en", "nota"].indexOf(k) === -1) p.push("Wortschatz " + (i + 1) + ": Feld „" + k + "“ nicht vorgesehen");
    });
  });
  (l.grammatica || []).forEach(function (g, i) {
    if (!g || typeof g !== "object") { p.push("Grammatik " + (i + 1) + ": unvollständig"); return; }
    Object.keys(g).forEach(function (k) {
      if (["titolo", "regola", "esempio"].indexOf(k) === -1) p.push("Grammatik " + (i + 1) + ": Feld „" + k + "“ nicht vorgesehen");
    });
  });
  (l.esercizi || []).forEach(function (e, i) {
    if (!e || typeof e !== "object" || typeof e.domanda !== "string" || typeof e.risposta !== "string") { p.push("Übung " + (i + 1) + ": unvollständig"); return; }
    Object.keys(e).forEach(function (k) {
      if (["tipo", "domanda", "risposta", "opzioni", "pool", "direzione"].indexOf(k) === -1) p.push("Übung " + (i + 1) + ": Feld „" + k + "“ nicht vorgesehen");
    });
    if (e.tipo === "scelta") {
      if (!Array.isArray(e.opzioni)) p.push("Übung " + (i + 1) + ": Optionen fehlen");
      if (e.pool !== undefined && !Array.isArray(e.pool)) p.push("Übung " + (i + 1) + ": pool ungültig");
    }
  });
  return p;
};
