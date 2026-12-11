/* ============================================================
   Quaderno — falsi amici: coppie che si somigliano e ingannano.
   Una coppia inglese e una tedesca al giorno, scelte dalla data.
   Elenchi tratti da dailyitalianwords.com (inglese) e
   viaggio-in-germania.de (tedesco), accorciati e in italiano.
   ============================================================ */
window.Q = window.Q || {};

Q.FALSI_EN = [
  { a: "attualmente", b: "actually", nota: "attualmente = in questi giorni · actually = in realtà" },
  { a: "argomento", b: "argument", nota: "argomento = tema di discussione · argument = litigio" },
  { a: "camera", b: "camera", nota: "la camera = la stanza · la camera (en) = la macchina fotografica" },
  { a: "accidente", b: "accident", nota: "accidente = malanno · accident = incidente" },
  { a: "conveniente", b: "convenient", nota: "conveniente = che conviene · convenient = comodo, pratico" },
  { a: "confrontare", b: "to confront", nota: "confrontare = paragonare · to confront = affrontare" },
  { a: "cauzione", b: "caution", nota: "cauzione = caparra, deposito · caution = cautela" },
  { a: "delusione", b: "delusion", nota: "delusione = dispiacere · delusion = illusione, chimera" },
  { a: "educazione", b: "education", nota: "educazione = buone maniere · education = istruzione" },
  { a: "estate", b: "estate", nota: "l'estate = la stagione calda · l'estate (en) = la tenuta" },
  { a: "eventualmente", b: "eventually", nota: "eventualmente = se serve · eventually = prima o poi" },
  { a: "fattoria", b: "factory", nota: "fattoria = azienda agricola · factory = fabbrica" },
  { a: "lettura", b: "lecture", nota: "lettura = il leggere · lecture = lezione accademica" },
  { a: "libreria", b: "library", nota: "libreria = negozio di libri · library = biblioteca" },
  { a: "magazzino", b: "magazine", nota: "magazzino = deposito · magazine = rivista" },
  { a: "morbido", b: "morbid", nota: "morbido = soffice · morbid = morboso" },
  { a: "noioso", b: "noisy", nota: "noioso = che annoia · noisy = rumoroso" },
  { a: "parenti", b: "parents", nota: "parenti = tutti i familiari · parents = i genitori" },
  { a: "pavimento", b: "pavement", nota: "pavimento = suolo di casa · pavement = marciapiede" },
  { a: "preservativo", b: "preservative", nota: "preservativo = contraceptive · preservative = conservante" },
  { a: "pretendere", b: "to pretend", nota: "pretendere = pretend (esigir), dar per scontato · to pretend = fare finta" },
  { a: "ricordo", b: "record", nota: "ricordo = memory · record = disco, documento" },
  { a: "romanzo", b: "romance", nota: "romanzo = novel · romance = storia d'amore" },
  { a: "rumore", b: "rumour", nota: "rumore = noise · rumour = pettegolezzo, voce" },
  { a: "stampa", b: "stamp", nota: "stampa = il stampare, la stampa · stamp = francobollo" },
  { a: "testo", b: "test", nota: "testo = testo, lettere di canzone · test = esame" },
  { a: "bimbo", b: "bimbo", nota: "il bimbo = il bambino · il bimbo (en) = persona frivola (gergale)" },
  { a: "asse", b: "ass", nota: "l'asse = tavola, asse · l'ass (en) = asino, sedere (volgare)" }
];

Q.FALSI_DE = [
  { a: "kalt", b: "caldo", nota: "kalt = freddo · caldo si dice warm" },
  { a: "Kamera", b: "camera", nota: "die Kamera = macchina fotografica · la camera = la stanza" },
  { a: "Kantine", b: "cantina", nota: "die Kantine = mensa aziendale · la cantina = der Weinkeller" },
  { a: "Konferenz", b: "conferenza", nota: "die Konferenz = congresso · la conferenza = der Vortrag, la relazione" },
  { a: "Konfetti", b: "confetti", nota: "die Konfetti = coriandoli · i confetti = die Bonbons (mandorlate)" },
  { a: "Kostüm", b: "costume", nota: "das Kostüm = il tailleur · il costume = die Sitte, l'usanza" },
  { a: "Kotze", b: "cozze", nota: "die Kotze = il vomito (volgare) · le cozze = die Miesmuscheln" },
  { a: "Note", b: "nota", nota: "die Note = il voto a scuola · la nota = die Notiz" },
  { a: "Firma", b: "firma", nota: "die Firma = la ditta · la firma = die Unterschrift" },
  { a: "Regal", b: "regalo", nota: "das Regal = lo scaffale · il regalo = das Geschenk" },
  { a: "Sakko", b: "sacco", nota: "das Sakko = la giacca da uomo · il sacco = der Sack" },
  { a: "Spektakel", b: "spettacolo", nota: "das Spektakel = chiasso, trambusto · lo spettacolo = die Vorstellung" },
  { a: "Stipendium", b: "stipendio", nota: "das Stipendium = borsa di studio · lo stipendio = das Gehalt" },
  { a: "Student", b: "studente", nota: "der Student = studente universitario · lo studente di scuola = der Schüler" },
  { a: "studieren", b: "studiare", nota: "studieren = studiare all'università · studiare in generale = lernen" },
  { a: "Taille", b: "taglia", nota: "die Taille = la vita · la taglia = die Größe" },
  { a: "Tapete", b: "tappeto", nota: "die Tapete = la carta da parati · il tappeto = der Teppich" },
  { a: "Tafel", b: "tavolo", nota: "die Tafel = la lavagna · il tavolo = der Tisch" },
  { a: "Termin", b: "termine", nota: "der Termin = l'appuntamento · il termine = la scadenza, die Frist" },
  { a: "Tresor", b: "tesoro", nota: "der Tresor = la cassaforte · il tesoro = der Schatz" },
  { a: "Tonne", b: "tonno", nota: "die Tonne = la botte, la tonnellata · il tonno = der Thunfisch" },
  { a: "Weste", b: "veste", nota: "die Weste = il gilet · la veste = das Kleid, l'abito" },
  { a: "Maschine", b: "macchina", nota: "die Maschine = macchinario, aereo · la macchina = das Auto" },
  { a: "Mappe", b: "mappa", nota: "die Mappe = la cartella · la mappa = die Karte" },
  { a: "groß", b: "grosso", nota: "groß = grande · grosso = dick, corpulento" },
  { a: "famos", b: "famoso", nota: "famos = eccellente, straordinario · famoso = berühmt" },
  { a: "lunatisch", b: "lunatico", nota: "lunatisch = sonnambulo · lunatico = launisch, dalle maree" },
  { a: "alt", b: "alto", nota: "alt = vecchio · alto = hoch" },
  { a: "Art", b: "arte", nota: "die Art = il modo, la maniera · l'arte = die Kunst" },
  { a: "Nonne", b: "nonna", nota: "die Nonne = la suora · la nonna = die Großmutter" },
  { a: "Peperoni", b: "peperone", nota: "die Peperoni = il peperoncino · il peperone = der Paprika" },
  { a: "Pelle", b: "pelle", nota: "die Pelle = la buccia, la pelle della salsiccia · la pelle = die Haut" },
  { a: "Sorte", b: "sorte", nota: "die Sorte = il tipo, la varietà · la sorte = das Schicksal" },
  { a: "Chef", b: "chef", nota: "der Chef = il capo · lo chef = der Küchenchef" },
  { a: "Boxer", b: "boxer", nota: "der Boxer = il pugile · il boxer = die Boxershorts" }
];

/* Una coppia per lingua, scelta dalla data: tutti vedono le stesse,
   e domani cambiano. Stessa aritmetica delle parole di riserva. */
Q.falsiDelGiorno = function () {
  var g = Q.oggi(), n = 0;
  for (var i = 0; i < g.length; i++) n = (n * 31 + g.charCodeAt(i)) % 100000;
  return [
    Q.FALSI_EN[n % Q.FALSI_EN.length],
    Q.FALSI_DE[(n * 7 + 3) % Q.FALSI_DE.length]
  ];
};

Q.cardFalsi = function () {
  var coppie = Q.falsiDelGiorno();
  var riga = function (c, lingua) {
    return '<div class="grammar-item" style="margin:12px 0">' +
      '<div><b>' + Q.esc(c.a) + '</b> <span style="color:var(--muted)">≠</span> <b>' + Q.esc(c.b) + "</b>" +
      ' <span class="badge grey" style="margin-left:6px">' + lingua + "</span></div>" +
      '<div style="font-size:13.5px;color:var(--muted);margin-top:4px">' + Q.esc(c.nota) + "</div></div>";
  };
  return '<div class="card"><h3>Falsi amici del giorno</h3>' +
    '<p class="sub">' + Q.i("Parole che si somigliano nelle due lingue ma dicono cose diverse: oggi ne tocca una in inglese e una in tedesco.") + "</p>" +
    riga(coppie[0], "inglese") +
    riga(coppie[1], "tedesco") +
    '<p class="hint">' + Q.i("Elenchi tratti da ") +
    '<a href="https://dailyitalianwords.com/a-list-of-20-false-friends-in-english-and-italian/" target="_blank" rel="noopener noreferrer">dailyitalianwords.com</a>' + Q.i(" e ") +
    '<a href="https://www.viaggio-in-germania.de/falsiamici1.html" target="_blank" rel="noopener noreferrer">viaggio-in-germania.de</a>.</p></div>';
};
