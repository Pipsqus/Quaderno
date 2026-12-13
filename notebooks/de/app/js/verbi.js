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
    prät: ["aß", "aßt", "aß", "aßen", "aßt", "aßen"],
    konj2: ["äße", "äßest", "äße", "äßen", "äßet", "äßen"] },
  { inf: "trinken", aux: "haben", pp: "getrunken", pI: "trinkend", impr: ["trink", "trinken Sie", "trinken wir", "trinkt"],
    präs: ["trinke", "trinkst", "trinkt", "trinken", "trinkt", "trinken"],
    prät: ["trank", "trankst", "trank", "tranken", "trankt", "tranken"],
    konj2: ["tränke", "tränkest", "tränke", "tränken", "tränket", "tränken"] },
  { inf: "nehmen", aux: "haben", pp: "genommen", pI: "nehmend", impr: ["nimm", "nehmen Sie", "nehmen wir", "nehmt"],
    präs: ["nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nehmen"],
    prät: ["nahm", "nahmst", "nahm", "nahmen", "naht", "nahmen"],
    konj2: ["nähme", "nähmest", "nähme", "nähmen", "nähmet", "nähmen"] },
  { inf: "geben", aux: "haben", pp: "gegeben", pI: "gebend", impr: ["gib", "geben Sie", "geben wir", "gebt"],
    präs: ["gebe", "gibst", "gibt", "geben", "gebt", "geben"],
    prät: ["gab", "gabst", "gab", "gaben", "gabt", "gaben"],
    konj2: ["gäbe", "gäbest", "gäbe", "gäben", "gäbet", "gäben"] },
  { inf: "lesen", aux: "haben", pp: "gelesen", pI: "lesend", impr: ["lies", "lesen Sie", "lesen wir", "lest"],
    präs: ["lese", "liest", "liest", "lesen", "lest", "lesen"],
    prät: ["las", "lasst", "las", "lasen", "last", "lasen"],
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
    konj2: ["schribe", "schriebest", "schribe", "schrieben", "schriebet", "schrieben"] },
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
    if (noto) { Q._verbo = noto.inf; }
    else { Q._verboCustom = p.inf; Q._verbo = p.inf; }
  }
  Q.render();
};

Q.viewVerbi = function () {
  var v = null;
  Q.VERBI.forEach(function (x) { if (x.inf === Q._verbo) v = x; });
  if (!v && Q._verboCustom === Q._verbo) v = Q.verboCostruito(Q._verboCustom);
  if (!v) v = Q.VERBI[0];
  var C = Q.composti(v);
  var pers = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"];
  var persImp = ["du", "Sie", "wir", "ihr"];

  /* Alles steht in einem einzigen Raster: vier Spalten für das
     Indikativ, vier für den Konjunktiv, dieselben Zeilen für
     beide — so bleibt Präteritum über Konjunktiv II und Futur
     über dem Imperativ, Zeile für Zeile. Auf schmalen Bild-
     schirmen rutscht eine Hälfte unter die andere. */
  var vgstil = '<style>' +
    '.vgrid8{display:grid;grid-template-columns:64px minmax(76px,1fr) 64px minmax(88px,1.15fr) 16px 64px minmax(76px,1fr) 64px minmax(88px,1.15fr);column-gap:8px;align-items:baseline}' +
    '.vg-i{grid-column:1/5;grid-row:1;text-align:center;text-transform:uppercase;letter-spacing:.05em}.vg-k{grid-column:6/10;grid-row:1;text-align:center;text-transform:uppercase;letter-spacing:.05em}' +
    '.vg-l1{grid-column:1/3}.vg-l2{grid-column:3/5}.vg-r1{grid-column:6/8}.vg-r2{grid-column:8/10}' +
    '.vg-pl{grid-column:1}.vg-fl{grid-column:2}.vg-pl2{grid-column:3}.vg-fl2{grid-column:4}' +
    '.vg-pr{grid-column:6}.vg-fr{grid-column:7}.vg-pr2{grid-column:8}.vg-fr2{grid-column:9}' +
    '.vg-inf{grid-column:8/10;grid-row:16/19}.vg-part{grid-column:8/10;grid-row:19/22}' +
    '@media(max-width:900px){' +
    '.vgrid8{grid-template-columns:64px minmax(76px,1fr) 64px minmax(88px,1.15fr)}' +
    '.vgrid8>*{grid-row:auto;grid-column:auto}' +
    '.vg-k{display:none}' +
    '.vg-i,.vg-l1,.vg-l2,.vg-r1,.vg-r2{grid-column:1/5}' +
    '.vg-inf,.vg-part{grid-column:2/5}' +
    '.vg-pl,.vg-pr,.vg-pl2,.vg-pr2{grid-column:1}' +
    '.vg-fl,.vg-fr,.vg-fl2,.vg-fr2{grid-column:2/5}}' +
    '</style>';

  var kopf = function (kl, titel, reihe) {
    return '<h5 class="' + kl + '" style="grid-row:' + reihe + ';color:var(--accent);font-size:15px;letter-spacing:.02em;font-weight:600;margin:5px 0 4px">' + titel + "</h5>";
  };
  var zper = function (kl, wer, reihe) {
    return '<span class="' + kl + ' vper" style="grid-row:' + reihe + ';padding:2.5px 0;border-bottom:1px dotted var(--line)">' + wer + "</span>";
  };
  var zform = function (kl, form, reihe) {
    return '<span class="' + kl + ' vform" style="grid-row:' + reihe + ';padding:2.5px 0;border-bottom:1px dotted var(--line);text-align:left">' + Q.esc(form) + "</span>";
  };
  var paar = function (halfe, t1, f1, t2, f2, kopfR) {
    var kl = halfe === "l" ? ["vg-pl", "vg-fl", "vg-pl2", "vg-fl2"] : ["vg-pr", "vg-fr", "vg-pr2", "vg-fr2"];
    var hk = halfe === "l" ? ["vg-l1", "vg-l2"] : ["vg-r1", "vg-r2"];
    var h = kopf(hk[0], t1, kopfR) + kopf(hk[1], t2, kopfR);
    for (var i = 0; i < pers.length; i++) {
      var r = kopfR + 1 + i;
      h += zper(kl[0], pers[i], r) + zform(kl[1], f1[i], r) + zper(kl[2], pers[i], r) + zform(kl[3], f2[i], r);
    }
    return h;
  };

  var chips = Q.VERBI.map(function (x) {
    var irregolare = !x.regolare;
    return '<button class="' + (x.inf === v.inf ? "active" : "") + '" onclick="Q.scegliVerbo(\'' + x.inf + '\')">' +
      Q.esc(x.inf.charAt(0).toUpperCase() + x.inf.slice(1)) + (irregolare ? "<sup>*</sup>" : "") + "</button>";
  }).join("");

  var h = '<div class="card"><h3>Verbum: ' + Q.esc(v.inf.charAt(0).toUpperCase() + v.inf.slice(1)) +
    '<span class="badge' + (v.regolare ? " grey" : "") + '" style="margin-left:10px">' + (v.regolare ? "schwach" : "stark/unregelmäßig") + "</span></h3>" +
    '<div class="verb-custom">' +
    '<input type="text" id="verbo-nuovo" placeholder="Ein anderes Verbum" value="' + Q.esc(Q._verboCustom) + '" ' +
    'onkeydown="if (event.key === \'Enter\') Q.coniugaCustom()">' +
    '<button class="btn ghost" onclick="Q.coniugaCustom()">Konjugieren</button>' +
    (Q._verboCustomErr ? '<p class="hint" style="color:var(--rosso);font-size:12px;flex-basis:100%;margin:4px 0 0">' + Q.esc(Q._verboCustomErr) + "</p>" : "") +
    "</div>" +
    '<div class="verb-layout">' +
    '<div class="verb-side"><div class="verb-chips">' + chips + "</div>" +
    '<p class="hint" style="font-size:11.5px;margin:8px 0 0">* stark oder unregelmäßig</p></div>' +
    '<div class="verb-main">' + vgstil +
    '<div class="vgrid8">' +
      '<h4 class="vg-i" style="grid-row:1;font-family:var(--schrift-h, Georgia, serif);font-size:22px;margin:14px 0 10px">Indikativ</h4>' +
      '<h4 class="vg-k" style="grid-row:1;font-family:var(--schrift-h, Georgia, serif);font-size:22px;margin:14px 0 10px">Konjunktiv</h4>' +
      paar("l", "Präsens", v.t.pres, "Perfekt", C.perf, 2) +
      paar("l", "Präteritum", v.t.prät, "Plusquamperfekt", C.plus, 9) +
      paar("l", "Futur I", C.fut1, "Futur II", C.fut2, 16) +
      paar("r", "Konjunktiv I", v.t.KI, "Konjunktiv I Perfekt", C.kiPerf, 2) +
      paar("r", "Konjunktiv II", v.t.konj2, "Konjunktiv II Perfekt", C.konj2Perf, 9) +
      (v.t.impr
        ? (function () {
            var kopfMo = 'font-family:var(--schrift-h, Georgia, serif);font-size:22px;text-transform:uppercase;letter-spacing:.05em;text-align:center;font-weight:600;margin:14px 0 10px';
            var ih = '<h4 style="grid-column:6/8;grid-row:16;' + kopfMo + '">Imperativ</h4>';
            for (var i = 0; i < persImp.length; i++) {
              ih += zper("vg-pr", persImp[i], 17 + i) + zform("vg-fr", v.t.impr[i], 17 + i);
            }
            return ih;
          })()
        : '<p class="hint" style="grid-column:6/8;grid-row:16">Ohne Imperativ.</p>') +
      '<div class="vg-inf"><h4 style="font-family:var(--schrift-h, Georgia, serif);font-size:22px;text-transform:uppercase;letter-spacing:.05em;text-align:center;font-weight:600;margin:14px 0 10px">Infinitiv</h4>' +
      '<div class="vrow" style="display:block;padding:3px 0"><span class="vper" style="display:block;font-size:11.5px;opacity:.75;border-bottom:none;padding:0">Gegenwart</span> <span class="vform" style="display:block;text-align:left;border-bottom:none;padding:1px 0 0">' + Q.esc(v.inf) + "</span></div>" +
      '<div class="vrow" style="display:block;padding:3px 0"><span class="vper" style="display:block;font-size:11.5px;opacity:.75;border-bottom:none;padding:0">zu-Infinitiv</span> <span class="vform" style="display:block;text-align:left;border-bottom:none;padding:1px 0 0">' + Q.esc("zu " + v.inf) + "</span></div>" +
      '<div class="vrow" style="display:block;padding:3px 0"><span class="vper" style="display:block;font-size:11.5px;opacity:.75;border-bottom:none;padding:0">Vergangenheit</span> <span class="vform" style="display:block;text-align:left;border-bottom:none;padding:1px 0 0">' + Q.esc(C.infPerf) + "</span></div></div>" +
      '<div class="vg-part"><h4 style="font-family:var(--schrift-h, Georgia, serif);font-size:22px;text-transform:uppercase;letter-spacing:.05em;text-align:center;font-weight:600;margin:14px 0 10px">Partizip</h4>' +
      '<div class="vrow" style="display:block;padding:3px 0"><span class="vper" style="display:block;font-size:11.5px;opacity:.75;border-bottom:none;padding:0">Partizip I</span> <span class="vform" style="display:block;text-align:left;border-bottom:none;padding:1px 0 0">' + Q.esc((v.pI || v.t.pI || "-").trim()) + "</span></div>" +
      '<div class="vrow" style="display:block;padding:3px 0"><span class="vper" style="display:block;font-size:11.5px;opacity:.75;border-bottom:none;padding:0">Partizip II</span> <span class="vform" style="display:block;text-align:left;border-bottom:none;padding:1px 0 0">' + Q.esc(v.pp) + "</span></div></div>" +
      "</div>" +
    "</div></div>" +
    (v.suMisura ? '<p class="hint">Nach den Regeln der schwachen Verben gebaut (Hilfsverb haben' +
      (v.rifl ? ", reflexives Verbum" : "") +
      '); die berühmten unregelmäßigen Partizipien werden erkannt (gesprochen, geschrieben, gefunden…). ' +
      "Wenn eine Form nicht stimmt, ist das Verbum stark.</p>" : "") +
    "</div>";
  return h;
};
