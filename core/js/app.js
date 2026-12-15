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
Q.T = function (chiave) { var d = Q.DIZIONARIO; return (d && d[chiave]) || chiave; };

/* Il prefisso delle impostazioni: ogni quaderno le sue (niveau,
   tema, tempo…). Deriva dalla patente di lingua; senza patente,
   "quaderno". */
function chiaveImp() { return (Q.LINGUA && Q.LINGUA.chiave) || "quaderno"; }
/* Il codice della voce del browser (it-IT, de-DE…). */
function voceCodice() {
  var id = (Q.LINGUA && Q.LINGUA.id) || "it";
  return id + "-" + id.toUpperCase();
}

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
Q._lessicoChiave = function (s) {
  /* Come il confronto delle risposte: in tedesco ä/ae sono una
     parola, ma ä/a restano due parole diverse. */
  if (typeof Q.piegaScelta === "function") return Q.piegaScelta(s);
  return String(s == null ? "" : s).toLowerCase().trim().replace(/\s+/g, " ");
};
Q.lessicoMappa = function () {
  if (!Q._lessicoMappa) {
    var m = {};
    Q.lessicoVivo().forEach(function (e) {
      m[Q._lessicoChiave(e.parola)] = e.significato;
    });
    Q._lessicoMappa = m;
  }
  return Q._lessicoMappa;
};
Q.significatoDi = function (parola) {
  var s = Q.lessicoMappa()[Q._lessicoChiave(parola)];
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
/* Il popup del lessico si tiene dentro la finestra: se la parola è
   troppo a destra, si sposta a sinistra quel tanto che basta. */
Q.lessicoDentro = function (el) {
  if (!el || !el.getBoundingClientRect || typeof window === "undefined") return;
  var r = el.getBoundingClientRect();
  /* la larghezza vera della finestra, senza barra di scorrimento:
     regge anche lo zoom e il telefono */
  var vw = (document.documentElement && document.documentElement.clientWidth) || window.innerWidth;
  var aDestra = vw - 12 - r.left;
  var aSinistra = r.right - 12;
  var versoDestra = !(aDestra < 260 && aSinistra > aDestra);
  var largo = Math.max(180, Math.min(340, versoDestra ? aDestra : aSinistra));
  if (el.classList) el.classList.toggle("destra", !versoDestra);
  if (el.style && el.style.setProperty) el.style.setProperty("--lessico-largo", largo + "px");
};

Q.toccaLessico = function (el) { Q.lessicoDentro(el); el.classList.toggle("aperto"); };

document.addEventListener("mouseover", function (e) {
  var el = e.target && e.target.closest ? e.target.closest(".lessico") : null;
  if (el) Q.lessicoDentro(el);
});
/* Cliccare fuori dal popup del lessico lo chiude: sulla parola lo
   apre o lo chiude lei, altrove si richiude da sé. */
document.addEventListener("click", function (e) {
  var aperti = document.querySelectorAll(".lessico");
  for (var i = 0; i < aperti.length; i++) {
    if (aperti[i].classList.contains("aperto") && !aperti[i].contains(e.target)) {
      aperti[i].classList.remove("aperto");
    }
  }
});

Q.vista = "percorso";
Q.TABS = [
  ["percorso", Q.T("Percorso")], ["lessico", Q.T("Lessico")],
  ["esercizi", Q.T("Esercizi")], ["verbi", Q.T("Verbi")], ["strumenti", Q.T("Strumenti")]
];

/* ---------- guscio ---------- */
Q.renderNav = function () {
  var n = Q.carteScadenza().length;
  var m = Q.eserciziPronti();
  var schede = Q.TABS.map(function (t) {
    var badge = (t[0] === "lessico" && n) ? " (" + n + ")" : ((t[0] === "esercizi" && m) ? " (" + m + ")" : "");
    return '<button class="' + (Q.vista === t[0] ? "active" : "") + '"' + (Q.vista === t[0] ? ' aria-current="page"' : "") + ' onclick="Q.vai(\'' + t[0] + '\')">' + t[1] + badge + "</button>";
  }).join("");
  /* Il menu piccolo: livello, difficoltà, risposte.
     Un div invece di un button, perché gli stili dei temi per i
     bottoni del nav non ci entrino. Due tratti laterali uguali con
     un auto-margin tengono le schede al centro esatto; l'ingranaggio
     resta nel flusso. */
  document.getElementById("nav").innerHTML =
    '<span aria-hidden="true" style="flex:0 0 44px;margin-left:auto"></span>' + schede +
    '<span id="ingranaggio-huelle" style="position:relative;display:inline-block;flex:0 0 44px;margin-right:auto;box-sizing:border-box">' +
    '<div role="button" tabindex="0" aria-expanded="' + (Q.menuOffen ? "true" : "false") + '"' +
    Q.T(' title="Impostazioni: livello, difficoltà, messaggi"') +
    ' onclick="Q.menUmschalten()" style="cursor:pointer;width:44px;box-sizing:border-box;padding:10px 0 8px;text-align:center;font-size:23px;line-height:1;color:' +
    (Q.menuOffen ? "var(--ink)" : "var(--muted)") + '">⚙</div>' +
    (Q.menuOffen ? Q.menUInhalt() : "") + "</span>";
};

/* Clic altrove: il menu si chiude da sé. I clic su nodi tolti dal
   rendering (per esempio l'ingranaggio stesso, il cui onclick
   ricostruisce il nav) non contano come «fuori». */
/* La tastiera fa quello che fa il mouse: Invio o spazio su un
   finto bottone, Escape chiude i menu aperti. */
document.addEventListener("keydown", function (e) {
  var el = e.target;
  if ((e.key === "Enter" || e.key === " ") && el && el.getAttribute &&
      el.getAttribute("role") === "button" && el.tagName !== "BUTTON") {
    e.preventDefault();
    if (el.click) el.click();
  }
  if (e.key === "Escape") {
    var chiuso = Q._menuTemi || Q._menuNotifiche || Q.menuOffen;
    Q._menuTemi = false; Q._temiEsotici = false; Q._menuNotifiche = false; Q.menuOffen = false;
    if (chiuso) Q.render();
  }
});

document.addEventListener("click", function (e) {
  if (!Q.menuOffen) return;
  if (!e.target || (document.contains && !document.contains(e.target))) return;
  var huelle = document.getElementById("ingranaggio-huelle");
  if (huelle && !huelle.contains(e.target)) { Q.menuOffen = false; if (Q.render) Q.render(); }
});

/* ---------- impostazioni del tutore, dentro l'ingranaggio ----------
   Servono tutte al blocco per il tutore: il livello decide il
   CEFR e il suo profilo, la difficoltà il carattere, e le
   risposte dicono quanto dura la lezione. */
Q.menuOffen = false;
Q.menUmschalten = function () { Q.menuOffen = !Q.menuOffen; if (Q.render) Q.render(); };

Q.NIVEAUS = ["A1", "A2", "B1", "B2", "C1", "C2"];
Q.niveau = function () {
  try {
    var nv = localStorage.getItem(chiaveImp()+"-niveau");
    return Q.NIVEAUS.indexOf(nv) >= 0 ? nv : "B2";
  } catch (e) { return "B2"; }
};
Q.waehleNiveau = function (nv) {
  try { if (Q.NIVEAUS.indexOf(nv) >= 0) localStorage.setItem(chiaveImp()+"-niveau", nv); } catch (e) {}
  if (Q.render) Q.render();
};

/* Difficoltà: il carattere del tutore, dal piano alla sfida. */
Q.SCHWIERIGKEITEN = (Q.LINGUA && Q.LINGUA.schwierigkeiten) || [
  { id: "facile",   nome: Q.T("Facile"),   kurz: Q.T("Ti aiuta con pazienza.") },
  { id: "media",    nome: Q.T("Media"),    kurz: Q.T("Aiuta e stimola.") },
  { id: "difficile", nome: Q.T("Difficile"), kurz: Q.T("Chiede precisione, corregge tutto.") }
];
Q.schwierigkeit = function () {
  try { return localStorage.getItem(chiaveImp()+"-schwierigkeit") || ((Q.LINGUA && Q.LINGUA.difficolta) || "media"); }
  catch (e) { return "media"; }
};
Q.waehleSchwierigkeit = function (id) {
  try {
    if (Q.SCHWIERIGKEITEN.some(function (s) { return s.id === id; })) localStorage.setItem(chiaveImp()+"-schwierigkeit", id);
    else localStorage.removeItem(chiaveImp()+"-schwierigkeit");
  } catch (e) {}
  if (Q.render) Q.render();
};

/* Varietà: la tinta regionale dell'italiano che il tutore usa e
   mette negli esempi. Di default l'italiano comune, senza tinte. */
Q.VARIETA = (Q.LINGUA && Q.LINGUA.varieta) || [
  { id: "standard", nome: "Standard", kurz: "l'italiano comune, senza tinte locali" },
  { id: "nord",     nome: "Nord",     kurz: "tinta dell'italiano regionale settentrionale" },
  { id: "centro",   nome: "Centro",   kurz: "tinta dell'italiano regionale centrale" },
  { id: "sud",      nome: "Sud",      kurz: "tinta dell'italiano regionale meridionale" }
];
Q.varieta = function () {
  var prima = (Q.LINGUA && Q.LINGUA.varietaPrima) || "standard";
  try { return localStorage.getItem(chiaveImp()+"-varieta") || prima; } catch (e) { return prima; }
};
Q.waehleVarieta = function (id) {
  try { if (Q.VARIETA.some(function (v) { return v.id === id; })) localStorage.setItem(chiaveImp()+"-varieta", id); } catch (e) {}
  if (Q.render) Q.render();
};

/* Messaggi per lezione: dopo altrettanti miei messaggi arriva il
   blocco. Contati alla lettera nel blocco del tutore. */
Q.tempo = function () {
  try {
    var t = parseInt(localStorage.getItem(chiaveImp()+"-tempo"), 10);
    return t >= 1 && t <= 6 ? t : 2;
  } catch (e) { return 2; }
};
Q.waehleTempo = function (valore) {
  var t = parseInt(valore, 10);
  if (!(t >= 1 && t <= 6)) t = 2;
  try { localStorage.setItem(chiaveImp()+"-tempo", String(t)); } catch (e) {}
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
  return '<div class="gear-panel" style="position:absolute;top:calc(100% - 8px);right:0;z-index:90;background:var(--card);color:var(--ink);' +
    'border:1px solid var(--line);border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.28);padding:14px;min-width:230px">' +
    Q.T('<div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em">Livello</div>') +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px">' + chips + "</div>" +
    Q.T('<div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-top:14px">Difficoltà del tutore</div>') +
    diff +
    Q.T('<div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-top:14px">Varietà</div>') +
    '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:8px">' + varieta + "</div>" +
    '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px">' +
      Q.T('<div><div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em">Messaggi per lezione</div>') +
      Q.T('<div style="font-size:12px;opacity:.8">i miei messaggi, poi arriva il blocco</div></div>') +
      '<div style="display:flex;align-items:center;gap:6px">' +
        Q.T('<div role="button" tabindex="0" title="Meno" onclick="Q.tempoSchritt(-1)"') +
        ' style="cursor:pointer;width:36px;height:36px;line-height:33px;text-align:center;font-size:21px;font-weight:700;user-select:none;border:1px solid var(--line);border-radius:9px;background:var(--bg-soft);color:var(--ink)">−</div>' +
        '<input type="number" min="1" max="6" step="1" value="' + Q.tempo() + '" onchange="Q.waehleTempo(this.value)"' +
        ' style="width:44px;flex:0 0 44px;padding:7px 2px;border:1px solid var(--line);border-radius:8px;background:transparent;color:var(--ink);font-size:15px;text-align:center;appearance:textfield">' +
        Q.T('<div role="button" tabindex="0" title="Più" onclick="Q.tempoSchritt(1)"') +
        ' style="cursor:pointer;width:36px;height:36px;line-height:33px;text-align:center;font-size:21px;font-weight:700;user-select:none;border:1px solid var(--line);border-radius:9px;background:var(--bg-soft);color:var(--ink)">+</div>' +
      "</div>" +
    "</div>" +
    "</div>";
};

Q.vai = function (v) {
  /* Lessico o Esercizi di nuovo mentre una sessione è in corso:
     torna alla scelta, come "← Indietro". */
  if (v === Q.vista && (v === "lessico" || v === "esercizi") && Q._sess) { Q.annulla(); return; }
  /* Percorso riparte sempre dall'indice del libro. */
  if (v === "percorso") { Q.ui().gruppo = ""; Q.ui().aperta = ""; Q.uiSalva(); }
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
  /* Il nastro del libro è nato con l'altezza del capitolo prima
     (libro.js): ora scivola alla sua, poi l'inline si pulisce
     così il telefono e i temi restano padroni dell'altezza. */
  var seg = app.querySelector ? app.querySelector(".libro .segnalibro") : null;
  if (seg && seg.style && seg.style.height && Q._segnalibroH) {
    var meta = Q._segnalibroH;
    var scorri = function () {
      seg.style.height = meta + "px";
      setTimeout(function () { seg.style.height = ""; }, 520);
    };
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(scorri);
    else setTimeout(scorri, 30);
  }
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
/* Il registro è in core/js/temi.js: un elenco solo per
   tutti i quaderni, ognuno prende le sue lingue. */
Q.TEMI = Q.temiDi((Q.LINGUA && Q.LINGUA.id) || "it");
Q.tema = function () {
  try { return localStorage.getItem(chiaveImp()+"-tema") || (Q.TEMI[0] && Q.TEMI[0].id) || "oliva"; }
  catch (e) { return (Q.TEMI[0] && Q.TEMI[0].id) || "oliva"; }
};
Q._temaAttivo = Q._temaAttivo || Q.TEMI[0].id;

/* ---------- le stagioni: spettacoli legati ai temi ----------
   Neve al Natale, foglie d'autunno, bretzel in Baviera: il tema
   li chiama, da soli si tolgono. E l'invito al Natale, una
   stagione sì e una no, arriva dalla campanella. */
Q.schnee = function () {
  var alt = document.getElementById("schnee");
  var gewuenscht = false;
  try { gewuenscht = Q.tema() === "weihnachten" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { gewuenscht = Q.tema() === "weihnachten"; }
  if (!gewuenscht) { if (alt) alt.remove(); return; }
  if (alt || !document.body) return;
  var w = document.createElement("div");
  w.id = "schnee";
  w.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden";
  for (var i = 0; i < 34; i++) {
    var f = document.createElement("span");
    var groesse = (2 + Math.random() * 3).toFixed(1);
    f.style.cssText = "position:absolute;top:-10px;border-radius:50%;background:#ffffff;" +
      "width:" + groesse + "px;height:" + groesse + "px;" +
      "box-shadow:0 0 4px rgba(255,255,255,.55);" +
      "left:" + (Math.random() * 100).toFixed(2) + "%;" +
      "opacity:" + (0.45 + Math.random() * 0.45).toFixed(2) + ";" +
      "animation:q-schnee " + (9 + Math.random() * 9).toFixed(1) + "s linear " + (-Math.random() * 18).toFixed(1) + "s infinite;" +
      "will-change:transform";
    w.appendChild(f);
  }
  document.body.appendChild(w);
  if (!Q._schneeStil) {
    Q._schneeStil = true;
    var st = document.createElement("style");
    st.textContent = "@keyframes q-schnee { 0% { transform: translate3d(0, -12px, 0) } 50% { transform: translate3d(26px, 55vh, 0) } 100% { transform: translate3d(-14px, 110vh, 0) } }";
    document.head.appendChild(st);
  }
}
Q.laub = function () {
  var alt = document.getElementById("laub");
  var gewuenscht = false;
  try { gewuenscht = Q.tema() === "herbst" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { gewuenscht = Q.tema() === "herbst"; }
  if (!gewuenscht) { if (alt) alt.remove(); return; }
  if (alt || !document.body) return;
  var w = document.createElement("div");
  w.id = "laub";
  w.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden";
  var farben = ["#b35c2a", "#9c481a", "#c98a2e", "#8a6a1e", "#a04a20"];
  for (var i = 0; i < 16; i++) {
    var f = document.createElement("span");
    var g = (7 + Math.random() * 7).toFixed(1);
    f.style.cssText = "position:absolute;top:-16px;width:" + g + "px;height:" + g + "px;" +
      "background:" + farben[i % farben.length] + ";" +
      "border-radius:72% 0 72% 0;" +
      "left:" + (Math.random() * 100).toFixed(2) + "%;" +
      "opacity:" + (0.5 + Math.random() * 0.4).toFixed(2) + ";" +
      "animation:q-laub " + (11 + Math.random() * 10).toFixed(1) + "s linear " + (-Math.random() * 20).toFixed(1) + "s infinite;" +
      "will-change:transform";
    w.appendChild(f);
  }
  document.body.appendChild(w);
  if (!Q._laubStil) {
    Q._laubStil = true;
    var st = document.createElement("style");
    st.textContent = "@keyframes q-laub { 0% { transform: translate3d(0, -16px, 0) rotate(0deg) } 50% { transform: translate3d(-38px, 55vh, 0) rotate(210deg) } 100% { transform: translate3d(24px, 110vh, 0) rotate(440deg) } }";
    document.head.appendChild(st);
  }
}
Q.bretzel = function () {
  var alt = document.getElementById("bretzel");
  var gewuenscht = false;
  try { gewuenscht = Q.tema() === "bayern" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { gewuenscht = Q.tema() === "bayern"; }
  if (!gewuenscht) { if (alt) alt.remove(); return; }
  if (alt || !document.body) return;
  var w = document.createElement("div");
  w.id = "bretzel";
  w.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden";
  var brez = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 460 455'%3E%3Cdefs%3E%3Cmask id='h'%3E%3Crect width='460' height='455' fill='white'/%3E%3Cpath d='M0 0 C0 3.9 -0.17 4.78 -1.98 7.95 C-2.4 8.71 -2.82 9.46 -3.25 10.24 C-3.7 11.05 -4.16 11.86 -4.62 12.69 C-9.44 21.53 -13.1 30.37 -16 40 C-16.32 41.04 -16.63 42.09 -16.96 43.16 C-25.47 74.3 -22.33 107.65 -6.54 135.83 C-1.49 144.4 4.88 152.08 12 159 C10.62 162.09 9.05 164.2 6.65 166.58 C5.97 167.26 5.29 167.94 4.59 168.64 C3.49 169.72 3.49 169.72 2.37 170.83 C1.62 171.58 0.86 172.33 0.09 173.1 C-2.31 175.49 -4.72 177.87 -7.12 180.25 C-8.75 181.87 -10.38 183.49 -12.01 185.11 C-16 189.08 -20 193.04 -24 197 C-28.46 195.35 -31.69 193.04 -35.25 189.94 C-35.82 189.44 -36.39 188.95 -36.98 188.44 C-64.15 164.77 -82.77 130.5 -85.75 94.25 C-87.33 69.53 -83.5 47.12 -66.69 27.88 C-47.96 7.88 -27.18 -0.66 0 0 Z' transform='translate(170,104)' fill='black'/%3E%3Cpath d='M0 0 C20.37 -1.07 41.07 4.22 56.73 17.88 C57.48 18.58 58.23 19.28 59 20 C60.28 21.16 60.28 21.16 61.58 22.34 C74.06 34.16 81.57 49.23 85 66 C85.18 66.75 85.37 67.51 85.56 68.28 C88.74 87.88 84.88 109.59 78 128 C77.74 128.7 77.48 129.39 77.22 130.11 C69.68 150.1 58.64 166.47 44 182 C43.42 182.62 42.83 183.25 42.23 183.89 C37.65 188.65 32.67 193.58 27 197 C23.47 196.62 21.78 195.15 19.33 192.67 C18.63 191.97 17.93 191.27 17.21 190.55 C16.47 189.79 15.72 189.03 14.95 188.25 C14.18 187.47 13.41 186.7 12.62 185.9 C10.15 183.42 7.7 180.93 5.25 178.44 C3.58 176.76 1.91 175.07 0.25 173.39 C-3.84 169.27 -7.93 165.14 -12 161 C-10.39 157.6 -8.56 155.34 -5.94 152.62 C16.33 128.21 22.33 97.81 20.9 65.66 C19.51 44.44 11.59 23.18 0.19 5.36 C-0.2 4.58 -0.6 3.8 -1 3 C-0.67 2.01 -0.34 1.02 0 0 Z' transform='translate(286,104)' fill='black'/%3E%3C/mask%3E%3C/defs%3E%3Cg mask='url(%23h)'%3E%3Cpath fill='%23DC6E1E' d='M55.38 88.81 C41.3 104.99 31.19 123.48 25 144 C24.53 145.57 24.53 145.57 24.04 147.16 C10.84 195.44 24.66 248 48.52 290.49 C52.54 297.32 57.19 303.71 62 310 C63.12 311.47 63.12 311.47 64.27 312.97 C72.37 323.17 81.35 333.29 91.38 341.64 C93.74 343.62 95.86 345.79 98 348 C97.55 348.41 97.11 348.82 96.64 349.25 C89.91 355.68 84.8 362.52 83.63 372.01 C83.41 382.44 86.01 391.82 93.33 399.54 C101.2 406.43 109.1 408.51 119.47 408.3 C129.79 407.42 135.88 402.09 143 395 C143.6 394.41 144.19 393.82 144.8 393.22 C148.9 389.17 152.96 385.1 157 381 C157.64 381.18 158.28 381.36 158.93 381.54 C161.95 382.38 164.97 383.19 168 384 C169.06 384.29 169.06 384.29 170.15 384.58 C201.21 392.99 235.29 396.05 267 389 C267.74 388.84 268.48 388.69 269.24 388.53 C277.81 386.72 286.1 384.48 294.36 381.54 C297.57 380.88 298.26 381.32 301 383 C302.4 384.27 303.74 385.59 305.05 386.96 C305.81 387.74 306.57 388.52 307.36 389.33 C308.94 390.97 310.52 392.61 312.09 394.26 C319.1 401.44 325.98 407.28 336.3 408.34 C347.02 408.46 355.19 406.66 363.18 399.2 C370.58 390.28 373.01 380.32 372 369 C370.2 362.42 366.24 357.22 362 352 C360.67 350.33 359.33 348.67 358 347 C359.67 345.48 361.33 343.96 363 342.44 C363.5 341.98 364.01 341.52 364.53 341.04 C367.31 338.51 370.12 336.04 373 333.62 C404.69 305.87 424.97 263.78 433 223 C433.15 222.28 433.3 221.56 433.45 220.82 C441.42 181.55 435.14 139.68 413.54 105.73 C391.19 72.14 357.85 50.43 318.69 41.69 C299.81 38.49 279.64 38.65 261 43 C259.73 43.29 258.46 43.58 257.14 43.88 C249.16 45.86 241.7 48.55 234.14 51.73 C232.59 52.36 232.59 52.36 231 53 C230.34 53.28 229.68 53.55 229 53.84 C225.71 54.1 223.24 52.68 220.25 51.38 C161.68 26.93 98.16 42.95 55.38 88.81 Z'/%3E%3Cpath fill='%23BE5001' d='M0 0 C9.16 0.04 17.36 2.36 24 9 C24.33 10.61 24.59 12.24 24.81 13.88 C25.49 17.59 25.73 18.72 28.44 21.5 C29.28 22 30.13 22.49 31 23 C34 25 34 25 34.96 28.43 C35.25 29.91 35.54 31.39 35.81 32.88 C42.79 66.58 57.21 95.95 81 121 C81.47 121.5 81.94 122 82.42 122.52 C94.12 134.97 107.35 144.32 122 153 C122.73 153.48 123.47 153.96 124.22 154.45 C127.43 156.59 127.43 156.59 131.12 156.56 C133.19 154.96 133.19 154.96 135.06 152.31 C138 150 138 150 140.55 149.97 C142.48 150.2 144.41 150.45 146.33 150.72 C149.73 151.08 152.01 150.65 155 149 C156.79 145.67 156.25 140.74 156 137 C155.78 136.36 155.56 135.73 155.33 135.07 C155 133 155 133 155.98 131.42 C156.76 130.66 156.76 130.66 157.55 129.88 C158.13 129.3 158.71 128.72 159.31 128.13 C159.95 127.51 160.59 126.9 161.25 126.27 C161.89 125.63 162.54 124.99 163.2 124.33 C165.27 122.29 167.35 120.27 169.44 118.25 C170.84 116.87 172.24 115.49 173.64 114.11 C177.08 110.73 180.54 107.36 184 104 C182.37 99.78 179.22 97.04 176.03 93.98 C174.81 92.78 173.58 91.58 172.36 90.38 C170.45 88.51 168.53 86.65 166.61 84.8 C145.56 64.45 128.84 38.69 127.89 8.54 C127.88 5.69 127.91 2.85 128 0 C140.03 0.45 148.02 3.99 157 12 C161 16.39 161 16.39 161 19 C160.18 19.56 159.35 20.11 158.5 20.69 C155.66 22.84 155.66 22.84 155.44 26.5 C155.77 29.97 155.77 29.97 157.5 32.44 C160.05 34.39 160.05 34.39 163.81 33.56 C165.92 33.44 165.92 33.44 168 34 C170.14 36.52 171.65 39.15 173.26 42.03 C175.36 45.61 177.88 48.44 180.71 51.44 C182 53 182 53 182 55 C182.66 55 183.32 55 184 55 C184 55.66 184 56.32 184 57 C184.99 57.33 185.98 57.66 187 58 C188.69 59.44 188.69 59.44 190 61 C190 61.66 190 62.32 190 63 C190.66 63 191.32 63 192 63 C192 63.66 192 64.32 192 65 C192.64 65.27 193.28 65.54 193.94 65.81 C196 67 196 67 197 70 C198.32 70.68 199.66 71.35 201 72 C203.25 74 203.25 74 205 76 C205 76.66 205 77.32 205 78 C205.56 78.23 206.11 78.45 206.69 78.69 C210.32 80.75 213.23 83.41 215.06 87.19 C216.27 89.53 217.6 90.04 220 91 C220 91.66 220 92.32 220 93 C220.66 93 221.32 93 222 93 C222 93.66 222 94.32 222 95 C222.66 95 223.32 95 224 95 C224 95.66 224 96.32 224 97 C224.6 97.26 225.19 97.52 225.81 97.78 C228.18 99.1 229.38 100.39 231.06 102.5 C233.01 104.94 234.33 106.22 237 108 C237 108.66 237 109.32 237 110 C237.99 110.33 238.98 110.66 240 111 C241.71 112.62 243.37 114.29 245 116 C245.76 116.72 246.53 117.44 247.31 118.19 C249 120 249 120 249 122 C249.66 122 250.32 122 251 122 C251 122.66 251 123.32 251 124 C251.66 124 252.32 124 253 124 C253 124.66 253 125.32 253 126 C253.99 126.33 254.98 126.66 256 127 C256 127.66 256 128.32 256 129 C256.99 129.33 257.98 129.66 259 130 C259 130.66 259 131.32 259 132 C259.66 132 260.32 132 261 132 C260.83 132.66 260.67 133.32 260.5 134 C259.73 138.63 258.86 144.72 261 149 C264.96 151.07 267.75 151.07 272.12 150.5 C277.67 149.78 277.67 149.78 281 152 C281 152.66 281 153.32 281 154 C281.66 154 282.32 154 283 154 C283 154.66 283 155.32 283 156 C283.66 156 284.32 156 285 156 C287.62 158.37 287.62 158.37 290 161 C290 161.66 290 162.32 290 163 C291.32 163.66 292.64 164.32 294 165 C294 165.66 294 166.32 294 167 C294.56 167.21 295.11 167.41 295.69 167.62 C298.86 169.51 300.69 172.15 303 175 C303.99 175.66 304.98 176.32 306 177 C306 177.66 306 178.32 306 179 C306.99 179.33 307.98 179.66 309 180 C309 180.66 309 181.32 309 182 C309.55 182.23 310.1 182.45 310.67 182.69 C313.69 184.39 315.81 186.55 318.25 189 C319.59 190.33 319.59 190.33 320.95 191.69 C323 194 323 194 323 196 C323.99 196.33 324.98 196.66 326 197 C326 197.66 326 198.32 326 199 C326.56 199.21 327.11 199.41 327.69 199.62 C330.26 201.15 331.73 203.01 333.56 205.34 C336.06 208.23 339.04 210.59 342 213 C341.63 215.54 341.34 216.71 339.36 218.41 C338.69 218.81 338.01 219.21 337.31 219.62 C336.65 220.03 335.98 220.43 335.3 220.85 C326.87 225.06 316.86 225.67 307.88 222.69 C300.02 219.03 293.55 212.04 287.99 205.51 C283.07 199.41 283.07 199.41 276.11 196.77 C272.91 197.57 270.04 198.72 267 200 C264.59 200.7 262.18 201.37 259.75 202 C258.49 202.34 257.24 202.67 255.95 203.02 C220.57 212.07 181.13 210.54 146.56 199.11 C145.62 198.81 144.69 198.51 143.73 198.2 C142.91 197.92 142.09 197.64 141.24 197.35 C138.37 196.9 137.39 197.38 135 199 C133.55 200.34 132.16 201.74 130.8 203.18 C130.01 204 129.21 204.83 128.38 205.69 C126.73 207.42 125.08 209.16 123.44 210.9 C115.71 218.87 107.76 224.08 96.44 224.31 C86.97 224.22 79.79 221.7 72.82 215.2 C65.41 206.25 63.06 196.35 64 185 C65.75 178.42 69.76 173.21 74 168 C74.72 167.1 75.44 166.2 76.19 165.27 C76.79 164.52 77.38 163.77 78 163 C76.33 161.48 74.67 159.96 73 158.44 C72.5 157.98 71.99 157.52 71.47 157.04 C68.69 154.51 65.88 152.04 63 149.62 C26.55 117.7 4.24 66.74 0 19 C-0.29 12.66 -0.19 6.34 0 0 Z' transform='translate(20,184)'/%3E%3Cpath fill='%23BE5000' d='M0 0 C-0.34 0.58 -0.67 1.17 -1.02 1.77 C-2.46 5.05 -1.71 7.57 -1 11 C0.16 12.36 0.16 12.36 3.31 12.44 C7.25 12.4 7.25 12.4 9.44 9 C9.95 8.01 10.47 7.02 11 6 C11.89 6.58 11.89 6.58 12.79 7.16 C17.42 10.25 17.42 10.25 22.69 10.5 C23.83 9.76 23.83 9.76 25 9 C26.09 8.46 27.19 7.93 28.31 7.38 C29.2 6.92 30.09 6.47 31 6 C31.8 7.48 31.8 7.48 32.62 9 C34.69 12.29 34.69 12.29 38.06 12.56 C40.91 12.16 40.91 12.16 42.94 11 C44.69 7.69 43.58 4.64 43 1 C44 -1 44 -1 46.7 -1.96 C50.46 -3 54.23 -4 58 -5 C58.98 -5.31 59.96 -5.61 60.98 -5.93 C87.12 -13.36 117.47 -6.29 140.87 6.33 C164.14 19.52 184.61 42.88 192 69 C192.95 77.31 193.03 85.07 188 92 C187.3 93.05 186.6 94.1 185.88 95.19 C180.38 101.38 172.89 103.22 165 104 C164.84 102.71 164.68 101.41 164.52 100.08 C163.17 89.79 161.49 80.46 157 71 C156.51 69.92 156.02 68.85 155.51 67.74 C151.25 59.12 145.76 52.7 139 46 C138.38 45.34 137.75 44.69 137.11 44.01 C126.94 34.07 112.66 28.83 99 26 C97.81 25.71 97.81 25.71 96.59 25.41 C90.18 24.39 83.48 24.86 77 25 C76.15 25.02 75.29 25.03 74.41 25.05 C65.01 25.68 55.25 29.67 47 34 C47.65 37.87 49.5 40.55 51.62 43.81 C59.77 56.61 65.16 68.58 64 84 C63.13 87.1 61.88 89.41 60 92 C59.3 93.05 58.6 94.1 57.88 95.19 C52.38 101.38 44.89 103.22 37 104 C36.84 102.71 36.68 101.41 36.52 100.08 C34.46 84.36 29.8 71.73 22 58 C21.34 58 20.68 58 20 58 C18.55 60.64 17.12 63.29 15.69 65.94 C15.08 67.04 15.08 67.04 14.46 68.17 C9.86 76.74 7.6 84.94 6.31 94.56 C6.12 95.93 6.12 95.93 5.92 97.33 C5.61 99.55 5.3 101.78 5 104 C-3.51 103.39 -9.85 101.38 -15.89 95 C-22.24 86.84 -22.96 79.09 -22 69 C-20.84 64.7 -19.06 60.94 -17 57 C-16.34 55.7 -15.68 54.4 -15.03 53.1 C-9.85 43.04 -9.85 43.04 -6.75 39.25 C-4.69 37.08 -4.69 37.08 -5 34 C-27.69 24.06 -49.1 21.83 -72.69 30.25 C-91.53 37.93 -107.14 53.03 -115.6 71.49 C-120.03 82.03 -121.68 92.69 -123 104 C-131.51 103.39 -137.85 101.38 -143.89 95 C-150.24 86.84 -150.96 79.09 -150 69 C-148.84 64.7 -147.05 60.95 -145 57 C-144.43 55.82 -143.86 54.63 -143.27 53.41 C-130.24 26.99 -107.65 8.36 -80.44 -2.38 C-78.64 -2.95 -76.82 -3.49 -75 -4 C-73.75 -4.37 -72.5 -4.74 -71.21 -5.12 C-47.01 -11.69 -23.3 -7.84 0 0 Z' transform='translate(207,80)'/%3E%3Cpath fill='%23BE5101' d='M0 0 C1.38 24.28 -3.67 48.28 -12 71 C-12.23 71.66 -12.47 72.33 -12.71 73.01 C-19.42 92.12 -29.68 109.99 -42 126 C-43.12 127.47 -43.12 127.47 -44.26 128.96 C-52.78 139.7 -62.27 150.42 -73 159 C-74.49 160.21 -74.49 160.21 -76 161.44 C-76.99 162.21 -76.99 162.21 -78 163 C-81.67 161.46 -83.99 159.25 -86.77 156.43 C-88.1 155.09 -88.1 155.09 -89.46 153.71 C-90.38 152.78 -91.3 151.84 -92.25 150.88 C-93.19 149.92 -94.14 148.97 -95.09 148.01 C-97.4 145.68 -99.7 143.34 -102 141 C-98.9 137.86 -95.75 134.85 -92.44 131.94 C-63.28 105.73 -45.76 74.03 -36.3 36.15 C-36.07 35.27 -35.85 34.38 -35.62 33.47 C-35.23 31.93 -34.85 30.38 -34.49 28.84 C-33.24 23.86 -31.36 22.63 -27 20 C-25.08 17.35 -25 15.96 -24.94 12.62 C-23.69 7.82 -21.62 6.75 -17.47 4.29 C-11.33 1.09 -7.03 -0.15 0 0 Z' transform='translate(436,184)'/%3E%3Cpath fill='%23DB6D1D' d='M0 0 C2.84 1.29 4.88 2.64 7.06 4.86 C7.61 5.42 8.16 5.98 8.73 6.55 C9.29 7.13 9.86 7.71 10.44 8.31 C11.28 9.17 11.28 9.17 12.13 10.04 C13.19 11.11 14.25 12.19 15.3 13.27 C17.52 15.53 19.76 17.76 22 20 C29.67 27.67 37.33 35.33 45 43 C44 45 44 45 41.91 45.78 C14.68 52.66 -15.89 52.27 -43 45 C-41.41 41.12 -38.91 38.68 -35.95 35.75 C-35.21 35.01 -35.21 35.01 -34.45 34.26 C-32.86 32.69 -31.28 31.13 -29.69 29.56 C-28.63 28.52 -27.57 27.47 -26.52 26.42 C-24.56 24.48 -22.61 22.55 -20.65 20.62 C-18.09 18.09 -15.54 15.55 -13 13 C-8.67 8.67 -4.33 4.33 0 0 Z' transform='translate(227,310)'/%3E%3Cpath fill='%23BE5101' d='M0 0 C1.18 16.07 -3 32.6 -10 47 C-10.32 47.65 -10.63 48.3 -10.96 48.97 C-16.65 60.38 -23.99 69.99 -33 79 C-37.04 78.79 -39.05 76.29 -41.77 73.53 C-43.1 72.18 -43.1 72.18 -44.46 70.8 C-45.84 69.38 -45.84 69.38 -47.25 67.94 C-48.19 66.98 -49.14 66.02 -50.09 65.06 C-52.4 62.71 -54.7 60.36 -57 58 C-56.62 57.49 -56.23 56.98 -55.83 56.45 C-52.81 52.42 -49.79 48.38 -46.81 44.31 C-46.16 43.42 -45.51 42.53 -44.83 41.61 C-42.94 39.03 -42.94 39.03 -41.51 36.17 C-40.76 35.1 -40.76 35.1 -40 34 C-37.98 33.97 -35.96 33.94 -33.94 34.06 C-31.78 34.16 -31.78 34.16 -29.5 32.44 C-27.4 29.02 -27.37 26.93 -28 23 C-30.36 20.53 -30.36 20.53 -33 19 C-29.78 11.4 -23.75 6.18 -16.39 2.8 C-10.69 0.56 -6.1 -0.46 0 0 Z' transform='translate(308,184)'/%3E%3C/g%3E%3C/svg%3E\")";
  for (var i = 0; i < 6; i++) {
    var b = document.createElement("span");
    var g = (14 + Math.random() * 8).toFixed(1);
    b.style.cssText = "position:absolute;top:-36px;width:" + g + "px;height:" + g + "px;" +
      "background:" + brez + " no-repeat center / contain;" +
      "left:" + (Math.random() * 100).toFixed(2) + "%;" +
      "opacity:" + (0.45 + Math.random() * 0.35).toFixed(2) + ";" +
      "animation:q-bretzel " + (15 + Math.random() * 12).toFixed(1) + "s linear " + (-Math.random() * 25).toFixed(1) + "s infinite;" +
      "will-change:transform";
    w.appendChild(b);
  }
  document.body.appendChild(w);
  if (!Q._bretzelStil) {
    Q._bretzelStil = true;
    var st = document.createElement("style");
    st.textContent = "@keyframes q-bretzel { 0% { transform: translate3d(0,-36px,0) rotate(-12deg) } 50% { transform: translate3d(-28px,55vh,0) rotate(9deg) } 100% { transform: translate3d(20px,110vh,0) rotate(-10deg) } }";
    document.head.appendChild(st);
  }
}
Q.weihnachtenZeit = function () {
  try {
    var d = new Date(), m = d.getMonth(), t = d.getDate();
    return (m === 11 && t >= 10) || (m === 0 && t <= 10);
  } catch (e) { return false; }
}
Q.weihnachtenSaison = function () {
  try { var d = new Date(); return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear(); }
  catch (e) { return 0; }
}
Q.togliWeihnachtenEinladung = function () {
  Q.stato.weihnachtenEinladung = Q.weihnachtenSaison();
  Q.salvaStato();
  Q.render();
};

/* Carnevale: da febbraio a metà marzo, e solo nel quaderno italiano
   (è una festa italiana). Stessa macchina del Natale. */
Q.carnevaleZeit = function () {
  try {
    var d = new Date(), m = d.getMonth(), t = d.getDate();
    return m === 1 || (m === 2 && t <= 15);
  } catch (e) { return false; }
}
Q.carnevaleSaison = function () {
  try { return new Date().getFullYear(); } catch (e) { return 0; }
}
Q.togliCarnevaleEinladung = function () {
  Q.stato.carnevaleEinladung = Q.carnevaleSaison();
  Q.salvaStato();
  Q.render();
}

/* Un solo <link> tema attivo alla volta, ma tutti precaricati
   come preload (fetch senza applicazione): cambiare tema è
   promuovere il foglio già scaricato e retrocedere il vecchio a
   preload, nello stesso giro sincrono — niente href scambiato a
   vuoto col lampo del tema di casa in mezzo, niente cascata
   mista. Se il foglio nuovo non è ancora arrivato, il vecchio
   resta acceso finché il suo load non scatta. */
Q._fogliTema = {};
Q.applicaTema = function (id) {
  /* Il tema si cerca in tutto il registro (TEMI_TUTTI), non solo
     nell'elenco della lingua: anche i temi «esotici» dell'altro
     quaderno, scelti dal menu, devono poter accendersi. */
  var t = Q.TEMI[0];
  Q.TEMI.forEach(function (x) { if (x.id === id) t = x; });
  if (t.id !== id) Q.TEMI_TUTTI.forEach(function (x) { if (x.id === id) t = x; });
  if (!document.head || !document.createElement) { Q.schnee(); Q.laub(); Q.bretzel(); return; }
  /* Il link nato con la pagina (scritto nell'head col tema
     memorizzato) è il primo foglio attivo; tutti gli altri temi
     nascono come preload: scaricano senza applicarsi mai. */
  var pool = Q._fogliTema.perId || (Q._fogliTema.perId = {});
  var uguale = function (u) { return String(u || "").split("?")[0].split("#")[0]; };
  if (!Q._fogliTema.attivo) {
    var iniziale = document.getElementById("tema-css");
    if (iniziale) {
      Q._fogliTema.attivo = iniziale;
      Q.TEMI_TUTTI.forEach(function (x) {
        if (uguale(iniziale.getAttribute("href")) === uguale(x.file)) pool[x.id] = iniziale;
      });
    }
  }
  Q.TEMI_TUTTI.forEach(function (x) {
    if (pool[x.id]) return;
    var f = document.createElement("link");
    f.rel = "preload";
    f.as = "style";
    /* Un preload scaricato non espone .sheet: il suo arrivo lo
       segniamo noi, così lo scambio sa subito se può partire. */
    f._caricato = false;
    f.addEventListener("load", function () { f._caricato = true; }, { once: true });
    f.setAttribute("href", x.file);
    f.onerror = function () { if (pool[x.id] === f) delete pool[x.id]; };
    document.head.appendChild(f);
    pool[x.id] = f;
  });
  /* Il foglio del tema non arriva? (deploy vecchio, file assente,
     cache marcia) Se quel tema era acceso, si torna al tema di
     casa e la campanella spiega il perché. */
  var token = (Q._temaRichiesta = (Q._temaRichiesta || 0) + 1);
  var casa = Q.TEMI[0];
  var nuovo = pool[t.id];
  /* Halbfertige Wechsel von vorhin zurücknehmen: kein zweites
     Blatt darf als stylesheet offenbleiben und per Reihenfolge
     im Kopf über das neue gewinnen. */
  Q.TEMI_TUTTI.forEach(function (x) {
    var f = pool[x.id];
    if (f && f !== nuovo && f !== Q._fogliTema.attivo && f.rel === "stylesheet") {
      f.as = "style"; f.rel = "preload";
    }
  });
  var ripiega = function () {
    if (token !== Q._temaRichiesta || !casa || t.id === casa.id) return;
    try { localStorage.setItem(chiaveImp()+"-tema", casa.id); } catch (e) {}
    if (Q.notifica) Q.notifica(Q.T("Il tema non è arrivato: il file non c'è sul sito. Probabilmente basta ripubblicare l'app."));
    Q.applicaTema(casa.id);
  };
  if (!nuovo) { ripiega(); Q.schnee(); Q.laub(); Q.bretzel(); return; }
  var attivaOra = function () {
    if (token !== Q._temaRichiesta) return;
    var vecchio = Q._fogliTema.attivo;
    if (vecchio && vecchio !== nuovo) {
      vecchio.as = "style";
      vecchio.rel = "preload";
      if (vecchio.id === "tema-css") vecchio.removeAttribute("id");
    }
    nuovo.as = "";
    nuovo.rel = "stylesheet";
    nuovo.id = "tema-css";
    nuovo.disabled = false;
    nuovo.onerror = function () { if (Q._temaAttivo === t.id) ripiega(); };
    Q._fogliTema.attivo = nuovo;
    Q._temaAttivo = t.id;
    if (Q.render) Q.render();
  };
  if (nuovo.sheet || nuovo._caricato || nuovo === Q._fogliTema.attivo) attivaOra();
  else {
    /* Nicht auf das (vielleicht nie gefeuerte) Preload-load warten:
       das Blatt jetzt als echtes Stylesheet aktivieren — der Fetch
       startet garantiert, der Wächter unten vollendet den Wechsel,
       sobald das Blatt da ist. Das alte Blatt bleibt bis dahin an. */
    nuovo.rel = "stylesheet";
    nuovo.addEventListener("load", attivaOra, { once: true });
    nuovo.addEventListener("error", ripiega, { once: true });
    /* Wächter: geht das load-Ereignis je verloren (Cache, Abbruch),
       hinge sonst das alte Kleid ewig am Schnee — der Poll merkt,
       sobald das Blatt da ist, und fällt nach 8s sauber zurück. */
    var warte = 0;
    var pruefe = setInterval(function () {
      if (token !== Q._temaRichiesta) { clearInterval(pruefe); return; }
      if (nuovo._caricato || nuovo.sheet) { clearInterval(pruefe); attivaOra(); return; }
      if (++warte > 80) { clearInterval(pruefe); ripiega(); }
    }, 100);
  }
  Q.schnee();
  Q.laub();
  Q.bretzel();
};
/* Il blocco :root del tema attivo, preso dal foglio caricato:
   serve alle pagine aperte a parte (la lezione in una nuova
   pagina), che altrimenti resterebbero della luce fissa. */
Q.temaRadice = function () {
  try {
    /* Il tema attivo si conosce: il suo foglio è il primo in cui si
       guarda; se non parla (ancora vuoto, o non agganciato), si
       passa in rassegna i fogli della pagina come prima. */
    var attivo = (Q._fogliTema && Q._fogliTema.attivo) || document.getElementById("tema-css");
    var fogli = [];
    if (attivo && attivo.sheet) fogli.push(attivo.sheet);
    var tutti = document.styleSheets;
    for (var j = 0; j < tutti.length; j++) fogli.push(tutti[j]);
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
    localStorage.setItem(chiaveImp()+"-tema", id);
    /* Tema nuovo, caratteri nuovi: le scelte dagli Strumenti valgono
       solo finché non si clicca un altro tema. */
    Q.SCHRIFT_SLOTS.forEach(function (s) { localStorage.removeItem(chiaveImp()+"-schrift-" + s.id); });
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
  Q._temiEsotici = false;
  Q.render();
};

/* Il tema è un pallino solo, accanto al titolo: il colore è del
   tema attivo; un clic apre l'elenco di tutti, che resta aperto
   finché non si clicca fuori. */
Q._menuTemi = false;
Q._temiEsotici = false;
Q.toggleMenuTemi = function () {
  Q._menuTemi = !Q._menuTemi;
  if (Q._menuTemi) Q._temiEsotici = false; /* appena aperto: le nostre */
  Q.render();
};
/* Dal menu si aprono anche i temi dell'altro quaderno: le nostre
   liste si richiudono sopra, quelle straniere si mostrano sotto. */
Q.toggleTemiEsotici = function () {
  Q._temiEsotici = !Q._temiEsotici;
  Q.render();
};
Q.renderTemi = function () {
  var el = document.getElementById("tema-scelta");
  if (!el) return;
  /* Anche un tema esotico acceso deve mostrare il suo pallino:
     il corrente si cerca prima tra i nostri, poi in tutto il
     registro. */
  var corrente = Q.TEMI.filter(function (t) { return t.id === Q.tema(); })[0] ||
    Q.TEMI_TUTTI.filter(function (t) { return t.id === Q.tema(); })[0] || Q.TEMI[0];
  var pallino = function (t, attivo) {
    return '<svg width="15" height="15" viewBox="0 0 15 15">' +
      '<circle cx="7.5" cy="7.5" r="5" fill="' + t.colore + '" stroke="' + (attivo ? "currentColor" : "transparent") + '" stroke-width="1.6"/>' +
      "</svg>";
  };
  /* I temi dell'altro quaderno: quelli che il nostro elenco non ha.
     Le due liste si chiamano con le parole del dizionario. */
  var esotici = Q.TEMI_TUTTI.filter(function (t) {
    return !Q.TEMI.some(function (n) { return n.id === t.id; });
  });
  var aggettivi = { it: "italiani", de: "tedeschi" };
  var lingua = (Q.LINGUA && Q.LINGUA.id) || "it";
  var altra = "";
  esotici.forEach(function (t) { if (!altra && t.lingue) altra = t.lingue[0]; });
  var chiaveNativi = "Temi " + (aggettivi[lingua] || lingua);
  var chiaveEsotici = "Temi " + (aggettivi[altra] || altra || lingua);
  var voce = function (t) {
    if (t.id === "weihnachten" && !Q.weihnachtenZeit()) return "";
    if (t.id === "carnevale" && !Q.carnevaleZeit()) return "";
    var attivo = t.id === Q.tema();
    return '<div role="button" tabindex="0" onclick="Q.scegliTema(\'' + t.id + '\')" title="' + Q.esc(Q.T(t.nome)) + '"' +
      ' style="display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:8px;cursor:pointer;font-size:14.5px;white-space:nowrap;color:' +
      (attivo ? "var(--accent)" : "var(--ink)") + ';background:' + (attivo ? "var(--bg-soft)" : "none") + '">' +
      '<svg width="11" height="11" viewBox="0 0 11 11" style="flex:0 0 auto"><circle cx="5.5" cy="5.5" r="4.5" fill="' + t.colore + '"/></svg>' +
      Q.esc(Q.T(t.nome)) + "</div>";
  };
  /* L'intestazione di una lista: ➤ in punta quando è chiusa,
     girato in giù quando è aperta. Un clic rimette la nostra lista. */
  var riga = function (chiave, aperta) {
    return '<div role="button" tabindex="0" onclick="Q.toggleTemiEsotici()" title="' + Q.esc(Q.T(chiave)) + '"' +
      ' style="display:flex;align-items:center;gap:7px;padding:7px 12px;border-radius:8px;cursor:pointer;font-size:12.5px;color:var(--muted);white-space:nowrap;user-select:none">' +
      '<span style="display:inline-block;line-height:1;flex:0 0 auto' + (aperta ? ";transform:rotate(90deg)" : "") + '">➤</span>' +
      Q.esc(Q.T(chiave)) + "</div>";
  };
  var h = '<div style="position:relative;display:flex;align-items:center">' +
    '<button title="' + Q.esc(Q.T("Tema: ") + Q.T(corrente.nome)) + '" aria-label="' + Q.esc(Q.T("Cambia tema")) + '" onclick="Q.toggleMenuTemi()"' +
    ' style="background:none;border:none;padding:2px;cursor:pointer;line-height:0;color:var(--muted)">' +
    pallino(corrente, true) + "</button>";
  if (Q._menuTemi) {
    h += '<div onclick="Q.chiudiTemi()" style="position:fixed;inset:0;z-index:55"></div>';
    h += '<div style="position:absolute;top:calc(100% + 8px);right:0;z-index:60;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:6px;min-width:132px;box-shadow:0 6px 18px rgba(0,0,0,.35)">';
    if (Q._temiEsotici && esotici.length) {
      /* Le nostre si raccogliono sopra (➤ in punta), le straniere
         si aprono sotto (➤ in giù) con la lista per intero. */
      h += riga(chiaveNativi, false);
      h += riga(chiaveEsotici, true);
      esotici.forEach(function (t) { h += voce(t); });
    } else {
      Q.TEMI.forEach(function (t) { h += voce(t); });
      if (esotici.length) h += riga(chiaveEsotici, false);
    }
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
  { id: "standard",    nome: Q.T("Tema"),         stack: null },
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
  { id: "titolo",      nome: Q.T("Titolo"),      varName: "--font-titel", fonten: ["standard", "unifraktur", "pirata", "cinzel", "staatliches", "cormorant", "garamond", "caveat", "didot", "bahnschrift"] },
  { id: "intestazioni", nome: Q.T("Intestazioni"), varName: "--schrift-h", fonten: ["standard", "georgia", "garamond", "cormorant", "cinzel", "didot", "palatino", "optima", "staatliches", "bahnschrift"] },
  { id: "testo",       nome: Q.T("Testo"),       varName: "--schrift-t",  fonten: ["standard", "georgia", "garamond", "palatino", "charter", "optima", "bahnschrift", "futura"] }
];
Q.schrift = function (slot) {
  try { return localStorage.getItem(chiaveImp()+"-schrift-" + slot) || ""; } catch (e) { return ""; }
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
    if (id) localStorage.setItem(chiaveImp()+"-schrift-" + slot, id);
    else localStorage.removeItem(chiaveImp()+"-schrift-" + slot);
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
  /* l'invito al Natale arriva una stagione sì e una no, finché
     non lo si manda via o si prende il tema */
  var invitoNatale = Q.weihnachtenZeit() && Q.tema() !== "weihnachten" &&
    (Q.stato.weihnachtenEinladung || 0) !== Q.weihnachtenSaison();
  var invitoCarnevale = (Q.LINGUA && Q.LINGUA.id) === "it" && Q.carnevaleZeit() && Q.tema() !== "carnevale" &&
    (Q.stato.carnevaleEinladung || 0) !== Q.carnevaleSaison();
  var n = (Q.stato.notifiche || []).length + ((Q.stato.lezioniDaBackup || 0) >= 5 ? 1 : 0) + (invitoNatale ? 1 : 0) + (invitoCarnevale ? 1 : 0);
  var aperto = Q._menuNotifiche !== false;
  var inChiusura = Q._menuNotifiche === "chiusura";
  var campanella = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
  /* La campanella è un cerchio pieno, visibile su ogni tema:
     disco del colore della carta, bordo sottile, icona al centro. */
  var h = Q.T('<button title="Avvisi" aria-label="Avvisi" onclick="Q.toggleNotifiche()"') +
    ' style="width:32px;height:32px;padding:0;margin:0;border:1px solid var(--line);border-radius:50%;background:var(--card);cursor:pointer;line-height:0;display:inline-flex;align-items:center;justify-content:center;color:' +
    (n ? "var(--accent)" : "var(--muted)") + '">' + campanella + "</button>";
  if (n) h += '<span style="font-size:11.5px;color:var(--accent);margin-left:3px">' + n + "</span>";
  if (aperto) {
    /* Un clic fuori dal pannello lo chiude: il velo invisibile sotto
       prende tutto il resto della pagina. */
    h += '<div onclick="Q.chiudiNotifiche()" style="position:fixed;inset:0;z-index:55"></div>';
    var riga = function (testo, idx) {
      return '<div style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;font-size:13.5px;line-height:1.5;color:var(--ink);border-bottom:1px solid var(--line)">' +
        '<span style="flex:1">' + Q.esc(testo) + '</span>' +
        (idx < 0 ? "" : '<button title="' + Q.esc(Q.T("Togli")) + '" onclick="Q.togliNotifica(' + idx + ')"' +
          ' style="background:none;border:none;color:var(--muted);cursor:pointer;font-size:15px;line-height:1;padding:5px 7px;margin:-4px -6px 0 0;border-radius:8px">✕</button>') +
        "</div>";
    };
    var corpo = "";
    if ((Q.stato.lezioniDaBackup || 0) >= 5) {
      corpo += riga(Q.T("Sono ") + Q.stato.lezioniDaBackup + Q.T(" le lezioni nuove dall'ultima copia di sicurezza: salvala quando puoi."), -1);
    }
    if (invitoNatale) {
      corpo += '<div style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;font-size:13.5px;line-height:1.5;color:var(--ink);border-bottom:1px solid var(--line)">' +
        '<span style="flex:1">' +
        Q.T('<b style="display:block;text-align:center;font-size:14.5px;letter-spacing:.02em;margin:2px 0 4px">Tempo di Natale</b>') +
        Q.T('<span style="display:block;text-align:justify">Dal 10 dicembre al 10 gennaio il tema Natale accende luci, neve e un bosco di abeti. Provalo, se ti va.</span>') +
        Q.T('<button class="btn ghost" style="font-size:12.5px;padding:4px 12px;margin:6px 0 0" onclick="Q.chiudiNotifiche(); Q.scegliTema(\'weihnachten\')">Provalo</button></span>') +
        Q.T('<button title="Nascondi fino al prossimo Natale" onclick="Q.togliWeihnachtenEinladung()"') +
        ' style="background:none;border:none;color:var(--rosso);cursor:pointer;font-size:15px;line-height:1;padding:5px 7px;margin:-4px -6px 0 0;border-radius:8px">✕</button>' +
        "</div>";
    }
    if (invitoCarnevale) {
      corpo += '<div style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;font-size:13.5px;line-height:1.5;color:var(--ink);border-bottom:1px solid var(--line)">' +
        '<span style="flex:1">' +
        Q.T('<b style="display:block;text-align:center;font-size:14.5px;letter-spacing:.02em;margin:2px 0 4px">Tempo di Carnevale</b>') +
        Q.T('<span style="display:block;text-align:justify">Da febbraio a metà marzo il tema Carnevale porta maschere, bandierine e coriandoli. Provalo, se ti va.</span>') +
        Q.T('<button class="btn ghost" style="font-size:12.5px;padding:4px 12px;margin:6px 0 0" onclick="Q.chiudiNotifiche(); Q.scegliTema(\'carnevale\')">Provalo</button></span>') +
        Q.T('<button title="Nascondi fino al prossimo Carnevale" onclick="Q.togliCarnevaleEinladung()"') +
        ' style="background:none;border:none;color:var(--rosso);cursor:pointer;font-size:15px;line-height:1;padding:5px 7px;margin:-4px -6px 0 0;border-radius:8px">✕</button>' +
        "</div>";
    }
    (Q.stato.notifiche || []).forEach(function (a, i) { corpo += riga(a.t, i); });
    h += '<div style="position:absolute;top:calc(100% + 8px);right:0;z-index:60;background:var(--bg-soft);border:1px solid var(--line);border-radius:12px;padding:10px 12px;min-width:250px;max-width:300px;box-shadow:0 6px 18px rgba(0,0,0,.35);text-align:left' +
      (inChiusura ? ';animation:q-vanisce .14s ease-out forwards;pointer-events:none' : "") + '">' +
      (corpo || Q.T('<div style="font-size:13.5px;color:var(--muted);padding:4px 0">Tutto a posto.</div>')) +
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
    try { Q._ui = JSON.parse(localStorage.getItem(chiaveImp()+"-ui") || "{}"); } catch (e) { Q._ui = {}; }
    if (!Q._ui.v || Q._ui.v < 3) {
      Q._ui.v = 3;
      if (!Q._ui.cat) Q._ui.cat = { grammatica: true, cultura: true, scienza: true, vivo: true };
      Q._ui.note = {};
    }
    if (!Q._ui.cat) Q._ui.cat = { grammatica: true, cultura: true, scienza: true, vivo: true };
    if (typeof Q._ui.aperta !== "string") Q._ui.aperta = "";
    if (typeof Q._ui.gruppo !== "string") Q._ui.gruppo = "";
  }
  return Q._ui;
};
Q.uiSalva = function () { try { localStorage.setItem(chiaveImp()+"-ui", JSON.stringify(Q._ui)); } catch (e) {} };
/* Aprire un argomento è sempre aprire (anche se è già aperto: niente
   si chiude sotto il dito); a chiudere ci pensa il tasto «Indice». */
Q.apriArgomento = function (chiave) {
  if (Q.ui().aperta === chiave) return;
  Q.giraPagina(function () { Q.ui().aperta = chiave; Q.uiSalva(); Q.render(); });
};
Q.chiudiArgomento = function () {
  if (!Q.ui().aperta) return;
  Q.giraPagina(function () { Q.ui().aperta = ""; Q.uiSalva(); Q.render(); });
};
/* Il mondo di argomenti scelto: resta memorizzato, come le note. */
Q.pfadTab = function () {
  var t = Q.ui().pfadTab;
  return Q.CATEGORIE.some(function (c) { return c.id === t; }) ? t : (Q.CATEGORIE[0] || {}).id;
};
Q.waehlePfadTab = function (id) {
  /* Nessun giro: si volta solo la luce sull'indice, la pagina resta. */
  Q.ui().pfadTab = id;
  Q.ui().gruppo = "";
  Q.ui().aperta = "";
  Q.uiSalva(); Q.render();
};

/* Il gruppo di argomenti aperto sul lato destro. */
Q.apriGruppo = function (id) {
  Q.giraPagina(function () {
    Q.ui().gruppo = id;
    Q.ui().aperta = "";
    Q.uiSalva(); Q.render();
  });
};

/* Il segnalibro: si torna all'indice delle categorie. */
Q.tornaIndice = function () {
  if (!Q.ui().gruppo && !Q.ui().aperta) return;
  Q.giraPagina(function () {
    Q.ui().gruppo = "";
    Q.ui().aperta = "";
    Q.uiSalva(); Q.render();
  });
};
/* Le note vivono nel ventaglio (fan) della scheda Esercizi:
   un ramo alla volta, centro che si sposta — vedi Q.cardNote. */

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
/* Chiavi ritirate del percorso: le lezioni già importate sotto una
   vecchia chiave contano per il tema che l'ha assorbita, invece di
   restare orfane. La mappa sta nella patente della lingua (le
   chiavi possono coincidere fra quaderni: `chat` è viva in
   italiano e ritirata in tedesco). */
Q._topicKey = function (argomento) {
  var al = (Q.LINGUA && Q.LINGUA.aliases) || {};
  return al[argomento] || argomento;
};

Q.QUOTA = { parole: 20, regole: 3, esercizi: 15 };

/* Un esercizio si può davvero proporre: una domanda, una risposta,
   e per la scelta almeno due opzioni. I tipi scritti (completamento,
   traduzione) non hanno opzioni: si rispondono a tastiera. */
Q.esercizioMostrabile = function (e) {
  if (!e || typeof e.domanda !== "string" || !e.domanda.trim() ||
      typeof e.risposta !== "string" || !e.risposta.trim()) return false;
  if (e.tipo === "scelta") return !!(e.opzioni && e.opzioni.length > 1);
  return e.tipo === "completamento" || e.tipo === "traduzione";
};

/* Ogni esercizio della lezione conta verso la quota, tranne
   quelli eliminati: a scelta o no, scritto o no. */
Q.esercizioValido = function (e) {
  return Q.esercizioMostrabile(e) && !Q.esercizioNascosto(e.domanda);
};

Q.accumulo = function (chiave) {
  var a = { lezioni: 0, parole: 0, regole: 0, esercizi: 0 };
  Q.LEZIONI.forEach(function (l) {
    if (Q._topicKey(l.argomento) !== chiave || Q.lezioneNascosta(l.titolo) || Q.lezioneEsempio(l)) return;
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
  return Q.LEZIONI.filter(function (l) { return Q._topicKey(l.argomento) === chiave && !Q.lezioneNascosta(l.titolo); });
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
    return new Date(Q.stato.quotaFatto[chiave]).toLocaleDateString(voceCodice());
  }
  var v = Q.stato.lezioniViste[chiave];
  if (!v) return "";
  return new Date(typeof v === "number" ? v : parseInt(v, 10)).toLocaleDateString(voceCodice());
};

/* ---------- il giro di pagina ----------
   Quando la pagina di destra cambia, il foglio che lascia si stacca
   e gira; il contenuto nuovo entra sotto, quando il foglio è di
   taglio. Chi ha chiesto meno movimento vede solo il cambio. */
Q._girando = false;

Q.movimentoRidotto = function () {
  try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
};

Q.DURATA_GIRO = 280;
Q._stratoGiro = null;

/* Chiude subito il foglio che sta girando (o lo toglie di mezzo). */
Q.fineGiro = function () {
  Q._girando = false;
  if (Q._stratoGiro && Q._stratoGiro.parentNode) Q._stratoGiro.parentNode.removeChild(Q._stratoGiro);
  Q._stratoGiro = null;
};

Q.giraPagina = function (cambia) {
  var stretto = false;
  try { stretto = window.matchMedia("(max-width: 900px)").matches; } catch (e) {}
  var pagina = document.getElementById("pagina-des");
  if (!pagina || stretto || Q.movimentoRidotto()) {
    cambia();
    if (stretto) Q.entraPagina();
    return;
  }
  var html = pagina.innerHTML;
  var rect = pagina.getBoundingClientRect();
  if (!rect || !rect.width || !rect.height) { cambia(); return; }
  /* Un clic nuovo vince sul giro vecchio: prima si chiude quello. */
  if (Q._girando) Q.fineGiro();
  Q._girando = true;
  try { cambia(); } catch (e) { Q._girando = false; throw e; }

  var stile = (typeof window !== "undefined" && window.getComputedStyle) ? window.getComputedStyle(pagina) : null;
  var strato = document.createElement("div");
  strato.className = "strato-giro";
  strato.setAttribute("aria-hidden", "true");
  strato.setAttribute("inert", "");
  strato.style.left = rect.left + "px";
  strato.style.top = rect.top + "px";
  strato.style.width = rect.width + "px";
  strato.style.height = rect.height + "px";
  strato.innerHTML = '<div class="girante">' +
    '<div class="faccia fronte">' + html + "</div>" +
    '<div class="faccia retro"></div></div>';
  var fronte = strato.querySelector(".fronte");
  if (fronte && stile) { fronte.style.padding = stile.padding; }
  if (fronte) { fronte.style.overflow = "hidden"; }
  /* niente id doppi, niente tasti dentro il foglio che gira */
  Array.prototype.forEach.call(strato.querySelectorAll("[id]"), function (el) { el.removeAttribute("id"); });
  Array.prototype.forEach.call(strato.querySelectorAll("button, a, input, textarea, select, [tabindex]"), function (el) {
    el.setAttribute("tabindex", "-1");
  });
  /* Dentro il libro, non nel body: così il foglio che gira porta
     addosso le stesse regole della pagina (altrimenti i bottoni
     tornano bianchi). */
  var libro = document.querySelector(".libro") || document.body;
  libro.appendChild(strato);
  /* stessa posizione di scorrimento che aveva la pagina vera */
  if (fronte) fronte.scrollTop = pagina.scrollTop;
  Q._stratoGiro = strato;

  /* Il foglio sparisce appena è di taglio: da lì in poi la pagina
     nuova è già lì, e resta solo l'ombra che si posa. */
  var fine2 = function () {
    if (Q._stratoGiro !== strato) return;
    Q.fineGiro();
    Q.atterraPagina();
  };
  setTimeout(fine2, Q.DURATA_GIRO);
};

/* L'ombra che si posa sulla pagina appena scoperta. */
Q.atterraPagina = function () {
  var el = document.getElementById("pagina-des");
  if (!el || Q.movimentoRidotto()) return;
  el.classList.remove("atterra");
  void el.offsetWidth;
  el.classList.add("atterra");
};

/* Sul telefono una pagina sola entra dolcemente. */
Q.entraPagina = function () {
  var el = document.getElementById("pagina-des");
  if (!el || Q.movimentoRidotto()) return;
  el.classList.remove("entra");
  void el.offsetWidth;
  el.classList.add("entra");
};

/* Il canone di un argomento: quello scritto per lui, o quello del
   suo gruppo (la grammatica vale per tutta la grammatica). La
   categoria non entra: un'enciclopedia d'arte non è il canone di
   Hegel. */
Q.fontiDi = function (chiave) {
  var r = null;
  Q.PERCORSO.forEach(function (x) { if (x.chiave === chiave) r = x; });
  if (!r) return "";
  if (r.fonti) return r.fonti;
  var gruppo = null;
  (Q.gruppiDi(r.cat) || []).forEach(function (g) { if (g.id === r.gruppo) gruppo = g; });
  return (gruppo && gruppo.fonti) || "";
};

/* ---------- il libro del Percorso ---------- */
/* I gruppi di una categoria: le lingue dicono solo i loro dati
   (Q.GRUPPI), la funzione è una sola. */
Q.gruppiDi = function (catId) { return (Q.GRUPPI && Q.GRUPPI[catId]) || null; };

Q.ROMANI = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

Q.voceIndice = function (r, i) {
  var ls = Q.lezioniDiArgomento(r.chiave);
  var fatto = Q.isFatto(r.chiave);
  var classe = fatto ? "fatto" : (ls.length ? "corso" : "vuoto");
  var stato = fatto ? Q.T("fatto") : (ls.length ? Q.T("in corso") : Q.T("da fare"));
  var meta = "";
  if (ls.length) {
    var a = Q.accumulo(r.chiave);
    var rip = ls.reduce(function (n, x) { return n + Q.ripassatePerLezione(x.titolo); }, 0);
    var vere = ls.filter(function (x) { return !Q.lezioneEsempio(x); });
    meta = '<span class="voce-meta">';
    if (vere.length === 1 && !Q.stessoTitolo(vere[0].titolo, r.titolo)) meta += Q.esc(vere[0].titolo) + " · ";
    else if (vere.length > 1) meta += vere.length + Q.T(" lezioni · ");
    if (fatto) {
      meta += a.parole + Q.T(" parole · ") + a.regole + Q.T(" regole · ") + a.esercizi + Q.T(" esercizi");
    } else {
      meta += Q.T("quota: ") + a.parole + "/" + Q.QUOTA.parole + Q.T(" parole · ") +
        a.regole + "/" + Q.QUOTA.regole + Q.T(" regole · ") +
        a.esercizi + "/" + Q.QUOTA.esercizi + Q.T(" esercizi");
    }
    if (rip) meta += Q.T(" · ripassata ") + rip + (rip === 1 ? Q.T(" volta") : Q.T(" volte"));
    meta += "</span>";
  }
  var dentro = '<span class="voce-numero"><span class="num">' + (i + 1) + "</span>" +
    '<span class="voce-stato ' + classe + '"><i></i>' + stato + "</span></span>" +
    '<span class="voce-testo"><b class="voce-titolo">' + Q.esc(r.titolo) + "</b>" + meta + "</span>";
  return '<div class="roadmap-item ' + classe + '">' +
    '<button class="voce-apri"' + (meta ? ' title="' + Q.esc(meta.replace(/<[^>]*>/g, "").trim()) + '"' : "") +
    ' onclick="Q.apriArgomento(\'' + Q.esc(r.chiave) + '\')">' + dentro + "</button>" +
    '<button class="voce-copia" title="' + Q.esc(Q.T("Copia il blocco per il tutore")) + '"' +
      ' aria-label="' + Q.esc(Q.T("Copia il blocco per il tutore")) + '"' +
      ' onclick="Q.copiaLezione(\'' + Q.esc(r.chiave) + '\', this)">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
    "</button>" +
    "</div>";
};

/* I gruppi di una sezione: la stessa lista sulla pagina di destra
   (appena si entra nella sezione) e su quella di sinistra (quando si
   è dentro), lì col gruppo aperto segnato. */
Q.listaGruppi = function (cat, gruppi, attivo) {
  return '<div class="gruppi-lista">' + gruppi.map(function (g, i) {
    var lista = Q.PERCORSO.filter(function (r) { return r.cat === cat.id && r.gruppo === g.id; });
    if (!lista.length) return "";
    /* Verde solo quando ogni argomento del gruppo è fatto:
       anche un solo argomento finito lascia il punto giallo
       ("in corso"), come un argomento iniziato ma non finito. */
    var statoGruppo = lista.every(function (r) { return Q.isFatto(r.chiave); }) ? "fatto"
      : (lista.some(function (r) {
          return Q.isFatto(r.chiave) || Q.lezioniDiArgomento(r.chiave).some(function (l) { return !Q.lezioneEsempio(l); });
        }) ? "corso" : "vuoto");
    return '<button class="gruppo-voce' + (attivo === g.id ? " attivo" : "") + '" onclick="Q.apriGruppo(\'' + g.id + '\')">' +
      '<span class="gruppo-num"><i class="gruppo-dot ' + statoGruppo + '"></i>' + ("0" + (i + 1)).slice(-2) + "</span>" +
      '<span class="gruppo-testo"><b>' + Q.esc(g.titolo) + "</b>" +
        '<span class="gruppo-esempi">' + lista.slice(0, 3).map(function (r) { return Q.esc(r.titolo); }).join(" · ") + "</span></span>" +
      '<span class="gruppo-n">' + lista.length + "</span>" +
      '<span class="gruppo-fre">→</span></button>';
  }).join("") + "</div>";
};

/* La pagina di sinistra: le quattro sezioni, e nient'altro, finché
   si è all'indice. Entrati in una sezione diventa la sezione stessa,
   coi suoi gruppi. */
Q.paginaIndice = function (cat, gruppo, gruppi) {
  if (gruppo) {
    var pos = Q.CATEGORIE.map(function (c) { return c.id; }).indexOf(cat.id);
    return '<div class="lato-categoria">' +
      '<div class="lato-capo">' +
        '<span class="lato-num">' + (Q.ROMANI[pos] || (pos + 1)) + "</span>" +
        "<h4>" + Q.esc(cat.titolo) + "</h4>" +
        '<p class="lato-sotto">' + Q.esc(cat.sotto) + "</p>" +
      "</div>" +
      Q.listaGruppi(cat, gruppi || [], gruppo.id) +
      '<button class="torna-indice" onclick="Q.tornaIndice()">← ' + Q.T("Indice") + "</button>" +
      "</div>";
  }
  return '<div class="indice">' + Q.CATEGORIE.map(function (c, i) {
    var attiva = c.id === cat.id;
    var quanti = Q.PERCORSO.filter(function (r) { return r.cat === c.id; }).length;
    var fatti = Q.PERCORSO.filter(function (r) { return r.cat === c.id && Q.isFatto(r.chiave); }).length;
    var giro = quanti ? (fatti / quanti) * 50.26 : 0;
    return '<button class="capitolo-voce' + (attiva ? " attivo" : "") + '"' + (attiva ? ' aria-current="true"' : "") +
      ' onclick="Q.waehlePfadTab(\'' + c.id + '\')">' +
      '<span class="capitolo-num">' + (Q.ROMANI[i] || (i + 1)) + "</span>" +
      '<span class="capitolo-icona">' + (c.icona || "") + "</span>" +
      '<span class="capitolo-nome">' + Q.esc(c.titolo) +
        '<span class="capitolo-sotto">' + Q.esc(c.sotto) + "</span></span>" +
      '<span class="capitolo-fatto" title="' + fatti + " / " + quanti + '">' +
        '<svg viewBox="0 0 20 20" aria-hidden="true"><circle class="fatto-vuoto" cx="10" cy="10" r="8"/>' +
        '<circle class="fatto-pieno" cx="10" cy="10" r="8" stroke-dasharray="' + giro.toFixed(1) + ' 50.26"/></svg>' +
        '<span class="fatto-num">' + fatti + "/" + quanti + "</span></span></button>";
  }).join("") + "</div>";
};

/* Il blocco per il tutore, sempre a portata: si copia e si va a
   lavorare, anche su un argomento senza lezioni importate. */
Q.bloccoTutore = function (chiave) {
  return '<details class="blocco-tutore"><summary>' + Q.T("Il blocco per il tutore") + "</summary>" +
    '<pre class="blocco-testo" id="blocco-tutore-testo">' + Q.esc(Q.bloccoTutor(chiave)) + "</pre>" +
    '<button class="btn ghost" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.copiaLezione(\'' + Q.esc(chiave) + '\', this)">' +
    Q.T("⧉ Copia") + "</button></details>";
};

Q.paginaCapitolo = function (cat, scelta, gruppo, gruppi) {
  var rad = Q.sortRadHtml();
  var tagBlock = Q._tagBlockHtml();
  if (scelta) {
    var ls = Q.lezioniDiArgomento(scelta.chiave);
    var h = '<div class="capitolo">' +
      '<button class="torna" onclick="Q.chiudiArgomento()">← ' + Q.T("Indietro") + "</button>" +
      '<h3 class="capitolo-titolo">' + Q.esc(scelta.titolo) + ' <span class="capitolo-filo">❦</span></h3>';
    /* La quota del tema sta in cima alla pagina, una volta sola:
       quanta roba c'è già per questo argomento. */
    var acc = Q.accumulo(scelta.chiave);
    h += Q.T('<p class="hint">Quota dell\'argomento: ') + acc.parole + "/" + Q.QUOTA.parole + Q.T(" parole · ") +
      acc.regole + "/" + Q.QUOTA.regole + Q.T(" regole · ") + acc.esercizi + "/" + Q.QUOTA.esercizi + Q.T(" esercizi") +
      (Q.isFatto(scelta.chiave) ? Q.T(" — raggiunta.") : ".") + "</p>";
    ls.forEach(function (x, ord) { h += Q.corpoLezione(x, scelta.chiave, ls.length > 1, ord); });
    if (!ls.length) h += Q.T('<p class="hint" style="margin:6px 0 0">Per questo argomento non c\'è ancora nessuna lezione importata.</p>');
    var fontiTema = Q.fontiDi(scelta.chiave);
    if (fontiTema) h += '<p class="fonti-tema"><b>' + Q.T("Fonti") + ":</b> " + Q.esc(fontiTema.replace(/\|/g, " · ")) + "</p>";
    h += Q.bloccoTutore(scelta.chiave);
    /* Il blocco del giorno sta solo sulla vista del capitolo
       attivo, non dentro un argomento aperto. */
    return rad + h + "</div>";
  }

  if (gruppo) {
    var dentro = Q.PERCORSO.filter(function (r) { return r.cat === cat.id && r.gruppo === gruppo.id; });
    return rad + '<div class="capitolo">' +
      '<h3 class="capitolo-titolo">' + Q.esc(gruppo.titolo) + ' <span class="capitolo-filo">❦</span></h3>' +
      dentro.map(function (r, i) { return Q.voceIndice(r, i); }).join("") +
      "</div>" + tagBlock;
  }

  var apertura = '<div class="apertura">' +
    '<div class="apertura-icona">' + (cat.icona || "") + "</div>" +
    "<h3>" + Q.esc(cat.titolo) + "</h3>" +
    "</div>";

  if (gruppi) return rad + apertura + Q.listaGruppi(cat, gruppi, "") + tagBlock;

  var argomenti = Q.PERCORSO.filter(function (r) { return r.cat === cat.id; });
  return rad + apertura + argomenti.map(function (r, i) { return Q.voceIndice(r, i); }).join("") + tagBlock;
};

Q.viewPercorso = function () {
  var tot = Object.keys(Q.stato.carte).length;

  var noStore = Q.storageOK ? "" :
    Q.T('<div class="notice"><b>Attenzione:</b> ') + Q.i(Q.T("i progressi qui si perdono: salva una copia in <b>Strumenti</b> e rimettila al ritorno.")) + "</div>";
  /* L'avviso solo quando il caricamento è davvero finito: prima
     sembrerebbe che non ci siano lezioni anche quando ci sono. */
  var noLezioni = (!Q.lezioniPronte || Q.LEZIONI.length) ? "" :
    '<div class="notice"><b>' + Q.i(Q.T("Nessun file lezione trovato.")) + Q.T('</b> La cartella <b>lezioni/</b> deve stare accanto a index.html e contenere file chiamati lezione-01.js, lezione-02.js, … ') +
    Q.i(Q.T("Oppure trascina qui i file delle lezioni: restano nei tuoi progressi.")) +
    (Q.diagnostica.length ? Q.T('<span class="hint">Dettaglio tentativi: ') + Q.esc(Q.diagnostica.join(" · ")) + "</span>" : "") +
    "</div>";

  var avviso = "";
  if (Q._avviso) {
    avviso = '<div class="notice ok">' + Q.esc(Q._avviso) + "</div>";
    Q._avviso = "";
  }

  var benvenuto = "";
  if (!tot) {
    benvenuto = Q.T('<div class="card"><h3>Benvenuto</h3>') +
      '<div class="session-lesson"><b>1.</b> ' + Q.i(Q.T("Clicca un argomento per copiare il blocco per il tutore.")) + "</div>" +
      '<div class="session-lesson"><b>2.</b> ' + Q.i(Q.T("Incolla la lezione del tutore in <b>Strumenti</b> e premi <b>Importa</b>.")) + "</div>" +
      '<div class="session-lesson"><b>3.</b> ' + Q.i(Q.T("Ogni giorno: <b>Lessico</b> ed <b>Esercizi</b>.")) + "</div>" +
      "</div>";
  }

  var html = avviso + noStore + noLezioni + benvenuto;

  var cat = Q.CATEGORIE.filter(function (c) { return c.id === Q.pfadTab(); })[0] || Q.CATEGORIE[0];
  var gruppi = Q.gruppiDi(cat.id);
  var gruppo = null;
  (gruppi || []).forEach(function (g) { if (g.id === Q.ui().gruppo) gruppo = g; });
  var scelta = null;
  Q.PERCORSO.forEach(function (r) { if (r.chiave === Q.ui().aperta) scelta = r; });
  var livello = scelta ? 2 : (gruppo ? 1 : 0);

  html += Q.libro(
    Q.libroPagina("sin", Q.paginaIndice(cat, gruppo, gruppi), Q.T("Indice")),
    Q.libroPagina("des", Q.paginaCapitolo(cat, scelta, gruppo, gruppi), scelta ? scelta.titolo : cat.titolo),
    scelta ? "capitolo" : "indice",
    livello
  );
  return html;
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
    return '<button class="parla" data-tip="' + Q.esc(sug || Q.T("Ascolta")) + '" data-p="' + Q.esc(t) + '" onclick="qt(this)">&#128266;</button>';
  };
  var h = '<!doctype html><html lang="' + ((Q.LINGUA && Q.LINGUA.id) || "it") + '"><head><meta charset="utf-8"><title>' + Q.esc(l.titolo) + '</title><style>' + Q.temaRadice() +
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
    '.ex input{border:1px solid var(--line,#b9b2a0);border-radius:8px;padding:4px 8px;font:inherit;background:var(--bg,#faf7ef);color:var(--ink,#2a2a24);max-width:340px}' +
    '.ex .esito{font-size:14px;margin-top:4px} .ex .esito.si{color:var(--verde,#3f5c28)} .ex .esito.no{color:var(--rosso,#b04a3a)}' +
    '</style></head><body>' +
    '<h1>' + Q.esc(l.titolo) + '</h1><p class="meta">' + Q.esc(arg) + "</p>";
  if (l.grammatica && l.grammatica.length) {
    h += "<h2>Grammatica</h2>";
    l.grammatica.forEach(function (g) {
      h += '<div class="grammar-item"><b>' + Q.esc(g.titolo) + '</b><div class="example">' + pb(g.regola, Q.T("Ascolta la regola")) + Q.i(Q.esc(g.regola)) +
        (g.esempio ? "</div><div>" + pb(g.esempio, Q.T("Ascolta l'esempio")) + Q.i(Q.esc(g.esempio)) : "") + "</div></div>";
    });
  }
  if (l.vocabolario && l.vocabolario.length) {
    h += "<h2>Vocabolario</h2>";
    l.vocabolario.forEach(function (v) {
      h += '<div class="vocab-row"><span class="it">' + pb(v.it, Q.T("Ascolta la parola")) + Q.esc(v.it) +
        '</span><span class="testo"><span class="def">' + pb(v.def || v.en, Q.T("Ascolta la definizione")) + Q.i(Q.esc(v.def || v.en)) + "</span>" +
        (v.nota ? '<span class="note">' + Q.esc(v.nota) + "</span>" : "") + "</span></div>";
    });
  }
  var esercizi = (l.esercizi || []).filter(Q.esercizioMostrabile);
  if (esercizi.length) {
    h += "<h2>Esercizi</h2>" + Q.T('<p class="escount" id="escount">Risolti 0 su ') + esercizi.length + "</p>";
    esercizi.forEach(function (e, ei) {
      var detto = Q.dettoPuro(e.domanda);
      h += '<div class="ex"><div class="q">' + pb(detto, Q.T("Ascolta la frase")) + Q.esc(e.domanda) + "</div>";
      if (e.tipo === "scelta") {
        h += '<div class="ops">' + Q.mescola((e.opzioni || []).slice()).map(function (o) {
          return '<button type="button" class="op"' + (o === e.risposta ? ' data-giusta="1"' : "") + ' onclick="qp(this)">' + Q.esc(o) + "</button>";
        }).join("") + "</div>";
      } else {
        h += '<div class="ops"><input type="text" id="ez-' + ei + '" autocomplete="off" placeholder="' + Q.esc(Q.T("Scrivi la risposta")) + '">' +
          '<button type="button" class="op" onclick="qs(' + ei + ')">' + Q.esc(Q.T("Conferma")) + "</button></div>" +
          '<div class="esito" id="ez-esito-' + ei + '"></div>';
      }
      h += "</div>";
    });
  }
  var risposte = esercizi.map(function (e) { return e.risposta; });
  var scritte = esercizi.map(function (e) { return e.tipo !== "scelta"; });
  var piega = (Q.LINGUA && typeof Q.LINGUA.piegaConfronto === "function") ? String(Q.LINGUA.piegaConfronto)
    : (Q.LINGUA && typeof Q.LINGUA.piegaRisposta === "function") ? String(Q.LINGUA.piegaRisposta) : "";
  h += "<scr" + "ipt>" +
    "var ok=0,tot=" + esercizi.length + ";" +
    "var risposte=" + JSON.stringify(risposte) + ",scritte=" + JSON.stringify(scritte) + ";" +
    (piega ? "var piega=" + piega + ";" : "var piega=null;") +
    "function p(t){t=String(t==null?'':t).toLowerCase().trim();return piega?piega(t):t.replace(/[.,!?;:]/g,'').replace(/\\s+/g,' ');}" +
    "function qp(b){var ex=b.closest('.ex');if(!ex||ex.dataset.fatto)return;" +
    "if(b.dataset.giusta){ex.dataset.fatto='1';b.classList.add('giusta');" +
    "Array.prototype.forEach.call(ex.querySelectorAll('.op'),function(o){o.disabled=true;if(o!==b)o.classList.add('spenta');});" +
    "ok++;document.getElementById('escount').textContent='Risolti '+ok+' su '+tot+(ok===tot?' \u2014 tutti giusti.':'');}" +
    "else{b.classList.add('sbagliata');setTimeout(function(){b.classList.remove('sbagliata');},900);}}" +
    "function qs(i){if(!scritte[i])return;var inp=document.getElementById('ez-'+i),es=document.getElementById('ez-esito-'+i);if(!inp||inp.dataset.fatto)return;" +
    "if(p(inp.value)===p(risposte[i])){inp.dataset.fatto='1';inp.disabled=true;es.textContent=" + JSON.stringify(Q.T("Giusto: «")) + "+risposte[i]+" + JSON.stringify(Q.T("»")) + ";es.className='esito si';" +
    "ok++;document.getElementById('escount').textContent='Risolti '+ok+' su '+tot+(ok===tot?' \u2014 tutti giusti.':'');}" +
    "else{es.textContent=" + JSON.stringify(Q.T("Sbagliato. Riprova.")) + ";es.className='esito no';}}" +
    "function qt(b){try{var t=b.dataset.p;if(" + (voceCodice().indexOf("de") === 0) + ")t=t.replace(/Ä/g,'Ae').replace(/Ö/g,'Oe').replace(/Ü/g,'Ue').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');var u=new SpeechSynthesisUtterance(t);u.lang='" + voceCodice() + "';speechSynthesis.speak(u);}catch(e){}}" +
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
  /* Argomento fatto: qui restano grammatica e vocabolario da
     rileggere; gli esercizi non si mostrano più nel libro —
     stanno nella sessione degli Esercizi e nelle Notizen. */
  var fatto = Q.isFatto(chiave);
  var sezione = String(chiave || "x").replace(/[^a-zA-Z0-9]+/g, "-") + "-" + (ordine || 0);
  var salto = function (destino, icona, testo) {
    return '<button class="btn ghost" style="font-size:12px;padding:3px 10px;margin:0;display:inline-flex;align-items:center;gap:6px" onclick="Q.springeZu(\'' + destino + '\')">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + icona + "</svg>" + testo + "</button>";
  };
  var salti = '<div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0 0 6px">' +
    Q.T('<span style="color:var(--muted);font-size:12.5px">Vai a:</span>') +
    (l.grammatica && l.grammatica.length ? salto("lp-g-" + sezione, '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>', Q.T("Grammatica")) : "") +
    (l.vocabolario && l.vocabolario.length ? salto("lp-w-" + sezione, '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6"/>', Q.T("Vocabolario")) : "") +
    (!fatto && (l.esercizi || []).some(Q.esercizioValido)
      ? salto("lp-u-" + sezione, '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>', Q.T("Esercizi")) : "") +
    "</div>";
  var h = '<div style="padding:10px 0">' +
    (multipla ? '<p style="font-weight:700;margin:8px 0 2px">' + Q.esc(l.titolo) + "</p>" : "") +
    '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:space-between;margin-bottom:2px">' + salti +
    '<button class="btn ghost" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.apriLezioneNuovaPagina(\'' + Q.esc(chiave) + '\', ' + (ordine || 0) + Q.T(')">Apri in una nuova pagina</button></div>');
  if (l.grammatica && l.grammatica.length) {
    h += '<h4 id="lp-g-' + sezione + Q.T('" style="font-family:var(--schrift-h, Georgia, serif);margin:10px 0 4px">Grammatica</h4>');
    l.grammatica.forEach(function (g) {
      h += '<div class="grammar-item"><b>' + Q.esc(g.titolo) + "</b>" +
        '<div class="rule">' + Q.bottoneParla(g.regola, Q.T("Ascolta la regola")) + Q.i(Q.esc(g.regola)) + "</div>" +
        (g.esempio ? '<div class="example">' + Q.bottoneParla(g.esempio, Q.T("Ascolta l'esempio")) + Q.i(Q.esc(g.esempio)) + "</div>" : "") + "</div>";
    });
  }
  if (l.vocabolario && l.vocabolario.length) {
    h += '<h4 id="lp-w-' + sezione + Q.T('" style="font-family:var(--schrift-h, Georgia, serif);margin:10px 0 4px">Vocabolario</h4>');
    l.vocabolario.forEach(function (v) {
      h += '<div class="vocab-row"><span class="it">' + Q.bottoneParla(v.it, Q.T("Ascolta la parola")) + Q.esc(v.it) +
        '</span><span class="testo"><span class="def">' + Q.bottoneParla(v.def || v.en, Q.T("Ascolta la definizione")) + Q.i(Q.esc(v.def || v.en)) + "</span>" +
        (v.nota ? '<span class="note">' + Q.esc(v.nota) + "</span>" : "") + "</span></div>";
    });
  }
  var numEsercizi = (l.esercizi || []).filter(Q.esercizioValido).length;
  if (numEsercizi && !fatto) h += '<h4 id="lp-u-' + sezione + Q.T('" style="font-family:var(--schrift-h, Georgia, serif);margin:12px 0 4px">Esercizi (') + numEsercizi + ')</h4>' + Q.eserciziLezione(l, chiave);
  if (fatto) h += Q.T('<p class="hint">Argomento fatto') + (Q.dataFatto(chiave) ? Q.T(" il ") + Q.esc(Q.dataFatto(chiave)) : "") +
    Q.T(": resta fatto finché c'è il lavoro che l'ha fatto.</p>");
  var argLezione = encodeURIComponent(l.titolo).replace(/'/g, "\\'");
  h += '<button class="btn ghost" style="margin-top:10px" onclick="Q.eliminaLezioneCorrente(\'' + argLezione + Q.T('\')">✕ Elimina questa lezione</button>') +
    Q.T('<p class="hint" style="margin-top:4px">Se il tutore ha toppato: la lezione esce dai progressi con tutto quello che ha creato. L\'esportazione fatta dopo non la contiene più.</p>');
  return h + "</div>";
};

/* Gli esercizi dentro la lezione: si rispondono qui, in ordine
   casuale, con le sbagliate pescate a caso dalla scorta. Quando
   tutti sono giusti la lezione è a posto; l'argomento diventa
   fatto quando la quota di lavoro è piena. */
Q.eserciziLezione = function (l, chiave) {
  var es = (l.esercizi || []).filter(Q.esercizioValido);
  var firma = es.map(function (e) { return e.domanda; }).join("\u0001");
  if (!Q._lezEx || Q._lezEx.chiave !== chiave || Q._lezEx.firma !== firma) {
    Q._lezEx = { chiave: chiave, firma: firma, n: es.length, es: es,
      ordine: Q.mescola(es.map(function (_, i) { return i; })),
      opz: es.map(function (e) { return e.tipo === "scelta" ? Q.opzioniEsercizio(e) : null; }),
      giuste: es.map(function (e) { return e.risposta; }),
      risolte: {}, sbagliata: {} };
  }
  var s = Q._lezEx, ris = Object.keys(s.risolte).length;
  var h = Q.T('<p class="hint" style="margin:2px 0 6px">Risolti ') + ris + Q.T(" su ") + es.length + (ris === es.length ? Q.T(" — tutti giusti.") : "") + "</p>";
  s.ordine.forEach(function (i) {
    var e = es[i];
    h += '<div class="grammar-item"><div class="rule">' + Q.bottoneParla(Q.dettoPuro(e.domanda), Q.T("Ascolta la frase")) + Q.esc(e.domanda) + "</div>";
    if (e.tipo === "scelta") {
      h += '<div class="ex-mini">' + s.opz[i].map(function (o, k) {
        var cl = "";
        if (s.risolte[i]) cl = o === e.risposta ? "giusta" : "spenta";
        else if (s.sbagliata[i] === k) cl = "sbagliata";
        return "<span" + (cl ? ' class="' + cl + '"' : "") + ' onclick="Q.rispondiLezEx(' + i + "," + k + ')" style="cursor:pointer">' + Q.esc(o) + "</span>";
      }).join("") + "</div>";
    } else if (s.risolte[i]) {
      h += Q.T('<p class="esito si">Giusto: «') + Q.esc(e.risposta) + Q.T("»") + "</p>";
    } else {
      if (s.sbagliata[i] !== undefined) h += '<p class="esito no">' + Q.esc(Q.T("Riprova")) + ".</p>";
      h += '<div class="ex-scritta ex-mini">' +
        '<input type="text" id="lez-ex-' + i + '" autocomplete="off" placeholder="' + Q.esc(Q.T("Scrivi la risposta")) + '"' +
        ' onkeydown="if (event.key === &quot;Enter&quot;) { event.preventDefault(); Q.rispondiLezScritto(' + i + '); }">' +
        '<button class="btn" onclick="Q.rispondiLezScritto(' + i + ')">' + Q.esc(Q.T("Conferma")) + "</button></div>";
    }
    h += "</div>";
  });
  if (ris === es.length) {
    h += Q.T('<p class="hint">Tutti giusti: questa lezione è a posto.</p>');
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

Q.rispondiLezScritto = function (i) {
  var s = Q._lezEx;
  if (!s || !s.es || !s.es[i] || s.risolte[i]) return;
  var e = s.es[i];
  var inp = document.getElementById("lez-ex-" + i);
  if (!inp || !String(inp.value || "").trim()) return;
  if (Q.rispostaCorretta(inp.value, e.risposta)) {
    s.risolte[i] = true;
    delete s.sbagliata[i];
  } else {
    s.sbagliata[i] = String(inp.value);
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
  if (!confirm(Q.T("Eliminare la carta «") + c.it + Q.T("»? Per sempre."))) return;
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
  if (!confirm(Q.T("Eliminare questo esercizio? Per sempre."))) return;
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
  if (!confirm(Q.T("Eliminare «") + l.titolo + Q.T("» con le sue carte? Per sempre."))) return;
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
  if (!e || e.tipo !== "scelta") return [];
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
      if (Q.esercizioValido(e) && Q.esercizioScaduto(e.domanda)) out.push({ tipo: "ex", ex: e, lezione: l.titolo });
    });
  });
  return out;
};

Q.eserciziPronti = function () {
  return Q.eserciziTutti().length;
};

Q.costruisciCoda = function (tipo) {
  var coda = [];
  if (tipo !== "ex") {
    coda = Q.mescola(Q.carteScadenza().map(function (c) { return { tipo: "carta", c: c }; }));
  }
  if (tipo !== "carte") {
    /* Nessun tetto: la sessione porta tutti gli esercizi scaduti,
       quanti sono — chi entra e fa tutto, li fa tutti. */
    coda = Q.mescola(Q.eserciziTutti());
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
  return '<button class="parla" data-tip="' + Q.esc(suggerimento || Q.T("Ascolta")) +
    '" data-parla="' + Q.esc(testo) + '" onclick="event.stopPropagation(); Q.parlaTesto(this)">&#128266;</button>';
};
/* Fra le voci italiane del sistema si sceglie la migliore: le
   voci Natural, Enhanced o Premium se il computer le ha. */
/* Le voci italiane installate sul computer, e quella scelta in
   Strumenti; «Automatica» prende la migliore: Natural, Enhanced
   o Premium se il sistema le ha. */
Q.vociItaliane = function () {
  if (typeof window.speechSynthesis === "undefined") return [];
  var id = (Q.LINGUA && Q.LINGUA.id) || "it";
  try { return speechSynthesis.getVoices().filter(function (x) {
    return String(x.lang || "").toLowerCase().indexOf(id) === 0; }); }
  catch (e) { return []; }
};
Q.voce = function () {
  try { return localStorage.getItem(chiaveImp()+"-voce") || ""; } catch (e) { return ""; }
};
Q.scegliVoce = function (id) {
  try {
    if (id) localStorage.setItem(chiaveImp()+"-voce", id);
    else localStorage.removeItem(chiaveImp()+"-voce");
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
    /* speech-dispatcher (il modulo generico) consegna il testo a
       piper come argomento in latino-1: le umlaut UTF-8 arrivano
       come byte singoli (\udcf6) e piper muore nel fonemizzatore.
       In tedesco si traslittera nelle digrafi ASCII (ö→oe, ü→ue,
       ß→ss): passano intatte e la voce tedesca le pronuncia
       giusto. In italiano gli accenti si riducono come prima:
       cambiano poco il suono, solo l'accento tonico, che piper
       indovina dal lessico («citta» e «piu» escono comunque
       giusti). */
    testo = String(testo);
    if (((Q.LINGUA && Q.LINGUA.id) || "it") === "de") {
      testo = testo
        .replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue")
        .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
        .replace(/ß/g, "ss").replace(/ẞ/g, "Ss");
    }
    testo = testo
      .replace(/[àáâä]/g, "a").replace(/[ÀÁÂÄ]/g, "A")
      .replace(/[èéêë]/g, "e").replace(/[ÈÉÊË]/g, "E")
      .replace(/[ìíîï]/g, "i").replace(/[ÌÍÎÏ]/g, "I")
      .replace(/[òóôö]/g, "o").replace(/[ÒÓÔÖ]/g, "O")
      .replace(/[ùúûü]/g, "u").replace(/[ÙÚÛÜ]/g, "U")
      .replace(/[«»“”]/g, "'").replace(/[‘’]/g, "'")
      .replace(/[—–]/g, "-").replace(/…/g, "...");
    var u = new SpeechSynthesisUtterance(testo);
    u.lang = voceCodice();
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
      try { speechSynthesis.speak(u); }
      catch (e2) { Q._parlaCoda = Math.max(0, (Q._parlaCoda || 1) - 1); }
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
    var prefissoAudio = "/" + ((Q.LINGUA && Q.LINGUA.id) || "it") + "-";
    buoni.sort(function (x, y) {
      var g = function (u) { return u.toLowerCase().indexOf(prefissoAudio) !== -1 ? 0 : 1; };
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
  var html = Q.T('<div class="carte-side"><div class="carte-side-h">Le carte</div><div class="carte-scroll">');
  ordine.forEach(function (g) {
    if (!gruppi[g]) return;
    var titolo = "";
    Q.CATEGORIE.forEach(function (c) { if (c.id === g) titolo = c.titolo; });
    if (!titolo) titolo = g === "lessico" ? Q.T("Lessico del quaderno") : Q.T("Altro");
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
  Q._sess = { tipo: tipo, coda: coda, idx: 0, giuste: 0, fatto: false, scelta: -1,
    /* opzioni mescolate una volta per sessione: rispondere non
       le rimescola sotto le dita */
    opz: coda.map(function (it) { return it.tipo === "ex" && it.ex.tipo === "scelta" ? Q.opzioniEsercizio(it.ex) : null; }) };
  Q.render();
};

Q.annulla = function () { if (Q._timerRisposta) { clearTimeout(Q._timerRisposta); Q._timerRisposta = null; } Q._sess = null; Q._rivelo = false; Q.render(); };

/* Le sessioni di Carte ed Esercizi vivono ciascuna nella sua
   scheda: la sessione sa da che tipo è nata (carte → Lessico,
   ex → Esercizi) e il finale "Ricomincia" torna a casa sua. */
Q._sessHome = function (s) {
  if (s && s.tipo === "ex") return "esercizi";
  if (s && s.tipo === "carte") return "lessico";
  var it = s && s.coda && s.coda[0];
  return it && it.tipo === "ex" ? "esercizi" : "lessico";
};
Q._modeCard = function (id, t, n, s1, sn, extra, innen) {
  return '<div class="mode' + (extra ? " " + extra : "") + (n ? "" : Q.T(" vuota")) + '" onclick="' + (n ? "Q.inizia('" + id + "')" : "") + '">' +
    "<h3>" + t + "</h3><span>" + n + " " + Q.T(n === 1 ? s1 : sn) + "</span>" + (innen || "") + "</div>";
};
Q.viewLessico = function () {
  if (Q._sess && Q._sessHome(Q._sess) === "lessico") return Q.viewSessione();
  /* Le Carte sono una tessera compatta accanto ai Falsche
     Freunde e alla parola del giorno (una sola, col dado):
     larghe quanto basta per il loro nome, e il clic sulle
     Carte le apre nella sessione come sempre. */
  return '<div class="lessico-cima">' +
    Q._modeCard("carte", Q.T("▣ Carte"), Q.carteScadenza().length, "pronta", "pronte", "klein") +
    Q.cardFalsi() +
    Q.sezioneScopri() +
    "</div>" +
    Q.cardLessico();
};
Q.viewEsercizi = function () {
  if (Q._sess && Q._sessHome(Q._sess) === "esercizi") return Q.viewSessione();
  /* Stessa tessera compatta delle Carte; da sola sta centrata. */
  return '<div class="esercizi-cima">' +
    Q._modeCard("ex", Q.T("✎ Esercizi"), Q.eserciziPronti(), "pronto", "pronti", "klein") +
    "</div>" +
    Q.cardNote();
};
Q.viewSessione = function () {
  var s = Q._sess;
  if (!s.coda.length) {
    Q._sess = null;
    return '<div class="empty"><span class="big">&#127807;</span>' + Q.i(Q.T("Niente in scadenza.")) + "</div>";
  }
  if (s.idx >= s.coda.length) {
    var p = s.giuste + " / " + s.coda.length;
    var casa = Q._sessHome(s);
    Q._sess = null;
    return '<div class="empty"><span class="big">' + (s.giuste === s.coda.length ? "&#10003;" : "&#128218;") + "</span><b>" + p + "</b><br>" +
      '<button class="btn" onclick="Q.vai(\'' + casa + '\')">⟳ ' + Q.T("Ricomincia") + "</button></div>";
  }
  var item = s.coda[s.idx];
  var da = item.tipo === "carta" ? (item.c.lezione || "") : (item.lezione || "");
  var html = '<div class="card" style="padding:12px 20px"><div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--muted)">' +
    Q.T('<button class="linklike" onclick="Q.annulla()">&larr; Indietro</button>') +
    "<span>" + (s.idx + 1) + " / " + s.coda.length + "</span><span>" + Q.esc(da) + "</span></div></div>";
  if (item.tipo === "carta") {
    var c = item.c;
    html += '<div class="carte-wrap">' + Q.carteLista(s) + '<div class="carte-studio">' +
      '<div class="flashcard" id="fc" onclick="Q.rivela()"><div class="front">' + Q.bottoneParla(c.it, Q.T("Ascolta la parola")) + Q.esc(c.it) + "</div>" +
      (Q._rivelo
        ? '<div class="back">' + Q.bottoneParla(c.def, Q.T("Ascolta la definizione")) + Q.i(Q.esc(c.def)) + "</div>" + (c.nota ? '<div class="cardnote">' + Q.esc(c.nota) + "</div>" : "")
        : "") +
      "</div>";
    if (Q._rivelo) {
      html += '<div class="grades">' +
        '<button class="grade no" onclick="Q.valuta(0)">&#10007;</button>' +
        '<button class="grade si" onclick="Q.valuta(2)">&#10003;</button></div>' +
        Q.T('<button class="btn ghost" style="margin:10px 0 0" onclick="Q.avantiSubito()">Avanti &rarr;</button>');
    }
    html += Q.T('<button class="linklike" style="font-size:12px;color:var(--muted)" onclick="Q.eliminaCartaCorrente()">✕ Elimina la carta</button>');
    html += "</div></div>";
  } else {
    var ex = item.ex;
    /* Il giro si continua in scritto anche se la risposta arriva
       sbagliata: l'esito deve restare in pagina. */
    var e = Q.stato.esercizi[ex.domanda];
    var giriFatti = e ? (e.giuste || 0) : 0;
    /* Gli esercizi scritti non hanno opzioni: si rispondono subito a
       tastiera. Quelli a scelta fanno prima due giri con le opzioni,
       poi la produzione scritta. */
    var soloScritto = ex.tipo !== "scelta";
    var inScritta = soloScritto || giriFatti >= 2 || (s.fatto && typeof s.scrittoGiusto !== "undefined");
    html += '<div class="ex-q">' + Q.esc(ex.domanda) + "</div>";
    if (inScritta) {
      /* Produzione: due giri con le opzioni, poi la risposta si
         scrive. Sbagliata, le opzioni tornano per una prova di
         recupero: riuscita si torna domani al riconoscimento e
         lo scritto si rifà, fallita torna in piscina. Gli
         esercizi scritti non hanno recupero a opzioni:
         sbagliati tornano subito in piscina. */
      var opz = s.opz && s.opz[s.idx] ? s.opz[s.idx] : (ex.opzioni || []);
      html += '<div class="ex-scritta">';
      if (s.fatto && s.scrittoGiusto === false && soloScritto) {
        html += Q.T('<p class="esito no">Sbagliato: la risposta era «') + Q.esc(ex.risposta) + Q.T("»") + "</p>";
      } else if (s.fatto && s.scrittoGiusto === false && !s.ripreso) {
        html += Q.T('<p class="esito no">Sbagliato: la risposta era «') + Q.esc(ex.risposta) + Q.T("». Prova ancora:</p>") +
          '<div class="choices">' + opz.map(function (o, i) {
            return '<label onclick="Q.rispondiRipesco(' + i + ')">' + Q.esc(o) + "</label>";
          }).join("") + "</div>";
      } else if (s.fatto && s.ripreso !== undefined) {
        html += '<p class="esito ' + (s.ripescoGiusto ? "si" : "no") + '">' +
          (s.ripescoGiusto ? Q.T("Recupero riuscito: «") + Q.esc(ex.risposta) + Q.T("» — si rivede domani.")
                           : Q.T("Sbagliato ancora: l'esercizio torna in piscina.")) + "</p>";
      } else if (s.fatto) {
        html += Q.T('<p class="esito si">Giusto: «') + Q.esc(ex.risposta) + Q.T("»") + "</p>";
      } else {
        /* Gli esercizi nati scritti non hanno mai avuto opzioni:
           niente "questa volta", come se l'avessero avute. */
        html += (soloScritto
          ? Q.T('<p class="hint">Scrivi la risposta.</p>')
          : Q.T('<p class="hint">Questa volta senza opzioni: scrivi la risposta.</p>')) +
          Q.T('<input type="text" id="ex-scritto" autocomplete="off" placeholder="Scrivi la risposta"') +
          ' onkeydown="if (event.key === &quot;Enter&quot;) { event.preventDefault(); Q.rispondiScritto(); }">' +
          Q.T('<button class="btn" style="margin-top:8px" onclick="Q.rispondiScritto()">✓ Conferma</button>');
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
      (s.fatto ? Q.T('<button class="btn" onclick="Q.avantiSubito()">Avanti &rarr;</button>') : "<span></span>") +
      Q.T('<button class="linklike" style="font-size:12px;color:var(--muted);margin-left:auto" onclick="Q.eliminaEsercizioCorrente()">✕ Elimina l\'esercizio</button></div>');
    /* La lezione sotto l'esercizio: apribile anche prima di
       rispondere — si studia, non si fa un test a tempo. */
    var lez = null;
    Q.LEZIONI.forEach(function (l) { if (l.titolo === item.lezione) lez = l; });
    html += '<details class="ex-lezione" id="ex-lezione"' + (s.fatto ? " open" : "") + Q.T('><summary>La lezione</summary>');
    if (lez && lez.grammatica && lez.grammatica.length) {
      lez.grammatica.forEach(function (g) {
        html += '<div class="grammar-item"><b>' + Q.esc(g.titolo) + "</b>" +
          '<div class="rule">' + Q.i(Q.esc(g.regola)) + "</div>" +
          (g.esempio ? '<div class="example">' + Q.i(Q.esc(g.esempio)) + "</div>" : "") + "</div>";
      });
    } else {
      html += Q.T('<p class="hint">Questa lezione non ha note di grammatica.</p>');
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

Q.rispondiScritto = function () {
  var s = Q._sess;
  if (!s || s.fatto) return;
  var inp = document.getElementById("ex-scritto");
  if (!inp || !inp.value.trim()) return;
  var ex = s.coda[s.idx].ex;
  var corretto = Q.rispostaCorretta(inp.value, ex.risposta);
  s.fatto = true; s.scrittoGiusto = corretto;
  if (corretto) {
    s.giuste++;
    Q.valutaEsercizio(ex.domanda, true);
  } else if (ex.tipo !== "scelta") {
    /* Un esercizio scritto non ha il recupero a opzioni: sbagliato
       torna subito in piscina. */
    Q.valutaEsercizio(ex.domanda, false);
  }
  Q.registra(corretto);
  Q.render();
  Q._timerRisposta = setTimeout(Q.dopoRisposta, corretto ? 1700 : 2700);
};

/* Il recupero: sbagliata la risposta scritta, si riprova con le
   opzioni. Giusta, non è una laurea: lo scritto va rifatto e
   l'esercizio torna domani al gradino del riconoscimento;
   sbagliata ancora, torna in piscina e la scala riparte da zero. */
Q.rispondiRipesco = function (i) {
  var s = Q._sess;
  if (!s || !s.fatto || s.scrittoGiusto !== false || s.ripreso) return;
  var ex = s.coda[s.idx].ex;
  if (!ex || ex.tipo !== "scelta") return;
  var opz = s.opz && s.opz[s.idx] ? s.opz[s.idx] : (ex.opzioni || []);
  var corretto = !!opz[i] && opz[i] === ex.risposta;
  s.ripreso = true;
  s.ripescoGiusto = corretto;
  if (corretto) {
    s.giuste++;
    var e = Q.stato.esercizi[ex.domanda] || { giuste: 0 };
    /* Riconosciuto con le opzioni ≠ imparato a scrivere: si
       torna domani al gradino del riconoscimento (giuste ≤ 2),
       e lo scritto si rifà da lì. */
    e.giuste = Math.min(Math.max(e.giuste || 0, 1), 2);
    e.scadenza = Q.aggiungiGiorni(Q.PASSI_ESERCIZI[e.giuste - 1]);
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

/* ---------- note: il ventaglio ----------
   Un ramo alla volta: il centro è in cima, i figli si aprono a
   ventaglio sotto, orizzontali. Cliccare un nodo lo porta al
   centro (le Blick si sposta, non si scende in un sottomenu);
   una foglia-argomento apre il dettaglio sotto il ventaglio.
   Lo stato sta in ui.fan: {centro: ""|cat|"cat/gruppo"|"altro",
   topic: chiave}. Le lezioni fuori percorso (argomento non
   risolto) finiscono nel ramo "Altro", visibile come gli altri. */
Q._fanIndex = function () {
  var perChiave = {}, chiavi = {};
  Q.PERCORSO.forEach(function (r) { chiavi[r.chiave] = r; });
  Q.LEZIONI.forEach(function (l) {
    if (Q.lezioneNascosta(l.titolo)) return;
    var k = Q._topicKey(l.argomento);
    (perChiave[k] = perChiave[k] || []).push(l);
  });
  return { perChiave: perChiave, chiavi: chiavi };
};
/* Regole unite: lo stesso punto detto da lezioni diverse è una
   sola regola, con tutte le lezioni come distintivo; testo ed
   esempio vengono dall'ultima lezione che lo ripete. */
Q.regoleUnite = function (lessons) {
  var visti = {}, out = [];
  (lessons || []).forEach(function (l) {
    (l.grammatica || []).forEach(function (g) {
      var k = Q.piegaScelta(g.titolo || "") || Q.piegaScelta(g.regola || "") || ("r" + out.length);
      var rec = visti[k];
      if (rec) {
        rec.regola = g.regola || rec.regola;
        rec.esempio = g.esempio || rec.esempio;
        if (rec.lezioni.indexOf(l) === -1) rec.lezioni.push(l);
        return;
      }
      rec = { titolo: g.titolo || "", regola: g.regola || "", esempio: g.esempio || "", lezioni: [l] };
      visti[k] = rec; out.push(rec);
    });
  });
  return out;
};
Q._fanConto = function (lessons) {
  var ex = 0;
  (lessons || []).forEach(function (l) {
    (l.esercizi || []).forEach(function (e) { if (Q.esercizioValido(e)) ex++; });
  });
  return { regole: Q.regoleUnite(lessons).length, esercizi: ex };
};
Q._fanTestoConti = function (c) {
  var t = "";
  if (c.regole) t += c.regole + Q.T(c.regole === 1 ? " regola" : " regole");
  if (c.esercizi) t += (t ? " · " : "") + c.esercizi + Q.T(c.esercizi === 1 ? " esercizio" : " esercizi");
  return t;
};
Q._fanStato = function () {
  var u = Q.ui();
  u.fan = u.fan || { centro: "", topic: "" };
  if (typeof u.fan.centro !== "string") u.fan.centro = "";
  if (typeof u.fan.topic !== "string") u.fan.topic = "";
  /* Ambito della ricerca nel ventaglio: per difetto solo le
     regole; esercizi e argomenti si aggiungono con le leve
     accanto alla casella. */
  u.fan.cerca = u.fan.cerca || {};
  if (typeof u.fan.cerca.regole !== "boolean") u.fan.cerca.regole = true;
  if (typeof u.fan.cerca.esercizi !== "boolean") u.fan.cerca.esercizi = false;
  if (typeof u.fan.cerca.argomenti !== "boolean") u.fan.cerca.argomenti = false;
  if (typeof u.fan.alleOffen !== "boolean") u.fan.alleOffen = false;
  return u.fan;
};
Q._fanScope = function () {
  var c = Q._fanStato().cerca;
  return { regole: !!c.regole, esercizi: !!c.esercizi, argomenti: !!c.argomenti };
};
Q.fanToggleScope = function (nome) {
  var c = Q._fanStato().cerca;
  c[nome] = !c[nome];
  Q.uiSalva();
  /* La pagina non si ricostruisce (il cursore della casella
     deve restare dov'è): si ricava solo l'elenco dei risultati
     e si ridisegnano le leve. */
  var inp = document.getElementById("fan-cerca");
  var valore = (inp && typeof inp.value === "string") ? inp.value : "";
  Q.cercaFan(valore);
  var leve = document.getElementById("fan-leve");
  if (leve) leve.innerHTML = Q._fanScopeHtmlLeve();
};
Q._fanScopeHtmlLeve = function () {
  var s = Q._fanScope();
  var chip = function (nome, label) {
    return '<button type="button" class="fan-scope' + (s[nome] ? " attivo" : "") + '" aria-pressed="' + (s[nome] ? "true" : "false") + '" onclick="Q.fanToggleScope(\'' + nome + '\')">' + Q.T(label) + "</button>";
  };
  return chip("regole", "Regole") + chip("esercizi", "Esercizi") + chip("argomenti", "Argomenti");
};
Q.fanCentro = function (centro) {
  var f = Q._fanStato();
  f.centro = centro || ""; f.topic = "";
  Q.uiSalva(); Q.render();
};
/* Una foglia (o un risultato di ricerca): il ventaglio si
   ricentra sul suo gruppo e la foglia resta segnata. */
/* Hover-Navigation im Fächer: wer über einen Zweig fährt, rückt
   ihn nach kurzer Absicht ins Zentrum — Kategorie, dann Gruppe,
   dann Blatt — ganz ohne Klick. Verlassen bricht ab, damit der
   Weg zu den Kindern (die darunter auftauchen) nicht stört. */
Q._fanHoverTok = 0;
/* Der Fächer lädt sich voll: die Farbe des Themas füllt den
   Knoten von links nach rechts (CSS .fan-laden), und erst wenn
   der Balken voll ist, rückt die nächste Ebene nach. */
Q.FAN_LADE_MS = 350;
Q.fanHoverAus = function (el) {
  Q._fanHoverTok++;
  if (Q._fanHoverTimer) clearTimeout(Q._fanHoverTimer);
  Q._fanHoverTimer = null;
  try { if (el && el.classList) el.classList.remove("fan-laden"); } catch (e) {}
};
Q._fanHoverPlan = function (cb, el, ms) {
  var tk = ++Q._fanHoverTok;
  Q._fanHoverCb = function () { if (tk === Q._fanHoverTok) cb(); };
  if (Q._fanHoverTimer) clearTimeout(Q._fanHoverTimer);
  try {
    if (el && el.classList) {
      el.classList.remove("fan-laden");
      void el.offsetWidth;
      el.classList.add("fan-laden");
    }
  } catch (e) {}
  Q._fanHoverTimer = setTimeout(Q._fanHoverCb, typeof ms === "number" ? ms : Q.FAN_LADE_MS);
};
Q.fanHoverCentro = function (id, el) {
  if (Q._fanStato().centro === id) return;
  Q._fanHoverPlan(function () { Q.fanCentro(id); }, el);
};
/* Das Blatt ist die letzte Ebene: ist es schon offen, tut der
   Hover nichts — sonst füllte sich der Balken endlos gegen die
   frisch gerenderte, unveränderte Ansicht unter dem Cursor. */
Q.fanHoverTopic = function (chiave, el) {
  if (Q._fanStato().topic === chiave) return;
  Q._fanHoverPlan(function () { Q.fanApri(chiave); }, el);
};
Q.fanAlleToggle = function () {
  var f = Q._fanStato();
  f.alleOffen = !f.alleOffen;
  Q.uiSalva(); Q.render();
};

Q.fanApri = function (chiave) {
  var f = Q._fanStato();
  var r = null;
  Q.PERCORSO.forEach(function (x) { if (x.chiave === chiave) r = x; });
  f.topic = chiave;
  f.centro = r ? (r.cat + "/" + r.gruppo) : "altro";
  Q.uiSalva(); Q.render();
};
/* Gli esercizi di questo argomento, e solo questi, in sessione. */
Q.iniziaTopic = function (chiave) {
  var coda = [];
  Q.lezioniDiArgomento(chiave).forEach(function (l) {
    if (Q.lezioneEsempio(l)) return;
    (l.esercizi || []).forEach(function (e) {
      if (Q.esercizioValido(e) && Q.esercizioScaduto(e.domanda)) coda.push({ tipo: "ex", ex: e, lezione: l.titolo });
    });
  });
  if (!coda.length) return;
  coda = Q.mescola(coda);
  Q._sess = { tipo: "ex", coda: coda, idx: 0, giuste: 0, fatto: false, scelta: -1,
    opz: coda.map(function (it) { return it.ex && it.ex.tipo === "scelta" ? Q.opzioniEsercizio(it.ex) : null; }) };
  Q.render();
};
/* ---------- ricerca fuzzy nelle note ----------
   Punteggio: esatto > prefisso > sottostringa > tutti i token >
   sottosequenza. La casella non ricostruisce la pagina (il
   cursore resterebbe fermo): i risultati vanno in un riquadro
   sotto, e un clic ricentra il ventaglio sul risultato. */
Q._piegaCerca = function (s) {
  if (typeof Q.piegaScelta === "function") return Q.piegaScelta(s);
  return Q.normalizza(String(s == null ? "" : s));
};
Q._punteggioCerca = function (q, testo) {
  var t = Q._piegaCerca(testo);
  if (!q || !t) return -1;
  if (t === q) return 100;
  if (t.indexOf(q) === 0) return 80;
  var i = t.indexOf(q);
  if (i > 0) return 60 - Math.min(20, i);
  if (q.split(/\s+/).every(function (tok) { return t.indexOf(tok) !== -1; })) return 40;
  var p = 0;
  for (var j = 0; j < t.length && p < q.length; j++) if (t.charAt(j) === q.charAt(p)) p++;
  return p === q.length ? 20 : -1;
};
Q.cercaFanElenco = function (valore, scope) {
  var q = Q._piegaCerca(valore), out = [];
  if (!q) return out;
  var amb = scope || Q._fanScope();
  var idx = Q._fanIndex();
  var raccogli = function (chiave, titoloTopic) {
    (idx.perChiave[chiave] || []).forEach(function (l) {
      if (amb.regole) (l.grammatica || []).forEach(function (g) {
        var sc = Q._punteggioCerca(q, (g.titolo || "") + " " + (g.regola || "") + " " + (g.esempio || ""));
        if (sc >= 0) out.push({ score: sc + 2, tipo: "Regola", chiave: chiave, testo: g.titolo || g.regola || "", titolo: titoloTopic });
      });
      if (amb.esercizi) (l.esercizi || []).forEach(function (e) {
        if (!Q.esercizioValido(e)) return;
        var sc2 = Q._punteggioCerca(q, (e.domanda || "") + " " + (e.risposta || ""));
        if (sc2 >= 0) out.push({ score: sc2 + 1, tipo: "Esercizio", chiave: chiave, testo: e.domanda || "", titolo: titoloTopic });
      });
    });
  };
  Q.PERCORSO.forEach(function (r) {
    if (amb.argomenti) {
      var s = Q._punteggioCerca(q, r.titolo);
      if (s >= 0) out.push({ score: s, tipo: "Argomento", chiave: r.chiave, testo: r.titolo, titolo: r.titolo });
    }
    raccogli(r.chiave, r.titolo);
  });
  Object.keys(idx.perChiave).forEach(function (k) {
    if (idx.chiavi[k]) return;
    var sc = amb.argomenti ? Q._punteggioCerca(q, k) : -1;
    if (sc >= 0) out.push({ score: sc, tipo: "Argomento", chiave: k, testo: k, titolo: k });
    raccogli(k, k);
  });
  out.sort(function (a, b) { return b.score - a.score; });
  var visti = {}, res = [];
  out.forEach(function (h) {
    var kk = h.chiave + "|" + h.tipo + "|" + Q._piegaCerca(h.testo);
    if (visti[kk]) return;
    visti[kk] = true; res.push(h);
  });
  return res;
};
Q.cercaFan = function (valore) {
  var box = document.getElementById("fan-risultati");
  if (!box) return;
  if (!String(valore || "").trim()) { box.innerHTML = ""; return; }
  var hits = Q.cercaFanElenco(valore);
  if (!hits.length) {
    box.innerHTML = '<p class="hint">' + Q.i(Q.T("Nessun risultato.")) + "</p>";
    return;
  }
  box.innerHTML = '<div class="fan-risultati">' + hits.slice(0, 8).map(function (h) {
    return '<button type="button" class="fan-risulto" onclick="Q.fanApri(\'' + Q.esc(h.chiave) + '\')">' +
      '<span class="badge grey">' + Q.T(h.tipo) + "</span> <b>" + Q.esc(h.testo) + "</b>" +
      ' <span class="fan-risulto-topic">' + Q.esc(h.titolo) + "</span></button>";
  }).join("") + "</div>";
};
/* Il dettaglio di un argomento: regole unite (con le lezioni che
   le dicono) ed esercizi con il loro stato; da qui parte anche
   la sessione sui soli esercizi dell'argomento. */
Q._fanDettaglio = function (idx, chiave) {
  var lessons = idx.perChiave[chiave] || [];
  var row = idx.chiavi[chiave] || null;
  var html = '<div class="fan-dettaglio" id="fan-dettaglio"><h4>' + Q.esc(row ? row.titolo : chiave) + "</h4>";
  var regole = Q.regoleUnite(lessons);
  if (regole.length) {
    html += "<h5>" + Q.T("Regole") + "</h5>" + regole.map(function (g) {
      return '<div class="grammar-item"><b>' + Q.esc(g.titolo) + "</b>" +
        g.lezioni.map(function (l) { return ' <span class="badge grey">' + Q.esc(l.titolo) + "</span>"; }).join("") +
        '<div class="rule">' + Q.bottoneParla(g.regola, Q.T("Ascolta la regola")) + Q.i(Q.esc(g.regola)) + "</div>" +
        (g.esempio ? '<div class="example">' + Q.bottoneParla(g.esempio, Q.T("Ascolta l'esempio")) + Q.i(Q.esc(g.esempio)) + "</div>" : "") + "</div>";
    }).join("");
  } else {
    html += '<p class="hint">' + Q.i(Q.T("Questo argomento non ha regole.")) + "</p>";
  }
  var exBox = [];
  lessons.forEach(function (l) {
    (l.esercizi || []).forEach(function (e) { if (Q.esercizioValido(e)) exBox.push({ e: e, l: l }); });
  });
  if (exBox.length) {
    html += "<h5>" + Q.T("Esercizi") + "</h5>";
    exBox.forEach(function (x) {
      var st = Q.stato.esercizi[x.e.domanda];
      var badge = Q.esercizioScaduto(x.e.domanda)
        ? '<span class="badge">' + Q.T("pronto") + "</span>"
        : '<span class="badge grey">' + ((st && st.giuste) || 0) + Q.T(st && st.giuste === 1 ? " volta" : " volte") + "</span>";
      html += '<div class="fan-esercizio"><span>' + Q.esc(x.e.domanda) + "</span>" + badge + "</div>";
    });
    var pronti = exBox.some(function (x) { return !Q.lezioneEsempio(x.l) && Q.esercizioScaduto(x.e.domanda); });
    if (pronti) {
      html += '<button class="btn" style="margin-top:10px" onclick="Q.iniziaTopic(\'' + Q.esc(chiave) + '\')">' + Q.T("Prova questi esercizi") + "</button>";
    }
  }
  return html + "</div>";
};
/* Le righe del ventaglio: al massimo quattro nodi per riga, e
   mai un orfano solo in fondo — 6 fa 4+2, 5 fa 3+2, 9 fa 4+3+2.
   La prima riga porta la barra orizzontale dei connettori. */
Q._fanRighe = function (nodi) {
  var n = nodi.length;
  if (!n) return "";
  var sizes = [];
  if (n <= 4) sizes = [n];
  else {
    var pieni = Math.floor(n / 4), resto = n % 4, i;
    for (i = 0; i < pieni; i++) sizes.push(4);
    if (resto === 1 && sizes.length) { sizes[sizes.length - 1] = 3; sizes.push(2); }
    else if (resto) sizes.push(resto);
  }
  var html = "", at = 0;
  sizes.forEach(function (k, ri) {
    html += '<div class="fan-riga' + (ri === 0 && k > 1 ? " con-barra" : "") + '" style="--fan-n:' + k + '">' +
      nodi.slice(at, at + k).join("") + "</div>";
    at += k;
  });
  return html;
};
Q.cardNote = function () {
  var idx = Q._fanIndex();
  var f = Q._fanStato();
  var perChiave = idx.perChiave;
  var lezioniDi = function (chiavi) {
    var out = [];
    (chiavi || []).forEach(function (k) { (perChiave[k] || []).forEach(function (l) { out.push(l); }); });
    return out;
  };
  var chiaviCat = function (catId) {
    return Q.PERCORSO.filter(function (r) { return r.cat === catId; }).map(function (r) { return r.chiave; });
  };
  var chiaviOrfane = Object.keys(perChiave).filter(function (k) { return !idx.chiavi[k]; });
  var tutte = lezioniDi(Object.keys(idx.chiavi).concat(chiaviOrfane));
  /* Il centro deve esistere davvero: se la mappa è cambiata, si
     riparte dalla radice invece di un ramo fantasma. */
  var centro = f.centro || "";
  var parti = centro.split("/");
  var catObj = null, grpObj = null;
  Q.CATEGORIE.forEach(function (c) { if (c.id === centro || c.id === parti[0]) catObj = c; });
  if (centro && centro !== "altro" && !catObj) centro = "";
  if (centro.indexOf("/") !== -1 && centro !== "altro") {
    var gs = Q.gruppiDi(parti[0]) || [];
    gs.forEach(function (g) { if (g.id === parti[1]) grpObj = g; });
    if (!grpObj) centro = parti[0];
  }
  if (centro === "altro" && !chiaviOrfane.length) centro = "";
  f.centro = centro;

  var nodo = function (etichetta, lessons, azione, attivo, hover) {
    var c = Q._fanTestoConti(Q._fanConto(lessons));
    return '<button type="button" class="fan-nodo' + (attivo ? " attivo" : "") + '" onclick="' + azione + '"' +
      (hover ? ' onmouseover="' + hover + '" onmouseout="Q.fanHoverAus(this)"' : "") + ">" +
      "<b>" + Q.esc(etichetta) + "</b>" +
      (c ? '<span class="fan-sub">' + Q.esc(c) + "</span>" : "") + "</button>";
  };
  /* Solo rami con qualcosa dentro: categoria, gruppo e foglia
     senza lezioni non si mostrano affatto. */
  var nodi = [];
  var centroTitolo = Q.T("Note"), centroLessons = tutte;
  if (!centro) {
    Q.CATEGORIE.forEach(function (c) {
      var ls = lezioniDi(chiaviCat(c.id));
      if (ls.length) nodi.push(nodo(c.titolo, ls, "Q.fanCentro('" + c.id + "')", false, "Q.fanHoverCentro('" + c.id + "',this)"));
    });
    if (chiaviOrfane.length) nodi.push(nodo(Q.T("Altro"), lezioniDi(chiaviOrfane), "Q.fanCentro('altro')", false, "Q.fanHoverCentro('altro',this)"));
  } else if (centro === "altro") {
    centroTitolo = Q.T("Altro"); centroLessons = lezioniDi(chiaviOrfane);
    chiaviOrfane.forEach(function (k) {
      nodi.push(nodo(k, lezioniDi([k]), "Q.fanApri('" + k + "')", f.topic === k, "Q.fanHoverTopic('" + k + "',this)"));
    });
  } else if (grpObj) {
    centroTitolo = grpObj.titolo;
    centroLessons = lezioniDi(Q.PERCORSO.filter(function (r) { return r.cat === parti[0] && r.gruppo === parti[1]; }).map(function (r) { return r.chiave; }));
    /* Foglie solo con qualcosa dentro: un argomento senza
       lezioni non è un ramo, è un segnaposto — via. */
    Q.PERCORSO.filter(function (r) { return r.cat === parti[0] && r.gruppo === parti[1]; })
      .filter(function (r) { return lezioniDi([r.chiave]).length; })
      .forEach(function (r) {
        nodi.push(nodo(r.titolo, lezioniDi([r.chiave]), "Q.fanApri('" + r.chiave + "')", f.topic === r.chiave, "Q.fanHoverTopic('" + r.chiave + "',this)"));
      });
  } else {
    centroTitolo = catObj ? catObj.titolo : centro;
    centroLessons = lezioniDi(chiaviCat(centro));
    var gruppiCon = (Q.gruppiDi(centro) || []).filter(function (g) {
      var ks = Q.PERCORSO.filter(function (r) { return r.cat === centro && r.gruppo === g.id; }).map(function (r) { return r.chiave; });
      return lezioniDi(ks).length;
    });
    gruppiCon.forEach(function (g) {
      var ks = Q.PERCORSO.filter(function (r) { return r.cat === centro && r.gruppo === g.id; }).map(function (r) { return r.chiave; });
      nodi.push(nodo(g.titolo, lezioniDi(ks), "Q.fanCentro('" + centro + "/" + g.id + "')", false,
        "Q.fanHoverCentro('" + centro + "/" + g.id + "',this)"));
    });
  }

  /* Il sentiero: si torna indietro dai rami, non si scende. */
  var sentiero = '<button type="button" class="fan-chip' + (!centro ? " attivo" : "") + '" onclick="Q.fanCentro(\'\')">' + Q.T("Note") + "</button>";
  if (centro && centro !== "altro" && catObj) {
    sentiero += '<span class="fan-sep">›</span><button type="button" class="fan-chip' + (!grpObj ? " attivo" : "") + '" onclick="Q.fanCentro(\'' + catObj.id + "')\">" + Q.esc(catObj.titolo) + "</button>";
  }
  if (centro === "altro") {
    sentiero += '<span class="fan-sep">›</span><button type="button" class="fan-chip attivo" onclick="Q.fanCentro(\'altro\')">' + Q.T("Altro") + "</button>";
  }
  if (grpObj) {
    sentiero += '<span class="fan-sep">›</span><span class="fan-chip attivo">' + Q.esc(grpObj.titolo) + "</span>";
  }
  var centroSub = Q._fanTestoConti(Q._fanConto(centroLessons));

  /* Aufgeklappt: der ganze Baum in Ruhe — Kategorien, Gruppen,
     Blätter untereinander, statt eines Zweigs nach dem anderen. */
  var fanBlock = "";
  if (f.alleOffen) {
    fanBlock = '<div class="fan-alle">';
    Q.CATEGORIE.forEach(function (c) {
      var cls = lezioniDi(chiaviCat(c.id));
      if (!cls.length) return;
      fanBlock += '<h4 class="fan-alle-cat">' + Q.esc(c.titolo) + '<span class="cat-n">' + cls.length + "</span></h4>";
      (Q.gruppiDi(c.id) || []).forEach(function (g) {
        var rows = Q.PERCORSO.filter(function (r) { return r.cat === c.id && r.gruppo === g.id; })
          .filter(function (r) { return lezioniDi([r.chiave]).length; });
        if (!rows.length) return;
        fanBlock += '<h5 class="fan-alle-grp">' + Q.esc(g.titolo) + '</h5><div class="fan-alle-themen">' +
          rows.map(function (r) {
            var cc = Q._fanTestoConti(Q._fanConto(lezioniDi([r.chiave])));
            return '<button type="button" class="fan-alle-thema' + (f.topic === r.chiave ? " aktiv" : "") + '" onclick="Q.fanApri(\'' + r.chiave + '\')">' +
              "<b>" + Q.esc(r.titolo) + "</b>" + (cc ? '<span class="fan-sub">' + Q.esc(cc) + "</span>" : "") + "</button>";
          }).join("") + "</div>";
      });
    });
    if (chiaviOrfane.length) {
      fanBlock += '<h4 class="fan-alle-cat">' + Q.T("Altro") + '<span class="cat-n">' + lezioniDi(chiaviOrfane).length + "</span></h4>" +
        '<div class="fan-alle-themen">' + chiaviOrfane.map(function (k) {
          return '<button type="button" class="fan-alle-thema' + (f.topic === k ? " aktiv" : "") + '" onclick="Q.fanApri(\'' + Q.esc(k) + '\')"><b>' + Q.esc(k) + "</b></button>";
        }).join("") + "</div>";
    }
    fanBlock += "</div>";
  } else {
    fanBlock += '<div class="fan-sentiero">' + sentiero + "</div>" +
    '<div class="fan-centro-wrap' + (nodi.length ? "" : " leer") + '"><div class="fan-centro-nodo"><b>' + Q.esc(centroTitolo) + "</b>" +
    (centroSub ? '<span class="fan-sub">' + Q.esc(centroSub) + "</span>" : "") + "</div></div>" +
    '<div class="fan-rami' + (nodi.length ? "" : " leer") + '">' + Q._fanRighe(nodi) + "</div>";
  }

  var html = '<div class="card" id="card-note"><div class="card-kopf"><h3>' + Q.T("Note") + "</h3>" +
    '<button type="button" class="btn ghost" style="flex:0 0 auto" onclick="Q.fanAlleToggle()">' +
    (f.alleOffen ? "⤡ " : "⤢ ") + Q.T(f.alleOffen ? "Comprimi tutto" : "Espandi tutte le note") + "</button></div>" +
    '<div class="fan-cerca-riga"><div class="searchbox fan-cerca-box"><input type="text" id="fan-cerca" placeholder="' + Q.esc(Q.T("Cerca nelle note…")) + '" oninput="Q.cercaFan(this.value)"></div>' +
    '<div class="fan-scope-riga" id="fan-leve" role="group">' + Q._fanScopeHtmlLeve() + "</div></div>" +
    '<div id="fan-risultati"></div>' +
    fanBlock;
  if (!tutte.length) html += '<p class="hint">' + Q.i(Q.T("Le note arrivano con le lezioni.")) + "</p>";
  if (f.topic && (perChiave[f.topic] || []).length) html += Q._fanDettaglio(idx, f.topic);
  return html + "</div>";
};

/* Sotto quale lettera una parola si archivia: la parola con l'articolo
   (der Koffer, die Reise) vale per la K e la R, non per la D. Ogni
   lingua dichiara i suoi articoli; chi non li ha archivia per la
   parola intera. La parola resta scritta per intero, con l'articolo. */
Q.chiaveLessico = function (parola) {
  var p = Q.normalizza(parola);
  if (Q.LINGUA && Q.LINGUA.articoli) p = p.replace(Q.LINGUA.articoli, "");
  return p;
};
/* ---------- la ruota del lessico ----------
   Disco da parcheggio: le lettere sui denti, il puntatore in
   cima. Trascinare il disco (o scorrerci sopra) lo gira: la
   finestra mostra sempre almeno WHEEL_FENSTER parole e mentre
   gira scivola nella lettera (seconda lettera); al rilascio il
   disco scatta sul dente più vicino. Clic su un dente: salta
   alla lettera; clic sulla lettera al centro o sul bottone:
   apre l'elenco completo sotto. Con poche parole la finestra
   è tutto e girare non fa niente. */
Q._wheelState = function () {
  var u = Q.ui();
  u.wheel = u.wheel || { winkel: 0, offen: false };
  if (typeof u.wheel.winkel !== "number") u.wheel.winkel = 0;
  if (typeof u.wheel.offen !== "boolean") u.wheel.offen = false;
  return u.wheel;
};
Q._wheelNorm = function (w) { w = w % 360; return w < 0 ? w + 360 : w; };
/* Der Winkel bleibt akkumuliert (725° sind 725°, nicht 5°):
   sonst dreht die CSS-Transition beim Übergang über 360°
   den langen Weg zurück. Die Buchstabenrechnung normalisiert
   intern, Anzeige und Rast nicht. */
Q._wheelWinkel = function () {
  return typeof Q._wheelRoh === "number" ? Q._wheelRoh : Q._wheelState().winkel;
};
Q._wheelBuchstabe = function (w) {
  var L = Q.chiaveLessico(w.parola).charAt(0).toUpperCase();
  return /[A-Z]/.test(L) ? L : "#";
};
Q.lessicoSortiert = function () {
  var rang = function (w) {
    var L = Q._wheelBuchstabe(w);
    return L === "#" ? 26 : L.charCodeAt(0) - 65;
  };
  return Q.lessicoVivo().slice().sort(function (a, b) {
    var d = rang(a) - rang(b);
    if (d) return d;
    var ka = Q.chiaveLessico(a.parola), kb = Q.chiaveLessico(b.parola);
    if (ka !== kb) return ka < kb ? -1 : 1;
    return a.parola < b.parola ? -1 : (a.parola > b.parola ? 1 : 0);
  });
};
Q.WHEEL_FENSTER = 14;
Q.wheelStand = function () {
  var list = Q.lessicoSortiert(), letters = [], starts = {};
  list.forEach(function (w, i) {
    var L = Q._wheelBuchstabe(w);
    if (starts[L] === undefined) { starts[L] = i; letters.push(L); }
  });
  var N = list.length, W = Q.WHEEL_FENSTER, winkel = Q._wheelWinkel();
  var step = letters.length ? 360 / letters.length : 360;
  var base = { list: list, letters: letters, starts: starts, winkel: winkel, step: step,
    offen: Q._wheelState().offen, pos: 0,
    buchstabe: N ? Q._wheelBuchstabe(list[0]) : "", fenster: list.slice(0, Math.min(W, N)) };
  if (N <= W || !letters.length) return base;
  var lf = Q._wheelNorm(-winkel) / step + 1e-9;
  var li = Math.floor(lf) % letters.length, frac = lf - Math.floor(lf);
  var s = starts[letters[li]], e = s;
  while (e < N && Q._wheelBuchstabe(list[e]) === letters[li]) e++;
  var inner = Math.round(frac * Math.max(0, (e - s) - 1));
  var pos = Math.min(s + inner, N - W);
  base.pos = pos;
  base.fenster = list.slice(pos, pos + W);
  base.buchstabe = Q._wheelBuchstabe(list[pos]);
  return base;
};
Q.wheelSpringe = function (L) {
  var st = Q.wheelStand(), i = st.letters.indexOf(L);
  if (i < 0) return;
  Q._wheelRoh = null;
  /* Nächste Umdrehung desselben Zahns zur aktuellen Lage:
     kein Weg über 360° zurück, kein Sprung ans andere Ende. */
  var ziel = -i * st.step;
  var k = Math.round((Q._wheelWinkel() - ziel) / 360);
  Q._wheelState().winkel = ziel + 360 * k;
  Q.uiSalva(); Q.render();
};
/* Loslassen rastet NICHT ein: die Scheibe bleibt, wo sie ist,
   und ein Schwung dreht sie mit Schwung weiter, bis sie von
   selbst ausrollt — durchdrehen ohne Rückspringen. */
Q.radEnde = function (v) {
  var geschw = (typeof v === "number" && isFinite(v)) ? v : 0;
  var fertig = function () {
    var w = Q._wheelWinkel();
    Q._wheelState().winkel = (w > 3600 || w < -3600) ? Q._wheelNorm(w) : w;
    Q._wheelRoh = null;
    Q.uiSalva();
    Q.render();
  };
  if (Math.abs(geschw) < 0.08 || typeof requestAnimationFrame !== "function") { fertig(); return; }
  var schritt = function () {
    if (Math.abs(geschw) < 0.08) { fertig(); return; }
    Q._wheelRoh = Q._wheelWinkel() + geschw;
    geschw *= 0.95;
    Q._wheelMaleLive();
    requestAnimationFrame(schritt);
  };
  requestAnimationFrame(schritt);
};
Q.wheelAufklappen = function () {
  var s = Q._wheelState();
  s.offen = !s.offen;
  Q.uiSalva(); Q.render();
};
Q._wheelChip = function (e) {
  return '<span class="lessico note-item" data-significato="' + Q.significatoDi(e.parola) +
    '" data-q="' + Q.esc((e.parola + " " + e.significato).toLowerCase()) +
    '" onclick="Q.toccaLessico(this)">' + Q.esc(e.parola) + "</span>";
};
Q.wheelFensterHtml = function () {
  return Q.wheelStand().fenster.map(Q._wheelChip).join(" ");
};
Q.wheelTrefferHtml = function (v) {
  var q = Q._piegaCerca(v);
  var res = Q.lessicoSortiert().map(function (w) {
    return { w: w, s: Q._punteggioCerca(q, w.parola + " " + w.significato) };
  }).filter(function (x) { return x.s >= 0; })
    .sort(function (a, b) { return b.s - a.s; }).slice(0, Q.WHEEL_FENSTER)
    .map(function (x) { return x.w; });
  if (!res.length) return '<span class="hint">' + Q.i(Q.T("Nessun risultato.")) + "</span>";
  return res.map(Q._wheelChip).join(" ");
};
Q.cercaLessico = function (v) {
  var box = document.getElementById("wheel-fenster");
  if (box) box.innerHTML = String(v || "").trim() ? Q.wheelTrefferHtml(v) : Q.wheelFensterHtml();
  if (document.getElementById("card-lessico")) Q.filtraCard("card-lessico", v);
};
Q.wheelScheibeHtml = function (st) {
  st = st || Q.wheelStand();
  var zaehne = st.letters.map(function (L, i) {
    var ang = (i * st.step).toFixed(2);
    return '<button type="button" class="wheel-zahn' + (L === st.buchstabe ? " aktiv" : "") + '" data-letter="' + L + '" style="transform:rotate(' + ang + 'deg) translateY(-104px)" onclick="Q.wheelSpringe(\'' + L + '\')" aria-label="' + L + '">' + L + "</button>";
  }).join("");
  return '<div class="wheel-scheibe-wrap"><div class="wheel-zeiger" aria-hidden="true">▼</div>' +
    '<div class="wheel-scheibe" id="wheel-scheibe" style="transform:rotate(' + st.winkel + 'deg)" onpointerdown="Q.radStart(event)" onwheel="return Q.radDrehen(event)">' + zaehne + "</div>" +
    '<button type="button" class="wheel-mitte" id="wheel-mitte" onclick="Q.wheelAufklappen()" title="' + Q.esc(Q.T("Espandi l'elenco")) + '">' + Q.esc(st.buchstabe || "#") + "</button></div>";
};
Q._wheelMaleLive = function () {
  var sch = document.getElementById("wheel-scheibe");
  if (!sch) return;
  var st = Q.wheelStand();
  if (sch.style) sch.style.transform = "rotate(" + st.winkel + "deg)";
  var fen = document.getElementById("wheel-fenster");
  if (fen) fen.innerHTML = Q.wheelFensterHtml();
  var mit = document.getElementById("wheel-mitte");
  if (mit) mit.textContent = st.buchstabe || "#";
  if (sch.querySelectorAll) sch.querySelectorAll(".wheel-zahn").forEach(function (z) {
    if (z.classList && z.getAttribute) z.classList.toggle("aktiv", z.getAttribute("data-letter") === st.buchstabe);
  });
};
Q.radStart = function (ev) {
  if (!ev || !ev.currentTarget || typeof window === "undefined" || !window.addEventListener) return false;
  /* I denti sono pulsanti: niente trascinamento da un dente,
     così il clic arriva davvero (il render di fine trascinamento
     sostituirebbe il nodo prima del click). */
  if (ev.target && ev.target.closest && ev.target.closest(".wheel-zahn")) return true;
  var el = ev.currentTarget, cx = ev.clientX, cy = ev.clientY, r = null;
  try { r = el.getBoundingClientRect(); } catch (e) {}
  if (r && r.width) { cx = r.left + r.width / 2; cy = r.top + r.height / 2; }
  var a0 = Math.atan2(ev.clientY - cy, ev.clientX - cx), w0 = Q._wheelWinkel(), zug = true;
  var aLetzt = a0, geschw = 0, gesamt = 0;
  var move = function (e) {
    if (!zug) return;
    var a = Math.atan2(e.clientY - cy, e.clientX - cx);
    var diff = a - aLetzt;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;
    var grad = diff * 180 / Math.PI;
    geschw = geschw * 0.7 + grad * 0.3;
    gesamt += grad;
    aLetzt = a;
    Q._wheelRoh = w0 + gesamt;
    Q._wheelMaleLive();
  };
  var up = function () {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    zug = false;
    Q.radEnde(geschw);
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  return false;
};
Q.radDrehen = function (ev) {
  if (ev && ev.preventDefault) ev.preventDefault();
  var d = (ev && typeof ev.deltaY === "number") ? ev.deltaY : 0;
  Q._wheelRoh = Q._wheelWinkel() + d * 0.08;
  Q._wheelMaleLive();
  return false;
};
Q.cardLessico = function () {
  var gruppi = {};
  Q.lessicoVivo().forEach(function (e) {
    var lettera = Q.chiaveLessico(e.parola).charAt(0).toUpperCase();
    if (!/[A-Z]/.test(lettera)) lettera = "#";
    (gruppi[lettera] = gruppi[lettera] || []).push(e);
  });
  Object.keys(gruppi).forEach(function (L) {
    gruppi[L].sort(function (a, b) {
      var ka = Q.chiaveLessico(a.parola), kb = Q.chiaveLessico(b.parola);
      return ka < kb ? -1 : (ka > kb ? 1 : 0);
    });
  });
  var st = Q.wheelStand();
  var html = Q.T('<div class="card" id="card-lessico"><h3>Lessico</h3>') +
    '<div class="searchbox"><input type="text" id="wheel-suche" placeholder="' + Q.esc(Q.T("Cerca nel lessico…")) + '" oninput="Q.cercaLessico(this.value)"></div>' +
    '<p class="hint">' + Q.i(Q.T("Le parole delle tue lezioni: il significato al passaggio del mouse.")) + "</p>" +
    '<div class="wheel-rad-box">' + Q.wheelScheibeHtml(st) +
    '<div class="wheel-fenster-box"><div class="lessico-parole wheel-fenster" id="wheel-fenster">' + Q.wheelFensterHtml() + "</div>" +
    '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px">' +
    '<button class="btn ghost wheel-auf" onclick="Q.wheelAufklappen()">' + (st.offen ? "⤡ " : "⤢ ") + Q.T(st.offen ? "Riduci l'elenco" : "Espandi l'elenco") + "</button></div>" +
    '<p class="hint" style="margin-top:8px">' + Q.i(Q.T("Tocca una lettera o trascina la ruota.")) + "</p></div></div>" +
    '<div id="wheel-liste"' + (st.offen ? "" : ' style="display:none"') + ">";
  Object.keys(gruppi).sort().forEach(function (L) {
    html += '<div class="note-gruppo lessico-gruppo"><h4 class="lessico-lettera">' + L + '</h4><div class="lessico-parole">' +
      gruppi[L].map(function (e) {
        return '<span class="lessico note-item" data-significato="' + Q.significatoDi(e.parola) +
          '" data-q="' + Q.esc((e.parola + " " + e.significato).toLowerCase()) +
          '" onclick="Q.toccaLessico(this)">' + Q.esc(e.parola) + "</span>";
      }).join("") + "</div></div>";
  });
  return html + "</div></div>";
};

Q.filtraCard = function (id, q) {
  var qFold = Q._piegaCerca(String(q || ""));
  var cerca = !!String(q || "").trim();
  var card = document.getElementById(id);
  if (!card) return;
  card.querySelectorAll(".note-item").forEach(function (el) {
    var hay = Q._piegaCerca(el.getAttribute("data-q") || "");
    el.style.display = (!cerca || hay.indexOf(qFold) !== -1) ? "" : "none";
  });
  /* Mentre si cerca, un contenitore si apre se contiene un
     risultato: niente risultati invisibili dentro un blocco
     richiuso. Svuotando la casella tornano gli stati di prima. */
  card.querySelectorAll(".note-gruppo, .nota-blocco").forEach(function (gr) {
    var visibili = 0;
    gr.querySelectorAll(".note-item").forEach(function (el) { if (el.style.display !== "none") visibili++; });
    gr.style.display = (!cerca || visibili) ? "" : "none";
  });
  card.querySelectorAll(".nota-items").forEach(function (box) {
    if (!cerca) { box.style.display = ""; return; }
    var visibili = 0;
    box.querySelectorAll(".note-item").forEach(function (el) { if (el.style.display !== "none") visibili++; });
    box.style.display = visibili ? "" : "none";
  });
};

/* ---------- livello minimo di un argomento ----------
   Ogni argomento ha un livello minimo indicativo (CEFR è una
   palla): un campo esplicito nel pacchetto (livelli/stufen per
   chiave) vince, poi i valori per gruppo, poi per categoria. */
Q._stufeIdx = function (s) {
  var i = Q.NIVEAUS.indexOf(s);
  return i >= 0 ? i : 3;
};
Q.livelloMinimo = function (r) {
  if (!r) return "A1";
  var extra = (Q.LINGUA && (Q.LINGUA.livelli || Q.LINGUA.stufen)) || {};
  if (extra[r.chiave] && Q.NIVEAUS.indexOf(extra[r.chiave]) >= 0) return extra[r.chiave];
  if (r.ab && Q.NIVEAUS.indexOf(r.ab) >= 0) return r.ab;
  var perGruppo = {
    "grammatica/verbi": "B1", "grammatica/costruzioni": "B1", "grammatica/nome": "A2", "grammatica/pronomi": "B1", "grammatica/frase": "B2", "grammatica/discorso": "A2",
    "cultura/storia": "B2", "cultura/arte": "B1", "cultura/letteratura": "B2", "cultura/musica": "B1", "cultura/pensiero": "C1",
    "scienza/terra": "B1", "scienza/acqua": "B1", "scienza/vita": "A2",
    "vivo/parlato": "A2", "vivo/scritto": "B1", "vivo/modi": "B1", "vivo/paese": "A2",
    "grammatik/grundlagen": "A2", "grammatik/verben": "A2", "grammatik/modus": "B1",
    "grammatik/begleiter": "A2", "grammatik/satz": "B1", "grammatik/text": "B1",
    "kultur/geschichte": "B2", "kultur/literatur": "B2", "kultur/kunst": "B1",
    "kultur/musik": "B2", "kultur/denken": "C1",
    "wissenschaft/erde": "B1", "wissenschaft/gewaesser": "B1", "wissenschaft/natur": "A2", "wissenschaft/mensch": "B1",
    "lebendig/alltag": "A2", "lebendig/reden": "A2", "lebendig/medien": "B1"
  };
  var pg = perGruppo[r.cat + "/" + r.gruppo];
  if (pg) return pg;
  var perKat = { grammatica: "B1", grammatik: "A2", cultura: "B2", kultur: "B2", scienza: "B1", wissenschaft: "B1", vivo: "A2", lebendig: "A2" };
  return perKat[r.cat] || "A2";
};

/* ---------- ordine del percorso: data o difficoltà ----------
   Sul libro si sceglie con due leve (ui.sortierung, difetto
   "datum"): per data i gruppi e gli argomenti con `jahr` vanno
   in cronologia — sotto Kultur la storia prima di tutto — e il
   resto resta nell'ordine del file; per difficoltà la vecchia
   progressione CEFR (gruppo col minimo più basso, argomenti
   dal minimo crescente, cronologia a parità storica). */
Q._sortModus = function () { return Q.ui().sortierung === "stufe" ? "stufe" : "datum"; };
Q.setzeSortierung = function (modus) {
  Q.ui().sortierung = (modus === "stufe") ? "stufe" : "datum";
  Q.ui().sortOffen = false;
  Q.uiSalva();
  Q.sortiereNach(Q.ui().sortierung);
  Q.render();
};
/* La ruota della Sortierung, sulla pagina destra del libro:
   un disco chiuso che, aperto, mostra le due opzioni. */
Q.sortRadToggle = function () {
  Q.ui().sortOffen = !Q.ui().sortOffen;
  Q.uiSalva(); Q.render();
};
Q.sortRadHtml = function () {
  var offen = !!Q.ui().sortOffen;
  var modus = Q._sortModus();
  var opt = function (id, label) {
    return '<button type="button" class="fan-scope' + (modus === id ? " attivo" : "") + '" aria-pressed="' + (modus === id ? "true" : "false") + '" onclick="Q.setzeSortierung(\'' + id + '\')">' + Q.T(label) + "</button>";
  };
  return '<div class="sort-rad">' +
    '<button type="button" class="sort-rad-knopf" aria-expanded="' + offen + '" title="' + Q.esc(Q.T("Ordine")) + '" aria-label="' + Q.esc(Q.T("Ordine")) + '" onclick="Q.sortRadToggle()">↕</button>' +
    (offen ? '<div class="sort-rad-optionen">' + opt("datum", "Per data") + opt("stufe", "Per difficoltà") + "</div>" : "") +
    "</div>";
};
Q.sortiereNach = function (modus) {
  modus = (modus === "stufe") ? "stufe" : "datum";
  Object.keys(Q.GRUPPI || {}).forEach(function (cat) {
    var dec = (Q.GRUPPI[cat] || []).map(function (g) {
      var ts = Q.PERCORSO.filter(function (r) { return r.cat === cat && r.gruppo === g.id; });
      var m = ts.length ? Math.min.apply(null, ts.map(function (r) { return Q._stufeIdx(Q.livelloMinimo(r)); })) : 99;
      var ys = ts.filter(function (r) { return typeof r.jahr === "number"; }).map(function (r) { return r.jahr; });
      return { g: g, m: m, y: ys.length ? Math.min.apply(null, ys) : null,
        o: (Q._gruppenOrd && Q._gruppenOrd[cat + "/" + g.id] != null) ? Q._gruppenOrd[cat + "/" + g.id] : 0 };
    });
    if (modus === "stufe") {
      dec.sort(function (a, b) { return (a.m - b.m) || (a.o - b.o); });
    } else {
      dec.sort(function (a, b) {
        if (a.y !== null && b.y !== null && a.y !== b.y) return a.y - b.y;
        if (a.y !== null && b.y === null) return -1;
        if (a.y === null && b.y !== null) return 1;
        return a.o - b.o;
      });
    }
    Q.GRUPPI[cat] = dec.map(function (d) { return d.g; });
  });
  var catIdx = {}, grpIdx = {};
  Q.CATEGORIE.forEach(function (c, i) { catIdx[c.id] = i; });
  Object.keys(Q.GRUPPI || {}).forEach(function (cat) {
    (Q.GRUPPI[cat] || []).forEach(function (g, i) { grpIdx[cat + "/" + g.id] = i; });
  });
  Q.PERCORSO = Q.PERCORSO.slice().sort(function (a, b) {
    var ca = catIdx[a.cat] != null ? catIdx[a.cat] : 99, cb = catIdx[b.cat] != null ? catIdx[b.cat] : 99;
    if (ca !== cb) return ca - cb;
    var ga = grpIdx[a.cat + "/" + a.gruppo] != null ? grpIdx[a.cat + "/" + a.gruppo] : 99;
    var gb = grpIdx[b.cat + "/" + b.gruppo] != null ? grpIdx[b.cat + "/" + b.gruppo] : 99;
    if (ga !== gb) return ga - gb;
    var ha = typeof a.jahr === "number", hb = typeof b.jahr === "number";
    if (modus === "datum") {
      if (ha && hb && a.jahr !== b.jahr) return a.jahr - b.jahr;
      if (ha && !hb) return -1;
      if (!ha && hb) return 1;
      return a._ord - b._ord;
    }
    /* Temi storici (con `jahr`): la cronologia vince sul livello. */
    if (ha && hb && a.jahr !== b.jahr) return a.jahr - b.jahr;
    var la = Q._stufeIdx(Q.livelloMinimo(a)), lb = Q._stufeIdx(Q.livelloMinimo(b));
    return la !== lb ? la - lb : a._ord - b._ord;
  });
};
Q.ordinaPercorso = function () {
  if (Q._percorsiOrdinati) return;
  Q._percorsiOrdinati = true;
  Q.PERCORSO.forEach(function (r, i) { r._ord = i; });
  Q._gruppenOrd = {};
  Object.keys(Q.GRUPPI || {}).forEach(function (cat) {
    (Q.GRUPPI[cat] || []).forEach(function (g, i) { Q._gruppenOrd[cat + "/" + g.id] = i; });
  });
  Q.sortiereNach(Q._sortModus());
};

/* ---------- argomento del giorno ----------
   Casuale ma stabile per tutta la giornata: grammatica al 10%,
   cultura, scienza e italiano vivo al 30%. Solo argomenti non ancora fatti. */
Q.argomentoDelGiorno = function () {
  var tuttiRimasti = Q.PERCORSO.filter(function (r) { return !Q.isFatto(r.chiave); });
  if (!tuttiRimasti.length) return null;
  /* Solo argomenti al livello scelto, più uno di slancio; se non
     ne resta nessuno, si torna a tutti quelli non fatti. */
  var stufe = Q._stufeIdx(Q.niveau());
  var rimasti = tuttiRimasti.filter(function (r) { return Q._stufeIdx(Q.livelloMinimo(r)) <= stufe + 1; });
  if (!rimasti.length) rimasti = tuttiRimasti;
  /* Il peso sta nella categoria (peso: 1 per la grammatica, 3 per
     le altre): niente nomi di categoria scritti nel motore, che in
     un altro quaderno si chiamano diversamente. */
  var pesoDi = function (c) { var p = Number(c.peso); return p > 0 ? p : 3; };
  var g = Q.oggi(), h = 0;
  for (var i = 0; i < g.length; i++) h = (h * 31 + g.charCodeAt(i)) % 99991;
  var cats = Q.CATEGORIE.filter(function (c) {
    return rimasti.some(function (r) { return r.cat === c.id; });
  });
  if (!cats.length) return null;
  var totW = cats.reduce(function (s, c) { return s + pesoDi(c); }, 0) || 1;
  var pick = ((h % totW) + totW) % totW, scelta = cats[cats.length - 1];
  for (var j = 0; j < cats.length; j++) {
    pick -= pesoDi(cats[j]);
    if (pick < 0) { scelta = cats[j]; break; }
  }
  var dentro = rimasti.filter(function (r) { return r.cat === scelta.id; });
  var chiave = dentro[h % dentro.length].chiave;
  /* Il dado del giorno: se oggi si è rigirato, vale la scelta
     nuova finché resta valida (giorno stesso, argomento non fatto). */
  var ov = Q.ui().tagThema;
  if (ov && ov.giorno === Q.oggi() && ov.chiave && ov.chiave !== chiave &&
      Q.PERCORSO.some(function (r) { return r.chiave === ov.chiave && !Q.isFatto(r.chiave); })) {
    return ov.chiave;
  }
  return chiave;
};
Q.rerollTagThema = function () {
  /* Gerollt wird nur aus der gewählten Stufe: erst alle
     unerledigten Themen genau dieser Stufe, dann die nächste
     Stufe nach oben, bis eine Stufe übrig ist. */
  var stufen = Q.NIVEAUS || ["A1", "A2", "B1", "B2", "C1", "C2"];
  var start = Math.max(0, stufen.indexOf(Q.niveau()));
  var offen = function (stufe) {
    return Q.PERCORSO.filter(function (r) {
      return !Q.isFatto(r.chiave) && Q.livelloMinimo(r) === stufe;
    });
  };
  var pool = [];
  for (var s = start; s < stufen.length && !pool.length; s++) pool = offen(stufen[s]);
  for (var t = start - 1; t >= 0 && !pool.length; t--) pool = offen(stufen[t]);
  var aktuell = Q.argomentoDelGiorno();
  var ohneAktuell = pool.filter(function (r) { return r.chiave !== aktuell; });
  if (ohneAktuell.length) pool = ohneAktuell;
  if (!pool.length) return;
  var pick = pool[Math.floor(Math.random() * pool.length)];
  Q.ui().tagThema = { giorno: Q.oggi(), chiave: pick.chiave };
  Q.uiSalva(); Q.render();
};

/* Il Thema des Tages am Fuss der rechten Seite: Trennlinie,
   Etikett mit Erfrisch-Knopf, und der volle Titel darunter —
   er darf umbrechen, nichts wird abgeschnitten. */
Q._tagBlockHtml = function () {
  var giorno = Q.argomentoDelGiorno();
  if (!giorno) return "";
  return '<div class="tag-block">' +
    '<div class="tag-kopf"><span class="giorno-etichetta">' + Q.T("Argomento del giorno") + "</span>" +
    '<button type="button" class="btn ghost giorno-reroll" onclick="event.stopPropagation();Q.rerollTagThema()" title="' + Q.esc(Q.T("Nuovo suggerimento")) + '" aria-label="' + Q.esc(Q.T("Nuovo suggerimento")) + '">⟳</button></div>' +
    '<div class="tag-titel" role="button" tabindex="0" onclick="Q.apriArgomentoDelGiorno()" onkeydown="if(event.key===\'Enter\')Q.apriArgomentoDelGiorno()">' +
    Q.esc(Q.titoloArgomento(giorno)) + "</div></div>";
};

/* Il collegamento dal libro all'argomento del giorno: la stessa
   chiave che il blocco per il tutore suggerisce, aperta nella
   sua categoria e nel suo gruppo, invece di cercarla a mano. */
Q.apriArgomentoDelGiorno = function () {
  var chiave = Q.argomentoDelGiorno();
  if (!chiave) return;
  var r = null;
  Q.PERCORSO.forEach(function (x) { if (x.chiave === chiave) r = x; });
  if (!r) return;
  Q.giraPagina(function () {
    var u = Q.ui();
    u.pfadTab = r.cat; u.gruppo = r.gruppo; u.aperta = r.chiave;
    Q.uiSalva(); Q.render();
  });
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

Q.bloccoTutor = function (perChiave) {
  var fatte = Q.PERCORSO.filter(function (r) { return Q.isFatto(r.chiave); }).map(function (r) { return r.chiave; });
  /* Il numero di esercizi parte dal profilo del livello (base e
     tetto per CEFR) e cresce di 1 per argomento completato. */
  var prof = Q.profiloLivello ? Q.profiloLivello(Q.niveau(), Q.LINGUA && Q.LINGUA.nome)
    : { vocab: 8, grammatica: 2, exBase: 6, exMax: 18, mix: "mostly fill-blank" };
  var nEx = Math.min(prof.exMax, prof.exBase + fatte.length);
  var recenti = Q.LEZIONI.filter(function (l) { return !Q.lezioneEsempio(l); }).slice(-3).map(function (l) { return l.titolo; });
  var righe = Q.tutorHeader().split("\n");
  if (perChiave) {
    righe.push("- Suggested topic for today: " + (Q.titoloChiave(perChiave) || perChiave) + " (key: " + perChiave + ")");
    var acc = Q.accumulo(perChiave), man = Q.mancaAllaQuota(perChiave), mancano = [];
    if (man.parole) mancano.push(man.parole + " more vocabulary words");
    if (man.regole) mancano.push(man.regole + Q.T(" more grammar points"));
    if (man.esercizi) mancano.push(man.esercizi + Q.T(" more pooled exercises"));
    righe.push(Q.T("- Progress on this topic so far: ") + acc.lezioni + " lesson(s), " + acc.parole + "/" + Q.QUOTA.parole +
      " words, " + acc.regole + "/" + Q.QUOTA.regole + Q.T(" grammar points, ") + acc.esercizi + "/" + Q.QUOTA.esercizi +
      Q.T(" pooled exercises."));
    righe.push(Q.T("- Still needed: ") + (mancano.length ?
      mancano.join(", ") + Q.T(". Fill the block toward what is missing: more GRAMMAR if grammar points are short, more EXERCISES if exercises are short. Do not pad.") :
      Q.T("nothing — quota full; go deeper.")));
  } else {
    var chi = Q.argomentoDelGiorno();
    righe.push("- Suggested topic for today: " + (chi ? (Q.titoloChiave(chi) || chi) + " (key: " + chi + ")" : Q.T("free choice — roadmap complete, review and extend")));
  }
  /* Grammatik ist nur in Grammatikthemen das Thema: sonst geht
     es um Inhalt und Verstehen, Grammatik kommt nur bei einem
     offensichtlichen Fehler dazu (tiefe Stufen ausgenommen). */
  var themaKey = perChiave || Q.argomentoDelGiorno();
  var istGrammatik = false;
  if (themaKey) {
    Q.PERCORSO.forEach(function (r) {
      if (r.chiave === themaKey && (r.cat === "grammatik" || r.cat === "grammatica")) istGrammatik = true;
    });
    righe.push(istGrammatik
      ? "- This is a grammar topic: the grammar point leads this lesson; content and examples carry it."
      : "- Content topic: this lesson is about the content and testing understanding of it (questions, retelling, discussion from the opened source). Grammar is not the topic: add a [GRAMMAR] point only if your student made an obvious grammar mistake in chat — otherwise none; grammar exercises only where they serve the content. At A1-B1 a needed pattern may still lead; from C1 up, assume the grammar is already granted.");
  }
  /* il canone dell'argomento, non della sezione */
  var consigliato = perChiave || Q.argomentoDelGiorno();
  var fonti = Q.fontiDi(consigliato);
  if (fonti) {
    /* Le fonti stanno con la regola dei nomi, in cima al blocco:
       aprirle, usarle, nominarle solo se aperte davvero. */
    var refZeile = "- References for this topic — open the one you use and teach from it; name a source only if you actually opened it: " + fonti;
    var pIdx = righe.indexOf("Your student's progress:");
    if (pIdx >= 0) {
      var at = (pIdx > 0 && righe[pIdx - 1] === "") ? pIdx - 1 : pIdx;
      righe.splice(at, 0, refZeile);
    } else righe.push(refZeile);
  }
  /* Già fatto su questo argomento: parole, regole e domande recenti
     delle sue lezioni, così il tutore non ripete ciò che c'è già. */
  var temaLess = Q.lezioniDiArgomento(consigliato).filter(function (l) { return !Q.lezioneEsempio(l); });
  if (temaLess.length) {
    var wT = [], fT = [], dT = [], vistiW = {}, vistiF = {}, vistiD = {};
    temaLess.forEach(function (l) {
      (l.vocabolario || []).forEach(function (v) {
        if (v.it && !vistiW[v.it.toLowerCase()]) { vistiW[v.it.toLowerCase()] = true; wT.push(v.it); }
      });
      (l.grammatica || []).forEach(function (g) {
        if (g.titolo && !vistiF[g.titolo.toLowerCase()]) { vistiF[g.titolo.toLowerCase()] = true; fT.push(g.titolo); }
      });
      (l.esercizi || []).forEach(function (e) {
        if (e && e.domanda && !vistiD[e.domanda.toLowerCase()]) { vistiD[e.domanda.toLowerCase()] = true; dT.push(e.domanda); }
      });
    });
    if (wT.length) righe.push("- Topic vocab already listed: " + wT.slice(-40).join(", "));
    if (fT.length) righe.push("- Topic grammar already listed: " + fT.join("; "));
    if (dT.length) righe.push("- Topic questions already set: " + dT.slice(-5).map(function (q) { return String(q).slice(0, 80); }).join(" | "));
  }
  righe.push(istGrammatik
    ? "- Block targets: " + prof.vocab + " vocab · " + prof.grammatica + " grammar · " + nEx + " exercises."
    : "- Block targets: " + prof.vocab + " vocab · content and understanding · " + nEx + " exercises.");
  if (recenti.length) righe.push(Q.T("- Recent lessons: ") + recenti.join(" | "));

  /* Il profilo del discente: quel che è stato sbagliato torna nella
     lezione, non resta nel quaderno. */
  /* Un mucchio, non sempre gli stessi: cinque pescati a caso fra i
     deboli, così il tutore non ricicla in eterno le stesse parole. */
  var deboli = Q.mescola(Q.carteDeboli().filter(function (c) { return !Q.cartaNascosta(c); })).slice(0, 5);
  var sbagliati = Q.mescola(Object.keys(Q.stato.esercizi).filter(function (d) {
    var e = Q.stato.esercizi[d];
    return e && !e.giuste && !Q.esercizioNascosto(d);
  })).slice(0, 5);
  if (deboli.length || sbagliati.length) righe.push("");
  if (deboli.length || sbagliati.length) righe.push("ADAPTIVE PROFILE:");
  if (deboli.length) righe.push("- Weak words: " + deboli.map(function (c) {
    return c.it + " (" + (c.def || c.en) + ")" + (c.errori ? " x" + c.errori : "");
  }).join("; "));
  if (sbagliati.length) righe.push("- Missed exercises: " + sbagliati.map(function (d) { return JSON.stringify(d); }).join("; "));
  if (deboli.length) righe.push("- Recycle the weak words above in new sentences; do not re-list them. Most of the lesson is new.");
  righe.push(Q.T("Start now. After your student's message ") + Q.tempo() + Q.T(" your next reply is final: block, then end."));
  if (Q.tutorChiusura()) righe.push(Q.tutorChiusura());
  righe.push("");
  righe.push(Q.T("--- END OF BLOCK ---"));
  return righe.join("\n");
};

Q.copiaLezione = function (chiave, el) {
  /* Argomento più difficile del livello scelto: il primo clic
     avvisa sul bottone stesso, il secondo copia. */
  var r = null;
  Q.PERCORSO.forEach(function (x) { if (x.chiave === chiave) r = x; });
  var minStufe = r ? Q.livelloMinimo(r) : null;
  if (r && el && minStufe && Q._stufeIdx(minStufe) > Q._stufeIdx(Q.niveau())) {
    if (!el._copiaGewarnt) {
      el._copiaGewarnt = true;
      el._copiaOrig = el.innerHTML;
      el._copiaTitelOrig = el.getAttribute("title");
      el.classList.add("copia-warn");
      el.setAttribute("title", Q.T("Topic above your level — click again to copy"));
      el.innerHTML = Q.esc(el.classList.contains("voce-copia")
        ? minStufe + "+"
        : Q.T("Harder topic (") + minStufe + Q.T("+) — click again to copy"));
      el._copiaTimer = setTimeout(function () {
        if (!el._copiaGewarnt) return;
        el._copiaGewarnt = false;
        if (el._copiaOrig != null) el.innerHTML = el._copiaOrig;
        el._copiaOrig = null;
        if (el._copiaTitelOrig != null) el.setAttribute("title", el._copiaTitelOrig); else el.removeAttribute("title");
        el._copiaTitelOrig = null;
        el.classList.remove("copia-warn");
      }, 4500);
      return;
    }
    clearTimeout(el._copiaTimer);
    el._copiaGewarnt = false;
    if (el._copiaOrig != null) el.innerHTML = el._copiaOrig;
    el._copiaOrig = null;
    if (el._copiaTitelOrig != null) el.setAttribute("title", el._copiaTitelOrig); else el.removeAttribute("title");
    el._copiaTitelOrig = null;
    el.classList.remove("copia-warn");
  }
  Q.copia(Q.bloccoTutor(chiave), null, function (ok) {
    if (!el) return;
    var vecchio = el.getAttribute("data-originale") || el.innerHTML;
    el.setAttribute("data-originale", vecchio);
    el.innerHTML = ok ? Q.T("blocco copiato ✓") : Q.T("copia non riuscita");
    if (el.classList) el.classList.add("copiato");
    setTimeout(function () {
      el.innerHTML = el.getAttribute("data-originale");
      if (el.classList) el.classList.remove("copiato");
    }, 2000);
  });
};

Q.viewStrumenti = function () {
  var blocco = Q.bloccoTutor();
  /* Le schede si affiancano: su uno schermo largo bastano due
     colonne e Strumenti si legge tutto senza scorrere. */
  return '<div class="strumenti-grid">' +
    Q.T('<div class="card"><h3>Importa la lezione</h3>') +
    '<div class="session-lesson"><b>1.</b> ' + Q.i(Q.T("Incolla qui sotto il blocco della lezione.")) + "</div>" +
    '<div class="session-lesson"><b>2.</b> ' + Q.i(Q.T("Premi <b>Importa</b>: la lezione entra subito nei tuoi progressi.")) + "</div>" +
    '<textarea id="paste-area" placeholder="[LESSON]&#10;title: …&#10;…&#10;[/EXERCISE]"></textarea>' +
    '<div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap">' +
    Q.T('<button class="btn" onclick="Q.importaBlocco()">⤓ Importa</button>') +
    Q.T('<button class="btn ghost" onclick="Q.scaricaLezione()">⬇ Capsula</button></div>') +
    '<div id="parse-result"></div></div>' +
    Q.T('<div class="card"><h3>Il blocco per il tutore</h3>') +
    '<p class="sub">' + Q.i(Q.T("L'argomento si cambia nel Percorso. Qui trovi il blocco da incollare nel tutore.")) + "</p>" +
    Q.T('<div style="margin:0 0 12px"><b>Difficoltà:</b><div style="margin-top:8px">') + Q.sceltaDifficolta() + "</div></div>" +
    '<pre class="block" id="tutor-block">' + Q.esc(blocco) + "</pre>" +
    Q.T('<div style="margin-top:12px"><button class="btn" onclick="Q.copia(document.getElementById(\'tutor-block\').textContent, this)">⧉ Copia</button>') +
    Q.T('<button class="btn ghost" onclick="Q.scaricaTesto(\'blocco-tutore.txt\', document.getElementById(\'tutor-block\').textContent)">⬇ Scarica</button></div>') +
    "</div>" +
    Q.cardBackup() +
    Q.cardAdottate() +
    Q.cardCaratteri() +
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

/* La voce è una sezione della scheda dei caratteri: Schriften
   und Stimme, una scheda sola in fondo a Strumenti. */
Q.cardVoce = function () {
  return Q.T('<h3 style="margin-top:22px">La voce</h3>') +
    '<p class="sub">' + Q.i(Q.T("La voce che legge le parole. «Automatica» è la migliore del computer.")) + "</p>" +
    '<select class="voce-scelta" onchange="Q.scegliVoceN(parseInt(this.value, 10))">' +
    '<option value="-1"' + (Q.voce() ? "" : " selected") + Q.T('>Automatica (la migliore installata)</option>') +
    Q.vociItaliane().map(function (v, i) {
      return '<option value="' + i + '"' + ((v.voiceURI || v.name) === Q.voce() ? " selected" : "") + ">" + Q.esc(v.name) + "</option>";
    }).join("") +
    "</select>" +
    (Q.vociItaliane().length ? "" : Q.T('<p class="hint">Nessuna voce trovata: ricarica la pagina.</p>'));
};

/* La scheda dei caratteri: un rigo di chip per slot, ognuno scritto
   col suo font. "Tema" restituisce la scelta al tema. */
Q.cardCaratteri = function () {
  var h = Q.T('<div class="card"><h3>Caratteri e voce</h3>') +
    '<p class="sub">' + Q.i(Q.T("Il carattere di titolo, intestazioni e testo — sopra a tutti i temi. «Tema» lascia decidere al tema.")) + "</p>";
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
  return h + Q.cardVoce() + "</div>";
};

/* Le lezioni adottate col trascinamento vivono nei progressi:
   qui si elencano e si possono togliere. */
Q.cardAdottate = function () {  var adottate = Q.stato.lezioniAdottate || {};
  var chiavi = Object.keys(adottate);
  if (!chiavi.length) return "";
  var html = Q.T('<div class="card"><h3>Lezioni adottate</h3>') +
    '<p class="sub">' + Q.i(Q.T("Lezioni entrate trascinando: vivono qui, dentro i progressi.")) + "</p>";
  chiavi.forEach(function (id) {
    var l = adottate[id];
    html += '<div class="roadmap-item"><div class="t"><b>' + Q.esc(l.titolo) + "</b>" +
      (l.argomento ? '<br><span style="color:var(--muted);font-size:12.5px">' + Q.esc(Q.titoloArgomento(l.argomento)) + "</span>" : "") + "</div>" +
      '<button class="btn ghost" onclick="Q.chiediRimuoviAdottata(\'' + Q.esc(id) + Q.T('\')">✕ Rimuovi</button></div>');
  });
  return html + "</div>";
};

Q.chiediRimuoviAdottata = function (id) {
  if (!confirm(Q.T("Togliere questa lezione con le sue carte e i suoi esercizi? Per sempre."))) return;
  Q.rimuoviAdottata(id);
  Q.render();
};

Q.cardBackup = function () {
  return Q.T('<div class="card"><h3>Copie di sicurezza</h3>') +
    '<p class="sub">' + (Q.storageOK
      ? Q.i(Q.T("Tutto si salva da solo. Scarica una copia ogni tanto: dentro c'è tutto."))
      : Q.i(Q.T("Questo browser non ricorda: salva una copia a ogni sessione."))) + "</p>" +
    Q.T('<div style="margin:14px 0;display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn" style="font-size:15px;padding:10px 18px" onclick="Q.esportaBackup()">⬇ Esporta come download</button>') +
    Q.T('<button class="btn ghost" onclick="Q.copia(JSON.stringify(Q.stato), this, function (ok) { if (ok) { Q.stato.lezioniDaBackup = 0; Q.salvaStato(); } })">⧉ Esporta come testo</button></div>') +
    Q.T('<h3 style="margin-top:22px">Rimetti tutto a posto</h3>') +
    '<p class="sub">' + Q.i(Q.T("Importa la tua copia per ripristinare lo stato dell'applicazione.")) + "</p>" +
    '<input type="file" id="import-file" accept=".json,application/json" style="font-size:13px;margin-bottom:10px" onchange="Q.importa()">' +
    Q.T('<textarea id="import-area" style="min-height:110px" placeholder="…o incolla qui il testo della copia"></textarea>') +
    Q.T('<div style="margin-top:10px"><button class="btn" onclick="Q.importa()">⬆ Ripristina</button></div>') +
    Q.T('<h3 style="margin-top:22px">Azioni irreversibili</h3>') +
    '<p class="sub">' + Q.i(Q.T("Cancella tutto, per sempre. Prima l'app scarica una copia.")) + "</p>" +
    Q.T('<button class="btn danger" onclick="Q.azzeraTutto()">⚠ Azzera tutto</button></div>');
};

/* I problemi dell'importo in breve: i primi tre, poi il conto. */
Q.testoProblemi = function (problemi) {
  if (!problemi || !problemi.length) return "";
  var s = Q.T("Saltati: ") + problemi.slice(0, 3).join("; ");
  if (problemi.length > 3) s += " (+" + (problemi.length - 3) + ")";
  return s + ".";
};
Q.formatoProblemi = function (problemi) {
  var t = Q.testoProblemi(problemi);
  return t ? "<br>" + Q.esc(t) : "";
};

Q.importaBlocco = function () {
  var box = document.getElementById("parse-result");
  var t = document.getElementById("paste-area").value;
  if (!t.trim()) {
    box.innerHTML = Q.T('<div class="notice">Il blocco non c’è ancora: incollalo qui sopra, poi importa.</div>');
    return;
  }
  var esito = Q.adottaTesto(t);
  if (esito.ripristinata) {
    box.innerHTML = Q.T('<div class="notice"><b>Copia ripristinata:</b> tutto torna com\'era.</div>');
    document.getElementById("paste-area").value = "";
    Q.render();
    return;
  }
  if (esito.errore || (!esito.aggiunte && !esito.aggiornate)) {
    box.innerHTML = '<div class="notice">' + Q.esc(esito.errore || Q.T("Nessuna lezione riconosciuta nel blocco.")) + Q.formatoProblemi(esito.problemi) +
      '<p class="hint">' + Q.i(Q.T("È il testo che il tutore scrive alla fine. Copialo tutto.")) + "</p></div>";
    return;
  }
  var l = Q.parseBlocco(t);
  /* I conteggi sono quelli salvati: i duplicati filtrati non contano. */
  var salvata = null;
  Object.keys(Q.stato.lezioniAdottate || {}).forEach(function (k) {
    if (Q.stato.lezioniAdottate[k].titolo === l.titolo) salvata = Q.stato.lezioniAdottate[k];
  });
  if (salvata) l = salvata;
  var parti = [];
  if (l.vocabolario.length) parti.push(l.vocabolario.length + (l.vocabolario.length === 1 ? Q.T(" parola") : Q.T(" parole")));
  if (l.grammatica.length) parti.push(l.grammatica.length + (l.grammatica.length === 1 ? " nota" : " note"));
  if (l.esercizi.length) parti.push(l.esercizi.length + (l.esercizi.length === 1 ? Q.T(" esercizio") : Q.T(" esercizi")));
  box.innerHTML = Q.T('<div class="notice"><b>Lezione ') + (esito.aggiornate ? "aggiornata" : "adottata") + ":</b> " + Q.esc(l.titolo) +
    (parti.length ? " · " + Q.esc(parti.join(" · ")) : "") + Q.formatoProblemi(esito.problemi) + "</div>";
  document.getElementById("paste-area").value = "";
  Q.render();
};

Q.scaricaLezione = function () {
  var box = document.getElementById("parse-result");
  var l = Q.parseBlocco(document.getElementById("paste-area").value);
  if (!l.vocabolario.length && !l.grammatica.length && !l.esercizi.length) {
    box.innerHTML = Q.T('<div class="notice">Nulla di riconosciuto: la capsula non è scaricata. Un blocco lezione deve contenere almeno una sezione [VOCAB], [GRAMMAR] o [EXERCISE].</div>');
    return;
  }
  var num = Math.min(99, Q.maxLezioneNum + 1);
  var pad = num < 10 ? "0" : "";
  var nome = ((Q.LINGUA && Q.LINGUA.nomeLezione) || "lezione") + "-" + pad + num + ".js";
  Q.scaricaTesto(nome, Q.lezioneToJS(l));
  box.innerHTML = Q.T('<div class="notice"><b>Capsula scaricata:</b> ') + Q.esc(nome) + " — " + Q.esc(l.titolo) + " · " + l.vocabolario.length +
    Q.T(" parole · ") + l.grammatica.length + Q.T(" note di grammatica · ") + l.esercizi.length + Q.T(" esercizi") +
    (l.problemi.length ? "<br>" + Q.esc(l.problemi.join(" ")) : "") +
    '<p class="hint">' + Q.i(Q.T("La lezione intera in un file: tenilo da parte, o trascinalo qui per importarlo.")) + "</p></div>";
};

Q.copia = function (testo, btn, callback) {
  function fatto(ok) {
    if (btn) {
      btn.textContent = ok ? Q.T("Copiato ✓") : Q.T("Copia non riuscita: seleziona il testo e copia a mano");
      setTimeout(function () { btn.textContent = Q.T("⧉ Copia"); }, 2500);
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
/* Una riserva ripristinata si ricarica subito e per intero:
   lezioni assorbite, sessioni azzerate — niente attesa che
   l'utente ricarichi la pagina a mano. */
Q.dopoRiserva = function () {
  Q.assorbiLezioni();
  Q._sess = null; Q._rivelo = false; Q._lezEx = null; Q._wheelRoh = null;
  if (typeof location !== "undefined" && location && typeof location.reload === "function") {
    location.reload();
    return;
  }
  Q.vai("percorso");
};

Q.importa = function () {
  var file = document.getElementById("import-file");
  var testo = document.getElementById("import-area").value;
  var fallito = function (problemi) {
    alert(problemi && problemi.length
      ? Q.T("Riserva rifiutata:\n- ") + problemi.slice(0, 8).join("\n- ") + (problemi.length > 8 ? Q.T("\n- … e altri ") + (problemi.length - 8) : "")
      : Q.T("Non sembra una copia di riserva valida."));
  };
  if (file && file.files && file.files[0]) {
    var r = new FileReader();
    r.onload = function () { if (Q.importaBackup(r.result, fallito)) { Q.dopoRiserva(); } };
    r.readAsText(file.files[0]);
  } else if (testo.trim()) {
    if (Q.importaBackup(testo, fallito)) { Q.dopoRiserva(); }
  } else {
    alert(Q.T("Scegli un file, o incolla prima il testo della riserva."));
  }
};

Q.azzeraTutto = function () {
  var a = Q.stato.lezioniAdottate || {};
  var vuoto = !Object.keys(Q.stato.carte).length && !Object.keys(Q.stato.lezioniViste).length &&
    !Q.stato.tentativi.length && !Object.keys(a).length;
  if (vuoto) {
    if (!confirm(Q.T("Cancellare TUTTO? Non si può annullare."))) return;
  } else {
    Q.esportaBackup();
    if (!confirm(Q.T("La copia è scaricata: conservala. Cancellare TUTTO? Non si può annullare."))) return;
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
    var fatte = [], errori = [], problemi = [], daLeggere = files.length, ripristinata = false;
    Array.prototype.forEach.call(files, function (f) {
      Q.leggiFileDrop(f, function (testo) {
        if (testo == null) {
          errori.push(f.name + Q.T(": non leggibile"));
        } else {
          var es = Q.adottaTesto(testo);
          if (es.problemi) problemi = problemi.concat(es.problemi);
          if (es.errore) errori.push(f.name + ": " + es.errore);
          else if (es.ripristinata) { ripristinata = true; fatte.push(f.name); }
          else fatte.push(f.name + (es.aggiunte ? "" : Q.T(" (aggiornata)")));
        }
        if (--daLeggere === 0) {
          var msg = "";
          if (ripristinata) msg = Q.T("Copia di sicurezza ripristinata: tutto torna com'era.");
          else if (fatte.length === 1) msg = Q.T("Lezione adottata: ") + fatte[0] + Q.T(". Ora vive nei tuoi progressi.");
          else if (fatte.length > 1) msg = Q.T("Lezioni adottate: ") + fatte.join(", ") + Q.T(". Ora vivono nei tuoi progressi.");
          if (errori.length) msg += (msg ? " " : "") + Q.T("Non adottate: ") + errori.join("; ") + ".";
          if (problemi.length) msg += (msg ? " " : "") + Q.testoProblemi(problemi);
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
    var scad = setTimeout(function () { if (ctl) ctl.abort(); rej(new Error(Q.T("tempo scaduto"))); }, t.tempo || 8000);
    var chiamata = { headers: t.testa || {} };
    if (ctl) chiamata.signal = ctl.signal;
    fetch(t.url, chiamata)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function (testo) {
        clearTimeout(scad);
        if (t.json) {
          try { testo = JSON.parse(testo).contents || ""; } catch (e) { throw new Error(Q.T("risposta non leggibile")); }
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
    if (typeof console !== "undefined" && console.warn) console.warn(Q.T("Scopri: sezione non presa, si prova la pagina intera:"), e1 && e1.message);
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
      if (!html) throw new Error(Q.T("risposta inattesa"));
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
    if (!html) throw new Error(Q.T("risposta inattesa"));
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
  return { parola: parola, slug: slug, url: "https://" + ((Q.LINGUA && Q.LINGUA.id) || "it") + ".wiktionary.org/wiki/" + slug,
           fonte: "Wikizionario", spiega: Q.scopriSpiega(sezione, parola) };
};

/* La definizione vera, dalla voce della parola: nella sezione
   in italiano, la prima lista ordinata (quella sotto "Nome",
   "Nome proprio", "Verbo"…), e solo il suo primo punto. */
Q.scopriDefinizione = function (slug) {
  if (!slug) return Promise.reject(new Error(Q.T("nessuna parola")));
  var wikiz = "https://" + ((Q.LINGUA && Q.LINGUA.id) || "it") + ".wiktionary.org";
  var url = wikiz + "/w/api.php?action=parse&page=" + encodeURIComponent(slug) +
    "&prop=text&format=json&formatversion=2&origin=*&redirects=1";
  return Q.scopriUnTentativo({ url: url, tempo: 15000 }).then(function (testo) {
    var dati = JSON.parse(testo);
    var html = dati && dati.parse && dati.parse.text;
    if (!html) throw new Error(Q.T("risposta inattesa"));
    var def = Q.scopriPrimaDefinizione(html);
    if (!def) throw new Error(Q.T("nessuna definizione"));
    return def;
  });
};

Q.scopriPrimaDefinizione = function (html) {
  var h = String(html || "");
  /* la sezione in italiano, fino alla lingua dopo */
  var mh = null, m, reH = /<h([234])[^>]*>[\s\S]*?<\/h\1>/g;
  while ((m = reH.exec(h))) {
    var nomeLingua = (Q.LINGUA && Q.LINGUA.id) === "de" ? "deutsch" : "italiano";
    if (new RegExp("^\\s*" + nomeLingua + "\\s*$", "i").test(m[0].replace(/<[^>]*>/g, " "))) { mh = m; break; }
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
    .replace(/&auml;/g, "ä").replace(/&ouml;/g, "ö").replace(/&uuml;/g, "ü").replace(/&szlig;/g, "ß")
    .replace(/&Auml;/g, "Ä").replace(/&Ouml;/g, "Ö").replace(/&Uuml;/g, "Ü")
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

/* La lista del Notizbuch: parole tedesche, ognuna alla sua
   pagina del Wiktionary. */
Q.SCOPRI_FALLBACK_DE = ["Sehnsucht", "Fernweh", "Alltag", "Ehrgeiz", "Gelassenheit", "Torschlusspanik",
  "Zeitgefühl", "Heimweh", "Vorfreude", "Geduld", "Neugier", "Zweifel",
  "Entschlossenheit", "Wanderlust", "Geborgenheit", "Schmetterling", "Blumenkohl", "Kartoffel",
  "Brötchen", "Spaziergang", "Feierabend", "Wochenende", "Handschuh", "Fernseher",
  "Kühlschrank", "Wattwurm", "Leuchtturm", "Herberge", "Mühle", "Zäsur"];

Q.scopriFallback = function (zufall) {
  var tedesco = (Q.LINGUA && Q.LINGUA.id) === "de";
  var lista = tedesco ? Q.SCOPRI_FALLBACK_DE : Q.SCOPRI_FALLBACK;
  var paar;
  if (zufall) {
    /* Beim Neu-Würfeln nicht das Tagespaar wiederholen: zwei
       zufällige, verschiedene Wörter aus der Liste. */
    var i1 = Math.floor(Math.random() * lista.length), i2 = i1;
    while (i2 === i1) i2 = Math.floor(Math.random() * lista.length);
    paar = [lista[i1], lista[i2]];
  } else {
    var g = Q.oggi(), n = 0;
    for (var i = 0; i < g.length; i++) n = (n * 31 + g.charCodeAt(i)) % 100000;
    paar = [lista[n % lista.length], lista[(n + 7) % lista.length]];
  }
  return paar.map(function (p) {
    return { parola: p,
             url: tedesco ? "https://de.wiktionary.org/wiki/" + encodeURIComponent(p)
                          : "https://www.treccani.it/vocabolario/" + p + "/",
             fonte: tedesco ? Q.T(Q.T("Treccani (elenco locale)")) : Q.T("Treccani (elenco locale)") };
  });
};

/* Il DWDS: il miglior vocabolario del tedesco, prima fonte
   della spiegazione. Il varco dello stesso dominio
   (functions/dwds) fa da messaggero, perché il DWDS non manda
   intestazioni CORS. Se il varco sta male o non conosce la
   parola, resta il Wikizionario. */
Q.scopriDwds = function (parola) {
  if (!parola) return Promise.reject(new Error(Q.T("nessuna parola")));
  var url = "/dwds/api/wb/snippet?format=json&q=" + encodeURIComponent(parola);
  return Q.scopriUnTentativo({ url: url, tempo: 12000, testa: { "X-Notizbuch": "1" } }).then(function (testo) {
    var dati = JSON.parse(testo);
    if (!Array.isArray(dati)) throw new Error(Q.T("risposta inattesa"));
    for (var i = 0; i < dati.length; i++) {
      var lista = dati[i] && dati[i].bedeutungen;
      if (lista && lista.length) return lista.slice(0, 2).join(" · ");
    }
    throw new Error(Q.T("nessuna definizione"));
  });
};

/* Il caso del DWDS: otto parole a caso del giorno. Le parole di
   una lettera e le sigle (x, J, WG…) non sono parole di oggi. */
Q.scopriZufall = function (n, zufall) {
  /* Beim Neu-Würfeln bekommt die Anfrage einen eigenen Tag:
     der Vermittler zwischenspeichert nach der vollen Adresse,
     mit dem Tag des Tages käme sonst zehn Minuten lang dieselbe
     Liste zurück — und alle gesehenen Wörter herausgefiltert
     bliebe am Ende nur noch ein einziges übrigen. */
  var tag = zufall ? Q.oggi() + "-" + Math.floor(Math.random() * 1e9) : Q.oggi();
  var url = "/dwds/api/wb/zufall?tag=" + tag + "&n=" + (n || 8);
  return Q.scopriUnTentativo({ url: url, tempo: 15000, testa: { "X-Notizbuch": "1" } }).then(function (testo) {
    var dati = JSON.parse(testo);
    if (!Array.isArray(dati)) throw new Error(Q.T("risposta inattesa"));
    return dati.filter(function (e) {
      return e && e.lemma && String(e.lemma).trim().length >= 3;
    });
  });
};

/* Il percorso delle parole viste: ogni parola col suo giorno,
   un anno in silenzio — poi il caso la può riproporre. Solo il
   caso ubbidisce: la lista locale è piccola, si svuoterebbe. */
Q.scopriVerlauf = function () {
  try {
    var lista = JSON.parse(localStorage.getItem(chiaveImp()+"-scopri-verlauf") || "[]");
    if (!Array.isArray(lista)) return [];
    var confine = new Date(Q.oggi());
    confine.setDate(confine.getDate() - 365);
    return lista.filter(function (e) { return e && e.wort && new Date(e.tag) >= confine; });
  } catch (e) { return []; }
};

Q.scopriVerlaufMerken = function (parole) {
  try {
    var lista = Q.scopriVerlauf();
    parole.forEach(function (p) {
      if (p && p.parola) lista.push({ wort: String(p.parola).toLowerCase(), tag: Q.oggi() });
    });
    localStorage.setItem(chiaveImp()+"-scopri-verlauf", JSON.stringify(lista));
  } catch (e) {}
};
Q.scopriCache = function () {
  try {
    var c = JSON.parse(localStorage.getItem(chiaveImp()+"-scopri") || "null");
    /* v 2: le cache delle versioni vecchie (anche con la data di
       oggi) non valgono piu'. E le cache di riserva (web giu')
       non restano: al via successiva si riprova il web. */
    if (c && c.v === 2 && !c.fallback && c.giorno === Q.oggi() && c.parole && c.parole.length) return c;
  } catch (e) {}
  return null;
};

/* Zufallswörter aus dem Wikizionario-Generator: nur noch der
   Notweg, wenn der DWDS-Zufall (über den Vermittler) ausfällt.
   Wirklich zufällig bei jedem Wurf ist auch er. */
Q.scopriZufallWiki = function () {
  var url = "https://de.wiktionary.org/w/api.php?action=query&generator=random&grnnamespace=0&grnlimit=14&format=json&origin=*";
  return Q.scopriUnTentativo({ url: url, tempo: 15000 }).then(function (testo) {
    var dati = JSON.parse(testo);
    var seiten = dati && dati.query && dati.query.pages;
    if (!seiten) throw new Error(Q.T("risposta inattesa"));
    return Object.keys(seiten).map(function (k) { return seiten[k].title; })
      .filter(function (w) {
        return w && w.length >= 3 && w.indexOf(" ") === -1 && w.indexOf(":") === -1 && w.indexOf("#") === -1;
      })
      .map(function (w) {
        return { lemma: w, url: "https://de.wiktionary.org/wiki/" + encodeURIComponent(w) };
      });
  });
};

Q.scopriCarica = function () {
  var neu = !!Q._scopriReroll;
  Q._scopriReroll = false;
  var tedesco = (Q.LINGUA && Q.LINGUA.id) === "de";
  if (typeof fetch !== "function") {
    /* senza rete niente cache: le parole locali si mostrano e
       al prossimo avvio si riprova il web */
    Q._scopri = "errore";
    if (Q.vista === "lessico") Q.render();
    return;
  }
  if (tedesco) {
    /* Entrambe le parole le sceglie il caso del DWDS — parole
       che da un anno non si vedevano; se non basta, entra la
       lista locale. Le spiegazioni arrivano prima dal DWDS,
       poi dal Wikizionario. */
    var percorsi = Q.scopriVerlauf().map(function (e) { return e.wort; });
    Q.scopriZufall(12, neu).catch(function () { return Q.scopriZufallWiki(); }).catch(function (e) {
      if (typeof console !== "undefined" && console.warn) console.warn(Q.T(Q.T("Scopri: il Wikizionario non risponde:")), e && e.message);
      return [];
    }).then(function (candidati) {
      var fresche = candidati.filter(function (k) {
        return percorsi.indexOf(String(k.lemma).toLowerCase()) < 0;
      });
      var parole = [];
      for (var i = 0; i < 2; i++) {
        if (!fresche.length) break;
        var k = fresche.splice(Math.floor(Math.random() * fresche.length), 1)[0];
        parole.push({ parola: k.lemma, url: k.url || ("https://www.dwds.de/wb/" + encodeURIComponent(k.lemma)),
          fonte: (k.url || "").indexOf("wiktionary") !== -1 ? "Wikizionario" : "DWDS" });
      }
      var libere = Q.scopriFallback(neu).filter(function (f) {
        return !parole.some(function (w) { return w.parola.toLowerCase() === f.parola.toLowerCase(); });
      });
      while (parole.length < 2 && libere.length) parole.push(libere.shift());
      if (!parole.length) {
        /* l'inciuccio non si ricorda: appena l'app riparte, la
           richiesta si rifà da sola */
        Q._scopri = "errore";
        try { localStorage.removeItem(chiaveImp()+"-scopri"); } catch (e) {}
        if (Q.vista === "lessico") Q.render();
        return;
      }
      Q._scopri = null;
      try { localStorage.setItem(chiaveImp()+"-scopri", JSON.stringify({ v: 2, giorno: Q.oggi(), parole: parole, fallback: false })); } catch (e) {}
      Q.scopriVerlaufMerken(parole);
      if (Q.vista === "lessico") Q.render();
      parole.forEach(function (p, idx) {
        if (typeof fetch !== "function") return;
        Q.scopriDwds(p.parola)
          .catch(function () { return Q.scopriDefinizione(p.parola); })
          .then(function (def) {
            p.spiega = def;
            try {
              var c = Q.scopriCache();
              if (c && c.parole[idx] && c.parole[idx].parola === p.parola) {
                c.parole[idx].spiega = def;
                localStorage.setItem(chiaveImp()+"-scopri", JSON.stringify(c));
              }
            } catch (e) {}
            if (Q.vista === "lessico") Q.render();
          }, function () {});
      });
    });
    return;
  }
  Q.scopriWikizionario().catch(function (e) {
    if (typeof console !== "undefined" && console.warn) console.warn(Q.T("Scopri: il Wikizionario non risponde:"), e && e.message);
    return [];
  }).then(function (web) {
    if (!web.length) {
      /* l'inciuccio non si ricorda: appena l'app riparte, la
         richiesta al Wikizionario si rifà da sola */
      Q._scopri = "errore";
      try { localStorage.removeItem(chiaveImp()+"-scopri"); } catch (e) {}
      if (Q.vista === "lessico") Q.render();
      return;
    }
    var p = web[0];
    var libere = Q.scopriFallback(neu).filter(function (f) {
      return p.parola.toLowerCase() !== f.parola.toLowerCase();
    });
    var parole = [p].concat(libere.slice(0, 2 - 1));
    Q._scopri = null;
    try { localStorage.setItem(chiaveImp()+"-scopri", JSON.stringify({ v: 2, giorno: Q.oggi(), parole: parole, fallback: false })); } catch (e) {}
    if (Q.vista === "lessico") Q.render();
    /* la definizione completa arriva un attimo dopo e rinfresca
       la scheda; se non arriva, resta il riassunto del box */
    Q.scopriDefinizione(p.slug).then(function (def) {
      p.spiega = def;
      try {
        var c = Q.scopriCache();
        if (c && c.parole[0] && c.parole[0].parola === p.parola) {
          c.parole[0].spiega = def;
          localStorage.setItem(chiaveImp()+"-scopri", JSON.stringify(c));
        }
      } catch (e) {}
      if (Q.vista === "lessico") Q.render();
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
  /* Neu würfeln statt nur neu versuchen: die frische Anfrage
     bekommt einen eigenen Tag und die Ersatzliste lost aus. */
  Q._scopriReroll = true;
  Q._scopri = null;
  try { localStorage.removeItem(chiaveImp()+"-scopri"); } catch (e) {}
  Q.render();
};

Q.scopriCard = function (parole, fallback, mitKnopf) {
  var coda = fallback
    ? '<p class="hint">' + Q.i(Q.T(Q.T("Il Wikizionario non risponde: parole dall'elenco locale."))) + ' <button class="btn ghost" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.scopriRiprova()">⟳ ' + Q.T(Q.T("Riprova")) + '</button></p>'
    : "";
  var sorgenti = "";
  var knopf = mitKnopf
    ? '<button type="button" class="btn ghost card-erfrisch" onclick="Q.scopriRiprova()" title="' + Q.esc(Q.T("Nuova parola")) + '" aria-label="' + Q.esc(Q.T("Nuova parola")) + '">⟳</button>'
    : "";
  return '<div class="card wort-karte"><div class="card-kopf"><h3>' + Q.T(Q.T("Parola del giorno")) + "</h3>" + knopf + "</div>" + sorgenti +
    '<div class="scopri-griglia">' + parole.map(function (p) {
      return '<div class="scopri-parola"><span class="scopri-fonte">' + Q.esc(p.fonte) + "</span>" +
        '<div class="scopri-voce">' + Q.bottoneParla(p.parola, Q.T(Q.T("Ascolta la parola"))) + '<a href="' + Q.esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + Q.esc(p.parola) + "</a></div>" +
        (p.spiega ? '<div class="scopri-spiega">' + Q.esc(p.spiega) + "</div>" : "") +
        "</div>";
    }).join("") + "</div>" + coda + "</div>";
};

/* ---------- verbi: una vista sola per tutte le lingue ----------
   La coniugazione è fatta dalla lingua (verbi.js); il disegno no.
   La lingua dà la griglia già in ordine (verbiGriglia): una lista
   di tessere che scorrono in 4 colonne — presente, passato, e
   accanto il congiuntivo, riga per riga, come nel vecchio quaderno
   tedesco. Ogni tessera porta sopra, in piccolo, il nome del modo,
   e il tempo in oro; su un telefono la griglia
   scende a due colonne, poi a una: niente resta nascosto. */

/* L'elenco dei verbi si raccoglie in un menu a tendina: la lista
   intera occupava troppo spazio, soprattutto sul telefono, e
   serve di rado. I primi cinque restano in ordine (sono quelli
   che si cercano davvero), gli altri vanno in alfabeto dentro
   un <select>: il verbo scelto, se è degli altri, si vede lì. */
Q.verbiOrdinati = function () {
  var lingua = (Q.LINGUA && Q.LINGUA.id) || "it";
  var testa = Q.VERBI.slice(0, 5);
  var coda = Q.VERBI.slice(5).slice().sort(function (a, b) {
    return String(a.inf).localeCompare(String(b.inf), lingua);
  });
  return testa.concat(coda);
};

Q.viewVerbi = function () {
  var v = null;
  Q.VERBI.forEach(function (x) { if (x.inf === Q._verbo) v = x; });
  if (!v && Q._verboCustom === Q._verbo) v = Q.verboCostruito(Q._verboCustom);
  if (!v) v = Q.VERBI[0];
  var C = Q.composti(v);
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  var celle = Q.verbiGriglia(v, C);
  /* La lingua può chiedere un giro a capo (aCapo): le forme
     indefinite cominciano su una riga tutta loro, sotto la griglia
     dei tempi, invece di attaccarsi all'ultimo modo. */
  var taglio = -1;
  celle.forEach(function (b, i) { if (taglio === -1 && b.aCapo) taglio = i; });
  var griglia = taglio === -1 ? [celle] : [celle.slice(0, taglio), celle.slice(taglio)];
  var cella = function (b) {
    if (b.nota) return '<p class="hint vnota">' + Q.T(b.nota) + "</p>";
    var ps = b.persone || Q.verbiPersone();
    var h = '<div class="vtense">' +
      (b.modo ? '<span class="vmodo">' + b.modo + "</span>" : "") +
      (b.titolo ? "<h5>" + b.titolo + "</h5>" : "");
    for (var i = 0; i < ps.length && i < b.forme.length; i++)
      h += '<div class="vrow"><span class="vper">' + ps[i] + '</span><span class="vform">' + Q.esc(b.forme[i]) + "</span></div>";
    return h + "</div>";
  };
  var elenco = Q.verbiOrdinati();
  var testa = elenco.slice(0, 5);
  var resto = elenco.slice(5);
  var nelResto = resto.some(function (x) { return x.inf === v.inf; });
  var perJs = function (s) { return String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'"); };
  var chip = function (x) {
    var irregolare = !x.regolare;
    return '<button class="' + (x.inf === v.inf ? "active" : "") + '" onclick="Q.scegliVerbo(\'' + perJs(x.inf) + '\')">' +
      Q.esc(cap(x.inf)) + (irregolare ? "<sup>*</sup>" : "") + "</button>";
  };
  /* Il menu a tendina sta subito dopo i primi cinque: contiene
     tutti gli altri in alfabeto, e quando il verbo scelto è fra
     loro lo mostra già aperto sul suo nome. */
  var menu = resto.length ?
    '<select class="verb-dropdown" onchange="Q.scegliVerbo(this.value)" aria-label="' + Q.esc(Q.T("Altri verbi")) + '">' +
      '<option value="" disabled' + (nelResto ? "" : " selected") + ">" + Q.T("Altri verbi") + " (" + resto.length + ")</option>" +
      resto.map(function (x) {
        return '<option value="' + Q.esc(x.inf) + '"' + (x.inf === v.inf ? " selected" : "") + ">" +
          Q.esc(cap(x.inf)) + (x.regolare ? "" : " *") + "</option>";
      }).join("") +
    "</select>" : "";
  var chips = testa.map(chip).join("") + menu;
  var h = '<div class="card"><h3>' + Q.T("Verbo: ") + Q.esc(cap(v.inf)) +
    '<span class="badge' + (v.regolare ? " grey" : "") + '" style="margin-left:10px">' + (v.regolare ? Q.T("regolare") : Q.T("irregolare")) + "</span></h3>" +
    '<div class="verb-custom">' +
    '<input type="text" id="verbo-nuovo" placeholder="' + Q.esc(Q.T("Un altro verbo")) + '" value="' + Q.esc(Q._verboCustom) + '" ' +
    'onkeydown="if (event.key === \'Enter\') Q.coniugaCustom()">' +
    '<button class="btn ghost" onclick="Q.coniugaCustom()">⚙ ' + Q.T("Coniuga") + "</button>" +
    (typeof Q.verboCustomExtra === "function" ? Q.verboCustomExtra() : "") +
    (Q._verboCustomErr ? '<p class="hint" style="color:var(--rosso);font-size:12px;flex-basis:100%;margin:4px 0 0">' + Q.esc(Q._verboCustomErr) + "</p>" : "") +
    "</div>" +
    '<div class="verb-layout">' +
    '<div class="verb-side"><div class="verb-chips">' + chips + "</div>" +
    '<p class="hint" style="font-size:11.5px;margin:8px 0 0">' + Q.T("* irregolare") + "</p></div>" +
    '<div class="verb-main">' +
    griglia.map(function (g) { return '<div class="verb-griglia">' + g.map(cella).join("") + "</div>"; }).join("") +
    "</div></div>" +
    (typeof Q.verbiSuggeri === "function" ? Q.verbiSuggeri(v, C) : "") +
    "</div>";
  return h;
};

/* Parole di oggi: ex Entdecken, ora in fondo alla scheda
   Lessico (i falsi amici stanno accanto alle Carte, in cima). */
Q.sezioneScopri = function () {
  var c = Q.scopriCache();
  var scheda;
  if (c) scheda = Q.scopriCard(c.parole.slice(0, 1), !!c.fallback, true);
  /* il web adesso non risponde: le parole locali, con Riprova;
     al prossimo avvio dell'app si riprova da solo */
  else if (Q._scopri === "errore") scheda = Q.scopriCard(Q.scopriFallback().slice(0, 1), true, true);
  else {
    if (Q._scopri !== "in corso") { Q._scopri = "in corso"; Q.scopriCarica(); }
    scheda = Q.T('<div class="card"><h3>Parola del giorno</h3><p class="hint">') + Q.i(Q.T("Le cerco sul web… un momento.")) + "</p></div>";
  }
  return scheda;
};

/* ---------- avvio ---------- */
Q.VISTE = {
  percorso: Q.viewPercorso, lessico: Q.viewLessico,
  esercizi: Q.viewEsercizi, verbi: Q.viewVerbi,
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
  Q.ordinaPercorso();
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
    /* le viste avevano nomi diversi nei quaderni piu' vecchi:
       i nori storici tornano alle viste di oggi */
    var vecchie = { pfad: "percorso", wiederholen: "lessico", entdecken: "lessico", ripasso: "lessico", scopri: "lessico", werkzeuge: "strumenti" };
    var vista = Q.ui().vista;
    if (vista && vecchie[vista]) { Q.ui().vista = vecchie[vista]; Q.uiSalva(); vista = Q.ui().vista; }
    Q.vai(Q.VISTE[vista] ? vista : "percorso");
    });
  });
};

Q.boot();
