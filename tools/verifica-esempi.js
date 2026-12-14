/* ============================================================
   Quaderno harness: the example capsules.
   Every example must parse strictly into exactly one valid
   lesson, survive a round-trip, point at a real roadmap topic,
   and any tampered variant must be rejected as a whole.
   ============================================================ */
"use strict";

const fs = require("fs");
const path = require("path");
const { RADICE, creaAmbiente, sezione, prova, riepilogo } = require("./harness/ambiente");

const QUADERNI = ["it", "de"];

QUADERNI.forEach(function (id) {
  sezione("examples: " + id);

  const amb = creaAmbiente({});
  amb.eseguiRel("notebooks/" + id + "/app/js/lingua.js");
  amb.eseguiRel("core/js/parser.js");
  amb.eseguiRel("core/js/srs.js");
  amb.eseguiRel("core/js/storage.js");
  amb.eseguiRel("notebooks/" + id + "/app/js/roadmap.js");

  const Q = amb.Q;
  const cartella = path.join(RADICE, "notebooks", id, Q.LINGUA.nomeEsempi);
  const file = fs.existsSync(cartella)
    ? fs.readdirSync(cartella).filter(function (f) { return /\.js$/.test(f); }).sort()
    : [];

  prova("example folder exists (" + Q.LINGUA.nomeEsempi + ")", file.length >= 2, file.length + " files");

  let primaCapsula = null;
  let primaLezione = null;
  let eserciziScritti = 0;

  file.forEach(function (nome) {
    const testo = fs.readFileSync(path.join(cartella, nome), "utf8");
    const lez = Q.estraiLezioni(testo);
    prova(nome + ": parses as exactly one lesson", lez.length === 1, "got " + lez.length);
    if (!lez.length) return;
    const l = lez[0];
    if (!primaCapsula) { primaCapsula = testo; primaLezione = l; }

    prova(nome + ": has a title", typeof l.titolo === "string" && l.titolo.trim().length > 0);
    prova(nome + ": carries no CEFR level", !("livello" in l), String(l.livello));
    prova(nome + ": topic exists in the roadmap",
      Q.PERCORSO.some(function (r) { return r.chiave === l.argomento; }), l.argomento);

    const vocab = l.vocabolario || [];
    prova(nome + ": vocabulary is non-empty and complete",
      vocab.length > 0 && vocab.every(function (v) {
        return v && typeof v.it === "string" && v.it && typeof v.def === "string" && v.def;
      }), vocab.length + " words");

    const es = l.esercizi || [];
    prova(nome + ": exercises are non-empty and valid",
      es.length > 0 && es.every(function (e) {
        if (!e || !e.domanda || !e.risposta) return false;
        if (e.tipo === "scelta") {
          return Array.isArray(e.opzioni) && e.opzioni.length >= 2 && e.opzioni.indexOf(e.risposta) !== -1;
        }
        return e.tipo === "completamento" || e.tipo === "traduzione";
      }), es.length + " exercises");
    eserciziScritti += es.filter(function (e) { return e.tipo === "completamento" || e.tipo === "traduzione"; }).length;

    prova(nome + ": grammar notes are well formed",
      (l.grammatica || []).every(function (g) { return g && typeof g.titolo === "string" && g.titolo; }));

    const js = Q.lezioneToJS(l);
    const giro = Q.estraiLezioni(js);
    const uguali = giro.length === 1 && ["titolo", "argomento", "vocabolario", "grammatica", "esercizi"]
      .every(function (k) { return JSON.stringify(giro[0][k]) === JSON.stringify(l[k]); });
    prova(nome + ": capsule round-trip keeps the lesson", uguali);
    prova(nome + ": round-trip gives it an id", giro.length === 1 && !!giro[0].id);
    prova(nome + ": the saved capsule carries no level", !/livello/.test(js));
  });

  prova("the examples include a written exercise", eserciziScritti > 0, eserciziScritti + " written");

  if (!primaCapsula) return;

  sezione("strict rejection corpus: " + id);
  const buono = primaCapsula;
  const doppio = Q.estraiLezioni(buono + buono);
  prova("two good capsules give two lessons", doppio.length === 2, "got " + doppio.length);
  prova("tampered prefix rejects the file", Q.estraiLezioni("alert(1);\n" + buono).length === 0);
  prova("tampered suffix rejects the file", Q.estraiLezioni(buono + "alert(1);\n").length === 0);
  prova("a trailing comment rejects the file", Q.estraiLezioni(buono + "// nota\n").length === 0);
  prova("replacing the push with eval rejects the file",
    Q.estraiLezioni(buono.replace("window.LEZIONI.push", "eval")).length === 0);
  prova("broken JSON alone rejects the file",
    Q.estraiLezioni('window.LEZIONI.push("{rotto");').length === 0);
  prova("one broken capsule rejects the whole file",
    Q.estraiLezioni(buono + 'window.LEZIONI.push("{rotto");' + buono).length === 0);
  prova("a capsule with an invalid lesson rejects the whole file",
    Q.estraiLezioni(buono + 'window.LEZIONI.push("{\\"titolo\\":\\"\\"}");').length === 0);
  prova("plain code is not a lesson file", Q.estraiLezioni("var x = 1;").length === 0);
  prova("empty text is not a lesson file", Q.estraiLezioni("   ").length === 0);
  prova("a valid lesson stays valid", Q.lezioneValida(primaLezione));
});

riepilogo("verifica-esempi");
