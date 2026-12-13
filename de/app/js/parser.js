/* ============================================================
   Notizbuch — parser: turns a tutor lesson block into a lesson
   object, and a lesson object into a saveable .js file.
   ============================================================ */
window.Q = window.Q || {};

/* Die Blöcke kommen oft ohne die Zeilenumbrüche eingeklebt an
   (der Chat streicht sie, wenn der Tutor sie nicht in einen
   Codeblock gesetzt hat): die Abschnitts-Tags und die Feldetiketten
   werden wieder hergerichtet, und die Zäune ``` fliegen weg, falls
   der Tutor sie gesetzt hat. */
Q.normalizzaBlocco = function (t) {
  var s = String(t || "").replace(/\r/g, "");
  s = s.replace(/^\s*```[a-zA-Z]*\s*$/gm, "");
  s = s.replace(/\s*\[(LESSON|VOCAB|GRAMMAR|EXERCISE)\]/g, "\n[$1]");
  s = s.replace(/\s*\[\/(LESSON|VOCAB|GRAMMAR|EXERCISE)\]/g, "\n[/$1]");
  /* Manche Tutoren verabschieden sich mit einem Plural-Zaun, den es
     im Format nicht gibt: [/EXERCISES] und Freunde fliegen weg. */
  s = s.replace(/\s*\[\/(EXERCISES|GRAMMARS|VOCABS)\]/gi, "");
  s = s.replace(/([^\n|])\s+((?:title|topic|level|type|q|a|options|rule|example)\s*:)/g, "$1\n$2");
  return s;
};

Q.parseBlocco = function (text) {
  var out = { titolo: "Lektion ohne Titel", argomento: "", livello: "B2",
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
        titolo: g.title || "Grammatiknotiz", regola: g.rule || "", esempio: g.example || ""
      });
    } else if (kind === "EXERCISE") {
      var x = kv(body);
      if (x.q === undefined || x.a === undefined) {
        out.problemi.push("Ein EXERCISE-Block fehlt q: oder a:");
        continue;
      }
      if (x.type === "choice") {
        /* Der Vorrat der falschen Antworten: viele, der richtigen
           Antwort ähnlich; die App zeigt 4 davon, jede Runde neu
           gewürfelt, so bleibt die Position unlernbar. Der pool
           allein genügt: die Lektionen des Tutors tragen keine
           options-Zeile, nur pool. */
        var scorta = (x.pool || "").split(";;").map(function (s) { return s.trim(); }).filter(Boolean);
        var opz = (x.options || "").split(";;").map(function (s) { return s.trim(); }).filter(Boolean).concat(scorta);
        if (opz.indexOf(x.a) === -1) opz.push(x.a);
        if (opz.length < 2) { out.problemi.push("Eine Übung der Art choice braucht mindestens zwei Optionen:"); continue; }
        out.esercizi.push({ tipo: "scelta", domanda: x.q, risposta: x.a, opzioni: opz, pool: scorta });
      } else if (x.type === "translate-de-en") {
        out.esercizi.push({ tipo: "traduzione", direzione: "de-en", domanda: x.q, risposta: x.a });
      } else if (x.type === "translate-en-de") {
        out.esercizi.push({ tipo: "traduzione", direzione: "en-de", domanda: x.q, risposta: x.a });
      } else { /* fill-blank oder unbekannt */
        out.esercizi.push({ tipo: "completamento", domanda: x.q, risposta: x.a });
      }
    }
  }
  return out;
};

/* Ein filesystem-tauglicher Slug für ids und Dateinamen. */
Q.slug = function (s) {
  return String(s).toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "lektion";
};

/* Eine Lektion als Datenkapsel serialisieren: die Lektion reist
   als JSON-Text in einem einzigen Stringliteral, so kann die Datei
   konstruktionshalber keinen ausführbaren Code enthalten — keine
   Kommentare, keine Ausdrücke, nichts zum Einschleusen. */
Q.lektionZuJS = function (l) {
  var dati = {
    id: l.id || Q.slug(l.titolo), titolo: l.titolo,
    argomento: l.argomento || "", livello: l.livello || "B2",
    vocabolario: l.vocabolario || [], grammatica: l.grammatica || [], esercizi: l.esercizi || []
  };
  return "window.LEZIONI.push(" + JSON.stringify(JSON.stringify(dati)) + ");\n";
};

/* Die strenge Umkehrung: eine Datei gilt nur als Lektionsdatei,
   wenn sie genau einer oder mehrere Kapselpushes ist und sonst
   nichts. Alles andere — ein verirrter Kommentar, eine zusätzliche
   Anweisung, irgendein Ausdruck — weist die ganze Datei zurück.
   Nie geflickt, nie teilweise behalten. */
Q.estraiLezioni = function (testo) {
  var t = String(testo || "");
  if (!/^\s*(?:window\.LEZIONI\.push\("(?:[^"\\]|\\.)*"\);\s*)+$/.test(t)) return [];
  var out = [], re = /window\.LEZIONI\.push\("(?:[^"\\]|\\.)*"\);/g, m;
  while ((m = re.exec(t))) {
    try {
      var l = JSON.parse(JSON.parse(m[0].slice("window.LEZIONI.push(".length, -2)));
      if (Q.lezioneValida(l)) out.push(l);
    } catch (e) { /* zerbrochene Kapsel: sie fliegt weg */ }
  }
  return out;
};
