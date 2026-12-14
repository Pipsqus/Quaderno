/* ============================================================
   Notizbuch — Lernpfad (Roadmap) + Format des Tutors
   Diese Datei ist von Hand pflegbare Daten. Ordne, benenne oder
   ergänze Themen frei um. Lektionen hängen über ihr Feld
   "argomento" an einem Thema, das einer "chiave" hier unten
   entsprechen muss.
   ============================================================ */
window.Q = window.Q || {};

/* Vier Kategorien, je ein roter Faden:
   - grammatik: vom Satz zum zusammenhängenden Text, jedes Thema baut auf dem vorigen auf;
   - kultur: von den Römern bis heute, Geschichte, Literatur, Kunst, Musik;
   - wissenschaft: der deutschsprachige Raum, vom Gipfel bis zur Höhle, vom Wolf bis zur Buche;
   - lebendig: die Sprache, wie sie wirklich gesprochen wird. */
Q.CATEGORIE = [
  { id: "grammatik",   titolo: "Grammatik",
    sotto: "Vom Satz zum Text: Konjunktive, Zeitformen, Pronomen und der komplexe Satz.",
    literatur: "Duden: Die Grammatik | Eisenberg: Grundriss der deutschen Grammatik",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-2-1.5-5-2-8-2v15c3 0 6 .5 8 2 2-1.5 5-2 8-2V3c-3 0-6 .5-8 2z"/><path d="M12 5v15"/></svg>' },
  { id: "kultur",      titolo: "Kultur",
    sotto: "Von den Römern bis heute: Geschichte, Literatur, Kunst und Musik des deutschsprachigen Raums.",
    literatur: "Wehler: Deutsche Gesellschaftsgeschichte | Kindlers Literatur Lexikon",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9M9.5 21V9M14.5 21V9M19 21V9"/><path d="M3 9l9-5 9 5"/><path d="M4.5 9h15"/></svg>' },
  { id: "wissenschaft", titolo: "Wissenschaft",
    sotto: "Der deutschsprachige Raum: Alpen, Meere, Wälder, Flüsse, Klima und Tiere.",
    literatur: "Lexikon der Geowissenschaften (Spektrum) | Rothmaler: Exkursionsflora von Deutschland",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20L10 7l4 7 2-3.5L21 20z"/><path d="M10 20a2 2 0 0 1 4 0"/></svg>' },
  { id: "lebendig",    titolo: "Lebendiges Deutsch",
    sotto: "Die Sprache, wie sie gesprochen wird: Redewendungen, Dialekte, Alltag.",
    literatur: "Ammon u. a.: Variantenwörterbuch des Deutschen | Atlas zur deutschen Alltagssprache (AdA)",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>' }
];

Q.PERCORSO = [
  /* ---- grammatik ---- */
  { chiave: "perfekt",      cat: "grammatik", gruppo: "verben",   titolo: "Perfekt oder Präteritum: gesprochenes und geschriebenes Deutsch" },
  { chiave: "konjunktiv2",  cat: "grammatik", gruppo: "verben",   titolo: "Konjunktiv II: Höflichkeit, Wünsche und Irrealität" },
  { chiave: "modalverben",  cat: "grammatik", gruppo: "verben",   titolo: "Modalverben: können, müssen, dürfen, wollen, mögen" },
  { chiave: "artikel",      cat: "grammatik", gruppo: "nomen",    titolo: "Artikel und Genus: der, die, das — und ein, eine" },
  { chiave: "praepositionen", cat: "grammatik", gruppo: "nomen",  titolo: "Präpositionen mit Dativ oder Akkusativ: aus, bei, mit, über, unter" },
  { chiave: "komparativ",   cat: "grammatik", gruppo: "nomen",    titolo: "Komparativ und Superlativ: besser als, am besten, -er und -ste" },
  { chiave: "adjektivdekl", cat: "grammatik", gruppo: "nomen",    titolo: "Adjektivdeklination: starke, schwache und gemischte Endungen" },
  { chiave: "plural",       cat: "grammatik", gruppo: "nomen",    titolo: "Pluralbildung: -e, -en, -er, -s und die Umlaute" },
  { chiave: "verbstellung", cat: "grammatik", gruppo: "satz",     titolo: "Satzklammer und Verbklammer: wo das Verb hingehört" },
  { chiave: "nebensaetze",  cat: "grammatik", gruppo: "satz",     titolo: "Nebensätze mit dass, weil, obwohl und wenn" },
  { chiave: "konjunktiv1",  cat: "grammatik", gruppo: "verben",   titolo: "Konjunktiv I und indirekte Rede" },
  { chiave: "passiv",       cat: "grammatik", gruppo: "satz",     titolo: "Passiv und Zustandspassiv: wird gemacht, ist gemacht" },
  { chiave: "relativsaetze", cat: "grammatik", gruppo: "pronomen", titolo: "Relativsätze: der, die, das, welcher und wo" },
  { chiave: "prap-komplett", cat: "grammatik", gruppo: "pronomen", titolo: "Präpositionalobjekte: darauf, worauf, daran, woran" },
  { chiave: "pronominaladv", cat: "grammatik", gruppo: "pronomen", titolo: "Pronomen im Satzbau: es, man, dies und das Verweisen" },
  { chiave: "plusquamperfekt", cat: "grammatik", gruppo: "verben", titolo: "Plusquamperfekt und Vorzeitigkeit: hatte gemacht, war gefahren" },
  { chiave: "futur",        cat: "grammatik", gruppo: "verben",   titolo: "Futur I und Futur II: Vorhersagen und Vermutungen" },
  { chiave: "partizipien",  cat: "grammatik", gruppo: "satz",     titolo: "Partizipien: erweiterte Attribute und er – sie war beeindruckt" },
  { chiave: "trennbare",    cat: "grammatik", gruppo: "verben",   titolo: "Trennbare und untrennbare Verben: anfangen, verstehen, beziehen" },
  { chiave: "reflexive",    cat: "grammatik", gruppo: "verben",   titolo: "Reflexive Verben: sich freuen, sich interessieren, sich einbilden" },
  { chiave: "nominalstil",  cat: "grammatik", gruppo: "wortbildung",     titolo: "Nominalstil und Verbalstil: die Prüfung oder geprüft werden" },
  { chiave: "genitiv",      cat: "grammatik", gruppo: "nomen",    titolo: "Genitiv: dessen, deren, des Menschen liebstes Kind" },
  { chiave: "partikeln",    cat: "grammatik", gruppo: "pronomen", titolo: "Modalpartikeln: halt, eben, doch, mal, denn" },
  { chiave: "konnektoren",  cat: "grammatik", gruppo: "satz",     titolo: "Konnektoren: jedoch, sodass, indem, einerseits … andererseits" },
  { chiave: "wechselpraep", cat: "grammatik", gruppo: "nomen", titolo: "Wechselpräpositionen: in, an, auf — Dativ oder Akkusativ?" },
  { chiave: "infinitivsaetze", cat: "grammatik", gruppo: "satz", titolo: "Infinitivsätze mit zu und um … zu" },
  /* ---- kultur ---- */
  { chiave: "romer-alemannen", cat: "kultur", gruppo: "geschichte", titolo: "Römer und Germanen: Limes, Varusschlacht und die Wörter, die blieben" },
  { chiave: "mittelalter-hanse", cat: "kultur", gruppo: "geschichte", titolo: "Mittelalter und Hanse: Klöster, Städtebünde, Landstriche im Aufbruch" },
  { chiave: "reformation",    cat: "kultur", gruppo: "geschichte", titolo: "Reformation: Luther, die Bibelübersetzung und die eine deutsche Sprache" },
  { chiave: "goethezeit",     cat: "kultur", gruppo: "geschichte", titolo: "Goethezeit und Romantik: Weimar, Faust, die Brüder Grimm" },
  { chiave: "kaiserreich",    cat: "kultur", gruppo: "geschichte", titolo: "1871–1918: Kaiserreich, Industrie und die Sprache der Maschinen" },
  { chiave: "weimarer-republik", cat: "kultur", gruppo: "geschichte", titolo: "Weimarer Republik: Goldene Zwanziger, Aufbruch und Krise" },
  { chiave: "ddr-brd",        cat: "kultur", gruppo: "geschichte", titolo: "DDR und BRD: zwei Staaten, zwei Wörterbücher" },
  { chiave: "wende",          cat: "kultur", gruppo: "geschichte", titolo: "Die Wende: 1989, Mauerfall und das vereinte Land" },
  { chiave: "musik-film",     cat: "kultur", gruppo: "kunst", titolo: "Film: vom expressionistischen Kino bis zur Gegenwart" },
  { chiave: "auswanderung",   cat: "kultur", gruppo: "geschichte", titolo: "Auswanderung: Auswandererbräuche, Texasdeutsch und Rückkehr" },
  { chiave: "erfinder-denker", cat: "kultur", gruppo: "geschichte", titolo: "Erfinder und Denker: Gutenberg, Humboldt, Einstein" },
  { chiave: "literatur-20jh", cat: "kultur", gruppo: "geschichte", titolo: "Literatur des 20. Jahrhunderts: Thomas Mann, Kafka, Brecht, Celan" },
  { chiave: "literatur-gegenwart", cat: "kultur", gruppo: "geschichte", titolo: "Gegenwartsliteratur: Grass, Böll, Herta Müller, Erinnerungskultur" },
  { chiave: "sagen-mythen", cat: "kultur", gruppo: "geschichte", titolo: "Sagen und Mythen: Nibelungen, Loreley, Faust" },
  { chiave: "aufklaerung", cat: "kultur", gruppo: "denken", titolo: "Die Aufklärung in Deutschland: Lessing, Herder, Humboldt" },
  { chiave: "kant",        cat: "kultur", gruppo: "denken", titolo: "Kant: Pflicht, Vernunft und der kategorische Imperativ" },
  { chiave: "leibniz",     cat: "kultur", gruppo: "denken", titolo: "Leibniz: die besten aller möglichen Welten" },
  { chiave: "hegel",       cat: "kultur", gruppo: "denken", titolo: "Hegel: die Dialektik — These, Antithese, Synthese" },
  { chiave: "schopenhauer", cat: "kultur", gruppo: "denken", titolo: "Schopenhauer: der Wille und das Leid der Welt" },
  { chiave: "marx",        cat: "kultur", gruppo: "denken", titolo: "Marx: Arbeit, Kapital und Klassenkampf" },
  { chiave: "nietzsche",   cat: "kultur", gruppo: "denken", titolo: "Nietzsche: Übermensch, Wille zur Macht, Gott ist tot" },
  { chiave: "wittgenstein", cat: "kultur", gruppo: "denken", titolo: "Wittgenstein: die Grenzen meiner Sprache" },
  { chiave: "heidegger",   cat: "kultur", gruppo: "denken", titolo: "Heidegger: Sein und Zeit, das Man und die Angst" },
  { chiave: "frankfurter-schule", cat: "kultur", gruppo: "denken", titolo: "Die Frankfurter Schule: Adorno, Horkheimer, Kritische Theorie" },
  { chiave: "habermas",    cat: "kultur", gruppo: "denken", titolo: "Habermas: Verständigung, Diskurs und die Öffentlichkeit" },
  { chiave: "arendt",      cat: "kultur", gruppo: "denken", titolo: "Arendt: das Böse, die Macht und das Handeln" },
  { chiave: "praesens-praeteritum", cat: "grammatik", gruppo: "verben", titolo: "Präsens und Präteritum: die beiden Arbeitspferde der Zeiten" },
  { chiave: "imperativ", cat: "grammatik", gruppo: "verben", titolo: "Imperativ: du, ihr, Sie — bitten, fordern, raten" },
  { chiave: "dativverben", cat: "grammatik", gruppo: "verben", titolo: "Verben mit Dativ: helfen, danken, gefallen, gehören" },
  { chiave: "ersatzinfinitiv", cat: "grammatik", gruppo: "verben", titolo: "Doppelte Infinitive: hat machen müssen statt gemacht zu haben" },
  { chiave: "n-deklination", cat: "grammatik", gruppo: "nomen", titolo: "N-Deklination: der Junge, des Jungen, den Herzen" },
  { chiave: "substantivierung", cat: "grammatik", gruppo: "nomen", titolo: "Substantivierung: das Reisen, das Gute, die Reisenden" },
  { chiave: "als-wie", cat: "grammatik", gruppo: "nomen", titolo: "als und wie: Vergleiche, Gleichheit und Ungleichheit" },
  { chiave: "pronomen-alle", cat: "grammatik", gruppo: "pronomen", titolo: "Personal-, Possessiv- und Demonstrativpronomen im Überblick" },
  { chiave: "temporalnebensaetze", cat: "grammatik", gruppo: "satz", titolo: "Temporale Nebensätze: während, seitdem, sobald, bis, bevor" },
  { chiave: "konditional-konzessiv", cat: "grammatik", gruppo: "satz", titolo: "Falls, sofern, es sei denn, je … desto: Bedingung und Einräumung" },
  { chiave: "negation", cat: "grammatik", gruppo: "satz", titolo: "Negation: nicht, kein, nie und ihre Nuancen" },
  { chiave: "passiversatz", cat: "grammatik", gruppo: "satz", titolo: "Passiversatz: sich lassen, sein … zu, -bar und -lich" },
  { chiave: "textkohaerenz", cat: "grammatik", gruppo: "satz", titolo: "Textkohärenz: Anaphern, Verweise, der rote Faden" },
  { chiave: "wortbildung", cat: "grammatik", gruppo: "wortbildung", titolo: "Wortbildung: Präfixe, Suffixe, Ableitungen" },
  { chiave: "komposita", cat: "grammatik", gruppo: "wortbildung", titolo: "Komposita: Donaudampfschifffahrt und wie man sie liest" },
  { chiave: "funktionsverbgefuege", cat: "grammatik", gruppo: "wortbildung", titolo: "Funktionsverbgefüge: in Frage stellen, zur Verfügung stehen" },
  /* ---- kultur: Kunst ---- */
  { chiave: "kunst-epochen",        cat: "kultur", gruppo: "kunst", titolo: "Was ist Kunstgeschichte: Epochen, Stile und Begriffe" },
  { chiave: "kunst-techniken",      cat: "kultur", gruppo: "kunst", titolo: "Technik und Material: Fresko, Ölfarbe, Holzschnitt, Radierung" },
  { chiave: "kunst-ikonographie",   cat: "kultur", gruppo: "kunst", titolo: "Ikonographie: Bilder lesen nach Panofsky — Symbole, Attribute, Sinn" },
  { chiave: "kunst-romanik-gotik",  cat: "kultur", gruppo: "kunst", titolo: "Romanik und Gotik: die Dome von Speyer, Bamberg und Köln" },
  { chiave: "kunst-duerer",         cat: "kultur", gruppo: "kunst", titolo: "Renaissance nördlich der Alpen: Dürer, Cranach, Holbein" },
  { chiave: "kunst-barock",         cat: "kultur", gruppo: "kunst", titolo: "Barock und Rokoko: Wies, Zwiefalten, Balthasar Neumann" },
  { chiave: "kunst-romantik",       cat: "kultur", gruppo: "kunst", titolo: "Caspar David Friedrich und die deutsche Romantik: Landschaft als Seelenzustand" },
  { chiave: "kunst-expressionismus", cat: "kultur", gruppo: "kunst", titolo: "Jugendstil und Expressionismus: Die Brücke, der Blaue Reiter, Kandinsky" },
  { chiave: "kunst-bauhaus",        cat: "kultur", gruppo: "kunst", titolo: "Bauhaus und Neues Bauen: Gropius, Klee, Moholy-Nagy" },
  { chiave: "kunst-nach1945",       cat: "kultur", gruppo: "kunst", titolo: "Entartete Kunst und Wiederaufbau: Beuys, Baselitz, documenta" },
  { chiave: "kunst-museen",         cat: "kultur", gruppo: "kunst", titolo: "Museumsinsel, Pinakotheken, Kunsthaus: das deutsche Ausstellungswesen" },
  /* ---- kultur: Musik ---- */
  { chiave: "musik-notation",       cat: "kultur", gruppo: "musik", titolo: "Notation und Metrum: Noten, Takte, Rhythmen lesen" },
  { chiave: "musik-harmonielehre",  cat: "kultur", gruppo: "musik", titolo: "Harmonielehre: Intervalle, Dreiklänge, Kadenzen" },
  { chiave: "musik-formenlehre",    cat: "kultur", gruppo: "musik", titolo: "Formenlehre: Liedform, Rondo und der Sonatenhauptsatz" },
  { chiave: "musik-mittelalter",    cat: "kultur", gruppo: "musik", titolo: "Gregorianik, Minnesang und Vokalpolyphonie: Musik bis 1600" },
  { chiave: "musik-barock",         cat: "kultur", gruppo: "musik", titolo: "Barock: Bach, Händel, Telemann und der kontrapunktische Stil" },
  { chiave: "musik-klassik",        cat: "kultur", gruppo: "musik", titolo: "Die Wiener Klassik: Haydn, Mozart, Beethoven" },
  { chiave: "musik-romantik",       cat: "kultur", gruppo: "musik", titolo: "Romantik: Schubert, Schumann, Brahms, Wagner" },
  { chiave: "musik-moderne",        cat: "kultur", gruppo: "musik", titolo: "Die Zweite Wiener Schule: Schönberg, Berg, Webern und die Zwölftonmusik" },
  { chiave: "musik-nach1945",       cat: "kultur", gruppo: "musik", titolo: "Neue Musik nach 1945: Darmstadt, Stockhausen, Minimalismus" },
  { chiave: "musik-oper",           cat: "kultur", gruppo: "musik", titolo: "Oper und Operette: von Weber über Wagner bis Richard Strauss" },
  { chiave: "musik-kirchenmusik",   cat: "kultur", gruppo: "musik", titolo: "Choral, Kantate und Oratorium: Kirchenmusik im deutschen Raum" },
  { chiave: "musik-lied",           cat: "kultur", gruppo: "musik", titolo: "Volkslied und Kunstlied: Des Knaben Wunderhorn, das deutsche Lied" },
  { chiave: "musik-pop",            cat: "kultur", gruppo: "musik", titolo: "Schlager, Liedermacher, Pop: Kraftwerk, Rammstein und die deutsche Popgeschichte" },
  /* ---- wissenschaft ---- */
  { chiave: "klima",          cat: "wissenschaft", gruppo: "erde", titolo: "Klima und Jahreszeiten: atlantisch, kontinental, alpin" },
  { chiave: "meere",          cat: "wissenschaft", gruppo: "gewaesser", titolo: "Nordsee und Ostsee: Gezeiten, Küsten, Wattenmeer" },
  { chiave: "fluesse",        cat: "wissenschaft", gruppo: "gewaesser", titolo: "Flüsse und Seen: Rhein, Donau, Elbe, Bodensee" },
  { chiave: "tiere",          cat: "wissenschaft", gruppo: "natur", titolo: "Die Tierwelt: Wolf, Luchs, Wildschwein, Storch" },
  { chiave: "inseln",         cat: "wissenschaft", gruppo: "gewaesser", titolo: "Die Inseln: Rügen, Sylt, Helgoland und die Halligen" },
  { chiave: "gebirge",        cat: "wissenschaft", gruppo: "erde", titolo: "Die Gebirge: Alpen, Mittelgebirge, Schwarzwald, Erzgebirge" },
  { chiave: "vulkanismus",    cat: "wissenschaft", gruppo: "erde", titolo: "Vulkanismus und Erdbeben: Eifelmaare, Vogelsberg, Wachdienst" },
  { chiave: "voegel",         cat: "wissenschaft", gruppo: "natur", titolo: "Zugvögel: Arten, Routen und Stationen" },
  { chiave: "waelder",        cat: "wissenschaft", gruppo: "natur", titolo: "Wälder und Pflanzen: Buchen, Eichen, Kiefern, Waldsterben" },
  { chiave: "landwirtschaft", cat: "wissenschaft", gruppo: "erde", titolo: "Getreide, Hopfen und Wein: Landwirtschaft und Landschaft" },
  { chiave: "koerper-gesundheit", cat: "wissenschaft", gruppo: "mensch", titolo: "Körper und Gesundheit: das Vokabular der Ärztin" },
  { chiave: "hoehlen",        cat: "wissenschaft", gruppo: "erde", titolo: "Höhlen und Karst: wie das Wasser den Untergrund formt" },
  { chiave: "gletscher",      cat: "wissenschaft", gruppo: "erde", titolo: "Gletscher und Hochgebirge: die Welt über zweitausend Metern" },
  { chiave: "nationalparks",  cat: "wissenschaft", gruppo: "natur", titolo: "Nationalparks und Reservate: Natur schützen" },
  { chiave: "energie",        cat: "wissenschaft", gruppo: "mensch", titolo: "Energie und Region: Windkraft, Braunkohle, Energiewende" },
  { chiave: "astro",          cat: "wissenschaft", gruppo: "mensch", titolo: "Astronomie: Sterne, Planeten und Sternbilder" },
  { chiave: "wetter", cat: "wissenschaft", gruppo: "erde", titolo: "Wetter und Vorhersage: Regen, Föhn, Gewitter" },
  { chiave: "insekten", cat: "wissenschaft", gruppo: "natur", titolo: "Insekten und Kleintiere: Biene, Ameise, Käfer" },
  /* ---- lebendiges Deutsch ---- */
  { chiave: "anrede",       cat: "lebendig", gruppo: "alltag", titolo: "Anrede: du, Sie und die Abstufungen der Höflichkeit" },
  { chiave: "interjektionen", cat: "lebendig", gruppo: "reden", titolo: "Interjektionen: na, tja, ach, igitt, oje" },
  { chiave: "buerokratie",  cat: "lebendig", gruppo: "alltag", titolo: "Schalter und Amt: Post, Bank, Bürgerbüro" },
  { chiave: "chat",         cat: "lebendig", gruppo: "medien", titolo: "Chat und Nachrichten: schnelles Schreiben zwischen Menschen" },
  { chiave: "redewendungen", cat: "lebendig", gruppo: "reden", titolo: "Redewendungen: Bedeutung, Herkunft und Gebrauch" },
  { chiave: "kollokationen", cat: "lebendig", gruppo: "reden", titolo: "Kollokationen: feste Verbindungen von Verb und Nomen" },
  { chiave: "sprichwoerter", cat: "lebendig", gruppo: "reden", titolo: "Sprichwörter und geflügelte Worte" },
  { chiave: "medien",       cat: "lebendig", gruppo: "medien", titolo: "Zeitungen und TV: das Deutsch der Nachrichten" },
  { chiave: "arbeit",       cat: "lebendig", gruppo: "alltag", titolo: "Das Deutsch der Arbeit: Besprechungen, E-Mails, Kollegen" },
  { chiave: "namen",        cat: "lebendig", gruppo: "mundart", titolo: "Namen und Kosenamen: wie Menschen im Sprachraum heißen" },
  { chiave: "jugendsprache", cat: "lebendig", gruppo: "mundart", titolo: "Jugenddeutsch: Jugendsprache und Gegenwartssprache" },
  { chiave: "dialekte",     cat: "lebendig", gruppo: "mundart", titolo: "Dialekte und Regionalismen: das Deutsch der Orte" },
  { chiave: "euphemismen",  cat: "lebendig", gruppo: "reden", titolo: "Euphemismen und Übertreibung: abschwächen und übertreiben" },
  { chiave: "lieder",       cat: "lebendig", gruppo: "medien", titolo: "Das deutsche Lied: Text, Wortschatz und Grammatik in Songs" },
  { chiave: "kueche-kneipe", cat: "lebendig", gruppo: "alltag", titolo: "Küche und Kneipe: bestellen, schmecken, bezahlen" },
  { chiave: "werbung", cat: "lebendig", gruppo: "medien", titolo: "Werbung und Slogans: die Sprache der Verkäufer" },
  { chiave: "interrogativ", cat: "grammatik", gruppo: "pronomen", titolo: "Interrogativpronomen: wer, was, welcher, was für ein" },
  { chiave: "nominalisierung", cat: "grammatik", gruppo: "wortbildung", titolo: "Nominalisierung: das Lesen, das Gehen, das Schöne" },
  { chiave: "partikelverben", cat: "grammatik", gruppo: "wortbildung", titolo: "Präpositional- und Partikelverben: aufstehen, verstehen" },
  { chiave: "kusten", cat: "wissenschaft", gruppo: "gewaesser", titolo: "Küsten und Deiche: Nordseeküste, Ostseeküste" },
  { chiave: "grundwasser", cat: "wissenschaft", gruppo: "gewaesser", titolo: "Grundwasser und Quellen: das Wasser unter uns" },
  { chiave: "moore", cat: "wissenschaft", gruppo: "gewaesser", titolo: "Moore und Bruchlandschaften: das nasse Gedächtnis" },
  { chiave: "wetter", cat: "wissenschaft", gruppo: "natur", titolo: "Wetter und Jahreszeiten im deutschsprachigen Raum" },
  { chiave: "stadt-land", cat: "wissenschaft", gruppo: "mensch", titolo: "Stadt und Land: wie die Menschen leben" },
  { chiave: "migration", cat: "wissenschaft", gruppo: "mensch", titolo: "Migration und Vielfalt: das heutige Deutschland" },
  { chiave: "familie", cat: "wissenschaft", gruppo: "mensch", titolo: "Familie und Generationen: wie man zusammenlebt" },
  { chiave: "mietvertrag", cat: "lebendig", gruppo: "alltag", titolo: "Wohnung und Mietvertrag: suchen, melden, reparieren" },
  { chiave: "geld", cat: "lebendig", gruppo: "alltag", titolo: "Geld und Versicherung: Konto, Rechnung, Termin" },
  { chiave: "hoeflichkeit", cat: "lebendig", gruppo: "reden", titolo: "Höflichkeit im Gespräch: bitte, danke, du oder Sie" },
  { chiave: "podcast", cat: "lebendig", gruppo: "medien", titolo: "Podcast und Radio: das gesprochene Wort" },
  { chiave: "digitale-texte", cat: "lebendig", gruppo: "medien", titolo: "Digitale Texte: Forum, Kommentar, Newsletter" },
  { chiave: "bairisch", cat: "lebendig", gruppo: "mundart", titolo: "Bairisch und Schwäbisch: der Süden" },
  { chiave: "koelsch", cat: "lebendig", gruppo: "mundart", titolo: "Kölsch und Plattdeutsch: der Norden" },
  { chiave: "oesterreichisch", cat: "lebendig", gruppo: "mundart", titolo: "Österreichisch und Schweizerdeutsch: am Rand" }
];

/* Die Gruppen, die die Kategorien unterteilen. Jedes Thema
   trägt sein "gruppo"; die anderen bleiben ganz. */
Q.GRUPPI = {
  grammatik: [
    { id: "verben",   titolo: "Verben und Zeitformen" },
    { id: "nomen",    titolo: "Substantiv und Begleiter" },
    { id: "pronomen", titolo: "Pronomen und Partikeln" },
    { id: "satz",     titolo: "Satz und Text" },
    { id: "wortbildung", titolo: "Wortbildung und Stil" }
  ],
  kultur: [
    { id: "geschichte", titolo: "Geschichte und Literatur" },
    { id: "kunst",      titolo: "Kunst und Architektur" },
    { id: "musik",      titolo: "Musik" },
    { id: "denken",     titolo: "Philosophie und Denken" }
  ],
  wissenschaft: [
    { id: "erde",      titolo: "Gebirge, Erde und Klima" },
    { id: "gewaesser", titolo: "Meere, Flüsse und Inseln" },
    { id: "natur",     titolo: "Wald, Tiere und Pflanzen" },
    { id: "mensch",    titolo: "Körper, Energie und Sterne" }
  ],
  lebendig: [
    { id: "alltag",  titolo: "Alltag und Amt" },
    { id: "reden",   titolo: "Redensarten und Wortgebrauch" },
    { id: "medien",  titolo: "Medien und Schrift" },
    { id: "mundart", titolo: "Dialekte und Stimmen" }
  ]
};

/* Der Vertrag des Lektionsblocks zwischen Tutor und Notizbuch.
   Der Tutor schreibt ihn nur am ENDE der Lektion. */
Q.FORMATO = [
  "[LESSON]",
  "title: <lesson title, in German>",
  "topic: <key from the learning path such as konjunktiv2, or a short free topic name>",
  "[/LESSON]",
  "[VOCAB]",
  "german word | definition IN GERMAN (no English, no Italian) | note (one per line, notes optional)",
  "[/VOCAB]",
  "[GRAMMAR]",
  "title: <name of the point, in German>",
  "rule: <one clear rule, in German>",
  "example: <one example sentence, in German>",
  "[/GRAMMAR]",
  "[EXERCISE]",
  "type: choice | fill-blank",
  "q: <question, in German>",
  "a: <answer, in German>",
  "pool: wrong1;;wrong2;;…  (type choice only, MANDATORY for EVERY exercise of type choice: at least 8 wrong answers, closely related to the correct one — same tense or form family, near-identical spellings; the app shows the correct answer plus 4 of these, re-rolled every round, so NO options line: the pool is where the wrong answers come from). fill-blank needs no pool",
  "[/EXERCISE]"
].join("\n");
