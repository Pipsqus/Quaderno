/* Esempio: La tavola italiana (cultura: cibo).
   Struttura identica a lezione-01.js: id, titolo, argomento,
   livello, vocabolario, grammatica, esercizi. "argomento"
   deve corrispondere a una chiave in js/roadmap.js. */
window.LEZIONI = window.LEZIONI || [];
window.LEZIONI.push({
  id: "tavola-italiana",
  titolo: "Esempio: la tavola italiana",
  argomento: "cibo",
  livello: "B2",
  vocabolario: [
    { it: "la portata", def: "ogni piatto del pasto: antipasto, primo, secondo…", nota: "il menu italiano è a portate" },
    { it: "condire", def: "aggiungere sale, olio o salsa al cibo", nota: "condire l'insalata" },
    { it: "al dente", def: "cotto ma ancora soda, detto della pasta", nota: "la pasta va cotta al dente" },
    { it: "il sugo", def: "la salsa che accompagna pasta o carne", nota: "di pomodoro, di carne" },
    { it: "il ripieno", def: "ciò che riempie pasta o verdure", nota: "tortellini con il ripieno" },
    { it: "scolare", def: "togliere l'acqua dalla pasta cotta", nota: "scolare la pasta nella padella" },
    { it: "il piatto forte", def: "la parte principale e migliore di un pasto", nota: "il piatto forte della cena" },
    { it: "sfamare", def: "togliere la fame", nota: "un panino per sfamarsi" },
    { it: "la scarpetta", def: "il pane intinto nel sugo, a fine pasto", nota: "fare la scarpetta" },
    { it: "il contorno", def: "le verdure che accompagnano il secondo", nota: "insalata o verdure di stagione" }
  ],
  grammatica: [
    {
      titolo: "L'articolo con il cibo",
      regola: "I nomi del cibo vogliono l'articolo anche nelle frasi generiche: mi piace il caffè, mangio la pasta, il pane è buono.",
      esempio: "La colazione italiana è dolce."
    },
    {
      titolo: "Il si impersonale a tavola",
      regola: "Per dire come si fa una cosa usa si + terza persona: si mangia, si aggiunge, si serve. Al passato diventa si è + participio (si è mangiato bene).",
      esempio: "In Italia si cena tardi."
    }
  ],
  esercizi: [
    { tipo: "scelta", domanda: "Fare la scarpetta significa...", risposta: "intingere il pane nel sugo alla fine",
      opzioni: ["ordinare un piatto di mare", "intingere il pane nel sugo alla fine", "chiedere il conto", "cucinare la pasta in fretta", "bere un caffè dopo cena"] },
    { tipo: "scelta", domanda: "La pasta al dente è...", risposta: "cotta ma ancora soda",
      opzioni: ["troppo salata", "cotta ma ancora soda", "fredda e squagliata", "asciutta come un biscotto", "cotta nel burro"] }
  ]
});
