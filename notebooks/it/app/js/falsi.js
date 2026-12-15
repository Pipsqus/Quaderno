/* ============================================================
   Quaderno — falsi amici: coppie che si somigliano e ingannano.
   Una coppia inglese e una tedesca al giorno, scelte dalla data.
   ============================================================ */
window.Q = window.Q || {};

Q.FALSI_EN = [
  { a: "accidente", b: "accident", nota: "accidente = malanno · accident = incidente" },
  { a: "addizione", b: "addiction", nota: "l'addizione = la somma (in matematica) · addiction = la dipendenza" },
  { a: "argomento", b: "argument", nota: "argomento = tema di discussione · argument = litigio" },
  { a: "asse", b: "ass", nota: "l'asse = tavola, asse · l'ass (en) = asino, sedere (volgare)" },
  { a: "attico", b: "attic", nota: "l'attico = l'ultimo piano, di lusso · attic = la soffitta" },
  { a: "attualmente", b: "actually", nota: "attualmente = in questi giorni · actually = in realtà" },
  { a: "bimbo", b: "bimbo", nota: "il bimbo = il bambino · il bimbo (en) = persona frivola (gergale)" },
  { a: "box", b: "box", nota: "il box = il garage, il ricovero auto · box = la scatola" },
  { a: "bravo", b: "brave", nota: "bravo = capace, abile · brave = coraggioso" },
  { a: "camera", b: "camera", nota: "la camera = la stanza · la camera (en) = la macchina fotografica" },
  { a: "cantina", b: "canteen", nota: "la cantina = il locale del vino · canteen = la mensa" },
  { a: "casuale", b: "casual", nota: "casuale = che non si può prevedere · casual = informale, disinvolto" },
  { a: "cauzione", b: "caution", nota: "cauzione = caparra, deposito · caution = cautela" },
  { a: "collegio", b: "college", nota: "il collegio = l'internato, la scuola dove si vive · college = l'università (soprattutto in USA)" },
  { a: "confrontare", b: "to confront", nota: "confrontare = paragonare · to confront = affrontare" },
  { a: "conveniente", b: "convenient", nota: "conveniente = che conviene · convenient = comodo, pratico" },
  { a: "delusione", b: "delusion", nota: "delusione = dispiacere · delusion = illusione, chimera" },
  { a: "editore", b: "editor", nota: "l'editore = chi pubblica i libri (publisher) · l'editor = chi corregge e cura il testo (il redattore)" },
  { a: "educato", b: "educated", nota: "educato = garbato, con buone maniere · educated = istruito, che ha studiato" },
  { a: "educazione", b: "education", nota: "educazione = buone maniere · education = istruzione" },
  { a: "esporre", b: "to expose", nota: "esporre = mostrare, esibire · to expose = mettere a rischio, rivelare" },
  { a: "estate", b: "estate", nota: "l'estate = la stagione calda · l'estate (en) = la tenuta" },
  { a: "eventualmente", b: "eventually", nota: "eventualmente = se serve · eventually = prima o poi" },
  { a: "fabbrica", b: "fabric", nota: "la fabbrica = lo stabilimento · fabric = il tessuto" },
  { a: "fattoria", b: "factory", nota: "fattoria = azienda agricola · factory = fabbrica" },
  { a: "firma", b: "firm", nota: "la firma = la sottoscrizione · firm = la ditta, l'azienda" },
  { a: "ignorare", b: "to ignore", nota: "ignorare = non conoscere, fare finta di non vedere · to ignore = non tenere in conto" },
  { a: "lettura", b: "lecture", nota: "lettura = il leggere · lecture = lezione accademica" },
  { a: "libreria", b: "library", nota: "libreria = negozio di libri · library = biblioteca" },
  { a: "magazzino", b: "magazine", nota: "magazzino = deposito · magazine = rivista" },
  { a: "mansione", b: "mansion", nota: "la mansione = il compito, la funzione lavorativa · mansion = la villa signorile" },
  { a: "morbido", b: "morbid", nota: "morbido = soffice · morbid = morboso" },
  { a: "nervoso", b: "nervous", nota: "nervoso = irritabile, teso · nervous = agitato, in ansia" },
  { a: "noioso", b: "noisy", nota: "noioso = che annoia · noisy = rumoroso" },
  { a: "parenti", b: "parents", nota: "parenti = tutti i familiari · parents = i genitori" },
  { a: "pavimento", b: "pavement", nota: "pavimento = suolo di casa · pavement = marciapiede" },
  { a: "preservativo", b: "preservative", nota: "preservativo = contraceptive · preservative = conservante" },
  { a: "pretendere", b: "to pretend", nota: "pretendere = esigere, dare per scontato · to pretend = fare finta" },
  { a: "proposito", b: "proposition", nota: "il proposito = l'intenzione, la risoluzione · proposition = la proposta" },
  { a: "provvedere", b: "to provide", nota: "provvedere = occuparsi di, fare il necessario · to provide = fornire" },
  { a: "restringere", b: "to restrain", nota: "restringere = rendere più stretto · to restrain = trattenere, frenare" },
  { a: "ricordo", b: "record", nota: "ricordo = memory · record = disco, documento" },
  { a: "romanzo", b: "romance", nota: "romanzo = novel · romance = storia d'amore" },
  { a: "rumore", b: "rumour", nota: "rumore = noise · rumour = pettegolezzo, voce" },
  { a: "sensibile", b: "sensible", nota: "sensibile = che percepisce le emozioni · sensible = ragionevole, prudente" },
  { a: "stampa", b: "stamp", nota: "stampa = l'azione di stampare, la stampa · stamp = francobollo" },
  { a: "stanza", b: "stanza", nota: "la stanza = la camera · stanza = la strofa (in poesia)" },
  { a: "terrificante", b: "terrific", nota: "terrificante = che fa paura · terrific = magnifico, strepitoso" },
  { a: "testo", b: "test", nota: "testo = testo, lettere di canzone · test = esame" },
  { a: "vestire", b: "to vest", nota: "vestire = indossare · to vest = rivestire (di un ruolo, di un potere)" },
  { a: "vocabolario", b: "vocabulary", nota: "il vocabolario = il dizionario · vocabulary = l'insieme delle parole che si conoscono" },
  { a: "voto", b: "veto", nota: "il voto = la valutazione, la votazione · veto = il divieto opposto a una decisione" },
  { a: "calle", b: "to call", nota: "la calle (Venezia) = la viuzza · to call = chiamare" },
  { a: "drogheria", b: "drugstore", nota: "la drogheria (uso antico) = il negozio di spezie e coloniali · drugstore = la farmacia con un po' di tutto" },
  { a: "effettivo", b: "effective", nota: "effettivo = reale, in forza · effective = efficace" },
  { a: "gente", b: "genteel", nota: "la gente = le persone, la folla · genteel = distinto, raffinato" },
  { a: "geniale", b: "genial", nota: "geniale = che ha genio · genial = cordiale, socievole" },
  { a: "lunatico", b: "lunatic", nota: "lunatico = capriccioso · lunatic = pazzo (antico, offensivo)" },
  { a: "petrolio", b: "petrol", nota: "il petrolio = il greggio · petrol (en) = la benzina" },
  { a: "regalo", b: "regal", nota: "il regalo = il dono · regal = regale, maestoso" },
  { a: "sano", b: "sane", nota: "sano = in buona salute · sane = sano di mente, sensato" },
  { a: "simpatico", b: "sympathetic", nota: "simpatico = gradevole, che sta simpatico · sympathetic = comprensivo, solidale" }
];

Q.FALSI_DE = [
  { a: "Akt", b: "atto", nota: "der Akt = il nudo (in pittura) · l'atto (giuridico) = die Handlung, die Urkunde" },
  { a: "alt", b: "alto", nota: "alt = vecchio · alto = hoch" },
  { a: "Ambulanz", b: "ambulanza", nota: "die Ambulanz = il pronto soccorso · l'ambulanza = der Krankenwagen" },
  { a: "Angel", b: "angelo", nota: "die Angel = la canna da pesca · l'angelo = der Engel" },
  { a: "Art", b: "arte", nota: "die Art = il modo, la maniera · l'arte = die Kunst" },
  { a: "Boxer", b: "boxer", nota: "der Boxer = il pugile · il boxer = die Boxershorts" },
  { a: "Branche", b: "branca", nota: "die Branche = il settore (commerciale) · la branca (di studio) = der Zweig" },
  { a: "Café", b: "caffè", nota: "das Café = il bar, il locale · il caffè = der Kaffee" },
  { a: "Chef", b: "chef", nota: "der Chef = il capo · lo chef = der Küchenchef" },
  { a: "Dose", b: "dose", nota: "die Dose = la scatoletta, la lattina · la dose = die Dosis" },
  { a: "Ente", b: "ente", nota: "die Ente = l'anatra · l'ente = die Körperschaft, die Institution" },
  { a: "famos", b: "famoso", nota: "famos = eccellente, straordinario · famoso = berühmt" },
  { a: "Firma", b: "firma", nota: "die Firma = la ditta · la firma = die Unterschrift" },
  { a: "groß", b: "grosso", nota: "groß = grande · grosso = dick, corpulento" },
  { a: "Gymnasium", b: "ginnasio", nota: "das Gymnasium = il liceo (fino alla maturità) · il ginnasio = le prime classi dell'antico liceo classico" },
  { a: "Kamera", b: "camera", nota: "die Kamera = macchina fotografica · la camera = la stanza" },
  { a: "Kantine", b: "cantina", nota: "die Kantine = mensa aziendale · la cantina = der Weinkeller" },
  { a: "Konferenz", b: "conferenza", nota: "die Konferenz = congresso · la conferenza = der Vortrag, la relazione" },
  { a: "Konfetti", b: "confetti", nota: "die Konfetti = coriandoli · i confetti = die Bonbons (mandorlate)" },
  { a: "Kostüm", b: "costume", nota: "das Kostüm = il tailleur · il costume = die Sitte, l'usanza" },
  { a: "Kotze", b: "cozze", nota: "die Kotze = il vomito (volgare) · le cozze = die Miesmuscheln" },
  { a: "lunatisch", b: "lunatico", nota: "lunatisch = sonnambulo · lunatico = launisch, dalle maree" },
  { a: "Mappe", b: "mappa", nota: "die Mappe = la cartella · la mappa = die Karte" },
  { a: "Maschine", b: "macchina", nota: "die Maschine = macchinario, aereo · la macchina = das Auto" },
  { a: "Matte", b: "matta", nota: "die Matte = lo zerbino, il tappetino · la matta = die Verrückte" },
  { a: "Menü", b: "menù", nota: "das Menü = il menù fisso, i piatti scelti in anticipo · il menù (l'elenco dei piatti) = die Speisekarte" },
  { a: "Messe", b: "messa", nota: "die Messe = la fiera, il salone · la messa = der Gottesdienst" },
  { a: "Motiv", b: "motivo", nota: "das Motiv = il soggetto di un'opera, il movente · il motivo (la ragione) = der Grund" },
  { a: "Nichte", b: "nicchia", nota: "die Nichte = la nipote (figlia del fratello o della sorella) · la nicchia = die Nische" },
  { a: "Nonne", b: "nonna", nota: "die Nonne = la suora · la nonna = die Großmutter" },
  { a: "Note", b: "nota", nota: "die Note = il voto a scuola · la nota = die Notiz" },
  { a: "Ofen", b: "forno", nota: "der Ofen = la stufa · il forno = der Backofen" },
  { a: "Oper", b: "opera", nota: "die Oper = l'opera lirica, il teatro musicale · l'opera (l'opera d'arte) = das Werk" },
  { a: "Panne", b: "panna", nota: "die Panne = l'avaria, il guasto · la panna = die Sahne" },
  { a: "Parole", b: "parola", nota: "die Parole = lo slogan, la parola d'ordine · la parola = das Wort" },
  { a: "Pelle", b: "pelle", nota: "die Pelle = la buccia, la pelle della salsiccia · la pelle = die Haut" },
  { a: "Peperoni", b: "peperone", nota: "die Peperoni = il peperoncino · il peperone = der Paprika" },
  { a: "Raum", b: "ramo", nota: "der Raum = la stanza, lo spazio · il ramo = der Ast, der Zweig" },
  { a: "Regal", b: "regalo", nota: "das Regal = lo scaffale · il regalo = das Geschenk" },
  { a: "Reklame", b: "reclamo", nota: "die Reklame = la pubblicità · il reclamo = die Beschwerde (la lamentela)" },
  { a: "Sakko", b: "sacco", nota: "das Sakko = la giacca da uomo · il sacco = der Sack" },
  { a: "Sensation", b: "sensazione", nota: "die Sensation = lo scoop, il colpo di scena · la sensazione = das Gefühl" },
  { a: "Sorte", b: "sorte", nota: "die Sorte = il tipo, la varietà · la sorte = das Schicksal" },
  { a: "Spektakel", b: "spettacolo", nota: "das Spektakel = chiasso, trambusto · lo spettacolo = die Vorstellung" },
  { a: "Spiegel", b: "spigolo", nota: "der Spiegel = lo specchio · lo spigolo = die Kante" },
  { a: "Stelle", b: "stella", nota: "die Stelle = il posto, il punto · la stella = der Stern" },
  { a: "Stipendium", b: "stipendio", nota: "das Stipendium = borsa di studio · lo stipendio = das Gehalt" },
  { a: "Student", b: "studente", nota: "der Student = studente universitario · lo studente di scuola = der Schüler" },
  { a: "studieren", b: "studiare", nota: "studieren = studiare all'università · studiare in generale = lernen" },
  { a: "Tafel", b: "tavolo", nota: "die Tafel = la lavagna · il tavolo = der Tisch" },
  { a: "Taille", b: "taglia", nota: "die Taille = la vita · la taglia = die Größe" },
  { a: "Tapete", b: "tappeto", nota: "die Tapete = la carta da parati · il tappeto = der Teppich" },
  { a: "Termin", b: "termine", nota: "der Termin = l'appuntamento · il termine = la scadenza, die Frist" },
  { a: "Tonne", b: "tonno", nota: "die Tonne = la botte, la tonnellata · il tonno = der Thunfisch" },
  { a: "Traube", b: "trave", nota: "die Traube = l'acino, il grappolo · la trave = der Balken" },
  { a: "Tresor", b: "tesoro", nota: "der Tresor = la cassaforte · il tesoro = der Schatz" },
  { a: "Weiche", b: "vecchia", nota: "die Weiche = il deviatoio (della ferrovia) · la vecchia = die Alte" },
  { a: "Weste", b: "veste", nota: "die Weste = il gilet · la veste = das Kleid, l'abito" },
  { a: "Ziel", b: "zelo", nota: "das Ziel = l'obiettivo, il traguardo · lo zelo = der Eifer" },
  { a: "Salat", b: "salato", nota: "der Salat = l'insalata · salato = salato (agg.)" },
  { a: "Tasche", b: "tasca", nota: "die Tasche = la borsa · la tasca = la tasca (dei pantaloni)" },
  { a: "Buch", b: "buco", nota: "das Buch = il libro · il buco = buco, foro" },
  { a: "Kopf", b: "coppa", nota: "der Kopf = la testa · la coppa = la ciotola, la coppa" },
  { a: "Lust", b: "lusso", nota: "die Lust = il desiderio, il piacere · il lusso = der Luxus" },
  { a: "Mann", b: "mano", nota: "der Mann = l'uomo · la mano = die Hand" },
  { a: "Nass", b: "naso", nota: "nass = bagnato, umido · il naso = die Nase" },
  { a: "Rat", b: "ratto", nota: "der Rat = il consiglio · il ratto = il ratto (animale)" },
  { a: "Stadt", b: "stato", nota: "die Stadt = la città · lo stato = lo Stato" }
];

/* Una coppia al giorno, ora inglese ora tedesca: un solo spazio
   significa che ogni coppia resta in giro piu' a lungo. La lingua
   la decide la data, come la coppia; tutti vedono la stessa. */
Q.falsiDelGiorno = function () {
  var ov = Q.ui && Q.ui().falsiZufall;
  if (ov && ov.tag === Q.oggi() && ov.a) {
    return { a: ov.a, b: ov.b, nota: ov.nota, lingua: ov.lingua };
  }
  var g = Q.oggi(), n = 0;
  for (var i = 0; i < g.length; i++) n = (n * 31 + g.charCodeAt(i)) % 100000;
  var en = (n % 2) === 0;
  var gruppo = en ? Q.FALSI_EN : Q.FALSI_DE;
  var c = gruppo[en ? (n % gruppo.length) : ((n * 7 + 3) % gruppo.length)];
  return { a: c.a, b: c.b, nota: c.nota, lingua: en ? "inglese" : "tedesco" };
};

/* Bandierine minuscole, una per lingua: esse stesse dicono da
   dove viene la parola, senza scritta. */
Q.bandiera = function (tipo) {
  var svg = function (corpo) {
    return '<svg width="14" height="10" viewBox="0 0 14 10" style="vertical-align:-1px" aria-hidden="true">' + corpo + "</svg>";
  };
  if (tipo === "it") return svg(
    '<rect width="5" height="10" fill="#0d8a46"/><rect x="5" width="4" height="10" fill="#f5f2ec"/><rect x="9" width="5" height="10" fill="#c8383d"/>');
  if (tipo === "en") return svg(
    '<rect width="14" height="10" fill="#2a4b8d"/>' +
    '<rect x="5.5" width="3" height="10" fill="#f5f2ec"/><rect y="3.5" width="14" height="3" fill="#f5f2ec"/>' +
    '<rect x="6.25" width="1.5" height="10" fill="#c8383d"/><rect y="4.25" width="14" height="1.5" fill="#c8383d"/>');
  return svg(
    '<rect width="14" height="3.33" fill="#2b2b2b"/><rect y="3.33" width="14" height="3.34" fill="#c8383d"/><rect y="6.67" width="14" height="3.33" fill="#e2a812"/>');
};

Q.falsiNeu = function () {
  var cur = Q.falsiDelGiorno();
  var alle = [];
  Q.FALSI_EN.forEach(function (c) { alle.push({ a: c.a, b: c.b, nota: c.nota, lingua: "inglese" }); });
  Q.FALSI_DE.forEach(function (c) { alle.push({ a: c.a, b: c.b, nota: c.nota, lingua: "tedesco" }); });
  var pool = alle.filter(function (c) { return c.a !== cur.a || c.b !== cur.b; });
  var pick = pool[Math.floor(Math.random() * pool.length)];
  Q.ui().falsiZufall = { tag: Q.oggi(), a: pick.a, b: pick.b, nota: pick.nota, lingua: pick.lingua };
  Q.uiSalva(); Q.render();
};

Q.cardFalsi = function () {
  var c = Q.falsiDelGiorno();
  var en = c.lingua === "inglese";
  return '<div class="card"><div class="card-kopf"><h3>Falsi amici del giorno</h3>' +
    '<button type="button" class="btn ghost card-erfrisch" onclick="Q.falsiNeu()" title="Nuova coppia" aria-label="Nuova coppia">⟳</button></div>' +
    '<p class="sub">' + Q.i("Simili, ma non uguali: una nuova coppia ogni giorno.") + "</p>" +
    '<div class="grammar-item" style="margin:12px 0">' +
      '<div>' + Q.bandiera(en ? "it" : "de") + " <b>" + Q.esc(c.a) + '</b> <span style="color:var(--muted)">≠</span> ' +
      Q.bandiera(en ? "en" : "it") + " <b>" + Q.esc(c.b) + "</b></div>" +
      '<div style="font-size:13.5px;color:var(--muted);margin-top:4px">' + Q.esc(c.nota) + "</div></div>" +
    "</div>";
};