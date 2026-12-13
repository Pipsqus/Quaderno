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
  jsIn(path.join(RADICE, "it", "app")),
  jsIn(path.join(RADICE, "de", "app")),
  jsIn(path.join(RADICE, "functions"))
);
console.log("Sintassi (" + tutti.length + " file JS):");
tutti.forEach(function (f) {
  try {
    cp.execSync("node --check " + JSON.stringify(f), { stdio: "pipe" });
    ok(true, path.relative(RADICE, f));
  } catch (e) {
    ok(false, path.relative(RADICE, f) + ": " + String(e.stderr).split("\n")[0]);
  }
});

/* ---------- 2. l'engine sta solo in core/ ---------- */
console.log("Engine:");
var ENGINE = ["app.js", "parser.js", "srs.js", "storage.js"];
ok(fs.existsSync(path.join(RADICE, "core", "js")), "core/js esiste");
ENGINE.forEach(function (f) {
  ok(fs.existsSync(path.join(RADICE, "core", "js", f)), "core/js/" + f);
  ok(!fs.existsSync(path.join(RADICE, "it", "app", "js", f)),
     "it/app/js NON contiene piu " + f + " (usa ../core)");
});

/* ---------- 3. ogni lingua aggancia l'engine o e autonoma ---------- */
console.log("Lingue:");
[["it", true], ["de", false]].forEach(function (coppia) {
  var lingua = coppia[0], usaCore = coppia[1];
  var idx = path.join(RADICE, lingua, "index.html");
  ok(fs.existsSync(idx), lingua + "/index.html esiste");
  if (!fs.existsSync(idx)) return;
  var html = fs.readFileSync(idx, "utf8");
  if (usaCore) {
    ENGINE.forEach(function (f) {
      ok(html.indexOf("../core/js/" + f) !== -1, lingua + " aggancia ../core/js/" + f);
    });
  } else {
    ENGINE.forEach(function (f) {
      ok(html.indexOf("app/js/" + f) !== -1, lingua + " autonoma con app/js/" + f);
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
    ok(file.length >= 30, "registro temi: " + file.length + " temi (almeno 30)");
    file.forEach(function (m) {
      var ass = m.match(/file: "([^"]+)"/)[1].replace(/\?v=[0-9]+$/, "");
      var esiste = fs.existsSync(path.join(RADICE, ass.replace(/^\//, "")));
      ok(esiste, ass + (esiste ? "" : "  MANCANTE!"));
    });
    ["core/css/base-it.css", "core/css/base-de.css"].forEach(function (b) {
      ok(fs.existsSync(path.join(RADICE, b)), b + " esiste");
    });
    [["it/index.html", "base-it.css"], ["de/index.html", "base-de.css"]].forEach(function (c) {
      var h = fs.existsSync(path.join(RADICE, c[0])) ? fs.readFileSync(path.join(RADICE, c[0]), "utf8") : "";
      ok(h.indexOf("../core/js/temi.js") !== -1, c[0] + " aggancia ../core/js/temi.js");
      ok(h.indexOf("../core/js/libro.js") !== -1, c[0] + " aggancia ../core/js/libro.js");
      ok(h.indexOf("../core/css/" + c[1]) !== -1, c[0] + " carica " + c[1]);
      ok(h.indexOf("/fonts/schriften.css") !== -1, c[0] + " carica /fonts/schriften.css");
      ok(h.indexOf("/temi/") !== -1, c[0] + " carica il tema da /temi/");
    });
    ok(!fs.existsSync(path.join(RADICE, "it", "app", "styles")), "it/app/styles non c'e piu (temi in /temi)");
    ok(!fs.existsSync(path.join(RADICE, "de", "app", "styles")), "de/app/styles non c'e piu (temi in /temi)");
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
   "_redirects porta i vecchi URL su /it/");
var head = path.join(RADICE, "_headers");
ok(fs.existsSync(head) && fs.readFileSync(head, "utf8").indexOf("de.wiktionary.org") !== -1,
   "_headers copre anche le fonti tedesche");

console.log("");
if (FAIL) { console.log(FAIL + " verifica non superata."); process.exit(1); }
console.log("Tutto in ordine.");
