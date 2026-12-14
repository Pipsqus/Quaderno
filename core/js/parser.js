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

/* ---- esercizi a scelta: la scorta ----
   Una lezione del tutore porta una sola risposta giusta e una
   scorta di sbagliate. La scorta non è un consiglio: è il
   contratto. Almeno otto risposte diverse, mai quella giusta,
   mai lo stesso errore due volte. Il confronto usa la piega della
   lingua, così «Hätte» e «hätte» sono la stessa risposta. */
Q.SCORTA_MINIMA = 8;

Q.piegaScelta = function (s) {
  var t = String(s == null ? "" : s).trim();
  if (Q.LINGUA && typeof Q.LINGUA.piegaConfronto === "function") return Q.LINGUA.piegaConfronto(t);
  if (typeof Q.normalizza === "function") return Q.normalizza(t);
  return t.toLowerCase().replace(/\s+/g, " ");
};

/* La scorta ripulita e i problemi trovati. I codici sono quelli
   che le due porte (parser e archivio) traducono nei loro
   messaggi: poolTipo, poolRisposta, poolDoppio, poolCorto. */
Q.controllaScorta = function (risposta, scorta) {
  var out = { scorta: [], problemi: [] };
  var visti = {}, giusta = Q.piegaScelta(risposta);
  function problema(codice) {
    if (out.problemi.indexOf(codice) === -1) out.problemi.push(codice);
  }
  (scorta || []).forEach(function (o) {
    if (typeof o !== "string") { problema("poolTipo"); return; }
    var s = o.trim();
    if (!s) return;
    var k = Q.piegaScelta(s);
    if (k === giusta) { problema("poolRisposta"); return; }
    if (visti[k]) { problema("poolDoppio"); return; }
    visti[k] = true;
    out.scorta.push(s);
  });
  if (out.scorta.length < Q.SCORTA_MINIMA) problema("poolCorto");
  return out;
};

/* Le sbagliate mostrabili di un esercizio a scelta, senza la
   risposta giusta e senza doppioni. Le vecchie lezioni non hanno
   la scorta: si ripiega sulle loro opzioni fisse. */
Q.scortaSbagliata = function (e) {
  if (!e) return [];
  var grezza = (Array.isArray(e.pool) && e.pool.length) ? e.pool
    : (Array.isArray(e.opzioni) ? e.opzioni : []);
  var ctrl = Q.controllaScorta(e.risposta, grezza);
  return ctrl.scorta;
};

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
  s = s.replace(/([^\n|])\s+((?:title|topic|type|q|a|options|rule|example)\s*:)/g, "$1\n$2");
  return s;
};

Q.parseBlocco = function (text) {
  var out = { titolo: lingua().lezioneVuota || "Untitled lesson", argomento: "",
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
  var visteDomande = {};
  function problemaScorta(codice) {
    var L = lingua();
    if (codice === "poolRisposta") return L.scortaRisposta || "The pool must not contain the correct answer:";
    if (codice === "poolDoppio") return L.scortaDoppia || "The pool repeats a wrong answer:";
    if (codice === "poolTipo") return L.scortaTipo || "The pool contains something that is not an answer:";
    return L.scortaCorta || "A choice exercise needs at least 8 distinct wrong answers in its pool:";
  }
  function lacune(q) { return (String(q || "").match(/_{3,}/g) || []).length; }
  while ((m = re.exec(text)) !== null) {
    var kind = m[1].toUpperCase(), body = m[2];
    if (kind === "LESSON") {
      var o = kv(body);
      if (o.title) out.titolo = o.title;
      if (o.topic) out.argomento = o.topic.trim();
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
      if (!x.q || !x.q.trim() || !x.a || !x.a.trim()) {
        out.problemi.push(lingua().senzaDomanda || "An EXERCISE block is missing q: or a:");
        continue;
      }
      var tipo = String(x.type || "").trim().toLowerCase();
      var dir = lingua().traduzioni ? lingua().traduzioni[tipo] : null;
      if (tipo !== "choice" && tipo !== "fill-blank" && !dir) {
        out.problemi.push((lingua().tipoSconosciuto || "An EXERCISE block has an unknown type:") + " " + (x.type || ""));
        continue;
      }
      if ((tipo === "choice" || tipo === "fill-blank") && lacune(x.q) !== 1) {
        out.problemi.push((lingua().lacunaMancante || "An exercise needs exactly one gap written ___ :") + " " + x.q);
        continue;
      }
      var chiaveDomanda = Q.piegaScelta(x.q);
      if (visteDomande[chiaveDomanda]) {
        out.problemi.push((lingua().domandaDoppia || "The lesson repeats an exercise question:") + " " + x.q);
        continue;
      }
      if (tipo === "choice") {
        /* La scorta di sbagliate: molte, simili alla risposta giusta,
           mai la risposta giusta, mai lo stesso doppione. L'app ne
           mostra 4 a caso a ogni giro. Il pool basta da solo: le
           lezioni dei tutori non portano una options-riga. */
        var grezza = (x.pool || "").split(";;").map(function (s) { return s.trim(); }).filter(Boolean);
        if (!x.pool || !String(x.pool).trim()) {
          out.problemi.push((lingua().scortaAssente || "A choice exercise needs a pool of at least 8 wrong answers:") + " " + x.q);
          continue;
        }
        var controllo = Q.controllaScorta(x.a, grezza);
        if (controllo.problemi.length) {
          controllo.problemi.forEach(function (codice) {
            out.problemi.push(problemaScorta(codice) + " " + x.q);
          });
          continue;
        }
        visteDomande[chiaveDomanda] = true;
        out.esercizi.push({
          tipo: "scelta", domanda: x.q, risposta: x.a,
          opzioni: [x.a].concat(controllo.scorta), pool: controllo.scorta
        });
      } else {
        /* fill-blank: la frase con la lacuna e la risposta da
           scrivere; niente scorta, niente opzioni. Le traduzioni
           restano per i blocchi vecchi: ogni lingua patentisce i
           propri tipi (translate-it-en, translate-de-en, …). Un tipo
           che nessuno conosce non entra. */
        visteDomande[chiaveDomanda] = true;
        if (dir) out.esercizi.push({ tipo: "traduzione", direzione: dir, domanda: x.q, risposta: x.a });
        else out.esercizi.push({ tipo: "completamento", domanda: x.q, risposta: x.a });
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
    argomento: l.argomento || "",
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
      /* La capsula è già una lezione salvata: deve passare la stessa
         porta della riserva, non solo quella del titolo. Se una sola
         lezione del file è sporca, il file intero resta fuori. */
      if (typeof Q.lezionePura === "function" && Q.lezionePura(l).length) return [];
      out.push(l);
    } catch (e) { return []; }
  }
  return out;
};
