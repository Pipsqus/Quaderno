/* ============================================================
   Notizbuch — Lernpfad (Roadmap) + Format des Tutors
   Diese Datei ist von Hand pflegbare Daten. Ordne, benenne oder
   ergänze Themen frei um. Lektionen hängen über ihr Feld
   "argomento" an einem Thema, das einer "chiave" hier unten
   entsprechen muss.

   Jedes Thema steht auf einem Anker: einem Ort, Werk, einer
   Institution oder einer Praxis, zu dem der Tutor im Netz eine
   konkrete Quelle öffnen kann (fonti). Themen ohne Anker sind
   gestrichen oder verschmolzen; die alten Schlüssel leben in
   Q.TOPIC_ALIASES (Kern) weiter, damit importierte Lektionen
   ihren Fortschritt behalten.
   ============================================================ */
window.Q = window.Q || {};

/* Vier Kategorien, je ein roter Faden:
   - grammatik: vom Satz zum zusammenhängenden Text, jedes Thema baut auf dem vorigen auf;
   - kultur: von den Römern bis heute, Geschichte, Literatur, Kunst und Musik des deutschsprachigen Raums;
   - wissenschaft: der deutschsprachige Raum, vom Gipfel bis zur Höhle, vom Wolf bis zur Buche;
   - lebendig: die Sprache, wie sie wirklich gesprochen wird. */
Q.CATEGORIE = [
  { id: "grammatik",   titolo: "Grammatik", peso: 1,
    sotto: "Vom Satz zum Text: Konjunktive, Zeitformen, Pronomen und der komplexe Satz.",
    literatur: "Duden Sprachwissen: Grammatik (duden.de) | DWDS Grammatik (dwds.de)",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-2-1.5-5-2-8-2v15c3 0 6 .5 8 2 2-1.5 5-2 8-2V3c-3 0-6 .5-8 2z"/><path d="M12 5v15"/></svg>' },
  { id: "kultur",      titolo: "Kultur", peso: 3,
    sotto: "Von den Römern bis heute: Geschichte, Literatur, Kunst und Musik des deutschsprachigen Raums.",
    literatur: "Deutsches Historisches Museum LeMO (dhm.de) | Deutsches Textarchiv (deutschestextarchiv.de)",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9M9.5 21V9M14.5 21V9M19 21V9"/><path d="M3 9l9-5 9 5"/><path d="M4.5 9h15"/></svg>' },
  { id: "wissenschaft", titolo: "Wissenschaft", peso: 3,
    sotto: "Der deutschsprachige Raum: Alpen, Meere, Wälder, Flüsse, Klima und Tiere.",
    literatur: "Planet Wissen (WDR/SWR/ARD alpha) | Bundesamt für Naturschutz (bfn.de) | Umweltbundesamt (umweltbundesamt.de)",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20L10 7l4 7 2-3.5L21 20z"/><path d="M10 20a2 2 0 0 1 4 0"/></svg>' },
  { id: "lebendig",    titolo: "Lebendiges Deutsch", peso: 3,
    sotto: "Die Sprache, wie sie gesprochen wird: Redewendungen, Dialekte, Alltag.",
    literatur: "DWDS (dwds.de) | Duden Sprachwissen (duden.de) | Atlas zur deutschen Alltagssprache (adsa.de)",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.67a8.38 8.38 0 0 1-.9-3.76v-.01A9.5 9.5 0 0 1 12 3a9.5 9.5 0 0 1 9 9.5v-.01z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>' }
];

Q.PERCORSO = [
  /* ---- grammatik: Grundlagen ---- */
  { chiave: "kasus", cat: "grammatik", gruppo: "grundlagen", titolo: "Die vier Fälle: Wer? Wen? Wem? Wessen? im Satz" },
  { chiave: "praesens", cat: "grammatik", gruppo: "grundlagen", titolo: "Präsens: ich gehe, du gehst — die regelmäßigen Formen" },
  { chiave: "sein-haben", cat: "grammatik", gruppo: "grundlagen", titolo: "sein, haben, werden: die ersten Sätze im Alltag" },
  { chiave: "negation", cat: "grammatik", gruppo: "grundlagen", titolo: "nicht oder kein? Nein sagen auf Deutsch" },
  /* ---- grammatik: Das Substantiv ---- */
  { chiave: "artikel", cat: "grammatik", gruppo: "nomen", titolo: "der, die, das: Artikel und Genus im Alltagswortschatz" },
  { chiave: "plural", cat: "grammatik", gruppo: "nomen", titolo: "Plural bilden: Kind–Kinder, Wort–Wörter, Haus–Häuser" },
  { chiave: "adjektivdekl", cat: "grammatik", gruppo: "nomen", titolo: "Adjektivendungen: der große Baum, ein großer Baum" },
  { chiave: "genitiv", cat: "grammatik", gruppo: "nomen", titolo: "Genitiv: wessen? — die Farbe des Hauses" },
  { chiave: "n-deklination", cat: "grammatik", gruppo: "nomen", titolo: "N-Deklination: den Studenten, dem Studenten" },
  /* ---- grammatik: Das Verb ---- */
  { chiave: "perfekt", cat: "grammatik", gruppo: "verben", titolo: "Perfekt oder Präteritum: ich habe gesagt, ich sagte — im Gespräch und im Bericht" },
  { chiave: "plusquamperfekt", cat: "grammatik", gruppo: "verben", titolo: "Plusquamperfekt: was vorher geschah — hatte gemacht, war gefahren" },
  { chiave: "trennbare", cat: "grammatik", gruppo: "verben", titolo: "Trennbare Verben: aufstehen, ankommen — und wo der zweite Teil landet" },
  { chiave: "reflexive", cat: "grammatik", gruppo: "verben", titolo: "Sich freuen, sich ärgern: reflexive Verben bei Gefühlen und Alltag" },
  { chiave: "imperativ", cat: "grammatik", gruppo: "verben", titolo: "Imperativ: Komm!, Kommen Sie!, Gehen wir! — bitten, fordern, raten" },
  /* ---- grammatik: Modus und Tempus ---- */
  { chiave: "modalverben", cat: "grammatik", gruppo: "modus", titolo: "Modalverben: können, müssen, dürfen, wollen, mögen im Satz" },
  { chiave: "konjunktiv2", cat: "grammatik", gruppo: "modus", titolo: "Konjunktiv II: Könnten Sie…? — Höflichkeit, Wünsche und Irreales" },
  { chiave: "irrealis", cat: "grammatik", gruppo: "modus", titolo: "Irrealis der Vergangenheit: Wenn ich das gewusst hätte…" },
  { chiave: "konjunktiv1", cat: "grammatik", gruppo: "modus", titolo: "Konjunktiv I: Nachrichten zitieren, ohne zu behaupten" },
  /* ---- grammatik: Der Satz ---- */
  { chiave: "verbstellung", cat: "grammatik", gruppo: "satz", titolo: "Verbstellung: Heute geht er…, weil er… geht, Kommst du?" },
  { chiave: "nebensaetze", cat: "grammatik", gruppo: "satz", titolo: "Nebensätze: dass, weil, obwohl, wenn — Sätze, die zusammengehören" },
  { chiave: "temporalnebensaetze", cat: "grammatik", gruppo: "satz", titolo: "Während, seitdem, sobald: zeitliche Nebensätze im Bericht" },
  { chiave: "konditional-konzessiv", cat: "grammatik", gruppo: "satz", titolo: "Falls, sofern, es sei denn: Bedingungen und Einräumungen" },
  { chiave: "infinitivsaetze", cat: "grammatik", gruppo: "satz", titolo: "Um zu, ohne zu, statt zu: Infinitivsätze mit Ziel" },
  { chiave: "konnektoren", cat: "grammatik", gruppo: "satz", titolo: "Jedoch, sodass, indem: Konnektoren verknüpfen Sätze logisch" },
  { chiave: "partikeln", cat: "grammatik", gruppo: "satz", titolo: "Modalpartikeln: halt, eben, doch, mal — so klingt Deutsch echt" },
  /* ---- grammatik: Artikel und Adjektiv ---- */
  { chiave: "praepositionen", cat: "grammatik", gruppo: "begleiter", titolo: "Präpositionen: aus, bei, mit, über, für — Dativ oder Akkusativ" },
  { chiave: "wechselpraep", cat: "grammatik", gruppo: "begleiter", titolo: "Wo oder wohin? Wechselpräpositionen an, in, auf, unter" },
  { chiave: "possessivartikel", cat: "grammatik", gruppo: "begleiter", titolo: "Mein, dein, sein: Possessivartikel im Gespräch" },
  { chiave: "demonstrativartikel", cat: "grammatik", gruppo: "begleiter", titolo: "Dieser, jener, derselbe: zeigen mit Demonstrativa" },
  { chiave: "komparativ", cat: "grammatik", gruppo: "begleiter", titolo: "Besser als, am besten: Komparativ und Superlativ" },
  /* ---- grammatik: Pronomen ---- */
  { chiave: "relativsaetze", cat: "grammatik", gruppo: "pronomen", titolo: "Relativsätze: die Stadt, in der…, der Mann, der…" },
  { chiave: "prap-komplett", cat: "grammatik", gruppo: "pronomen", titolo: "Darauf, woran, davon: auf Präpositionen antworten" },
  { chiave: "reflexivpronomen", cat: "grammatik", gruppo: "pronomen", titolo: "Mich, dich, sich, uns: Reflexiv- und Reziprokpronomen" },
  { chiave: "interrogativ", cat: "grammatik", gruppo: "pronomen", titolo: "Wer, was, welcher, wann: Fragen, die im Alltag stimmen" },
  /* ---- grammatik: Wortbildung und Text ---- */
  { chiave: "wortbildung", cat: "grammatik", gruppo: "wortbildung", titolo: "Wortbildung: aus machen wird Macher, Macherei, machbar" },
  { chiave: "nominalstil", cat: "grammatik", gruppo: "text", titolo: "Nominalstil im Amtstext: die Prüfung findet statt, statt man prüft" },
  { chiave: "passiv", cat: "grammatik", gruppo: "text", titolo: "Passiv: wird gemacht, ist gemacht — und sich lassen, sein zu" },
  { chiave: "partizipien", cat: "grammatik", gruppo: "text", titolo: "Partizipien als Adjektive: der gestern angekommene Zug" },
  { chiave: "textsorten", cat: "grammatik", gruppo: "text", titolo: "Bericht, Protokoll, Rezension: Texte mit Aufgabe und Form" },
  { chiave: "subjektive-modalitaet", cat: "grammatik", gruppo: "feinschliff", titolo: "Subjektive Modalität: müsste, dürfte, soll wohl — so klingt Unsicherheit" },
  /* ---- kultur: Geschichte ---- */
  { chiave: "romer-alemannen", cat: "kultur", gruppo: "geschichte", titolo: "Varusschlacht und Limes: Germanien zwischen Rom und den Germanen", fonti: "Deutsches Historisches Museum LeMO: Römerzeit und Germanen (dhm.de) | LWL-Römermuseum Haltern am See (lwl.org)" },
  { chiave: "mittelalter-hanse", cat: "kultur", gruppo: "geschichte", titolo: "Die Hanse: Kaufleute und Kontore an Nordsee und Ostsee (Europäisches Hansemuseum Lübeck)", fonti: "Europäisches Hansemuseum Lübeck (hansemuseum.eu) | DHM LeMO: Mittelalter (dhm.de)" },
  { chiave: "reformation", cat: "kultur", gruppo: "geschichte", titolo: "Luthers Bibelübersetzung: Wie aus dem Sendbrief vom Dolmetschen Deutsch wurde", fonti: "Lutherhaus Wittenberg (lutherhaus-wittenberg.de) | DWDS: Luther und die Bibelübersetzung (dwds.de)" },
  { chiave: "weimarer-republik", cat: "kultur", gruppo: "geschichte", titolo: "Berlin 1925: Kabarett, Kino und Inflation in der Weimarer Republik", fonti: "DHM LeMO: Weimarer Republik (dhm.de) | Deutsche Kinemathek (kinemathek.de)" },
  { chiave: "ddr-brd", cat: "kultur", gruppo: "geschichte", titolo: "Geteiltes Deutschland: Alltag in DDR und BRD", fonti: "DHM LeMO: Geteiltes Deutschland (dhm.de) | DDR Museum Berlin (ddr-museum.de)" },
  { chiave: "wende", cat: "kultur", gruppo: "geschichte", titolo: "Mauerfall am 9. November 1989: Die Nacht, die alles änderte", fonti: "Berlin.de: Mauerfall 1989 (berlin.de) | DHM LeMO: Deutsche Einheit (dhm.de)" },
  { chiave: "ns-zeit", cat: "kultur", gruppo: "geschichte", titolo: "Nationalsozialismus 1933–1945: Alltag, Verfolgung und Krieg", fonti: "DHM LeMO: Nationalsozialismus (dhm.de) | Bundeszentrale für politische Bildung (bpb.de)" },
  { chiave: "holocaust-erinnerung", cat: "kultur", gruppo: "geschichte", titolo: "Holocaust erinnern: Gedenkstätten und die Sprache des Gedenkens", fonti: "Jüdisches Museum Berlin (jmberlin.de) | Stiftung Topographie des Terrors (topographie.de)" },
  /* ---- kultur: Literatur ---- */
  { chiave: "goethezeit", cat: "kultur", gruppo: "literatur", titolo: "Faust in Weimar: Goethes Tragödie und der Weimarer Hof", fonti: "Klassik Stiftung Weimar: Goethe und Faust (klassik-stiftung.de) | Goethehaus Frankfurt (goethehaus-frankfurt.de)" },
  { chiave: "fontane-realismus", cat: "kultur", gruppo: "literatur", titolo: "Fontane: Effi Briest — eine Gesellschaft lesen", fonti: "Fontane-Archiv Potsdam (fontane-archiv.de) | Effi Briest (gutenberg.spiegel.de)" },
  { chiave: "sagen-mythen", cat: "kultur", gruppo: "literatur", titolo: "Das Nibelungenlied: Hagen, Kriemhild und der Untergang der Burgunden", fonti: "Badische Landesbibliothek: Nibelungenlied Handschrift C digital (blb-karlsruhe.de)" },
  { chiave: "auswanderung", cat: "kultur", gruppo: "literatur", titolo: "Deutsche in Texas: German-Texanisch bis heute", fonti: "Texas German Dialect Project, University of Texas at Austin (liberalarts.utexas.edu/germantexan)" },
  { chiave: "erfinder-denker", cat: "kultur", gruppo: "literatur", titolo: "Gutenberg: Die Druckpresse und das Buch für alle", fonti: "Gutenberg-Museum Mainz (gutenberg-museum.de)" },
  { chiave: "literatur-20jh", cat: "kultur", gruppo: "literatur", titolo: "Kafka: Der Process — Josef K. wird verhaftet", fonti: "Kafka: Der Process (deutschestextarchiv.de) | Deutsches Literaturarchiv Marbach (dla-marbach.de)" },
  { chiave: "literatur-gegenwart", cat: "kultur", gruppo: "literatur", titolo: "Herta Müller: Atemschaukel — Lager, Sprache, Hunger", fonti: "Herta Müller: Atemschaukel (hanser.de) | Deutsches Literaturarchiv Marbach (dla-marbach.de)" },
  /* ---- kultur: Philosophie (Werk + Frage) ---- */
  { chiave: "aufklaerung", cat: "kultur", gruppo: "denken", titolo: "Lessing und Humboldt: Bildung macht mündig", fonti: "Lessinghaus Wolfenbüttel (lessinghaus.de) | Humboldt-Universität Berlin (hu-berlin.de)" },
  { chiave: "kant", cat: "kultur", gruppo: "denken", titolo: "Kants kategorischer Imperativ: Darf man lügen, um zu helfen?", fonti: "Kant: Grundlegung zur Metaphysik der Sitten (deutschestextarchiv.de) | Kant-Archiv Bonn (kant.uni-bonn.de)" },
  { chiave: "leibniz", cat: "kultur", gruppo: "denken", titolo: "Leibniz: Die beste aller möglichen Welten — Theodizee", fonti: "Gottfried-Wilhelm-Leibniz-Bibliothek Hannover: Leibniz-Portal (gwlbb.de)" },
  { chiave: "hegel", cat: "kultur", gruppo: "denken", titolo: "Hegels Dialektik ohne Formel: Widerspruch, der weiterführt", fonti: "Hegel-Archiv der Ruhr-Universität Bochum (ruhr-uni-bochum.de)" },
  { chiave: "schopenhauer", cat: "kultur", gruppo: "denken", titolo: "Schopenhauer: Die Welt als Wille — und warum er trotzdem tröstet", fonti: "Schopenhauer-Gesellschaft (schopenhauer-gesellschaft.de) | Deutsches Textarchiv (deutschestextarchiv.de)" },
  { chiave: "marx", cat: "kultur", gruppo: "denken", titolo: "Marx: Was ist Arbeit wert? Eine Szene aus dem Kapital", fonti: "Marx-Engels-Gesamtausgabe, Berlin-Brandenburgische Akademie (bbaw.de)" },
  { chiave: "nietzsche", cat: "kultur", gruppo: "sprache-gesellschaft", titolo: "Nietzsche: „Gott ist tot“ — was der Satz 1882 wirklich meinte", fonti: "Nietzsche-Haus Sils Maria (nietzschehaus.ch) | Nietzsche-Studienzentrum Basel" },
  { chiave: "wittgenstein", cat: "kultur", gruppo: "sprache-gesellschaft", titolo: "Wittgenstein: Sprachspiele — Bedeutung als Gebrauch", fonti: "Wittgenstein Archives Cambridge (wittgensteinarchives.ac.uk) | Wittgenstein Initiative Wien" },
  { chiave: "heidegger", cat: "kultur", gruppo: "sprache-gesellschaft", titolo: "Heidegger: Das Man und die Angst im Alltag von Sein und Zeit", fonti: "Deutsches Literaturarchiv Marbach: Heidegger-Archiv (dla-marbach.de)" },
  { chiave: "frankfurter-schule", cat: "kultur", gruppo: "sprache-gesellschaft", titolo: "Adorno und Horkheimer: Dialektik der Aufklärung, heute gelesen", fonti: "Institut für Sozialforschung Frankfurt: Adorno-Archiv (ifs.uni-frankfurt.de)" },
  { chiave: "habermas", cat: "kultur", gruppo: "sprache-gesellschaft", titolo: "Habermas: Wie entsteht eine öffentliche Meinung?", fonti: "Habermas: Strukturwandel der Öffentlichkeit (suhrkamp.de)" },
  { chiave: "arendt", cat: "kultur", gruppo: "sprache-gesellschaft", titolo: "Arendt: Macht und Gewalt — was Handeln bedeutet", fonti: "Hannah-Arendt-Zentrum Oldenburg (uni-oldenburg.de/arendt) | Arendt: Vita activa (piper.de)" },
  /* ---- kultur: Kunst und Medien ---- */
  { chiave: "kunst-ikonographie", cat: "kultur", gruppo: "sehen", titolo: "Bilder lesen mit Panofsky: die Heilige Barbara und ihre Attribute", fonti: "Warburg Institute: Panofsky und Ikonologie (warburg.sas.ac.uk) | Kunsthistorisches Museum Wien (khm.at)" },
  { chiave: "musik-film", cat: "kultur", gruppo: "sehen", titolo: "Caligari 1920: Expressionistischer Film zwischen Kaiserreich und Republik", fonti: "Friedrich-Wilhelm-Murnau-Stiftung (murnau-stiftung.de) | filmportal.de: Das Cabinet des Dr. Caligari" },
  { chiave: "kunst-romanik-gotik", cat: "kultur", gruppo: "kunst", titolo: "Speyerer Dom: Romanik aus Stein", fonti: "UNESCO Welterbe Speyerer Dom (speyer.de)" },
  { chiave: "kunst-duerer", cat: "kultur", gruppo: "kunst", titolo: "Dürers Selbstbildnis im Pelzrock 1500", fonti: "Alte Pinakothek München: Dürer (pinakothek.de)" },
  { chiave: "kunst-romantik", cat: "kultur", gruppo: "kunst", titolo: "Friedrich: Der Wanderer über dem Nebelmeer", fonti: "Hamburger Kunsthalle: Caspar David Friedrich (hamburger-kunsthalle.de)" },
  { chiave: "kunst-expressionismus", cat: "kultur", gruppo: "kunst", titolo: "Kandinsky und der Blaue Reiter in München", fonti: "Lenbachhaus München: Der Blaue Reiter (lenbachhaus.de)" },
  { chiave: "kunst-bauhaus", cat: "kultur", gruppo: "kunst", titolo: "Bauhaus Dessau: Schule, Werkstatt, Form", fonti: "Bauhaus Dessau Foundation (bauhaus-dessau.de)" },
  { chiave: "kunst-ns", cat: "kultur", gruppo: "kunst", titolo: "Entartete Kunst 1937: Ausstellung, Beschlagnahme, Exil", fonti: "Haus der Kunst München: Entartete Kunst (hdk.de) | Neue Nationalgalerie Berlin (smb.museum)" },
  { chiave: "kunst-museen", cat: "kultur", gruppo: "kunst", titolo: "Museumsinsel Berlin: Fünf Häuser, eine Insel", fonti: "Staatliche Museen zu Berlin: Museumsinsel (smb.museum)" },
  { chiave: "kunst-nach1945", cat: "kultur", gruppo: "kunst", titolo: "documenta in Kassel: Kunst seit 1955", fonti: "documenta Kassel (documenta.de)" },
  /* ---- kultur: Musik ---- */
  { chiave: "musik-barock", cat: "kultur", gruppo: "musik", titolo: "Bach in Leipzig: Thomaskirche, Kantaten, Choräle", fonti: "Bach-Archiv Leipzig (bach-leipzig.de)" },
  { chiave: "musik-klassik", cat: "kultur", gruppo: "musik", titolo: "Beethovens Fünfte: Das Klopfmotiv und das Schicksal", fonti: "Beethoven-Haus Bonn (beethoven.de)" },
  { chiave: "musik-romantik", cat: "kultur", gruppo: "romantik-heute", titolo: "Schuberts Die schöne Müllerin: Ein Liedzyklus", fonti: "Wiener Stadt- und Landesbibliothek: Schubert (steinergasse.at) | Schubert-Institut" },
  { chiave: "musik-moderne", cat: "kultur", gruppo: "romantik-heute", titolo: "Schönberg: Zwölftontechnik an einem Beispiel", fonti: "Arnold Schönberg Center Wien (schoenberg.at)" },
  { chiave: "musik-oper", cat: "kultur", gruppo: "romantik-heute", titolo: "Die Zauberflöte: Mozarts Oper und ihre Deutungen", fonti: "Staatsoper Berlin (staatsoper-berlin.de) | Mozarthaus Vienna (mozarthausvienna.at)" },
  { chiave: "musik-weill", cat: "kultur", gruppo: "romantik-heute", titolo: "Brecht und Weill: Die Dreigroschenoper 1928", fonti: "Kurt Weill Foundation (kwf.org) | Deutsches Literaturarchiv Marbach (dla-marbach.de)" },
  /* ---- kultur: Staat und Gesellschaft ---- */
  { chiave: "politik-system", cat: "kultur", gruppo: "gesellschaft", titolo: "Bundestag, Bundesrat, Föderalismus: Wie Gesetze entstehen", fonti: "Bundestag.de: Wie Gesetze entstehen | Bundeszentrale für politische Bildung: Föderalismus (bpb.de)" },
  { chiave: "oesterreich-staat", cat: "kultur", gruppo: "gesellschaft", titolo: "Österreich: Bundesländer, Nationalrat und Wien", fonti: "Oesterreich.gv.at: Bundesländer und Nationalrat" },
  { chiave: "bildung", cat: "kultur", gruppo: "gesellschaft", titolo: "Duale Ausbildung und Universität: Lernen und Arbeiten in Deutschland", fonti: "Bundesministerium für Bildung und Forschung: Duale Ausbildung (bmbf.de)" },
  { chiave: "sport", cat: "kultur", gruppo: "gesellschaft", titolo: "Fußball in Deutschland: Vereine, Fans und die Bundesliga", fonti: "Deutscher Fußball-Bund (dfb.de) | Bundesliga.de" },
  /* ---- wissenschaft: Erde und Wasser ---- */
  { chiave: "klima", cat: "wissenschaft", gruppo: "erde", titolo: "Stadtklima: Hitzeinseln und wie Städte kühler werden", fonti: "Umweltbundesamt: Stadtklima (umweltbundesamt.de)" },
  { chiave: "wetter", cat: "wissenschaft", gruppo: "erde", titolo: "Wettervorhersage: Wie der DWD aus Messungen Prognosen macht", fonti: "Deutscher Wetterdienst (dwd.de) | Wetterdienst.de" },
  { chiave: "gebirge", cat: "wissenschaft", gruppo: "erde", titolo: "Schwarzwald: Feldberg, Tannen und Nationalpark", fonti: "Nationalpark Schwarzwald (nationalpark-schwarzwald.de)" },
  { chiave: "gletscher", cat: "wissenschaft", gruppo: "erde", titolo: "Gletscher schmelzen: Messungen in den Alpen", fonti: "Deutscher Alpenverein: Gletscher (alpenverein.de)" },
  { chiave: "vulkanismus", cat: "wissenschaft", gruppo: "erde", titolo: "Eifelmaare: Vulkanseen und Erdgeschichte", fonti: "UNESCO Geopark Vulkaneifel (vulkaneifel.de)" },
  { chiave: "landwirtschaft", cat: "wissenschaft", gruppo: "erde", titolo: "Wein an Mosel und Rhein: Reben, Lagen, Ernte", fonti: "Deutsches Weininstitut (deutscheweine.de)" },
  { chiave: "meere", cat: "wissenschaft", gruppo: "gewaesser", titolo: "Wattenmeer: Ebbe, Flut und Wattwanderung", fonti: "Nationalpark Wattenmeer (nationalpark-wattenmeer.de) | Planet Wissen: Nordsee (wdr.de/wissen)" },
  { chiave: "fluesse", cat: "wissenschaft", gruppo: "gewaesser", titolo: "Der Rhein: vom Binger Loch zur Loreley", fonti: "Bundesanstalt für Gewässerkunde: Der Rhein (bafg.de)" },
  { chiave: "inseln", cat: "wissenschaft", gruppo: "gewaesser", titolo: "Sylt: Dünen, Watt und Gezeiten", fonti: "Nationalpark Schleswig-Holsteinisches Wattenmeer (nationalpark-wattenmeer.de)" },
  { chiave: "halligen", cat: "wissenschaft", gruppo: "gewaesser", titolo: "Halligen: Landunter, Warften und Leben ohne Deiche", fonti: "Planet Wissen: Nordsee – Halligen (wdr.de/wissen)" },
  { chiave: "helgoland", cat: "wissenschaft", gruppo: "gewaesser", titolo: "Helgoland: Buntsandstein, Lummenfelsen und Hochseeinsel", fonti: "Bundesamt für Seeschifffahrt und Hydrographie: Helgoland (bsh.de)" },
  { chiave: "ruegen", cat: "wissenschaft", gruppo: "gewaesser", titolo: "Rügen und die Kreideküste: Stubbenkammer und Königsstuhl", fonti: "Nationalpark Vorpommersche Boddenlandschaft (nationalpark-vorpommersche-boddenlandschaft.de)" },
  { chiave: "grundwasser", cat: "wissenschaft", gruppo: "gewaesser", titolo: "Grundwasser: Brunnen, Quellen und unser Trinkwasser", fonti: "Umweltbundesamt: Grundwasser (umweltbundesamt.de)" },
  { chiave: "moore", cat: "wissenschaft", gruppo: "gewaesser", titolo: "Moore: nasse Archive und Renaturierung", fonti: "Bundesamt für Naturschutz: Moore (bfn.de)" },
  /* ---- wissenschaft: Natur und Mensch ---- */
  { chiave: "tiere", cat: "wissenschaft", gruppo: "natur", titolo: "Der Wolf kehrt zurück: Rudel, Schutz und Konflikte", fonti: "NABU: Wolf (nabu.de) | Bundesamt für Naturschutz (bfn.de)" },
  { chiave: "voegel", cat: "wissenschaft", gruppo: "natur", titolo: "Weißstorch und Kranich: Zugvögel über Deutschland", fonti: "NABU: Weißstorch und Kranich (nabu.de)" },
  { chiave: "waelder", cat: "wissenschaft", gruppo: "natur", titolo: "Buchenwälder: Natur, sich selbst überlassen", fonti: "Nationalpark Hainich (nationalpark-hainich.de) | UNESCO Buchenwälder (unesco.de)" },
  { chiave: "nationalparks", cat: "wissenschaft", gruppo: "natur", titolo: "Nationalparks: Prozessschutz in sechzehn Parks", fonti: "Bundesumweltministerium: Nationalparke (bundesumweltministerium.de)" },
  { chiave: "astro", cat: "wissenschaft", gruppo: "mensch", titolo: "Sternbilder benennen: Bayer-Buchstaben, Eigennamen und der Mond", fonti: "Planet Wissen: Sternbilder im Überblick (wdr.de/wissen)" },
  { chiave: "koerper-gesundheit", cat: "wissenschaft", gruppo: "mensch", titolo: "Beim Arzt: Körper, Schmerz und Befund verstehen", fonti: "IQWiG Patienteninformation (gesundheitsinformation.de)" },
  { chiave: "gesundheitssystem", cat: "wissenschaft", gruppo: "mensch", titolo: "Krankenkasse, Hausarzt, Klinik: Behandlung in Deutschland", fonti: "Bundesministerium für Gesundheit (bundesgesundheitsministerium.de)" },
  { chiave: "energie", cat: "wissenschaft", gruppo: "mensch", titolo: "Energiewende in der Lausitz: vom Braunkohleabbau zu Wind und Wasserstoff", fonti: "Bundesministerium für Wirtschaft und Klimaschutz: Lausitz (bmwk.de)" },
  /* ---- lebendig ---- */
  { chiave: "anrede", cat: "lebendig", gruppo: "alltag", titolo: "Du oder Sie: Anrede in Büro, Geschäft und Familie", fonti: "Duden Sprachwissen: Anrede (duden.de)" },
  { chiave: "buerokratie", cat: "lebendig", gruppo: "alltag", titolo: "Bürgeramt: Anmeldung, Ausweis und Bescheinigung", fonti: "service.bund.de: Bürgeramt | Berlin.de: Bürgeramt" },
  { chiave: "arbeit", cat: "lebendig", gruppo: "alltag", titolo: "E-Mail im Job: höflich, kurz und klar", fonti: "IHK: E-Mail im Beruf (ihk.de) | Duden: E-Mails schreiben (duden.de)" },
  { chiave: "mietvertrag", cat: "lebendig", gruppo: "alltag", titolo: "Wohnung suchen und einziehen: Mietvertrag, Kaution, Anmeldung", fonti: "Verbraucherzentrale: Mietvertrag und Kaution (verbraucherzentrale.de)" },
  { chiave: "geld", cat: "lebendig", gruppo: "alltag", titolo: "Konto, Rechnung, Mahnung: Geld im Alltag", fonti: "Verbraucherzentrale: Konto und Rechnung (verbraucherzentrale.de)" },
  { chiave: "interjektionen", cat: "lebendig", gruppo: "reden", titolo: "Na, tja, ach: Füllwörter und ihre Töne", fonti: "Duden Sprachwissen: Partikeln und Interjektionen (duden.de)" },
  { chiave: "redewendungen", cat: "lebendig", gruppo: "reden", titolo: "Redewendungen: Bilder, die man nicht wörtlich nimmt", fonti: "Duden Redewendungen (duden.de)" },
  { chiave: "kollokationen", cat: "lebendig", gruppo: "reden", titolo: "Feste Wortpaare: Entscheidungen treffen, Kritik üben", fonti: "DWDS: Kollokationen (dwds.de) | Duden Sprachwissen (duden.de)" },
  { chiave: "jugendsprache", cat: "lebendig", gruppo: "reden", titolo: "Jugendsprache: cool, cringe und was bleibt", fonti: "PONS: Jugendwort des Jahres (pons.de) | DWDS Jugendsprache (dwds.de)" },
  { chiave: "medien", cat: "lebendig", gruppo: "medien", titolo: "Tagesschau: Nachrichtenformeln verstehen", fonti: "tagesschau.de: Nachrichten des Tages" },
  { chiave: "lieder", cat: "lebendig", gruppo: "medien", titolo: "Volkslied heute: Wo es noch gesungen wird", fonti: "Deutsches Volksliedarchiv Freiburg (volksliedarchiv.de)" },
  { chiave: "gendern", cat: "lebendig", gruppo: "medien", titolo: "Gendern: Sternchen, Doppelpunkt und die öffentliche Debatte", fonti: "DWDS Wortverlauf: Gendern (dwds.de) | Rat für deutsche Rechtschreibung (rechtschreibrat.de)" },
  { chiave: "anglizismen", cat: "lebendig", gruppo: "medien", titolo: "Anglizismen: downloaden, liken, Meeting — und deutsche Alternativen", fonti: "DWDS Wortverlauf: Anglizismen (dwds.de) | Duden (duden.de)" },
  { chiave: "bairisch", cat: "lebendig", gruppo: "mundart", titolo: "Bairisch und Schwäbisch: Deutsch im Süden", fonti: "DWDS Variantenwörterbuch (dwds.de)" },
  { chiave: "koelsch", cat: "lebendig", gruppo: "mundart", titolo: "Kölsch und Plattdeutsch: Deutsch an Rhein und Küste", fonti: "DWDS Variantenwörterbuch (dwds.de)" },
  { chiave: "saechsisch", cat: "lebendig", gruppo: "mundart", titolo: "Sächsisch und Thüringisch: Deutsch im Osten", fonti: "DWDS Variantenwörterbuch (dwds.de)" },
  { chiave: "oesterreichisch", cat: "lebendig", gruppo: "mundart", titolo: "Österreichisches Deutsch: Jänner, Sackerl, Paradeiser", fonti: "DWDS Variantenwörterbuch: Österreichisches Deutsch (dwds.de)" }
];

/* Die Gruppen, die die Kategorien unterteilen. Jedes Thema
   trägt sein "gruppo"; die anderen bleiben ganz. */
Q.GRUPPI = {
  grammatik: [
    { id: "grundlagen", titolo: "Grundlagen", fonti: "Duden Sprachwissen: Grammatik (duden.de) | DWDS Grammatik (dwds.de)" },
    { id: "verben",   titolo: "Das Verb", fonti: "Duden Sprachwissen: Das Verb (duden.de) | DWDS Wortformen (dwds.de)" },
    { id: "modus", titolo: "Modus und Tempus", fonti: "Duden Sprachwissen: Konjunktiv (duden.de)" },
    { id: "nomen",    titolo: "Das Substantiv", fonti: "Duden Sprachwissen: Substantiv (duden.de)" },
    { id: "begleiter", titolo: "Artikel und Adjektiv", fonti: "Duden Sprachwissen: Artikel, Adjektiv, Präposition (duden.de)" },
    { id: "pronomen", titolo: "Die Pronomen", fonti: "Duden Sprachwissen: Pronomen (duden.de) | DWDS Grammatik (dwds.de)" },
    { id: "satz",     titolo: "Der Satz", fonti: "Duden Sprachwissen: Der Satz (duden.de)" },
    { id: "text", titolo: "Der Text", fonti: "Duden Sprachwissen: Textsorten (duden.de)" },
    { id: "wortbildung", titolo: "Die Wortbildung", fonti: "DWDS Wortbildung und Wortverlauf (dwds.de)" },
    { id: "feinschliff", titolo: "Feinschliff und C2", fonti: "Duden Sprachwissen: Orthografie und Interpunktion (duden.de)" }
  ],
  kultur: [
    { id: "geschichte", titolo: "Geschichte" },
    { id: "literatur", titolo: "Literatur" },
    { id: "kunst",      titolo: "Kunstgeschichte" },
    { id: "sehen", titolo: "Kunst und Medien" },
    { id: "musik",      titolo: "Musiktheorie" },
    { id: "romantik-heute", titolo: "Musikgeschichte" },
    { id: "denken",     titolo: "Philosophie" },
    { id: "sprache-gesellschaft", titolo: "Neuere Philosophie" },
    { id: "gesellschaft", titolo: "Staat und Gesellschaft" }
  ],
  wissenschaft: [
    { id: "erde",      titolo: "Gebirge und Erde" },
    { id: "gewaesser", titolo: "Meere und Flüsse" },
    { id: "natur",     titolo: "Wald und Tiere" },
    { id: "mensch",    titolo: "Körper und Sterne" }
  ],
  lebendig: [
    { id: "alltag",  titolo: "Alltag und Amt" },
    { id: "reden",   titolo: "Redensarten" },
    { id: "medien",  titolo: "Medien" },
    { id: "mundart", titolo: "Dialekte" }
  ]
};

/* Der Vertrag des Lektionsblocks zwischen Tutor und Notizbuch.
   Der Tutor schreibt ihn nur am ENDE der Lektion. */
Q.FORMATO = [
  "[LESSON]",
  "title: <lesson title, in the block language set above>",
  "topic: <exact key from the learning path, such as konjunktiv2>",
  "[/LESSON]",
  "[VOCAB]",
  "<word in German> | <definition in the block language set above> | <note, optional>",
  "[/VOCAB]",
  "[GRAMMAR]",
  "title: <name of the point, in the block language set above>",
  "rule: <one clear rule, in the block language set above>",
  "example: <one sentence in German>",
  "[/GRAMMAR]",
  "[EXERCISE]",
  "type: choice | fill-blank",
  "q: <one sentence in German with exactly one gap written ___>",
  "a: <the form that fills the gap, in German>",
  "pool: wrong1;;wrong2;;…  (choice only: at least 8 wrong answers, same family, never the answer; no options line)",
  "fill-blank: q keeps the sentence with one gap (___); no pool, no options",
  "[/EXERCISE]",
  "",
  "Parenthetical notes are instructions, not lesson content. Never copy them into the block."
].join("\n");

/* Formbeispiele für den Block: Immersion (B2-C2) und Stütze (A1-B1).
   Der Tutor fügt nur eines ein, je nach Niveau. */
Q.ESEMPIO = {
  immersion: [
    "[LESSON]",
    "title: Das Perfekt mit sein",
    "topic: perfekt",
    "[/LESSON]",
    "[VOCAB]",
    "der Markt | ein Platz im Freien oder in einer Halle, wo man Obst, Gemüse und andere Waren kaufen kann | am Samstag ist der Markt voll",
    "allein | ohne Begleitung, mit niemandem sonst zusammen | sie geht allein zum Markt",
    "[/VOCAB]",
    "[GRAMMAR]",
    "title: Das Perfekt mit sein",
    "rule: Verben der Bewegung und des Zustandswechsels bilden das Perfekt mit sein: wir sind gefahren, sie ist gekommen. Das Partizip II steht am Ende des Satzes.",
    "example: Wir sind gestern mit dem Zug nach Berlin gefahren.",
    "[/GRAMMAR]",
    "[EXERCISE]",
    "type: choice",
    "q: Wir ___ gestern mit dem Zug nach Berlin gefahren.",
    "a: sind",
    "pool: haben;;hast;;hat;;ist;;seid;;war;;waren;;wird",
    "[/EXERCISE]",
    "[EXERCISE]",
    "type: fill-blank",
    "q: Wenn ich mehr Zeit ___, würde ich mehr lesen.",
    "a: hätte",
    "[/EXERCISE]"
  ].join("\n"),
  support: [
    "[LESSON]",
    "title: sein in the present",
    "topic: sein-haben",
    "[/LESSON]",
    "[VOCAB]",
    "der Markt | the place where people buy fruit, vegetables and other things | full on Saturday",
    "sein | to be | ich bin, du bist, er ist",
    "[/VOCAB]",
    "[GRAMMAR]",
    "title: sein in the present",
    "rule: sein changes with the person: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie sind.",
    "example: Maria ist auf dem Markt.",
    "[/GRAMMAR]",
    "[EXERCISE]",
    "type: choice",
    "q: Maria ___ auf dem Markt.",
    "a: ist",
    "pool: bin;;bist;;sind;;seid;;war;;waren;;wird;;hat",
    "[/EXERCISE]",
    "[EXERCISE]",
    "type: fill-blank",
    "q: Ich ___ in Berlin.",
    "a: bin",
    "[/EXERCISE]"
  ].join("\n")
};
