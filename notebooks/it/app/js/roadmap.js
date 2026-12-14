/* ============================================================
   Quaderno — percorso (roadmap) + formato del tutore
   Questo file è dati modificabili a mano. Riordina, rinomina o
   aggiungi argomenti liberamente. Le lezioni si collegano a un
   argomento tramite il loro campo "argomento", che deve
   corrispondere a una "chiave" qui sotto.

   Quattro categorie, come nel Notizbuch tedesco:
   - grammatica (Lingua): il sistema, dalla frase al discorso;
   - cultura (Cultura): storia, letteratura, arti, musica, pensiero;
   - scienza (Scienza): l'Italia fisica e naturale;
   - vivo (Vita quotidiana): uffici, tavola, media, modi di dire.
   Ogni argomento ha un ancoraggio (luogo, opera, istituzione,
   fenomeno) e una fonte web apribile in `fonti`. Le vecchie
   chiavi ritirate vivono in `aliases` nella patente della lingua.
   ============================================================ */
window.Q = window.Q || {};

Q.CATEGORIE = [
  { id: "grammatica", titolo: "Lingua", peso: 1,
    sotto: "Dal nome alla frase: tempi, modi, pronomi e costruzioni della lingua italiana.",
    literatur: "Treccani: Grammatica (treccani.it) | Accademia della Crusca (crusca.it)",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-2-1.5-5-2-8-2v15c3 0 6 .5 8 2 2-1.5 5-2 8-2V3c-3 0-6 .5-8 2z"/><path d="M12 5v15"/></svg>' },
  { id: "cultura",    titolo: "Cultura", peso: 3,
    sotto: "Dai Romani a oggi: la storia, le arti, la musica e il pensiero dell'Italia.",
    literatur: "Treccani (treccani.it) | Ministero della Cultura (cultura.gov.it)",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9M9.5 21V9M14.5 21V9M19 21V9"/><path d="M3 9l9-5 9 5"/><path d="M4.5 9h15"/></svg>' },
  { id: "scienza",    titolo: "Scienza", peso: 3,
    sotto: "L'Italia fisica: vulcani, grotte, mari, clima, foreste e animali.",
    literatur: "ISPRA (isprambiente.gov.it) | Treccani Scienze (treccani.it)",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20L10 7l4 7 2-3.5L21 20z"/><path d="M10 20a2 2 0 0 1 4 0"/></svg>' },
  { id: "vivo",       titolo: "Vita quotidiana", peso: 3,
    sotto: "La lingua come si vive: uffici, tavola, media e modi di dire.",
    literatur: "Accademia della Crusca (crusca.it) | Treccani (treccani.it)",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M7.5 10h.01M12 10h.01M16.5 10h.01"/></svg>' }
];

Q.PERCORSO = [
  /* ---- lingua: nomi e articoli ---- */
  { chiave: "articoli", cat: "grammatica", gruppo: "nome", titolo: "Articoli: il, lo, la, i, gli, le — e un, uno, una" },
  { chiave: "nomi-genere", cat: "grammatica", gruppo: "nome", titolo: "Nomi in -o e -a: genere ed eccezioni (il problema, la mano)" },
  { chiave: "plurale", cat: "grammatica", gruppo: "nome", titolo: "Plurale: libro–libri, città e parole invariabili" },
  { chiave: "partitivo", cat: "grammatica", gruppo: "nome", titolo: "Partitivo e quantità: del, degli, un po' di" },
  { chiave: "prep-art", cat: "grammatica", gruppo: "nome", titolo: "Preposizioni e articolati: di, a, da, in, su" },
  { chiave: "alterati", cat: "grammatica", gruppo: "nome", titolo: "Diminutivi e alterati: -ino, -etto, -one, -accio" },
  /* ---- lingua: aggettivi e pronomi ---- */
  { chiave: "agg-posizione", cat: "grammatica", gruppo: "pronomi", titolo: "Aggettivi: concordanza, posizione e gradi" },
  { chiave: "pron-possessivi", cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi possessivi e dimostrativi: il mio, questo" },
  { chiave: "pron-diretti", cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi diretti e indiretti: lo, la, gli, le" },
  { chiave: "pron-riflessivi", cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi riflessivi: mi, ti, si, ci, vi" },
  { chiave: "pron-comb", cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi combinati: me lo, glielo, gliene" },
  { chiave: "pron-rel", cat: "grammatica", gruppo: "pronomi", titolo: "Pronomi relativi: che, cui, il quale, chi" },
  { chiave: "indefiniti", cat: "grammatica", gruppo: "pronomi", titolo: "Indefiniti: qualcuno, chiunque, niente, ognuno" },
  { chiave: "ne-ci", cat: "grammatica", gruppo: "pronomi", titolo: "I pronomi ne e ci: usi oltre le basi" },
  /* ---- lingua: verbi e tempi ---- */
  { chiave: "presente", cat: "grammatica", gruppo: "verbi", titolo: "Presente: io parlo, tu parli — i verbi della giornata" },
  { chiave: "aspetto", cat: "grammatica", gruppo: "verbi", titolo: "Passato prossimo o imperfetto: azione conclusa e azione in corso" },
  { chiave: "pass-rem", cat: "grammatica", gruppo: "verbi", titolo: "Passato remoto e trapassato remoto" },
  { chiave: "futuro", cat: "grammatica", gruppo: "verbi", titolo: "Futuro semplice e anteriore: previsioni e supposizioni" },
  { chiave: "cond-pres", cat: "grammatica", gruppo: "verbi", titolo: "Condizionale presente: cortesia, supposizione, futuro nel passato" },
  { chiave: "cond-comp", cat: "grammatica", gruppo: "verbi", titolo: "Condizionale composto: rimpianti e irrealità del passato" },
  { chiave: "modali", cat: "grammatica", gruppo: "verbi", titolo: "I verbi modali: potere, volere, dovere" },
  /* ---- lingua: modi e subordinate ---- */
  { chiave: "cong-pres", cat: "grammatica", gruppo: "costruzioni", titolo: "Congiuntivo presente: penso che sia…, voglio che tu venga" },
  { chiave: "cong-imp", cat: "grammatica", gruppo: "costruzioni", titolo: "Congiuntivo imperfetto e trapassato" },
  { chiave: "cong-ind", cat: "grammatica", gruppo: "costruzioni", titolo: "Congiuntivo o indicativo: la scelta del modo nelle subordinate" },
  { chiave: "consecutio", cat: "grammatica", gruppo: "costruzioni", titolo: "Concordanza dei tempi: congiuntivo e condizionale al passato" },
  { chiave: "ipotesi", cat: "grammatica", gruppo: "costruzioni", titolo: "Periodo ipotetico: realtà, possibilità, irrealtà" },
  { chiave: "subordinate", cat: "grammatica", gruppo: "costruzioni", titolo: "Le subordinate: causali, finali, temporali" },
  { chiave: "disc-ind", cat: "grammatica", gruppo: "costruzioni", titolo: "Discorso indiretto: i cambi di tempi, modi e pronomi" },
  { chiave: "fraseologici", cat: "grammatica", gruppo: "costruzioni", titolo: "Verbi fraseologici: andare a, finire per, stare per fare" },
  /* ---- lingua: frase e costruzioni ---- */
  { chiave: "piacere", cat: "grammatica", gruppo: "frase", titolo: "Verbi come piacere, mancare, bastare: la costruzione con l'indiretto" },
  { chiave: "gerundio", cat: "grammatica", gruppo: "frase", titolo: "Gerundio e fare causativo: parlando, facendo leggere" },
  { chiave: "pronominali", cat: "grammatica", gruppo: "frase", titolo: "Verbi pronominali: farcela, andarsene, avercela" },
  { chiave: "passiva", cat: "grammatica", gruppo: "frase", titolo: "Passivo e si impersonale" },
  { chiave: "negazione", cat: "grammatica", gruppo: "frase", titolo: "Negazione: non, nessuno, niente — e le doppie negazioni" },
  { chiave: "interrogative", cat: "grammatica", gruppo: "frase", titolo: "Domande: chi, che cosa, dove, perché, come" },
  /* ---- lingua: avverbi, legami e ordine ---- */
  { chiave: "avverbi", cat: "grammatica", gruppo: "discorso", titolo: "Avverbi: dove, come, quando, rapidamente" },
  { chiave: "comparativi", cat: "grammatica", gruppo: "discorso", titolo: "Comparativi e superlativi: migliore o più buono, -issimo" },
  { chiave: "connettivi", cat: "grammatica", gruppo: "discorso", titolo: "Connettori: tuttavia, affinché, di modo che" },
  { chiave: "dislocazioni", cat: "grammatica", gruppo: "discorso", titolo: "Ordini marcati: dislocazioni a sinistra e a destra" },
  { chiave: "imperativo", cat: "grammatica", gruppo: "discorso", titolo: "L'imperativo: dai, vada, andiamo" },
  /* ---- cultura: storia ---- */
  { chiave: "roma-antica", cat: "cultura", gruppo: "storia", titolo: "Roma antica: storia, vita quotidiana e parole entrate in italiano", fonti: "Treccani: Roma antica (treccani.it) | Parco Archeologico del Colosseo (colosseo.it)", jahr: -753 },
  { chiave: "magna-grecia", cat: "cultura", gruppo: "storia", titolo: "Magna Grecia: i Greci in Italia e le loro città", fonti: "Treccani: Magna Grecia (treccani.it) | Parco Archeologico di Paestum (paestum.it)", jahr: -730 },
  { chiave: "etruschi", cat: "cultura", gruppo: "storia", titolo: "Gli Etruschi: la civiltà prima di Roma", fonti: "Museo Nazionale Etrusco di Villa Giulia Roma (museoetrusco.it) | Treccani: Etruschi (treccani.it)", jahr: -700 },
  { chiave: "longobardi", cat: "cultura", gruppo: "storia", titolo: "Longobardi a Pavia: una capitale dimenticata", fonti: "Treccani: Longobardi (treccani.it) | Musei Civici di Pavia (museicivici.pavia.it)", jahr: 568 },
  { chiave: "comuni-dante", cat: "cultura", gruppo: "storia", titolo: "Dante e i comuni: Firenze tra guelfi e ghibellini", fonti: "Treccani: Dante Alighieri (treccani.it) | Museo Casa di Dante Firenze (museocasadidante.it)", jahr: 1200 },
  { chiave: "rinascimento", cat: "cultura", gruppo: "storia", titolo: "Il Rinascimento: arte, mecenatismo e lessico dell'arte", fonti: "Uffizi: Rinascimento (uffizi.it) | Treccani: Rinascimento (treccani.it)", jahr: 1400 },
  { chiave: "colombo", cat: "cultura", gruppo: "storia", titolo: "Genova e Colombo: il mare che cambia il mondo", fonti: "Galata Museo del Mare Genova (galatamuseodelmare.it) | Treccani: Cristoforo Colombo (treccani.it)", jahr: 1492 },
  { chiave: "risorgimento", cat: "cultura", gruppo: "storia", titolo: "Il Risorgimento: l'unificazione politica e la costruzione della lingua nazionale", fonti: "Treccani: Risorgimento (treccani.it) | Museo Centrale del Risorgimento Roma", jahr: 1848 },
  { chiave: "leggi-razziali", cat: "cultura", gruppo: "storia", titolo: "Le leggi razziali del 1938", fonti: "Treccani: Leggi razziali (treccani.it) | Museo Ebraico di Roma (museoebraico.roma.it)", jahr: 1938 },
  { chiave: "novecento", cat: "cultura", gruppo: "storia", titolo: "Repubblica e boom: dal dopoguerra al miracolo economico", fonti: "Treccani: Storia della Repubblica italiana (treccani.it)", jahr: 1946 },
  { chiave: "tangentopoli", cat: "cultura", gruppo: "storia", titolo: "Tangentopoli: Mani Pulite e la fine della Prima Repubblica", fonti: "Treccani: Tangentopoli (treccani.it) | RAI Storia (raistoria.rai.it)", jahr: 1992 },
  /* ---- cultura: letteratura ---- */
  { chiave: "dante", cat: "cultura", gruppo: "letteratura", titolo: "Dante: Inferno I — la selva oscura", fonti: "Accademia della Crusca: Dante (crusca.it) | Treccani: Dante Alighieri (treccani.it)" },
  { chiave: "petrarca", cat: "cultura", gruppo: "letteratura", titolo: "Petrarca: il Canzoniere e Laura", fonti: "Treccani: Francesco Petrarca (treccani.it)" },
  { chiave: "boccaccio", cat: "cultura", gruppo: "letteratura", titolo: "Boccaccio: la peste del 1348 e il Decameron", fonti: "Treccani: Giovanni Boccaccio (treccani.it) | Decameron (treccani.it)" },
  { chiave: "manzoni", cat: "cultura", gruppo: "letteratura", titolo: "Manzoni: I promessi sposi, un romanzo per l'Italia unita", fonti: "Casa del Manzoni Milano (casadelmanzoni.it) | Treccani: Alessandro Manzoni (treccani.it)" },
  { chiave: "leopardi", cat: "cultura", gruppo: "letteratura", titolo: "Leopardi: L'infinito e la poesia del desiderio", fonti: "Treccani: Giacomo Leopardi (treccani.it) | Centro Nazionale di Studi Leopardiani, Recanati" },
  { chiave: "pirandello", cat: "cultura", gruppo: "letteratura", titolo: "Pirandello: Uno, nessuno, centomila", fonti: "Treccani: Luigi Pirandello (treccani.it) | Istituto di Studi Pirandelliani" },
  { chiave: "calvino", cat: "cultura", gruppo: "letteratura", titolo: "Calvino: Le città invisibili", fonti: "Treccani: Italo Calvino (treccani.it)" },
  { chiave: "ferrante", cat: "cultura", gruppo: "letteratura", titolo: "Ferrante: L'amica geniale e la Napoli del dopoguerra", fonti: "Edizioni E/O: Elena Ferrante (edizionieo.it)" },
  { chiave: "eco", cat: "cultura", gruppo: "letteratura", titolo: "Eco: Il nome della rosa e il Medioevo dei segni", fonti: "Bompiani: Umberto Eco (bompiani.it) | Treccani: Umberto Eco (treccani.it)" },
  /* ---- cultura: arti ---- */
  { chiave: "citta-arte", cat: "cultura", gruppo: "arte", titolo: "Firenze: Brunelleschi, Uffizi e Oltrarno", fonti: "Opera Santa Maria del Fiore (duomo.firenze.it) | Uffizi (uffizi.it)" },
  { chiave: "venezia", cat: "cultura", gruppo: "arte", titolo: "Venezia: i palazzi del Canal Grande", fonti: "UNESCO: Venezia e la sua laguna (unesco.org) | Collezione Peggy Guggenheim Venezia (guggenheim-venice.it)" },
  { chiave: "roma-barocca", cat: "cultura", gruppo: "arte", titolo: "Bernini e Borromini: la Roma barocca", fonti: "Galleria Borghese (galleriaborghese.it) | Treccani: Gian Lorenzo Bernini (treccani.it)" },
  { chiave: "pompei", cat: "cultura", gruppo: "arte", titolo: "Pompei: affreschi e vita quotidiana", fonti: "Parco Archeologico di Pompei (pompeiisites.org)" },
  { chiave: "caravaggio", cat: "cultura", gruppo: "arte", titolo: "Caravaggio: luce e ombra tra Roma e Napoli", fonti: "Galleria Borghese: Caravaggio (galleriaborghese.it) | Museo di Capodimonte Napoli (museocapodimonte.beniculturali.it)" },
  { chiave: "leonardo-cena", cat: "cultura", gruppo: "arte", titolo: "Leonardo: L'Ultima Cena a Milano", fonti: "Santa Maria delle Grazie: Cenacolo Vinciano (cenacolovinciano.org)" },
  { chiave: "michelangelo-sistina", cat: "cultura", gruppo: "arte", titolo: "Michelangelo: la Cappella Sistina", fonti: "Musei Vaticani: Cappella Sistina (museivaticani.va)" },
  { chiave: "moda-design", cat: "cultura", gruppo: "arte", titolo: "Made in Italy: moda, stilisti e distretti", fonti: "Camera Nazionale della Moda Italiana (cameramoda.it)" },
  { chiave: "design", cat: "cultura", gruppo: "arte", titolo: "Design italiano: Triennale, Olivetti e oggetti di culto", fonti: "Triennale Milano (triennale.org)" },
  { chiave: "liuteria", cat: "cultura", gruppo: "arte", titolo: "La liuteria cremonese: Stradivari e le botteghe", fonti: "Museo del Violino Cremona (museodelviolino.org)" },
  /* ---- cultura: musica e schermo ---- */
  { chiave: "verdi", cat: "cultura", gruppo: "musica", titolo: "Verdi: Aida e l'Italia del Risorgimento in musica", fonti: "Teatro Regio di Parma: Verdi (teatroregioparma.it) | Istituto Nazionale di Studi Verdiani" },
  { chiave: "puccini", cat: "cultura", gruppo: "musica", titolo: "Puccini: Tosca e la Roma del 1800", fonti: "Museo Puccini Lucca (puccinimuseum.org)" },
  { chiave: "teatro-opera", cat: "cultura", gruppo: "musica", titolo: "La Scala: l'opera dal melodramma a oggi", fonti: "Teatro alla Scala (teatroallascala.org)" },
  { chiave: "canzone-napoletana", cat: "cultura", gruppo: "musica", titolo: "La canzone napoletana: 'O sole mio e una tradizione", fonti: "RAI: La canzone napoletana (rai.it)" },
  { chiave: "sanremo", cat: "cultura", gruppo: "musica", titolo: "Sanremo: il festival e la canzone d'autore", fonti: "RAI: Festival di Sanremo (rai.it)" },
  { chiave: "neorealismo", cat: "cultura", gruppo: "musica", titolo: "Neorealismo: Roma città aperta e il cinema del dopoguerra", fonti: "Fondazione Cineteca di Bologna (cinetecadibologna.it)" },
  { chiave: "fellini", cat: "cultura", gruppo: "musica", titolo: "Fellini: La dolce vita e il cinema delle meraviglie", fonti: "Centro Sperimentale di Cinematografia: Fellini (fondazionecsc.it)" },
  /* ---- cultura: pensiero e società ---- */
  { chiave: "machiavelli", cat: "cultura", gruppo: "pensiero", titolo: "Machiavelli: Il Principe — il potere senza illusioni", fonti: "Treccani: Niccolò Machiavelli (treccani.it)" },
  { chiave: "beccaria", cat: "cultura", gruppo: "pensiero", titolo: "Beccaria: Dei delitti e delle pene, la giustizia umana", fonti: "Treccani: Cesare Beccaria (treccani.it)" },
  { chiave: "gramsci", cat: "cultura", gruppo: "pensiero", titolo: "Gramsci: Quaderni del carcere e gli intellettuali", fonti: "Istituto Gramsci (istitutogramsci.it) | Treccani: Antonio Gramsci (treccani.it)" },
  { chiave: "pasolini", cat: "cultura", gruppo: "pensiero", titolo: "Pasolini: borgate, cinema e parola libera", fonti: "Treccani: Pier Paolo Pasolini (treccani.it) | Centro Studi Pier Paolo Pasolini" },
  { chiave: "costituzione", cat: "cultura", gruppo: "pensiero", titolo: "La Costituzione del 1948: gli articoli che contano", fonti: "Senato della Repubblica: La Costituzione (senato.it)" },
  { chiave: "don-milani", cat: "cultura", gruppo: "pensiero", titolo: "Don Milani: Lettera a una professoressa e la scuola di Barbiana", fonti: "Treccani: Lorenzo Milani (treccani.it) | Fondazione Don Lorenzo Milani (fondazionedonmilani.it)" },
  /* ---- scienza: terra ---- */
  { chiave: "geografia-fisica", cat: "scienza", gruppo: "terra", titolo: "Alpi e Appennini: la spina dell'Italia", fonti: "Treccani: Alpi (treccani.it) | Club Alpino Italiano (cai.it)" },
  { chiave: "vulcani", cat: "scienza", gruppo: "terra", titolo: "Etna e Vesuvio: vulcani monitorati", fonti: "INGV: Etna e Vesuvio (ingv.it)" },
  { chiave: "grotte", cat: "scienza", gruppo: "terra", titolo: "Grotte e carsismo: la Grotta Gigante di Trieste", fonti: "Grotta Gigante Trieste (grottagigante.it) | Treccani: Carsismo (treccani.it)" },
  { chiave: "ghiacciai", cat: "scienza", gruppo: "terra", titolo: "Ghiacciai: il grande ritiro sulle Alpi", fonti: "ISPRA: Ghiacciai in Italia (isprambiente.gov.it) | Comitato Glaciologico Italiano (glaciologia.it)" },
  { chiave: "suoli", cat: "scienza", gruppo: "terra", titolo: "Suoli e frane: quando il terreno scivola", fonti: "ISPRA: Dissesto idrogeologico (isprambiente.gov.it)" },
  { chiave: "isole", cat: "scienza", gruppo: "terra", titolo: "Sicilia: Etna, coste e isole intorno", fonti: "Parco dell'Etna (parcoetna.it) | UNESCO: Val di Noto, Sicilia (unesco.org)" },
  { chiave: "sardegna", cat: "scienza", gruppo: "terra", titolo: "Sardegna: Gennargentu e nuraghi", fonti: "Treccani: Sardegna (treccani.it) | Parco Nazionale del Gennargentu" },
  /* ---- scienza: acque e clima ---- */
  { chiave: "clima", cat: "scienza", gruppo: "acqua", titolo: "Clima mediterraneo, alpino e padano", fonti: "ISPRA: Clima in Italia (isprambiente.gov.it)" },
  { chiave: "mari", cat: "scienza", gruppo: "acqua", titolo: "Il Mediterraneo: coste, correnti e maree", fonti: "ISPRA: Il mare (isprambiente.gov.it) | Treccani: Mar Mediterraneo (treccani.it)" },
  { chiave: "fiumi-laghi", cat: "scienza", gruppo: "acqua", titolo: "Il Po: dal Monviso al delta", fonti: "Autorità di Bacino del Po (adbpo.it)" },
  { chiave: "laghi", cat: "scienza", gruppo: "acqua", titolo: "Laghi alpini: Garda, Como e Maggiore", fonti: "Treccani: Laghi italiani (treccani.it) | ISPRA: Laghi (isprambiente.gov.it)" },
  { chiave: "energia", cat: "scienza", gruppo: "acqua", titolo: "Geotermia a Larderello: energia dalla terra toscana", fonti: "IGG CNR: Geotermia a Larderello (igg.cnr.it)" },
  { chiave: "falde", cat: "scienza", gruppo: "acqua", titolo: "Falde e sorgenti: l'acqua sotto terra", fonti: "ISPRA: Acque sotterranee (isprambiente.gov.it)" },
  /* ---- scienza: natura e vita ---- */
  { chiave: "animali", cat: "scienza", gruppo: "vita", titolo: "Il lupo in Italia: ritorno del predatore", fonti: "ISPRA: Il lupo in Italia (isprambiente.gov.it)" },
  { chiave: "orso", cat: "scienza", gruppo: "vita", titolo: "L'orso marsicano nel Parco Nazionale d'Abruzzo", fonti: "Parco Nazionale d'Abruzzo, Lazio e Molise (parcoabruzzo.it)" },
  { chiave: "uccelli", cat: "scienza", gruppo: "vita", titolo: "Uccelli migratori: rotte sopra l'Italia", fonti: "LIPU: Migrazione degli uccelli (lipu.it)" },
  { chiave: "piante-foreste", cat: "scienza", gruppo: "vita", titolo: "Faggi, castagni e pinete: le foreste italiane", fonti: "Treccani: Flora d'Italia (treccani.it) | Parco Nazionale del Pollino" },
  { chiave: "parchi", cat: "scienza", gruppo: "vita", titolo: "Gran Paradiso: stambecchi, ghiacciai e il primo parco", fonti: "Parco Nazionale Gran Paradiso (pngp.it)" },
  { chiave: "insetti", cat: "scienza", gruppo: "vita", titolo: "Insetti impollinatori: api, farfalle e prati fioriti", fonti: "ISPRA: Insetti impollinatori (isprambiente.gov.it)" },
  { chiave: "corpo-salute", cat: "scienza", gruppo: "vita", titolo: "Il corpo e la salute: il lessico del medico", fonti: "Istituto Superiore di Sanità: Salute (salute.gov.it) | Epicentro ISS (epicentro.iss.it)" },
  { chiave: "astro", cat: "scienza", gruppo: "vita", titolo: "Orione e le costellazioni: i nomi delle stelle", fonti: "INAF: Costellazioni (inaf.it) | Planet Wissen Italia? Treccani: Costellazioni (treccani.it)" },
  { chiave: "agricoltura", cat: "scienza", gruppo: "vita", titolo: "Vite, olivi e grano: coltivare il paesaggio", fonti: "CREA: Agricoltura italiana (crea.gov.it)" },
  /* ---- vita quotidiana: parlato ---- */
  { chiave: "registro", cat: "vivo", gruppo: "parlato", titolo: "Registro: tu, Lei e i gradi della cortesia", fonti: "Accademia della Crusca: Tu e Lei (crusca.it) | Treccani: Lei (treccani.it)" },
  { chiave: "esclamazioni", cat: "vivo", gruppo: "parlato", titolo: "Interiezioni: dai, vabbè, mah, caspita", fonti: "Treccani: Interiezione (treccani.it)" },
  { chiave: "chat", cat: "vivo", gruppo: "parlato", titolo: "Chat e messaggi: l'italiano scritto veloce", fonti: "Accademia della Crusca: Italiano giovanile e chat (crusca.it)" },
  { chiave: "soprannomi", cat: "vivo", gruppo: "parlato", titolo: "Soprannomi: come si chiamano gli italiani tra amici", fonti: "Treccani: Soprannome (treccani.it)" },
  { chiave: "gerghi", cat: "vivo", gruppo: "parlato", titolo: "L'italiano giovane: gergo e tormentoni di oggi", fonti: "Treccani: Gergo giovanile (treccani.it) | RAI: Lingua dei giovani (rai.it)" },
  { chiave: "dialett", cat: "vivo", gruppo: "parlato", titolo: "Dialetti e regionalismi: l'italiano dei luoghi", fonti: "Treccani: Dialetti italiani (treccani.it)" },
  /* ---- vita quotidiana: scritto ---- */
  { chiave: "burocrazia", cat: "vivo", gruppo: "scritto", titolo: "Sportelli e burocrazia: poste, banche, visite", fonti: "Portale Italia.gov.it: Servizi e sportelli (italia.gov.it)" },
  { chiave: "lettere", cat: "vivo", gruppo: "scritto", titolo: "Lettere, moduli ed email formali: l'italiano degli uffici", fonti: "Accademia della Crusca: Lettere e moduli (crusca.it)" },
  { chiave: "ufficio", cat: "vivo", gruppo: "scritto", titolo: "L'italiano del lavoro: riunioni, email, colleghi", fonti: "Treccani: Lingua del lavoro (treccani.it)" },
  { chiave: "media", cat: "vivo", gruppo: "scritto", titolo: "Giornali e TV: l'italiano dell'informazione", fonti: "Accademia della Crusca: Lingua dei media (crusca.it) | RAI (rai.it)" },
  { chiave: "collocaz", cat: "vivo", gruppo: "scritto", titolo: "Le collocazioni: le combinazioni fisse del verbo e del nome", fonti: "Treccani: Collocazioni (treccani.it) | GRADIT (Hoepli)" },
  /* ---- vita quotidiana: modi di dire ---- */
  { chiave: "modidire", cat: "vivo", gruppo: "modi", titolo: "Modi di dire: significato, origine e uso", fonti: "Treccani: Modi di dire (treccani.it)" },
  { chiave: "proverb", cat: "vivo", gruppo: "modi", titolo: "Proverbi: detti di ogni regione", fonti: "Treccani: Proverbi italiani (treccani.it)" },
  { chiave: "frasi-fatte", cat: "vivo", gruppo: "modi", titolo: "Frasi fatte e formule di conversazione", fonti: "Treccani: Formule di conversazione (treccani.it)" },
  { chiave: "tormentoni", cat: "vivo", gruppo: "modi", titolo: "Tormentoni e lingua dei social", fonti: "Accademia della Crusca: Tormentoni e social (crusca.it)" },
  /* ---- vita quotidiana: tavola e paese ---- */
  { chiave: "cibo", cat: "vivo", gruppo: "paese", titolo: "La cucina regionale: piatti, menu e tradizioni", fonti: "Accademia Italiana della Cucina (accademiaitalianadellacucina.it) | Treccani: Cucina italiana (treccani.it)" },
  { chiave: "riti-tavola", cat: "vivo", gruppo: "paese", titolo: "Il caffè e l'aperitivo: i rituali della tavola italiana", fonti: "Treccani: Caffè (treccani.it) | Accademia Italiana della Cucina (accademiaitalianadellacucina.it)" },
  { chiave: "feste", cat: "vivo", gruppo: "paese", titolo: "Feste e sagre: carnevale, ferragosto, santi patroni", fonti: "Treccani: Feste popolari (treccani.it) | UNESCO: Patrimonio immateriale in Italia (unesco.org)" },
  { chiave: "borghi", cat: "vivo", gruppo: "paese", titolo: "Borghi: piccoli paesi, grandi storie", fonti: "ISTAT: Piccoli comuni (istat.it) | Touring Club Italiano: Borghi (touringclub.it)" },
  { chiave: "italia-oggi", cat: "vivo", gruppo: "paese", titolo: "Italia di oggi: regioni, istituzioni, nord e sud", fonti: "ISTAT: Regioni e territori (istat.it) | Governo Italiano (governo.it)" },
  { chiave: "emigrazione", cat: "vivo", gruppo: "paese", titolo: "L'emigrazione italiana: partenze, rimesse, ritorni", fonti: "Museo Nazionale dell'Emigrazione Italiana, Genova (museoemigrazione.it) | Treccani: Emigrazione italiana (treccani.it)" }
];

/* I gruppi di ogni categoria: partizionano gli argomenti e si
   aprono come capitoli del libro. */
Q.GRUPPI = {
  grammatica: [
    { id: "nome",    titolo: "Nomi e articoli", fonti: "Treccani: Grammatica (treccani.it) | Accademia della Crusca (crusca.it)" },
    { id: "pronomi", titolo: "Aggettivi e pronomi", fonti: "Treccani: Grammatica (treccani.it) | Accademia della Crusca (crusca.it)" },
    { id: "verbi",   titolo: "Verbi e tempi", fonti: "Treccani: Grammatica (treccani.it) | Accademia della Crusca (crusca.it)" },
    { id: "costruzioni", titolo: "Modi e subordinate", fonti: "Treccani: Grammatica (treccani.it) | Accademia della Crusca (crusca.it)" },
    { id: "frase",   titolo: "Frase e costruzioni", fonti: "Treccani: Grammatica (treccani.it) | Accademia della Crusca (crusca.it)" },
    { id: "discorso",   titolo: "Avverbi, legami e ordine", fonti: "Treccani: Grammatica (treccani.it) | Accademia della Crusca (crusca.it)" }
  ],
  cultura: [
    { id: "storia", titolo: "Storia" },
    { id: "letteratura", titolo: "Letteratura" },
    { id: "arte",   titolo: "Arti" },
    { id: "musica", titolo: "Musica e schermo" },
    { id: "pensiero", titolo: "Pensiero e società" }
  ],
  scienza: [
    { id: "terra", titolo: "Terra e paesaggio" },
    { id: "acqua", titolo: "Acque e clima" },
    { id: "vita",  titolo: "Natura e vita" }
  ],
  vivo: [
    { id: "parlato", titolo: "Parlato" },
    { id: "scritto", titolo: "Scritto" },
    { id: "modi",    titolo: "Modi di dire" },
    { id: "paese",   titolo: "Tavola e paese" }
  ]
};

/* Il contratto del blocco lezione fra il tutore e Quaderno.
   Il tutore lo produce solo alla FINE della lezione. */
Q.FORMATO = [
  "[LESSON]",
  "title: <lesson title, in the block language set above>",
  "topic: <exact roadmap key, e.g. cong-imp>",
  "[/LESSON]",
  "[VOCAB]",
  "<word in Italian> | <definition in the block language set above> | <note, optional>",
  "[/VOCAB]",
  "[GRAMMAR]",
  "title: <point name, in the block language set above>",
  "rule: <one clear rule, in the block language set above>",
  "example: <one sentence in Italian>",
  "[/GRAMMAR]",
  "[EXERCISE]",
  "type: choice | fill-blank",
  "q: <one sentence in Italian with exactly one gap written ___>",
  "a: <the form that fills the gap, in Italian>",
  "pool: wrong1;;wrong2;;…  (choice only: at least 8 wrong answers, same family, never the answer; no options line)",
  "fill-blank: q keeps the sentence with one gap (___); no pool, no options",
  "[/EXERCISE]",
  "",
  "Parenthetical notes are instructions, not lesson content. Never copy them into the block."
].join("\n");

/* Esempi di forma per il blocco: immersione (B2-C2) e sostegno (A1-B1).
   Il tutore ne inserisce uno solo, secondo il livello. */
Q.ESEMPIO = {
  immersion: [
    "[LESSON]",
    "title: Il passato prossimo con essere",
    "topic: aspetto",
    "[/LESSON]",
    "[VOCAB]",
    "il mercato | il luogo all'aperto o in un edificio dove si comprano frutta, verdura e altre cose | la mattina è pieno di gente",
    "da solo | senza accompagnamento, da soli | andare da solo al mercato",
    "[/VOCAB]",
    "[GRAMMAR]",
    "title: Passato prossimo con essere",
    "rule: I verbi di movimento e di cambiamento di stato usano essere come ausiliare: sono andato, è andata. Il participio concorda con il soggetto.",
    "example: Ieri Maria è andata al mercato da sola.",
    "[/GRAMMAR]",
    "[EXERCISE]",
    "type: choice",
    "q: Ieri Maria ___ al mercato da sola.",
    "a: è andata",
    "pool: ha andato;;è andato;;sono andata;;sei andata;;siamo andate;;siete andata;;saranno andate;;sia andata",
    "[/EXERCISE]",
    "[EXERCISE]",
    "type: fill-blank",
    "q: Le bambine ___ felici del regalo.",
    "a: sono",
    "[/EXERCISE]"
  ].join("\n"),
  support: [
    "[LESSON]",
    "title: essere in the present",
    "topic: aspetto",
    "[/LESSON]",
    "[VOCAB]",
    "il mercato | the place where people buy fruit, vegetables and other things | full in the morning",
    "essere | to be | io sono, tu sei, lui è",
    "[/VOCAB]",
    "[GRAMMAR]",
    "title: essere in the present",
    "rule: essere changes with the person: io sono, tu sei, lui/lei è, noi siamo, voi siete, loro sono.",
    "example: Maria è al mercato.",
    "[/GRAMMAR]",
    "[EXERCISE]",
    "type: choice",
    "q: Maria ___ al mercato.",
    "a: è",
    "pool: sono;;sei;;siamo;;siete;;erano;;fu;;sarò;;viene",
    "[/EXERCISE]",
    "[EXERCISE]",
    "type: fill-blank",
    "q: Io ___ italiano.",
    "a: sono",
    "[/EXERCISE]"
  ].join("\n")
};
