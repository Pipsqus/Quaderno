/* Esempio: Città d'arte (cultura: citta-arte).
   Struttura identica alle altre lezioni. "argomento" deve
   corrispondere a una chiave in js/roadmap.js. */
window.LEZIONI = window.LEZIONI || [];
window.LEZIONI.push({
  id: "citta-arte",
  titolo: "Esempio: città d'arte",
  argomento: "citta-arte",
  livello: "B2",
  vocabolario: [
    { it: "la cupola", def: "il tetto a curva che copre una chiesa o un palazzo", nota: "la cupola del Brunelleschi" },
    { it: "l'affresco", def: "quadro dipinto direttamente sull'intonaco del muro", nota: "gli affreschi della Cappella Sistina" },
    { it: "la bottega", def: "l'officina dell'artista, dove imparava e lavorava", nota: "la bottega del Verrocchio" },
    { it: "il committente", def: "chi ordina e paga un'opera d'arte", nota: "il committente dell'opera" },
    { it: "il capolavoro", def: "l'opera migliore di un artista", nota: "un capolavoro assoluto" },
    { it: "il duomo", def: "la chiesa principale di una città", nota: "il duomo di Milano" },
    { it: "la scalinata", def: "una scala larga e monumentale", nota: "la scalinata della Trinità dei Monti" },
    { it: "il chiostro", def: "il cortile porticato di un convento", nota: "il chiostro di San Lorenzo" },
    { it: "la volta", def: "il soffitto a curva di una stanza o di una chiesa", nota: "la volta affrescata" },
    { it: "il marmo", def: "la pietra pregiata, bianca o colorata, usata nelle sculture", nota: "il marmo di Carrara" }
  ],
  grammatica: [
    {
      titolo: "Il presente nelle guide e nelle descrizioni",
      regola: "Per descrivere monumenti e luoghi si usa il presente, spesso con il si impersonale: la cupola si vede da lontano, qui si ammira il soffitto, l'ingresso si trova a destra.",
      esempio: "Dal ponte si vede tutto il fiume."
    },
    {
      titolo: "Il passato remoto nella storia",
      regola: "Per raccontare la storia di un monumento si usa il passato remoto: fu costruito, ebbe un incendio, divenne un simbolo. Il passivo si forma con essere + participio: fu costruito nel Trecento.",
      esempio: "Il palazzo fu costruito nel Quattrocento."
    }
  ],
  esercizi: [
    { tipo: "scelta", domanda: "La cupola del Brunelleschi si vede a...", risposta: "Firenze",
      opzioni: ["Firenze", "Venezia", "Milano", "Palermo", "Bologna"] },
    { tipo: "scelta", domanda: "L'affresco si dipinge...", risposta: "sull'intonaco fresco del muro",
      opzioni: ["sulla tela stesa a terra", "sull'intonaco fresco del muro", "sul marmo levigato", "sul legno di quercia", "sul vetro soffiato"] },
    { tipo: "scelta", domanda: "Il committente dell'opera era chi...", risposta: "la ordinava e la pagava",
      opzioni: ["la dipingeva da solo", "la ordinava e la pagava", "la guardava in chiesa", "la rubava di notte", "la vendeva all'estero"] }
  ]
});
