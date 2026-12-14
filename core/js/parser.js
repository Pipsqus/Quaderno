/* ============================================================
   Quaderno — parser: turns a tutor lesson block into a lesson
   object, and a lesson object into a saveable .js file.
   One parser for every language: the words of the messages, the
   translation types and the letter folding come from Q.LINGUA
   (see <lingua>/app/js/lingua.js). If no patent is loaded the
   Italian defaults hold, so the engine never stands speechless.
   ============================================================ */
window.Q = window.Q || {};

function lingua() { return Q.LINGUA || {}; }

/* I blocchi arrivano spesso incollati senza i capi riga (la chat
   li toglie se il tutore non li ha messi in un blocco di codice):
   si rimettono a posto i tag di sezione e le etichette dei campi,
   e si buttano le recinzioni ``` se il tutore le ha aggiunte. */
Q.normalizzaBlocco = function (t) {
  var s = String(t || "").replace(/\r/g, "");
  s = s.replace(/^\s*```[a-zA-Z]*\s*$/gm, "");
  s = s.replace(/\s*\[(LESSON|VOCAB|GRAMMAR|EXERCISE)\]/g, "\n[$1]");
  s = s.replace(/\s*\[\/(LESSON|VOCAB|GRAMMAR|EXERCISE)\]/g, "\n[/$1]");
  /* Certi tutori salutano con una recinzione plurale che nel formato
     non esiste: [/EXERCISES] e amici volano via. */
  s = s.replace(/\s*\[\/(EXERCISES|GRAMMARS|VOCABS)\]/gi, "");
  s = s.replace(/([^\n|])\s+((?:title|topic|level|type|q|a|options|rule|example)\s*:)/g, "$1\n$2");
  return s;
};

Q.parseBlocco = function (text) {
  var out = { titolo: lingua().lezioneVuota || "Untitled lesson", argomento: "", livello: "B2",
              vocabolario: [], grammatica: [], esercizi: [], problemi: [] };
  if (!text || !text.trim()) return out;
  text = Q.normalizzaBlocco(text);
  var re = /\[(LESSON|VOCAB|GRAMMAR|EXERCISE)\]([\s\S]*?)(?:\[\/\1\]|(?=\[(?:LESSON|VOCAB|GRAMMAR|EXERCISE)\])|$)/gi;
  var m;
  function kv(block) {
    var o = {};
    block.split("\n").forEach(function (ln) {
      var i = ln.indexOf(":");
      if (i > 0) o[ln.slice(0, i).trim().toLowerCase()] = ln.slice(i + 1).trim();
    });
    return o;
  }
  while ((m = re.exec(text)) !== null) {
    var kind = m[1].toUpperCase(), body = m[2];
    if (kind === "LESSON") {
      var o = kv(body);
      if (o.title) out.titolo = o.title;
      if (o.topic) out.argomento = o.topic.trim();
      if (o.level) out.livello = o.level;
    } else if (kind === "VOCAB") {
      body.split("\n").forEach(function (ln) {
        if (!ln.trim() || ln.trim().indexOf("|") === -1) return;
        var p = ln.split("|").map(function (s) { return s.trim(); });
        out.vocabolario.push({ it: p[0], def: p[1] || "", nota: p[2] || "" });
      });
    } else if (kind === "GRAMMAR") {
      var g = kv(body);
      if (g.title || g.rule) out.grammatica.push({
        titolo: g.title || lingua().notaGrammatica || "Grammar note", regola: g.rule || "", esempio: g.example || ""
      });
    } else if (kind === "EXERCISE") {
      var x = kv(body);
      if (x.q === undefined || x.a === undefined) {
        out.problemi.push(lingua().senzaDomanda || "An EXERCISE block is missing q: or a:");
        continue;
      }
      if (x.type === "choice") {
        /* La scorta di sbagliate: molte, simili alla risposta giusta;
           l'app ne mostra 4 a caso a ogni giro, così non si impara
           la posizione. Il pool basta da solo: le lezioni dei tutori
           non portano una options-riga, solo pool. */
        var scorta = (x.pool || "").split(";;").map(function (s) { return s.trim(); }).filter(Boolean);
        var opz = (x.options || "").split(";;").map(function (s) { return s.trim(); }).filter(Boolean).concat(scorta);
        if (opz.indexOf(x.a) === -1) opz.push(x.a);
        if (opz.length < 2) { out.problemi.push(lingua().pocheOpzioni || "A choice exercise needs at least two options:"); continue; }
        out.esercizi.push({ tipo: "scelta", domanda: x.q, risposta: x.a, opzioni: opz, pool: scorta });
      } else {
        /* Traduzione: ogni lingua patentisce i propri tipi
           (translate-it-en, translate-de-en, …) con la direzione
           che l'app capisce; i tipi estranei restano
           completamento. */
        var dir = lingua().traduzioni ? lingua().traduzioni[x.type] : null;
        if (dir) out.esercizi.push({ tipo: "traduzione", direzione: dir, domanda: x.q, risposta: x.a });
        else out.esercizi.push({ tipo: "completamento", domanda: x.q, risposta: x.a }); /* fill-blank or unknown */
      }
    }
  }
  return out;
};

/* A filesystem-safe slug for ids and filenames: the letters are
   folded the way the language asks (accents in Italian, umlauts
   in German), then everything that is not a letter flies away. */
Q.slug = function (s) {
  var t = String(s).toLowerCase(), L = lingua();
  if (L.piegaSlug) t = L.piegaSlug(t);
  else t = t
    .replace(/[àá]/g, "a").replace(/[èé]/g, "e").replace(/[ìí]/g, "i")
    .replace(/[òó]/g, "o").replace(/[ùú]/g, "u").replace(/ñ/g, "n");
  return t.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || L.parolaVuota || "lezione";
};

/* Serialize a lesson into a data capsule: the lesson travels as a
   JSON text inside a single string literal, so the file cannot
   contain executable code by construction — no comments, no
   expressions, nothing to inject. */
Q.lezioneToJS = function (l) {
  var dati = {
    id: l.id || Q.slug(l.titolo), titolo: l.titolo,
    argomento: l.argomento || "", livello: l.livello || "B2",
    vocabolario: l.vocabolario || [], grammatica: l.grammatica || [], esercizi: l.esercizi || []
  };
  return "window.LEZIONI.push(" + JSON.stringify(JSON.stringify(dati)) + ");\n";
};

/* The strict inverse: a file counts as a lesson file only if it is
   exactly one or more capsule pushes and nothing else. Anything
   different — a stray comment, an extra statement, any expression,
   one capsule with broken JSON inside — rejects the whole file.
   Never repaired, never partially kept. */
Q.estraiLezioni = function (testo) {
  var t = String(testo || "");
  if (!/^\s*(?:window\.LEZIONI\.push\("(?:[^"\\]|\\.)*"\);\s*)+$/.test(t)) return [];
  var out = [], re = /window\.LEZIONI\.push\("(?:[^"\\]|\\.)*"\);/g, m;
  while ((m = re.exec(t))) {
    try {
      var l = JSON.parse(JSON.parse(m[0].slice("window.LEZIONI.push(".length, -2)));
      if (!Q.lezioneValida(l)) return [];
      out.push(l);
    } catch (e) { return []; }
  }
  return out;
};
