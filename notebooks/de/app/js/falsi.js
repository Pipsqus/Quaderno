/* ============================================================
   Notizbuch — falsche Freunde: Paare, die sich ähneln und täuschen.
   Ein englisches Paar und ein italienisches pro Tag, nach Datum
   gewählt.
   ============================================================ */
window.Q = window.Q || {};

Q.FALSI_EN = [
  { a: "aktuell", b: "actual", nota: "aktuell = der Gegenwart, heutig · actual = tatsächlich, wirklich" },
  { a: "Akt", b: "act", nota: "der Akt = das Aktbild (in der Malerei) · act = die Handlung, der Aufzug" },
  { a: "also", b: "also", nota: "also = folglich, demnach · also = ebenfalls, auch" },
  { a: "Angel", b: "angel", nota: "die Angel = die Rute zum Angeln · angel = der Engel" },
  { a: "bald", b: "bald", nota: "bald = in Kürze · bald = kahl, haarlos" },
  { a: "bekommen", b: "to become", nota: "bekommen = erhalten · to become = werden" },
  { a: "Boot", b: "boot", nota: "das Boot = das Wasserfahrzeug · boot = der Stiefel" },
  { a: "Braut", b: "broth", nota: "die Braut = die Frau vor der Hochzeit · broth = die Brühe" },
  { a: "Brand", b: "brand", nota: "der Brand = das Feuer, der Schwelbrand · brand = die Marke, das Zeichen" },
  { a: "Chef", b: "chef", nota: "der Chef = der Vorgesetzte · chef = der Küchenchef, der Koch" },
  { a: "Dose", b: "dose", nota: "die Dose = die Blechbüchse · dose = die Dosis" },
  { a: "eventuell", b: "eventually", nota: "eventuell = vielleicht, möglicherweise · eventually = schließlich, irgendwann" },
  { a: "Fabrik", b: "fabric", nota: "die Fabrik = das Werk · fabric = der Stoff, das Gewebe" },
  { a: "fasten", b: "to fasten", nota: "fasten = die Fasten halten · to fasten = befestigen, schließen" },
  { a: "Gymnasium", b: "gymnasium", nota: "das Gymnasium = die Schule bis zum Abitur · gymnasium = die Turnhalle" },
  { a: "Gift", b: "gift", nota: "das Gift = der Stoff, der schadet · gift = das Geschenk" },
  { a: "Handel", b: "handle", nota: "der Handel = das Geschäft, der Warenaustausch · handle = der Griff, der Stiel" },
  { a: "Hut", b: "hut", nota: "der Hut = die Kopfbedeckung · hut = die Hütte" },
  { a: "Most", b: "most", nota: "der Most = der Saft der Früchte · most = der größte Teil, am meisten" },
  { a: "Not", b: "not", nota: "die Not = die Notlage · not = nicht (Negation)" },
  { a: "Peinlich", b: "penal", nota: "peinlich = unangenehm, beschämend · penal = strafrechtlich" },
  { a: "Rezeption", b: "reception", nota: "die Rezeption = der Empfangstisch im Hotel · reception = der Empfang, das Fest" },
  { a: "See", b: "see", nota: "der See = das stehende Gewässer · see = sehen; the sea = die See, das Meer" },
  { a: "Slip", b: "slip", nota: "der Slip = die kurze Unterhose · slip = das Ausrutschen, der Zettel" },
  { a: "spenden", b: "to spend", nota: "spenden = schenken, für einen guten Zweck geben · to spend = Geld ausgeben" },
  { a: "Sensationell", b: "sensational", nota: "sensationell = großartig, aufsehenerregend · sensational = aufsehenerregend, skandalträchtig" },
  { a: "Stipendium", b: "stipend", nota: "das Stipendium = die Studienförderung · stipend = das Gehalt (Geistliche, Praktikanten)" },
  { a: "Tag", b: "tag", nota: "der Tag = der Zeitabschnitt von 24 Stunden · tag = das Etikett, das Schildchen" },
  { a: "Wagen", b: "wagon", nota: "der Wagen = das Auto, der Wagen · wagon = der Güterwagen, der Planwagen" },
  { a: "winken", b: "to wink", nota: "winken = mit der Hand grüßen · to wink = zwinkern, mit dem Auge blinzeln" },
  { a: "Beamer", b: "beamer", nota: "der Beamer = der Projektor · beamer (ugs. en) = der BMW" },
  { a: "Handy", b: "handy", nota: "das Handy = das Mobiltelefon · handy = praktisch, griffbereit" },
  { a: "Mist", b: "mist", nota: "der Mist = der Dünger; Unsinn (ugs.) · mist = der Nebel" },
  { a: "Rat", b: "rat", nota: "der Rat = der Ratschlag, das Gremium · rat = die Ratte" },
  { a: "Arm", b: "arm", nota: "der Arm = der Körperteil · arm = die Waffe; ärmlich" },
  { a: "Art", b: "art", nota: "die Art = die Weise, die Sorte · art = die Kunst" },
  { a: "fast", b: "fast", nota: "fast = beinahe · fast = schnell" },
  { a: "hell", b: "hell", nota: "hell = licht, klar · hell = die Hölle" },
  { a: "Mutter", b: "to mutter", nota: "die Mutter = die Mama · to mutter = leise murmeln" },
  { a: "Steuer", b: "to steer", nota: "die Steuer = die Abgabe · to steer = lenken, steuern" },
  { a: "Mappe", b: "map", nota: "die Mappe = die Aktentasche · map = die Landkarte" }
];

Q.FALSI_DE = [
  { a: "Akt", b: "atto", nota: "der Akt = das Aktbild (in der Malerei) · l'atto (giuridico) = die Handlung, die Urkunde" },
  { a: "alt", b: "alto", nota: "alt = nicht jung · alto = hoch" },
  { a: "Ambulanz", b: "ambulanza", nota: "die Ambulanz = die Notaufnahme · l'ambulanza = der Krankenwagen" },
  { a: "Angel", b: "angelo", nota: "die Angel = die Rute zum Angeln · l'angelo = der Engel" },
  { a: "Art", b: "arte", nota: "die Art = die Weise, die Sorte · l'arte = die Kunst" },
  { a: "Boxer", b: "boxer", nota: "der Boxer = der Faustkämpfer · il boxer = die Boxershorts" },
  { a: "Branche", b: "branca", nota: "die Branche = der Wirtschaftszweig · la branca (dello studio) = der Zweig" },
  { a: "Café", b: "caffè", nota: "das Café = das Lokal · il caffè = der Kaffee" },
  { a: "Chef", b: "chef", nota: "der Chef = der Vorgesetzte · lo chef = der Küchenchef" },
  { a: "Dose", b: "dose", nota: "die Dose = die Blechbüchse · la dose = die Dosis" },
  { a: "Ente", b: "ente", nota: "die Ente = der Wasservogel, die Schwindelei · l'ente = die Körperschaft, die Institution" },
  { a: "famos", b: "famoso", nota: "famos = hervorragend, prächtig · famoso = berühmt" },
  { a: "Firma", b: "firma", nota: "die Firma = das Unternehmen · la firma = die Unterschrift" },
  { a: "groß", b: "grosso", nota: "groß = von hoher Ausdehnung · grosso = dick, korpulent" },
  { a: "Gymnasium", b: "ginnasio", nota: "das Gymnasium = die Schule bis zum Abitur · il ginnasio = die Turnhalle, früher auch die ersten Klassen des humanistischen Gymnasiums" },
  { a: "Kamera", b: "camera", nota: "die Kamera = das Fotoapparat · la camera = das Zimmer" },
  { a: "Kantine", b: "cantina", nota: "die Kantine = die Betriebsküche · la cantina = der Weinkeller" },
  { a: "Konferenz", b: "conferenza", nota: "die Konferenz = der Kongress · la conferenza = der Vortrag, die Relazione" },
  { a: "Konfetti", b: "coriandoli", nota: "das Konfetti = die Papierfetzten · i coriandoli = die zuckerverkleideten Mandeln" },
  { a: "Kostüm", b: "costume", nota: "das Kostüm = der Damenzweiteiler · il costume = die Sitte, die Tracht" },
  { a: "lunatisch", b: "lunatico", nota: "lunatisch = vom Mond befallen, wirr · lunatico = launisch, den Gezeiten folgend" },
  { a: "Mappe", b: "mappa", nota: "die Mappe = die Tasche für Blätter · la mappa = der Plan, die Karte" },
  { a: "Maschine", b: "macchina", nota: "die Maschine = der Apparat, das Flugzeug · la macchina = das Auto" },
  { a: "Matte", b: "matta", nota: "die Matte = der Fußabtreter · la matta = die Verrückte" },
  { a: "Menü", b: "menù", nota: "das Menü = das feste Menü, die vorgewählten Gänge · il menù (die Speisenliste) = die Speisekarte" },
  { a: "Messe", b: "messa", nota: "die Messe = die Fachausstellung, der Gottesdienst · la messa = der Gottesdienst" },
  { a: "Motiv", b: "motivo", nota: "das Motiv = der Bildgegenstand, der Beweggrund · il motivo (der Grund) = der Grund" },
  { a: "Nichte", b: "nicchia", nota: "die Nichte = die Tochter des Bruders oder der Schwester · la nicchia = die Nische" },
  { a: "Nonne", b: "nonna", nota: "die Nonne = die Ordensschwester · la nonna = die Großmutter" },
  { a: "Note", b: "nota", nota: "die Note = die Schulnote, der Ton · la nota = die Notiz, die Anmerkung" },
  { a: "Ofen", b: "forno", nota: "der Ofen = die Heizvorrichtung · il forno = der Backofen" },
  { a: "Oper", b: "opera", nota: "die Oper = das Musiktheater · l'opera (das Kunstwerk) = das Werk" },
  { a: "Panne", b: "panna", nota: "die Panne = der Schaden, das Versagen · la panna = die Sahne" },
  { a: "Parole", b: "parola", nota: "die Parole = der Losungsruf, das Schlagwort · la parola = das Wort" },
  { a: "Pelle", b: "pelle", nota: "die Pelle = die Haut der Wurst · la pelle = die Haut" },
  { a: "Peperoni", b: "peperone", nota: "die Peperoni = die scharfe Wurst · il peperone = der Paprika" },
  { a: "Raum", b: "ramo", nota: "der Raum = das Zimmer, der Weltraum · il ramo = der Ast, der Zweig" },
  { a: "Regal", b: "regalo", nota: "das Regal = das Brett für Bücher · il regalo = das Geschenk" },
  { a: "Reklame", b: "reclamo", nota: "die Reklame = die Werbung · il reclamo = die Beschwerde" },
  { a: "Sakko", b: "sacco", nota: "das Sakko = die Herrenjacke · il sacco = der Sack" },
  { a: "Sensation", b: "sensazione", nota: "die Sensation = der aufsehenerregende Fund · la sensazione = das Gefühl" },
  { a: "Sorte", b: "sorte", nota: "die Sorte = die Art, die Gattung · la sorte = das Schicksal" },
  { a: "Spektakel", b: "spettacolo", nota: "das Spektakel = der Lärm, das Aufsehen · lo spettacolo = die Vorstellung" },
  { a: "Spiegel", b: "spigolo", nota: "der Spiegel = das Werkzeug zum Sehen des eigenen Bildes · lo spigolo = die Kante" },
  { a: "Stelle", b: "stella", nota: "die Stelle = der Posten, die Arbeitsstelle · la stella = der Stern" },
  { a: "Stipendium", b: "stipendio", nota: "das Stipendium = die Studienförderung · lo stipendio = das Gehalt" },
  { a: "Student", b: "studente", nota: "der Student = der Studierende an der Hochschule · lo studente di scuola = der Schüler" },
  { a: "studieren", b: "studiare", nota: "studieren = an der Hochschule studieren · studiare im Allgemeinen = lernen" },
  { a: "Tafel", b: "tavolo", nota: "die Tafel = die Schultafel, die Tafel Schokolade · il tavolo = der Tisch" },
  { a: "Taille", b: "taglia", nota: "die Taille = die Körpermitte · la taglia = die Größe (der Kleidung)" },
  { a: "Tapete", b: "tappeto", nota: "die Tapete = der Wandbelag · il tappeto = der Teppich" },
  { a: "Termin", b: "termine", nota: "der Termin = der verabredete Zeitpunkt · il termine = die Frist, der Ausdruck" },
  { a: "Tonne", b: "tonno", nota: "die Tonne = das Fass, das Gewichtsmaß · il tonno = der Thunfisch" },
  { a: "Traube", b: "trave", nota: "die Traube = der Fruchtstand der Rebe · la trave = der Balken" },
  { a: "Tresor", b: "tesoro", nota: "der Tresor = der Safe · il tesoro = der Schatz" },
  { a: "Weiche", b: "vecchia", nota: "die Weiche = das Gleisumleitungswerk · la vecchia = die Alte" },
  { a: "Weste", b: "veste", nota: "die Weste = das Kleidungsstück ohne Ärmel · la veste = das Kleid, das Gewand" },
  { a: "Ziel", b: "zelo", nota: "das Ziel = das Ende der Fahrt, das Ziel · lo zelo = der Eifer" },
  { a: "Salat", b: "salato", nota: "der Salat = die Schüssel Grünes · salato = gesalzen" },
  { a: "Tasche", b: "tasca", nota: "die Tasche = die Umhängetasche · la tasca = die Hosentasche" },
  { a: "Buch", b: "buco", nota: "das Buch = das gebundene Werk · il buco = das Loch" },
  { a: "Kopf", b: "coppa", nota: "der Kopf = der Schädel · la coppa = die Schale, der Pokal" },
  { a: "Lust", b: "lusso", nota: "die Lust = das Verlangen, die Freude · il lusso = der Luxus" },
  { a: "Mann", b: "mano", nota: "der Mann = der Erwachsene männlichen Geschlechts · la mano = die Hand" },
  { a: "Nass", b: "naso", nota: "nass = feucht · il naso = die Nase" },
  { a: "Rat", b: "ratto", nota: "der Rat = der Ratschlag, das Gremium · il ratto = die Ratte" },
  { a: "Stadt", b: "stato", nota: "die Stadt = die Großstadt · lo stato = der Staat" }
];

/* Ein Paar pro Tag, mal Englisch mal Italienisch: ein einzelner
   Platz bedeutet, dass jedes Paar länger im Umlauf bleibt. Die
   Sprache entscheidet das Datum, wie das Paar; alle sehen dasselbe. */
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
  return { a: c.a, b: c.b, nota: c.nota, lingua: en ? "englisch" : "italienisch" };
};

/* Winzige Fähnchen, eins pro Sprache: sie sagen selbst, woher das
   Wort kommt, ohne Beschriftung. */
Q.bandiera = function (tipo) {
  var svg = function (corpo) {
    return '<svg width="14" height="10" viewBox="0 0 14 10" style="vertical-align:-1px" aria-hidden="true">' + corpo + "</svg>";
  };
  if (tipo === "de") return svg(
    '<rect width="14" height="3.33" fill="#2b2b2b"/><rect y="3.33" width="14" height="3.34" fill="#dd0000"/><rect y="6.67" width="14" height="3.33" fill="#ffce00"/>');
  if (tipo === "en") return svg(
    '<rect width="14" height="10" fill="#2a4b8d"/>' +
    '<rect x="5.5" width="3" height="10" fill="#f5f2ec"/><rect y="3.5" width="14" height="3" fill="#f5f2ec"/>' +
    '<rect x="6.25" width="1.5" height="10" fill="#c8383d"/><rect y="4.25" width="14" height="1.5" fill="#c8383d"/>');
  return svg(
    '<rect width="5" height="10" fill="#0d8a46"/><rect x="5" width="4" height="10" fill="#f5f2ec"/><rect x="9" width="5" height="10" fill="#c8383d"/>');
};

Q.falsiNeu = function () {
  var cur = Q.falsiDelGiorno();
  var alle = [];
  Q.FALSI_EN.forEach(function (c) { alle.push({ a: c.a, b: c.b, nota: c.nota, lingua: "englisch" }); });
  Q.FALSI_DE.forEach(function (c) { alle.push({ a: c.a, b: c.b, nota: c.nota, lingua: "italienisch" }); });
  var pool = alle.filter(function (c) { return c.a !== cur.a || c.b !== cur.b; });
  var pick = pool[Math.floor(Math.random() * pool.length)];
  Q.ui().falsiZufall = { tag: Q.oggi(), a: pick.a, b: pick.b, nota: pick.nota, lingua: pick.lingua };
  Q.uiSalva(); Q.render();
};

Q.cardFalsi = function () {
  var c = Q.falsiDelGiorno();
  var en = c.lingua === "englisch";
  return '<div class="card"><div class="card-kopf"><h3>Falsche Freunde des Tages</h3>' +
    '<button type="button" class="btn ghost card-erfrisch" onclick="Q.falsiNeu()" title="Neues Paar" aria-label="Neues Paar">⟳</button></div>' +
    '<p class="sub">' + Q.i("Ähnlich, aber nicht dasselbe: jeden Tag ein neues Paar.") + "</p>" +
    '<div class="grammar-item" style="margin:12px 0">' +
      '<div>' + Q.bandiera("de") + " <b>" + Q.esc(c.a) + '</b> <span style="color:var(--muted)">≠</span> ' +
      Q.bandiera(en ? "en" : "it") + " <b>" + Q.esc(c.b) + "</b></div>" +
      '<div style="font-size:13.5px;color:var(--muted, #6d6a63);margin-top:4px">' + Q.esc(c.nota) + "</div></div>" +
    "</div>";
};
