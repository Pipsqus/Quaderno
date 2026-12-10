/* Esempio: Vulcani e terremoti (scienza: vulcani).
   Struttura identica alle altre lezioni. "argomento" deve
   corrispondere a una chiave in js/roadmap.js. */
window.LEZIONI = window.LEZIONI || [];
window.LEZIONI.push({
  id: "vulcani-e-terremoti",
  titolo: "Esempio: vulcani e terremoti",
  argomento: "vulcani",
  livello: "B2",
  vocabolario: [
    { it: "la lava", def: "il magma che esce dal vulcano e scorre in superficie", nota: "un fiume di lava" },
    { it: "il cratere", def: "l'apertura in cima al vulcano", nota: "il cratere del Vesuvio" },
    { it: "l'eruzione", def: "l'uscita violenta di lava, gas e cenere", nota: "un'eruzione esplosiva" },
    { it: "il magma", def: "la roccia fusa sotto la crosta terrestre", nota: "il magma sale verso l'alto" },
    { it: "la cenere", def: "la polvere fine che l'eruzione lancia in cielo", nota: "una nuvola di cenere" },
    { it: "la faglia", def: "la frattura tra due blocchi della crosta terrestre", nota: "vivere su una faglia" },
    { it: "la scossa", def: "il breve movimento del suolo in un terremoto", nota: "una scossa di magnitudo 4" },
    { it: "il sisma", def: "parola tecnica per terremoto", nota: "zona a rischio sismico" },
    { it: "il sismografo", def: "lo strumento che registra i terremoti", nota: "i sismografi dell'INGV" },
    { it: "lo sgombero", def: "il portare via le persone da un luogo pericoloso", nota: "l'ordine di sgombero" }
  ],
  grammatica: [
    {
      titolo: "Il presente per i fatti generali",
      regola: "Per spiegare come funzionano natura e scienza si usa il presente: il magma sale, la lava scorre, la terra trema. Vale anche per il futuro vicino: domani il vulcano erutta? no, meglio il futuro: erutterà.",
      esempio: "L'Italia è una zona a rischio sismico."
    },
    {
      titolo: "Il passivo nella scienza",
      regola: "Nel linguaggio scientifico il passivo con essere è comune: la terra è scossa, le scosse sono registrate dai sismografi, le zone sono classificate. Il complemento d'agente si introduce con da.",
      esempio: "I terremoti sono registrati dai sismografi."
    }
  ],
  esercizi: [
    { tipo: "scelta", domanda: "Il magma che esce e scorre in superficie si chiama...", risposta: "lava",
      opzioni: ["lava", "cenere", "faglia", "cratere", "scossa"] },
    { tipo: "scelta", domanda: "La frattura tra due blocchi della crosta è...", risposta: "la faglia",
      opzioni: ["la faglia", "la lava", "il sisma", "il cratere", "la cenere"] },
    { tipo: "scelta", domanda: "\"I terremoti sono registrati dai sismografi\" è una frase...", risposta: "passiva",
      opzioni: ["passiva", "impersonale", "riflessiva", "interrogativa", "esclamativa"] },
    { tipo: "scelta", domanda: "Lo sgombero serve per...", risposta: "portare via le persone dal pericolo",
      opzioni: ["registrare le scosse", "portare via le persone dal pericolo", "misurare il magnitudo", "raffreddare la lava", "studiare il magma"] }
  ]
});
