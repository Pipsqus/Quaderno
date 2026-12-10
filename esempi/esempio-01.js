/* Esempio: Il congiuntivo imperfetto — demo file, loaded only when the folder lezioni/ and the
   adopted lessons give nothing. Edit freely or add your own files
   to lezioni/ (same structure). "argomento" must match a chiave
   in js/roadmap.js. */
window.LEZIONI = window.LEZIONI || [];
window.LEZIONI.push({
  id: "cong-imperfetto",
  titolo: "Esempio: il congiuntivo imperfetto",
  argomento: "cong-imp",
  livello: "B2",
  vocabolario: [
    { it: "sebbene", def: "anche se, nonostante", nota: "+ congiuntivo" },
    { it: "purché", def: "a condizione che", nota: "+ congiuntivo" },
    { it: "fossero", def: "congiuntivo imperfetto di «essere» (che loro fossero)", nota: "terza persona plurale" },
    { it: "nonostante", def: "malgrado, anche se", nota: "+ congiuntivo o + nome" }
  ],
  grammatica: [
    {
      titolo: "Congiuntivo imperfetto",
      regola: "Si usa dopo verbi di opinione, dubbio o desiderio al passato (pensavo che, credevo che, volevo che) per parlare di un irreale del presente. Terminazioni: -assi, -essi, -issi.",
      esempio: "Pensavo che avessi più tempo."
    },
    {
      titolo: "Sebbene e nonostante",
      regola: "Entrambi valgono «anche se» e vogliono il congiuntivo; nonostante può reggere anche un nome.",
      esempio: "Sebbene fosse tardi, siamo usciti."
    }
  ],
  esercizi: [
    { tipo: "scelta", domanda: "Sebbene ___ tardi, ho chiamato.", risposta: "fosse",
      opzioni: ["erano", "è", "sia", "fosse", "sarà"] }
  ]
});
