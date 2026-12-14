/* ============================================================
   Notizbuch — Konjugationstabellen
   Schwache Verben werden aus den Regeln erzeugt; sein, haben,
   werden, die Modalverben und die wichtigsten starken Verben
   stehen von Hand. Die zusammengesetzten Zeiten entstehen von
   selbst aus dem Hilfsverb und dem Partizip II.
   ============================================================ */
window.Q = window.Q || {};

/* Die Stammform-Regeln der schwachen Verben.
   inf: Infinitiv; die Endungen -t/-d im Stamm (arbeiten, reden)
   und -eln/-ern (lächeln, ändern) bekommen ihre e-Wendungen,
   -ieren (studieren) bekommt ihr Partizip ohne ge-. */
Q.koniugiereSchwach = function (inf) {
  var eTief = /(el|er)n$/.test(inf);
  var st = eTief ? inf.slice(0, -1) : inf.slice(0, -2);
  var duExtra = /t$|d$/.test(st);
  var ichEnd = eTief ? (/eln$/.test(inf) ? st.slice(0, -2) + "le" : st + "e") : st + "e";
  var duEnd = eTief ? st + "st" : (duExtra ? st + "est" : (/[szß]$/.test(st) ? st + "t" : st + "st"));
  var erEnd = eTief ? st + "t" : (duExtra ? st + "et" : st + "t");
  var wirEnd = eTief ? st + "n" : st + "en";
  var t = {};
  t.pres = [ichEnd, duEnd, erEnd, wirEnd, erEnd, wirEnd];
  t.prät = [st + "te", st + "test", st + "te", st + "ten", st + "tet", st + "ten"];
  t.konj2 = t.prät;
  t.KI = [ichEnd, eTief ? st + "st" : st + "est", ichEnd, wirEnd, eTief ? st + "t" : st + "et", wirEnd];
  t.impr = [duExtra ? st + "e" : st, st + "en Sie", st + "en wir", erEnd];
  t.pI = st + "end";
  t.pp = Q.partizipZwei(inf, st);
  return t;
};

/* Das Partizip II der schwachen Verben: ge- ... -t, außer bei
   den untrennbaren Vorsilben und bei -ieren. */
Q.partizipZwei = function (inf, st) {
  var end = /t$|d$/.test(st) ? "et" : "t";
  if (/(?:ieren)$/.test(inf)) return st + end;
  if (/^(?:be|ge|er|ver|zer|ent|emp|miss|voll)/.test(inf)) return st + end;
  return "ge" + st + end;
};

/* Die drei Hilfsverben, vollständig: sie tragen die
   zusammengesetzten Zeiten aller anderen. */
Q.HILFSVERBEN = {
  haben: {
    pres: ["habe", "hast", "hat", "haben", "habt", "haben"],
    prät: ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"],
    konj2: ["hätte", "hättest", "hätte", "hätten", "hättet", "hätten"],
    KI: ["habe", "habest", "habe", "haben", "habet", "haben"]
  },
  sein: {
    pres: ["bin", "bist", "ist", "sind", "seid", "sind"],
    prät: ["war", "warst", "war", "waren", "wart", "waren"],
    konj2: ["wäre", "wärest", "wäre", "wären", "wäret", "wären"],
    KI: ["sei", "seist", "sei", "seien", "seiet", "seien"]
  },
  werden: {
    pres: ["werde", "wirst", "wird", "werden", "werdet", "werden"],
    prät: ["wurde", "wurdest", "wurde", "wurden", "wurdet", "wurden"],
    konj2: ["würde", "würdest", "würde", "würden", "würdet", "würden"],
    KI: ["werde", "werdest", "werde", "werden", "werdet", "werden"]
  }
};

/* Die starken und unregelmäßigen Verben: die Formen der einfachen
   Zeiten stehen von Hand. aux: Hilfsverb der zusammengesetzten
   Zeiten; pp: Partizip II; pI: Partizip I ("-": ungebräuchlich);
   impr: Imperativ (du, Sie, wir, ihr) — null: ohne Imperativ. */
Q.VERBI = [
  { inf: "sein", aux: "sein", pp: "gewesen", pI: "seiend", impr: ["sei", "seien Sie", "seien wir", "seid"],
    präs: ["bin", "bist", "ist", "sind", "seid", "sind"],
    prät: ["war", "warst", "war", "waren", "wart", "waren"],
    konj2: ["wäre", "wärest", "wäre", "wären", "wäret", "wären"],
    KI: ["sei", "seist", "sei", "seien", "seiet", "seien"] },
  { inf: "haben", aux: "haben", pp: "gehabt", pI: "habend", impr: ["hab", "haben Sie", "haben wir", "habt"],
    präs: ["habe", "hast", "hat", "haben", "habt", "haben"],
    prät: ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"],
    konj2: ["hätte", "hättest", "hätte", "hätten", "hättet", "hätten"] },
  { inf: "machen", aux: "haben", pp: "gemacht", pI: "machend", impr: ["mach", "machen Sie", "machen wir", "macht"] },
  { inf: "arbeiten", aux: "haben", pp: "gearbeitet", pI: "arbeitend", impr: ["arbeite", "arbeiten Sie", "arbeiten wir", "arbeitet"] },
  { inf: "lächeln", aux: "haben", pp: "gelächelt", pI: "lächelnd", impr: ["lächle", "lächeln Sie", "lächeln wir", "lächelt"] },
  { inf: "studieren", aux: "haben", pp: "studiert", pI: "studierend", impr: ["studiere", "studieren Sie", "studieren wir", "studiert"] },
  { inf: "gehören", aux: "haben", pp: "gehört", pI: "gehörend", impr: ["gehöre", "gehören Sie", "gehören wir", "gehört"] },
  { inf: "freuen", aux: "haben", pp: "gefreut", pI: "freuend", rifl: true, impr: ["freu dich", "freuen Sie sich", "freuen wir uns", "freut euch"] },
  { inf: "werden", aux: "sein", pp: "geworden", pI: "werdend", impr: ["werde", "werden Sie", "werden wir", "werdet"],
    präs: ["werde", "wirst", "wird", "werden", "werdet", "werden"],
    prät: ["wurde", "wurdest", "wurde", "wurden", "wurdet", "wurden"],
    konj2: ["würde", "würdest", "würde", "würden", "würdet", "würden"] },
  { inf: "können", aux: "haben", pp: "gekonnt", pI: "könnend", impr: null,
    präs: ["kann", "kannst", "kann", "können", "könnt", "können"],
    prät: ["konnte", "konntest", "konnte", "konnten", "konntet", "konnten"],
    konj2: ["könnte", "könntest", "könnte", "könnten", "könntet", "könnten"] },
  { inf: "müssen", aux: "haben", pp: "gemusst", pI: "müssend", impr: null,
    präs: ["muss", "musst", "muss", "müssen", "müsst", "müssen"],
    prät: ["musste", "musstest", "musste", "mussten", "musstet", "mussten"],
    konj2: ["müsste", "müsstest", "müsste", "müssten", "müsstet", "müssten"] },
  { inf: "wollen", aux: "haben", pp: "gewollt", pI: "wollend", impr: null,
    präs: ["will", "willst", "will", "wollen", "wollt", "wollen"],
    prät: ["wollte", "wolltest", "wollte", "wollten", "wolltet", "wollten"],
    konj2: ["wollte", "wolltest", "wollte", "wollten", "wolltet", "wollten"] },
  { inf: "sollen", aux: "haben", pp: "gesollt", pI: "sollend", impr: null,
    präs: ["soll", "sollst", "soll", "sollen", "sollt", "sollen"],
    prät: ["sollte", "solltest", "sollte", "sollten", "solltet", "sollten"],
    konj2: ["sollte", "solltest", "sollte", "sollten", "solltet", "sollten"] },
  { inf: "dürfen", aux: "haben", pp: "gedurft", pI: "dürfend", impr: null,
    präs: ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"],
    prät: ["durfte", "durftest", "durfte", "durften", "durftet", "durften"],
    konj2: ["dürfte", "dürftest", "dürfte", "dürften", "dürftet", "dürften"] },
  { inf: "mögen", aux: "haben", pp: "gemocht", pI: "mögend", impr: null,
    präs: ["mag", "magst", "mag", "mögen", "mögt", "mögen"],
    prät: ["mochte", "mochtest", "mochte", "mochten", "mochtet", "mochten"],
    konj2: ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"] },
  { inf: "wissen", aux: "haben", pp: "gewusst", pI: "wissend", impr: ["wisse", "wissen Sie", "wissen wir", "wisst"],
    präs: ["weiß", "weißt", "weiß", "wissen", "wisst", "wissen"],
    prät: ["wusste", "wusstest", "wusste", "wussten", "wusstet", "wussten"],
    konj2: ["wüsste", "wüstest", "wüsste", "wüssten", "wüstet", "wüssten"] },
  { inf: "gehen", aux: "sein", pp: "gegangen", pI: "gehend", impr: ["geh", "gehen Sie", "gehen wir", "geht"],
    präs: ["gehe", "gehst", "geht", "gehen", "geht", "gehen"],
    prät: ["ging", "gingst", "ging", "gingen", "gingt", "gingen"],
    konj2: ["ginge", "gingest", "ginge", "gingen", "ginget", "gingen"] },
  { inf: "kommen", aux: "sein", pp: "gekommen", pI: "kommend", impr: ["komm", "kommen Sie", "kommen wir", "kommt"],
    präs: ["komme", "kommst", "kommt", "kommen", "kommt", "kommen"],
    prät: ["kam", "kamest", "kam", "kamen", "kamt", "kamen"],
    konj2: ["käme", "kämest", "käme", "kämen", "kämet", "kämen"] },
  { inf: "fahren", aux: "sein", pp: "gefahren", pI: "fahrend", impr: ["fahr", "fahren Sie", "fahren wir", "fahrt"],
    präs: ["fahre", "fährst", "fährt", "fahren", "fahrt", "fahren"],
    prät: ["fuhr", "fuhrst", "fuhr", "fuhren", "fuhrt", "fuhren"],
    konj2: ["führe", "führest", "führe", "führen", "führet", "führen"] },
  { inf: "laufen", aux: "sein", pp: "gelaufen", pI: "laufend", impr: ["lauf", "laufen Sie", "laufen wir", "lauft"],
    präs: ["laufe", "läufst", "läuft", "laufen", "lauft", "laufen"],
    prät: ["lief", "liefst", "lief", "liefen", "lieft", "liefen"],
    konj2: ["liefe", "liefest", "liefe", "liefen", "liefet", "liefen"] },
  { inf: "bleiben", aux: "sein", pp: "geblieben", pI: "bleibend", impr: ["bleib", "bleiben Sie", "bleiben wir", "bleibt"],
    präs: ["bleibe", "bleibst", "bleibt", "bleiben", "bleibt", "bleiben"],
    prät: ["blieb", "bliebst", "blieb", "blieben", "bliebt", "blieben"],
    konj2: ["bliebe", "bliebest", "bliebe", "blieben", "bliebet", "blieben"] },
  { inf: "sprechen", aux: "haben", pp: "gesprochen", pI: "sprechend", impr: ["sprich", "sprechen Sie", "sprechen wir", "sprecht"],
    präs: ["spreche", "sprichst", "spricht", "sprechen", "sprecht", "sprechen"],
    prät: ["sprach", "sprachst", "sprach", "sprachen", "spracht", "sprachen"],
    konj2: ["spräche", "sprächest", "spräche", "sprächen", "sprächet", "sprächen"] },
  { inf: "essen", aux: "haben", pp: "gegessen", pI: "essend", impr: ["iss", "essen Sie", "essen wir", "esst"],
    präs: ["esse", "isst", "isst", "essen", "esst", "essen"],
    prät: ["aß", "aßest", "aß", "aßen", "aßt", "aßen"],
    konj2: ["äße", "äßest", "äße", "äßen", "äßet", "äßen"] },
  { inf: "trinken", aux: "haben", pp: "getrunken", pI: "trinkend", impr: ["trink", "trinken Sie", "trinken wir", "trinkt"],
    präs: ["trinke", "trinkst", "trinkt", "trinken", "trinkt", "trinken"],
    prät: ["trank", "trankst", "trank", "tranken", "trankt", "tranken"],
    konj2: ["tränke", "tränkest", "tränke", "tränken", "tränket", "tränken"] },
  { inf: "nehmen", aux: "haben", pp: "genommen", pI: "nehmend", impr: ["nimm", "nehmen Sie", "nehmen wir", "nehmt"],
    präs: ["nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nehmen"],
    prät: ["nahm", "nahmst", "nahm", "nahmen", "nahmt", "nahmen"],
    konj2: ["nähme", "nähmest", "nähme", "nähmen", "nähmet", "nähmen"] },
  { inf: "geben", aux: "haben", pp: "gegeben", pI: "gebend", impr: ["gib", "geben Sie", "geben wir", "gebt"],
    präs: ["gebe", "gibst", "gibt", "geben", "gebt", "geben"],
    prät: ["gab", "gabst", "gab", "gaben", "gabt", "gaben"],
    konj2: ["gäbe", "gäbest", "gäbe", "gäben", "gäbet", "gäben"] },
  { inf: "lesen", aux: "haben", pp: "gelesen", pI: "lesend", impr: ["lies", "lesen Sie", "lesen wir", "lest"],
    präs: ["lese", "liest", "liest", "lesen", "lest", "lesen"],
    prät: ["las", "lasest", "las", "lasen", "last", "lasen"],
    konj2: ["läse", "läsest", "läse", "läsen", "läset", "läsen"] },
  { inf: "sehen", aux: "haben", pp: "gesehen", pI: "sehend", impr: ["sieh", "sehen Sie", "sehen wir", "seht"],
    präs: ["sehe", "siehst", "sieht", "sehen", "seht", "sehen"],
    prät: ["sah", "sahst", "sah", "sahen", "saht", "sahen"],
    konj2: ["sähe", "sähest", "sähe", "sähen", "sähet", "sähen"] },
  { inf: "schlafen", aux: "haben", pp: "geschlafen", pI: "schlafend", impr: ["schlaf", "schlafen Sie", "schlafen wir", "schlaft"],
    präs: ["schlafe", "schläfst", "schläft", "schlafen", "schlaft", "schlafen"],
    prät: ["schlief", "schliefst", "schlief", "schliefen", "schlieft", "schliefen"],
    konj2: ["schliefe", "schliefest", "schliefe", "schliefen", "schliefet", "schliefen"] },
  { inf: "tragen", aux: "haben", pp: "getragen", pI: "tragend", impr: ["trag", "tragen Sie", "tragen wir", "tragt"],
    präs: ["trage", "trägst", "trägt", "tragen", "tragt", "tragen"],
    prät: ["trug", "trugst", "trug", "trugen", "trugt", "trugen"],
    konj2: ["trüge", "trügest", "trüge", "trügen", "trüget", "trügen"] },
  { inf: "schreiben", aux: "haben", pp: "geschrieben", pI: "schreibend", impr: ["schreib", "schreiben Sie", "schreiben wir", "schreibt"],
    präs: ["schreibe", "schreibst", "schreibt", "schreiben", "schreibt", "schreiben"],
    prät: ["schrieb", "schriebst", "schrieb", "schrieben", "schriebt", "schrieben"],
    konj2: ["schriebe", "schriebest", "schriebe", "schrieben", "schriebet", "schrieben"] },
  { inf: "finden", aux: "haben", pp: "gefunden", pI: "findend", impr: ["find", "finden Sie", "finden wir", "findet"],
    präs: ["finde", "findest", "findet", "finden", "findet", "finden"],
    prät: ["fand", "fandest", "fand", "fanden", "fandet", "fanden"],
    konj2: ["fände", "fändest", "fände", "fänden", "fändet", "fänden"] },
  { inf: "treffen", aux: "haben", pp: "getroffen", pI: "treffend", impr: ["triff", "treffen Sie", "treffen wir", "trefft"],
    präs: ["treffe", "triffst", "trifft", "treffen", "trefft", "treffen"],
    prät: ["traf", "trafst", "traf", "trafen", "traft", "trafen"],
    konj2: ["träfe", "träfest", "träfe", "träfen", "träfet", "träfen"] },
  { inf: "halten", aux: "haben", pp: "gehalten", pI: "haltend", impr: ["halt", "halten Sie", "halten wir", "haltet"],
    präs: ["halte", "hältst", "hält", "halten", "haltet", "halten"],
    prät: ["hielt", "hieltest", "hielt", "hielten", "hieltet", "hielten"],
    konj2: ["hielte", "hieltest", "hielte", "hielten", "hieltet", "hielten"] },
  { inf: "bringen", aux: "haben", pp: "gebracht", pI: "bringend", impr: ["bring", "bringen Sie", "bringen wir", "bringt"],
    präs: ["bringe", "bringst", "bringt", "bringen", "bringt", "bringen"],
    prät: ["brachte", "brachtest", "brachte", "brachten", "brachtet", "brachten"],
    konj2: ["brächte", "brächtest", "brächte", "brächten", "brächtet", "brächten"] },
  { inf: "denken", aux: "haben", pp: "gedacht", pI: "denkend", impr: ["denk", "denken Sie", "denken wir", "denkt"],
    präs: ["denke", "denkst", "denkt", "denken", "denkt", "denken"],
    prät: ["dachte", "dachtest", "dachte", "dachten", "dachtet", "dachten"],
    konj2: ["dächte", "dächtest", "dächte", "dächten", "dächtet", "dächten"] },
  { inf: "kennen", aux: "haben", pp: "gekannt", pI: "kennend", impr: ["kenn", "kennen Sie", "kennen wir", "kennt"],
    präs: ["kenne", "kennst", "kennt", "kennen", "kennt", "kennen"],
    prät: ["kannte", "kanntest", "kannte", "kannten", "kanntet", "kannten"],
    konj2: ["kennte", "kenntest", "kennte", "kennten", "kenntet", "kennten"] },
  { inf: "lernen", aux: "haben", pp: "gelernt", pI: "lernend", impr: ["lern", "lernen Sie", "lernen wir", "lernt"] },
  { inf: "wohnen", aux: "haben", pp: "gewohnt", pI: "wohnend", impr: ["wohn", "wohnen Sie", "wohnen wir", "wohnt"] },
  { inf: "spielen", aux: "haben", pp: "gespielt", pI: "spielend", impr: ["spiel", "spielen Sie", "spielen wir", "spielt"] },
  { inf: "sagen", aux: "haben", pp: "gesagt", pI: "sagend", impr: ["sag", "sagen Sie", "sagen wir", "sagt"] },
  { inf: "fragen", aux: "haben", pp: "gefragt", pI: "fragend", impr: ["frag", "fragen Sie", "fragen wir", "fragt"] }
];

/* Vervollständigt die Daten: die schwachen Verben werden nur
   einmal erzeugt. Einträge mit von Hand geschriebenen Zeilen
   (präs, prät, konj2) behalten den Rest aus den Regeln: wenige
   Formen genügen für ein Verbum, das nur teilweise unregelmäßig
   ist. */
Q.PREP_VERBI = function () {
  var P = ["mich", "dich", "sich", "uns", "euch", "sich"];
  Q.VERBI.forEach(function (v) {
    if (!v.t) {
      v.t = Q.koniugiereSchwach(v.inf);
      if (v.präs) v.t.pres = v.präs;
      if (v.prät) {
        v.t.prät = v.prät;
        v.t.konj2 = v.konj2 || v.prät;
      }
      if (v.konj2) v.t.konj2 = v.konj2;
      if (v.KI) v.t.KI = v.KI;
      if (v.impr) v.t.impr = v.impr;
      if (v.impr === null) v.t.impr = null;
      if (v.pp) v.t.pp = v.pp;
      if (v.pI) v.t.pI = v.pI;
      v.regolare = !v.präs && !v.prät && !v.konj2;
      if (v.rifl) {
        ["pres", "prät", "konj2", "KI"].forEach(function (k) {
          if (v.t[k]) v.t[k] = v.t[k].map(function (f, i) { return f + " " + P[i]; });
        });
      }
    }
  });
};
Q.PREP_VERBI();

/* Die zusammengesetzten Zeiten: Hilfsverb konjugiert + Partizip II.
   Reflexive Verben tragen ihr Pronomen vor jeder Form. */
Q.composti = function (v) {
  var aux = Q.HILFSVERBEN[v.aux], wer = Q.HILFSVERBEN.werden;
  var P = v.rifl ? ["mich", "dich", "sich", "uns", "euch", "sich"] : null;
  var C = {};
  var mappa = function (forme, hinten) {
    return forme.map(function (f, i) {
      var rest = Array.isArray(hinten) ? hinten[i] : hinten;
      return (P ? P[i] + " " : "") + f + " " + rest;
    });
  };
  C.perf = mappa(aux.pres, v.pp);
  C.plus = mappa(aux.prät, v.pp);
  C.fut1 = mappa(wer.pres, v.inf);
  C.fut2 = mappa(wer.pres, v.pp + " " + (v.aux === "sein" ? "sein" : "haben"));
  C.konj2Perf = mappa(aux.konj2, v.pp);
  C.kiPerf = mappa(aux.KI, v.pp);
  C.infPerf = v.pp + " " + (v.aux === "sein" ? "sein" : "haben");
  return C;
};

Q._verbo = "sein";
Q._verboCustom = ""; Q._verboCustomErr = "";
Q.scegliVerbo = function (inf) { Q._verbo = inf; Q.render(); };

/* Das von Hand geschriebene Verbum: Infinitiv, auch reflexiv
   ("sich freuen") und mit den untrennbaren Vorsilben. Nur die
   Form des Infinitivs wird angenommen; konjugiert wird mit den
   Regeln der schwachen Verben. */
Q.verboValido = function (testo) {
  var v = String(testo || "").trim().toLowerCase();
  if (!v) return null;
  var rifl = false;
  if (/^sich\s+/.test(v)) { rifl = true; v = v.replace(/^sich\s+/, ""); }
  var m = v.match(/^([a-zäöüß]+)en$/);
  if (!m) return null;
  return { inf: rifl ? "sich " + v : v, base: v, rad: m[1], rifl: rifl };
};

Q.coniugaVerbo = function (p) {
  var t = Q.koniugiereSchwach(p.base);
  if (p.rifl) {
    ["pres", "prät", "konj2", "KI"].forEach(function (k) {
      if (t[k]) t[k] = t[k].map(function (f, i) {
        var P = ["mich", "dich", "sich", "uns", "euch", "sich"];
        return f + " " + P[i];
      });
    });
  }
  return t;
};

Q.verboCostruito = function (inf) {
  var p = Q.verboValido(inf);
  if (!p) return null;
  var t = Q.coniugaVerbo(p);
  return {
    inf: p.inf, aux: "haben", pp: t.pp, pI: t.pI,
    t: t, regolare: true, suMisura: true, rifl: p.rifl
  };
};

Q.coniugaCustom = function () {
  var el = document.getElementById("verbo-nuovo");
  var p = Q.verboValido(el ? el.value : "");
  Q._verboCustomErr = "";
  if (!p) {
    Q._verboCustomErr = "Schreibe ein Verbum im Infinitiv auf -en (auch mit sich: „sich freuen“, und mit untrennbarer Vorsilbe: „verstehen“).";
  } else {
    var noto = null;
    Q.VERBI.forEach(function (x) { if (x.inf === p.base || x.inf === p.inf) noto = x; });
    Q._verboCustom = "";
    if (noto) { Q._verbo = noto.inf; Q._verboScelto = noto.inf; Q._verbiAperti = false; }
    else { Q._verboCustom = p.inf; Q._verbo = p.inf; }
  }
  Q.render();
};

/* Die Sicht ist eine einzige, in core/js/app.js: hier steht nur die
   Struktur der Zeiten und die Personen — Sachen der Sprache. */
Q.verbiPersone = function () { return ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"]; };

/* Die Reihenfolge der alten Tabelle, Reihe für Reihe: die ersten
   zwei Spalten Indikativ, die anderen zwei der Reihe nach —
   Konjunktiv auf den ersten beiden Zeilen, dann der Imperativ.
   Infinite Formen schließen als normale Zellen ab. Die Reihen
   bleiben ausgerichtet: Präsens über Konjunktiv I, Präteritum
   über Konjunktiv II, Futur über dem Imperativ. Jede Zelle trägt
   klein den Modus und in Gold die kurze Zeit — so sehen alle
   Zellen gleich aus, in beiden Heften. */
Q.verbiGriglia = function (v, C) {
  var t = function (modo, titolo, forme, persone) {
    return persone ? { modo: modo, titolo: titolo, forme: forme, persone: persone } : { modo: modo, titolo: titolo, forme: forme };
  };
  var persImp = ["du", "Sie", "wir", "ihr"];
  var g = [
    t("Indikativ", "Präsens", v.t.pres),
    t("Indikativ", "Perfekt", C.perf),
    t("Konjunktiv", "I", v.t.KI),
    t("Konjunktiv", "I Perfekt", C.kiPerf),

    t("Indikativ", "Präteritum", v.t.prät),
    t("Indikativ", "Plusquamperfekt", C.plus),
    t("Konjunktiv", "II", v.t.konj2),
    t("Konjunktiv", "II Perfekt", C.konj2Perf),

    t("Indikativ", "Futur I", C.fut1),
    t("Indikativ", "Futur II", C.fut2)
  ];
  if (v.t.impr) g.push(t("Imperativ", "Gegenwart", v.t.impr, persImp));
  else g.push({ nota: "Ohne Imperativ." });
  g.push(
    { modo: "", titolo: "Infinitiv", forme: [v.inf, "zu " + v.inf, C.infPerf], persone: ["Gegenwart", "zu-Infinitiv", "Vergangenheit"], aCapo: true },
    t("", "Partizip", [(v.pI || v.t.pI || "-").trim(), v.pp], ["Partizip I", "Partizip II"])
  );
  return g;
};

Q.verbiSuggeri = function (v, C) {
  return (v.suMisura ? '<p class="hint">Nach den Regeln der schwachen Verben gebaut (Hilfsverb haben' +
    (v.rifl ? ", reflexives Verbum" : "") +
    '); die berühmten unregelmäßigen Partizipien werden erkannt (gesprochen, geschrieben, gefunden…). ' +
    "Wenn eine Form nicht stimmt, ist das Verbum stark.</p>" : "");
};
