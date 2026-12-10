/* Esempio: Il periodo ipotetico (grammatica: ipotesi).
   Struttura identica a lezione-01.js e lezione-02.js: id, titolo,
   argomento, livello, vocabolario, grammatica, esercizi.
   "argomento" deve corrispondere a una chiave in js/roadmap.js. */
window.LEZIONI = window.LEZIONI || [];
window.LEZIONI.push({
  id: "periodo-ipotetico",
  titolo: "Esempio: il periodo ipotetico",
  argomento: "ipotesi",
  livello: "B2",
  vocabolario: [
    { it: "la condizione", def: "ciò che deve accadere perché accada qualcos'altro", nota: "porre una condizione" },
    { it: "ammesso che", def: "se anche fosse vero che; concesso che", nota: "seguito dal congiuntivo" },
    { it: "nel caso", def: "se dovesse succedere che", nota: "nel caso che, nel caso in cui" },
    { it: "purché", def: "a condizione che; solo se", nota: "seguito dal congiuntivo" },
    { it: "salvo che", def: "a meno che; tranne il caso che", nota: "salvo che, salvo se" },
    { it: "ipotetico", def: "che riguarda un'ipotesi, qualcosa di supposto", nota: "il periodo ipotetico" },
    { it: "irreale", def: "che non è vero e non può accadere", nota: "un'ipotesi irreale" },
    { it: "probabile", def: "che può facilmente accadere o essere vero", nota: "il contrario di improbabile" },
    { it: "supporre", def: "pensare che una cosa sia così, senza esserne sicuri", nota: "supponiamo che…", },
    { it: "tranne", def: "eccetto, fuori da ciò che si sta dicendo", nota: "tutti tranne uno" }
  ],
  grammatica: [
    {
      titolo: "I tipi di periodo ipotetico",
      regola: "Della realtà: se + indicativo, indicativo (Se piove, resto a casa). Della possibilità: se + congiuntivo imperfetto, condizionale presente (Se avessi tempo, verrei). Dell'irrealtà nel passato: se + congiuntivo trapassato, condizionale composto (Se avessi studiato, avrei passato l'esame).",
      esempio: "Se avessi soldi, comprerei una casa al mare."
    },
    {
      titolo: "Altri modi di porre una condizione",
      regola: "Purché, ammesso che, nel caso che, a patto che vogliono il congiuntivo: ti presto la macchina, purché tu guida piano. Con l'infinito: purché + infinito (purché arrivare in orario).",
      esempio: "Verrò, a patto che tu mi chiami prima."
    }
  ],
  esercizi: [
    { tipo: "scelta", domanda: "Se ___ tempo, verrei volentieri con voi.", risposta: "avessi",
      opzioni: ["ho", "avessi", "avrò", "avrei", "avevo"] },
    { tipo: "scelta", domanda: "Se avessi studiato, ___ l'esame.", risposta: "avrei passato",
      opzioni: ["passavo", "passerei", "avrei passato", "ho passato", "passai"] },
    { tipo: "scelta", domanda: "\"Se piove, resto a casa\" è un ipotetico...", risposta: "della realtà",
      opzioni: ["della realtà", "della possibilità", "dell'irrealtà", "del rimpianto", "della cortesia"] },
    { tipo: "scelta", domanda: "Ti presto il libro, purché me lo ___ domani.", risposta: "restituisca",
      opzioni: ["restituisci", "restituirai", "restituisca", "restituiresti", "restituivi"] },
    { tipo: "scelta", domanda: "Se ___ nato cent'anni fa, la vita sarebbe stata dura.", risposta: "fossi",
      opzioni: ["sei", "fossi", "sarai", "sarei", "eri"] },
    { tipo: "scelta", domanda: "Nel caso che il treno ___ in ritardo, prendo un caffè.", risposta: "arrivasse",
      opzioni: ["arriva", "arriverà", "arrivasse", "arriverebbe", "arrivava"] },
    { tipo: "scelta", domanda: "\"Supponiamo che ___ vero\": quale forma è giusta?", risposta: "sia",
      opzioni: ["è", "sia", "sarà", "sarebbe", "era"] }
  ]
});
