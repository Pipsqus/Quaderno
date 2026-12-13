/* ============================================================
   Notizbuch — App: Navigation, Ansichten, Übungen, Verbindung
   mit dem Tutor. Die ganze Oberfläche ist auf Deutsch.
   ============================================================ */

Q.esc = function (s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
};

/* ---------- Glossar: die Wörter der Lektionen, gepunktet ----------
   Der ganze Wortschatz der Lektionen (Q.lessicoVivo) wird, Text
   für Text (Q.i, an den richtigen Stellen des Codes), in ein
   Kleines eingewickelt, das die Bedeutung beim Darüberfahren oder
   Antippen zeigt. Die Lektionen wechseln, das Glossar folgt ihnen. */
Q._regexLessico = null;
Q._lessicoMappa = null;
Q.regexLessico = function () {
  if (!Q._regexLessico) {
    var parole = Q.lessicoVivo().map(function (e) {
      return e.parola.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+");
    });
    if (!parole.length) return null;
    parole.sort(function (a, b) { return b.length - a.length; });
    Q._regexLessico = new RegExp("(^|[^A-Za-zÄÖÜäöüß])(" + parole.join("|") + ")(?![A-Za-zÄÖÜäöüß])", "gi");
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
/* Q.i(text): wickelt die Wörter des Glossars in einen einfachen
   Text ein. Zerschneidet an den Tags und wickelt nur den Text
   außerhalb der schon gebauten Kleinen ein: nie in den Tags,
   nie zweimal dasselbe Wort. */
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

Q.vista = "pfad";
Q.TABS = [
  ["pfad", "Lernpfad"], ["wiederholen", "Wiederholen"],
  ["verben", "Verben"], ["entdecken", "Entdecken"], ["werkzeuge", "Werkzeuge"]
];

/* ---------- Rahmen ---------- */
Q.renderNav = function () {
  var n = Q.carteScadenza().length;
  var tabs = Q.TABS.map(function (t) {
    var badge = (t[0] === "wiederholen" && n) ? " (" + n + ")" : "";
    return '<button class="' + (Q.vista === t[0] ? "active" : "") + '" onclick="Q.vai(\'' + t[0] + '\')">' + t[1] + badge + "</button>";
  }).join("");
  /* Das kleine Menü: Sprachniveau und Tutor-Schwierigkeit. Als div
     statt button, damit die Tab-Stile der Themen nicht zugreifen. */
  /* Zwei gleich breite Randstuecke mit je einem auto-Margin halten die
     Tabs exakt in der Mitte; das Zahnrad bleibt im Textfluss. */
  document.getElementById("nav").innerHTML =
    '<span aria-hidden="true" style="flex:0 0 44px;margin-left:auto"></span>' + tabs +
    '<span id="menU-huelle" style="position:relative;display:inline-block;flex:0 0 44px;margin-right:auto;box-sizing:border-box">' +
    '<div role="button" tabindex="0" aria-expanded="' + (Q.menuOffen ? "true" : "false") + '"' +
    ' title="Einstellungen: Niveau, Schwierigkeit, Region, Tempo"' +
    ' onclick="Q.menUmschalten()" style="cursor:pointer;width:44px;box-sizing:border-box;padding:10px 0 8px;text-align:center;font-size:23px;line-height:1;color:' +
    (Q.menuOffen ? "var(--ink)" : "var(--muted)") + '">⚙</div>' +
    (Q.menuOffen ? Q.menUInhalt() : "") + "</span>";
};

/* Klick irgendwo sonst: das Menue schliesst sich selbst. Klicks auf
   beim Rendern entfernte Knoten (z. B. das Zahnrad selbst, dessen
   onclick die Navigation neu baut) zählen nicht als "daneben". */
document.addEventListener("click", function (e) {
  if (!Q.menuOffen) return;
  if (!e.target || (document.contains && !document.contains(e.target))) return;
  var huelle = document.getElementById("menU-huelle");
  if (huelle && !huelle.contains(e.target)) { Q.menuOffen = false; if (Q.render) Q.render(); }
});

Q.NIVEAUS = ["A1", "A2", "B1", "B2", "C1", "C2"];

Q.niveau = function () {
  try { return localStorage.getItem("notizbuch-niveau") || "B2"; } catch (e) { return "B2"; }
};

Q.waehleNiveau = function (nv) {
  try { if (Q.NIVEAUS.indexOf(nv) >= 0) localStorage.setItem("notizbuch-niveau", nv); } catch (e) {}
  if (Q.render) Q.render();
};

Q.menUmschalten = function () { Q.menuOffen = !Q.menuOffen; if (Q.render) Q.render(); };

Q.REGIONEN = [
  { id: "de", nome: "Deutschland", kurz: "Bundesdeutsches Hochdeutsch" },
  { id: "at", nome: "Österreich", kurz: "österreichisches Hochdeutsch" },
  { id: "ch", nome: "Schweiz", kurz: "schweizer Hochdeutsch, ss statt ß" }
];

Q.region = function () {
  try { return localStorage.getItem("notizbuch-region") || "de"; } catch (e) { return "de"; }
};

Q.waehleRegion = function (id) {
  try { if (Q.REGIONEN.some(function (r) { return r.id === id; })) localStorage.setItem("notizbuch-region", id); } catch (e) {}
  if (Q.render) Q.render();
};

/* Sprachregister: wie sich der Tutor ausdrueckt und was er von mir
   erwartet. Von unten nach oben. */
Q.REGISTER = [
  { id: "alltag", nome: "Alltag", kurz: "locker, wie gesprochen" },
  { id: "normal", nome: "Normal", kurz: "Standard von Alltag und Schrift" },
  { id: "akademisch", nome: "Akademisch", kurz: "gehoben und präzise" }
];

Q.register = function () {
  try { return localStorage.getItem("notizbuch-register") || "normal"; } catch (e) { return "normal"; }
};

Q.waehleRegister = function (id) {
  try { if (Q.REGISTER.some(function (r) { return r.id === id; })) localStorage.setItem("notizbuch-register", id); } catch (e) {}
  if (Q.render) Q.render();
};

/* Antworten pro Lektion: nach so vielen Antworten des Users kommt der
   Lektionsblock. Genau gezählt, im Tutorspruch wörtlich übernommen. */
Q.tempo = function () {
  try {
    var t = parseInt(localStorage.getItem("notizbuch-tempo"), 10);
    return t >= 1 && t <= 6 ? t : 2;
  } catch (e) { return 2; }
};

Q.waehleTempo = function (wert) {
  var t = parseInt(wert, 10);
  if (!(t >= 1 && t <= 6)) t = 2;
  try { localStorage.setItem("notizbuch-tempo", String(t)); } catch (e) {}
  if (Q.render) Q.render();
};

/* Die Pfeile neben dem Zahlkasten: grosse Trefferflaeche, bleibt in 1-6. */
Q.tempoSchritt = function (d) { Q.waehleTempo(Q.tempo() + d); };

/* ---------- Schriften: Titel, Ueberschriften, Text ----------
   Der User waehlt in den Werkzeugen; die Wahl steht ueber dem Thema.
   „Thema“ entfernt die Wahl wieder: dann entscheidet das Thema. */
Q.SCHRIFTEN = [
  { id: "standard",    nome: "Thema",        stack: null },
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
  { id: "titel",         nome: "Titel",        varName: "--font-titel", fonten: ["standard", "unifraktur", "pirata", "cinzel", "staatliches", "cormorant", "garamond", "caveat", "didot", "bahnschrift"] },
  { id: "ueberschriften", nome: "Überschriften", varName: "--schrift-h", fonten: ["standard", "georgia", "garamond", "cormorant", "cinzel", "didot", "palatino", "optima", "staatliches", "bahnschrift"] },
  { id: "text",          nome: "Text",         varName: "--schrift-t",  fonten: ["standard", "georgia", "garamond", "palatino", "charter", "optima", "bahnschrift", "futura"] }
];

Q.schrift = function (slot) {
  try { return localStorage.getItem("notizbuch-schrift-" + slot) || ""; } catch (e) { return ""; }
};

Q.schriftenAnwenden = function () {
  if (!document.documentElement || !document.documentElement.style) return;
  var st = document.documentElement.style;
  Q.SCHRIFT_SLOTS.forEach(function (s) {
    var eintrag = Q.SCHRIFTEN.filter(function (f) { return f.id === Q.schrift(s.id); })[0];
    if (eintrag && eintrag.stack) st.setProperty(s.varName, eintrag.stack);
    else st.removeProperty(s.varName);
  });
};

Q.waehleSchrift = function (slot, id) {
  try {
    if (id) localStorage.setItem("notizbuch-schrift-" + slot, id);
    else localStorage.removeItem("notizbuch-schrift-" + slot);
  } catch (e) {}
  Q.schriftenAnwenden();
  if (Q.render) Q.render();
};

Q.schriftenAnwenden();

Q.menUInhalt = function () {
  var nivel = Q.niveau();
  var chips = Q.NIVEAUS.map(function (nv) {
    var a = nv === nivel;
    return '<div role="button" tabindex="0" onclick="Q.waehleNiveau(\'' + nv + '\')" style="cursor:pointer;text-align:center;padding:6px 0;' +
      'border:1px solid ' + (a ? "var(--accent)" : "var(--line)") + ';border-radius:8px;' +
      'background:' + (a ? "var(--accent)" : "transparent") + ';color:' + (a ? "var(--accent-ink)" : "var(--ink)") +
      ';font-weight:600;font-size:13px">' + nv + "</div>";
  }).join("");
  var regionen = Q.REGIONEN.map(function (r) {
    var a = r.id === Q.region();
    return '<div role="button" tabindex="0" title="' + Q.esc(r.kurz) + '" onclick="Q.waehleRegion(\'' + r.id + '\')" style="cursor:pointer;text-align:center;padding:6px 0;' +
      'border:1px solid ' + (a ? "var(--accent)" : "var(--line)") + ';border-radius:8px;' +
      'background:' + (a ? "var(--accent)" : "transparent") + ';color:' + (a ? "var(--accent-ink)" : "var(--ink)") +
      ';font-weight:600;font-size:12.5px">' + Q.esc(r.nome) + "</div>";
  }).join("");
  var registerChips = Q.REGISTER.map(function (r) {
    var a = r.id === Q.register();
    return '<div role="button" tabindex="0" title="' + Q.esc(r.kurz) + '" onclick="Q.waehleRegister(\'' + r.id + '\')" style="cursor:pointer;text-align:center;padding:6px 0;' +
      'border:1px solid ' + (a ? "var(--accent)" : "var(--line)") + ';border-radius:8px;' +
      'background:' + (a ? "var(--accent)" : "transparent") + ';color:' + (a ? "var(--accent-ink)" : "var(--ink)") +
      ';font-weight:600;font-size:12px">' + Q.esc(r.nome) + "</div>";
  }).join("");
  var schw = Q.SCHWIERIGKEITEN.map(function (sv) {
    var a = sv.id === Q.schwierigkeit();
    return '<div role="button" tabindex="0" onclick="Q.waehleSchwierigkeit(\'' + sv.id + '\')" style="cursor:pointer;padding:8px 10px;' +
      'border:1px solid ' + (a ? "var(--accent)" : "var(--line)") + ';border-radius:10px;margin-top:6px;' +
      (a ? "background:var(--accent);" : "") + 'color:' + (a ? "var(--accent-ink)" : "var(--ink)") + '">' +
      '<div style="font-weight:700;font-size:13.5px">' + Q.esc(sv.nome) + "</div>" +
      '<div style="font-size:12px;opacity:.8">' + Q.esc(sv.kurz) + "</div></div>";
  }).join("");
  return '<div style="position:absolute;top:calc(100% - 8px);right:0;z-index:90;background:var(--card);' +
    'border:1px solid var(--line);border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.28);padding:14px;min-width:230px">' +
    '<div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em">Sprachniveau</div>' +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px">' + chips + "</div>" +
    '<div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-top:14px">Tutor-Schwierigkeit</div>' +
    schw +
    '<div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-top:14px">Register</div>' +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px">' + registerChips + "</div>" +
    '<div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-top:14px">Region</div>' +
    '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px">' + regionen + "</div>" +
    '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px">' +
      '<div><div style="font-weight:700;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em">Antworten pro Lektion</div>' +
      '<div style="font-size:12px;opacity:.8">meine Antworten, dann kommt der Block</div></div>' +
      '<div style="display:flex;align-items:center;gap:6px">' +
        '<div role="button" tabindex="0" title="Weniger" onclick="Q.tempoSchritt(-1)"' +
        ' style="cursor:pointer;width:36px;height:36px;line-height:33px;text-align:center;font-size:21px;font-weight:700;user-select:none;border:1px solid var(--line);border-radius:9px;background:var(--bg-soft);color:var(--ink)">&minus;</div>' +
        '<input type="number" min="1" max="6" step="1" value="' + Q.tempo() + '" onchange="Q.waehleTempo(this.value)"' +
        ' style="width:44px;flex:0 0 44px;padding:7px 2px;border:1px solid var(--line);border-radius:8px;background:transparent;color:var(--ink);font-size:15px;text-align:center;appearance:textfield">' +
        '<div role="button" tabindex="0" title="Mehr" onclick="Q.tempoSchritt(1)"' +
        ' style="cursor:pointer;width:36px;height:36px;line-height:33px;text-align:center;font-size:21px;font-weight:700;user-select:none;border:1px solid var(--line);border-radius:9px;background:var(--bg-soft);color:var(--ink)">+</div>' +
      "</div>" +
    "</div>" +
    "</div>";
};

Q.vai = function (v) {
  /* Wiederholen erneut, während eine Sitzung läuft: zurück zur
     Wahl, wie „← Zurück“. */
  if (v === Q.vista && v === "wiederholen" && Q._sess) { Q.annulla(); return; }
  Q.menuOffen = false; Q.vista = v; Q.ui().vista = v; Q.uiSalva(); Q.render(); window.scrollTo(0, 0);
};

/* Innen scrollende Kasten (wie der Tutorblock) behalten ihre
   Stelle, wenn eine Einstellung die Seite neu baut: der Neubau
   ersetzt die Knoten, die Stelle muss von Hand zurueck. */
Q.scrollMerken = function (wurzel) {
  var liste = [];
  if (!wurzel || !wurzel.querySelectorAll) return liste;
  var alle = wurzel.querySelectorAll("*");
  for (var i = 0; i < alle.length; i++) {
    if (alle[i].scrollTop > 0) liste.push({ i: i, top: alle[i].scrollTop });
  }
  return liste;
};
Q.scrollSetzen = function (wurzel, liste) {
  if (!wurzel || !wurzel.querySelectorAll || !liste || !liste.length) return;
  var alle = wurzel.querySelectorAll("*");
  liste.forEach(function (e) { if (alle[e.i]) alle[e.i].scrollTop = e.top; });
};

Q.render = function () {
  /* Klicken auf eine Einstellung baut die Seite neu: der Sprung
     nach oben gehört nicht dazu — die Stelle bleibt, wo sie war. */
  var y = (typeof window.scrollY === "number") ? window.scrollY :
    (document.documentElement ? document.documentElement.scrollTop : 0);
  var app = document.getElementById("app");
  var innen = Q.scrollMerken(app);
  if (document.body) document.body.setAttribute("data-vista", Q.vista);
  Q.renderNav();
  Q.renderTemi();
  Q.renderNotifiche();
  app.innerHTML = Q.VISTE[Q.vista]();
  Q.scrollSetzen(document.getElementById("app"), innen);
  if (y > 0 && typeof window.scrollTo === "function") window.scrollTo(0, y);
  if (Q.vista === "werkzeuge" && Q._blocco) {
    var ta = document.getElementById("paste-area");
    if (ta && !ta.value) ta.value = Q._blocco;
  }
};

/* ---------- Thema: in Werkzeuge gewechselt, bleibt gesichert ----------
   Das ?v=2 auf den Blättern zwingt den Browser zum Neuladen: die
   alten CSS aus dem Cache dürfen nicht mehr kommen. */
Q.TEMI = [
  { id: "preussen",      nome: "Preußen",       file: "app/styles/preussen.css?v=56",      colore: "#3f5e94" },
  { id: "bernstein",     nome: "Bernstein",     file: "app/styles/bernstein.css?v=56",     colore: "#c9922f" },
  { id: "buche",         nome: "Buche",         file: "app/styles/buche.css?v=56",         colore: "#a5825c" },
  { id: "tinte",         nome: "Tinte",         file: "app/styles/tinte.css?v=56",         colore: "#7fa3c9" },
  { id: "schulheft",      nome: "Schulheft",      file: "app/styles/schulheft.css?v=56",      colore: "#1f5bb5" },
  { id: "wald",          nome: "Wald",          file: "app/styles/wald.css?v=56",          colore: "#4e7a52" },
  { id: "schwarzrotgold", nome: "Schwarzrotgold", file: "app/styles/schwarzrotgold.css?v=56", colore: "#b8912a" },
  { id: "herbst",        nome: "Herbst",        file: "app/styles/herbst.css?v=56",        colore: "#d98e3a" },
  { id: "kaffeehaus",     nome: "Kaffeehaus",     file: "app/styles/kaffeehaus.css?v=56",     colore: "#6f4a2f" },
  { id: "nordsee",       nome: "Nordsee",       file: "app/styles/nordsee.css?v=56",       colore: "#4f8f96" },
  { id: "bayern",         nome: "Bayern",         file: "app/styles/bayern.css?v=56",         colore: "#2657a8" },
  { id: "weihnachten",    nome: "Weihnachten",    file: "app/styles/weihnachten.css?v=56",    colore: "#d9a441" },
  { id: "maerchen",       nome: "Märchen",        file: "app/styles/maerchen.css?v=56",       colore: "#7c2430" },
  { id: "sternwarte",     nome: "Sternwarte",     file: "app/styles/sternwarte.css?v=56",     colore: "#d4b05f" },
  { id: "bauhaus",       nome: "Bauhaus",       file: "app/styles/bauhaus.css?v=56",       colore: "#cf3a2b" },
  { id: "bahnhof",        nome: "Bahnhof",        file: "app/styles/bahnhof.css?v=56",        colore: "#c62f2a" }
];
/* ---------- Weihnachten: kein normales Thema, sondern eines,
   das zur Jahreszeit kommt. Vom 10. Dezember bis zum 10. Januar
   steht es in der Themenwahl, wer es zuletzt hatte, behält es
   nicht über die Zeit hinaus. */
Q.weihnachtenZeit = function () {
  try {
    var d = new Date(), m = d.getMonth(), t = d.getDate();
    return (m === 11 && t >= 10) || (m === 0 && t <= 10);
  } catch (e) { return false; }
};
Q.weihnachtenSaison = function () {
  try { var d = new Date(); return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear(); }
  catch (e) { return 0; }
};
Q.tema = function () {
  try {
    var t = localStorage.getItem("notizbuch-tema") || "preussen";
    if (t === "weihnachten" && !Q.weihnachtenZeit()) return "preussen";
    return t;
  } catch (e) { return "preussen"; }
};
Q._temaAttivo = Q._temaAttivo || Q.TEMI[0].id;
Q.applicaTema = function (id) {
  var t = Q.TEMI[0];
  Q.TEMI.forEach(function (x) { if (x.id === id) t = x; });
  var alterLink = document.getElementById("tema-css");
  if (!alterLink) { Q.schnee(); Q.laub(); Q.bretzel(); return; }
  /* Den href am schon geladenen <link> zu ändern ist wackelig:
     Firefox schießt onload manchmal gar nicht ab (Blatt im Cache)
     oder zu früh, und die Farben bleiben die alten bis zum nächsten
     Klick. Man lässt ein neues <link> geboren werden: jeder Browser
     lädt es wirklich und malt die Seite gleich beim ersten Klick
     neu. */
  var weg = false;
  var da = function () {
    if (weg) return;
    weg = true;
    Q._temaAttivo = id;
    if (Q.render) Q.render();
    Q.schnee();
    Q.laub();
    Q.bretzel();
  };
  var link = document.createElement("link");
  link.id = "tema-css";
  link.rel = "stylesheet";
  /* Das Blatt des Themas kommt nicht an? (alter Deploy, fehlende
     Datei, alter Cache) Keine Seite ohne Stile: zurück zum Thema
     zuvor, und die Glocke sagt, warum. */
  link.onerror = function () {
    weg = true;
    link.onerror = null;
    var alt = Q.TEMI.filter(function (x) { return x.id === Q._temaAttivo; })[0] || Q.TEMI[0];
    link.setAttribute("href", alt.file);
    try { localStorage.setItem("notizbuch-tema", Q._temaAttivo); } catch (e) {}
    if (Q.notifica) Q.notifica("Das Thema ist nicht angekommen: die Datei fehlt auf der Seite. Wahrscheinlich reicht es, die App neu zu veröffentlichen.");
    if (Q.renderTemi) Q.renderTemi();
  };
  link.onload = function () { link.onload = null; da(); };
  var versuche = 0;
  (function wache() {
    if (weg) return;
    var fertig = false;
    try { fertig = !!(link.sheet && link.sheet.cssRules); } catch (e) { fertig = true; }
    if (fertig) { da(); return; }
    if (++versuche > 400) return; /* zehn Sekunden, dann aufhören */
    setTimeout(wache, 25);
  })();
  link.setAttribute("href", t.file);
  alterLink.parentNode.insertBefore(link, alterLink);
  alterLink.parentNode.removeChild(alterLink);
};

/* ---------- Schneefall: nur im Weihnachtsthema. Die Flocken sind
   einmal gewürfelte Elemente, deren Fall die Grafikkarte allein
   trägt (transform-only, keine Timer, kein Neuzeichnen des
   Inhalts); wer weniger Bewegung will, bekommt keine. ---------- */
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
};

/* ---------- Laubfall: nur im Herbstthema. Gleiches Prinzip wie der
   Schneefall: einmal gewürfelte Blätter, Fall und Drehung trägt
   allein die Grafikkarte (transform-only), und bei reduced-motion
   bleibt der Himmel still. ---------- */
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
};

/* ---------- Breznfall: nur im Bayern-Thema. Wie der Laubfall:
   einmal gewürfelte Brezn, deren Fall die Grafikkarte allein
   trägt (transform-only, keine Timer); wer weniger Bewegung
   will, bekommt keine. Die Brezn schwebt langsamer als ein
   Laubblatt — schwerer Teig, ruhiger Wurf. ---------- */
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
};
/* Der :root-Block des aktiven Themas, genommen aus dem geladenen
   Blatt: er dient den separat geöffneten Seiten (die Lektion in
   einer neuen Seite), die sonst bei festem Licht blieben. */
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
    localStorage.setItem("notizbuch-tema", id);
    /* Neues Thema, neue Schriften: die Wahlen aus den Werkzeugen
       gelten nur, bis man ein anderes Thema anklickt. */
    Q.SCHRIFT_SLOTS.forEach(function (s) { localStorage.removeItem("notizbuch-schrift-" + s.id); });
  } catch (e) {}
  Q.schriftenAnwenden();
  Q.render();
  Q.applicaTema(id);
};
/* Das Menü bleibt nach der Wahl offen, um die Themen zu
   vergleichen: es schließt nur mit einem Klick außerhalb, wie die
   Klingel. */
Q.chiudiTemi = function () {
  if (!Q._menuTemi) return;
  Q._menuTemi = false;
  Q.render();
};

/* Das Thema ist nur ein Pünktchen, neben dem Titel: die Farbe ist
   die des aktiven Themas; ein Klick öffnet die Liste aller, die
   offen bleibt, bis man außerhalb klickt. */
Q._menuTemi = false;
Q.toggleMenuTemi = function () {
  Q._menuTemi = !Q._menuTemi;
  Q.render();
};
Q.renderTemi = function () {
  var el = document.getElementById("tema-scelta");
  if (!el) return;
  var wahl = Q.TEMI.filter(function (t) { return t.id !== "weihnachten" || Q.weihnachtenZeit(); });
  var corrente = wahl.filter(function (t) { return t.id === Q.tema(); })[0] || wahl[0];
  var pallino = function (t, attivo) {
    return '<svg width="15" height="15" viewBox="0 0 15 15">' +
      '<circle cx="7.5" cy="7.5" r="5" fill="' + t.colore + '" stroke="' + (attivo ? "currentColor" : "transparent") + '" stroke-width="1.6"/>' +
      "</svg>";
  };
  var h = '<div style="position:relative;display:flex;align-items:center">' +
    '<button title="Thema: ' + Q.esc(corrente.nome) + '" aria-label="Thema wechseln" onclick="Q.toggleMenuTemi()"' +
    ' style="background:none;border:none;padding:2px;cursor:pointer;line-height:0;color:var(--muted)">' +
    pallino(corrente, true) + "</button>";
  if (Q._menuTemi) {
    h += '<div onclick="Q.chiudiTemi()" style="position:fixed;inset:0;z-index:55"></div>';
    h += '<div style="position:absolute;top:calc(100% + 8px);right:0;z-index:60;background:var(--card, #ffffff);color:var(--ink, #1d1d1b);border:1px solid var(--line, #cccccc);border-radius:12px;padding:6px;min-width:132px;box-shadow:0 6px 18px rgba(0,0,0,.35);font-family:Arial, \'Helvetica Neue\', sans-serif;font-size:14.5px">';
    Q.TEMI.forEach(function (t) {
      if (t.id === "weihnachten" && !Q.weihnachtenZeit()) return;
      var attivo = t.id === Q.tema();
      h += '<div onclick="Q.scegliTema(\'' + t.id + '\')" title="' + Q.esc(t.nome) + '"' +
        ' style="display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:8px;cursor:pointer;font-size:14.5px;white-space:nowrap;color:var(' + (attivo ? "--accent" : "--ink") + ', #1d1d1b);' +
        'font-weight:' + (attivo ? "700" : "400") + ';background:' + (attivo ? "var(--bg-soft, #ece5d5)" : "none") + '">' +
        '<svg width="11" height="11" viewBox="0 0 11 11" style="flex:0 0 auto"><circle cx="5.5" cy="5.5" r="4.5" fill="' + t.colore + '"' +
        (attivo ? ' stroke="currentColor" stroke-width="1.4"' : "") + "/></svg>" +
        Q.esc(t.nome) + "</div>";
    });
    h += "</div>";
  }
  el.innerHTML = h + "</div>";
};

/* ---------- Hinweise: keine Popups, nur eine Klingel ---------- */
Q.notifica = function (testo, titel) {
  Q.stato.notifiche = Q.stato.notifiche || [];
  Q.stato.notifiche.unshift({ t: String(testo), d: Q.oggi(), titel: titel || "" });
  if (Q.stato.notifiche.length > 10) Q.stato.notifiche.length = 10;
  Q.speichereZustand();
  Q.renderNotifiche();
};
Q.togliNotifica = function (i) {
  (Q.stato.notifiche || []).splice(i, 1);
  Q.speichereZustand();
  Q.render();
};
Q._menuNotifiche = false;
Q.toggleNotifiche = function () {
  if (Q._menuNotifiche === true) return Q.chiudiNotifiche();
  Q._menuNotifiche = true;
  Q.render();
};
/* Schließen mit einem Hauch von Verblassen: das Panel bleibt einen
   Augenblick mit der Animation, dann geht es wirklich. */
Q.chiudiNotifiche = function () {
  if (Q._menuNotifiche !== true) return;
  Q._menuNotifiche = "schliessen";
  Q.render();
  setTimeout(function () {
    if (Q._menuNotifiche === "schliessen") { Q._menuNotifiche = false; Q.render(); }
  }, 150);
};
Q.animazioni = function () {
  if (document.getElementById("notizbuch-anim")) return;
  var st = document.createElement("style");
  st.id = "notizbuch-anim";
  st.textContent = "@keyframes q-vergeht { from { opacity: 1 } to { opacity: 0 } }" +
    "#notifiche > button:first-child:hover { filter: brightness(.93); }" +
    /* Große unsichtbare Trefferflächen: Klingel und Themenpunkt sind
       klein zu sehen, aber groß zu treffen. */
    "#notifiche > button:first-child, #tema-scelta button { position: relative; }" +
    "#notifiche > button:first-child::before, #tema-scelta button::before" +
    ' { content: ""; position: absolute; inset: -9px; }';
  document.head.appendChild(st);
};
Q.renderNotifiche = function () {
  var el = document.getElementById("notifiche");
  if (!el) return;
  var backupZeigt = (Q.stato.lezioniDaBackup || 0) >= 5 && (Q.stato.lezioniDaBackup || 0) > (Q.stato.backupHinweisGezeigt || 0);
  /* die Einladung kommt einmal pro Weihnachtszeit, bis man sie
     wegwünscht oder das Thema annimmt */
  var weihnachtenEinl = Q.weihnachtenZeit() && Q.tema() !== "weihnachten" &&
    (Q.stato.weihnachtenEinladung || 0) !== Q.weihnachtenSaison();
  var n = (Q.stato.notifiche || []).length + (backupZeigt ? 1 : 0) + (weihnachtenEinl ? 1 : 0);
  var aperto = Q._menuNotifiche !== false;
  var inSchliessen = Q._menuNotifiche === "schliessen";
  var klingel = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
  var h = '<button title="Hinweise" aria-label="Hinweise" onclick="Q.toggleNotifiche()"' +
    ' style="background:' + (n ? "var(--accent)" : "var(--ink)") + ';color:' + (n ? "var(--accent-ink)" : "var(--bg)") + ';border:1px solid var(--line);padding:8px;margin:-2px 0;cursor:pointer;line-height:0;border-radius:50%">' + klingel + "</button>";
  if (n) h += '<span style="font-size:11.5px;color:var(--accent);margin-left:3px">' + n + "</span>";
  if (aperto) {
    /* Ein Klick außerhalb des Panels schließt es: der unsichtbare
       Schleier darunter nimmt den Rest der Seite. */
    h += '<div onclick="Q.chiudiNotifiche()" style="position:fixed;inset:0;z-index:55"></div>';
    var riga = function (testo, idx, titel, entf) {
      var knopf = "";
      if (entf) knopf = '<button title="Ausblenden, bis wieder etwas dazukommt" onclick="' + entf + '"' +
        ' style="background:none;border:none;color:var(--rosso);cursor:pointer;font-size:15px;line-height:1;padding:5px 7px;margin:-4px -6px 0 0;border-radius:8px">✕</button>';
      else if (idx >= 0) knopf = '<button title="Entfernen" onclick="Q.togliNotifica(' + idx + ')"' +
        ' style="background:none;border:none;color:var(--muted);cursor:pointer;font-size:15px;line-height:1;padding:5px 7px;margin:-4px -6px 0 0;border-radius:8px">✕</button>';
      return '<div style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;font-size:13.5px;line-height:1.5;color:var(--ink);border-bottom:1px solid var(--line)">' +
        '<span style="flex:1">' +
        (titel ? '<b style="display:block;text-align:center;font-size:14.5px;letter-spacing:.02em;margin:2px 0 4px">' + Q.esc(titel) + "</b>" : "") +
        '<span style="display:block;text-align:justify">' + Q.esc(testo) + "</span></span>" + knopf +
        "</div>";
    };
    var corpo = "";
    if (backupZeigt) {
      corpo += riga("Es sind " + Q.stato.lezioniDaBackup + " neue Lektionen seit dem letzten Backup: sichere es, wann du kannst.", -1, "", "Q.togliBackupHinweis()");
    }
    if (weihnachtenEinl) {
      corpo += '<div style="display:flex;gap:8px;align-items:flex-start;padding:6px 0;font-size:13.5px;line-height:1.5;color:var(--ink);border-bottom:1px solid var(--line)">' +
        '<span style="flex:1">' +
        '<b style="display:block;text-align:center;font-size:14.5px;letter-spacing:.02em;margin:2px 0 4px">Weihnachtszeit</b>' +
        '<span style="display:block;text-align:justify">Vom 10. Dezember bis zum 10. Januar wartet das Thema Weihnachten mit Lichtern, Schnee und einem Wald voller Tannen. Probiere es an, wenn du magst.</span>' +
        '<button class="btn ghost" style="font-size:12.5px;padding:4px 12px;margin:6px 0 0" onclick="Q.chiudiNotifiche(); Q.scegliTema(\'weihnachten\')">Anprobieren</button></span>' +
        '<button title="Ausblenden, bis zur nächsten Weihnachtszeit" onclick="Q.togliWeihnachtenEinladung()"' +
        ' style="background:none;border:none;color:var(--rosso);cursor:pointer;font-size:15px;line-height:1;padding:5px 7px;margin:-4px -6px 0 0;border-radius:8px">✕</button>' +
        "</div>";
    }
    (Q.stato.notifiche || []).forEach(function (a, i) { corpo += riga(a.t, i, a.titel); });
    h += '<div style="position:absolute;top:calc(100% + 8px);right:0;z-index:60;background:var(--bg-soft);border:1px solid var(--line);border-radius:12px;padding:10px 12px;min-width:250px;max-width:300px;box-shadow:0 6px 18px rgba(0,0,0,.35);text-align:left' +
      (inSchliessen ? ';animation:q-vergeht .14s ease-out forwards;pointer-events:none' : "") + '">' +
      (corpo || '<div style="font-size:13.5px;color:var(--muted);padding:4px 0">Alles in Ordnung.</div>') +
      "</div>";
  }
  el.innerHTML = h;
};

/* Der Backup-Hinweis verschwindet auf den roten Strich und bleibt
   weg, bis wieder neue Lektionen dazugekommen sind. */
Q.togliBackupHinweis = function () {
  Q.stato.backupHinweisGezeigt = Q.stato.lezioniDaBackup || 0;
  Q.speichereZustand();
  Q.render();
};

/* die Weihnachtseinladung schweigt bis zur nächsten Saison */
Q.togliWeihnachtenEinladung = function () {
  Q.stato.weihnachtenEinladung = Q.weihnachtenSaison();
  Q.speichereZustand();
  Q.render();
};

/* ---------- Lernpfad (Start) ---------- */
Q.ripassatePerLektion = function (titolo) {
  var n = 0;
  Object.keys(Q.stato.carte).forEach(function (k) {
    var c = Q.stato.carte[k];
    if (c.lezione === titolo) n += (c.giuste != null ? c.giuste : (c.ripetizioni || 0));
  });
  return n;
};

/* leichter Oberflächenzustand: offene Kategorien, offene Lektion. */
Q._ui = null;
Q.ui = function () {
  if (!Q._ui) {
    try { Q._ui = JSON.parse(localStorage.getItem("notizbuch-ui") || "{}"); } catch (e) { Q._ui = {}; }
    if (!Q._ui.v || Q._ui.v < 3) {
      Q._ui.v = 3;
      if (!Q._ui.cat) Q._ui.cat = { grammatik: true, kultur: true, wissenschaft: true, lebendig: true };
      Q._ui.note = {};
    }
    if (!Q._ui.cat) Q._ui.cat = { grammatik: true, kultur: true, wissenschaft: true, lebendig: true };
    if (typeof Q._ui.aperta !== "string") Q._ui.aperta = "";
  }
  return Q._ui;
};
Q.uiSalva = function () { try { localStorage.setItem("notizbuch-ui", JSON.stringify(Q._ui)); } catch (e) {} };
Q.catAperta = function (id) { var v = Q.ui().cat[id]; return v === undefined ? true : v; };
Q.toggleCat = function (id) { Q.ui().cat[id] = !Q.catAperta(id); Q.uiSalva(); Q.render(); };
/* Der gewählte Tab des Lernpfads: ohne Wahl die erste Themenwelt. */
Q.pfadTab = function () {
  var t = Q.ui().pfadTab;
  return Q.CATEGORIE.some(function (c) { return c.id === t; }) ? t : (Q.CATEGORIE[0] || {}).id;
};
Q.waehlePfadTab = function (id) { Q.ui().pfadTab = id; Q.uiSalva(); Q.render(); };
Q.toggleApri = function (chiave) {
  Q.ui().aperta = (Q.ui().aperta === chiave) ? "" : chiave;
  Q.uiSalva(); Q.render();
};
/* Die Notizen beginnen geschlossen: man öffnet die Kategorie, die
   man braucht, und „Alles aufklappen“ zeigt alle. Ist alles offen,
   bleibt der Knoten gefärbt, und ein weiterer Klick schließt alles. */
Q.categorieConNote = function () {
  var cats = {};
  Q.LEZIONI.forEach(function (l) {
    if (!(l.grammatica || []).length) return;
    var cat = "sonst";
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

/* Die Gruppen innerhalb der Grammatik: sie unterteilen die Themen
   und starten geschlossen; die Kategorie dagegen startet offen.
   „Alles aufklappen“ verhält sich wie bei den Notizen: gefärbt,
   wenn alles offen ist, und der nächste Klick schließt. */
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

/* Wie ein Thema „fertig“ wird: nicht mehr durch Selbstbekundung,
   sondern durch aufgehäufte Arbeit. Jede Lektion des Themas ist
   eine Rate und zahlt alles ein, was sie hat, auch wenn sie leicht
   ist: die Lektionen koexistieren und summieren sich; ist die
   Quote voll, ist das Thema fertig — und bleibt fertig, solange
   die Arbeit da ist, die es getan hat. */
Q.QUOTA = { parole: 20, regole: 3, esercizi: 15 };

/* Jede Übung der Lektion zählt zur Quote, außer den entfernten:
   mit Wahl oder nicht, geschrieben oder nicht. */
Q.esercizioValido = function (e) {
  return e && !Q.esercizioNascosto(e.domanda);
};

Q.accumulo = function (chiave) {
  var a = { lektionen: 0, parole: 0, regole: 0, esercizi: 0 };
  Q.LEZIONI.forEach(function (l) {
    if (l.argomento !== chiave || Q.lezioneNascosta(l.titolo) || Q.lezioneEsempio(l)) return;
    a.lektionen++;
    a.parole += (l.vocabolario || []).length;
    a.regole += (l.grammatica || []).length;
    a.esercizi += (l.esercizi || []).filter(Q.esercizioValido).length;
  });
  return a;
};

/* Was noch fehlt, Stück für Stück: es dient dem Lernpfad, der
   Lektion und dem Block für den Tutor, der so weiß, worauf die
   neue Lektion zielen soll. */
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

/* Lektion und Thema tragen oft denselben Titel, und zweimal in
   Folge in derselben Zeile wiegt. */
Q.stessoTitolo = function (a, b) {
  var tok = function (t) { return String(t || "").toLowerCase().split(/[^a-zäöüßà-ú0-9]+/).filter(Boolean); };
  var x = tok(a), y = tok(b);
  if (!x.length || !y.length) return false;
  if (x.join(" ") === y.join(" ")) return true;
  /* Fast gleich: ein Titel, der den anderen fast ganz abdeckt
     („… es, man, dies und das“ neben „… es, man, dies und das Verweisen“),
     liest sich als Wiederholung und braucht keine zweite Zeile. */
  var klein = x.length < y.length ? x : y, gross = x.length < y.length ? y : x;
  var treffer = 0, reste = gross.slice();
  klein.forEach(function (w) {
    var i = reste.indexOf(w);
    if (i >= 0) { treffer++; reste.splice(i, 1); }
  });
  return treffer / Math.max(x.length, y.length) >= 0.8;
};

/* Die echten Lektionen des Themas, in Ankunftsreihenfolge: keine
   versteckt die anderen, jede gibt ihren Teil zur Quote. */
Q.lezioniDiArgomento = function (chiave) {
  return Q.LEZIONI.filter(function (l) { return l.argomento === chiave && !Q.lezioneNascosta(l.titolo); });
};

/* Ein vor langer Zeit von Hand markiertes Thema läuft nach sechs
   Monaten von allein ab; das durch Quote fertige nicht: es bleibt,
   solange die Arbeit da ist. */
Q.SECHSMONATE = 183 * 24 * 3600 * 1000;
Q.isFatto = function (chiave) {
  if (Q.quotaRaggiunta(chiave)) return true;
  var v = Q.stato.lezioniViste[chiave];
  if (!v) return false;
  var ts = typeof v === "number" ? v : parseInt(v, 10);
  return (Date.now() - ts) < Q.SECHSMONATE;
};
Q.dataFatto = function (chiave) {
  if (Q.quotaRaggiunta(chiave)) {
    Q.stato.quotaFatto = Q.stato.quotaFatto || {};
    if (!Q.stato.quotaFatto[chiave]) { Q.stato.quotaFatto[chiave] = Date.now(); Q.speichereZustand(); }
    return new Date(Q.stato.quotaFatto[chiave]).toLocaleDateString("de-DE");
  }
  var v = Q.stato.lezioniViste[chiave];
  if (!v) return "";
  return new Date(typeof v === "number" ? v : parseInt(v, 10)).toLocaleDateString("de-DE");
};

Q.viewPfad = function () {
  var tot = Object.keys(Q.stato.carte).length;

  var keinStore = Q.storageOK ? "" :
    '<div class="notice"><b>Achtung:</b> ' + Q.i("die Fortschritte hier gehen verloren: sichere eine Kopie in <b>Werkzeuge</b> und lege sie bei der Rückkehr wieder ab.") + "</div>";
  var keineLektionen = Q.LEZIONI.length ? "" :
    '<div class="notice"><b>' + Q.i("Keine Lektionsdatei gefunden.") + '</b> Der Ordner <b>lektionen/</b> muss neben der index.html liegen und Dateien namens lektion-01.js, lektion-02.js, … enthalten. ' +
    Q.i("Oder ziehe die Lektionsdateien hierher: sie bleiben in deinen Fortschritten.") +
    (Q.diagnostica.length ? '<span class="hint">Versuchsdetails: ' + Q.esc(Q.diagnostica.join(" · ")) + "</span>" : "") +
    "</div>";

  var hinweis = "";
  if (Q._hinweis) {
    hinweis = '<div class="notice ok">' + Q.esc(Q._hinweis) + "</div>";
    Q._hinweis = "";
  }

  var willkommen = "";
  if (!tot) {
    willkommen = '<div class="card"><h3>Willkommen</h3>' +
      '<div class="session-lesson"><b>1.</b> ' + Q.i("Klicke ein Thema, um den Block für den Tutor zu kopieren.") + "</div>" +
      '<div class="session-lesson"><b>2.</b> ' + Q.i("Füge die Lektion des Tutors in <b>Werkzeuge</b> ein und drücke <b>Lektion importieren</b>.") + "</div>" +
      '<div class="session-lesson"><b>3.</b> ' + Q.i("Jeden Tag: <b>Wiederholen</b>.") + "</div>" +
      "</div>";
  }

  var html = hinweis + keinStore + keineLektionen + willkommen;

  /* Der Lernpfad ist ein richtiges Buch: Einband aus Leder mit
     eingeprägter Zierrahmen, zwei Seiten mit der Falte in der
     Mitte, die gestapelten Blattränder unten, Kolumnentitel oben
     und die Kustode unten. Die Themenwelten sind die Lesebänder:
     sie stehen über den Einband hinaus, tragen den V-Schnitt unten
     und den Schimmer des Stoffs; das gewählte Band hängt tiefer
     und färbt sich. Links das Verzeichnis der Welt, rechts das
     aufgeklappte Kapitel; solange nichts gewählt ist, steht rechts
     das Exlibris. Kein Titel darüber: die Bänder selbst sagen, was
     das Buch enthält. */
  var griffe = "";
  Q.CATEGORIE.forEach(function (c2) {
    var aktiv = c2.id === Q.pfadTab();
    var n = Q.PERCORSO.filter(function (r) { return r.cat === c2.id; }).length;
    griffe += '<button type="button" role="tab" aria-selected="' + aktiv + '" data-tip="' + Q.esc(c2.titel) + '"' +
      ' onclick="Q.waehlePfadTab(\'' + c2.id + '\')"' +
      ' style="display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;' +
      'font-family:inherit;font-weight:600;font-size:16px;text-align:center;width:126px;height:150px;box-sizing:border-box;' +
      'padding:' + (aktiv ? "32px 10px 44px" : "15px 8px 56px") + ';cursor:pointer;border:none;' +
      'margin-top:' + (aktiv ? "-42px" : "-32px") + ';align-self:flex-start;' +
      'position:relative;z-index:2;' +
      'clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - 13px),0 100%);' +
      'background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,0) 16%,rgba(0,0,0,0) 72%,rgba(0,0,0,.18)),' +
      'linear-gradient(90deg,rgba(0,0,0,.20),rgba(255,255,255,.10) 22%,rgba(0,0,0,0) 45%,rgba(0,0,0,0) 60%,rgba(255,255,255,.10) 80%,rgba(0,0,0,.20)),' + (aktiv ? "var(--accent)" : "var(--card)") + ';"' +
      'color:' + (aktiv ? "var(--accent-ink)" : "var(--ink)") + ';">' +
      '<svg viewBox="0 0 18 8" aria-hidden="true" style="position:absolute;top:0;left:50%;transform:translateX(-50%);width:18px;height:8px;pointer-events:none"><path d="M0 0 H18 L9 8 Z" fill="var(--bg)"/></svg>' +
      '<span style="display:inline-flex;width:16px;height:16px">' + (c2.icona || "") + "</span>" +
      '<span style="line-height:1.2">' + Q.esc(c2.titel) + "</span>" +
      '<span style="font-size:11px;font-weight:400;padding:1px 8px;border-radius:999px;' +
      'background:' + (aktiv ? "var(--accent-ink)" : "var(--line)") + ";color:" + (aktiv ? "var(--accent)" : "var(--ink)") + ';">' + n + "</span></button>";
  });

  var renderThemen = function (liste) {
    var h = "";
    liste.forEach(function (r, i) {
      var ls = Q.lezioniDiArgomento(r.chiave);
      var fertig = Q.isFatto(r.chiave);
      var cls = ls.length ? (fertig ? "done" : "has") : "";
      var badge = fertig ? '<span class="badge">fertig</span>'
                  : (ls.length ? '<span class="badge gold">im Gange</span>' : '<span class="badge grey">zu machen</span>');
      var fre = ls.length ? '<span class="freccia">' + (Q.ui().aperta === r.chiave ? "▾" : "▸") + "</span>" : "";
      /* Nummer, Pfeil und auch der Platz zwischen ihnen öffnen die
         Lektionen: der Klick liegt am Behälter, nicht an den Stücken */
      var num = '<span class="num">' + (i + 1) + "</span>";
      var meta = "";
      if (ls.length) {
        var a = Q.accumulo(r.chiave);
        var rip = ls.reduce(function (n, x) { return n + Q.ripassatePerLektion(x.titolo); }, 0);
        var echte = ls.filter(function (x) { return !Q.lezioneEsempio(x); });
        meta = '<br><span style="color:var(--muted);font-size:12.5px">';
        if (echte.length === 1 && !Q.stessoTitolo(echte[0].titolo, r.titolo)) meta += Q.esc(echte[0].titolo) + " · ";
        else if (echte.length > 1) meta += echte.length + " Lektionen · ";
        if (fertig) {
          meta += a.parole + " Wörter · " + a.regole + " Regeln · " + a.esercizi + " Übungen";
        } else {
          meta += "Quote: " + a.parole + "/" + Q.QUOTA.parole + " Wörter · " +
            a.regole + "/" + Q.QUOTA.regole + " Regeln · " +
            a.esercizi + "/" + Q.QUOTA.esercizi + " Übungen";
        }
        if (rip) meta += " · " + rip + (rip === 1 ? "mal wiederholt" : "mal wiederholt");
        meta += "</span>";
      }
      h += '<div class="roadmap-item ' + cls + '"><div class="numwrap' + (ls.length ?
        ' cliccabile" data-tip="Lektionen darunter öffnen" onclick="Q.toggleApri(\'' + Q.esc(r.chiave) + '\')' : "") + '">' +
        num + fre + "</div>" +
        '<div class="t"><b class="lezione-link" data-tip="Diese Lektion mit dem Tutor machen" onclick="Q.kopiereLektion(\'' + Q.esc(r.chiave) + '\', this)">' + Q.esc(r.titolo) + "</b>" + meta + "</div>" + badge + "</div>";
    });
    return h;
  };

  /* Die Themenwelten hängen an den Bändern oben; hier nur der
     Inhalt der gewählten Welt. */

  var cat = Q.CATEGORIE.filter(function (c) { return c.id === Q.pfadTab(); })[0] || Q.CATEGORIE[0];
  var themen = Q.PERCORSO.filter(function (r) { return r.cat === cat.id; });
  var gruppi = Q.gruppiDi(cat.id);
  var espandi = "";
  if (gruppi) {
    espandi = '<button class="btn' + (Q.tuttiGruppiAperti(cat.id) ? "" : " ghost") + '" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.espandiGruppi(\'' + cat.id + '\')">Alles aufklappen</button>';
  }

  /* Linke Seite: das Verzeichnis der aufgeklappten Welt. */
  var linke = '<div class="foglio foglio-sin">' +
    '<div class="testatina"><i></i><span>Notizbuch · Lernpfad</span><i></i></div>' +
    '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 10px">' +
    '<p class="cat-sub" style="margin:0;flex:1 1 220px">' + Q.esc(cat.sotto) + "</p>" +
    espandi + "</div>" +
    (cat.literatur ? '<p class="cat-sub" style="margin:-4px 0 10px;font-size:12.5px;opacity:.85"><b>Literatur:</b> ' + Q.esc(cat.literatur).replace(/\|/g, " · ") + "</p>" : "");
  if (gruppi) {
    gruppi.forEach(function (g) {
      var drin = themen.filter(function (r) { return r.gruppo === g.id; });
      if (!drin.length) return;
      var gAp = Q.gruppoAperto(g.id);
      linke += '<h5 class="grp-h" onclick="Q.toggleGruppo(\'' + g.id + '\')">' + Q.esc(g.titolo) +
        '<span class="cat-n">' + drin.length + '</span><span class="cat-fre">' + (gAp ? "▾" : "▸") + "</span></h5>";
      if (gAp) linke += renderThemen(drin);
    });
  } else {
    linke += renderThemen(themen);
  }
  linke += '<div class="filo-pagina"><i></i><span>❦</span><i></i></div></div>';

  /* Rechte Seite: das aufgeklappte Kapitel, mit Kapiteltitel
     (zentriert, mit Fleuron darunter); solange nichts gewählt ist,
     hält das Exlibris den Platz. */
  var gewaehlt = null;
  themen.forEach(function (r) { if (r.chiave === Q.ui().aperta) gewaehlt = r; });
  var rechte = '<div class="foglio foglio-des">' +
    '<div class="testatina"><i></i><span>' + Q.esc(gewaehlt ? gewaehlt.titolo : cat.titel) + "</span><i></i></div>";
  if (gewaehlt) {
    var ls = Q.lezioniDiArgomento(gewaehlt.chiave);
    rechte += '<div class="capo"><h4>' + Q.esc(gewaehlt.titolo) + '</h4><div class="capo-filo">❦</div></div>';
    ls.forEach(function (x, ord) { rechte += Q.lektionKoerper(x, gewaehlt.chiave, ls.length > 1, ord); });
    if (!ls.length) rechte += '<p class="hint" style="margin:6px 0 0">Für dieses Thema ist noch keine Lektion importiert.</p>';
  } else {
    rechte += '<div class="tassello"><div class="tassello-orn">❦</div><b>Notizbuch</b>' +
      '<p class="hint" style="margin:8px 0 0">' + Q.i("Klicke links auf eine Lektion, um ihren Inhalt hier zu sehen.") + "</p></div>";
  }
  rechte += '<div class="filo-pagina"><i></i><span>❦</span><i></i></div></div>';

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
    ".cervo{flex:0 0 10px;background:linear-gradient(180deg,rgba(0,0,0,.26),rgba(0,0,0,.07) 45%,rgba(0,0,0,.07) 55%,rgba(0,0,0,.26))}" +
    ".foglio-sin::after,.foglio-des::before{display:none}" +
    ".foglio{padding:14px 14px 18px}" +
    "}";

  html += "<style>" + css + "</style>";
  html += '<div class="card">';
  html += Q.LEZIONI.length ? "" : '<p class="hint">' + Q.i("Die hinzugefügten Lektionen erscheinen im Buch, unter ihren Themen.") + "</p>";
  html += '<div class="libro"><div class="libro-quaderno">' +
    '<div role="tablist" style="display:flex;gap:6px;align-items:flex-start;flex-wrap:wrap;row-gap:30px;padding:0 12px">' + griffe + "</div>" +
    '<div class="libro-fogli">' + linke + '<div class="cervo" aria-hidden="true"></div>' + rechte + "</div>" +
    "</div></div>";
  return html + "</div>";
};

/* Die Lektion in einer Seite ganz für sich: sauber, zum Lesen oder
   zum Drucken, in einem eigenen Tab. */
Q.lektionNeueSeite = function (chiave, ordnung) {
  var ls = Q.lezioniDiArgomento(chiave);
  var l = ls.length ? ls[ordnung || 0] : Q.lezionePerArgomento(chiave);
  if (!l || typeof window.open !== "function") return;
  var w = window.open("", "_blank");
  if (!w) return;
  var arg = "";
  for (var i = 0; i < Q.PERCORSO.length; i++) if (Q.PERCORSO[i].chiave === chiave) { arg = Q.PERCORSO[i].titolo; break; }
  var pb = function (t, rat) {
    return '<button class="parla" data-tip="' + Q.esc(rat || "Anhören") + '" data-p="' + Q.esc(t) + '" onclick="qt(this)">&#128266;</button>';
  };
  var h = '<!doctype html><html lang="de"><head><meta charset="utf-8"><title>' + Q.esc(l.titolo) + '</title><style>' + Q.temaRadice() +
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
    "<h1>" + Q.esc(l.titolo) + '</h1><p class="meta">' + Q.esc(arg) + "</p>";
  if (l.grammatica && l.grammatica.length) {
    h += "<h2>Grammatik</h2>";
    l.grammatica.forEach(function (g) {
      h += '<div class="grammar-item"><b>' + Q.esc(g.titolo) + '</b><div class="example">' + pb(g.regola, "Regel anhören") + Q.i(Q.esc(g.regola)) +
        (g.esempio ? "</div><div>" + pb(g.esempio, "Beispiel anhören") + Q.i(Q.esc(g.esempio)) : "") + "</div></div>";
    });
  }
  if (l.vocabolario && l.vocabolario.length) {
    h += "<h2>Wortschatz</h2>";
    l.vocabolario.forEach(function (v) {
      h += '<div class="vocab-row"><span class="it">' + pb(v.it, "Wort anhören") + Q.esc(v.it) +
        '</span><span class="testo"><span class="def">' + pb(v.def || v.en, "Definition anhören") + Q.i(Q.esc(v.def || v.en)) + "</span>" +
        (v.nota ? '<span class="note">' + Q.esc(v.nota) + "</span>" : "") + "</span></div>";
    });
  }
  var esercizi = (l.esercizi || []).filter(function (e) { return e.tipo === "scelta"; });
  if (esercizi.length) {
    h += "<h2>Übungen</h2>" + '<p class="escount" id="escount">Gelöst 0 von ' + esercizi.length + "</p>";
    esercizi.forEach(function (e, ei) {
      var detto = Q.dettoPuro(e.domanda);
      h += '<div class="ex"><div class="q">' + pb(detto, "Satz anhören") + (e.html ? e.domanda : Q.esc(e.domanda)) + "</div>" +
        '<div class="ops">' + Q.mische((e.opzioni || []).slice()).map(function (o) {
          return '<button type="button" class="op"' + (o === e.risposta ? ' data-giusta="1"' : "") + ' onclick="qp(this)">' + Q.esc(o) + "</button>";
        }).join("") + "</div></div>";
    });
  }
  h += "<scr" + "ipt>" +
    "var ok=0,tot=" + esercizi.length + ";" +
    "function qp(b){var ex=b.closest('.ex');if(!ex||ex.dataset.fatto)return;" +
    "if(b.dataset.giusta){ex.dataset.fatto='1';b.classList.add('giusta');" +
    "Array.prototype.forEach.call(ex.querySelectorAll('.op'),function(o){o.disabled=true;if(o!==b)o.classList.add('spenta');});" +
    "ok++;document.getElementById('escount').textContent='Gelöst '+ok+' von '+tot+(ok===tot?' \\u2014 alle richtig.':'');}" +
    "else{b.classList.add('sbagliata');setTimeout(function(){b.classList.remove('sbagliata');},900);}}" +
    "function qt(b){try{var u=new SpeechSynthesisUtterance(b.dataset.p);u.lang='de-DE';speechSynthesis.speak(u);}catch(e){}}" +
    "</scr" + "ipt>" +
    "</body></html>";
  w.document.write(h);
  w.document.close();
};

/* Der Sprung: sanft zur gewählten Sektion der Lektion. */
Q.springeZu = function (id) {
  var el = (typeof document !== "undefined") ? document.getElementById(id) : null;
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

Q.lektionKoerper = function (l, chiave, mehrfach, ordnung) {
  var sektion = String(chiave || "x").replace(/[^a-zA-Z0-9]+/g, "-") + "-" + (ordnung || 0);
  var spring = function (ziel, ikon, text) {
    return '<button class="btn ghost" style="font-size:12px;padding:3px 10px;margin:0;display:inline-flex;align-items:center;gap:6px" onclick="Q.springeZu(\'' + ziel + '\')">' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ikon + "</svg>" + text + "</button>";
  };
  var spruenge = '<div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0 0 6px">' +
    '<span style="color:var(--muted);font-size:12.5px">Zu:</span>' +
    (l.grammatica && l.grammatica.length ? spring("lp-g-" + sektion, '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>', "Grammatik") : "") +
    (l.vocabolario && l.vocabolario.length ? spring("lp-w-" + sektion, '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6"/>', "Wortschatz") : "") +
    ((l.esercizi || []).some(function (e) { return e.tipo === "scelta" && !Q.esercizioNascosto(e.domanda); })
      ? spring("lp-u-" + sektion, '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>', "Übungen") : "") +
    "</div>";
  var h = '<div style="padding:10px 0">' +
    (mehrfach ? '<p style="font-weight:700;margin:8px 0 2px">' + Q.esc(l.titolo) + "</p>" : "") +
    '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:space-between;margin-bottom:2px">' + spruenge +
    '<button class="btn ghost" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.lektionNeueSeite(\'' + Q.esc(chiave) + '\', ' + (ordnung || 0) + ')">In einer neuen Seite öffnen</button></div>';
  if (l.grammatica && l.grammatica.length) {
    h += '<h4 id="lp-g-' + sektion + '" style="font-family:var(--schrift-h, Georgia, serif);margin:10px 0 4px">Grammatik</h4>';
    l.grammatica.forEach(function (g) {
      h += '<div class="grammar-item"><b>' + Q.esc(g.titolo) + "</b>" +
        '<div class="rule">' + Q.sprechknoten(g.regola, "Regel anhören") + Q.i(Q.esc(g.regola)) + "</div>" +
        (g.esempio ? '<div class="example">' + Q.sprechknoten(g.esempio, "Beispiel anhören") + Q.i(Q.esc(g.esempio)) + "</div>" : "") + "</div>";
    });
  }
  if (l.vocabolario && l.vocabolario.length) {
    h += '<h4 id="lp-w-' + sektion + '" style="font-family:var(--schrift-h, Georgia, serif);margin:10px 0 4px">Wortschatz</h4>';
    l.vocabolario.forEach(function (v) {
      h += '<div class="vocab-row"><span class="it">' + Q.sprechknoten(v.it, "Wort anhören") + Q.esc(v.it) +
        '</span><span class="testo"><span class="def">' + Q.sprechknoten(v.def || v.en, "Definition anhören") + Q.i(Q.esc(v.def || v.en)) + "</span>" +
        (v.nota ? '<span class="note">' + Q.esc(v.nota) + "</span>" : "") + "</span></div>";
    });
  }
  var numWahlen = (l.esercizi || []).filter(function (e) { return e.tipo === "scelta" && !Q.esercizioNascosto(e.domanda); }).length;
  if (numWahlen) h += '<h4 id="lp-u-' + sektion + '" style="font-family:var(--schrift-h, Georgia, serif);margin:12px 0 4px">Übungen (' + numWahlen + ")</h4>" + Q.lektionUebungen(l, chiave);
  var a = Q.accumulo(chiave);
  h += '<p class="hint">Quote des Themas: ' + a.parole + "/" + Q.QUOTA.parole + " Wörter · " +
    a.regole + "/" + Q.QUOTA.regole + " Regeln · " + a.esercizi + "/" + Q.QUOTA.esercizi + " Übungen" +
    (Q.isFatto(chiave) ? " — erreicht." : ".") + "</p>";
  var m = Q.mancaAllaQuota(chiave), esFehlen = [];
  if (m.parole) esFehlen.push(m.parole + (m.parole === 1 ? " Wort" : " Wörter"));
  if (m.regole) esFehlen.push(m.regole + (m.regole === 1 ? " Regel" : " Regeln"));
  if (m.esercizi) esFehlen.push(m.esercizi + (m.esercizi === 1 ? " Übung" : " Übungen"));
  if (esFehlen.length) {
    h += '<p class="hint">Es fehlen noch: ' + esFehlen.join(", ") +
      ". Auch eine leichte Lektion gibt ihren Teil dazu.</p>";
  }
  if (Q.isFatto(chiave)) h += '<p class="hint">Thema fertig' + (Q.dataFatto(chiave) ? " am " + Q.esc(Q.dataFatto(chiave)) : "") +
    ": es bleibt fertig, solange die Arbeit da ist, die es getan hat.</p>";
  var argLektion = encodeURIComponent(l.titolo).replace(/'/g, "\\'");
  h += '<button class="btn ghost" style="margin-top:10px" onclick="Q.loescheLektion(\'' + argLektion + '\')">Diese Lektion löschen</button>' +
    '<p class="hint" style="margin-top:4px">Falls der Tutor danebengegriffen hat: die Lektion verlässt die Fortschritte mit allem, was sie geschaffen hat. Das danach gemachte Backup enthält sie nicht mehr.</p>';
  return h + "</div>";
};

/* Die Übungen innerhalb der Lektion: sie werden hier beantwortet,
   in zufälliger Ordnung, mit den falschen aus dem Vorrat. Sind
   alle richtig, ist die Lektion in Ordnung; das Thema wird fertig,
   wenn die Quote der Arbeit voll ist. */
Q.lektionUebungen = function (l, chiave) {
  var es = (l.esercizi || []).filter(function (e) { return e.tipo === "scelta" && !Q.esercizioNascosto(e.domanda); });
  if (!Q._lezEx || Q._lezEx.chiave !== chiave || Q._lezEx.n !== es.length) {
    Q._lezEx = { chiave: chiave, n: es.length,
      ordnung: Q.mische(es.map(function (_, i) { return i; })),
      opz: es.map(function (e) { return Q.uebungsoptionen(e); }),
      giuste: es.map(function (e) { return e.risposta; }),
      geloest: {}, falsch: {} };
  }
  var s = Q._lezEx, gel = Object.keys(s.geloest).length;
  var h = '<p class="hint" style="margin:2px 0 6px">Gelöst ' + gel + " von " + es.length + (gel === es.length ? " — alle richtig." : "") + "</p>";
  s.ordnung.forEach(function (i) {
    var e = es[i];
    h += '<div class="grammar-item"><div class="rule">' + Q.sprechknoten(Q.dettoPuro(e.domanda), "Satz anhören") + (e.html ? e.domanda : Q.esc(e.domanda)) + "</div>" +
      '<div class="ex-mini">' + s.opz[i].map(function (o, k) {
        var cl = "";
        if (s.geloest[i]) cl = o === e.risposta ? "giusta" : "spenta";
        else if (s.falsch[i] === k) cl = "sbagliata";
        return "<span" + (cl ? ' class="' + cl + '"' : "") + ' onclick="Q.antwortLektionUebung(' + i + "," + k + ')" style="cursor:pointer">' + Q.esc(o) + "</span>";
      }).join("") + "</div></div>";
  });
  if (gel === es.length) {
    h += '<p class="hint">Alle richtig: diese Lektion ist in Ordnung.</p>';
  }
  return h;
};

Q.antwortLektionUebung = function (i, k) {
  var s = Q._lezEx;
  if (!s || !s.opz[i] || s.geloest[i]) return;
  if (s.opz[i][k] === s.giuste[i]) {
    s.geloest[i] = true;
    delete s.falsch[i];
  } else {
    s.falsch[i] = k;
  }
  Q.render();
};

/* ---------- Wiederholen: fällige Karten + Übungen mit Wahl ---------- */
Q._sess = null; Q._aufdeck = false;

/* ---------- Ausschlüsse: der innere Verschluss von „Löschen“.
   Keine Oberfläche: wer gelöscht ist, bleibt gelöscht, auch wenn
   die Lektion über einen Neuimport oder eine Kapseldatei
   zurückkommt. ---------- */
Q.lezioneNascosta = function (titolo) {
  return !!(Q.stato.nascosti && Q.stato.nascosti.lezioni && Q.stato.nascosti.lezioni[titolo]);
};

/* Die Beispiele zeigen, wie eine Lektion aussieht, aber sie
   nähren das Lernen nicht: keine Karten, keine Übungen, keine
   Quote. */
Q.lezioneEsempio = function (l) {
  return !l || !!l.esempio || /^Beispiel:/.test(l.titolo || "");
};

Q.esercizioNascosto = function (domanda) {
  return !!(Q.stato.nascosti && Q.stato.nascosti.esercizi && Q.stato.nascosti.esercizi[domanda]);
};

Q.cartaNascosta = function (c) {
  var k = (c && c.it) + "|" + ((c && c.lezione) || "");
  return !!(Q.stato.nascosti && Q.stato.nascosti.carte && Q.stato.nascosti.carte[k]);
};

/* Löschen ist endgültig: die Bestätigung ist das einzige Netz.
   Die Karte verlässt die Fortschritte und den Korpus der
   angenommenen Lektionen; der Ausschluss bleibt nur als
   Verschluss, damit die Lektion nicht aus einem Neuimport oder
   einer Kapseldatei zurückspunkte. */
Q.loescheKarte = function () {
  var s = Q._sess;
  if (!s || !s.warteschlange[s.idx] || s.warteschlange[s.idx].tipo !== "karte") return;
  var c = s.warteschlange[s.idx].c;
  if (!confirm("Die Karte „" + c.it + "“ löschen? Für immer.")) return;
  delete Q.stato.carte[Q.normalizza(c.it) + "||" + Q.normalizza(c.def)];
  Q.stato.nascosti.carte[(c.it || "") + "|" + (c.lezione || "")] = true;
  Object.keys(Q.stato.lezioniAdottate || {}).forEach(function (id) {
    var l = Q.stato.lezioniAdottate[id];
    if (l && l.vocabolario) l.vocabolario = l.vocabolario.filter(function (v) {
      return !v || !(v.it === c.it && (v.def || v.en) === c.def);
    });
  });
  Q.speichereZustand();
  s.warteschlange.splice(s.idx, 1);
  if (s.idx >= s.warteschlange.length) s.idx = s.warteschlange.length;
  /* die nächste Karte startet sauber, ohne die Antwort der
     entfernten */
  s.fatto = false; s.scelta = -1; Q._aufdeck = false;
  Q.render();
};

/* Löschen ist endgültig: Bestätigung, dann verlässt die Übung den
   Korpus der angenommenen Lektionen und verliert ihre Fortschritte;
   der Ausschluss bleibt als Verschluss gegen den Neuimport der
   Lektion. */
Q.loescheUebung = function () {
  var s = Q._sess;
  if (!s || !s.warteschlange[s.idx] || s.warteschlange[s.idx].tipo !== "ex") return;
  var ex = s.warteschlange[s.idx].ex;
  if (!confirm("Diese Übung löschen? Für immer.")) return;
  Q.stato.nascosti.esercizi[ex.domanda || ""] = true;
  delete Q.stato.esercizi[ex.domanda];
  Object.keys(Q.stato.lezioniAdottate || {}).forEach(function (id) {
    var l = Q.stato.lezioniAdottate[id];
    if (l && l.esercizi) l.esercizi = l.esercizi.filter(function (e) { return !e || e.domanda !== ex.domanda; });
  });
  Q.speichereZustand();
  s.warteschlange.splice(s.idx, 1);
  if (s.idx >= s.warteschlange.length) s.idx = s.warteschlange.length;
  s.fatto = false; s.scelta = -1; Q._aufdeck = false;
  Q.render();
};

/* Löscht die Lektion aus den Fortschritten, mit den Karten und
   Übungen, die sie geschaffen hat. Der Titel kommt kodiert an
   (der Apostroph würde das onclick zerbrechen). Ist es eine
   Lektion aus dem Ordner (von hier nicht umschreibbar), hält der
   Ausschluss allein sie für immer draußen. */
Q.loescheLektion = function (titoloKod) {
  var titolo;
  try { titolo = decodeURIComponent(titoloKod); } catch (e) { titolo = titoloKod; }
  var l = null;
  Q.LEZIONI.forEach(function (x) { if (x.titolo === titolo) l = x; });
  if (!l) return;
  if (!confirm("„" + l.titolo + "“ mit ihren Karten löschen? Für immer.")) return;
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
  Q.speichereZustand();
  Q.assorbiLektionen();
  Q.render();
};

Q.mische = function (arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
};

/* Nur Grammatikübungen: den Wortschatz trainieren die Karten.
   Das freie Schreiben macht der Tutor. */
/* Die Optionen einer Auswahlübung: die richtige Antwort plus 4
   falsche, zufällig aus dem Vorrat gezogen (oder aus den festen
   Optionen der alten Lektionen). Ordnung bei jedem Aufruf
   gemischt: wer sie benutzt, bewahrt sie in der Sitzung auf, um
   sie nicht bei jedem Neuaufbau neu zu werfen. */
Q.uebungsoptionen = function (e) {
  var giusta = e.risposta;
  var brutte = (e.pool && e.pool.length ? e.pool : (e.opzioni || []).filter(function (o) { return o && o !== giusta; }));
  brutte = Q.mische(brutte.filter(function (o, i, a) { return o && o !== giusta && a.indexOf(o) === i; })).slice(0, 4);
  return Q.mische([giusta].concat(brutte));
};

/* Alle Auswahlübungen aller Lektionen: die Regeln sind für alle
   dieselben (Ausschlüsse, Kalender, gültige Optionen). Dass eine
   Übung nicht reiner Wortschatz ist, entscheidet der Tutor, wenn
   er sie schreibt, nicht ein Filter hier. */
Q.alleUebungen = function () {
  var out = [];
  Q.LEZIONI.forEach(function (l) {
    if (Q.lezioneNascosta(l.titolo) || Q.lezioneEsempio(l)) return;
    (l.esercizi || []).forEach(function (e) {
      if (e.tipo === "scelta" && ((e.opzioni && e.opzioni.length > 1) || (e.pool && e.pool.length)) && !Q.esercizioNascosto(e.domanda) && Q.esercizioFaellig(e.domanda)) out.push({ tipo: "ex", ex: e, lezione: l.titolo });
    });
  });
  return out;
};

Q.uebungenBereit = function () {
  return Math.min(12, Q.alleUebungen().length);
};

Q.baueWarteschlange = function (tipo) {
  var warteschlange = [];
  if (tipo !== "uebungen") {
    warteschlange = Q.mische(Q.carteScadenza().map(function (c) { return { tipo: "karte", c: c }; }));
  }
  if (tipo !== "karten") {
    warteschlange = Q.mische(Q.alleUebungen()).slice(0, 12);
  }
  return warteschlange;
};

/* Die Stimme des Browsers: die Wörter hört man, man liest sie
   nicht nur. Kein Server, kein Netz: es ist speechSynthesis, und
   wenn der Browser sie nicht hat, erscheint der Knopf nicht. */
Q.dettoPuro = function (t) {
  return String(t || "").replace(/<[^>]*>/g, " ").replace(/_{2,}/g, "\u2026").replace(/\s+/g, " ").trim();
};

Q.sprechknoten = function (testo, hinweis) {
  if (typeof window.speechSynthesis === "undefined") return "";
  return '<button class="parla" data-tip="' + Q.esc(hinweis || "Anhören") +
    '" data-parla="' + Q.esc(testo) + '" onclick="event.stopPropagation(); Q.sprichText(this)">&#128266;</button>';
};
/* Unter den deutschen Stimmen des Systems wählt man die beste:
   die Stimmen Natural, Enhanced oder Premium, wenn der Rechner
   sie hat. */
/* Die deutschen installierten Stimmen, und die in Werkzeuge
   gewählte; „Automatisch“ nimmt die beste: Natural, Enhanced
   oder Premium, wenn das System sie hat. */
Q.stimmenDeutsch = function () {
  if (typeof window.speechSynthesis === "undefined") return [];
  try { return speechSynthesis.getVoices().filter(function (x) { return /^de/i.test(x.lang); }); }
  catch (e) { return []; }
};
Q.stimme = function () {
  try { return localStorage.getItem("notizbuch-stimme") || ""; } catch (e) { return ""; }
};
Q.waehleStimme = function (id) {
  try {
    if (id) localStorage.setItem("notizbuch-stimme", id);
    else localStorage.removeItem("notizbuch-stimme");
  } catch (e) {}
  Q.render();
};
Q.waehleStimmeN = function (i) {
  if (i < 0) { Q.waehleStimme(""); return; }
  var v = Q.stimmenDeutsch()[i];
  if (v) Q.waehleStimme(v.voiceURI || v.name);
};
Q.deutscheStimme = function () {
  var v = Q.stimmenDeutsch();
  if (!v.length) return null;
  var gewuenscht = Q.stimme();
  if (gewuenscht) {
    var gefunden = v.filter(function (x) { return (x.voiceURI || x.name) === gewuenscht || x.name === gewuenscht; })[0];
    if (gefunden) return gefunden;
  }
  var schoene = v.filter(function (x) { return /natural|enhanced|premium/i.test(x.name); });
  return (schoene.length ? schoene : v)[0];
};
Q.sprich = function (testo) {
  if (typeof window.speechSynthesis === "undefined") return;
  try {
    /* nur die Zeichen wegnehmen, die das Vorlesen stören: die
       Umlaute bleiben, wie sie sind — sie sind Deutsch, nicht
       Schmücken. */
    testo = String(testo)
      .replace(/[«»„““”]/g, "'").replace(/[‘’]/g, "'")
      .replace(/[—–]/g, "-").replace(/…/g, "...");
    var u = new SpeechSynthesisUtterance(testo);
    u.lang = "de-DE";
    u.rate = 0.95;
    var v = Q.deutscheStimme();
    if (v) u.voice = v;
    /* Nie cancel, während das Modul synthetisiert: der generische
       Teil von speech-dispatcher stirbt mitten in piper und bleibt
       stumm, bis der Dämon neu startet. Klicks in Folge sprechen
       in der Warteschlange, einer nach dem anderen; über vier
       Wartende gehen die neuen verloren, die Warteschlange wächst
       ohnehin schneller als piper. */
    if ((Q._sprechWarteschlange || 0) < 4) {
      Q._sprechWarteschlange = (Q._sprechWarteschlange || 0) + 1;
      u.onend = u.onerror = function () { Q._sprechWarteschlange = Math.max(0, (Q._sprechWarteschlange || 1) - 1); };
      speechSynthesis.speak(u);
    }
  } catch (e) {}
};
/* Das echte Audio des Wiktionary, wenn das Wort es hat: man sucht
   einmal unter den Commons-Dateien und merkt sich die Adresse;
   sonst spricht die Stimme des Browsers. Die Sätze gehen direkt
   zur Stimme: das aufgenommene Audio ist für einzelne Wörter. */
Q.sucheAudio = function (wort, fertig) {
  var k = String(wort || "").toLowerCase();
  Q.stato.audio = Q.stato.audio || {};
  if (Q.stato.audio[k]) { fertig(Q.stato.audio[k]); return; }
  if (typeof fetch !== "function") { fertig(null); return; }
  var url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*" +
    "&generator=search&gsrlimit=10&gsrnamespace=6&gsrsearch=" +
    encodeURIComponent('filetype:audio "' + wort + '"') + "&prop=imageinfo&iiprop=url";
  fetch(url).then(function (r) { return r.json(); }).then(function (d) {
    var seiten = d && d.query && d.query.pages ? d.query.pages : {};
    var gute = [];
    Object.keys(seiten).forEach(function (x) {
      var p = seiten[x];
      var t = (p.title || "").toLowerCase();
      if (!p.imageinfo || !p.imageinfo[0] || !p.imageinfo[0].url) return;
      if (t.indexOf(wort.toLowerCase()) === -1) return;
      if (!/\.(ogg|oga|wav|mp3|flac)$/.test(p.imageinfo[0].url.toLowerCase())) return;
      gute.push(p.imageinfo[0].url);
    });
    gute.sort(function (x, y) {
      var g = function (u) { return u.toLowerCase().indexOf("/de-") !== -1 ? 0 : 1; };
      return g(x) - g(y);
    });
    if (gute.length) { Q.stato.audio[k] = gute[0]; Q.speichereZustand(); }
    fertig(gute.length ? gute[0] : null);
  }).catch(function () { fertig(null); });
};
Q.hoere = function (testo) {
  var t = (testo || "").trim();
  if (!t) return;
  var wortAllein = t.split(/\s+/).length === 1;
  if (!wortAllein || typeof window.Audio !== "function" || typeof fetch !== "function") { Q.sprich(t); return; }
  Q.sucheAudio(t, function (url) {
    if (!url) { Q.sprich(t); return; }
    try {
      var klang = new Audio(url);
      klang.play().catch(function () { Q.sprich(t); });
    } catch (e) { Q.sprich(t); }
  });
};
Q.sprichText = function (el) {
  var t = (el.getAttribute("data-parla") || "").trim();
  if (t) Q.hoere(t);
};

/* Die Kartenliste neben der Flashcard: nach Kategorie des
   Lernpfads unterteilt, durchblätterbar, klickbar zum Springen. */
Q.kartengruppe = function (c) {
  if (c.lessico) return "lessico";
  var cat = "sonst";
  Q.LEZIONI.forEach(function (l) {
    if (l.titolo !== c.lezione) return;
    Q.PERCORSO.forEach(function (r) { if (r.chiave === l.argomento) cat = r.cat; });
  });
  return cat;
};

Q.kartenListe = function (s) {
  var gruppi = {};
  s.warteschlange.forEach(function (it, i) {
    var g = Q.kartengruppe(it.c);
    (gruppi[g] = gruppi[g] || []).push({ i: i, c: it.c });
  });
  var ordnung = Q.CATEGORIE.map(function (c) { return c.id; }).concat(["lessico", "sonst"]);
  var html = '<div class="carte-side"><div class="carte-side-h">Die Karten</div><div class="carte-scroll">';
  ordnung.forEach(function (g) {
    if (!gruppi[g]) return;
    var titolo = "";
    Q.CATEGORIE.forEach(function (c) { if (c.id === g) titolo = c.titolo; });
    if (!titolo) titolo = g === "lessico" ? "Lexikon des Notizbuchs" : "Sonstiges";
    html += '<h5 class="grp-h">' + Q.esc(titolo) + '<span class="cat-n">' + gruppi[g].length + "</span></h5>" +
      '<div class="carte-gruppo">' + gruppi[g].map(function (x) {
        return '<button class="carta-riga' + (x.i === s.idx ? " corrente" : "") + '" onclick="Q.geheZuKarte(' + x.i + ')">' + Q.esc(x.c.it) + "</button>";
      }).join("") + "</div>";
  });
  return html + "</div></div>";
};

Q.geheZuKarte = function (i) {
  var s = Q._sess;
  if (!s || i < 0 || i >= s.warteschlange.length) return;
  s.idx = i; s.fatto = false; s.scelta = -1;
  Q._aufdeck = false;
  Q.render();
};

/* 5 Optionen, alles auf Deutsch: vom Wort zur Definition und
   zurück. Die Distraktoren rotieren und kommen nie in derselben
   Ordnung. */
Q.beginne = function (tipo) {
  var warteschlange = Q.baueWarteschlange(tipo);
  Q._sess = { warteschlange: warteschlange, idx: 0, giuste: 0, fatto: false, scelta: -1,
    /* Optionen einmal pro Sitzung gemischt: Antworten werfen sie
       nicht unter den Fingern neu */
    opz: warteschlange.map(function (it) { return it.tipo === "ex" ? Q.uebungsoptionen(it.ex) : null; }) };
  Q.render();
};

Q.annulla = function () { if (Q._antwortTimer) { clearTimeout(Q._antwortTimer); Q._antwortTimer = null; } Q._sess = null; Q._aufdeck = false; Q.render(); };

Q.viewWiederholen = function () {
  if (!Q._sess) {
    var nKarten = Q.carteScadenza().length;
    var nEx = Q.uebungenBereit();
    var mode = function (id, t, n, s1, sn) {
      return '<div class="mode' + (n ? "" : " vuota") + '" onclick="' + (n ? "Q.beginne('" + id + "')" : "") + '">' +
        "<h3>" + t + "</h3><span>" + n + " " + (n === 1 ? s1 : sn) + "</span></div>";
    };
    return '<div class="mode-grid">' +
      mode("karten", "Karten", nKarten, "bereit", "bereit") +
      mode("uebungen", "Übungen", nEx, "bereit", "bereit") +
      "</div>" +
      '<div class="studio-grid">' + Q.karteNotizen() + Q.karteGlossar() + "</div>";
  }
  var s = Q._sess;
  if (!s.warteschlange.length) {
    Q._sess = null;
    return '<div class="empty"><span class="big">&#127807;</span>' + Q.i("Nichts fällig.") + "</div>";
  }
  if (s.idx >= s.warteschlange.length) {
    var p = s.giuste + " / " + s.warteschlange.length;
    Q._sess = null;
    return '<div class="empty"><span class="big">' + (s.giuste === s.warteschlange.length ? "&#10003;" : "&#128218;") + "</span><b>" + p + "</b><br>" +
      '<button class="btn" onclick="Q.vai(\'wiederholen\')">Noch einmal</button></div>';
  }
  var item = s.warteschlange[s.idx];
  var von = item.tipo === "karte" ? (item.c.lezione || "") : (item.lezione || "");
  var html = '<div class="card" style="padding:12px 20px"><div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--muted)">' +
    '<button class="linklike" onclick="Q.annulla()">&larr; Zurück</button>' +
    "<span>" + (s.idx + 1) + " / " + s.warteschlange.length + "</span><span>" + Q.esc(von) + "</span></div></div>";
  if (item.tipo === "karte") {
    var c = item.c;
    html += '<div class="carte-wrap">' + Q.kartenListe(s) + '<div class="carte-studio">' +
      '<div class="flashcard" id="fc" onclick="Q.deckAuf()"><div class="front">' + Q.sprechknoten(c.it, "Wort anhören") + Q.esc(c.it) + "</div>" +
      (Q._aufdeck
        ? '<div class="back">' + Q.sprechknoten(c.def, "Definition anhören") + Q.i(Q.esc(c.def)) + "</div>" + (c.nota ? '<div class="cardnote">' + Q.esc(c.nota) + "</div>" : "")
        : "") +
      "</div>";
    if (Q._aufdeck) {
      html += '<div class="grades">' +
        '<button class="grade no" onclick="Q.bewerte(0)">&#10007;</button>' +
        '<button class="grade si" onclick="Q.bewerte(2)">&#10003;</button></div>' +
        '<button class="btn ghost" style="margin:10px 0 0" onclick="Q.sofortWeiter()">Weiter &rarr;</button>';
    }
    html += '<button class="linklike" style="font-size:12px;color:var(--muted)" onclick="Q.loescheKarte()">Die Karte löschen</button>';
    html += "</div></div>";
  } else {
    var ex = item.ex;
    /* Der Durchgang geht auch schriftlich weiter, wenn die
       Antwort falsch kommt: das Ergebnis muss in der Seite
       bleiben. */
    var e = Q.stato.esercizi[ex.domanda];
    var durchlaeufe = e ? (e.giuste || 0) : 0;
    var schriftlich = durchlaeufe >= 2 || (s.fatto && typeof s.geschriebenRichtig !== "undefined");
    html += '<div class="ex-q">' + (ex.html ? ex.domanda : Q.esc(ex.domanda)) + "</div>";
    if (schriftlich) {
      /* Produktion: zwei Durchgänge mit den Optionen, dann schreibt
         man die Antwort. Falsch, kehren die Optionen für einen
         Nachholversuch zurück: geschafft, ist die Übung gelernt,
         misslungen kehrt sie in den Pool zurück. */
      var opz = s.opz && s.opz[s.idx] ? s.opz[s.idx] : ex.opzioni;
      html += '<div class="ex-scritta">';
      if (s.fatto && s.geschriebenRichtig === false && !s.nachgeholt) {
        html += '<p class="esito no">Falsch: die Antwort war „' + Q.esc(ex.risposta) + "“. Versuch es noch einmal:</p>" +
          '<div class="choices">' + opz.map(function (o, i) {
            return '<label onclick="Q.antwortNachholen(' + i + ')">' + Q.esc(o) + "</label>";
          }).join("") + "</div>";
      } else if (s.fatto && s.nachgeholt !== undefined) {
        html += '<p class="esito ' + (s.nachgeholtRichtig ? "si" : "no") + '">' +
          (s.nachgeholtRichtig ? "Nachholen geschafft: „" + Q.esc(ex.risposta) + "“ — man sieht sie wieder in sechs Monaten."
                               : "Noch einmal falsch: die Übung kehrt in den Pool zurück.") + "</p>";
      } else if (s.fatto) {
        html += '<p class="esito si">Richtig: „' + Q.esc(ex.risposta) + "“</p>";
      } else {
        html += '<p class="hint">Diesmal ohne Optionen: schreib die Antwort.</p>' +
          '<input type="text" id="ex-geschrieben" autocomplete="off" placeholder="Schreib die Antwort"' +
          ' onkeydown="if (event.key === &quot;Enter&quot;) { event.preventDefault(); Q.antwortGeschrieben(); }">' +
          '<button class="btn" style="margin-top:8px" onclick="Q.antwortGeschrieben()">Bestätigen</button>';
      }
      html += "</div>";
    } else {
      var kl = "choices" + (s.fatto ? " lock" : "");
      var opzioni = s.opz && s.opz[s.idx] ? s.opz[s.idx] : ex.opzioni;
      html += '<div class="' + kl + '">' +
        opzioni.map(function (o, i) {
          var st = "";
          if (s.fatto) {
            if (o === ex.risposta) st = "scelta-si";
            else if (i === s.scelta) st = "scelta-no";
            else st = "scelta-off";
          }
          return '<label class="' + st + '" onclick="Q.antwortWahl(' + i + ')">' + Q.esc(o) + "</label>";
        }).join("") + "</div>";
    }
    html += '<div style="display:flex;align-items:center;gap:12px;margin:10px 0 0">' +
      (s.fatto ? '<button class="btn" onclick="Q.sofortWeiter()">Weiter &rarr;</button>' : "<span></span>") +
      '<button class="linklike" style="font-size:12px;color:var(--muted);margin-left:auto" onclick="Q.loescheUebung()">Die Übung löschen</button></div>';
    /* Die Lektion unter der Übung: auch vor der Antwort aufklappbar
       — man studiert, man macht keinen Zeittest. */
    var lez = null;
    Q.LEZIONI.forEach(function (l) { if (l.titolo === item.lezione) lez = l; });
    html += '<details class="ex-lezione" id="ex-lezione"' + (s.fatto ? " open" : "") + '><summary>Die Lektion</summary>';
    if (lez && lez.grammatica && lez.grammatica.length) {
      lez.grammatica.forEach(function (g) {
        html += '<div class="grammar-item"><b>' + Q.esc(g.titolo) + "</b>" +
          '<div class="rule">' + Q.i(Q.esc(g.regola)) + "</div>" +
          (g.esempio ? '<div class="example">' + Q.i(Q.esc(g.esempio)) + "</div>" : "") + "</div>";
      });
    } else {
      html += '<p class="hint">Diese Lektion hat keine Grammatiknotizen.</p>';
    }
    html += "</details>";
  }
  return html;
};

Q.deckAuf = function () { if (Q._sess && !Q._aufdeck) { Q._aufdeck = true; Q.render(); } };

Q.bewerte = function (g) {
  var s = Q._sess;
  if (!s || !Q._aufdeck || s.fatto) return;
  s.fatto = true;
  if (g) s.giuste++;
  var fc = document.getElementById("fc");
  if (fc) fc.classList.add(g ? "flash-si" : "flash-no");
  var item = s.warteschlange[s.idx];
  if (Q._antwortTimer) clearTimeout(Q._antwortTimer);
  Q._antwortTimer = setTimeout(function () {
    Q.valutaKarte(item.c, g);
    Q.toccaSerie();
    Q._aufdeck = false;
    Q.naechste();
  }, 200);
};

/* Die geschriebene Antwort vergleicht man gründlich: Groß- und
   Kleinschreibung, Leerzeichen, Satzzeichen und Umlaute zählen
   nicht — „ae“ ist „ä“, „ss“ ist „ß“. */
Q.normalisiereAntwort = function (t) {
  return String(t || "").toLowerCase().trim()
    .replace(/[.,;:!?«»„““”'’()]/g, "")
    .replace(/\s+/g, " ")
    .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss");
};

Q.antwortGeschrieben = function () {
  var s = Q._sess;
  if (!s || s.fatto) return;
  var feld = document.getElementById("ex-geschrieben");
  if (!feld || !feld.value.trim()) return;
  var ex = s.warteschlange[s.idx].ex;
  var korrekt = Q.normalisiereAntwort(feld.value) === Q.normalisiereAntwort(ex.risposta);
  s.fatto = true; s.geschriebenRichtig = korrekt;
  if (korrekt) {
    s.giuste++;
    Q.valutaUebung(ex.domanda, true);
  }
  Q.aufzeichnen(korrekt);
  Q.render();
  Q._antwortTimer = setTimeout(Q.nachAntwort, korrekt ? 1700 : 2700);
};

/* Das Nachholen: falsch die geschriebene Antwort, versucht man es
   noch einmal mit den Optionen. Richtig, ist die Übung gelernt
   und man sieht sie wieder in sechs Monaten; noch einmal falsch,
   kehrt sie in den Pool zurück und die Leiter startet wieder bei
   null. */
Q.antwortNachholen = function (i) {
  var s = Q._sess;
  if (!s || !s.fatto || s.geschriebenRichtig !== false || s.nachgeholt) return;
  var ex = s.warteschlange[s.idx].ex;
  var opz = s.opz && s.opz[s.idx] ? s.opz[s.idx] : ex.opzioni;
  var korrekt = !!opz[i] && opz[i] === ex.risposta;
  s.nachgeholt = true;
  s.nachgeholtRichtig = korrekt;
  if (korrekt) {
    s.giuste++;
    var e = Q.stato.esercizi[ex.domanda] || { giuste: 0 };
    e.giuste = Q.PASSI_ESERCIZI.length;
    e.scadenza = Q.aggiungiGiorni(Q.PASSI_ESERCIZI[Q.PASSI_ESERCIZI.length - 1]);
    Q.stato.esercizi[ex.domanda] = e;
    Q.speichereZustand();
  } else {
    Q.valutaUebung(ex.domanda, false);
  }
  Q.aufzeichnen(korrekt);
  Q.render();
  Q._antwortTimer = setTimeout(Q.nachAntwort, korrekt ? 1700 : 2700);
};

Q.antwortWahl = function (i) {
  var s = Q._sess;
  if (!s || s.fatto) return;
  var ex = s.warteschlange[s.idx].ex;
  /* Man wertet die Option, die in der Seite steht, nicht die an
     derselben Stelle der Tutorliste: die Optionen in der Sitzung
     sind gemischt und aus dem Vorrat gezogen. */
  var gezeigt = s.opz && s.opz[s.idx] ? s.opz[s.idx] : ex.opzioni;
  var korrekt = gezeigt[i] === ex.risposta;
  s.fatto = true; s.scelta = i;
  if (korrekt) s.giuste++;
  Q.aufzeichnen(korrekt);
  Q.valutaUebung(ex.domanda, korrekt);
  Q.render();
  /* Verlängerte Zeit, um die Antwort noch einmal zu sehen; und ist
     die Lektion unten offen, wiederholt sie sie in Ruhe: man geht
     weiter, wenn man sie schließt, mit dem Knopf Weiter, oder nach
     der Zeit, wenn sie geschlossen bleibt. */
  Q._antwortTimer = setTimeout(Q.nachAntwort, korrekt ? 1700 : 2700);
};

Q.nachAntwort = function () {
  var s = Q._sess;
  if (!s || !s.fatto) return;
  var d = document.getElementById("ex-lezione");
  if (d && d.open) { Q._antwortTimer = setTimeout(Q.nachAntwort, 600); return; }
  Q.naechste();
};

Q.aufzeichnen = function (korrekt) {
  Q.stato.tentativi.push({ tag: Q.oggi(), korrekt: korrekt });
  if (Q.stato.tentativi.length > 500) Q.stato.tentativi = Q.stato.tentativi.slice(-500);
  Q.toccaSerie();
  Q.speichereZustand();
};

Q.naechste = function () {
  var s = Q._sess;
  if (!s) return;
  s.idx++; s.fatto = false; s.scelta = -1;
  Q.render();
};

/* Der Knopf Weiter: man geht im selben Augenblick weiter, ohne
   die Zeit der Antwort zu warten. */
Q.sofortWeiter = function () {
  if (Q._antwortTimer) { clearTimeout(Q._antwortTimer); Q._antwortTimer = null; }
  if (Q._sess) Q.naechste();
};

/* ---------- Notizen und Lexikon: zwei Karten nebeneinander im
   Wiederholen ---------- */
Q.karteNotizen = function () {
  var gruppi = {};
  Q.LEZIONI.forEach(function (l) {
    var cat = "sonst";
    for (var i = 0; i < Q.PERCORSO.length; i++) {
      if (Q.PERCORSO[i].chiave === l.argomento) { cat = Q.PERCORSO[i].cat; break; }
    }
    (l.grammatica || []).forEach(function (g) { (gruppi[cat] = gruppi[cat] || []).push({ l: l, g: g }); });
  });
  var html = '<div class="card" id="karte-notizen"><h3 style="display:flex;align-items:baseline;gap:12px">Notizen ' +
    '<button class="btn' + (Q.tutteNoteAperte() ? "" : " ghost") + '" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.espandiNote()">Alles aufklappen</button></h3>' +
    '<div class="searchbox"><input type="text" placeholder="In den Notizen suchen…" oninput="Q.filterKarte(\'karte-notizen\', this.value)"></div>';
  var cats = Q.CATEGORIE.filter(function (c) { return gruppi[c.id]; });
  if (!cats.length) html += '<p class="hint">' + Q.i("Die Notizen kommen mit den Lektionen.") + "</p>";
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

Q.karteGlossar = function () {
  var gruppi = {};
  Q.lessicoVivo().forEach(function (e) {
    var buchstabe = Q.normalizza(e.parola).charAt(0).toUpperCase();
    if (!/[A-ZÄÖÜ]/.test(buchstabe)) buchstabe = "#";
    (gruppi[buchstabe] = gruppi[buchstabe] || []).push(e);
  });
  var html = '<div class="card" id="karte-glossar"><h3>Lexikon</h3>' +
    '<div class="searchbox"><input type="text" placeholder="Im Lexikon suchen…" oninput="Q.filterKarte(\'karte-glossar\', this.value)"></div>' +
    '<p class="hint">' + Q.i("Die Wörter deiner Lektionen: die Bedeutung beim Überfahren mit der Maus.") + "</p>";
  Object.keys(gruppi).sort().forEach(function (B) {
    html += '<div class="note-gruppo lessico-gruppo"><h4 class="lessico-lettera">' + B + '</h4><div class="lessico-parole">' +
      gruppi[B].map(function (e) {
        return '<span class="lessico note-item" data-significato="' + Q.significatoDi(e.parola) +
          '" data-q="' + Q.esc((e.parola + " " + e.significato).toLowerCase()) +
          '" onclick="Q.toccaLessico(this)">' + Q.esc(e.parola) + "</span>";
      }).join("") + "</div></div>";
  });
  return html + "</div>";
};

Q.filterKarte = function (id, q) {
  q = String(q).toLowerCase();
  var karte = document.getElementById(id);
  if (!karte) return;
  karte.querySelectorAll(".note-item").forEach(function (el) {
    el.style.display = (!q || el.getAttribute("data-q").indexOf(q) !== -1) ? "" : "none";
  });
  karte.querySelectorAll(".note-gruppo, .nota-blocco").forEach(function (gr) {
    var sichtbar = 0;
    gr.querySelectorAll(".note-item").forEach(function (el) { if (el.style.display !== "none") sichtbar++; });
    gr.style.display = (!q || sichtbar) ? "" : "none";
  });
  /* Während man sucht, öffnen sich die geschlossenen Kategorien
     von allein: keine unsichtbaren Treffer in einem zugeklappten
     Block. */
  karte.querySelectorAll(".nota-items").forEach(function (box) {
    box.style.display = (!q || Q.notaAperta(box.getAttribute("data-cat"))) ? "" : "none";
  });
};

/* ---------- Thema des Tages ----------
   Zufällig, aber stabil über den ganzen Tag: Grammatik auf 10%,
   Kultur, Wissenschaft und Lebendiges Deutsch auf 30%. Nur
   Themen, die noch nicht fertig sind. */
Q.themaDesTages = function () {
  var uebrig = Q.PERCORSO.filter(function (r) { return !Q.isFatto(r.chiave); });
  if (!uebrig.length) return null;
  var gewicht = { grammatik: 1, kultur: 3, wissenschaft: 3, lebendig: 3 };
  var g = Q.oggi(), h = 0;
  for (var i = 0; i < g.length; i++) h = (h * 31 + g.charCodeAt(i)) % 99991;
  var cats = Q.CATEGORIE.filter(function (c) {
    return uebrig.some(function (r) { return r.cat === c.id; });
  });
  var gesamt = cats.reduce(function (s, c) { return s + gewicht[c.id]; }, 0);
  var wahl = h % gesamt, ausgewaehlt = cats[cats.length - 1];
  for (var j = 0; j < cats.length; j++) {
    wahl -= gewicht[cats[j].id];
    if (wahl < 0) { ausgewaehlt = cats[j]; break; }
  }
  var drin = uebrig.filter(function (r) { return r.cat === ausgewaehlt.id; });
  return drin[h % drin.length].chiave;
};

Q.titelThema = function (chiave) {
  if (!chiave) return "";
  for (var i = 0; i < Q.PERCORSO.length; i++) {
    if (Q.PERCORSO[i].chiave === chiave) return Q.PERCORSO[i].titolo;
  }
  return chiave;
};

/* ---------- Tutor: den Block exportieren, die Lektion
   importieren ---------- */
Q._blocco = "";

/* Der ganze Titel des Themas, Untertitel mitgerechnet: der Schlüssel
   allein („fluesse-seen“) sagt dem Tutor nichts. */
Q.titelSchluessel = function (chiave) {
  var t = null;
  Q.PERCORSO.forEach(function (r) { if (r.chiave === chiave) t = r.titolo; });
  return t;
};

/* Ein Wort auf dem Lernpfad, das die Stufe wechselt; die Beschreibungen
   der Stufen stehen nur in den Werkzeugen, damit der Pfad schmal bleibt. */
Q.schwierigkeitWahl = function (kompakt) {
  var cur = Q.schwierigkeit();
  var t = '<div style="display:flex;gap:8px;flex-wrap:wrap">';
  Q.SCHWIERIGKEITEN.forEach(function (s) {
    var aktiv = s.id === cur;
    t += '<button type="button" onclick="Q.waehleSchwierigkeit(\'' + s.id + '\')" title="' + Q.esc(s.kurz) + '"' +
      ' style="' + (kompakt ? '' : 'flex:1 1 150px;') + 'cursor:pointer;font-family:inherit;text-align:' + (kompakt ? 'center' : 'left') + ';' +
      'border-radius:10px;padding:' + (kompakt ? '7px 16px' : '9px 13px') + ';' +
      'border:1.5px solid ' + (aktiv ? 'var(--accent)' : 'var(--line)') + ';' +
      'background:' + (aktiv ? 'var(--accent)' : 'var(--bg-soft)') + ';' +
      'color:' + (aktiv ? 'var(--accent-ink)' : 'var(--ink)') + ';font-weight:600;">' +
      '<span style="font-size:14.5px">' + s.nome + '</span>' +
      (kompakt ? '' : '<br><span style="font-size:11.5px;font-weight:400;opacity:.8">' + Q.esc(s.kurz) + '</span>') + '</button>';
  });
  return t + '</div>';
};

Q.tutorBlock = function (proChiave) {
  var fertige = Q.PERCORSO.filter(function (r) { return Q.isFatto(r.chiave); }).map(function (r) { return r.chiave; });
  var faellig = Q.carteScadenza(), schwaech = Q.carteDeboli();
  /* Die Zahl der Übungen wächst mit dem fertiggemachten Pfad: man
     startet mit 6, +1 pro vollendeten Thema, bis 18. */
  var nEx = Math.min(18, 6 + fertige.length);
  var letzte = Q.LEZIONI.filter(function (l) { return !Q.lezioneEsempio(l); }).slice(-3).map(function (l) { return l.titolo; });
  var zeilen = Q.tutorHeader().split("\n");
  zeilen.push("- Topics already completed on the learning path: " + (fertige.length ? fertige.join(", ") : "none yet"));
  if (proChiave) {
    zeilen.push("- Suggested topic for today: " + (Q.titelSchluessel(proChiave) || proChiave) + " (key: " + proChiave + ")");
    zeilen.push("- Align the whole lesson with this topic.");
    var acc = Q.accumulo(proChiave), mangel = Q.mancaAllaQuota(proChiave), mangeln = [];
    if (mangel.parole) mangeln.push(mangel.parole + " more vocabulary words");
    if (mangel.regole) mangeln.push(mangel.regole + " more grammar notes");
    if (mangel.esercizi) mangeln.push(mangel.esercizi + " more exercises for the pool");
    zeilen.push("- Progress so far on this topic: " + acc.lektionen + " lesson(s), " + acc.parole + "/" + Q.QUOTA.parole +
      " words, " + acc.regole + "/" + Q.QUOTA.regole + " grammar notes, " + acc.esercizi + "/" + Q.QUOTA.esercizi +
      " exercises in the pool. Every new lesson must ADD, not repeat.");
    zeilen.push("- What this topic still lacks to count as complete: " + (mangeln.length ?
      mangeln.join(", ") + ". Run the lesson as usual; only align the LESSON BLOCK with what is missing — more GRAMMAR entries if the grammar notes are short, more EXERCISES if the exercises are short — and do not pad the block with exercises just because they are easy to generate." :
      "nothing, the quota is full — go deeper or pick a new angle if the student keeps working on this topic."));
  } else {
    var wer = Q.themaDesTages();
    zeilen.push("- Suggested topic for today: " + (wer ? (Q.titelSchluessel(wer) || wer) + " (key: " + wer + ")" : "free choice — the learning path is complete, repeat and extend"));
  }
  var empfohlen = proChiave || Q.themaDesTages();
  var litCat = null;
  Q.PERCORSO.forEach(function (r) { if (r.chiave === empfohlen) litCat = r.cat; });
  var literatur = "";
  Q.CATEGORIE.forEach(function (c) { if (c.id === litCat && c.literatur) literatur = c.literatur; });
  if (literatur) zeilen.push("- Authoritative references for this field (academic German literature; treat them as the canon of this discipline and prefer them over generic web results when grounding the lesson): " + literatur.replace(/\|/g, "; "));
  zeilen.push("- All learning-path keys, by category: " + Q.CATEGORIE.map(function (cat) {
    return cat.id + " [" + Q.PERCORSO.filter(function (r) { return r.cat === cat.id; })
      .map(function (r) { return r.chiave; }).join(", ") + "]";
  }).join(" | "));
  zeilen.push("- Reviews due now: " + faellig.length + (faellig.length ? " (weave them naturally into the lesson: " +
    faellig.slice(0, 6).map(function (c) { return c.it; }).join("; ") + ")" : ""));
  zeilen.push("- Weakest words: " + (schwaech.length ? schwaech.map(function (c) { return c.it + " (" + (c.def || c.en) + ")"; }).join("; ") : "none recorded yet"));
  zeilen.push("- Exercises in the lesson block: " + nEx + " (mostly type choice, each with its pool line; fill-blank is welcome). This target grows as the student completes more topics.");
  zeilen.push("- Last lessons: " + (letzte.length ? letzte.join(" | ") : "none yet"));
  zeilen.push("- Today: " + Q.oggi());
  zeilen.push("Begin now.");
  zeilen.push("[/GERMAN LESSON CONTEXT]");
  zeilen.push("");
  zeilen.push("--- ENDE DES BLOCKS ---");
  return zeilen.join("\n");
};

Q.kopiereLektion = function (chiave, el) {
  Q.kopiere(Q.tutorBlock(chiave), null, function (ok) {
    if (!el) return;
    var alt = el.getAttribute("data-original") || el.textContent;
    el.setAttribute("data-original", alt);
    el.textContent = ok ? "Block kopiert ✓" : "Kopieren fehlgeschlagen";
    setTimeout(function () { el.textContent = el.getAttribute("data-original"); }, 2000);
  });
};

Q.viewWerkzeuge = function () {
  var block = Q.tutorBlock();
  /* Die Karten stellen sich nebeneinander: auf einem breiten
     Bildschirm reichen zwei Spalten, und Werkzeuge liest sich
     ganz ohne Scrollen. */
  return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(430px,1fr));gap:0 18px;align-items:start">' +
    '<div class="card"><h3>Die Lektion importieren</h3>' +
    '<div class="session-lesson"><b>1.</b> ' + Q.i("Füge unten den Block der Lektion ein.") + "</div>" +
    '<div class="session-lesson"><b>2.</b> ' + Q.i("Drücke <b>Die Lektion importieren</b>: sie kommt sofort in deine Fortschritte.") + "</div>" +
    '<textarea id="paste-area" placeholder="[LEKTION]&#10;title: …&#10;…&#10;[/UEBUNG]"></textarea>' +
    '<div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap">' +
    '<button class="btn" onclick="Q.importiereBlock()">Die Lektion importieren</button>' +
    '<button class="btn ghost" onclick="Q.ladeLektion()">Die Lektion als Kapsel herunterladen</button></div>' +
    '<div id="parse-ergebnis"></div></div>' +
    '<div class="card"><h3>Der Block für den Tutor</h3>' +
    '<p class="sub">' + Q.i("Das Thema wechselt man im Lernpfad. Hier steht der Block zum Einfügen in den Tutor.") + "</p>" +
    '<div style="margin:0 0 12px"><b>Schwierigkeit:</b><div style="margin-top:8px">' + Q.schwierigkeitWahl() + "</div></div>" +
    '<div class="block-wrap"><pre class="block" id="tutor-block">' + Q.esc(block) + "</pre></div>" +
    '<div style="margin-top:12px"><button class="btn" onclick="Q.kopiere(document.getElementById(\'tutor-block\').textContent, this)">In die Zwischenablage kopieren</button>' +
    '<button class="btn ghost" onclick="Q.scaricaTesto(\'block-tutor.txt\', document.getElementById(\'tutor-block\').textContent)">Als .txt herunterladen</button></div>' +
    "</div>" +
    Q.karteAdoptierte() +
    Q.karteBackup() +
    '<div class="card"><h3>Die Stimme</h3>' +
    '<p class="sub">' + Q.i("Die Stimme, die die Wörter liest. „Automatisch“ ist die beste des Rechners.") + "</p>" +
    '<select class="voce-scelta" onchange="Q.waehleStimmeN(parseInt(this.value, 10))">' +
    '<option value="-1"' + (Q.stimme() ? "" : " selected") + '>Automatisch (die beste installierte)</option>' +
    Q.stimmenDeutsch().map(function (v, i) {
      return '<option value="' + i + '"' + ((v.voiceURI || v.name) === Q.stimme() ? " selected" : "") + ">" + Q.esc(v.name) + "</option>";
    }).join("") +
    "</select>" +
    (Q.stimmenDeutsch().length ? "" : '<p class="hint">Keine Stimme gefunden: lade die Seite neu.</p>') +
    "</div>" +
    '<div class="card"><h3>Die Schriften</h3>' +
    '<p class="sub">' + Q.i("Die Schrift von Titel, Überschriften und Text — über allen Themen. „Thema“ lässt das Thema entscheiden.") + "</p>" +
    Q.SCHRIFT_SLOTS.map(function (slot) {
      var chips = Q.SCHRIFTEN.filter(function (f) { return slot.fonten.indexOf(f.id) >= 0; }).map(function (f) {
        var aktiv = (Q.schrift(slot.id) || "standard") === f.id;
        return '<button type="button" onclick="Q.waehleSchrift(\'' + slot.id + '\', \'' + (f.id === "standard" ? "" : f.id) + '\')"' +
          ' style="cursor:pointer;font-family:' + (f.stack || "inherit").replace(/"/g, "&quot;") + ';text-align:center;border-radius:10px;padding:7px 13px;' +
          'border:1.5px solid ' + (aktiv ? "var(--accent)" : "var(--line)") + ';' +
          'background:' + (aktiv ? "var(--accent)" : "var(--bg-soft)") + ';' +
          'color:' + (aktiv ? "var(--accent-ink)" : "var(--ink)") + ';font-weight:600;font-size:14.5px">' + Q.esc(f.nome) + "</button>";
      }).join("");
      return '<div style="margin:12px 0 0"><b>' + slot.nome + ':</b><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' + chips + "</div></div>";
    }).join("") +
    "</div>" +
    "</div>";
};

/* Die Lektionen, die durch Ziehen und Ablegen angenommen wurden,
   leben in den Fortschritten: hier listet man sie auf und kann sie
   entfernen. */
Q.karteAdoptierte = function () {  var adoptierte = Q.stato.lezioniAdottate || {};
  var schluessel = Object.keys(adoptierte);
  if (!schluessel.length) return "";
  var html = '<div class="card"><h3>Angenommene Lektionen</h3>' +
    '<p class="sub">' + Q.i("Lektionen, die durch Ziehen hereinkamen: sie leben hier, in den Fortschritten.") + "</p>";
  schluessel.forEach(function (id) {
    var l = adoptierte[id];
    html += '<div class="roadmap-item"><div class="t"><b>' + Q.esc(l.titolo) + "</b>" +
      (l.argomento ? '<br><span style="color:var(--muted);font-size:12.5px">' + Q.esc(Q.titelThema(l.argomento)) + "</span>" : "") + "</div>" +
      '<button class="btn ghost" onclick="Q.frageEntferneAdoptierte(\'' + Q.esc(id) + '\')">Entfernen</button></div>';
  });
  return html + "</div>";
};

Q.frageEntferneAdoptierte = function (id) {
  if (!confirm("Diese Lektion entfernen? Deine Karten und Übungen gehen mit.")) return;
  Q.rimuoviAdoptierte(id);
  Q.render();
};

Q.karteBackup = function () {
  return '<div class="card"><h3>Sicherheitskopien</h3>' +
    '<p class="sub">' + (Q.storageOK
      ? Q.i("Alles speichert sich von allein. Lade von Zeit zu Zeit eine Kopie herunter: darin ist alles.")
      : Q.i("Dieser Browser erinnert sich nicht: sichere eine Kopie bei jeder Sitzung.")) + "</p>" +
    '<div style="margin:14px 0"><button class="btn" style="font-size:15px;padding:10px 18px" onclick="Q.exportiereBackup()">Eine Kopie der Fortschritte speichern</button></div>' +
    '<button class="btn ghost" onclick="Q.kopiere(JSON.stringify(Q.stato), this, function (ok) { if (ok) { Q.stato.lezioniDaBackup = 0; Q.speichereZustand(); } })">Reservetext kopieren</button>' +
    '<h3 style="margin-top:22px">Alles wiederherstellen</h3>' +
    '<p class="sub">' + Q.i("Importiere deine Kopie, um den Zustand der Anwendung wiederherzustellen.") + "</p>" +
    '<input type="file" id="import-file" accept=".json,application/json" style="font-size:13px;margin-bottom:10px">' +
    '<textarea id="import-area" style="min-height:110px" placeholder="…oder füge hier den Text der Kopie ein"></textarea>' +
    '<div style="margin-top:10px"><button class="btn" onclick="Q.importiere()">Die Kopie wiederherstellen</button></div>' +
    '<h3 style="margin-top:22px">Unumkehrbare Aktionen</h3>' +
    '<p class="sub">' + Q.i("Löscht alles, für immer. Zuerst lädt die App eine Kopie herunter.") + "</p>" +
    '<button class="btn danger" onclick="Q.allesZuruecksetzen()">Alles zurücksetzen</button></div>';
};

Q.importiereBlock = function () {
  var box = document.getElementById("parse-ergebnis");
  var t = document.getElementById("paste-area").value;
  if (!t.trim()) {
    box.innerHTML = '<div class="notice">Der Block ist noch nicht da: füge ihn oben ein, dann importiere.</div>';
    return;
  }
  var ergebnis = Q.adottaTesto(t);
  if (ergebnis.ripristinata) {
    box.innerHTML = '<div class="notice"><b>Kopie wiederhergestellt:</b> alles ist, wie es war.</div>';
    document.getElementById("paste-area").value = "";
    Q.render();
    return;
  }
  if (ergebnis.errore || (!ergebnis.aggiunte && !ergebnis.aggiornate)) {
    box.innerHTML = '<div class="notice">' + Q.esc(ergebnis.errore || "Keine Lektion im Block erkannt.") +
      '<p class="hint">' + Q.i("Es ist der Text, den der Tutor am Ende schreibt. Kopiere ihn ganz.") + "</p></div>";
    return;
  }
  var l = Q.parseBlocco(t);
  /* Die Karten entstehen sofort, nicht erst beim nächsten Start. */
  Q.fuegeKartenHinzu(l);
  var teile = [];
  if (l.vocabolario.length) teile.push(l.vocabolario.length + (l.vocabolario.length === 1 ? " Wort" : " Wörter"));
  if (l.grammatica.length) teile.push(l.grammatica.length + (l.grammatica.length === 1 ? " Notiz" : " Notizen"));
  if (l.esercizi.length) teile.push(l.esercizi.length + (l.esercizi.length === 1 ? " Übung" : " Übungen"));
  box.innerHTML = '<div class="notice"><b>Lektion ' + (ergebnis.aggiornate ? "aktualisiert" : "angenommen") + ":</b> " + Q.esc(l.titolo) +
    (teile.length ? " · " + Q.esc(teile.join(" · ")) : "") + "</div>";
  document.getElementById("paste-area").value = "";
  Q.render();
};

Q.ladeLektion = function () {
  var box = document.getElementById("parse-ergebnis");
  var l = Q.parseBlocco(document.getElementById("paste-area").value);
  if (!l.vocabolario.length && !l.grammatica.length && !l.esercizi.length) {
    box.innerHTML = '<div class="notice">Nichts erkannt: die Kapsel wird nicht heruntergeladen. Ein Lektionsblock muss mindestens eine Sektion [VOKAB], [GRAMMATIK] oder [UEBUNG] enthalten.</div>';
    return;
  }
  var num = Math.min(99, Q.maxLektionNum + 1);
  var pad = num < 10 ? "0" : "";
  var name = "lektion-" + pad + num + ".js";
  Q.scaricaTesto(name, Q.lektionZuJS(l));
  box.innerHTML = '<div class="notice"><b>Kapsel heruntergeladen:</b> ' + Q.esc(name) + " — " + Q.esc(l.titolo) + " · " + l.vocabolario.length +
    " Wörter · " + l.grammatica.length + " Grammatiknotizen · " + l.esercizi.length + " Übungen" +
    (l.problemi.length ? "<br>" + Q.esc(l.problemi.join(" ")) : "") +
    '<p class="hint">' + Q.i("Die ganze Lektion in einer Datei: hebe sie auf, oder zieh sie hierher, um sie zu importieren.") + "</p></div>";
};

Q.kopiere = function (testo, btn, callback) {
  function fertig(ok) {
    if (btn) {
      btn.textContent = ok ? "Kopiert ✓" : "Kopieren fehlgeschlagen: markiere den Text und kopiere von Hand";
      setTimeout(function () { btn.textContent = "In die Zwischenablage kopieren"; }, 2500);
    }
    if (callback) callback(ok);
  }
  function notloesung() {
    var ta = document.createElement("textarea");
    ta.value = testo; document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta); fertig(ok);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(testo).then(function () { fertig(true); }, notloesung);
  } else notloesung();
};

/* ---------- Reserve (Backup) ---------- */
Q.importiere = function () {
  var datei = document.getElementById("import-file");
  var text = document.getElementById("import-area").value;
  var misslungen = function (probleme) {
    alert(probleme && probleme.length
      ? "Reserve abgelehnt:\n- " + probleme.slice(0, 8).join("\n- ") + (probleme.length > 8 ? "\n- … und weitere " + (probleme.length - 8) : "")
      : "Das sieht nicht nach einer gültigen Reservekopie aus.");
  };
  if (datei && datei.files && datei.files[0]) {
    var r = new FileReader();
    r.onload = function () { if (Q.importiereBackup(r.result, misslungen)) { Q.vai("pfad"); } };
    r.readAsText(datei.files[0]);
  } else if (text.trim()) {
    if (Q.importiereBackup(text, misslungen)) { Q.vai("pfad"); }
  } else {
    alert("Wähle eine Datei, oder füge zuerst den Text der Reserve ein.");
  }
};

Q.allesZuruecksetzen = function () {
  var a = Q.stato.lezioniAdottate || {};
  var leer = !Object.keys(Q.stato.carte).length && !Object.keys(Q.stato.lezioniViste).length &&
    !Q.stato.tentativi.length && !Object.keys(a).length;
  if (leer) {
    if (!confirm("Wirklich ALLES löschen? Das kann man nicht rückgängig machen.")) return;
  } else {
    Q.exportiereBackup();
    if (!confirm("Die Kopie ist heruntergeladen: bewahre sie auf. Wirklich ALLES löschen? Das kann man nicht rückgängig machen.")) return;
  }
  Q.stato = Q.frischerZustand();
  Q.speichereZustand();
  Q._sess = null; Q._aufdeck = false;
  Q.assorbiLektionen();
  Q.vai("pfad");
};

/* ---------- Ziehen und Ablegen ----------
   Eine .js-Lektionsdatei, oder der Lektionsblock des Tutors als
   .txt gespeichert, ins Fenster gezogen: die Lektion kommt in die
   Fortschritte, ohne den Ordner lektionen/ anzutasten. */
Q._dragTiefe = 0;

Q.leseDatei = function (datei, fertig) {
  var r = new FileReader();
  r.onload = function () { fertig(String(r.result)); };
  r.onerror = function () { fertig(null); };
  r.readAsText(datei);
};

Q.initDrag = function () {
  window.addEventListener("dragenter", function (e) {
    e.preventDefault();
    Q._dragTiefe++;
    document.body.classList.add("drag-over");
  });
  window.addEventListener("dragleave", function () {
    Q._dragTiefe--;
    if (Q._dragTiefe <= 0) { Q._dragTiefe = 0; document.body.classList.remove("drag-over"); }
  });
  window.addEventListener("dragover", function (e) { e.preventDefault(); });
  window.addEventListener("drop", function (e) {
    e.preventDefault();
    Q._dragTiefe = 0;
    document.body.classList.remove("drag-over");
    var dateien = e.dataTransfer && e.dataTransfer.files;
    if (!dateien || !dateien.length) return;
    var geschafft = [], fehler = [], zuLesen = dateien.length, wiederhergestellt = false;
    Array.prototype.forEach.call(dateien, function (f) {
      Q.leseDatei(f, function (text) {
        if (text == null) {
          fehler.push(f.name + ": nicht lesbar");
        } else {
          var es = Q.adottaTesto(text);
          if (es.errore) fehler.push(f.name + ": " + es.errore);
          else if (es.ripristinata) { wiederhergestellt = true; geschafft.push(f.name); }
          else geschafft.push(f.name + (es.aggiunte ? "" : " (aktualisiert)"));
        }
        if (--zuLesen === 0) {
          var meldung = "";
          if (wiederhergestellt) meldung = "Sicherheitskopie wiederhergestellt: alles ist, wie es war.";
          else if (geschafft.length === 1) meldung = "Lektion angenommen: " + geschafft[0] + ". Jetzt lebt sie in deinen Fortschritten.";
          else if (geschafft.length > 1) meldung = "Lektionen angenommen: " + geschafft.join(", ") + ". Jetzt leben sie in deinen Fortschritten.";
          if (fehler.length) meldung += (meldung ? " " : "") + "Nicht angenommen: " + fehler.join("; ") + ".";
          if (meldung) { Q._hinweis = meldung; Q.vai("pfad"); }
        }
      });
    });
  });
};
/* ---------- Entdecken: die Wörter des Tages ----------
   Beide Wörter kommen aus der lokalen Liste, jedes mit seiner
   Adresse im Wiktionary; die Erklärungen holt das DWDS über den
   Vermittler derselben Domain, sonst der Eintrag im Wiktionary.
   Der frühere Weg über die Hauptseite des Wiktionary (Wort des
   Tages) ist im Versuch stillgelegt: er hatte sich verrannt. */
Q._entdecken = null;

Q.entdeckenEinVersuch = function (t) {
  return new Promise(function (auf, zu) {
    var ctl = (typeof AbortController === "function") ? new AbortController() : null;
    var ablauf = setTimeout(function () { if (ctl) ctl.abort(); zu(new Error("Zeit abgelaufen")); }, t.zeit || 8000);
    var beginn = { headers: t.kopf || {} };
    if (ctl) beginn.signal = ctl.signal;
    fetch(t.url, beginn)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function (text) {
        clearTimeout(ablauf);
        if (t.json) {
          try { text = JSON.parse(text).contents || ""; } catch (e) { throw new Error("Antwort nicht lesbar"); }
        }
        auf(text);
      })
      .catch(function (e) { clearTimeout(ablauf); zu(e); });
  });
};

Q.entdeckenDefinition = function (slug) {
  if (!slug) return Promise.reject(new Error("kein Wort"));
  var url = "https://de.wiktionary.org/w/api.php?action=parse&page=" + encodeURIComponent(slug) +
    "&prop=text&format=json&formatversion=2&origin=*&redirects=1";
  return Q.entdeckenEinVersuch({ url: url, zeit: 15000 }).then(function (text) {
    var daten = JSON.parse(text);
    var html = daten && daten.parse && daten.parse.text;
    if (!html) throw new Error("Unerwartete Antwort");
    var def = Q.entdeckenErsteDefinition(html);
    if (!def) throw new Error("keine Definition");
    return def;
  });
};

/* DWDS: das beste Woerterbuch des Deutschen, prima Quelle der
   Definition. Der Weg läuft über den Vermittler derselben Domain
   (functions/dwds), denn das DWDS selbst schickt keine
   CORS-Kopfzeilen. Die Schnittstelle des DWDS schickt nur Be-
   schreibungen, der Vermittler holt daher die Bedeutungen aus
   der Eintrittsseite. Liegt der Vermittler krank oder kennt das
   Wort nicht, bleibt das Wiktionary. */
Q.entdeckenDwds = function (wort) {
  if (!wort) return Promise.reject(new Error("kein Wort"));
  var url = "/dwds/api/wb/snippet?format=json&q=" + encodeURIComponent(wort);
  return Q.entdeckenEinVersuch({ url: url, zeit: 12000, kopf: { "X-Notizbuch": "1" } }).then(function (text) {
    var daten = JSON.parse(text);
    if (!Array.isArray(daten)) throw new Error("Unerwartete Antwort");
    for (var i = 0; i < daten.length; i++) {
      var liste = daten[i] && daten[i].bedeutungen;
      if (liste && liste.length) return liste.slice(0, 2).join(" · ");
    }
    throw new Error("keine Definition");
  });
};

Q.entdeckenErsteDefinition = function (html) {
  var h = String(html || "");
  /* die Sektion auf Deutsch, bis zur nächsten Sprache */
  var mh = null, m, reH = /<h([234])[^>]*>[\s\S]*?<\/h\1>/g;
  while ((m = reH.exec(h))) {
    if (/^\s*deutsch\s*$/i.test(m[0].replace(/<[^>]*>/g, " "))) { mh = m; break; }
  }
  /* ohne die deutsche Sektion besser gar nichts: der Eintrag
     könnte nur in anderen Sprachen sein */
  var deu = mh ? h.slice(mh.index) : "";
  if (mh) {
    var reEnde = mh[1] === "2" ? /<h2[\s>]/ : mh[1] === "3" ? /<h[23][\s>]/ : /<h[234][\s>]/;
    var danach = deu.slice(mh[0].length).search(reEnde);
    if (danach > 0) deu = deu.slice(0, mh[0].length + danach);
  }
  var ol = deu.match(/<ol[^>]*>[\s\S]*?<\/ol>/i);
  if (!ol) return "";
  /* die Unterlisten weg, bevor man den ersten Punkt nimmt:
     sonst würde die ganze Liste gelöscht */
  var koerper = ol[0].slice(ol[0].indexOf(">") + 1).replace(/<(ol|ul)[^>]*>[\s\S]*?<\/\1>/gi, " ");
  var li = koerper.match(/<li[^>]*>([\s\S]*?)<\/li>/i);
  if (!li) return "";
  var vor = deu.slice(0, deu.indexOf(ol[0]));
  var unterzeile = "", sm, hs = /<h[345][^>]*>[\s\S]*?<\/h[345]>/gi;
  while ((sm = hs.exec(vor))) unterzeile = sm[0].replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  var text = Q.entdeckenDekodieren(li[1].replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
  if (!text) return "";
  if (text.length > 400) {
    var schnitt = text.slice(60).search(/[.;]/);
    text = schnitt >= 0 ? text.slice(0, 61 + schnitt) : text.slice(0, 300);
  }
  return (unterzeile ? unterzeile + " — " : "") + text;
};

Q.entdeckenDekodieren = function (s) {
  return String(s || "")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&auml;/g, "ä").replace(/&ouml;/g, "ö").replace(/&uuml;/g, "ü").replace(/&szlig;/g, "ß")
    .replace(/&Auml;/g, "Ä").replace(/&Ouml;/g, "Ö").replace(/&Uuml;/g, "Ü")
    .replace(/&#(\d+);/g, function (_, n) { return String.fromCharCode(+n); });
};


/* Die lokale Liste: die Reserve des Notizbuchs, wenn das DWDS
   nicht antwortet. Jedes Wort verweist auf seine Wiktionary-
   Seite; hier nur die Adresse, keine Definitionen. */
Q.ENTDECKEN_FALLBACK = ["Sehnsucht", "Fernweh", "Alltag", "Ehrgeiz", "Gelassenheit", "Torschlusspanik",
  "Zeitgefühl", "Heimweh", "Vorfreude", "Geduld", "Neugier", "Zweifel",
  "Entschlossenheit", "Wanderlust", "Geborgenheit", "Schmetterling", "Blumenkohl", "Kartoffel",
  "Brötchen", "Spaziergang", "Feierabend", "Wochenende", "Handschuh", "Fernseher",
  "Kühlschrank", "Wattwurm", "Leuchtturm", "Herberge", "Mühle", "Zäsur"];

Q.entdeckenFallback = function () {
  var g = Q.oggi(), n = 0;
  for (var i = 0; i < g.length; i++) n = (n * 31 + g.charCodeAt(i)) % 100000;
  return [Q.ENTDECKEN_FALLBACK[n % Q.ENTDECKEN_FALLBACK.length],
          Q.ENTDECKEN_FALLBACK[(n + 7) % Q.ENTDECKEN_FALLBACK.length]].map(function (p) {
    return { wort: p, url: "https://de.wiktionary.org/wiki/" + encodeURIComponent(p),
             quelle: "Notizbuch (lokale Liste)" };
  });
};

Q.entdeckenCache = function () {
  try {
    var c = JSON.parse(localStorage.getItem("notizbuch-entdecken") || "null");
    /* v 12: die Caches alter Versionen (auch mit dem heutigen
       Datum) gelten nicht mehr. Und die Reservecaches (Web aus)
       bleiben nicht: beim nächsten Start versucht man das Web
       wieder. */
    if (c && c.v === 12 && !c.fallback && c.tag === Q.oggi() && c.woerter && c.woerter.length) return c;
  } catch (e) {}
  return null;
};

Q.entdeckenZufall = function (n) {
  var url = "/dwds/api/wb/zufall?tag=" + Q.oggi() + "&n=" + (n || 8);
  return Q.entdeckenEinVersuch({ url: url, zeit: 15000, kopf: { "X-Notizbuch": "1" } }).then(function (text) {
    var daten = JSON.parse(text);
    if (!Array.isArray(daten)) throw new Error("Unerwartete Antwort");
    /* Einbuchstabiges und Kürzel (x, J, WG …) sind keine Wörter von heute. */
    return daten.filter(function (e) {
      return e && e.lemma && String(e.lemma).trim().length >= 3;
    });
  });
};

/* Der Verlauf: jedes gezeigte Wort mit seinem Tag, ein Jahr
   lang stumm — erst danach darf das Zufallswort es wieder
   bringen. Nur das Zufallswort gehorcht: die lokale Liste ist
   klein, sie würde sich sonst leerlaufen. */
Q.entdeckenVerlauf = function () {
  try {
    var liste = JSON.parse(localStorage.getItem("notizbuch-entdecken-verlauf") || "[]");
    if (!Array.isArray(liste)) return [];
    var grenze = new Date(Q.oggi());
    grenze.setDate(grenze.getDate() - 365);
    return liste.filter(function (e) { return e && e.wort && new Date(e.tag) >= grenze; });
  } catch (e) { return []; }
};

Q.entdeckenVerlaufMerken = function (woerter) {
  try {
    var liste = Q.entdeckenVerlauf();
    woerter.forEach(function (p) {
      if (p && p.wort) liste.push({ wort: String(p.wort).toLowerCase(), tag: Q.oggi() });
    });
    localStorage.setItem("notizbuch-entdecken-verlauf", JSON.stringify(liste));
  } catch (e) {}
};

Q.entdeckenLaden = function () {
  /* Beide Wörter sucht der Zufall beim DWDS — Wörter, die ein
     Jahr lang nicht da waren; hält das nicht, springt die lokale
     Liste ein. Die Erklärungen kommen erst aus dem DWDS, sonst
     aus dem deutschen Teil des Wiktionary-Eintrags; was nicht
     kommt, kommt nicht, die Karte bleibt trotzdem. */
  if (typeof fetch !== "function") {
    Q._entdecken = "fehler";
    if (Q.vista === "entdecken") Q.render();
    return;
  }
  var verlauf = Q.entdeckenVerlauf().map(function (e) { return e.wort; });
  Q.entdeckenZufall(12).catch(function (e) {
    if (typeof console !== "undefined" && console.warn) console.warn("Entdecken: das DWDS antwortet nicht:", e && e.message);
    return [];
  }).then(function (kandidaten) {
    var frische = kandidaten.filter(function (k) {
      return verlauf.indexOf(String(k.lemma).toLowerCase()) < 0;
    });
    /* zwei verschiedene Wörter aus den frischen ziehen */
    var woerter = [];
    for (var i = 0; i < 2; i++) {
      if (!frische.length) break;
      var k = frische.splice(Math.floor(Math.random() * frische.length), 1)[0];
      woerter.push({ wort: k.lemma, url: k.url || ("https://www.dwds.de/wb/" + encodeURIComponent(k.lemma)), quelle: "DWDS" });
    }
    /* die lokale Liste füllt auf, was der Zufall hergab */
    var freie = Q.entdeckenFallback().filter(function (f) {
      return !woerter.some(function (w) { return w.wort.toLowerCase() === f.wort.toLowerCase(); });
    });
    while (woerter.length < 2 && freie.length) woerter.push(freie.shift());
    if (!woerter.length) {
      /* der Missgriff bleibt nicht im Gedächtnis: kaum startet
         die App neu, macht sich die Anfrage von selbst */
      Q._entdecken = "fehler";
      try { localStorage.removeItem("notizbuch-entdecken"); } catch (e) {}
      if (Q.vista === "entdecken") Q.render();
      return;
    }
    Q._entdecken = null;
    try { localStorage.setItem("notizbuch-entdecken", JSON.stringify({ v: 12, tag: Q.oggi(), woerter: woerter, fallback: false })); } catch (e) {}
    Q.entdeckenVerlaufMerken(woerter);
    if (Q.vista === "entdecken") Q.render();
    woerter.forEach(function (p, idx) {
      var merke = function (feld, wert) {
        try {
          var c = Q.entdeckenCache();
          if (c && c.woerter[idx] && c.woerter[idx].wort === p.wort) {
            c.woerter[idx][feld] = wert;
            localStorage.setItem("notizbuch-entdecken", JSON.stringify(c));
          }
        } catch (e) {}
        if (Q.vista === "entdecken") Q.render();
      };
      if (typeof fetch !== "function") return;
      Q.entdeckenDwds(p.wort)
        .catch(function () { return Q.entdeckenDefinition(p.slug || p.wort); })
        .then(function (def) { p.spiega = def; merke("spiega", def); }, function () {});
    });
  });
};

/* Die Suche startet beim Aufstarten: mit einer einzigen schnellen
   Anfrage ist sie schon bereit, wenn man die Karte öffnet. */
Q.entdeckenStarten = function () {
  if (Q.entdeckenCache() || Q._entdecken === "im Gang") return;
  Q._entdecken = "im Gang";
  Q.entdeckenLaden();
};

Q.entdeckenNochmal = function () {
  Q._entdecken = null;
  try { localStorage.removeItem("notizbuch-entdecken"); } catch (e) {}
  Q.render();
};

Q.entdeckenKarte = function (woerter, fallback) {
  var rest = fallback
    ? '<p class="hint">' + Q.i("Das DWDS antwortet gerade nicht: Wörter aus der lokalen Liste.") + ' <button class="btn ghost" style="font-size:12.5px;padding:5px 12px;margin:0" onclick="Q.entdeckenNochmal()">Noch einmal versuchen</button></p>'
    : "";
  return '<div class="card"><h3>Wörter von heute</h3>' +
    '<div class="scopri-griglia">' + woerter.map(function (p) {
      return '<div class="scopri-parola"><span class="scopri-fonte">' + Q.esc(p.quelle) + "</span>" +
        '<div class="scopri-voce">' + Q.sprechknoten(p.wort, "Wort anhören") + '<a href="' + Q.esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + Q.esc(p.wort) + "</a></div>" +
        (p.spiega ? '<div class="scopri-spiega">' + Q.esc(p.spiega) + "</div>" : "") +
        "</div>";
    }).join("") + "</div>" + rest + "</div>";
};

Q.viewEntdecken = function () {
  var c = Q.entdeckenCache();
  var karte;
  if (c) karte = Q.entdeckenKarte(c.woerter, !!c.fallback);
  /* das Web antwortet jetzt nicht: die lokalen Wörter, mit Noch
     einmal versuchen; beim nächsten Start der App versucht man es
     von selbst */
  else if (Q._entdecken === "fehler") karte = Q.entdeckenKarte(Q.entdeckenFallback(), true);
  else {
    if (Q._entdecken !== "im Gang") { Q._entdecken = "im Gang"; Q.entdeckenLaden(); }
    karte = '<div class="card"><h3>Wörter von heute</h3><p class="hint">' + Q.i("Ich suche sie im Netz… einen Augenblick.") + "</p></div>";
  }
  return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:0 18px;align-items:start">' +
    karte + Q.cardFalsi() + "</div>";
};

/* ---------- Aufstarten ---------- */
Q.VISTE = {
  pfad: Q.viewPfad, wiederholen: Q.viewWiederholen,
  verben: Q.viewVerbi, entdecken: Q.viewEntdecken,
  werkzeuge: Q.viewWerkzeuge
};

/* Die Karten und die Übungsurteile, die die Beispiele in den
   Fortschritten hinterlassen haben, gehen raus: die Beispiele
   gelten nichts. */
Q.pulisciBeispiele = function () {
  var titel = {};
  Q.LEZIONI.forEach(function (l) { if (Q.lezioneEsempio(l)) titel[l.titolo] = true; });
  var weg = 0;
  Object.keys(Q.stato.carte).forEach(function (k) {
    var c = Q.stato.carte[k];
    if (c.lezione && titel[c.lezione]) { delete Q.stato.carte[k]; weg++; }
    /* Die Karten der alten Schnittwörter („Lexikon des
       Notizbuchs“) gehen raus: das Lexikon ist jetzt der echte
       Wortschatz. */
    if (c.lessico) { delete Q.stato.carte[k]; weg++; }
  });
  Object.keys(Q.stato.esercizi).forEach(function (d) {
    var ausBeispiel = Q.LEZIONI.some(function (l) {
      return Q.lezioneEsempio(l) && (l.esercizi || []).some(function (e) { return e.domanda === d; });
    });
    if (ausBeispiel) { delete Q.stato.esercizi[d]; weg++; }
  });
  if (weg) Q.speichereZustand();
  return weg;
};

Q.start = function () {
  Q.applicaTema(Q.tema());
  Q.animazioni();
  /* Die Stimmen des Systems kommen auch nach dem Start: schaut
     der Nutzer in Werkzeuge auf die Liste, erneuert sie sich von
     selbst. */
  if (typeof window.speechSynthesis !== "undefined") {
    try { speechSynthesis.onvoiceschanged = function () { if (Q.vista === "werkzeuge") Q.render(); }; } catch (e) {}
  }
  Q.ripristinaSpecchio(function () {
    Q.initDrag();
    Q.entdeckenStarten();
    Q.caricaLektionen(function () {
      Q.pulisciBeispiele();
      Q.LEZIONI.filter(function (l) { return !Q.lezioneEsempio(l); }).forEach(function (l) { Q.fuegeKartenHinzu(l); });
      Q.vai(Q.VISTE[Q.ui().vista] ? Q.ui().vista : "pfad");
    });
  });
};

Q.start();
