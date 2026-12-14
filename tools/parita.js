#!/usr/bin/env node
/* ============================================================
   Parità — la guardiana del monorepo.
   Verifica che la struttura engine/pacchetti regga: sintassi di
   tutti i file JS, agganci dell'engine in ogni lingua, font
   condivisi. Da lanciare dopo ogni modifica:

       node tools/parita.js
   ============================================================ */
var fs = require("fs"), path = require("path"), cp = require("child_process");

var RADICE = path.join(__dirname, "..");
var FAIL = 0;
function ok(cond, msg) {
  console.log((cond ? "  ok  " : "NO!   ") + msg);
  if (!cond) FAIL++;
}

/* ---------- 1. sintassi di ogni file JS ---------- */
function jsIn(dir) {
  var out = [];
  if (!fs.existsSync(dir)) return out;
  fs.readdirSync(dir).forEach(function (f) {
    var p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) out = out.concat(jsIn(p));
    else if (/\.js$/.test(f)) out.push(p);
  });
  return out;
}
var tutti = [].concat(
  jsIn(path.join(RADICE, "core")),
  jsIn(path.join(RADICE, "notebooks", "it", "app")),
  jsIn(path.join(RADICE, "notebooks", "de", "app")),
  jsIn(path.join(RADICE, "functions"))
);
console.log("Sintassi (" + tutti.length + " file JS):");
tutti.forEach(function (f) {
  try {
    /* Una funzione Cloudflare è un modulo (export/import): node --check
       la leggerebbe come CommonJS e si lamenterebbe. Da stdin, con
       --input-type=module, il controllo è quello giusto. */
    var codice = fs.readFileSync(f, "utf8");
    var modulo = /^\s*(?:import|export)\s/m.test(codice);
    if (modulo) cp.execSync("node --input-type=module --check", { stdio: "pipe", input: codice });
    else cp.execSync("node --check " + JSON.stringify(f), { stdio: "pipe" });
    ok(true, path.relative(RADICE, f));
  } catch (e) {
    ok(false, path.relative(RADICE, f) + ": " + String(e.stderr).split("\n")[0]);
  }
});

/* ---------- 2. l'engine sta solo in core/ ---------- */
console.log("Engine:");
var ENGINE = ["app.js", "parser.js", "srs.js", "storage.js"];
/* parser, srs e storage sono migrati: nessuna lingua ne tiene una copia. */
var MIGRATI = ["parser.js", "srs.js", "storage.js"];
ok(fs.existsSync(path.join(RADICE, "core", "js")), "core/js esiste");
ENGINE.forEach(function (f) {
  ok(fs.existsSync(path.join(RADICE, "core", "js", f)), "core/js/" + f);
  ok(!fs.existsSync(path.join(RADICE, "notebooks", "it", "app", "js", f)),
     "it/app/js NON contiene piu " + f + " (usa ../core)");
});
["it", "de"].forEach(function (lingua) {
  MIGRATI.forEach(function (f) {
    ok(!fs.existsSync(path.join(RADICE, lingua, "app", "js", f)),
       lingua + "/app/js NON contiene piu " + f + " (usa ../core)");
  });
});

/* ---------- 3. ogni lingua aggancia l'engine o e autonoma ---------- */
console.log("Lingue:");
[["it", true], ["de", false]].forEach(function (coppia) {
  var lingua = coppia[0], usaCore = coppia[1];
  var idx = path.join(RADICE, "notebooks", lingua, "index.html");
  ok(fs.existsSync(idx), "notebooks/" + lingua + "/index.html esiste");
  if (!fs.existsSync(idx)) return;
  var html = fs.readFileSync(idx, "utf8");
  /* La patente della lingua viene prima di tutto l'engine. */
  ok(html.indexOf("app/js/lingua.js") !== -1, lingua + " carica app/js/lingua.js");
  if (html.indexOf("app/js/lingua.js") !== -1) {
    var linguaPos = html.indexOf("app/js/lingua.js");
    var parserPos = html.indexOf("parser.js");
    ok(linguaPos < parserPos, lingua + ": lingua.js sta prima del parser");
  }
  MIGRATI.forEach(function (f) {
    ok(html.indexOf("../core/js/" + f) !== -1, lingua + " aggancia ../core/js/" + f);
  });
  /* resta solo l'app: sta in core per entrambe; il tedesco porta
   anche il dizionario Q.T, prima dell'engine. */
  var viaApp = "../core/js/app.js";
  ok(html.indexOf(viaApp) !== -1, lingua + " carica " + viaApp);
  var viaTutor = "../core/js/tutor.js";
  ok(html.indexOf(viaTutor) !== -1, lingua + " carica " + viaTutor);
  var posTutor = html.indexOf(viaTutor), posApp = html.indexOf(viaApp);
  ok(posTutor !== -1 && posApp !== -1 && posTutor < posApp, lingua + ": tutor.js sta prima di app.js");
  ok(fs.existsSync(path.join(RADICE, "core", "js", "app.js")), "core/js/app.js");
  ok(!fs.existsSync(path.join(RADICE, "notebooks", "it", "app", "js", "app.js")),
     "it/app/js NON contiene piu app.js (usa ../core)");
  ok(!fs.existsSync(path.join(RADICE, "notebooks", "de", "app", "js", "app.js")),
     "de/app/js NON contiene piu app.js (usa ../core)");
  ok(!fs.existsSync(path.join(RADICE, "notebooks", "de", "app", "js", "alias.js")),
     "de/app/js NON contiene piu alias.js (il ponte dei nomi va in pensione)");
  if (!usaCore) {
    ok(html.indexOf("app/js/dizionario.js") !== -1,
       "de carica app/js/dizionario.js (il dizionario di Q.T)");
    var dizPos = html.indexOf("app/js/dizionario.js");
    var appPos = html.indexOf("../core/js/app.js");
    ok(dizPos !== -1 && dizPos < appPos, "de: dizionario.js sta prima di core/js/app.js");
  }
  MIGRATI.forEach(function (f) {
    ok(html.indexOf("app/js/" + f) === -1, lingua + " NON carica piu app/js/" + f);
  });
});

/* ---------- 3a. le patenti delle lingue ---------- */
console.log("Patenti:");
[["notebooks/it/app/js/lingua.js", "it"], ["notebooks/de/app/js/lingua.js", "de"]].forEach(function (coppia) {
  var f = path.join(RADICE, coppia[0]);
  ok(fs.existsSync(f), coppia[0] + " esiste");
  if (fs.existsSync(f)) {
    var js = fs.readFileSync(f, "utf8");
    ok(js.indexOf('id: "' + coppia[1] + '"') !== -1, coppia[0] + ": id " + coppia[1]);
    ["piegaSlug", "piegaRisposta", "traduzioni", "parolaVuota"].forEach(function (k) {
      ok(js.indexOf(k) !== -1, coppia[0] + ": ha " + k);
    });
  }
});

/* ---------- 3b. il registro dei temi e i suoi file ---------- */
console.log("Temi:");
{
  var reg = path.join(RADICE, "core", "js", "temi.js");
  ok(fs.existsSync(reg), "core/js/temi.js esiste");
  var libro = path.join(RADICE, "core", "js", "libro.js");
  ok(fs.existsSync(libro), "core/js/libro.js esiste");
  if (fs.existsSync(reg)) {
    var js = fs.readFileSync(reg, "utf8");
    var file = js.match(/file: "([^"]+)"/g) || [];
    ok(file.length >= 29, "registro temi: " + file.length + " temi (almeno 29)");
    file.forEach(function (m) {
      var ass = m.match(/file: "([^"]+)"/)[1].replace(/\?v=[0-9]+$/, "");
      var esiste = fs.existsSync(path.join(RADICE, ass.replace(/^\//, "")));
      ok(esiste, ass + (esiste ? "" : "  MANCANTE!"));
    });
    ok(fs.existsSync(path.join(RADICE, "core/css/base.css")), "core/css/base.css esiste (unica copia)");
    [["notebooks/it/index.html", "base.css"], ["notebooks/de/index.html", "base.css"]].forEach(function (c) {
      var h = fs.existsSync(path.join(RADICE, c[0])) ? fs.readFileSync(path.join(RADICE, c[0]), "utf8") : "";
      ok(h.indexOf("../core/js/temi.js") !== -1, c[0] + " aggancia ../core/js/temi.js");
      ok(h.indexOf("../core/js/libro.js") !== -1, c[0] + " aggancia ../core/js/libro.js");
      ok(h.indexOf("../core/css/" + c[1]) !== -1, c[0] + " carica " + c[1]);
      ok(h.indexOf("/fonts/schriften.css") !== -1, c[0] + " carica /fonts/schriften.css");
      ok(h.indexOf("/themes/") !== -1, c[0] + " carica il tema da /themes/");
    });
    ok(!fs.existsSync(path.join(RADICE, "notebooks", "it", "app", "styles")), "it/app/styles non c'e piu (temi in /temi)");
    ok(!fs.existsSync(path.join(RADICE, "notebooks", "de", "app", "styles")), "de/app/styles non c'e piu (temi in /temi)");
  }
}

/* ---------- 4. font condivisi ---------- */
console.log("Font:");
ok(fs.existsSync(path.join(RADICE, "fonts")), "fonts/ alla radice");
{
  var sc = path.join(RADICE, "fonts", "schriften.css");
  ok(fs.existsSync(sc), "fonts/schriften.css esiste (unica copia)");
  if (fs.existsSync(sc)) {
    ok(fs.readFileSync(sc, "utf8").indexOf('"/fonts/') !== -1,
       "schriften.css usa i font assoluti /fonts/ condivisi");
  }
}

/* ---------- 5. reindirizzi e intestazioni ---------- */
console.log("Radice:");
var redir = path.join(RADICE, "_redirects");
ok(fs.existsSync(redir) && fs.readFileSync(redir, "utf8").indexOf("/it/app/:splat") !== -1,
   "_redirects porta i vecchi URL su /notebooks/it/");
var head = path.join(RADICE, "_headers");
ok(fs.existsSync(head) && fs.readFileSync(head, "utf8").indexOf("de.wiktionary.org") !== -1,
   "_headers copre anche le fonti tedesche");

/* ---------- 6. dizionario non avvelenato ----------
   I frammenti di codice (onclick, attributi) che passano da Q.T
   devono restare identici: un apostrofo di troppo nell'ultimo
   frammento spezzava ogni clic del Percorso nel quaderno tedesco
   ("missing ) after argument list"). */
console.log("Dizionario:");
{
  var dz = path.join(RADICE, "notebooks", "de", "app", "js", "dizionario.js");
  ok(fs.existsSync(dz), "notebooks/de/app/js/dizionario.js esiste");
  if (fs.existsSync(dz)) {
    var testo = fs.readFileSync(dz, "utf8");
    ["Q.toggleApri(", "Q.copiaLezione(", "Q.waehlePfadTab(", "Q.eliminaLezioneCorrente(", "Q.springeZu(", "Q.scegliVerbo(", "Q.inizia(", "Q.vai("].forEach(function (fn) {
      ok(testo.indexOf(fn + "''") === -1, "dizionario: " + fn + " senza apostrofo doppio");
    });
    ok(testo.split("- Authoritative references").length - 1 <= 2,
       "dizionario: la voce dei riferimenti non s'impianta due volte");
  }
}

/* ---------- 7. i temi sono completi e i loro disegni sono vivi ----------
   Ogni tema dichiara tutte le variabili, ogni SVG incollato si
   decodifica in un disegno con le sue misure, e chi anima rispetta
   chi ha chiesto meno movimento. */
console.log("Temi, disegni:");
{
  var VARIABILI = ["bg", "bg-soft", "card", "ink", "muted", "line", "accent", "accent-ink", "verde", "rosso", "blu", "flag", "font-titel"];
  fs.readdirSync(path.join(RADICE, "themes")).filter(function (f) { return /\.css$/.test(f); }).forEach(function (f) {
    var t = fs.readFileSync(path.join(RADICE, "themes", f), "utf8");
    var manca = VARIABILI.filter(function (b) { return t.indexOf("--" + b + ":") === -1; });
    ok(!manca.length, "temi/" + f + ": tutte le variabili" + (manca.length ? "  MANCA: " + manca.join(", ") : ""));
    var uris = t.match(/data:image\/svg\+xml,[^"]*/g) || [];
    var rotti = [];
    uris.forEach(function (u, i) {
      var svg = u.replace(/^data:image\/svg\+xml,/, "")
        .replace(/%23/g, "#").replace(/%3C/g, "<").replace(/%3E/g, ">").replace(/%22/g, '"');
      var misure = /viewBox=/.test(svg) || (/width=/.test(svg) && /height=/.test(svg));
      if (!/^\s*<svg/.test(svg) || !misure) rotti.push(i + 1);
    });
    ok(!rotti.length, "temi/" + f + ": disegni leggibili (" + uris.length + ")" + (rotti.length ? "  ROTTI: " + rotti.join(", ") : ""));
    var anima = /(^|[^-])animation\s*:/.test(t);
    ok(!anima || /prefers-reduced-motion/.test(t), "temi/" + f + ": movimento rispettoso (reduce)");
    var kf = (t.match(/@keyframes\s+[a-z0-9-]+/g) || []).map(function (s) { return s.split(/\s+/)[1]; });
    var ignote = (t.match(/animation\s*:\s*[^;}]+/g) || []).filter(function (d) {
      var valore = d.split(":")[1] || "";
      if (/^\s*none/.test(valore)) return false;
      var nomi = valore.split(/[\s,]+/).filter(function (x) { return /^[a-z][a-z0-9-]*$/.test(x); });
      return !nomi.some(function (x) { return kf.indexOf(x) !== -1; });
    });
    ok(!ignote.length, "temi/" + f + ": animazioni definite" + (ignote.length ? "  IGNOTE: " + ignote.join(" | ") : ""));
  });
}

/* ---------- 8. contrasto dei temi (AA su DESIGN.md) ----------
   Testo vero (ink, muted, accent come testo, accent-ink sul suo
   accento) almeno 4.5:1 su bg, bg-soft e card; i colori semantici
   (verde, rosso, blu: esempi, esiti, icone) almeno 4.0:1 su bg e
   card, le superfici dove vivono davvero. Solo esadecimali: un
   valore non esadecimale in una variabile misurata fa fallire. */
console.log("Contrasti:");
{
  function lum(hex) {
    var h = hex.replace("#", "");
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    var rgb = [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; });
    var lin = rgb.map(function (c) { return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  }
  function rapporto(a, b) {
    var la = lum(a), lb = lum(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }
  fs.readdirSync(path.join(RADICE, "themes")).filter(function (f) { return /\.css$/.test(f); }).forEach(function (f) {
    var t = fs.readFileSync(path.join(RADICE, "themes", f), "utf8");
    var vars = {};
    (t.match(/:root\s*\{[^}]*\}/g) || []).forEach(function (block) {
      block.replace(/--([a-z-]+):\s*([^;]+);/g, function (_, k, v) { vars[k] = v.trim(); });
    });
    function hex(k) { return /^#[0-9a-fA-F]{3,6}$/.test(vars[k] || "") ? vars[k] : null; }
    var bassi = [];
    ["ink", "muted", "accent"].forEach(function (fg) {
      ["bg", "bg-soft", "card"].forEach(function (bg) {
        if (hex(fg) && hex(bg) && rapporto(hex(fg), hex(bg)) < 4.5) bassi.push(fg + "/" + bg + "=" + rapporto(hex(fg), hex(bg)).toFixed(2));
        else if (!hex(fg) || !hex(bg)) bassi.push(fg + "/" + bg + "=non-esadecimale");
      });
    });
    if (hex("accent") && hex("accent-ink") && rapporto(hex("accent-ink"), hex("accent")) < 4.5) bassi.push("accent-ink/accent=" + rapporto(hex("accent-ink"), hex("accent")).toFixed(2));
    ["verde", "rosso", "blu"].forEach(function (fg) {
      ["bg", "card"].forEach(function (bg) {
        if (hex(fg) && hex(bg) && rapporto(hex(fg), hex(bg)) < 4.0) bassi.push(fg + "/" + bg + "=" + rapporto(hex(fg), hex(bg)).toFixed(2));
      });
    });
    ok(!bassi.length, "temi/" + f + ": contrasti AA" + (bassi.length ? "  BASSI: " + bassi.join(", ") : ""));
  });
}

console.log("");
if (FAIL) { console.log(FAIL + " verifica non superata."); process.exit(1); }
console.log("Tutto in ordine.");
