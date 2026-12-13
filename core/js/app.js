/* ============================================================
   Quaderno — engine: navigazione, viste, esercizi, collegamento
   col tutore. Condivisa da tutte le lingue; la lingua arriva dai
   pacchetti (percorso, lessico, testi) e dalle chiavi Q.T.
   ============================================================ */

/* ---------- lingua: le chiavi sono le frasi italiane ----------
   L'engine scrive le frasi in italiano; un pacchetto lingua le
   può sostituire riempiendo Q.DIZIONARIO (chiave italiana →
   traduzione). Chiave senza traduzione? Resta l'italiano: così
   l'app italiana non ha bisogno di nessun dizionario. */
Q.DIZIONARIO = Q.DIZIONARIO || {};
Q.T = function (chiave) { return Q.DIZIONARIO[chiave] || chiave; };

Q.esc = function (s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
};

/* ---------- lessico: le parole delle lezioni, puntinate ----------
   Tutto il vocabolario delle lezioni (Q.lessicoVivo) viene
   avvolte, testo per testo (Q.i, ai punti giusti del codice),
   in un completino che mostra la definizione al passaggio del
   mouse o al tocco. Le lezioni cambiano, il lessico le segue. */
Q._regexLessico = null;
Q._lessicoMappa = null;
Q.regexLessico = function () {
  if (!Q._regexLessico) {
    var parole = Q.lessicoVivo().map(function (e) {
      return e.parola.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+");
    });
    if (!parole.length) return null;
    parole.sort(function (a, b) { return b.length - a.length; });
    Q._regexLessico = new RegExp("(^|[^A-Za-zÀ-ÿ])(" + parole.join("|") + ")(?![A-Za-zÀ-ÿ])", "gi");
  }
  return Q._regexLessico;
};
Q.lessicoMappa = function () {
  if (!Q._lessicoMappa) {
    var m = {};
    Q.lessicoVivo().forEach(function (e) {
      m[String(e.parola).toLowerCase().replace(/\s+/g, " ")] = e.significato;
    });
    Q._lessicoMappa = m;
  }
  return Q._lessicoMappa;
};
Q.significatoDi = function (parola) {
  var s = Q.lessicoMappa()[String(parola).toLowerCase().replace(/\s+/g, " ")];
  return s ? Q.esc(s) : "";
};
/* Q.i(testo): avvolge le parole del lessico in un testo semplice.
   Spezza sui tag e avvolge solo il testo fuori dai completini
   già costruiti: mai dentro i tag, mai due volte la stessa parola. */
Q.i = function (testo) {
  if (!Q.regexLessico()) return String(testo);
  var pezzi = String(testo).split(/(<[^>]*>)/);
  var dentro = 0;
  for (var i = 0; i < pezzi.length; i++) {
    var p = pezzi[i];
    if (p.charAt(0) === "<") {
      if (/^<span class="lessico"/.test(p)) dentro++;
      else if (/^<\/span>/.test(p) && dentro > 0) dentro--;
      continue;
    }
    if (dentro === 0 && p) {
      pezzi[i] = p.replace(Q.regexLessico(), function (m, pre, parola) {
        var sig = Q.significatoDi(parola);
        if (!sig) return m;
        return pre + '<span class="lessico" data-significato="' + sig +
          '" onclick="Q.toccaLessico(this)">' + parola + "</span>";
      });
    }
  }
  return pezzi.join("");
};
Q.toccaLessico = function (el) { el.classList.toggle("aperto"); };

Q.vista = "percorso";
Q.TABS = [
  ["percorso", "Percorso"], ["ripasso", "Ripasso"],
  ["verbi", "Verbi"], ["scopri", "Scopri"], ["strumenti", "Strumenti"]
];

/* ---------- guscio ---------- */
Q.renderNav = function () {
  var n = Q.carteScadenza().length;
  var schede = Q.TABS.map(function (t) {
    var badge = (t[0] === "ripasso" && n) ? " (" + n + ")" : "";
    return '<button class="' + (Q.vista === t[0] ? "active" : "") + '" onclick="Q.vai(\'' + t[0] + '\')">' + t[1] + badge + "</button>";
  }).join("");
  /* Il menu piccolo: livello, difficoltà, registro, risposte.
     Un div invece di un button, perché gli stili dei temi per i
     bottoni del nav non ci entrino. Due tratti laterali uguali con
     un auto-margin tengono le schede al centro esatto; l'ingranaggio
     resta nel flusso. */
  document.getElementById("nav").innerHTML =
    '<span aria-hidden="true" style="flex:0 0 44px;margin-left:auto"></span>' + schede +
    '<span id="ingranaggio-huelle" style="position:relative;display:inline-block;flex:0 0 44px;margin-right:auto;box-sizing:border-box">' +
    '<div role="button" tabindex="0" aria-expanded="' + (Q.menuOffen ? "true" : "false") + '"' +
    ' title="Impostazioni: livello, difficoltà, registro, risposte"' +
    ' onclick="Q.menUmschalten()" style="cursor:pointer;width:44px;box-sizing:border-box;padding:10px 0 8px;text-align:center;font-size:23px;line-height:1;color:' +
    (Q.menuOffen ? "var(--ink)" : "var(--muted)") + '">⚙</div>' +
    (Q.menuOffen ? Q.menUInhalt() : "") + "</span>";
};

/* Clic altrove: il menu si chiude da sé. I clic su nodi tolti dal
   rendering (per esempio l'ingranaggio stesso, il cui onclick
   ricostruisce il nav) non contano come «fuori». */
document.addEventListener("click", function (e) {
  if (!Q.menuOffen) return;
  if (!e.target || (document.contains && !document.contains(e.target))) return;
  var huelle = document.getElementById("ingranaggio-huelle");
  if (huelle && !huelle.contains(e.target)) { Q.menuOffen = false; if (Q.render) Q.render(); }
});

/* ---------- impostazioni del tutore, dentro l'ingranaggio ----------
   Servono tutte al blocco per il tutore: il livello decide il
   CEFR, la difficoltà il carattere, il registro la lingua chiesta
   a me, e le risposte dicono quanto dura la lezione. */
Q.menuOffen = false;
Q.menUmschalten = function () { Q.menuOffen = !Q.menuOffen; if (Q.render) Q.render(); };

Q.NIVEAUS = ["A1", "A2", "B1", "B2", "C1", "C2"];
Q.niveau = function () {
  try { return localStorage.getItem("quaderno-niveau") || "B2"; } catch (e) { return "B2"; }
};
Q.waehleNiveau = function (nv) {
  try { if (Q.NIVEAUS.indexOf(nv) >= 0) localStorage.setItem("quaderno-niveau", nv); } catch (e) {}
  if (Q.render) Q.render();
};

/* Difficoltà: il carattere del tutore, dal piano alla sfida. */
Q.SCHWIERIGKEITEN = [
  { id: "facile",   nome: "Facile",   kurz: "Ti aiuta con pazienza." },
  { id: "media",    nome: "Media",    kurz: "Aiuta e stimola." },
  { id: "difficile", nome: "Difficile", kurz: "Chiede precisione, corregge tutto." }
];
Q.schwierigkeit = function () {
  try { return localStorage.getItem("quaderno-schwierigkeit") || "media"; }
  catch (e) { return "media"; }
};
Q.waehleSchwierigkeit = function (id) {
  try {
    if (Q.SCHWIERIGKEITEN.some(function (s) { return s.id === id; })) localStorage.setItem("quaderno-schwierigkeit", id);
    else localStorage.removeItem("quaderno-schwierigkeit");
  } catch (e) {}
  if (Q.render) Q.render();
};

/* Varietà: la tinta regionale dell'italiano che il tutore usa e
   mette negli esempi. Di default l'italiano comune, senza tinte. */
Q.VARIETA = [
  { id: "standard", nome: "Standard", kurz: "l'italiano comune, senza tinte locali" },
  { id: "nord",     nome: "Nord",     kurz: "tinta dell'italiano regionale settentrionale" },
  { id: "centro",   nome: "Centro",   kurz: "tinta dell'italiano regionale centrale" },
  { id: "sud",      nome: "Sud",      kurz: "tinta dell'italiano regionale meridionale" }
];
Q.varieta = function () {
  try { return localStorage.getItem("quaderno-varieta") || "standard"; } catch (e) { return "standard"; }
};
Q.waehleVarieta = function (id) {
  try { if (Q.VARIETA.some(function (v) { return v.id === id; })) localStorage.setItem("quaderno-varieta", id); } catch (e) {}
  if (Q.render) Q.render();
};

/* Registro: come parla il tutore e cosa pretende da me. Dal basso
   verso l'alto. */
Q.REGISTER = [
  { id: "quotidiano", nome: "Quotidiano", kurz: "di chi parla, ogni giorno" },
  { id: "normale",    nome: "Normale",    kurz: "lo standard di scritto e parlato" },
  { id: "accademico", nome: "Accademico", kurz: "alto e preciso" }
];
Q.registro = function () {
  try { return localStorage.getItem("quaderno-registro") || "normale"; } catch (e) { return "normale"; }
};
Q.waehleRegistro = function (id) {
  try { if (Q.REGISTER.some(function (r) { return r.id === id; })) localStorage.setItem("quaderno-registro", id); } catch (e) {}
  if (Q.render) Q.render();
};

/* Risposte per lezione: dopo altrettante risposte mie arriva il
   blocco. Contate esatte, dette alla lettera nel blocco del tutore. */
Q.tempo = function () {
  try {
    var t = parseInt(localStorage.getItem("quaderno-tempo"), 10);
    return t >= 1 && t <= 6 ? t : 2;
  } catch (e) { return 2; }
};
Q.waehleTempo = function (valore) {
  var t = parseInt(valore, 10);
  if (!(t >= 1 && t <= 6)) t = 2;
  try { localStorage.setItem("quaderno-tempo", String(t)); } catch (e) {}
  if (Q.render) Q.render();
};
/* Le frecce accanto al numero: bersaglio grande, restano in 1–6. */
Q.tempoSchritt = function (d) { Q.waehleTempo(Q.tempo() + d); };

Q.menUInhalt = function () {
  var nivel = Q.niveau();
  var chips = Q.NIVEAUS.map(function (nv) {
    var a = nv === nivel;
    return '<div role="button" tabindex="0" onclick="Q.waehleNiveau(\'' + nv + '\')" style="cursor:pointer;text-align:center;padding:6px 0;' +
      'border:1px solid ' + (a ? "var(--accent)" : "var(--line)") + ';border-radius:8px;' +
      'background:' + (a ? "var(--accent)" : "transparent") + ';color:' + (a ? "var(--accent-ink)" : "var(--ink)") +
      ';font-weight:600;font-size:13px">' + nv + "</div>";
  }).join("");
  var registri = Q.REGISTER.map(function (r) {
    var a = r.id === Q.registro();
    return '<div role="button" tabindex="0" title="' + Q.esc(r.kurz) + '" onclick="Q.waehleRegistro(\'' + r.id + '\')" style="cursor:pointer;text-align:center;padding:6px 0;' +
      'border:1px solid ' + (a ? "var(--accent)" : "var(--line)") + ';border-radius:8px;' +
      'background:' + (a ? "var(--accent)" : "transparent") + ';color:' + (a ? "var(--accent-ink)" : "var(--ink)") +
      ';font-weight:600;font-size:12px">' + Q.esc(r.nome) + "</div>";
  }).join("");
  var varieta = Q.VARIETA.map(function (v) {
    var a = v.id === Q.varieta();
    return '<div role="button" tabindex="0" title="' + Q.esc(v.kurz) + '" onclick="Q.waehleVarieta(\'' + v.id + '\')" style="cursor:pointer;text-align:center;padding:6px 0;' +
      'border:1px solid ' + (a ? "var(--accent)" : "var(--line)") + ';border-radius:8px;' +
      'background:' + (a ? "var(--accent)" : "transparent") + ';color:' + (a ? "var(--accent-ink)" : "var(--ink)") +
      ';font-weight:600;font-size:12.5px">' + Q.esc(v.nome) + "</div>";
  }).join("");
  var diff = Q.SCHWIERIGKEITEN.map(function (sv) {
    var a = sv.id === Q.schwierigkeit();
    return '<div role="button" tabindex="0" onclick="Q.waehleSchwierigkeit(\'' + sv.id + '\')" style="cursor:pointer;padding:8px 10px;' +
      'border:1px solid ' + (a ? "var(--accent)" : "var(--line)") + ';border-radius:10px;margin-top:6px;' +
      (a ? "background:var(--accent);" : "") + 'color:' + (a ? "var(--accent-ink)" : "var(--ink)") + '">' +
      '<div style="font-weight:700;font-size:13.5px">' + Q.esc(sv.nome) + "</div>" +
      '<div style="font-size:12px;opacity:.8">' + Q.esc(sv.kurz) + "</div></div>";
  }).join("");
  return '<div style="position:absolute;top:calc(100% - 8px);right:0;z-index:90;background:var(--card);color:var(--ink);' +
    'border:1px solid var(--line);border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.28);padding:14px;min-width:230px">' +
    '<div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em">Livello</div>' +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px">' + chips + "</div>" +
    '<div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-top:14px">Difficoltà del tutore</div>' +
    diff +
    '<div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-top:14px">Registro</div>' +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px">' + registri + "</div>" +
    '<div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-top:14px">Varietà</div>' +
    '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:8px">' + varieta + "</div>" +
    '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px">' +
      '<div><div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em">Risposte per lezione</div>' +
      '<div style="font-size:12px;opacity:.8">le mie risposte, poi arriva il blocco</div></div>' +
      '<div style="display:flex;align-items:center;gap:6px">' +
        '<div role="button" tabindex="0" title="Meno" onclick="Q.tempoSchritt(-1)"' +
        ' style="cursor:pointer;width:36px;height:36px;line-height:33px;text-align:center;font-size:21px;font-weight:700;user-select:none;border:1px solid var(--line);border-radius:9px;background:var(--bg-soft);color:var(--ink)">−</div>' +
        '<input type="number" min="1" max="6" step="1" value="' + Q.tempo() + '" onchange="Q.waehleTempo(this.value)"' +
        ' style="width:44px;flex:0 0 44px;padding:7px 2px;border:1px solid var(--line);border-radius:8px;background:transparent;color:var(--ink);font-size:15px;text-align:center;appearance:textfield">' +
        '<div role="button" tabindex="0" title="Più" onclick="Q.tempoSchritt(1)"' +
        ' style="cursor:pointer;width:36px;height:36px;line-height:33px;text-align:center;font-size:21px;font-weight:700;user-select:none;border:1px solid var(--line);border-radius:9px;background:var(--bg-soft);color:var(--ink)">+</div>' +
      "</div>" +
    "</div>" +
    "</div>";
};

Q.vai = function (v) {
  /* Ripasso di nuovo mentre una sessione è in corso: torna alla
     scelta, come "← Indietro". */
  if (v === Q.vista && v === "ripasso" && Q._sess) { Q.annulla(); return; }
  Q.menuOffen = false; Q.vista = v; Q.ui().vista = v; Q.uiSalva(); Q.render(); window.scrollTo(0, 0);
};

/* Le casche che scorrono in dentro (come il blocco per il tutore)
   conservano il loro posto quando un'impostazione ricostruisce la
   pagina: il nuovo albergo sostituisce i nodi, la posizione va
   rimessa a mano. */
Q.salvaScorrimenti = function (radice) {
  var lista = [];
  if (!radice || !radice.querySelectorAll) return lista;
  var tutti = radice.querySelectorAll("*");
  for (var i = 0; i < tutti.length; i++) {
    if (tutti[i].scrollTop > 0) lista.push({ i: i, top: tutti[i].scrollTop });
  }
  return lista;
};
Q.ripristinaScorrimenti = function (radice, lista) {
  if (!radice || !radice.querySelectorAll || !lista || !lista.length) return;
  var tutti = radice.querySelectorAll("*");
  lista.forEach(function (e) { if (tutti[e.i]) tutti[e.i].scrollTop = e.top; });
};

Q.render = function () {
  /* Cliccare un'impostazione ricostruisce la pagina: il salto in
     cima non c'entra — il posto resta dove era. */
  var y = (typeof window.scrollY === "number") ? window.scrollY :
    (document.documentElement ? document.documentElement.scrollTop : 0);
  var app = document.getElementById("app");
  var dentro = Q.salvaScorrimenti(app);
  if (document.body) document.body.setAttribute("data-vista", Q.vista);
  Q.renderNav();
  Q.renderTemi();
  Q.renderNotifiche();
  app.innerHTML = Q.VISTE[Q.vista]();
  Q.ripristinaScorrimenti(document.getElementById("app"), dentro);
  if (y > 0 && typeof window.scrollTo === "function") window.scrollTo(0, y);
  if (Q.vista === "strumenti" && Q._blocco) {
    var ta = document.getElementById("paste-area");
    if (ta && !ta.value) ta.value = Q._blocco;
  }
};

/* ---------- tema: si cambia in Strumenti e resta salvato ----------
   Il ?v=3 sui fogli obbliga il browser a ricaricarli: i vecchi
   CSS restati in cache non devono più arrivare. */
Q.TEMI = [
  { id: "oliva",     nome: "Oliva",     file: "app/styles/oliva.css?v=3",     colore: "#8a9a5b" },
  { id: "carta",     nome: "Carta",     file: "app/style.css?v=3",            colore: "#b98d4f" },
  { id: "caffe",     nome: "Caffè",     file: "app/styles/caffe.css?v=3",     colore: "#a47148" },
  { id: "vespro",    nome: "Vespro",    file: "app/styles/vespro.css?v=3",    colore: "#7d5f96" },
  { id: "lago",      nome: "Lago",      file: "app/styles/lago.css?v=3",      colore: "#6fa89a" },
  { id: "notte",     nome: "Notte",     file: "app/styles/notte.css?v=3",     colore: "#8496c4" },
  { id: "salvia",    nome: "Salvia",    file: "app/styles/salvia.css?v=3",    colore: "#a3b18a" },
  { id: "ruggine",   nome: "Ruggine",   file: "app/styles/ruggine.css?v=3",   colore: "#b86b4a" },
  { id: "abete",     nome: "Abete",     file: "app/styles/abete.css?v=3",     colore: "#6f9973" },
  { id: "carnevale", nome: "Carnevale", file: "app/styles/carnevale.css?v=3", colore: "#ff4fa3" },
  { id: "sakura",    nome: "Sakura",    file: "app/styles/sakura.css?v=3",    colore: "#c2556b" },
  { id: "carbone",   nome: "Carbone",   file: "app/styles/carbone.css?v=3",   colore: "#6e6a61" },
  { id: "ardesia",   nome: "Ardesia",   file: "app/styles/ardesia.css?v=3",   colore: "#7f93ad" },
  { id: "miele",     nome: "Miele",     file: "app/styles/miele.css?v=3",     colore: "#d9a441" }
];
Q.tema = function () {
  try { return localStorage.getItem("quaderno-tema") || "oliva"; } catch (e) { return "oliva"; }
};
Q._temaAttivo = Q._temaAttivo || Q.TEMI[0].id;
Q.applicaTema = function (id) {
  var t = Q.TEMI[0];
  Q.TEMI.forEach(function (x) { if (x.id === id) t = x; });
  var vecchio = document.getElementById("tema-css");
  if (!vecchio) return;
  /* Cambiare l'href sul <link> già caricato è fragile: Firefox a
     volte non spara onload (foglio già in cache) o lo spara prima
     che il foglio valga davvero, e i colori restano quelli di prima
     fino al clic dopo. Si fa nascere un <link> nuovo: ogni browser
     lo carica davvero e ridisegna la pagina al primo clic. */
  var sparito = false;
  var arrivato = function () {
    if (sparito) return;
    sparito = true;
    Q._temaAttivo = id;
    if (Q.render) Q.render();
  };
  var link = document.createElement("link");
  link.id = "tema-css";
  link.rel = "stylesheet";
  /* Il foglio del tema non arriva? (deploy vecchio, file assente,
     cache marcia) Niente pagina senza stili: si torna al tema che
     c'era prima, e la campanella spiega il perché. */
  link.onerror = function () {
    sparito = true;
    link.onerror = null;
    var prima = Q.TEMI.filter(function (x) { return x.id === Q._temaAttivo; })[0] || Q.TEMI[0];
    link.setAttribute("href", prima.file);
    try { localStorage.setItem("quaderno-tema", Q._temaAttivo); } catch (e) {}
    if (Q.notifica) Q.notifica("Il tema non è arrivato: il file non c'è sul sito. Probabilmente basta ripubblicare l'app.");
    if (Q.renderTemi) Q.renderTemi();
  };
  link.onload = function () { link.onload = null; arrivato(); };
  var tentativi = 0;
  (function guarda() {
    if (sparito) return;
    var pronto = false;
    try { pronto = !!(link.sheet && link.sheet.cssRules); } catch (e) { pronto = true; }
    if (pronto) { arrivato(); return; }
    if (++tentativi > 400) return; /* dieci secondi, poi si lascia perdere */
    setTimeout(guarda, 25);
  })();
  link.setAttribute("href", t.file);
  vecchio.parentNode.insertBefore(link, vecchio);
  vecchio.parentNode.removeChild(vecchio);
};
/* Il blocco :root del tema attivo, preso dal foglio caricato:
   serve alle pagine aperte a parte (la lezione in una nuova
   pagina), che altrimenti resterebbero della luce fissa. */
Q.temaRadice = function () {
  try {
    var fogli = document.styleSheets;
    for (var i = 0; i < fogli.length; i++) {
      var regole = fogli[i] && fogli[i].cssRules;
      if (!regole) continue;
      for (var j = 0; j < regole.length; j++) {
        var r = regole[j];
        if (r.selectorText === ":root" && r.cssText.indexOf("--bg") !== -1) return r.cssText;
      }
    }
  } catch (e) {}
  return "";
};
Q.scegliTema = function (id) {
  try {
    localStorage.setItem("quaderno-tema", id);
    /* Tema nuovo, caratteri nuovi: le scelte dagli Strumenti valgono
       solo finché non si clicca un altro tema. */
    Q.SCHRIFT_SLOTS.forEach(function (s) { localStorage.removeItem("quaderno-schrift-" + s.id); });
  } catch (e) {}
  Q.schriftenAnwenden();
  Q.render();
  Q.applicaTema(id);
};
/* Il menu resta aperto dopo la scelta, per paragonare i temi:
   si chiude solo con un clic fuori, come la campanella. */
Q.chiudiTemi = function () {
  if (!Q._menuTemi) return;
  Q._menuTemi = false;
  Q.render();
};

/* Il tema è un pallino solo, accanto al titolo: il colore è del
   tema attivo; un clic apre l'elenco di tutti, che resta aperto
   finché non si clicca fuori. */
Q._menuTemi = false;
Q.toggleMenuTemi = function () {
  Q._menuTemi = !Q._menuTemi;
  Q.render();
};
Q.renderTemi = function () {
  var el = document.getElementById("tema-scelta");
  if (!el) return;
  var corrente = Q.TEMI.filter(function (t) { return t.id === Q.tema(); })[0] || Q.TEMI[0];
  var pallino = function (t, attivo) {
    return '<svg width="15" height="15" viewBox="0 0 15 15">' +
      '<circle cx="7.5" cy="7.5" r="5" fill="' + t.colore + '" stroke="' + (attivo ? "currentColor" : "transparent") + '" stroke-width="1.6"/>' +
      "</svg>";
  };
  var h = '<div style="position:relative;display:flex;align-items:center">' +
    '<button title="Tema: ' + Q.esc(corrente.nome) + '" aria-label="Cambia tema" onclick="Q.toggleMenuTemi()"' +
    ' style="background:none;border:none;padding:2px;cursor:pointer;line-height:0;color:var(--muted)">' +
    pallino(corrente, true) + "</button>";
  if (Q._menuTemi) {
    h += '<div onclick="Q.chiudiTemi()" style="position:fixed;inset:0;z-index:55"></div>';
    h += '<div style="position:absolute;top:calc(100% + 8px);right:0;z-index:60;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:6px;min-width:132px;box-shadow:0 6px 18px rgba(0,0,0,.35)">';
    Q.TEMI.forEach(function (t) {
      var attivo = t.id === Q.tema();
      h += '<div onclick="Q.scegliTema(\'' + t.id + '\')" title="' + Q.esc(t.nome) + '"' +
        ' style="display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:8px;cursor:pointer;font-size:14.5px;white-space:nowrap;color:' +
        (attivo ? "var(--accent)" : "var(--ink)") + ';background:' + (attivo ? "var(--bg-soft)" : "none") + '">' +
        '<svg width="11" height="11" viewBox="0 0 11 11" style="flex:0 0 auto"><circle cx="5.5" cy="5.5" r="4.5" fill="' + t.colore + '"/></svg>' +
        Q.esc(t.nome) + "</div>";
    });
    h += "</div>";
  }
  el.innerHTML = h + "</div>";
};

/* ---------- caratteri: titolo, intestazioni, testo ----------
   Si scelgono negli Strumenti; la scelta sta sopra al tema.
   «Tema» toglie la scelta: allora decide il tema. I font veri e
   propri (OFL, self-hosted) stanno in schriften.css, disponibile in
   ogni tema; @font-face non carica nulla da sé. */
Q.SCHRIFTEN = [
  { id: "standard",    nome: "Tema",         stack: null },
  { id: "georgia",     nome: "Georgia",      stack: "Georgia, serif" },
  { id: "garamond",    nome: "EB Garamond",  stack: '"EB Garamond", Georgia, serif' },
  { id: "cormorant",   nome: "Cormorant",    stack: '"Cormorant", Georgia, serif' },
  { id: "didot",       nome: "Didot",        stack: 'Didot, "Bodoni 72", "Bodoni MT", "Times New Roman", serif' },
  { id: "palatino",    nome: "Palatino",     stack: '"Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif' },
  { id: "charter",     nome: "Charter",      stack: 'Charter, "Bitstream Charter", Cambria, Georgia, serif' },
  { id: "optima",      nome: "Optima",       stack: 'Optima, "Segoe UI", sans-serif' },
  { id: "cinzel",      nome: "Cinzel",       stack: '"Cinzel", Georgia, serif' },
  { id: "staatliches", nome: "Staatliches",  stack: '"Staatliches", Futura, sans-serif' },
  { id: "unifraktur",  nome: "Unifraktur",   stack: '"UnifrakturMaguntia", Georgia, serif' },
  { id: "pirata",      nome: "Pirata One",   stack: '"Pirata One", Georgia, serif' },
  { id: "caveat",      nome: "Caveat",       stack: '"Caveat", "Segoe Print", cursive' },
  { id: "bahnschrift", nome: "Bahnschrift",  stack: 'Bahnschrift, "DIN Alternate", Arial, sans-serif' },
  { id: "futura",      nome: "Futura",       stack: 'Futura, "Century Gothic", "Trebuchet MS", sans-serif' }
];
Q.SCHRIFT_SLOTS = [
  { id: "titolo",      nome: "Titolo",      varName: "--font-titel", fonten: ["standard", "unifraktur", "pirata", "cinzel", "staatliches", "cormorant", "garamond", "caveat", "didot", "bahnschrift"] },
  { id: "intestazioni", nome: "Intestazioni", varName: "--schrift-h", fonten: ["standard", "georgia", "garamond", "cormorant", "cinzel", "didot", "palatino", "optima", "staatliches", "bahnschrift"] },
  { id: "testo",       nome: "Testo",       varName: "--schrift-t",  fonten: ["standard", "georgia", "garamond", "palatino", "charter", "optima", "bahnschrift", "futura"] }
];
Q.schrift = function (slot) {
  try { return localStorage.getItem("quaderno-schrift-" + slot) || ""; } catch (e) { return ""; }
};
Q.schriftenAnwenden = function () {
  if (!document.documentElement || !document.documentElement.style) return;
  var st = document.documentElement.style;
  Q.SCHRIFT_SLOTS.forEach(function (s) {
    var e = Q.SCHRIFTEN.filter(function (f) { return f.id === Q.schrift(s.id); })[0];
    if (e && e.stack) st.setProperty(s.varName, e.stack);
    else st.removeProperty(s.varName);
  });
};
Q.waehleSchrift = function (slot, id) {
  try {
    if (id) localStorage.setItem("quaderno-schrift-" + slot, id);
    else localStorage.removeItem("quaderno-schrift-" + slot);
  } catch (e) {}
  Q.schriftenAnwenden();
  if (Q.render) Q.render();
};

/* ---------- avvisetti: niente popups, solo una campanella ---------- */
Q.notifica = function (testo) {
  Q.stato.notifiche = Q.stato.notifiche || [];
  Q.stato.notifiche.unshift({ t: String(testo), d: Q.oggi() });
  if (Q.stato.notifiche.length > 10) Q.stato.notifiche.length = 10;
  Q.salvaStato();
  Q.renderNotifiche();
};
Q.togliNotifica = function (i) {
  (Q.stato.notifiche || []).splice(i, 1);
  Q.salvaStato();
  Q.render();
};
Q._menuNotifiche = false;
Q.toggleNotifiche = function () {
  if (Q._menuNotifiche === true) return Q.chiudiNotifiche();
  Q._menuNotifiche = true;
  Q.render();
};
/* Chiusura con un filo di dissolvenza: il pannello resta un
   istante con l'animazione, poi esce davvero. */
Q.chiudiNotifiche = function () {
  if (Q._menuNotifiche !== true) return;
  Q._menuNotifiche = "chiusura";
  Q.render();
  setTimeout(function () {
    if (Q._menuNotifiche === "chiusura") { Q._menuNotifiche = false; Q.render(); }
  }, 150);
};
Q.animazioni = function () {
  if (document.getElementById("quaderno-anim")) return;
  var st = document.createElement("style");
  st.id = "quaderno-anim";
  st.textContent = "@keyframes q-vanisce { from { opacity: 1 } to { opacity: 0 } }" +
    "#notifiche > button:first-child:hover { background: var(--bg-soft); }";
  document.head.appendChild(st);
};
Q.renderNotifiche = function () {
  var el = document.getElementById("notifiche");
  if (!el) return;
  var n = (Q.stato.notifiche || []).length + ((Q.stato.lezioniDaBackup || 0) >= 5 ? 1 : 0);
  var aperto = Q._menuNotifiche !== false;
  var inChiusura = Q._menuNotifiche === "chiusura";
  var campanella = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
  var h = '<button title="Avvisi" aria-label="Avvisi" onclick="Q.toggleNotifiche()"' +
    ' style="background:none;border:none;padding:9px;margin:-9px;cursor:pointer;line-height:0;border-radius:10px;color:' +
    (n ? "var(--accent)" : "var(--muted)") + '">' + campanella + "</button>";
  if (n) h += '<span style="font-size:11.5px;color:var(--accent);margin-left:3px">' + n + "</span>";
  if (aperto) {
    /* Un clic fuori dal pannello lo chiude: il velo invisibile sotto
       prende tutto il resto della pagina. */
    h += '<div onclick="Q.chiudiNotifiche()" style="position:fixed;inset:0;z-index:55"></div>';
    var riga = function (testo, idx) {
      return '<div style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;font-size:13.5px;line-height:1.5;color:var(--ink);border-bottom:1px solid var(--line)">' +
        '<span style="flex:1">' + Q.esc(testo) + '</span>' +
        (idx < 0 ? "" : '<button title="Togli" onclick="Q.togliNotifica(' + idx + ')"' +
          ' style="background:none;border:none;color:var(--muted);cursor:pointer;font-size:15px;line-height:1;padding:5px 7px;margin:-4px -6px 0 0;border-radius:8px">✕</button>') +
        "</div>";
    };
    var corpo = "";
    if ((Q.stato.lezioniDaBackup || 0) >= 5) {
      corpo += riga("Sono " + Q.stato.lezioniDaBackup + " le lezioni nuove dall'ultima copia di sicurezza: salvala quando puoi.", -1);
    }
    (Q.stato.notifiche || []).forEach(function (a, i) { corpo += riga(a.t, i); });
    h += '<div style="position:absolute;top:calc(100% + 8px);right:0;z-index:60;background:var(--bg-soft);border:1px solid var(--line);border-radius:12px;padding:10px 12px;min-width:250px;max-width:300px;box-shadow:0 6px 18px rgba(0,0,0,.35);text-align:left' +
      (inChiusura ? ';animation:q-vanisce .14s ease-out forwards;pointer-events:none' : "") + '">' +
      (corpo || '<div style="font-size:13.5px;color:var(--muted);padding:4px 0">Tutto a posto.</div>') +
      "</div>";
  }
  el.innerHTML = h;
};

/* ---------- percorso (home) ---------- */
Q.ripassatePerLezione = function (titolo) {
  var n = 0;
  Object.keys(Q.stato.carte).forEach(function (k) {
    var c = Q.stato.carte[k];
    if (c.lezione === titolo) n += (c.giuste != null ? c.giuste : (c.ripetizioni || 0));
  });
  return n;
};

/* stato leggero di interfaccia: categorie aperte, lezione aperta. */
Q._ui = null;
Q.ui = function () {
  if (!Q._ui) {
    try { Q._ui = JSON.parse(localStorage.getItem("quaderno-ui") || "{}"); } catch (e) { Q._ui = {}; }
    if (!Q._ui.v || Q._ui.v < 3) {
      Q._ui.v = 3;
      if (!Q._ui.cat) Q._ui.cat = { grammatica: true, cultura: true, scienza: true, vivo: true };
      Q._ui.note = {};
    }
    if (!Q._ui.cat) Q._ui.cat = { grammatica: true, cultura: true, scienza: true, vivo: true };
    if (typeof Q._ui.aperta !== "string") Q._ui.aperta = "";
  }
  return Q._ui;
};
Q.uiSalva = function () { try { localStorage.setItem("quaderno-ui", JSON.stringify(Q._ui)); } catch (e) {} };
Q.toggleApri = function (chiave) {
  Q.ui().aperta = (Q.ui().aperta === chiave) ? "" : chiave;
  Q.uiSalva(); Q.render();
};
/* Il mondo di argomenti scelto: resta memorizzato, come le note. */
Q.pfadTab = function () {
  var t = Q.ui().pfadTab;
  return Q.CATEGORIE.some(function (c) { return c.id === t; }) ? t : (Q.CATEGORIE[0] || {}).id;
};
Q.waehlePfadTab = function (id) { Q.ui().pfadTab = id; Q.uiSalva(); Q.render(); };
/* Le note iniziano chiuse: si apre la categoria che serve, e
   "Espandi tutto" le mostra tutte. Con tutto aperto, il bottone
   resta colorato e un altro clic richiude tutto. */
Q.categorieConNote = function () {
  var cats = {};
  Q.LEZIONI.forEach(function (l) {
    if (!(l.grammatica || []).length) return;
    var cat = "altro";
    for (var i = 0; i < Q.PERCORSO.length; i++) {
      if (Q.PERCORSO[i].chiave === l.argomento) { cat = Q.PERCORSO[i].cat; break; }
    }
    cats[cat] = true;
  });
  return Object.keys(cats);
};
Q.tutteNoteAperte = function () {
  var cats = Q.categorieConNote();
  return cats.length > 0 && cats.every(function (id) { return Q.notaAperta(id); });
};
Q.notaAperta = function (id) {
  var u = Q.ui();
  return !!(u.note && u.note[id] === true);
};
Q.toggleNotaCat = function (id) {
  var u = Q.ui();
  u.note = u.note || {};
  u.note[id] = !Q.notaAperta(id);
  Q.uiSalva(); Q.render();
};
Q.espandiNote = function () {
  var u = Q.ui();
  u.note = u.note || {};
  var apri = !Q.tutteNoteAperte();
  Q.CATEGORIE.forEach(function (c) { u.note[c.id] = apri; });
  Q.uiSalva(); Q.render();
};

/* I gruppi dentro Grammatica: partizionano gli argomenti e
   partono chiusi; la categoria, invece, parte aperta. "Espandi
   tutto" ha lo stesso comportamento delle note: colorato quando
   tutto è aperto, e il clic successivo richiude. */
Q.gruppoAperto = function (id) {
  var u = Q.ui();
  return !!(u.gruppi && u.gruppi[id] === true);
};
Q.toggleGruppo = function (id) {
  var u = Q.ui();
  u.gruppi = u.gruppi || {};
  u.gruppi[id] = !Q.gruppoAperto(id);
  Q.uiSalva(); Q.render();
};
Q.tuttiGruppiAperti = function (catId) {
  var gruppi = Q.gruppiDi(catId);
  return !gruppi || gruppi.every(function (g) { return Q.gruppoAperto(g.id); });
};
Q.espandiGruppi = function (catId) {
  var gruppi = Q.gruppiDi(catId);
  if (!gruppi) return;
  var u = Q.ui();
  u.gruppi = u.gruppi || {};
  var apri = !Q.tuttiGruppiAperti(catId);
  gruppi.forEach(function (g) { u.gruppi[g.id] = apri; });
  if (apri) u.cat[catId] = true;
  Q.uiSalva(); Q.render();
};

/* Come un argomento diventa "fatto": non più per autodichiarazione,
   ma per lavoro accumulato. Ogni lezione dell'argomento è una rata
   e versa tutto quello che ha, anche se è leggera: le lezioni
   coesistono e si sommano; quando la quota è piena l'argomento è
   fatto — e resta fatto finché il lavoro che l'ha fatto c'è. */
Q.QUOTA = { parole: 20, regole: 3, esercizi: 15 };

/* Ogni esercizio della lezione conta verso la quota, tranne
   quelli eliminati: a scelta o no, scritto o no. */
Q.esercizioValido = function (e) {
  return e && !Q.esercizioNascosto(e.domanda);
};

Q.accumulo = function (chiave) {
  var a = { lezioni: 0, parole: 0, regole: 0, esercizi: 0 };
  Q.LEZIONI.forEach(function (l) {
    if (l.argomento !== chiave || Q.lezioneNascosta(l.titolo) || Q.lezioneEsempio(l)) return;
    a.lezioni++;
    a.parole += (l.vocabolario || []).length;
    a.regole += (l.grammatica || []).length;
    a.esercizi += (l.esercizi || []).filter(Q.esercizioValido).length;
  });
  return a;
};

/* Quanto manca, pezzo per pezzo: serve al percorso, alla lezione
   e al blocco per il tutore, che così sa dove puntare la lezione
   nuova. */
Q.mancaAllaQuota = function (chiave) {
  var a = Q.accumulo(chiave);
  return {
    parole: Math.max(0, Q.QUOTA.parole - a.parole),
    regole: Math.max(0, Q.QUOTA.regole - a.regole),
    esercizi: Math.max(0, Q.QUOTA.esercizi - a.esercizi)
  };
};
Q.quotaRaggiunta = function (chiave) {
  var a = Q.accumulo(chiave);
  return a.parole >= Q.QUOTA.parole && a.regole >= Q.QUOTA.regole && a.esercizi >= Q.QUOTA.esercizi;
};

/* Lezione e argomento portano spesso lo stesso titolo, e due
   volte di fila nella stessa riga pesano. */
Q.stessoTitolo = function (a, b) {
  var n = function (t) { return String(t || "").toLowerCase().replace(/[^a-zà-ú0-9]/g, ""); };
  return n(a) === n(b);
};

/* Le lezioni vere dell'argomento, in ordine di arrivo: nessuna
   nasconde le altre, ognuna aggiunge la sua parte alla quota. */
Q.lezioniDiArgomento = function (chiave) {
  return Q.LEZIONI.filter(function (l) { return l.argomento === chiave && !Q.lezioneNascosta(l.titolo); });
};

/* Un argomento segnato a mano tempo fa scade da solo dopo sei mesi;
   il fatto da quota no: resta finché c'è il lavoro. */
Q.OTTOMESI = 183 * 24 * 3600 * 1000;
Q.isFatto = function (chiave) {
  if (Q.quotaRaggiunta(chiave)) return true;
  var v = Q.stato.lezioniViste[chiave];
  if (!v) return false;
  var ts = typeof v === "number" ? v : parseInt(v, 10);
  return (Date.now() - ts) < Q.OTTOMESI;
};
Q.dataFatto = function (chiave) {
  if (Q.quotaRaggiunta(chiave)) {
    Q.stato.quotaFatto = Q.stato.quotaFatto || {};
    if (!Q.stato.quotaFatto[chiave]) { Q.stato.quotaFatto[chiave] = Date.now(); Q.salvaStato(); }
    return new Date(Q.stato.quotaFatto[chiave]).toLocaleDateString("it-IT");
  }
  var v = Q.stato.lezioniViste[chiave];
  if (!v) return "";
  return new Date(typeof v === "number" ? v : parseInt(v, 10)).toLocaleDateString("it-IT");
};

Q.viewPercorso = function () {
  var tot = Object.keys(Q.stato.carte).length;

  var noStore = Q.storageOK ? "" :
    '<div class="notice"><b>Attenzione:</b> ' + Q.i("i progressi qui si perdono: salva una copia in <b>Strumenti</b> e rimettila al ritorno.") + "</div>";
  var noLezioni = Q.LEZIONI.length ? "" :
    '<div class="notice"><b>' + Q.i("Nessun file lezione trovato.") + '</b> La cartella <b>lezioni/</b> deve stare accanto a index.html e contenere file chiamati lezione-01.js, lezione-02.js, … ' +
    Q.i("Oppure trascina qui i file delle lezioni: restano nei tuoi progressi.") +
    (Q.diagnostica.length ? '<span class="hint">Dettaglio tentativi: ' + Q.esc(Q.diagnostica.join(" · ")) + "</span>" : "") +
    "</div>";

  var avviso = "";
  if (Q._avviso) {
    avviso = '<div class="notice ok">' + Q.esc(Q._avviso) + "</div>";
    Q._avviso = "";
  }

  var benvenuto = "";
  if (!tot) {
    benvenuto = '<div class="card"><h3>Benvenuto</h3>' +
      '<div class="session-lesson"><b>1.</b> ' + Q.i("Clicca un argomento per copiare il blocco per il tutore.") + "</div>" +
      '<div class="session-lesson"><b>2.</b> ' + Q.i("Incolla la lezione del tutore in <b>Strumenti</b> e premi <b>Importa la lezione</b>.") + "</div>" +
      '<div class="session-lesson"><b>3.</b> ' + Q.i("Ogni giorno: <b>Ripasso</b>.") + "</div>" +
      "</div>";
  }

  var html = avviso + noStore + noLezioni + benvenuto;

  /* Il percorso è un libro vero: copertina di pelle con cornice
     incisa, due pagine divise dalla gola (l'ombra al centro), i
     bordi dei fogli impilati sotto, le testatine in maiuscoletto e
     il filo di pagina in fondo. Le categorie sono i segnalibri
     nastro: sporgono dalla copertina, hanno la punta a V tagliata
     in fondo e la sfumatura della stoffa; quello scelto scende di
     più e si colora. A sinistra l'indice della categoria, a destra
     il capitolo aperto; finché non si sceglie niente, a destra c'è
     il tassello ex libris. Nessun titolo sopra: i segnalibri già
     dicono che cosa c'è nel libro. */
  var griffe = "";
  Q.CATEGORIE.forEach(function (c2) {
    var attiva = c2.id === Q.pfadTab();
    var n = Q.PERCORSO.filter(function (r) { return r.cat === c2.id; }).length;
    griffe += '<button type="button" role="tab" aria-selected="' + attiva + '" data-tip="' + Q.esc(c2.titolo) + '"' +
      ' onclick="Q.waehlePfadTab(\'' + c2.id + '\')"' +
      ' style="display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;' +
      'font-family:inherit;font-weight:600;font-size:16px;text-align:center;width:126px;height:150px;box-sizing:border-box;' +
      'padding:' + (attiva ? "32px 10px 44px" : "15px 8px 56px") + ';cursor:pointer;border:none;' +
      'margin-top:' + (attiva ? "-42px" : "-32px") + ';align-self:flex-start;' +
      'position:relative;z-index:2;' +
      'clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - 13px),0 100%);' +
      'background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,0) 16%,rgba(0,0,0,0) 72%,rgba(0,0,0,.18)),' +
      'linear-gradient(90deg,rgba(0,0,0,.20),rgba(255,255,255,.10) 22%,rgba(0,0,0,0) 45%,rgba(0,0,0,0) 60%,rgba(255,255,255,.10) 80%,rgba(0,0,0,.20)),' + (attiva ? "var(--accent)" : "var(--card)") + ';"' +
      'color:' + (attiva ? "var(--accent-ink)" : "var(--ink)") + ';">' +
      '<svg viewBox="0 0 18 8" aria-hidden="true" style="position:absolute;top:0;left:50%;transform:translateX(-50%);width:18px;height:8px;pointer-events:none"><path d="M0 0 H18 L9 8 Z" fill="var(--bg)"/></svg>' +
      '<span style="display:inline-flex;width:16px;height:16px">' + (c2.icona || "") + "</span>" +
      '<span style="line-height:1.2">' + Q.esc(c2.titolo) + "</span>" +
      '<span style="font-size:11px;font-weight:400;padding:1px 8px;border-radius:999px;' +
      'background:' + (attiva ? "var(--accent-ink)" : "var(--line)") + ";color:" + (attiva ? "var(--accent)" : "var(--ink)") + ';">' + n + "</span></button>";
  });

  var renderArgomenti = function (lista) {
    var h = "";
    lista.forEach(function (r, i) {
      var ls = Q.lezioniDiArgomento(r.chiave);
      var fatto = Q.isFatto(r.chiave);
      var cls = ls.length ? (fatto ? "done" : "has") : "";
      var badge = fatto ? '<span class="badge">fatto</span>'
                  : (ls.length ? '<span class="badge gold">in corso</span>' : '<span class="badge grey">da fare</span>');
      var fre = ls.length ? '<span class="freccia">' + (Q.ui().aperta === r.chiave ? "▾" : "▸") + "</span>" : "";
      /* numero, freccia e anche lo spazio fra loro aprono le
         lezioni: il clic sta sul contenitore, non sui pezzi */
      var num = '<span class="num">' + (i + 1) + "</span>";
      var meta = "";
      if (ls.length) {
        var a = Q.accumulo(r.chiave);
        var rip = ls.reduce(function (n, x) { return n + Q.ripassatePerLezione(x.titolo); }, 0);
        var vere = ls.filter(function (x) { return !Q.lezioneEsempio(x); });
        meta = '<br><span style="color:var(--muted);font-size:12.5px">';
        if (vere.length === 1 && !Q.stessoTitolo(vere[0].titolo, r.titolo)) meta += Q.esc(vere[0].titolo) + " · ";
        else if (vere.length > 1) meta += vere.length + " lezioni · ";
        if (fatto) {
          meta += a.parole + " parole · " + a.regole + " regole · " + a.esercizi + " esercizi";
        } else {
          meta += "quota: " + a.parole + "/" + Q.QUOTA.parole + " parole · " +
            a.regole + "/" + Q.QUOTA.regole + " regole · " +
            a.esercizi + "/" + Q.QUOTA.esercizi + " esercizi";
        }
        if (rip) meta += " · ripassata " + rip + (rip === 1 ? " volta" : " volte");
        meta += "</span>";
      }
      h += '<div class="roadmap-item ' + cls + '"><div class="numwrap' + (ls.length ?
        ' cliccabile" data-tip="Apri le lezioni sotto" onclick="Q.toggleApri(\'' + Q.esc(r.chiave) + '\')' : "") + '">' +
        num + fre + "</div>" +
        '<div class="t"><b class="lezione-link" data-tip="Fai questa lezione col tutore" onclick="Q.copiaLezione(\'' + Q.esc(r.chiave) + '\', this)">' + Q.esc(r.titolo) + "</b>" + meta + "</div>" + badge + "</div>";
    });
    return h;
  };

  /* Le categorie stanno nei segnalibri in cima; qui solo il
     contenuto della categoria scelta. */
  var cat = Q.CATEGORIE.filter(function (c) { return c.id === Q.pfadTab(); })[0] || Q.CATEGORIE[0];
  var argomenti = Q.PERCORSO.filter(function (r) { return r.cat === cat.id; });
  var gruppi = Q.gruppiDi(cat.id);
  var espandi = "";
  if (gruppi) {
    espandi = '<button class="btn' + (Q.tuttiGruppiAperti(cat.id) ? "" : " ghost") + '" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.espandiGruppi(\'' + cat.id + '\')">Espandi tutto</button>';
  }

  /* Pagina sinistra: l'indice della categoria aperta. */
  var sinistra = '<div class="foglio foglio-sin">' +
    '<div class="testatina"><i></i><span>Quaderno · Percorso</span><i></i></div>' +
    '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 10px">' +
    '<p class="cat-sub" style="margin:0;flex:1 1 220px">' + Q.esc(cat.sotto) + "</p>" +
    espandi + "</div>" +
    (cat.literatur ? '<p class="cat-sub" style="margin:-4px 0 10px;font-size:12.5px;opacity:.85"><b>Letteratura:</b> ' + Q.esc(cat.literatur).replace(/\|/g, " · ") + "</p>" : "");
  if (gruppi) {
    gruppi.forEach(function (g) {
      var dentro = argomenti.filter(function (r) { return r.gruppo === g.id; });
      if (!dentro.length) return;
      var gAp = Q.gruppoAperto(g.id);
      sinistra += '<h5 class="grp-h" onclick="Q.toggleGruppo(\'' + g.id + '\')">' + Q.esc(g.titolo) +
        '<span class="cat-n">' + dentro.length + '</span><span class="cat-fre">' + (gAp ? "▾" : "▸") + "</span></h5>";
      if (gAp) sinistra += renderArgomenti(dentro);
    });
  } else {
    sinistra += renderArgomenti(argomenti);
  }
  sinistra += '<div class="filo-pagina"><i></i><span>❦</span><i></i></div></div>';

  /* Pagina destra: il capitolo aperto, con il titolo da capitolo
     (centrato, col fiorone sotto); finché non si sceglie niente, il
     tassello ex libris tiene il posto. */
  var scelta = null;
  argomenti.forEach(function (r) { if (r.chiave === Q.ui().aperta) scelta = r; });
  var destra = '<div class="foglio foglio-des">' +
    '<div class="testatina"><i></i><span>' + Q.esc(scelta ? scelta.titolo : cat.titolo) + "</span><i></i></div>";
  if (scelta) {
    var ls = Q.lezioniDiArgomento(scelta.chiave);
    destra += '<div class="capo"><h4>' + Q.esc(scelta.titolo) + '</h4><div class="capo-filo">❦</div></div>';
    ls.forEach(function (x, ord) { destra += Q.corpoLezione(x, scelta.chiave, ls.length > 1, ord); });
    if (!ls.length) destra += '<p class="hint" style="margin:6px 0 0">Per questo argomento non c\'è ancora nessuna lezione importata.</p>';
  } else {
    destra += '<div class="tassello"><div class="tassello-orn">❦</div><b>Quaderno</b>' +
      '<p class="hint" style="margin:8px 0 0">' + Q.i("Clicca a sinistra una lezione, per vederne il contenuto qui.") + "</p></div>";
  }
  destra += '<div class="filo-pagina"><i></i><span>❦</span><i></i></div></div>';

  var css =
    ".libro{position:relative}" +
    ".libro-quaderno{position:relative;border-radius:16px;padding:0 16px 20px;" +
    "background:linear-gradient(150deg,rgba(0,0,0,.30),rgba(0,0,0,.12)),linear-gradient(160deg,var(--line),var(--bg-soft));" +
    "box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 -3px 9px rgba(0,0,0,.22),0 14px 34px rgba(0,0,0,.22)}" +
    ".libro-quaderno::before{content:'';position:absolute;inset:6px;border-radius:12px;pointer-events:none;border:1px solid var(--accent);opacity:.5}" +
    ".libro-fogli{position:relative;display:flex;align-items:stretch;background:var(--card);border-radius:3px 9px 9px 3px;" +
    "box-shadow:0 3px 8px rgba(0,0,0,.3),0 14px 34px rgba(0,0,0,.26)}" +
    ".libro-fogli::after{content:'';position:absolute;left:14px;right:14px;bottom:-5px;height:5px;border-radius:0 0 7px 7px;" +
    "background:repeating-linear-gradient(0deg,var(--line) 0 1px,var(--card) 1px 2.5px);opacity:.95}" +
    ".foglio{flex:1 1 0;min-width:0;padding:16px 20px 20px;position:relative}" +
    ".foglio-sin{border-radius:8px 0 0 8px}" +
    ".foglio-des{border-radius:0 8px 8px 0}" +
    ".foglio-sin::after{content:'';position:absolute;top:0;right:0;bottom:0;width:30px;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.13))}" +
    ".foglio-des::before{content:'';position:absolute;top:0;left:0;bottom:0;width:30px;pointer-events:none;background:linear-gradient(270deg,rgba(0,0,0,0),rgba(0,0,0,.13))}" +
    ".cervo{flex:0 0 14px;background:linear-gradient(90deg,rgba(0,0,0,.26),rgba(0,0,0,.07) 45%,rgba(0,0,0,.07) 55%,rgba(0,0,0,.26))}" +
    ".testatina{display:flex;align-items:center;gap:10px;margin:2px 0 12px;color:var(--ink);opacity:.62;font-family:var(--schrift-h,Georgia,serif);font-size:11.5px;letter-spacing:.18em;text-transform:uppercase}" +
    ".testatina i{flex:1;height:1px;background:linear-gradient(90deg,rgba(0,0,0,0),var(--line))}" +
    ".testatina i:last-child{background:linear-gradient(90deg,var(--line),rgba(0,0,0,0))}" +
    ".testatina span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".capo{text-align:center;margin:2px 0 16px}" +
    ".capo h4{margin:0;font-family:var(--schrift-h,Georgia,serif);font-size:21px;font-weight:normal;color:var(--ink)}" +
    ".capo-filo{margin-top:7px;color:var(--accent);font-size:13px}" +
    ".filo-pagina{display:flex;align-items:center;gap:10px;margin-top:16px;color:var(--ink);opacity:.55;font-size:12px;font-family:var(--schrift-h,Georgia,serif)}" +
    ".filo-pagina i{flex:1;height:1px;background:linear-gradient(90deg,rgba(0,0,0,0),var(--line))}" +
    ".filo-pagina i:last-child{background:linear-gradient(90deg,var(--line),rgba(0,0,0,0))}" +
    ".tassello{border:1.5px solid var(--muted);border-radius:8px;padding:26px 18px 22px;margin:26px auto 0;max-width:320px;text-align:center;background:var(--bg-soft);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 3px 10px rgba(0,0,0,.12)}" +
    ".tassello-orn{color:var(--accent);font-size:18px;margin-bottom:6px}" +
    ".tassello b{font-family:var(--schrift-h,Georgia,serif);font-size:20px;font-weight:normal;letter-spacing:.08em;color:var(--ink)}" +
    "@media (max-width:760px){" +
    ".libro-fogli{flex-direction:column}" +
    ".cervo{flex:0 0 10px;background:linear-gradient(180deg,rgba(0,0,0,.17),rgba(0,0,0,.05) 45%,rgba(0,0,0,.05) 55%,rgba(0,0,0,.17))}" +
    ".foglio-sin::after,.foglio-des::before{display:none}" +
    ".foglio{padding:14px 14px 18px}" +
    "}";

  html += '<style>' + css + "</style>";
  html += '<div class="card">';
  html += Q.LEZIONI.length ? "" : '<p class="hint">' + Q.i("Le lezioni aggiunte compariranno nel libro, sotto i loro argomenti.") + "</p>";
  html += '<div class="libro"><div class="libro-quaderno">' +
    '<div role="tablist" style="display:flex;gap:6px;align-items:flex-start;flex-wrap:wrap;row-gap:30px;padding:0 12px">' + griffe + "</div>" +
    '<div class="libro-fogli">' + sinistra + '<div class="cervo" aria-hidden="true"></div>' + destra + "</div>" +
    "</div></div>";
  return html + "</div>";
};

/* La lezione in una pagina tutta sua: pulita, da leggere o
   da stampare, in una scheda a parte. */
Q.apriLezioneNuovaPagina = function (chiave, ordine) {
  var ls = Q.lezioniDiArgomento(chiave);
  var l = ls.length ? ls[ordine || 0] : Q.lezionePerArgomento(chiave);
  if (!l || typeof window.open !== "function") return;
  var w = window.open("", "_blank");
  if (!w) return;
  var arg = "";
  for (var i = 0; i < Q.PERCORSO.length; i++) if (Q.PERCORSO[i].chiave === chiave) { arg = Q.PERCORSO[i].titolo; break; }
  var pb = function (t, sug) {
    return '<button class="parla" data-tip="' + Q.esc(sug || "Ascolta") + '" data-p="' + Q.esc(t) + '" onclick="qt(this)">&#128266;</button>';
  };
  var h = '<!doctype html><html lang="it"><head><meta charset="utf-8"><title>' + Q.esc(l.titolo) + '</title><style>' + Q.temaRadice() +
    'body{font-family:var(--schrift-t, Georgia, serif);max-width:720px;margin:32px auto;padding:0 22px;color:var(--ink,#2a2a24);background:var(--bg,#faf7ef);line-height:1.55}' +
    'h1{font-size:26px;margin:0} .meta{color:var(--muted,#8a8272);font-size:14px;margin:4px 0 0}' +
    'h2{font-size:18px;border-bottom:1px solid var(--line,#d8d2c0);padding-bottom:4px;margin:26px 0 8px}' +
    '.grammar-item{margin:10px 0;overflow-wrap:anywhere;hyphens:auto} .example{color:var(--muted,#6b6455);font-style:italic}' +
    '.vocab-row{display:flex;gap:14px;border-bottom:1px dotted var(--line,#d8d2c0);padding:6px 0}' +
    '.vocab-row .it{flex:0 0 170px;min-width:0;font-weight:700;overflow-wrap:anywhere;hyphens:auto} .vocab-row .testo{flex:1;min-width:0;overflow-wrap:anywhere;hyphens:auto} .vocab-row .def{display:block} .vocab-row .note{display:block;color:var(--muted,#8a8272);font-size:13px}' +
    '.parla{background:none;border:none;cursor:pointer;color:var(--muted,#8a8272);font-size:14px;padding:0 2px;line-height:1;vertical-align:middle;margin-right:5px}' +
    '.ex{margin:10px 0} .ex .q{margin-bottom:2px} .ex .ops{margin:4px 0 0}' +
    '.op{display:inline-block;border:1px solid var(--line,#b9b2a0);border-radius:8px;padding:2px 9px;margin:3px 4px 0 0;font-size:14px;background:none;cursor:pointer;font-family:var(--schrift-t, Georgia, serif);color:var(--ink,#2a2a24)}' +
    '.op.giusta{border-color:var(--verde,#5f7d43);color:var(--verde,#3f5c28);font-weight:600} .op.sbagliata{border-color:var(--rosso,#b04a3a);color:var(--rosso,#b04a3a)}' +
    '.op.spenta{opacity:.45;cursor:default} .escount{color:var(--muted,#8a8272);font-size:14px;margin:4px 0 8px}' +
    '</style></head><body>' +
    '<h1>' + Q.esc(l.titolo) + '</h1><p class="meta">' + Q.esc(arg) + "</p>";
  if (l.grammatica && l.grammatica.length) {
    h += "<h2>Grammatica</h2>";
    l.grammatica.forEach(function (g) {
      h += '<div class="grammar-item"><b>' + Q.esc(g.titolo) + '</b><div class="example">' + pb(g.regola, "Ascolta la regola") + Q.i(Q.esc(g.regola)) +
        (g.esempio ? "</div><div>" + pb(g.esempio, "Ascolta l'esempio") + Q.i(Q.esc(g.esempio)) : "") + "</div></div>";
    });
  }
  if (l.vocabolario && l.vocabolario.length) {
    h += "<h2>Vocabolario</h2>";
    l.vocabolario.forEach(function (v) {
      h += '<div class="vocab-row"><span class="it">' + pb(v.it, "Ascolta la parola") + Q.esc(v.it) +
        '</span><span class="testo"><span class="def">' + pb(v.def || v.en, "Ascolta la definizione") + Q.i(Q.esc(v.def || v.en)) + "</span>" +
        (v.nota ? '<span class="note">' + Q.esc(v.nota) + "</span>" : "") + "</span></div>";
    });
  }
  var esercizi = (l.esercizi || []).filter(function (e) { return e.tipo === "scelta"; });
  if (esercizi.length) {
    h += "<h2>Esercizi</h2>" + '<p class="escount" id="escount">Risolti 0 su ' + esercizi.length + "</p>";
    esercizi.forEach(function (e, ei) {
      var detto = Q.dettoPuro(e.domanda);
      h += '<div class="ex"><div class="q">' + pb(detto, "Ascolta la frase") + (e.html ? e.domanda : Q.esc(e.domanda)) + "</div>" +
        '<div class="ops">' + Q.mescola((e.opzioni || []).slice()).map(function (o) {
          return '<button type="button" class="op"' + (o === e.risposta ? ' data-giusta="1"' : "") + ' onclick="qp(this)">' + Q.esc(o) + "</button>";
        }).join("") + "</div></div>";
    });
  }
  h += "<scr" + "ipt>" +
    "var ok=0,tot=" + esercizi.length + ";" +
    "function qp(b){var ex=b.closest('.ex');if(!ex||ex.dataset.fatto)return;" +
    "if(b.dataset.giusta){ex.dataset.fatto='1';b.classList.add('giusta');" +
    "Array.prototype.forEach.call(ex.querySelectorAll('.op'),function(o){o.disabled=true;if(o!==b)o.classList.add('spenta');});" +
    "ok++;document.getElementById('escount').textContent='Risolti '+ok+' su '+tot+(ok===tot?' \u2014 tutti giusti.':'');}" +
    "else{b.classList.add('sbagliata');setTimeout(function(){b.classList.remove('sbagliata');},900);}}" +
    "function qt(b){try{var u=new SpeechSynthesisUtterance(b.dataset.p);u.lang='it-IT';speechSynthesis.speak(u);}catch(e){}}" +
    "</scr" + "ipt>" +
    "</body></html>";
  w.document.write(h);
  w.document.close();
};

/* Il salto: con dolcezza alla sezione scelta della lezione. */
Q.springeZu = function (id) {
  var el = (typeof document !== "undefined") ? document.getElementById(id) : null;
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

Q.corpoLezione = function (l, chiave, multipla, ordine) {
  var sezione = String(chiave || "x").replace(/[^a-zA-Z0-9]+/g, "-") + "-" + (ordine || 0);
  var salto = function (destino, icona, testo) {
    return '<button class="btn ghost" style="font-size:12px;padding:3px 10px;margin:0;display:inline-flex;align-items:center;gap:6px" onclick="Q.springeZu(\'' + destino + '\')">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + icona + "</svg>" + testo + "</button>";
  };
  var salti = '<div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0 0 6px">' +
    '<span style="color:var(--muted);font-size:12.5px">Vai a:</span>' +
    (l.grammatica && l.grammatica.length ? salto("lp-g-" + sezione, '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>', "Grammatica") : "") +
    (l.vocabolario && l.vocabolario.length ? salto("lp-w-" + sezione, '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6"/>', "Vocabolario") : "") +
    ((l.esercizi || []).some(function (e) { return e.tipo === "scelta" && !Q.esercizioNascosto(e.domanda); })
      ? salto("lp-u-" + sezione, '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>', "Esercizi") : "") +
    "</div>";
  var h = '<div style="padding:10px 0">' +
    (multipla ? '<p style="font-weight:700;margin:8px 0 2px">' + Q.esc(l.titolo) + "</p>" : "") +
    '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:space-between;margin-bottom:2px">' + salti +
    '<button class="btn ghost" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.apriLezioneNuovaPagina(\'' + Q.esc(chiave) + '\', ' + (ordine || 0) + ')">Apri in una nuova pagina</button></div>';
  if (l.grammatica && l.grammatica.length) {
    h += '<h4 id="lp-g-' + sezione + '" style="font-family:var(--schrift-h, Georgia, serif);margin:10px 0 4px">Grammatica</h4>';
    l.grammatica.forEach(function (g) {
      h += '<div class="grammar-item"><b>' + Q.esc(g.titolo) + "</b>" +
        '<div class="rule">' + Q.bottoneParla(g.regola, "Ascolta la regola") + Q.i(Q.esc(g.regola)) + "</div>" +
        (g.esempio ? '<div class="example">' + Q.bottoneParla(g.esempio, "Ascolta l'esempio") + Q.i(Q.esc(g.esempio)) + "</div>" : "") + "</div>";
    });
  }
  if (l.vocabolario && l.vocabolario.length) {
    h += '<h4 id="lp-w-' + sezione + '" style="font-family:var(--schrift-h, Georgia, serif);margin:10px 0 4px">Vocabolario</h4>';
    l.vocabolario.forEach(function (v) {
      h += '<div class="vocab-row"><span class="it">' + Q.bottoneParla(v.it, "Ascolta la parola") + Q.esc(v.it) +
        '</span><span class="testo"><span class="def">' + Q.bottoneParla(v.def || v.en, "Ascolta la definizione") + Q.i(Q.esc(v.def || v.en)) + "</span>" +
        (v.nota ? '<span class="note">' + Q.esc(v.nota) + "</span>" : "") + "</span></div>";
    });
  }
  var numScelte = (l.esercizi || []).filter(function (e) { return e.tipo === "scelta" && !Q.esercizioNascosto(e.domanda); }).length;
  if (numScelte) h += '<h4 id="lp-u-' + sezione + '" style="font-family:var(--schrift-h, Georgia, serif);margin:12px 0 4px">Esercizi (' + numScelte + ')</h4>' + Q.eserciziLezione(l, chiave);
  var a = Q.accumulo(chiave);
  h += '<p class="hint">Quota dell\'argomento: ' + a.parole + "/" + Q.QUOTA.parole + " parole · " +
    a.regole + "/" + Q.QUOTA.regole + " regole · " + a.esercizi + "/" + Q.QUOTA.esercizi + " esercizi" +
    (Q.isFatto(chiave) ? " — raggiunta." : ".") + "</p>";
  var m = Q.mancaAllaQuota(chiave), mancano = [];
  if (m.parole) mancano.push(m.parole + (m.parole === 1 ? " parola" : " parole"));
  if (m.regole) mancano.push(m.regole + (m.regole === 1 ? " regola" : " regole"));
  if (m.esercizi) mancano.push(m.esercizi + (m.esercizi === 1 ? " esercizio" : " esercizi"));
  if (mancano.length) {
    h += '<p class="hint">Mancano ancora: ' + mancano.join(", ") +
      ". Anche una lezione leggera aggiunge la sua parte.</p>";
  }
  if (Q.isFatto(chiave)) h += '<p class="hint">Argomento fatto' + (Q.dataFatto(chiave) ? " il " + Q.esc(Q.dataFatto(chiave)) : "") +
    ": resta fatto finché c'è il lavoro che l'ha fatto.</p>";
  var argLezione = encodeURIComponent(l.titolo).replace(/'/g, "\\'");
  h += '<button class="btn ghost" style="margin-top:10px" onclick="Q.eliminaLezioneCorrente(\'' + argLezione + '\')">Elimina questa lezione</button>' +
    '<p class="hint" style="margin-top:4px">Se il tutore ha toppato: la lezione esce dai progressi con tutto quello che ha creato. L\'esportazione fatta dopo non la contiene più.</p>';
  return h + "</div>";
};

/* Gli esercizi dentro la lezione: si rispondono qui, in ordine
   casuale, con le sbagliate pescate a caso dalla scorta. Quando
   tutti sono giusti la lezione è a posto; l'argomento diventa
   fatto quando la quota di lavoro è piena. */
Q.eserciziLezione = function (l, chiave) {
  var es = (l.esercizi || []).filter(function (e) { return e.tipo === "scelta" && !Q.esercizioNascosto(e.domanda); });
  if (!Q._lezEx || Q._lezEx.chiave !== chiave || Q._lezEx.n !== es.length) {
    Q._lezEx = { chiave: chiave, n: es.length,
      ordine: Q.mescola(es.map(function (_, i) { return i; })),
      opz: es.map(function (e) { return Q.opzioniEsercizio(e); }),
      giuste: es.map(function (e) { return e.risposta; }),
      risolte: {}, sbagliata: {} };
  }
  var s = Q._lezEx, ris = Object.keys(s.risolte).length;
  var h = '<p class="hint" style="margin:2px 0 6px">Risolti ' + ris + " su " + es.length + (ris === es.length ? " — tutti giusti." : "") + "</p>";
  s.ordine.forEach(function (i) {
    var e = es[i];
    h += '<div class="grammar-item"><div class="rule">' + Q.bottoneParla(Q.dettoPuro(e.domanda), "Ascolta la frase") + (e.html ? e.domanda : Q.esc(e.domanda)) + "</div>" +
      '<div class="ex-mini">' + s.opz[i].map(function (o, k) {
        var cl = "";
        if (s.risolte[i]) cl = o === e.risposta ? "giusta" : "spenta";
        else if (s.sbagliata[i] === k) cl = "sbagliata";
        return "<span" + (cl ? ' class="' + cl + '"' : "") + ' onclick="Q.rispondiLezEx(' + i + "," + k + ')" style="cursor:pointer">' + Q.esc(o) + "</span>";
      }).join("") + "</div></div>";
  });
  if (ris === es.length) {
    h += '<p class="hint">Tutti giusti: questa lezione è a posto.</p>';
  }
  return h;
};

Q.rispondiLezEx = function (i, k) {
  var s = Q._lezEx;
  if (!s || !s.opz[i] || s.risolte[i]) return;
  if (s.opz[i][k] === s.giuste[i]) {
    s.risolte[i] = true;
    delete s.sbagliata[i];
  } else {
    s.sbagliata[i] = k;
  }
  Q.render();
};

/* ---------- ripassi: carte in scadenza + esercizi a scelta ---------- */
Q._sess = null; Q._rivelo = false;

/* ---------- esclusioni: l'otturatore interno di "Elimina". Nessuna
   UI: chi è eliminato resta eliminato, anche se la lezione torna da
   un reimport o da un file di catalogo. ---------- */
Q.lezioneNascosta = function (titolo) {
  return !!(Q.stato.nascosti && Q.stato.nascosti.lezioni && Q.stato.nascosti.lezioni[titolo]);
};

/* Gli esempi mostrano come è fatta una lezione, ma non nutrono
   lo studio: niente carte, niente esercizi, niente quota. */
Q.lezioneEsempio = function (l) {
  return !l || !!l.esempio || /^Esempio:/.test(l.titolo || "");
};

Q.esercizioNascosto = function (domanda) {
  return !!(Q.stato.nascosti && Q.stato.nascosti.esercizi && Q.stato.nascosti.esercizi[domanda]);
};

Q.cartaNascosta = function (c) {
  var k = (c && c.it) + "|" + ((c && c.lezione) || "");
  return !!(Q.stato.nascosti && Q.stato.nascosti.carte && Q.stato.nascosti.carte[k]);
};

/* Eliminare è definitivo: la conferma è l'unica rete. La carta esce
   dai progressi e dal corpo delle lezioni adottate; l'esclusione
   resta solo come otturatore, perché la lezione rispuntasse da un
   reimport o da un file di catalogo. */
Q.eliminaCartaCorrente = function () {
  var s = Q._sess;
  if (!s || !s.coda[s.idx] || s.coda[s.idx].tipo !== "carta") return;
  var c = s.coda[s.idx].c;
  if (!confirm("Eliminare la carta «" + c.it + "»? Per sempre.")) return;
  delete Q.stato.carte[Q.normalizza(c.it) + "||" + Q.normalizza(c.def)];
  Q.stato.nascosti.carte[(c.it || "") + "|" + (c.lezione || "")] = true;
  Object.keys(Q.stato.lezioniAdottate || {}).forEach(function (id) {
    var l = Q.stato.lezioniAdottate[id];
    if (l && l.vocabolario) l.vocabolario = l.vocabolario.filter(function (v) {
      return !v || !(v.it === c.it && (v.def || v.en) === c.def);
    });
  });
  Q.salvaStato();
  s.coda.splice(s.idx, 1);
  if (s.idx >= s.coda.length) s.idx = s.coda.length;
  /* la prossima carta riparte pulita, senza la risposta di quella tolta */
  s.fatto = false; s.scelta = -1; Q._rivelo = false;
  Q.render();
};

/* Eliminare è definitivo: conferma, poi l'esercizio esce dal corpo
   delle lezioni adottate e perde i suoi progressi; l'esclusione
   resta come otturatore, contro il reimport della lezione. */
Q.eliminaEsercizioCorrente = function () {
  var s = Q._sess;
  if (!s || !s.coda[s.idx] || s.coda[s.idx].tipo !== "ex") return;
  var ex = s.coda[s.idx].ex;
  if (!confirm("Eliminare questo esercizio? Per sempre.")) return;
  Q.stato.nascosti.esercizi[ex.domanda || ""] = true;
  delete Q.stato.esercizi[ex.domanda];
  Object.keys(Q.stato.lezioniAdottate || {}).forEach(function (id) {
    var l = Q.stato.lezioniAdottate[id];
    if (l && l.esercizi) l.esercizi = l.esercizi.filter(function (e) { return !e || e.domanda !== ex.domanda; });
  });
  Q.salvaStato();
  s.coda.splice(s.idx, 1);
  if (s.idx >= s.coda.length) s.idx = s.coda.length;
  s.fatto = false; s.scelta = -1; Q._rivelo = false;
  Q.render();
};

/* Elimina la lezione dai progressi, con le carte e gli esercizi che
   ha creato. Il titolo arriva encodato (l'apostrofo spezzerebbe
   l'onclick). Se è una lezione della cartella (non riscrivibile da
   qui), l'esclusione basta a tenerla fuori per sempre. */
Q.eliminaLezioneCorrente = function (titoloEnc) {
  var titolo;
  try { titolo = decodeURIComponent(titoloEnc); } catch (e) { titolo = titoloEnc; }
  var l = null;
  Q.LEZIONI.forEach(function (x) { if (x.titolo === titolo) l = x; });
  if (!l) return;
  if (!confirm("Eliminare «" + l.titolo + "» con le sue carte? Per sempre.")) return;
  Q.stato.nascosti.lezioni[l.titolo] = true;
  Object.keys(Q.stato.lezioniAdottate || {}).forEach(function (id) {
    if (Q.stato.lezioniAdottate[id] && Q.stato.lezioniAdottate[id].titolo === l.titolo) delete Q.stato.lezioniAdottate[id];
  });
  Object.keys(Q.stato.carte).forEach(function (k) {
    if (Q.stato.carte[k].lezione === l.titolo) delete Q.stato.carte[k];
  });
  (l.esercizi || []).forEach(function (e) {
    if (e && e.domanda) delete Q.stato.esercizi[e.domanda];
  });
  Q.salvaStato();
  Q.assorbiLezioni();
  Q.render();
};

Q.mescola = function (arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
};

/* Solo esercizi di grammatica: il vocabolario si allena con le Carte.
   La scrittura libera la fa col tutore. */
/* Le opzioni di un esercizio a scelta: la risposta giusta più 4
   sbagliate pescate a caso dalla scorta (o dalle opzioni fisse
   delle vecchie lezioni). Ordine mescolato a ogni chiamata:
   chi la usa la conserva nella sessione, per non ributtarla a
   ogni ridisegno. */
Q.opzioniEsercizio = function (e) {
  var giusta = e.risposta;
  var brutte = (e.pool && e.pool.length ? e.pool : (e.opzioni || []).filter(function (o) { return o && o !== giusta; }));
  brutte = Q.mescola(brutte.filter(function (o, i, a) { return o && o !== giusta && a.indexOf(o) === i; })).slice(0, 4);
  return Q.mescola([giusta].concat(brutte));
};

/* Tutti gli esercizi a scelta di tutte le lezioni: le regole sono
   le stesse per tutti (nascosti, calendario, opzioni valide).
   Che un esercizio non sia puro vocabolario lo stabilisce il
   tutore quando lo scrive, non un filtro qui. */
Q.eserciziTutti = function () {
  var out = [];
  Q.LEZIONI.forEach(function (l) {
    if (Q.lezioneNascosta(l.titolo) || Q.lezioneEsempio(l)) return;
    (l.esercizi || []).forEach(function (e) {
      if (e.tipo === "scelta" && e.opzioni && e.opzioni.length > 1 && !Q.esercizioNascosto(e.domanda) && Q.esercizioScaduto(e.domanda)) out.push({ tipo: "ex", ex: e, lezione: l.titolo });
    });
  });
  return out;
};

Q.eserciziPronti = function () {
  return Math.min(12, Q.eserciziTutti().length);
};

Q.costruisciCoda = function (tipo) {
  var coda = [];
  if (tipo !== "ex") {
    coda = Q.mescola(Q.carteScadenza().map(function (c) { return { tipo: "carta", c: c }; }));
  }
  if (tipo !== "carte") {
    coda = Q.mescola(Q.eserciziTutti()).slice(0, 12);
  }
  return coda;
};

/* La voce del browser: le parole si ascoltano, non solo si
   leggono. Niente server, niente rete: è speechSynthesis, e se
   il browser non ce l'ha il pulsante non compare. */
Q.dettoPuro = function (t) {
  return String(t || "").replace(/<[^>]*>/g, " ").replace(/_{2,}/g, "\u2026").replace(/\s+/g, " ").trim();
};

Q.bottoneParla = function (testo, suggerimento) {
  if (typeof window.speechSynthesis === "undefined") return "";
  return '<button class="parla" data-tip="' + Q.esc(suggerimento || "Ascolta") +
    '" data-parla="' + Q.esc(testo) + '" onclick="event.stopPropagation(); Q.parlaTesto(this)">&#128266;</button>';
};
/* Fra le voci italiane del sistema si sceglie la migliore: le
   voci Natural, Enhanced o Premium se il computer le ha. */
/* Le voci italiane installate sul computer, e quella scelta in
   Strumenti; «Automatica» prende la migliore: Natural, Enhanced
   o Premium se il sistema le ha. */
Q.vociItaliane = function () {
  if (typeof window.speechSynthesis === "undefined") return [];
  try { return speechSynthesis.getVoices().filter(function (x) { return /^it/i.test(x.lang); }); }
  catch (e) { return []; }
};
Q.voce = function () {
  try { return localStorage.getItem("quaderno-voce") || ""; } catch (e) { return ""; }
};
Q.scegliVoce = function (id) {
  try {
    if (id) localStorage.setItem("quaderno-voce", id);
    else localStorage.removeItem("quaderno-voce");
  } catch (e) {}
  Q.render();
};
Q.scegliVoceN = function (i) {
  if (i < 0) { Q.scegliVoce(""); return; }
  var v = Q.vociItaliane()[i];
  if (v) Q.scegliVoce(v.voiceURI || v.name);
};
Q.voceItaliana = function () {
  var v = Q.vociItaliane();
  if (!v.length) return null;
  var voluta = Q.voce();
  if (voluta) {
    var trovata = v.filter(function (x) { return (x.voiceURI || x.name) === voluta || x.name === voluta; })[0];
    if (trovata) return trovata;
  }
  var belle = v.filter(function (x) { return /natural|enhanced|premium/i.test(x.name); });
  return (belle.length ? belle : v)[0];
};
Q.parla = function (testo) {
  if (typeof window.speechSynthesis === "undefined") return;
  try {
    /* speech-dispatcher si incastra sui caratteri non ASCII: li si
       riduce prima di parlare. In italiano gli accenti non cambiano
       il suono, solo l'accento tonico, che piper indovina dal
       lessico; «citta» e «piu» escono comunque giusti. */
    testo = String(testo)
      .replace(/[àáâä]/g, "a").replace(/[ÀÁÂÄ]/g, "A")
      .replace(/[èéêë]/g, "e").replace(/[ÈÉÊË]/g, "E")
      .replace(/[ìíîï]/g, "i").replace(/[ÌÍÎÏ]/g, "I")
      .replace(/[òóôö]/g, "o").replace(/[ÒÓÔÖ]/g, "O")
      .replace(/[ùúûü]/g, "u").replace(/[ÙÚÛÜ]/g, "U")
      .replace(/[«»“”]/g, "'").replace(/[‘’]/g, "'")
      .replace(/[—–]/g, "-").replace(/…/g, "...");
    var u = new SpeechSynthesisUtterance(testo);
    u.lang = "it-IT";
    u.rate = 0.95;
    var v = Q.voceItaliana();
    if (v) u.voice = v;
    /* Mai cancel mentre il modulo sintetizza: il generico di
       speech-dispatcher muore a metà piper e resta muto finché il
       demone non riparte. I click in fila parlano in coda, uno dopo
       l'altro; oltre tre in attesa i nuovi si perdono, tanto la
       coda cresce più in fretta di piper. */
    if ((Q._parlaCoda || 0) < 4) {
      Q._parlaCoda = (Q._parlaCoda || 0) + 1;
      u.onend = u.onerror = function () { Q._parlaCoda = Math.max(0, (Q._parlaCoda || 1) - 1); };
      speechSynthesis.speak(u);
    }
  } catch (e) {}
};
/* L'audio vero del Wikizionario, quando la parola ce l'ha: si
   cerca una volta fra i file Commons e l'indirizzo si ricorda;
   altrimenti parla la voce del browser. Le frasi vanno dritte
   alla voce: l'audio registrato è per le parole singole. */
Q.cercaAudio = function (parola, fatto) {
  var k = String(parola || "").toLowerCase();
  Q.stato.audio = Q.stato.audio || {};
  if (Q.stato.audio[k]) { fatto(Q.stato.audio[k]); return; }
  if (typeof fetch !== "function") { fatto(null); return; }
  var url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&generator=search&gsrlimit=10&gsrnamespace=6&gsrsearch=" +
    encodeURIComponent('filetype:audio "' + parola + '"') + "&prop=imageinfo&iiprop=url";
  fetch(url).then(function (r) { return r.json(); }).then(function (d) {
    var pagine = d && d.query && d.query.pages ? d.query.pages : {};
    var buoni = [];
    Object.keys(pagine).forEach(function (x) {
      var p = pagine[x];
      var t = (p.title || "").toLowerCase();
      if (!p.imageinfo || !p.imageinfo[0] || !p.imageinfo[0].url) return;
      if (t.indexOf(parola.toLowerCase()) === -1) return;
      if (!/\.(ogg|oga|wav|mp3|flac)$/.test(p.imageinfo[0].url.toLowerCase())) return;
      buoni.push(p.imageinfo[0].url);
    });
    buoni.sort(function (x, y) {
      var g = function (u) { return u.toLowerCase().indexOf("/it-") !== -1 ? 0 : 1; };
      return g(x) - g(y);
    });
    if (buoni.length) { Q.stato.audio[k] = buoni[0]; Q.salvaStato(); }
    fatto(buoni.length ? buoni[0] : null);
  }).catch(function () { fatto(null); });
};
Q.ascolta = function (testo) {
  var t = (testo || "").trim();
  if (!t) return;
  var parolaSola = t.split(/\s+/).length === 1;
  if (!parolaSola || typeof window.Audio !== "function" || typeof fetch !== "function") { Q.parla(t); return; }
  Q.cercaAudio(t, function (url) {
    if (!url) { Q.parla(t); return; }
    try {
      var suono = new Audio(url);
      suono.play().catch(function () { Q.parla(t); });
    } catch (e) { Q.parla(t); }
  });
};
Q.parlaTesto = function (el) {
  var t = (el.getAttribute("data-parla") || "").trim();
  if (t) Q.ascolta(t);
};

/* La lista delle carte a fianco del flashcard: partizionata per
   categoria del Percorso, sfogliabile, cliccabile per saltare. */
Q.gruppoCarta = function (c) {
  if (c.lessico) return "lessico";
  var cat = "altro";
  Q.LEZIONI.forEach(function (l) {
    if (l.titolo !== c.lezione) return;
    Q.PERCORSO.forEach(function (r) { if (r.chiave === l.argomento) cat = r.cat; });
  });
  return cat;
};

Q.carteLista = function (s) {
  var gruppi = {};
  s.coda.forEach(function (it, i) {
    var g = Q.gruppoCarta(it.c);
    (gruppi[g] = gruppi[g] || []).push({ i: i, c: it.c });
  });
  var ordine = Q.CATEGORIE.map(function (c) { return c.id; }).concat(["lessico", "altro"]);
  var html = '<div class="carte-side"><div class="carte-side-h">Le carte</div><div class="carte-scroll">';
  ordine.forEach(function (g) {
    if (!gruppi[g]) return;
    var titolo = "";
    Q.CATEGORIE.forEach(function (c) { if (c.id === g) titolo = c.titolo; });
    if (!titolo) titolo = g === "lessico" ? "Lessico del quaderno" : "Altro";
    html += '<h5 class="grp-h">' + Q.esc(titolo) + '<span class="cat-n">' + gruppi[g].length + "</span></h5>" +
      '<div class="carte-gruppo">' + gruppi[g].map(function (x) {
        return '<button class="carta-riga' + (x.i === s.idx ? " corrente" : "") + '" onclick="Q.vaiACarta(' + x.i + ')">' + Q.esc(x.c.it) + "</button>";
      }).join("") + "</div>";
  });
  return html + "</div></div>";
};

Q.vaiACarta = function (i) {
  var s = Q._sess;
  if (!s || i < 0 || i >= s.coda.length) return;
  s.idx = i; s.fatto = false; s.scelta = -1;
  Q._rivelo = false;
  Q.render();
};

/* 5 opzioni, tutto in italiano: dalla parola alla definizione e
   viceversa. I distrattori ruotano e non escono mai nello stesso
   ordine. */
Q.inizia = function (tipo) {
  var coda = Q.costruisciCoda(tipo);
  Q._sess = { coda: coda, idx: 0, giuste: 0, fatto: false, scelta: -1,
    /* opzioni mescolate una volta per sessione: rispondere non
       le rimescola sotto le dita */
    opz: coda.map(function (it) { return it.tipo === "ex" ? Q.opzioniEsercizio(it.ex) : null; }) };
  Q.render();
};

Q.annulla = function () { if (Q._timerRisposta) { clearTimeout(Q._timerRisposta); Q._timerRisposta = null; } Q._sess = null; Q._rivelo = false; Q.render(); };

Q.viewRipasso = function () {
  if (!Q._sess) {
    var nCarte = Q.carteScadenza().length;
    var nEx = Q.eserciziPronti();
    var mode = function (id, t, n, s1, sn) {
      return '<div class="mode' + (n ? "" : " vuota") + '" onclick="' + (n ? "Q.inizia('" + id + "')" : "") + '">' +
        "<h3>" + t + "</h3><span>" + n + " " + (n === 1 ? s1 : sn) + "</span></div>";
    };
    return '<div class="mode-grid">' +
      mode("carte", "Carte", nCarte, "pronta", "pronte") +
      mode("ex", "Esercizi", nEx, "pronto", "pronti") +
      "</div>" +
      '<div class="studio-grid">' + Q.cardNote() + Q.cardLessico() + "</div>";
  }
  var s = Q._sess;
  if (!s.coda.length) {
    Q._sess = null;
    return '<div class="empty"><span class="big">&#127807;</span>' + Q.i("Niente in scadenza.") + "</div>";
  }
  if (s.idx >= s.coda.length) {
    var p = s.giuste + " / " + s.coda.length;
    Q._sess = null;
    return '<div class="empty"><span class="big">' + (s.giuste === s.coda.length ? "&#10003;" : "&#128218;") + "</span><b>" + p + "</b><br>" +
      '<button class="btn" onclick="Q.vai(\'ripasso\')">Ricomincia</button></div>';
  }
  var item = s.coda[s.idx];
  var da = item.tipo === "carta" ? (item.c.lezione || "") : (item.lezione || "");
  var html = '<div class="card" style="padding:12px 20px"><div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--muted)">' +
    '<button class="linklike" onclick="Q.annulla()">&larr; Indietro</button>' +
    "<span>" + (s.idx + 1) + " / " + s.coda.length + "</span><span>" + Q.esc(da) + "</span></div></div>";
  if (item.tipo === "carta") {
    var c = item.c;
    html += '<div class="carte-wrap">' + Q.carteLista(s) + '<div class="carte-studio">' +
      '<div class="flashcard" id="fc" onclick="Q.rivela()"><div class="front">' + Q.bottoneParla(c.it, "Ascolta la parola") + Q.esc(c.it) + "</div>" +
      (Q._rivelo
        ? '<div class="back">' + Q.bottoneParla(c.def, "Ascolta la definizione") + Q.i(Q.esc(c.def)) + "</div>" + (c.nota ? '<div class="cardnote">' + Q.esc(c.nota) + "</div>" : "")
        : "") +
      "</div>";
    if (Q._rivelo) {
      html += '<div class="grades">' +
        '<button class="grade no" onclick="Q.valuta(0)">&#10007;</button>' +
        '<button class="grade si" onclick="Q.valuta(2)">&#10003;</button></div>' +
        '<button class="btn ghost" style="margin:10px 0 0" onclick="Q.avantiSubito()">Avanti &rarr;</button>';
    }
    html += '<button class="linklike" style="font-size:12px;color:var(--muted)" onclick="Q.eliminaCartaCorrente()">Elimina la carta</button>';
    html += "</div></div>";
  } else {
    var ex = item.ex;
    /* Il giro si continua in scritto anche se la risposta arriva
       sbagliata: l'esito deve restare in pagina. */
    var e = Q.stato.esercizi[ex.domanda];
    var giriFatti = e ? (e.giuste || 0) : 0;
    var inScritta = giriFatti >= 2 || (s.fatto && typeof s.scrittoGiusto !== "undefined");
    html += '<div class="ex-q">' + (ex.html ? ex.domanda : Q.esc(ex.domanda)) + "</div>";
    if (inScritta) {
      /* Produzione: due giri con le opzioni, poi la risposta si
         scrive. Sbagliata, le opzioni tornano per una prova di
         recupero: riuscita l'esercizio è imparato, fallita torna
         in piscina. */
      var opz = s.opz && s.opz[s.idx] ? s.opz[s.idx] : ex.opzioni;
      html += '<div class="ex-scritta">';
      if (s.fatto && s.scrittoGiusto === false && !s.ripreso) {
        html += '<p class="esito no">Sbagliato: la risposta era «' + Q.esc(ex.risposta) + "». Prova ancora:</p>" +
          '<div class="choices">' + opz.map(function (o, i) {
            return '<label onclick="Q.rispondiRipesco(' + i + ')">' + Q.esc(o) + "</label>";
          }).join("") + "</div>";
      } else if (s.fatto && s.ripreso !== undefined) {
        html += '<p class="esito ' + (s.ripescoGiusto ? "si" : "no") + '">' +
          (s.ripescoGiusto ? "Recupero riuscito: «" + Q.esc(ex.risposta) + "» — si rivede fra sei mesi."
                           : "Sbagliato ancora: l'esercizio torna in piscina.") + "</p>";
      } else if (s.fatto) {
        html += '<p class="esito si">Giusto: «' + Q.esc(ex.risposta) + "»</p>";
      } else {
        html += '<p class="hint">Questa volta senza opzioni: scrivi la risposta.</p>' +
          '<input type="text" id="ex-scritto" autocomplete="off" placeholder="Scrivi la risposta"' +
          ' onkeydown="if (event.key === &quot;Enter&quot;) { event.preventDefault(); Q.rispondiScritto(); }">' +
          '<button class="btn" style="margin-top:8px" onclick="Q.rispondiScritto()">Conferma</button>';
      }
      html += "</div>";
    } else {
      var cls = "choices" + (s.fatto ? " lock" : "");
      var opzioni = s.opz && s.opz[s.idx] ? s.opz[s.idx] : ex.opzioni;
      html += '<div class="' + cls + '">' +
        opzioni.map(function (o, i) {
          var st = "";
          if (s.fatto) {
            if (o === ex.risposta) st = "scelta-si";
            else if (i === s.scelta) st = "scelta-no";
            else st = "scelta-off";
          }
          return '<label class="' + st + '" onclick="Q.rispondiScelta(' + i + ')">' + Q.esc(o) + "</label>";
        }).join("") + "</div>";
    }
    html += '<div style="display:flex;align-items:center;gap:12px;margin:10px 0 0">' +
      (s.fatto ? '<button class="btn" onclick="Q.avantiSubito()">Avanti &rarr;</button>' : "<span></span>") +
      '<button class="linklike" style="font-size:12px;color:var(--muted);margin-left:auto" onclick="Q.eliminaEsercizioCorrente()">Elimina l\'esercizio</button></div>';
    /* La lezione sotto l'esercizio: apribile anche prima di
       rispondere — si studia, non si fa un test a tempo. */
    var lez = null;
    Q.LEZIONI.forEach(function (l) { if (l.titolo === item.lezione) lez = l; });
    html += '<details class="ex-lezione" id="ex-lezione"' + (s.fatto ? " open" : "") + '><summary>La lezione</summary>';
    if (lez && lez.grammatica && lez.grammatica.length) {
      lez.grammatica.forEach(function (g) {
        html += '<div class="grammar-item"><b>' + Q.esc(g.titolo) + "</b>" +
          '<div class="rule">' + Q.i(Q.esc(g.regola)) + "</div>" +
          (g.esempio ? '<div class="example">' + Q.i(Q.esc(g.esempio)) + "</div>" : "") + "</div>";
      });
    } else {
      html += '<p class="hint">Questa lezione non ha note di grammatica.</p>';
    }
    html += "</details>";
  }
  return html;
};

Q.rivela = function () { if (Q._sess && !Q._rivelo) { Q._rivelo = true; Q.render(); } };

Q.valuta = function (g) {
  var s = Q._sess;
  if (!s || !Q._rivelo || s.fatto) return;
  s.fatto = true;
  if (g) s.giuste++;
  var fc = document.getElementById("fc");
  if (fc) fc.classList.add(g ? "flash-si" : "flash-no");
  var item = s.coda[s.idx];
  if (Q._timerRisposta) clearTimeout(Q._timerRisposta);
  Q._timerRisposta = setTimeout(function () {
    Q.valutaCarta(item.c, g);
    Q.toccaSerie();
    Q._rivelo = false;
    Q.prossimo();
  }, 200);
};

/* La risposta scritta si paragona perbene: maiuscole, spazi,
   punteggiatura e accenti non contano — «perche» è «perché». */
Q.normalizzaRisposta = function (t) {
  return String(t || "").toLowerCase().trim()
    .replace(/[.,;:!?«»"“”'’()]/g, "")
    .replace(/\s+/g, " ")
    .replace(/à|á/g, "a").replace(/è|é/g, "e").replace(/ì|í/g, "i")
    .replace(/ò|ó/g, "o").replace(/ù|ú/g, "u");
};

Q.rispondiScritto = function () {
  var s = Q._sess;
  if (!s || s.fatto) return;
  var inp = document.getElementById("ex-scritto");
  if (!inp || !inp.value.trim()) return;
  var ex = s.coda[s.idx].ex;
  var corretto = Q.normalizzaRisposta(inp.value) === Q.normalizzaRisposta(ex.risposta);
  s.fatto = true; s.scrittoGiusto = corretto;
  if (corretto) {
    s.giuste++;
    Q.valutaEsercizio(ex.domanda, true);
  }
  Q.registra(corretto);
  Q.render();
  Q._timerRisposta = setTimeout(Q.dopoRisposta, corretto ? 1700 : 2700);
};

/* Il recupero: sbagliata la risposta scritta, si riprova con le
   opzioni. Giusta, l'esercizio è imparato e si rivede fra sei
   mesi; sbagliata ancora, torna in piscina e la scala riparte
   da zero. */
Q.rispondiRipesco = function (i) {
  var s = Q._sess;
  if (!s || !s.fatto || s.scrittoGiusto !== false || s.ripreso) return;
  var ex = s.coda[s.idx].ex;
  var opz = s.opz && s.opz[s.idx] ? s.opz[s.idx] : ex.opzioni;
  var corretto = !!opz[i] && opz[i] === ex.risposta;
  s.ripreso = true;
  s.ripescoGiusto = corretto;
  if (corretto) {
    s.giuste++;
    var e = Q.stato.esercizi[ex.domanda] || { giuste: 0 };
    e.giuste = Q.PASSI_ESERCIZI.length;
    e.scadenza = Q.aggiungiGiorni(Q.PASSI_ESERCIZI[Q.PASSI_ESERCIZI.length - 1]);
    Q.stato.esercizi[ex.domanda] = e;
    Q.salvaStato();
  } else {
    Q.valutaEsercizio(ex.domanda, false);
  }
  Q.registra(corretto);
  Q.render();
  Q._timerRisposta = setTimeout(Q.dopoRisposta, corretto ? 1700 : 2700);
};

Q.rispondiScelta = function (i) {
  var s = Q._sess;
  if (!s || s.fatto) return;
  var ex = s.coda[s.idx].ex;
  /* Si valuta l'opzione mostrata in pagina, non quella alla stessa
     posizione nell'elenco del tutore: le opzioni in sessione sono
     mescolate e pescate dalla scorta. */
  var mostrate = s.opz && s.opz[s.idx] ? s.opz[s.idx] : ex.opzioni;
  var corretto = mostrate[i] === ex.risposta;
  s.fatto = true; s.scelta = i;
  if (corretto) s.giuste++;
  Q.registra(corretto);
  Q.valutaEsercizio(ex.domanda, corretto);
  Q.render();
  /* Tempo allungato per rivedere la risposta; e se la lezione in
     fondo è aperta, la ripassa in pace: si avanza quando la chiude,
     col bottone Avanti, o dopo il tempo se resta chiusa. */
  Q._timerRisposta = setTimeout(Q.dopoRisposta, corretto ? 1700 : 2700);
};

Q.dopoRisposta = function () {
  var s = Q._sess;
  if (!s || !s.fatto) return;
  var d = document.getElementById("ex-lezione");
  if (d && d.open) { Q._timerRisposta = setTimeout(Q.dopoRisposta, 600); return; }
  Q.prossimo();
};

Q.registra = function (corretto) {
  Q.stato.tentativi.push({ giorno: Q.oggi(), corretto: corretto });
  if (Q.stato.tentativi.length > 500) Q.stato.tentativi = Q.stato.tentativi.slice(-500);
  Q.toccaSerie();
  Q.salvaStato();
};

Q.prossimo = function () {
  var s = Q._sess;
  if (!s) return;
  s.idx++; s.fatto = false; s.scelta = -1;
  Q.render();
};

/* Il bottone Avanti: si passa oltre all'istante, senza aspettare
   il tempo della risposta. */
Q.avantiSubito = function () {
  if (Q._timerRisposta) { clearTimeout(Q._timerRisposta); Q._timerRisposta = null; }
  if (Q._sess) Q.prossimo();
};

/* ---------- note: grammatica + lessico ---------- */
/* ---------- note e lessico: due card affiancate nei Ripassi ---------- */
Q.cardNote = function () {
  var gruppi = {};
  Q.LEZIONI.forEach(function (l) {
    var cat = "altro";
    for (var i = 0; i < Q.PERCORSO.length; i++) {
      if (Q.PERCORSO[i].chiave === l.argomento) { cat = Q.PERCORSO[i].cat; break; }
    }
    (l.grammatica || []).forEach(function (g) { (gruppi[cat] = gruppi[cat] || []).push({ l: l, g: g }); });
  });
  var html = '<div class="card" id="card-note"><h3 style="display:flex;align-items:baseline;gap:12px">Note ' +
    '<button class="btn' + (Q.tutteNoteAperte() ? "" : " ghost") + '" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.espandiNote()">Espandi tutto</button></h3>' +
    '<div class="searchbox"><input type="text" placeholder="Cerca nelle note…" oninput="Q.filtraCard(\'card-note\', this.value)"></div>';
  var cats = Q.CATEGORIE.filter(function (c) { return gruppi[c.id]; });
  if (!cats.length) html += '<p class="hint">' + Q.i("Le note arrivano con le lezioni.") + "</p>";
  cats.forEach(function (c) {
    var aperta = Q.notaAperta(c.id);
    var items = gruppi[c.id].map(function (x) {
      return '<div class="grammar-item note-item" data-q="' + Q.esc((x.g.titolo + " " + x.g.regola + " " + x.g.esempio).toLowerCase()) + '">' +
        "<b>" + Q.esc(x.g.titolo) + '</b> <span class="badge grey">' + Q.esc(x.l.titolo) + "</span>" +
        '<div class="rule">' + Q.i(Q.esc(x.g.regola)) + "</div>" +
        (x.g.esempio ? '<div class="example">' + Q.i(Q.esc(x.g.esempio)) + "</div>" : "") + "</div>";
    }).join("");
    html += '<div class="nota-blocco"><h4 class="nota-sez cat-h" onclick="Q.toggleNotaCat(\'' + c.id + '\')">' + Q.esc(c.titolo) +
      '<span class="cat-n">' + gruppi[c.id].length + '</span><span class="cat-fre">' + (aperta ? "▾" : "▸") + "</span></h4>" +
      '<div class="nota-items" data-cat="' + c.id + '"' + (aperta ? "" : ' style="display:none"') + ">" + items + "</div></div>";
  });
  return html + "</div>";
};

Q.cardLessico = function () {
  var gruppi = {};
  Q.lessicoVivo().forEach(function (e) {
    var lettera = Q.normalizza(e.parola).charAt(0).toUpperCase();
    if (!/[A-Z]/.test(lettera)) lettera = "#";
    (gruppi[lettera] = gruppi[lettera] || []).push(e);
  });
  var html = '<div class="card" id="card-lessico"><h3>Lessico</h3>' +
    '<div class="searchbox"><input type="text" placeholder="Cerca nel lessico…" oninput="Q.filtraCard(\'card-lessico\', this.value)"></div>' +
    '<p class="hint">' + Q.i("Le parole delle tue lezioni: il significato al passaggio del mouse.") + "</p>";
  Object.keys(gruppi).sort().forEach(function (L) {
    html += '<div class="note-gruppo lessico-gruppo"><h4 class="lessico-lettera">' + L + '</h4><div class="lessico-parole">' +
      gruppi[L].map(function (e) {
        return '<span class="lessico note-item" data-significato="' + Q.significatoDi(e.parola) +
          '" data-q="' + Q.esc((e.parola + " " + e.significato).toLowerCase()) +
          '" onclick="Q.toccaLessico(this)">' + Q.esc(e.parola) + "</span>";
      }).join("") + "</div></div>";
  });
  return html + "</div>";
};

Q.filtraCard = function (id, q) {
  q = String(q).toLowerCase();
  var card = document.getElementById(id);
  if (!card) return;
  card.querySelectorAll(".note-item").forEach(function (el) {
    el.style.display = (!q || el.getAttribute("data-q").indexOf(q) !== -1) ? "" : "none";
  });
  card.querySelectorAll(".note-gruppo, .nota-blocco").forEach(function (gr) {
    var visibili = 0;
    gr.querySelectorAll(".note-item").forEach(function (el) { if (el.style.display !== "none") visibili++; });
    gr.style.display = (!q || visibili) ? "" : "none";
  });
  /* Mentre si cerca, le categorie chiuse si aprono da sole:
     niente risultati invisibili dentro un blocco richiuso. */
  card.querySelectorAll(".nota-items").forEach(function (box) {
    box.style.display = (!q || Q.notaAperta(box.getAttribute("data-cat"))) ? "" : "none";
  });
};

/* ---------- argomento del giorno ----------
   Casuale ma stabile per tutta la giornata: grammatica al 10%,
   cultura, scienza e italiano vivo al 30%. Solo argomenti non ancora fatti. */
Q.argomentoDelGiorno = function () {
  var rimasti = Q.PERCORSO.filter(function (r) { return !Q.isFatto(r.chiave); });
  if (!rimasti.length) return null;
  var peso = { grammatica: 1, cultura: 3, scienza: 3, vivo: 3 };
  var g = Q.oggi(), h = 0;
  for (var i = 0; i < g.length; i++) h = (h * 31 + g.charCodeAt(i)) % 99991;
  var cats = Q.CATEGORIE.filter(function (c) {
    return rimasti.some(function (r) { return r.cat === c.id; });
  });
  var totW = cats.reduce(function (s, c) { return s + peso[c.id]; }, 0);
  var pick = h % totW, scelta = cats[cats.length - 1];
  for (var j = 0; j < cats.length; j++) {
    pick -= peso[cats[j].id];
    if (pick < 0) { scelta = cats[j]; break; }
  }
  var dentro = rimasti.filter(function (r) { return r.cat === scelta.id; });
  return dentro[h % dentro.length].chiave;
};

Q.titoloArgomento = function (chiave) {
  if (!chiave) return "";
  for (var i = 0; i < Q.PERCORSO.length; i++) {
    if (Q.PERCORSO[i].chiave === chiave) return Q.PERCORSO[i].titolo;
  }
  return chiave;
};

/* ---------- tutor: esporta il blocco, importa la lezione ---------- */
Q._blocco = "";

/* Il titolo intero dell'argomento, sottotitolo compreso: la chiave
   da sola ("fiumi-laghi") al tutore non dice nulla. */
Q.titoloChiave = function (chiave) {
  var t = null;
  Q.PERCORSO.forEach(function (r) { if (r.chiave === chiave) t = r.titolo; });
  return t;
};

Q.livelloChiave = function (chiave) {
  var t = null;
  Q.PERCORSO.forEach(function (r) { if (r.chiave === chiave) t = r.livello; });
  return t || "B2";
};

Q.bloccoTutor = function (perChiave) {
  var fatte = Q.PERCORSO.filter(function (r) { return Q.isFatto(r.chiave); }).map(function (r) { return r.chiave; });
  var scad = Q.carteScadenza(), deboli = Q.carteDeboli();
  /* Il numero di esercizi cresce con il percorso fatto: si parte da 6,
     +1 per argomento completato, fino a 18. */
  var nEx = Math.min(18, 6 + fatte.length);
  var recenti = Q.LEZIONI.filter(function (l) { return !Q.lezioneEsempio(l); }).slice(-3).map(function (l) { return l.titolo; });
  var righe = Q.tutorHeader().split("\n");
  righe.push("- Roadmap topics already completed: " + (fatte.length ? fatte.join(", ") : "none yet"));
  if (perChiave) {
    righe.push("- Suggested topic for today: " + (Q.titoloChiave(perChiave) || perChiave) + " (key: " + perChiave + ", level: " + Q.livelloChiave(perChiave) + ")");
    righe.push("- Focus the whole lesson on this topic.");
    var acc = Q.accumulo(perChiave), man = Q.mancaAllaQuota(perChiave), mancano = [];
    if (man.parole) mancano.push(man.parole + " more vocabulary words");
    if (man.regole) mancano.push(man.regole + " more grammar points");
    if (man.esercizi) mancano.push(man.esercizi + " more pooled exercises");
    righe.push("- Progress on this topic so far: " + acc.lezioni + " lesson(s), " + acc.parole + "/" + Q.QUOTA.parole +
      " words, " + acc.regole + "/" + Q.QUOTA.regole + " grammar points, " + acc.esercizi + "/" + Q.QUOTA.esercizi +
      " pooled exercises. Topics take several lessons to complete: each new lesson must ADD, not repeat — new angles, new words, deeper rules.");
    righe.push("- What this topic still needs to count as complete: " + (mancano.length ?
      mancano.join(", ") + ". Run the lesson as usual; just tilt the LESSON BLOCK toward what is missing — more GRAMMAR entries if grammar points are short, more EXERCISES if exercises are short — and do not pad the block with exercises just because they are easy to produce." :
      "nothing, the quota is full — go deeper or pick a new angle if we keep working on it."));
  } else {
    var chi = Q.argomentoDelGiorno();
    righe.push("- Suggested topic for today: " + (chi ? (Q.titoloChiave(chi) || chi) + " (key: " + chi + ", level: " + Q.livelloChiave(chi) + ")" : "free choice — roadmap complete, review and extend"));
  }
  righe.push("- Level calibration: pitch EVERYTHING at the CEFR band given in the header above — it is the level chosen in my app's settings and the single source of truth. Every sentence you write to me, every example, and every exercise must stay inside that band: no band-hopping to sound rich. A word or construction above the band may appear only if you explain it in Italian on the spot. In the lesson block, set level: to exactly that band.");
  righe.push("- All roadmap keys, by category: " + Q.CATEGORIE.map(function (cat) {
    return cat.id + " [" + Q.PERCORSO.filter(function (r) { return r.cat === cat.id; })
      .map(function (r) { return r.chiave + " (" + r.livello + ")"; }).join(", ") + "]";
  }).join(" | "));
  righe.push("- Reviews due now: " + scad.length + (scad.length ? " (weave these into the lesson naturally: " +
    scad.slice(0, 6).map(function (c) { return c.it; }).join("; ") + ")" : ""));
  righe.push("- Weakest words: " + (deboli.length ? deboli.map(function (c) { return c.it + " (" + (c.def || c.en) + ")"; }).join("; ") : "none recorded yet"));
  righe.push("- Exercises to include in the lesson block: " + nEx + " (mostly type choice, each with its pool of at least 8 wrong answers; fill-blank and translate-en-it / translate-it-en are welcome too. Italian only, grammar in use, never word meanings. An exercise without its pool does not count and leaves the lesson too thin to register). This target grows as I complete topics, so I keep producing more.");
  righe.push("- Recent lessons: " + (recenti.length ? recenti.join(" | ") : "none yet"));
  righe.push("- Today: " + Q.oggi());
  righe.push("Start now with step 1. The lesson block comes only at the end.");
  righe.push("[/ITALIANO — TUTOR LESSON CONTEXT]");
  righe.push("");
  righe.push("--- END OF BLOCK ---");
  return righe.join("\n");
};

Q.copiaLezione = function (chiave, el) {
  Q.copia(Q.bloccoTutor(chiave), null, function (ok) {
    if (!el) return;
    var vecchio = el.getAttribute("data-originale") || el.textContent;
    el.setAttribute("data-originale", vecchio);
    el.textContent = ok ? "blocco copiato ✓" : "copia non riuscita";
    setTimeout(function () { el.textContent = el.getAttribute("data-originale"); }, 2000);
  });
};

Q.viewStrumenti = function () {
  var blocco = Q.bloccoTutor();
  /* Le schede si affiancano: su uno schermo largo bastano due
     colonne e Strumenti si legge tutto senza scorrere. */
  return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(430px,1fr));gap:0 18px;align-items:start">' +
    '<div class="card"><h3>Importa la lezione</h3>' +
    '<div class="session-lesson"><b>1.</b> ' + Q.i("Incolla qui sotto il blocco della lezione.") + "</div>" +
    '<div class="session-lesson"><b>2.</b> ' + Q.i("Premi <b>Importa la lezione</b>: entra subito nei tuoi progressi.") + "</div>" +
    '<textarea id="paste-area" placeholder="[LESSON]&#10;title: …&#10;…&#10;[/EXERCISE]"></textarea>' +
    '<div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap">' +
    '<button class="btn" onclick="Q.importaBlocco()">Importa la lezione</button>' +
    '<button class="btn ghost" onclick="Q.scaricaLezione()">Scarica la lezione come capsula</button></div>' +
    '<div id="parse-result"></div></div>' +
    '<div class="card"><h3>Il blocco per il tutore</h3>' +
    '<p class="sub">' + Q.i("L'argomento si cambia nel Percorso. Qui trovi il blocco da incollare nel tutore.") + "</p>" +
    '<div style="margin:0 0 12px"><b>Difficoltà:</b><div style="margin-top:8px">' + Q.sceltaDifficolta() + "</div></div>" +
    '<pre class="block" id="tutor-block">' + Q.esc(blocco) + "</pre>" +
    '<div style="margin-top:12px"><button class="btn" onclick="Q.copia(document.getElementById(\'tutor-block\').textContent, this)">Copia negli appunti</button>' +
    '<button class="btn ghost" onclick="Q.scaricaTesto(\'blocco-tutore.txt\', document.getElementById(\'tutor-block\').textContent)">Scarica come .txt</button></div>' +
    "</div>" +
    '<div class="card"><h3>La voce</h3>' +
    '<p class="sub">' + Q.i("La voce che legge le parole. «Automatica» è la migliore del computer.") + "</p>" +
    '<select class="voce-scelta" onchange="Q.scegliVoceN(parseInt(this.value, 10))">' +
    '<option value="-1"' + (Q.voce() ? "" : " selected") + '>Automatica (la migliore installata)</option>' +
    Q.vociItaliane().map(function (v, i) {
      return '<option value="' + i + '"' + ((v.voiceURI || v.name) === Q.voce() ? " selected" : "") + ">" + Q.esc(v.name) + "</option>";
    }).join("") +
    "</select>" +
    (Q.vociItaliane().length ? "" : '<p class="hint">Nessuna voce trovata: ricarica la pagina.</p>') +
    "</div>" +
    Q.cardCaratteri() +
    Q.cardAdottate() +
    Q.cardBackup() +
    "</div>";
};

/* La difficoltà fuori dall'ingranaggio: nel blocco per il tutore
   si cambia anche lì, senza aprire il menu. */
Q.sceltaDifficolta = function (compatto) {
  var cur = Q.schwierigkeit();
  var t = '<div style="display:flex;gap:8px;flex-wrap:wrap">';
  Q.SCHWIERIGKEITEN.forEach(function (s) {
    var attiva = s.id === cur;
    t += '<button type="button" onclick="Q.waehleSchwierigkeit(\'' + s.id + '\')" title="' + Q.esc(s.kurz) + '"' +
      ' style="' + (compatto ? '' : 'flex:1 1 150px;') + 'cursor:pointer;font-family:inherit;text-align:' + (compatto ? 'center' : 'left') + ';' +
      'border-radius:10px;padding:' + (compatto ? '7px 16px' : '9px 13px') + ';' +
      'border:1.5px solid ' + (attiva ? 'var(--accent)' : 'var(--line)') + ';' +
      'background:' + (attiva ? 'var(--accent)' : 'var(--bg-soft)') + ';' +
      'color:' + (attiva ? 'var(--accent-ink)' : 'var(--ink)') + ';font-weight:600;">' +
      '<span style="font-size:14.5px">' + Q.esc(s.nome) + '</span>' +
      (compatto ? '' : '<br><span style="font-size:11.5px;font-weight:400;opacity:.8">' + Q.esc(s.kurz) + '</span>') + '</button>';
  });
  return t + '</div>';
};

/* La scheda dei caratteri: un rigo di chip per slot, ognuno scritto
   col suo font. "Tema" restituisce la scelta al tema. */
Q.cardCaratteri = function () {
  var h = '<div class="card"><h3>I caratteri</h3>' +
    '<p class="sub">' + Q.i("Il carattere di titolo, intestazioni e testo — sopra a tutti i temi. «Tema» lascia decidere al tema.") + "</p>";
  h += Q.SCHRIFT_SLOTS.map(function (slot) {
    var chips = Q.SCHRIFTEN.filter(function (f) { return slot.fonten.indexOf(f.id) >= 0; }).map(function (f) {
      var attivo = (Q.schrift(slot.id) || "standard") === f.id;
      return '<button type="button" onclick="Q.waehleSchrift(\'' + slot.id + '\', \'' + (f.id === "standard" ? "" : f.id) + '\')"' +
        ' style="cursor:pointer;font-family:' + (f.stack || "inherit").replace(/"/g, "&quot;") + ';text-align:center;border-radius:10px;padding:7px 13px;' +
        'border:1.5px solid ' + (attivo ? "var(--accent)" : "var(--line)") + ';' +
        'background:' + (attivo ? "var(--accent)" : "var(--bg-soft)") + ';' +
        'color:' + (attivo ? "var(--accent-ink)" : "var(--ink)") + ';font-weight:600;font-size:14.5px">' + Q.esc(f.nome) + "</button>";
    }).join("");
    return '<div style="margin:12px 0 0"><b>' + slot.nome + ':</b><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' + chips + "</div></div>";
  }).join("");
  return h + "</div>";
};

/* Le lezioni adottate col trascinamento vivono nei progressi:
   qui si elencano e si possono togliere. */
Q.cardAdottate = function () {  var adottate = Q.stato.lezioniAdottate || {};
  var chiavi = Object.keys(adottate);
  if (!chiavi.length) return "";
  var html = '<div class="card"><h3>Lezioni adottate</h3>' +
    '<p class="sub">' + Q.i("Lezioni entrate trascinando: vivono qui, dentro i progressi.") + "</p>";
  chiavi.forEach(function (id) {
    var l = adottate[id];
    html += '<div class="roadmap-item"><div class="t"><b>' + Q.esc(l.titolo) + "</b>" +
      (l.argomento ? '<br><span style="color:var(--muted);font-size:12.5px">' + Q.esc(Q.titoloArgomento(l.argomento)) + "</span>" : "") + "</div>" +
      '<button class="btn ghost" onclick="Q.chiediRimuoviAdottata(\'' + Q.esc(id) + '\')">Rimuovi</button></div>';
  });
  return html + "</div>";
};

Q.chiediRimuoviAdottata = function (id) {
  if (!confirm("Togliere questa lezione? Le carte restano.")) return;
  Q.rimuoviAdottata(id);
  Q.render();
};

Q.cardBackup = function () {
  return '<div class="card"><h3>Copie di sicurezza</h3>' +
    '<p class="sub">' + (Q.storageOK
      ? Q.i("Tutto si salva da solo. Scarica una copia ogni tanto: dentro c'è tutto.")
      : Q.i("Questo browser non ricorda: salva una copia a ogni sessione.")) + "</p>" +
    '<div style="margin:14px 0"><button class="btn" style="font-size:15px;padding:10px 18px" onclick="Q.esportaBackup()">Salva una copia dei progressi</button></div>' +
    '<button class="btn ghost" onclick="Q.copia(JSON.stringify(Q.stato), this, function (ok) { if (ok) { Q.stato.lezioniDaBackup = 0; Q.salvaStato(); } })">Copia il testo di riserva</button>' +
    '<h3 style="margin-top:22px">Rimetti tutto a posto</h3>' +
    '<p class="sub">' + Q.i("Importa la tua copia per ripristinare lo stato dell'applicazione.") + "</p>" +
    '<input type="file" id="import-file" accept=".json,application/json" style="font-size:13px;margin-bottom:10px">' +
    '<textarea id="import-area" style="min-height:110px" placeholder="…o incolla qui il testo della copia"></textarea>' +
    '<div style="margin-top:10px"><button class="btn" onclick="Q.importa()">Ripristina la copia</button></div>' +
    '<h3 style="margin-top:22px">Azioni irreversibili</h3>' +
    '<p class="sub">' + Q.i("Cancella tutto, per sempre. Prima l'app scarica una copia.") + "</p>" +
    '<button class="btn danger" onclick="Q.azzeraTutto()">Azzera tutto</button></div>';
};

Q.importaBlocco = function () {
  var box = document.getElementById("parse-result");
  var t = document.getElementById("paste-area").value;
  if (!t.trim()) {
    box.innerHTML = '<div class="notice">Il blocco non c’è ancora: incollalo qui sopra, poi importa.</div>';
    return;
  }
  var esito = Q.adottaTesto(t);
  if (esito.ripristinata) {
    box.innerHTML = '<div class="notice"><b>Copia ripristinata:</b> tutto torna com\'era.</div>';
    document.getElementById("paste-area").value = "";
    Q.render();
    return;
  }
  if (esito.errore || (!esito.aggiunte && !esito.aggiornate)) {
    box.innerHTML = '<div class="notice">' + Q.esc(esito.errore || "Nessuna lezione riconosciuta nel blocco.") +
      '<p class="hint">' + Q.i("È il testo che il tutore scrive alla fine. Copialo tutto.") + "</p></div>";
    return;
  }
  var l = Q.parseBlocco(t);
  var parti = [];
  if (l.vocabolario.length) parti.push(l.vocabolario.length + (l.vocabolario.length === 1 ? " parola" : " parole"));
  if (l.grammatica.length) parti.push(l.grammatica.length + (l.grammatica.length === 1 ? " nota" : " note"));
  if (l.esercizi.length) parti.push(l.esercizi.length + (l.esercizi.length === 1 ? " esercizio" : " esercizi"));
  box.innerHTML = '<div class="notice"><b>Lezione ' + (esito.aggiornate ? "aggiornata" : "adottata") + ":</b> " + Q.esc(l.titolo) +
    (parti.length ? " · " + Q.esc(parti.join(" · ")) : "") + "</div>";
  document.getElementById("paste-area").value = "";
  Q.render();
};

Q.scaricaLezione = function () {
  var box = document.getElementById("parse-result");
  var l = Q.parseBlocco(document.getElementById("paste-area").value);
  if (!l.vocabolario.length && !l.grammatica.length && !l.esercizi.length) {
    box.innerHTML = '<div class="notice">Nulla di riconosciuto: la capsula non è scaricata. Un blocco lezione deve contenere almeno una sezione [VOCAB], [GRAMMAR] o [EXERCISE].</div>';
    return;
  }
  var num = Math.min(99, Q.maxLezioneNum + 1);
  var pad = num < 10 ? "0" : "";
  var nome = "lezione-" + pad + num + ".js";
  Q.scaricaTesto(nome, Q.lezioneToJS(l));
  box.innerHTML = '<div class="notice"><b>Capsula scaricata:</b> ' + Q.esc(nome) + " — " + Q.esc(l.titolo) + " · " + l.vocabolario.length +
    " parole · " + l.grammatica.length + " note di grammatica · " + l.esercizi.length + " esercizi" +
    (l.problemi.length ? "<br>" + Q.esc(l.problemi.join(" ")) : "") +
    '<p class="hint">' + Q.i("La lezione intera in un file: tenilo da parte, o trascinalo qui per importarlo.") + "</p></div>";
};

Q.copia = function (testo, btn, callback) {
  function fatto(ok) {
    if (btn) {
      btn.textContent = ok ? "Copiato ✓" : "Copia non riuscita: seleziona il testo e copia a mano";
      setTimeout(function () { btn.textContent = "Copia negli appunti"; }, 2500);
    }
    if (callback) callback(ok);
  }
  function ripiego() {
    var ta = document.createElement("textarea");
    ta.value = testo; document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta); fatto(ok);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(testo).then(function () { fatto(true); }, ripiego);
  } else ripiego();
};

/* ---------- riserva (backup) ---------- */
Q.importa = function () {
  var file = document.getElementById("import-file");
  var testo = document.getElementById("import-area").value;
  var fallito = function (problemi) {
    alert(problemi && problemi.length
      ? "Riserva rifiutata:\n- " + problemi.slice(0, 8).join("\n- ") + (problemi.length > 8 ? "\n- … e altri " + (problemi.length - 8) : "")
      : "Non sembra una copia di riserva valida.");
  };
  if (file && file.files && file.files[0]) {
    var r = new FileReader();
    r.onload = function () { if (Q.importaBackup(r.result, fallito)) { Q.vai("percorso"); } };
    r.readAsText(file.files[0]);
  } else if (testo.trim()) {
    if (Q.importaBackup(testo, fallito)) { Q.vai("percorso"); }
  } else {
    alert("Scegli un file, o incolla prima il testo della riserva.");
  }
};

Q.azzeraTutto = function () {
  var a = Q.stato.lezioniAdottate || {};
  var vuoto = !Object.keys(Q.stato.carte).length && !Object.keys(Q.stato.lezioniViste).length &&
    !Q.stato.tentativi.length && !Object.keys(a).length;
  if (vuoto) {
    if (!confirm("Cancellare TUTTO? Non si può annullare.")) return;
  } else {
    Q.esportaBackup();
    if (!confirm("La copia è scaricata: conservala. Cancellare TUTTO? Non si può annullare.")) return;
  }
  Q.stato = Q.statoFresco();
  Q.salvaStato();
  Q._sess = null; Q._rivelo = false;
  Q.assorbiLezioni();
  Q.vai("percorso");
};

/* ---------- trascina e rilascia ----------
   Un file .js di lezione, o il blocco lezione del tutore salvato
   come .txt, trascinati nella finestra: la lezione entra nei
   progressi, senza toccare la cartella lezioni/. */
Q._dragProf = 0;

Q.leggiFileDrop = function (file, fatto) {
  var r = new FileReader();
  r.onload = function () { fatto(String(r.result)); };
  r.onerror = function () { fatto(null); };
  r.readAsText(file);
};

Q.initDrag = function () {
  window.addEventListener("dragenter", function (e) {
    e.preventDefault();
    Q._dragProf++;
    document.body.classList.add("drag-over");
  });
  window.addEventListener("dragleave", function () {
    Q._dragProf--;
    if (Q._dragProf <= 0) { Q._dragProf = 0; document.body.classList.remove("drag-over"); }
  });
  window.addEventListener("dragover", function (e) { e.preventDefault(); });
  window.addEventListener("drop", function (e) {
    e.preventDefault();
    Q._dragProf = 0;
    document.body.classList.remove("drag-over");
    var files = e.dataTransfer && e.dataTransfer.files;
    if (!files || !files.length) return;
    var fatte = [], errori = [], daLeggere = files.length, ripristinata = false;
    Array.prototype.forEach.call(files, function (f) {
      Q.leggiFileDrop(f, function (testo) {
        if (testo == null) {
          errori.push(f.name + ": non leggibile");
        } else {
          var es = Q.adottaTesto(testo);
          if (es.errore) errori.push(f.name + ": " + es.errore);
          else if (es.ripristinata) { ripristinata = true; fatte.push(f.name); }
          else fatte.push(f.name + (es.aggiunte ? "" : " (aggiornata)"));
        }
        if (--daLeggere === 0) {
          var msg = "";
          if (ripristinata) msg = "Copia di sicurezza ripristinata: tutto torna com'era.";
          else if (fatte.length === 1) msg = "Lezione adottata: " + fatte[0] + ". Ora vive nei tuoi progressi.";
          else if (fatte.length > 1) msg = "Lezioni adottate: " + fatte.join(", ") + ". Ora vivono nei tuoi progressi.";
          if (errori.length) msg += (msg ? " " : "") + "Non adottate: " + errori.join("; ") + ".";
          if (msg) { Q._avviso = msg; Q.vai("percorso"); }
        }
      });
    });
  });
};

/* ---------- scopri: le parole del giorno ----------
   Una parola la manda il Wikizionario: la sua interfaccia è
   aperta e non dà problemi di CORS, e basta una richiesta
   veloce. L'altra viene da un elenco locale, ognuna col suo
   indirizzo sul vocabolario Treccani, dove si legge davvero:
   niente proxy, niente attese. Se il Wikizionario non
   risponde, entrambe arrivano dall'elenco locale. */
Q._scopri = null;

Q.scopriUnTentativo = function (t) {
  return new Promise(function (ris, rej) {
    var ctl = (typeof AbortController === "function") ? new AbortController() : null;
    var scad = setTimeout(function () { if (ctl) ctl.abort(); rej(new Error("tempo scaduto")); }, t.tempo || 8000);
    fetch(t.url, ctl ? { signal: ctl.signal } : {})
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function (testo) {
        clearTimeout(scad);
        if (t.json) {
          try { testo = JSON.parse(testo).contents || ""; } catch (e) { throw new Error("risposta non leggibile"); }
        }
        ris(testo);
      })
      .catch(function (e) { clearTimeout(scad); rej(e); });
  });
};

/* Il Wikizionario: la sua interfaccia manda le intestazioni
   CORS se gli si passa origin=*, quindi la richiesta è
   diretta e veloce. La parola del giorno sta nella pagina
   principale. */
/* La pagina intera è pesante (centinaia di kilobyte): prima si
   chiede solo l'elenco delle sezioni (pochi byte), poi solo la
   sezione della parola del giorno. Se qualcosa va storto, si
   riprova con la pagina intera. */
Q.scopriWikizionario = function () {
  return Q.scopriSezioneWikizionario().catch(function (e1) {
    if (typeof console !== "undefined" && console.warn) console.warn("Scopri: sezione non presa, si prova la pagina intera:", e1 && e1.message);
    return Q.scopriPaginaIntera();
  });
};

Q.scopriSezioneWikizionario = function () {
  var base = "https://it.wiktionary.org/w/api.php";
  var elenco = base + "?action=parse&page=Pagina_principale&prop=sections&format=json&formatversion=2&origin=*";
  return Q.scopriUnTentativo({ url: elenco, tempo: 10000 }).then(function (testo) {
    var dati = JSON.parse(testo);
    var lista = (dati && dati.parse && dati.parse.sections) || [];
    var num = "";
    for (var i = 0; i < lista.length; i++) {
      if (/parola\s+del\s+giorno/i.test(lista[i].line || "")) { num = lista[i].index; break; }
    }
    if (num === "") throw new Error("sezione non trovata");
    var sezione = base + "?action=parse&page=Pagina_principale&prop=text&section=" + num + "&format=json&formatversion=2&origin=*";
    return Q.scopriUnTentativo({ url: sezione, tempo: 15000 }).then(function (t2) {
      var d2 = JSON.parse(t2);
      var html = d2 && d2.parse && d2.parse.text;
      if (!html) throw new Error("risposta inattesa");
      var p = Q.scopriParseWikizionario(html);
      if (!p) throw new Error("parola non trovata");
      return [p];
    });
  });
};

Q.scopriPaginaIntera = function () {
  var api = "https://it.wiktionary.org/w/api.php?action=parse&page=Pagina_principale&prop=text&format=json&formatversion=2&origin=*";
  return Q.scopriUnTentativo({ url: api, tempo: 20000 }).then(function (testo) {
    var dati = JSON.parse(testo);
    var html = dati && dati.parse && dati.parse.text;
    if (!html) throw new Error("risposta inattesa");
    var p = Q.scopriParseWikizionario(html);
    if (!p) throw new Error("parola non trovata");
    return [p];
  });
};

Q.scopriParseWikizionario = function (html) {
  html = String(html || "");
  /* la vera intestazione della sezione, non la voce che ne ha
     l'indice in cima alla pagina */
  var mh = null, m, reH = /<h[23][^>]*>[\s\S]*?<\/h[23]>/g;
  while ((m = reH.exec(html))) {
    if (/parola\s+del\s+giorno/i.test(m[0].replace(/<[^>]*>/g, " "))) { mh = m; break; }
  }
  /* col pezzo di sezione l'intestazione può mancare: allora
     vale tutto il pezzo arrivato */
  var sezione;
  if (!mh) {
    if (!/<a\s[^>]*href="\/wiki\//.test(html) && html.indexOf("Continua a leggere") === -1) return null;
    sezione = html;
  } else {
    sezione = html.slice(mh.index);
    var dopo = sezione.slice(mh[0].length).search(/<h[23][^>]*>/);
    if (dopo > 0) sezione = sezione.slice(0, mh[0].length + dopo);
  }
  /* la parola: il collegamento "Continua a leggere la voce…"
     se c'è, altrimenti l'ultimo collegamento interno; la pagina
     principale non è mai la parola del giorno */
  var slug = null, leggi = sezione.match(/<a\s[^>]*href="(\/wiki\/[^":#]+)"[^>]*>(?:(?!<\/a>)[\s\S])*?Continua a leggere/i);
  if (leggi && leggi[1] !== "/wiki/Pagina_principale") slug = leggi[1].replace(/^\/wiki\//, "");
  if (!slug) {
    var tutti = (sezione.match(/<a\s[^>]*href="\/wiki\/([^":#]+)"/g) || [])
      .filter(function (a) { return a.indexOf("Pagina_principale") === -1; });
    if (!tutti.length) return null;
    slug = tutti[tutti.length - 1].match(/href="\/wiki\/([^":#]+)"/)[1];
  }
  var parola = Q.scopriDecodifica(slug.replace(/_/g, " ")).trim();
  if (!parola) return null;
  return { parola: parola, slug: slug, url: "https://it.wiktionary.org/wiki/" + slug,
           fonte: "Wikizionario", spiega: Q.scopriSpiega(sezione, parola) };
};

/* La definizione vera, dalla voce della parola: nella sezione
   in italiano, la prima lista ordinata (quella sotto "Nome",
   "Nome proprio", "Verbo"…), e solo il suo primo punto. */
Q.scopriDefinizione = function (slug) {
  if (!slug) return Promise.reject(new Error("nessuna parola"));
  var url = "https://it.wiktionary.org/w/api.php?action=parse&page=" + encodeURIComponent(slug) +
    "&prop=text&format=json&formatversion=2&origin=*&redirects=1";
  return Q.scopriUnTentativo({ url: url, tempo: 15000 }).then(function (testo) {
    var dati = JSON.parse(testo);
    var html = dati && dati.parse && dati.parse.text;
    if (!html) throw new Error("risposta inattesa");
    var def = Q.scopriPrimaDefinizione(html);
    if (!def) throw new Error("nessuna definizione");
    return def;
  });
};

Q.scopriPrimaDefinizione = function (html) {
  var h = String(html || "");
  /* la sezione in italiano, fino alla lingua dopo */
  var mh = null, m, reH = /<h([234])[^>]*>[\s\S]*?<\/h\1>/g;
  while ((m = reH.exec(h))) {
    if (/^\s*italiano\s*$/i.test(m[0].replace(/<[^>]*>/g, " "))) { mh = m; break; }
  }
  /* senza la sezione in italiano meglio niente: la voce potrebbe
     essere solo in altre lingue */
  var ita = mh ? h.slice(mh.index) : "";
  if (mh) {
    var reFine = mh[1] === "2" ? /<h2[\s>]/ : mh[1] === "3" ? /<h[23][\s>]/ : /<h[234][\s>]/;
    var dopo = ita.slice(mh[0].length).search(reFine);
    if (dopo > 0) ita = ita.slice(0, mh[0].length + dopo);
  }
  var ol = ita.match(/<ol[^>]*>[\s\S]*?<\/ol>/i);
  if (!ol) return "";
  /* via le sotto-liste prima di prendere il primo punto: si salta
     il tag di apertura, o la lista intera verrebbe cancellata */
  var corpo = ol[0].slice(ol[0].indexOf(">") + 1).replace(/<(ol|ul)[^>]*>[\s\S]*?<\/\1>/gi, " ");
  var li = corpo.match(/<li[^>]*>([\s\S]*?)<\/li>/i);
  if (!li) return "";
  var prima = ita.slice(0, ita.indexOf(ol[0]));
  var sottotitolo = "", sm, hs = /<h[345][^>]*>[\s\S]*?<\/h[345]>/gi;
  while ((sm = hs.exec(prima))) sottotitolo = sm[0].replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  var testo = Q.scopriDecodifica(li[1].replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
  if (!testo) return "";
  if (testo.length > 400) {
    var taglio = testo.slice(60).search(/[.;]/);
    testo = taglio >= 0 ? testo.slice(0, 61 + taglio) : testo.slice(0, 300);
  }
  return (sottotitolo ? sottotitolo + " — " : "") + testo;
};

Q.scopriDecodifica = function (s) {
  return String(s || "")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&agrave;/g, "à").replace(/&egrave;|&eacute;/g, "è").replace(/&igrave;/g, "ì")
    .replace(/&ograve;/g, "ò").replace(/&ugrave;/g, "ù")
    .replace(/&#(\d+);/g, function (_, n) { return String.fromCharCode(+n); });
};

/* La spiegazione: via i tag PRIMA di ogni pulizia di segni,
   altrimenti i `<a href=…>` rimangono a metà e finiscono in
   pagina. I collegamenti alle altre lingue (class="extiw") li
   butto subito: della voce non c'entrano. */
Q.scopriSpiega = function (testo, parola) {
  testo = String(testo || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<title[\s\S]*?<\/title>/gi, " ")
    .replace(/<a[^>]*class="[^"]*extiw[^"]*"[^>]*>[\s\S]*?<\/a>/gi, " ")
    .replace(/<sup[\s\S]*?<\/sup>/gi, " ")
    .replace(/^Title:.*$/gim, " ")
    .replace(/^URL Source:.*$/gim, " ")
    .replace(/^Markdown Content:\s*$/gim, " ")
    .replace(/<[^>]*>/g, " ");
  testo = Q.scopriDecodifica(testo)
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[#*`>|]+/g, " ");
  /* ricerca senza accenti: la voce è "mistagògo", l'indirizzo "mistagogo" */
  var senzaAccenti = function (s) {
    return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  };
  var t = testo.replace(/\s+/g, " ").trim();
  var tn = senzaAccenti(t).toLowerCase();
  var orig = (tn.length === t.length) ? t : tn;
  var bersaglio = senzaAccenti(parola).toLowerCase();
  var forti = /[–\[]|\bs\.\s*[fm]\.|\bagg\.|\bavv\.|\bv\.\s*(?:tr|intr|pron|rifl)/;
  var mm, meglio = "", quasi = "", lungo = "";
  var re = new RegExp(bersaglio.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
  while ((mm = re.exec(tn))) {
    var pezzo = orig.slice(mm.index, mm.index + 460);
    var taglio = pezzo.slice(60).search(/[.;]/);
    if (taglio >= 0) pezzo = pezzo.slice(0, 61 + taglio);
    else pezzo = pezzo.slice(0, 300);
    pezzo = pezzo.trim();
    if (pezzo.length < 60 || /https?:|markdown|javascript/i.test(pezzo)) continue;
    if (!lungo || pezzo.length > lungo.length) lungo = pezzo;
    if (!quasi && /:/.test(pezzo.slice(0, 40))) quasi = pezzo;
    if (!meglio && forti.test(pezzo.slice(0, 60))) meglio = pezzo;
    if (meglio) return meglio;
  }
  return quasi || lungo;
};

/* L'elenco locale: la seconda parola di ogni giorno, e la
   riserva se il Wikizionario non risponde. Ogni parola rimanda
   alla sua pagina del vocabolario Treccani; qui solo
   l'indirizzo, niente definizioni scritte da me. */
Q.SCOPRI_FALLBACK = ["meriggiare", "sfumatura", "menzogna", "bozzolo",
  "scintilla", "pretesto", "ozio", "attimo", "lavagna", "lucciola",
  "tregua", "gufo", "bussola", "velluto", "aurora", "piovra",
  "lampo", "mugnaio", "semaforo", "grotta", "fienile", "vespro",
  "timpano", "ardesia", "zattera", "grinta", "astuzia", "capanna",
  "mulino", "crogiolo"];

Q.scopriFallback = function () {
  var g = Q.oggi(), n = 0;
  for (var i = 0; i < g.length; i++) n = (n * 31 + g.charCodeAt(i)) % 100000;
  return [Q.SCOPRI_FALLBACK[n % Q.SCOPRI_FALLBACK.length],
          Q.SCOPRI_FALLBACK[(n + 7) % Q.SCOPRI_FALLBACK.length]].map(function (p) {
    return { parola: p, url: "https://www.treccani.it/vocabolario/" + p + "/",
             fonte: "Treccani (elenco locale)" };
  });
};

Q.scopriCache = function () {
  try {
    var c = JSON.parse(localStorage.getItem("quaderno-scopri") || "null");
    /* v 2: le cache delle versioni vecchie (anche con la data di
       oggi) non valgono piu'. E le cache di riserva (web giu')
       non restano: al via successiva si riprova il web. */
    if (c && c.v === 2 && !c.fallback && c.giorno === Q.oggi() && c.parole && c.parole.length) return c;
  } catch (e) {}
  return null;
};

Q.scopriCarica = function () {
  if (typeof fetch !== "function") {
    /* senza rete niente cache: le parole locali si mostrano e
       al prossimo avvio si riprova il web */
    Q._scopri = "errore";
    if (Q.vista === "scopri") Q.render();
    return;
  }
  Q.scopriWikizionario().catch(function (e) {
    if (typeof console !== "undefined" && console.warn) console.warn("Scopri: il Wikizionario non risponde:", e && e.message);
    return [];
  }).then(function (web) {
    if (!web.length) {
      /* l'inciuccio non si ricorda: appena l'app riparte, la
         richiesta al Wikizionario si rifà da sola */
      Q._scopri = "errore";
      try { localStorage.removeItem("quaderno-scopri"); } catch (e) {}
      if (Q.vista === "scopri") Q.render();
      return;
    }
    var p = web[0];
    var libere = Q.scopriFallback().filter(function (f) {
      return p.parola.toLowerCase() !== f.parola.toLowerCase();
    });
    var parole = [p].concat(libere.slice(0, 2 - 1));
    Q._scopri = null;
    try { localStorage.setItem("quaderno-scopri", JSON.stringify({ v: 2, giorno: Q.oggi(), parole: parole, fallback: false })); } catch (e) {}
    if (Q.vista === "scopri") Q.render();
    /* la definizione completa arriva un attimo dopo e rinfresca
       la scheda; se non arriva, resta il riassunto del box */
    Q.scopriDefinizione(p.slug).then(function (def) {
      p.spiega = def;
      try {
        var c = Q.scopriCache();
        if (c && c.parole[0] && c.parole[0].parola === p.parola) {
          c.parole[0].spiega = def;
          localStorage.setItem("quaderno-scopri", JSON.stringify(c));
        }
      } catch (e) {}
      if (Q.vista === "scopri") Q.render();
    }, function () {});
  });
};

/* La ricerca parte all'avvio: con una sola richiesta veloce
   è già pronta quando si apre la scheda. */
Q.scopriAvvia = function () {
  if (Q.scopriCache() || Q._scopri === "in corso") return;
  Q._scopri = "in corso";
  Q.scopriCarica();
};

Q.scopriRiprova = function () {
  Q._scopri = null;
  try { localStorage.removeItem("quaderno-scopri"); } catch (e) {}
  Q.render();
};

Q.scopriCard = function (parole, fallback) {
  var coda = fallback
    ? '<p class="hint">' + Q.i("Il Wikizionario non risponde: parole dall'elenco locale.") + ' <button class="btn ghost" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.scopriRiprova()">Riprova</button></p>'
    : "";
  return '<div class="card"><h3>Parole di oggi</h3>' +
    '<p class="sub scopri-sorgenti">' + Q.i("Parole da ") +
    '<a href="https://it.wiktionary.org/wiki/Pagina_principale" target="_blank" rel="noopener noreferrer">Wikizionario</a>' + Q.i(" e dal ") +
    '<a href="https://www.treccani.it/" target="_blank" rel="noopener noreferrer">vocabolario Treccani</a>.</p>' +
    '<div class="scopri-griglia">' + parole.map(function (p) {
      return '<div class="scopri-parola"><span class="scopri-fonte">' + Q.esc(p.fonte) + "</span>" +
        '<div class="scopri-voce">' + Q.bottoneParla(p.parola, "Ascolta la parola") + '<a href="' + Q.esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + Q.esc(p.parola) + "</a></div>" +
        (p.spiega ? '<div class="scopri-spiega">' + Q.esc(p.spiega) + "</div>" : "") +
        "</div>";
    }).join("") + "</div>" + coda + "</div>";
};

Q.viewScopri = function () {
  var c = Q.scopriCache();
  var scheda;
  if (c) scheda = Q.scopriCard(c.parole, !!c.fallback);
  /* il web adesso non risponde: le parole locali, con Riprova;
     al prossimo avvio dell'app si riprova da solo */
  else if (Q._scopri === "errore") scheda = Q.scopriCard(Q.scopriFallback(), true);
  else {
    if (Q._scopri !== "in corso") { Q._scopri = "in corso"; Q.scopriCarica(); }
    scheda = '<div class="card"><h3>Parole di oggi</h3><p class="hint">' + Q.i("Le cerco sul web… un momento.") + "</p></div>";
  }
  return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:0 18px;align-items:start">' +
    scheda + Q.cardFalsi() + "</div>";
};

/* ---------- avvio ---------- */
Q.VISTE = {
  percorso: Q.viewPercorso, ripasso: Q.viewRipasso,
  verbi: Q.viewVerbi, scopri: Q.viewScopri,
  strumenti: Q.viewStrumenti
};

/* Le carte e i giudizi d'esercizio che gli esempi avevano
   lasciato nei progressi escono: gli esempi non valgono niente. */
Q.pulisciEsempi = function () {
  var titoli = {};
  Q.LEZIONI.forEach(function (l) { if (Q.lezioneEsempio(l)) titoli[l.titolo] = true; });
  var tolti = 0;
  Object.keys(Q.stato.carte).forEach(function (k) {
    var c = Q.stato.carte[k];
    if (c.lezione && titoli[c.lezione]) { delete Q.stato.carte[k]; tolti++; }
    /* Le carte delle vecchie parole d'interfaccia («Lessico del
       quaderno») escono: il lessico ora è il vocabolario vero. */
    if (c.lessico) { delete Q.stato.carte[k]; tolti++; }
  });
  Object.keys(Q.stato.esercizi).forEach(function (d) {
    var daEsempio = Q.LEZIONI.some(function (l) {
      return Q.lezioneEsempio(l) && (l.esercizi || []).some(function (e) { return e.domanda === d; });
    });
    if (daEsempio) { delete Q.stato.esercizi[d]; tolti++; }
  });
  if (tolti) Q.salvaStato();
  return tolti;
};

Q.boot = function () {
  Q.applicaTema(Q.tema());
  Q.schriftenAnwenden();
  Q.animazioni();
  /* Le voci del sistema arrivano anche dopo il via: se l'utente
     guarda la lista in Strumenti, si aggiornano da sole. */
  if (typeof window.speechSynthesis !== "undefined") {
    try { speechSynthesis.onvoiceschanged = function () { if (Q.vista === "strumenti") Q.render(); }; } catch (e) {}
  }
  Q.ripristinaSpecchio(function () {
    Q.initDrag();
    Q.scopriAvvia();
    Q.caricaLezioni(function () {
    Q.pulisciEsempi();
    Q.LEZIONI.filter(function (l) { return !Q.lezioneEsempio(l); }).forEach(function (l) { Q.aggiungiCarte(l); });
    Q.vai(Q.VISTE[Q.ui().vista] ? Q.ui().vista : "percorso");
    });
  });
};

Q.boot();
