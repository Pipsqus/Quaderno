/* ============================================================
   Quaderno — tavole di coniugazione
   Verbi regolari generati dalle regole, irregolari a mano.
   Tempi composti generati dall'ausiliare + participio passato.
   ============================================================ */
window.Q = window.Q || {};

/* Genera le forme semplici di un verbo regolare.
   inf: infinito; isc: true per i verbi in -isc (finire). */
Q.coniugaRegolare = function (inf, isc) {
  var con = inf.slice(-3);
  var rad = inf.slice(0, -3);
  var t = {};
  if (con === "are") {
    /* Nei verbi in -iare (mangiare, cominciare, sciare) la i della
       radice non si raddoppia né si conserva davanti a i ed e:
       mangi, mangiamo, mangino, mangerò, mangerei. Nei verbi in
       -care e -gare (cercare, pregare) la c e la g sonore prendono
       la h davanti a e e i: cerchi, cerchiamo, cercherò. */
    var f = function (des) {
      var r = rad;
      if (/[cg]$/.test(rad) && /^[ei]/.test(des)) r = rad + "h";
      else if (/i$/.test(rad) && /^[ie]/.test(des)) r = rad.slice(0, -1);
      return r + des;
    };
    t.pres = [f("o"), f("i"), f("a"), f("iamo"), f("ate"), f("ano")];
    t.imp = [f("avo"), f("avi"), f("ava"), f("avamo"), f("avate"), f("avano")];
    t.rem = [f("ai"), f("asti"), f("ò"), f("ammo"), f("aste"), f("arono")];
    t.fut = [f("erò"), f("erai"), f("erà"), f("eremo"), f("erete"), f("eranno")];
    t.cpres = [f("i"), f("i"), f("i"), f("iamo"), f("iate"), f("ino")];
    t.cimp = [f("assi"), f("assi"), f("asse"), f("assimo"), f("aste"), f("assero")];
    t.cond = [f("erei"), f("eresti"), f("erebbe"), f("eremmo"), f("ereste"), f("erebbero")];
    t.impr = [f("a"), f("i"), f("iamo"), f("ate"), f("ino")];
    t.ppt = f("ante");
    t.ger = f("ando");
  } else if (con === "ere") {
    t.pres = [rad + "o", rad + "i", rad + "e", rad + "iamo", rad + "ete", rad + "ono"];
    t.imp = [rad + "evo", rad + "evi", rad + "eva", rad + "evamo", rad + "evate", rad + "evano"];
    t.rem = [rad + "etti", rad + "esti", rad + "ette", rad + "emmo", rad + "este", rad + "ettero"];
    t.fut = [rad + "erò", rad + "erai", rad + "erà", rad + "eremo", rad + "erete", rad + "eranno"];
    t.cpres = [rad + "a", rad + "a", rad + "a", rad + "iamo", rad + "iate", rad + "ano"];
    t.cimp = [rad + "essi", rad + "essi", rad + "esse", rad + "essimo", rad + "este", rad + "essero"];
    t.cond = [rad + "erei", rad + "eresti", rad + "erebbe", rad + "eremmo", rad + "ereste", rad + "erebbero"];
    t.impr = [rad + "i", rad + "a", rad + "iamo", rad + "ete", rad + "ano"];
    t.ppt = rad + "ente";
    t.ger = rad + "endo";
  } else { /* -ire */
    if (isc) {
      t.pres = [rad + "isco", rad + "isci", rad + "isce", rad + "iamo", rad + "ite", rad + "iscono"];
      t.cpres = [rad + "isca", rad + "isca", rad + "isca", rad + "iamo", rad + "iate", rad + "iscano"];
      t.impr = [rad + "isci", rad + "isca", rad + "iamo", rad + "ite", rad + "iscano"];
    } else {
      t.pres = [rad + "o", rad + "i", rad + "e", rad + "iamo", rad + "ite", rad + "ono"];
      t.cpres = [rad + "a", rad + "a", rad + "a", rad + "iamo", rad + "iate", rad + "ano"];
      t.impr = [rad + "i", rad + "a", rad + "iamo", rad + "ite", rad + "ano"];
    }
    t.imp = [rad + "evo", rad + "evi", rad + "eva", rad + "evamo", rad + "evate", rad + "evano"];
    t.rem = [rad + "ii", rad + "isti", rad + "ì", rad + "immo", rad + "iste", rad + "irono"];
    t.fut = [rad + "irò", rad + "irai", rad + "irà", rad + "iremo", rad + "irete", rad + "iranno"];
    t.cimp = [rad + "issi", rad + "issi", rad + "isse", rad + "issimo", rad + "iste", rad + "issero"];
    t.cond = [rad + "irei", rad + "iresti", rad + "irebbe", rad + "iremmo", rad + "ireste", rad + "irebbero"];
    t.ppt = rad + "ente";
    t.ger = rad + "endo";
  }
  return t;
};

/* Verbi irregolari: le forme semplici si scrivono a mano.
   aux: ausiliare dei tempi composti; pp: participio passato;
   ppt: participio presente ("-": in disuso); ger: gerundio. */
Q.VERBI = [
  { inf: "essere", aux: "essere", pp: "stato", ppt: "essente", ger: "essendo",
    t: {
      pres: ["sono", "sei", "è", "siamo", "siete", "sono"],
      imp: ["ero", "eri", "era", "eravamo", "eravate", "erano"],
      rem: ["fui", "fosti", "fu", "fummo", "foste", "furono"],
      fut: ["sarò", "sarai", "sarà", "saremo", "sarete", "saranno"],
      cpres: ["sia", "sia", "sia", "siamo", "siate", "siano"],
      cimp: ["fossi", "fossi", "fosse", "fossimo", "foste", "fossero"],
      cond: ["sarei", "saresti", "sarebbe", "saremmo", "sareste", "sarebbero"],
      impr: ["sii", "sia", "siamo", "siate", "siano"]
    } },
  { inf: "avere", aux: "avere", pp: "avuto", ppt: "avente", ger: "avendo",
    t: {
      pres: ["ho", "hai", "ha", "abbiamo", "avete", "hanno"],
      imp: ["avevo", "avevi", "aveva", "avevamo", "avevate", "avevano"],
      rem: ["ebbi", "avesti", "ebbe", "avemmo", "aveste", "ebbero"],
      fut: ["avrò", "avrai", "avrà", "avremo", "avrete", "avranno"],
      cpres: ["abbia", "abbia", "abbia", "abbiamo", "abbiate", "abbiano"],
      cimp: ["avessi", "avessi", "avesse", "avessimo", "aveste", "avessero"],
      cond: ["avrei", "avresti", "avrebbe", "avremmo", "avreste", "avrebbero"],
      impr: ["abbi", "abbia", "abbiamo", "abbiate", "abbiano"]
    } },

  { inf: "parlare", aux: "avere", pp: "parlato" },
  { inf: "credere", aux: "avere", pp: "creduto" },
  { inf: "finire", aux: "avere", pp: "finito", isc: true },
  { inf: "dormire", aux: "avere", pp: "dormito" },
  { inf: "fare", aux: "avere", pp: "fatto", ppt: "facente", ger: "facendo",
    t: {
      pres: ["faccio", "fai", "fa", "facciamo", "fate", "fanno"],
      imp: ["facevo", "facevi", "faceva", "facevamo", "facevate", "facevano"],
      rem: ["feci", "facesti", "fece", "facemmo", "faceste", "fecero"],
      fut: ["farò", "farai", "farà", "faremo", "farete", "faranno"],
      cpres: ["faccia", "faccia", "faccia", "facciamo", "facciate", "facciano"],
      cimp: ["facessi", "facessi", "facesse", "facessimo", "faceste", "facessero"],
      cond: ["farei", "faresti", "farebbe", "faremmo", "fareste", "farebbero"],
      impr: ["fai", "faccia", "facciamo", "fate", "facciano"]
    } },
  { inf: "andare", aux: "essere", pp: "andato", ppt: "andante", ger: "andando",
    t: {
      pres: ["vado", "vai", "va", "andiamo", "andate", "vanno"],
      imp: ["andavo", "andavi", "andava", "andavamo", "andavate", "andavano"],
      rem: ["andai", "andasti", "andò", "andammo", "andaste", "andarono"],
      fut: ["andrò", "andrai", "andrà", "andremo", "andrete", "andranno"],
      cpres: ["vada", "vada", "vada", "andiamo", "andiate", "vadano"],
      cimp: ["andassi", "andassi", "andasse", "andassimo", "andaste", "andassero"],
      cond: ["andrei", "andresti", "andrebbe", "andremmo", "andreste", "andrebbero"],
      impr: ["vai", "vada", "andiamo", "andate", "vadano"]
    } },
  { inf: "potere", aux: "avere", pp: "potuto", ppt: "-", ger: "potendo",
    t: {
      pres: ["posso", "puoi", "può", "possiamo", "potete", "possono"],
      imp: ["potevo", "potevi", "poteva", "potevamo", "potevate", "potevano"],
      rem: ["potei", "potesti", "poté", "potemmo", "poteste", "poterono"],
      fut: ["potrò", "potrai", "potrà", "potremo", "potrete", "potranno"],
      cpres: ["possa", "possa", "possa", "possiamo", "possiate", "possano"],
      cimp: ["potessi", "potessi", "potesse", "potessimo", "poteste", "potessero"],
      cond: ["potrei", "potresti", "potrebbe", "potremmo", "potreste", "potrebbero"],
      impr: null
    } },
  { inf: "volere", aux: "avere", pp: "voluto", ppt: "-", ger: "volendo",
    t: {
      pres: ["voglio", "vuoi", "vuole", "vogliamo", "volete", "vogliono"],
      imp: ["volevo", "volevi", "voleva", "volevamo", "volevate", "volevano"],
      rem: ["volli", "volesti", "volle", "vollemmo", "voleste", "vollero"],
      fut: ["vorrò", "vorrai", "vorrà", "vorremo", "vorrete", "vorranno"],
      cpres: ["voglia", "voglia", "voglia", "vogliamo", "vogliate", "vogliano"],
      cimp: ["volessi", "volessi", "volesse", "volessimo", "voleste", "volessero"],
      cond: ["vorrei", "vorresti", "vorrebbe", "vorremmo", "vorreste", "vorrebbero"],
      impr: null
    } },
  { inf: "dovere", aux: "avere", pp: "dovuto", ppt: "-", ger: "dovendo",
    t: {
      pres: ["devo", "devi", "deve", "dobbiamo", "dovete", "devono"],
      imp: ["dovevo", "dovevi", "doveva", "dovevamo", "dovevate", "dovevano"],
      rem: ["dovetti", "dovesti", "dovette", "dovemmo", "doveste", "dovettero"],
      fut: ["dovrò", "dovrai", "dovrà", "dovremo", "dovrete", "dovranno"],
      cpres: ["debba", "debba", "debba", "dobbiamo", "dobbiate", "debbano"],
      cimp: ["dovessi", "dovessi", "dovesse", "dovessimo", "doveste", "dovessero"],
      cond: ["dovrei", "dovresti", "dovrebbe", "dovremmo", "dovreste", "dovrebbero"],
      impr: null
    } },
  { inf: "venire", aux: "essere", pp: "venuto", ppt: "-", ger: "venendo",
    t: {
      pres: ["vengo", "vieni", "viene", "veniamo", "venite", "vengono"],
      imp: ["venivo", "venivi", "veniva", "venivamo", "venivate", "venivano"],
      rem: ["venni", "vennisti", "venne", "vennimo", "venniste", "vennero"],
      fut: ["verrò", "verrai", "verrà", "verremo", "verrete", "verranno"],
      cpres: ["venga", "venga", "venga", "veniamo", "veniate", "vengano"],
      cimp: ["venissi", "venissi", "venisse", "venissimo", "veniste", "venissero"],
      cond: ["verrei", "verresti", "verrebbe", "verremmo", "verreste", "verrebbero"],
      impr: ["vieni", "venga", "veniamo", "venite", "vengano"]
    } },
  { inf: "stare", aux: "essere", pp: "stato", ppt: "stante", ger: "stando",
    t: {
      pres: ["sto", "stai", "sta", "stiamo", "state", "stanno"],
      imp: ["stavo", "stavi", "stava", "stavamo", "stavate", "stavano"],
      rem: ["stetti", "stesti", "stette", "stemmo", "steste", "stettero"],
      fut: ["starò", "starai", "starà", "staremo", "starete", "staranno"],
      cpres: ["stia", "stia", "stia", "stiamo", "stiate", "stiano"],
      cimp: ["stessi", "stessi", "stesse", "stessimo", "steste", "stessero"],
      cond: ["starei", "staresti", "starebbe", "staremmo", "stareste", "starebbero"],
      impr: ["stai", "stia", "stiamo", "state", "stiano"]
    } },
  { inf: "sapere", aux: "avere", pp: "saputo", ppt: "sapente", ger: "sapendo",
    t: {
      pres: ["so", "sai", "sa", "sappiamo", "sapete", "sanno"],
      imp: ["sapevo", "sapevi", "sapeva", "sapevamo", "sapevate", "sapevano"],
      rem: ["seppi", "sapesti", "seppe", "sapemmo", "sapeste", "seppero"],
      fut: ["saprò", "saprai", "saprà", "sapremo", "saprete", "sapranno"],
      cpres: ["sappia", "sappia", "sappia", "sappiamo", "sappiate", "sappiano"],
      cimp: ["sapessi", "sapessi", "sapesse", "sapessimo", "sapeste", "sapessero"],
      cond: ["saprei", "sapresti", "saprebbe", "sapremmo", "sapreste", "saprebbero"],
      impr: ["sappi", "sappia", "sappiamo", "sapete", "sappiano"]
    } },
  { inf: "dire", aux: "avere", pp: "detto", ppt: "dicente", ger: "dicendo",
    t: {
      pres: ["dico", "dici", "dice", "diciamo", "dite", "dicono"],
      imp: ["dicevo", "dicevi", "diceva", "dicevamo", "dicevate", "dicevano"],
      rem: ["dissi", "dicesti", "disse", "dicemmo", "diceste", "dissero"],
      fut: ["dirò", "dirai", "dirà", "diremo", "direte", "diranno"],
      cpres: ["dica", "dica", "dica", "diciamo", "diciate", "dicano"],
      cimp: ["dicessi", "dicessi", "dicesse", "dicessimo", "diceste", "dicessero"],
      cond: ["direi", "diresti", "direbbe", "diremmo", "direste", "direbbero"],
      impr: ["di'", "dica", "diciamo", "dite", "dicano"]
    } },
  { inf: "bere", aux: "avere", pp: "bevuto", ppt: "-", ger: "bevendo",
    t: {
      pres: ["bevo", "bevi", "beve", "beviamo", "bevete", "bevono"],
      imp: ["bevevo", "bevevi", "beveva", "bevevamo", "bevevate", "bevevano"],
      rem: ["bevvi", "bevesti", "bevve", "bevemmo", "beveste", "bevvero"],
      fut: ["berrò", "berrai", "berrà", "berremo", "berrete", "berranno"],
      cpres: ["beva", "beva", "beva", "beviamo", "beviate", "bevano"],
      cimp: ["bevessi", "bevessi", "bevesse", "bevessimo", "beveste", "bevessero"],
      cond: ["berrei", "berresti", "berrebbe", "berremmo", "berreste", "berrebbero"],
      impr: ["bevi", "beva", "beviamo", "bevete", "bevano"]
    } },
  { inf: "scegliere", aux: "avere", pp: "scelto", ppt: "-", ger: "scegliendo",
    t: {
      pres: ["scelgo", "scegli", "sceglie", "scegliamo", "scegliete", "scelgono"],
      imp: ["sceglievo", "sceglievi", "sceglieva", "sceglievamo", "sceglievate", "sceglievano"],
      rem: ["scelsi", "scegliesti", "scelse", "scegliemmo", "sceglieste", "scelsero"],
      fut: ["sceglierò", "sceglierai", "sceglierà", "sceglieremo", "sceglierete", "sceglieranno"],
      cpres: ["scelga", "scelga", "scelga", "scegliamo", "scegliate", "scelgano"],
      cimp: ["scegliessi", "scegliessi", "scegliesse", "scegliessimo", "sceglieste", "scegliessero"],
      cond: ["sceglierei", "sceglieresti", "sceglierebbe", "sceglieremmo", "scegliereste", "sceglierebbero"],
      impr: ["scegli", "scelga", "scegliamo", "scegliete", "scelgano"]
    } },
  { inf: "uscire", aux: "essere", pp: "uscito", ppt: "-", ger: "uscendo",
    t: {
      pres: ["esco", "esci", "esce", "usciamo", "uscite", "escono"],
      imp: ["uscivo", "uscivi", "usciva", "uscivamo", "uscivate", "uscivano"],
      rem: ["uscii", "uscisti", "uscì", "uscimmo", "usciste", "uscirono"],
      fut: ["uscirò", "uscirai", "uscirà", "usciremo", "uscirete", "usciranno"],
      cpres: ["esca", "esca", "esca", "usciamo", "usciate", "escano"],
      cimp: ["uscissi", "uscissi", "uscisse", "uscissimo", "usciste", "uscissero"],
      cond: ["uscirei", "usciresti", "uscirebbe", "usciremmo", "uscireste", "uscirebbero"],
      impr: ["esci", "esca", "usciamo", "uscite", "escano"]
    } },
  { inf: "tenere", aux: "avere", pp: "tenuto", ppt: "-", ger: "tenendo",
    t: {
      pres: ["tengo", "tieni", "tiene", "teniamo", "tenete", "tengono"],
      imp: ["tenevo", "tenevi", "teneva", "tenevamo", "tenevate", "tenevano"],
      rem: ["tenni", "tennisti", "tenne", "tenemmo", "teneste", "tennero"],
      fut: ["terrò", "terrai", "terrà", "terremo", "terrete", "terranno"],
      cpres: ["tenga", "tenga", "tenga", "teniamo", "teniate", "tengano"],
      cimp: ["tenessi", "tenessi", "tenesse", "tenessimo", "teneste", "tenessero"],
      cond: ["terrei", "terresti", "terrebbe", "terremmo", "terreste", "terrebbero"],
      impr: ["tieni", "tenga", "teniamo", "tenete", "tengano"]
    } },
  { inf: "aprire", aux: "avere", pp: "aperto", ppt: "-" },
  { inf: "offrire", aux: "avere", pp: "offerto", ppt: "-" },
  { inf: "coprire", aux: "avere", pp: "coperto", ppt: "-" },
  { inf: "soffrire", aux: "avere", pp: "sofferto", ppt: "-" },
  { inf: "togliere", aux: "avere", pp: "tolto", ppt: "-", ger: "togliendo",
    pres: ["tolgo", "togli", "toglie", "togliamo", "togliete", "tolgono"],
    rem: ["tolsi", "togliesti", "tolse", "togliemmo", "toglieste", "tolsero"] },
  { inf: "cogliere", aux: "avere", pp: "colto", ppt: "-", ger: "cogliendo",
    pres: ["colgo", "cogli", "coglie", "cogliamo", "cogliete", "colgono"],
    rem: ["colsi", "cogliesti", "colse", "cogliemmo", "coglieste", "colsero"] },
  { inf: "salire", aux: "essere", pp: "salito", ppt: "-",
    pres: ["salgo", "sali", "sale", "saliamo", "salite", "salgono"] },
  { inf: "rimanere", aux: "essere", pp: "rimasto", ppt: "-", ger: "rimanendo",
    pres: ["rimango", "rimani", "rimane", "rimaniamo", "rimanete", "rimangono"],
    rem: ["rimasi", "rimanesti", "rimase", "rimanemmo", "rimaneste", "rimasero"],
    fut: ["rimarrò", "rimarrai", "rimarrà", "rimarremo", "rimarrete", "rimarranno"] },
  { inf: "piacere", aux: "essere", pp: "piaciuto", ppt: "-", impr: null,
    pres: ["piaccio", "piaci", "piace", "piacciamo", "piacete", "piacciono"],
    rem: ["piacqui", "piacesti", "piacque", "piacemmo", "piaceste", "piacquerono"] },
  { inf: "tacere", aux: "avere", pp: "tacito", ppt: "-", impr: null,
    pres: ["taccio", "taci", "tace", "tacciamo", "tacete", "tacciono"],
    rem: ["tacqui", "tacesti", "tacque", "tacemmo", "taceste", "tacquerono"] },
  { inf: "valere", aux: "avere", pp: "valuto", ppt: "-", impr: null,
    pres: ["valgo", "vali", "vale", "valiamo", "valete", "valgono"],
    rem: ["valsi", "valesti", "valse", "valemmo", "valeste", "valsero"],
    fut: ["varrò", "varrai", "varrà", "varremo", "varrete", "varranno"] },
  { inf: "spegnere", aux: "avere", pp: "spento", ppt: "-", ger: "spegnendo",
    pres: ["spengo", "spegni", "spegne", "spegniamo", "spegnete", "spengono"],
    rem: ["spensi", "spegnesti", "spense", "spegnemmo", "spegneste", "spensero"] },
  { inf: "udire", aux: "avere", pp: "udito",
    pres: ["odo", "odi", "ode", "udiamo", "udite", "odono"] }
];

/* Completa i dati: i regolari vengono generati una volta sola. Le
   voci con righe a mano (pres, rem, fut) tengono il resto dalle
   regole: bastano poche forme per un verbo irregolare solo in parte.
   ger e ppt scritti a mano restano tali (aprire non ha "aprente"). */
Q.PREP_VERBI = function () {
  Q.VERBI.forEach(function (v) {
    if (!v.t) {
      v.t = Q.coniugaRegolare(v.inf, !!v.isc);
      v.ger = v.ger || v.t.ger;
      v.ppt = v.ppt || v.t.ppt;
      v.regolare = true;
      if (v.pres) {
        v.t.pres = v.pres;
        var st = v.pres[0].slice(0, -1);
        v.t.cpres = [st + "a", st + "a", st + "a", v.pres[3], v.pres[3].replace(/iamo$/, "iate"), st + "ano"];
        v.t.impr = v.impr === null ? null
          : [v.pres[1], st + "a", v.pres[3], v.pres[4], v.pres[5].replace(/ono$/, "ano")];
      }
      if (v.rem) v.t.rem = v.rem;
      if (v.fut) {
        v.t.fut = v.fut;
        var c = v.fut[0].slice(0, -1);
        v.t.cond = [c + "ei", c + "esti", c + "ebbe", c + "emmo", c + "este", c + "ebbero"];
      }
    }
  });
  Q.VERBI.forEach(function (v) { v.t.ger = v.ger; });
};
Q.PREP_VERBI();

/* Il participio passato dei verbi scritti a mano. Prima i casi
   celebri, poi le famiglie di suffissi, che da sole coprono centinaia
   di composti: -gliere -> -lto (scegliere->scelto, togliere, cogliere,
   sciogliere), -durre -> -dotto (produrre, tradurre...), -porre ->
   -posto, -trarre -> -tratto, -endere -> -eso (prendere->preso,
   spendere, scendere...), -prire -> -erto (aprire, coprire, offrire,
   soffrire), -scrivere -> -scritto, -uovere -> -osso (muovere...),
   -mettere -> -messo (permettere, promettere...). Se nessuna casa,
   le regole dei regolari. */
Q.PARTICIPATI = {
  "fare": "fatto", "dire": "detto", "bere": "bevuto", "leggere": "letto",
  "morire": "morto", "cuocere": "cotto", "nascondere": "nascosto",
  "nascere": "nato", "discutere": "discusso", "evadere": "evaso",
  "succedere": "successo", "tacere": "tacito", "vendere": "venduto",
  "dividere": "diviso"
};
Q.FAMIGLIE_PP = [
  ["gliere", "lto"], ["gnere", "nto"], ["scrivere", "scritto"],
  ["durre", "dotto"], ["porre", "posto"], ["trarre", "tratto"],
  ["uovere", "osso"], ["uotere", "osso"], ["rire", "erto"],
  ["vedere", "visto"], ["rompere", "rotto"], ["vivere", "vissuto"],
  ["chiedere", "chiesto"], ["spondere", "sposto"], ["vincere", "vinto"],
  ["cidere", "ciso"], ["endere", "eso"], ["rdere", "rso"],
  ["mettere", "messo"], ["manere", "masto"], ["ridere", "riso"],
  ["ondere", "uso"]
];
Q.participioPassato = function (inf, rad, con) {
  if (Q.PARTICIPATI[inf]) return Q.PARTICIPATI[inf];
  var trovato = null, lung = 0;
  Q.FAMIGLIE_PP.forEach(function (f) {
    var s = f[0];
    if (s.length > lung && inf.length >= s.length && inf.slice(-s.length) === s) {
      trovato = inf.slice(0, inf.length - s.length) + f[1];
      lung = s.length;
    }
  });
  if (trovato) return trovato;
  return con === "are" ? rad + "ato" : con === "ere" ? rad + "uto" : rad + "ito";
};

/* Tempi composti: ausiliare coniugato + participio passato.
   I riflessivi portano il pronome davanti e l'ausiliare essere. */
Q.composti = function (v) {
  var aux = Q.VERBI.filter(function (x) { return x.inf === v.aux; })[0];
  var pp = v.pp, ess = v.aux === "essere" || v.rifl;
  var P = Q.PRONOMI_RIFL;
  var C = {};
  var mappa = function (forme) {
    /* I riflessivi concordano al plurale: ci siamo alzati. */
    var ppPlur = v.rifl ? pp.slice(0, -1) + "i" : pp;
    return forme.map(function (f, i) {
      return (v.rifl ? P[i] + " " : "") + f + " " + (i > 2 ? ppPlur : pp);
    });
  };
  C.prossimo = mappa(aux.t.pres);
  C.trapassato = mappa(aux.t.imp);
  C.trapassatoRemoto = mappa(aux.t.rem);
  C.futuroAnteriore = mappa(aux.t.fut);
  C.congPassato = mappa(aux.t.cpres);
  C.congTrapassato = mappa(aux.t.cimp);
  C.condComposto = mappa(aux.t.cond);
  C.nota = ess ? "Al femminile: " + pp.slice(0, -1) + "a, " + pp.slice(0, -1) + "e…" : "";
  C.infPassato = (ess ? (v.rifl ? "essersi " : "essere ") : "avere ") + pp;
  C.gerPassato = v.rifl ? "essendosi " + pp : aux.ger + " " + pp;
  return C;
};

Q._verbo = "essere";
Q._verboCustom = ""; Q._verboCustomIsc = false; Q._verboCustomErr = "";
Q.scegliVerbo = function (inf) { Q._verbo = inf; Q.render(); };

/* I pronomi riflessivi, uno per persona. */
Q.PRONOMI_RIFL = ["mi", "ti", "si", "ci", "vi", "si"];

/* Il verbo scritto a mano: infinito, anche riflessivo (-arsi, -ersi,
   -irsi) e anche delle famiglie in -urre, -orre, -arre. Si accetta
   solo la forma dell'infinito; lo si coniuga con le regole della sua
   famiglia (ausiliare avere, essere per i riflessivi). */
Q.verboValido = function (testo) {
  var v = String(testo || "").trim().toLowerCase();
  if (!v) return null;
  var rifl = false;
  if (/(arsi|ersi|irsi)$/.test(v)) { rifl = true; v = v.slice(0, -2) + "e"; }
  var m = v.match(/^([a-zàèéìòù]+)(are|ere|ire|urre|orre|arre)$/);
  if (!m) return null;
  var con = m[2];
  var rad = (con === "urre" || con === "orre" || con === "arre") ? v.slice(0, -3) : m[1];
  return { inf: String(testo).trim().toLowerCase(), base: v, rad: rad, con: con, rifl: rifl };
};

/* Le tre famiglie in -rre: i composti di tenere in -urre (produrre,
   tradurre...), di porre (comporre, esporre...) e di trarre
   (attrarre, sottrarre...). Dentro la famiglia, tutto regolare. */
Q.coniugaFamiglia = function (rad, con) {
  var t = {};
  if (con === "urre") {
    t.pres = [rad + "co", rad + "ci", rad + "ce", rad + "ciamo", rad + "cete", rad + "cono"];
    t.imp = [rad + "evo", rad + "evi", rad + "eva", rad + "evamo", rad + "evate", rad + "evano"];
    t.rem = [rad + "ssi", rad + "cesti", rad + "sse", rad + "cemmo", rad + "ceste", rad + "ssero"];
    t.fut = [rad + "rrò", rad + "rrai", rad + "rrà", rad + "rremo", rad + "rrete", rad + "rranno"];
    t.cpres = [rad + "ca", rad + "ca", rad + "ca", rad + "ciamo", rad + "cete", rad + "cano"];
    t.cimp = [rad + "cessi", rad + "cessi", rad + "cesse", rad + "cessimo", rad + "ceste", rad + "cessero"];
    t.cond = [rad + "rrei", rad + "rresti", rad + "rrebbe", rad + "rremmo", rad + "rreste", rad + "rrebbero"];
    t.impr = [rad + "ci", rad + "ca", rad + "ciamo", rad + "cete", rad + "cano"];
    t.ger = rad + "cendo";
  } else if (con === "orre") {
    var s = rad + "n", c = rad.slice(0, -1);
    t.pres = [s + "go", s + "i", s + "e", s + "iamo", s + "ete", s + "gono"];
    t.imp = [rad + "nevo", rad + "nevi", rad + "neva", rad + "nevamo", rad + "nevate", rad + "nevano"];
    t.rem = [c + "osi", c + "osti", c + "ose", s + "emmo", s + "este", c + "osero"];
    t.fut = [rad + "rrò", rad + "rrai", rad + "rrà", rad + "rremo", rad + "rrete", rad + "rranno"];
    t.cpres = [s + "ga", s + "ga", s + "ga", s + "iamo", s + "iate", s + "gano"];
    t.cimp = [rad + "nessi", rad + "nessi", rad + "nesse", rad + "nessimo", rad + "neste", rad + "nessero"];
    t.cond = [rad + "rrei", rad + "rresti", rad + "rrebbe", rad + "rremmo", rad + "rreste", rad + "rrebbero"];
    t.impr = [s + "i", s + "ga", s + "iamo", s + "ete", s + "gano"];
    t.ger = rad + "nendo";
  } else {
    t.pres = [rad + "ggo", rad + "ggi", rad + "e", rad + "iamo", rad + "ete", rad + "ggono"];
    t.imp = [rad + "evo", rad + "evi", rad + "eva", rad + "evamo", rad + "evate", rad + "evano"];
    t.rem = [rad + "ssi", rad + "sti", rad + "sse", rad + "emmo", rad + "este", rad + "ssero"];
    t.fut = [rad + "rrò", rad + "rrai", rad + "rrà", rad + "rremo", rad + "rrete", rad + "rranno"];
    t.cpres = [rad + "gga", rad + "gga", rad + "gga", rad + "iamo", rad + "iate", rad + "ggano"];
    t.cimp = [rad + "ssesi", rad + "ssesi", rad + "sse", rad + "essimo", rad + "este", rad + "essero"];
    t.cond = [rad + "rrei", rad + "rresti", rad + "rrebbe", rad + "rremmo", rad + "rreste", rad + "rrebbero"];
    t.impr = [rad + "i", rad + "gga", rad + "iamo", rad + "ete", rad + "ggano"];
    t.ger = rad + "endo";
  }
  t.ppt = "-";
  return t;
};

/* Il verbo riflessivo: i pronomi davanti a ogni forma; l'imperativo
   si attacca (alzati, alziamoci) o sta davanti (si alzi, si alzino). */
Q.riflessivizza = function (t) {
  var P = Q.PRONOMI_RIFL;
  ["pres", "imp", "rem", "fut", "cpres", "cimp", "cond"].forEach(function (k) {
    if (t[k]) t[k] = t[k].map(function (f, i) { return P[i] + " " + f; });
  });
  if (t.impr) t.impr = [t.impr[0] + "ti", "si " + t.impr[1], t.impr[2] + "ci", t.impr[3] + "vi", "si " + t.impr[4]];
  return t;
};

Q.coniugaVerbo = function (p) {
  var t = (p.con === "urre" || p.con === "orre" || p.con === "arre")
    ? Q.coniugaFamiglia(p.rad, p.con)
    : Q.coniugaRegolare(p.rad + p.con, !!p.isc);
  return p.rifl ? Q.riflessivizza(t) : t;
};

Q.verboCostruito = function (inf) {
  var p = Q.verboValido(inf);
  if (!p) return null;
  var t = Q.coniugaVerbo({ rad: p.rad, con: p.con, isc: !!Q._verboCustomIsc, rifl: p.rifl });
  var pp = Q.participioPassato(p.base, p.rad, p.con === "urre" || p.con === "orre" || p.con === "arre" ? "ere" : p.con);
  return {
    inf: p.inf, aux: p.rifl ? "essere" : "avere", pp: pp, ppt: t.ppt, ger: t.ger,
    t: t, regolare: true, suMisura: true, rifl: p.rifl
  };
};

Q.coniugaCustom = function () {
  var el = document.getElementById("verbo-nuovo");
  var isc = document.getElementById("verbo-isc");
  if (isc) Q._verboCustomIsc = !!isc.checked;
  var p = Q.verboValido(el ? el.value : "");
  Q._verboCustomErr = "";
  if (!p) {
    Q._verboCustomErr = "Scrivi un verbo all'infinito: -are, -ere, -ire (anche -urre, -orre, -arre, -isc e i riflessivi in -si).";
  } else {
    var noto = null;
    Q.VERBI.forEach(function (x) { if (x.inf === p.inf || x.inf === p.base) noto = x; });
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
  var pers = ["io", "tu", "lui/lei", "noi", "voi", "loro"];
  var persImp = ["tu", "lei", "noi", "voi", "loro"];

  var blocco = function (titolo, forme, persone) {
    var h = '<div class="vtense"><h5>' + titolo + "</h5>";
    var ps = persone || pers;
    for (var i = 0; i < ps.length; i++) {
      h += '<div class="vrow"><span class="vper">' + ps[i] + '</span><span class="vform">' + Q.esc(forme[i]) + "</span></div>";
    }
    return h + "</div>";
  };

  var chips = Q.VERBI.map(function (x) {
    var irregolare = !x.regolare;
    return '<button class="' + (x.inf === v.inf ? "active" : "") + '" onclick="Q.scegliVerbo(\'' + x.inf + '\')">' +
      Q.esc(x.inf.charAt(0).toUpperCase() + x.inf.slice(1)) + (irregolare ? "<sup>*</sup>" : "") + "</button>";
  }).join("");

  var coppia = function (b1, b2) { return '<div class="vcoppia">' + b1 + b2 + "</div>"; };

  var h = '<div class="card"><h3>Verbo: ' + Q.esc(v.inf.charAt(0).toUpperCase() + v.inf.slice(1)) +
    '<span class="badge' + (v.regolare ? " grey" : "") + '" style="margin-left:10px">' + (v.regolare ? "regolare" : "irregolare") + "</span></h3>" +
    '<div class="verb-custom">' +
    '<input type="text" id="verbo-nuovo" placeholder="Un altro verbo" value="' + Q.esc(Q._verboCustom) + '" ' +
    'onkeydown="if (event.key === \'Enter\') Q.coniugaCustom()">' +
    '<button class="btn ghost" onclick="Q.coniugaCustom()">Coniuga</button>' +
    '<label style="display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted);cursor:pointer">' +
    '<input type="checkbox" id="verbo-isc"' + (Q._verboCustomIsc ? " checked" : "") + ' style="width:auto"> forma -isc (finire)</label>' +
    (Q._verboCustomErr ? '<p class="hint" style="color:var(--rosso);font-size:12px;flex-basis:100%;margin:4px 0 0">' + Q.esc(Q._verboCustomErr) + "</p>" : "") +
    "</div>" +
    '<div class="verb-layout">' +
    '<div class="verb-side"><div class="verb-chips">' + chips + "</div>" +
    '<p class="hint" style="font-size:11.5px;margin:8px 0 0">* irregolare</p></div>' +
    '<div class="verb-cols">' +
    '<div class="vcol">' +
      "<h4>Indicativo</h4>" +
      coppia(blocco("Presente", v.t.pres), blocco("Passato prossimo", C.prossimo)) +
      coppia(blocco("Imperfetto", v.t.imp), blocco("Trapassato prossimo", C.trapassato)) +
      coppia(blocco("Passato remoto", v.t.rem), blocco("Trapassato remoto", C.trapassatoRemoto)) +
      coppia(blocco("Futuro semplice", v.t.fut), blocco("Futuro anteriore", C.futuroAnteriore)) +
      "</div>" +
    '<div class="vcol">' +
      "<h4>Congiuntivo</h4>" +
      coppia(blocco("Presente", v.t.cpres), blocco("Passato", C.congPassato)) +
      coppia(blocco("Imperfetto", v.t.cimp), blocco("Trapassato", C.congTrapassato)) +
      "<h4>Condizionale</h4>" +
      coppia(blocco("Presente", v.t.cond), blocco("Composto", C.condComposto)) +
      "<h4>Imperativo</h4>" +
      (v.t.impr ? blocco("Presente", v.t.impr, persImp) : '<p class="hint">Senza imperativo.</p>') +
      "</div></div></div>" +
    '<div class="verb-formi">' +
    "<div><h5>Infinito</h5>" +
      '<div class="vrow"><span class="vper">presente</span><span class="vform">' + Q.esc(v.inf) + "</span></div>" +
      '<div class="vrow"><span class="vper">passato</span><span class="vform">' + Q.esc(C.infPassato) + "</span></div></div>" +
    "<div><h5>Participio</h5>" +
      '<div class="vrow"><span class="vper">presente</span><span class="vform">' + Q.esc(v.ppt || "-") + "</span></div>" +
      '<div class="vrow"><span class="vper">passato</span><span class="vform">' + Q.esc(v.pp) + "</span></div></div>" +
    "<div><h5>Gerundio</h5>" +
      '<div class="vrow"><span class="vper">presente</span><span class="vform">' + Q.esc(v.ger) + "</span></div>" +
      '<div class="vrow"><span class="vper">passato</span><span class="vform">' + Q.esc(C.gerPassato) + "</span></div></div>" +
    "</div>" +
    (C.nota ? '<p class="hint">' + Q.esc(C.nota) + "</p>" : "") +
    (v.suMisura ? '<p class="hint">Costruito con le regole della sua famiglia (ausiliare ' +
      (v.rifl ? "essere: verbo riflessivo" : "avere") +
      "); i participi irregolari famosi sono riconosciuti (scelto, scritto, rotto, preso…). " +
      "Se una forma non quadra, il verbo è irregolare.</p>" : "") +
    "</div>";
  return h;
};
