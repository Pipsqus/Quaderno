/* Esempio: Modi di dire (vivo: modidire).
   Struttura identica alle altre lezioni. "argomento" deve
   corrispondere a una chiave in js/roadmap.js. */
window.LEZIONI = window.LEZIONI || [];
window.LEZIONI.push({
  id: "modi-di-dire",
  titolo: "Esempio: i modi di dire",
  argomento: "modidire",
  livello: "B2",
  vocabolario: [
    { it: "in bocca al lupo", def: "augurio di buona fortuna", nota: "la risposta è: crepi!" },
    { it: "crepi", def: "la risposta scherzosa a \"in bocca al lupo\"", nota: "si dice anche: crepi il lupo" },
    { it: "prendere due piccioni con una fava", def: "ottenere due cose con un solo gesto", nota: "un solo colpo, due risultati" },
    { it: "non avere peli sulla lingua", def: "parlare con franchezza, senza giri di parole", nota: "me l'ha detto senza peli sulla lingua" },
    { it: "cavarsela", def: "uscire da una situazione difficilmente, ma riuscirci", nota: "me la cavo, più o meno" },
    { it: "farsi in quattro", def: "impegnarsi al massimo per qualcuno", nota: "si è fatto in quattro per aiutarmi" },
    { it: "darsela a gambe", def: "fuggire via di fretta", nota: "se l'è data a gambe" },
    { it: "non vedere l'ora", def: "desiderare con impazienza che arrivi qualcosa", nota: "non vedo l'ora che arrivino" },
    { it: "essere una testa dura", def: "non cambiare idea, non ascoltare consigli", nota: "è una testa dura, quel ragazzo" },
    { it: "trattare qualcuno con le mani nel sacco", def: "sorprenderlo mentre sbaglia, senza scampo", nota: "prenderlo sul fatto" }
  ],
  grammatica: [
    {
      titolo: "I verbi pronominali nei modi di dire",
      regola: "Molti modi di dire sono verbi pronominali: la particella cambia il senso del verbo. cavarsela (cavare + se + la), darsela a gambe (dare + se + la), andarsene (andare + se + ne). Il pronome va coniugato: me la cavo, se l'è data a gambe, me ne vado.",
      esempio: "Me la cavo con l'inglese, ma l'italiano è un'altra cosa."
    },
    {
      titolo: "L'augurio con che + congiuntivo",
      regola: "Per augurare qualcosa si usa che + congiuntivo: che vada bene! che ti diverti! che sia un buon anno! Con il condizionale il desiderio suona più morbido: vorrei che tu restassi.",
      esempio: "Che ti sia andata bene all'esame!"
    }
  ],
  esercizi: [
    { tipo: "scelta", domanda: "\"In bocca al lupo\" si risponde...", risposta: "crepi",
      opzioni: ["crepi", "grazie mille", "prego", "salute", "buona fortuna"] },
    { tipo: "scelta", domanda: "\"Se l'è data a gambe\" significa che...", risposta: "è fuggito in fretta",
      opzioni: ["è fuggito in fretta", "si è comprato dei pantaloni", "ha camminato piano", "ha fatto una corsa in macchina", "è caduto per terra"] },
    { tipo: "scelta", domanda: "Chi \"non ha peli sulla lingua\"...", risposta: "parla con franchezza",
      opzioni: ["parla con franchezza", "parla piano", "non sa leggere", "non capisce gli scherzi", "parla una lingua straniera"] },
    { tipo: "scelta", domanda: "\"Non vedo l'ora\" esprime...", risposta: "impazienza per qualcosa che arriva",
      opzioni: ["impazienza per qualcosa che arriva", "paura del futuro", "noia profonda", "confusione sull'orario", "dubbio sul passato"] },
    { tipo: "scelta", domanda: "Completa: \"Me la ___ con l'italiano, piano piano\".", risposta: "cavo",
      opzioni: ["cavo", "cavi", "cava", "caviamo", "cavano"] }
  ]
});
