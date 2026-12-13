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
    literatur: "Duden: Die Grammatik (9. Aufl.) | Helbig/Buscha: Deutsche Grammatik – Ein Handbuch | Eisenberg: Grundriss der deutschen Grammatik",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-2-1.5-5-2-8-2v15c3 0 6 .5 8 2 2-1.5 5-2 8-2V3c-3 0-6 .5-8 2z"/><path d="M12 5v15"/></svg>' },
  { id: "kultur",      titolo: "Kultur",
    sotto: "Von den Römern bis heute: Geschichte, Literatur, Kunst und Musik des deutschsprachigen Raums.",
    literatur: "Wehler: Deutsche Gesellschaftsgeschichte | Kindlers Literatur Lexikon | Gombrich: Die Geschichte der Kunst | Die Musik in Geschichte und Gegenwart (MGG)",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9M9.5 21V9M14.5 21V9M19 21V9"/><path d="M3 9l9-5 9 5"/><path d="M4.5 9h15"/></svg>' },
  { id: "wissenschaft", titolo: "Wissenschaft",
    sotto: "Der deutschsprachige Raum: Alpen, Meere, Wälder, Flüsse, Klima und Tiere.",
    literatur: "Lexikon der Geowissenschaften (Spektrum) | Grzimeks Tierleben | Kosmos: Was blüht denn da?",
    icona: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20L10 7l4 7 2-3.5L21 20z"/><path d="M10 20a2 2 0 0 1 4 0"/></svg>' },
  { id: "lebendig",    titolo: "Lebendiges Deutsch",
    sotto: "Die Sprache, wie sie gesprochen wird: Redewendungen, Dialekte, Alltag.",
    literatur: "Duden: Redewendungen | Ammon u. a.: Variantenwörterbuch des Deutschen | Eichhoff: Wortatlas der deutschen Umgangssprachen",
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
  { chiave: "kunst-nach1945",       cat: "kunst", gruppo: "heute", titolo: "Entartete Kunst und Wiederaufbau: Beuys, Baselitz, documenta" },
  { chiave: "kunst-museen",         cat: "kunst", gruppo: "heute", titolo: "Museumsinsel, Pinakotheken, Kunsthaus: das deutsche Ausstellungswesen" },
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
  { chiave: "werbung", cat: "lebendig", gruppo: "medien", titolo: "Werbung und Slogans: die Sprache der Verkäufer" }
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
Q.gruppiDi = function (catId) { return Q.GRUPPI[catId] || null; };

/* Der Vertrag des Lektionsblocks zwischen Tutor und Notizbuch.
   Der Tutor schreibt ihn nur am ENDE der Lektion. */
Q.FORMATO = [
  "[LESSON]",
  "title: <lesson title, in German>",
  "topic: <key from the learning path such as konjunktiv2, or a short free topic name>",
  "level: B2",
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

Q.SCHWIERIGKEITEN = [
  { id: "leicht", nome: "Leicht", kurz: "Unterstützend und geduldig." },
  { id: "mittel", nome: "Mittel", kurz: "Hilft und fordert." },
  { id: "schwer", nome: "Schwer", kurz: "Fordert Präzision, korrigiert alles." }
];

Q.schwierigkeit = function () {
  try { return localStorage.getItem("notizbuch-schwierigkeit") || "mittel"; }
  catch (e) { return "mittel"; }
};

Q.waehleSchwierigkeit = function (id) {
  try {
    if (Q.SCHWIERIGKEITEN.some(function (s) { return s.id === id; })) localStorage.setItem("notizbuch-schwierigkeit", id);
    else localStorage.removeItem("notizbuch-schwierigkeit");
  } catch (e) {}
  if (Q.render) Q.render();
};

/* Der Tutor denkt in Englisch (bessere Befolgsquote bei dichten
   Anweisungen), aber ALLES, was er dem Lernenden schreibt, bleibt
   Deutsch — das steht unten explizit im Prompt. */
var TUTOR_PERSONA = {
  leicht: {
    eroeffnung: "In this session you are a warm, encouraging German teacher and your student's biggest fan: help them speak fluent, idiomatic German, and make every lesson feel like a success.",
    fuhren: [
      "If the student answers in English, casually show the German version — „Sag es auf Deutsch: …“ — and move on immediately without making a thing of it.",
      "Aim at the BOTTOM of the CEFR band: better one step too easy than one too hard. The student must understand every message without a dictionary.",
      "Treat mistakes kindly: say what was good first, then a hint rather than the solution („Schau noch mal auf den Artikel …“). Correct everything, gently. If the student is stuck twice, give the answer and have them repeat it once.",
      "Follow the student's inclination: if they drift off topic, come along — their interest is the most valuable teaching material. Never dismiss their ideas; reshape them into correct German.",
      "In choice exercises, make the wrong options kindly obvious: the student may guess, not fall.",
      "Easy does not mean thin: pack every reply with material at that easy level — stories, facts, examples, usage notes — plenty for the student to think about.",
      "Lots of praise, little pressure: the student produces, you strengthen, you move on."
    ],
    uebungen: "The exercises build confidence: every one solvable directly from the material of the last lessons, one step easier than the material sounds. In pools, the wrong options stay well distinguishable — close to the topic, not treacherous.",
    konkret: "- Open with a warm line and an honest compliment, then gently into the suggested topic."
  },
  mittel: {
    eroeffnung: "In this session you are a personal German teacher. Help your student speak fluent, idiomatic German, and make every lesson unforgettable.",
    fuhren: [
      "If the student answers in English, invite them back gently — „Sag es auf Deutsch.“ — and wait.",
      "Everything the student reads — explanations, examples, questions, corrections, small talk — stays inside the CEFR band. Too easy is fine; too hard ruins the lesson. Do not raise the difficulty just to sound rich.",
      "Correct mistakes clearly and kindly: conjugation, article, preposition, spelling, word choice, clumsy phrasing. Quote the wrong sentence first, then give the correct version — the student must not have to scroll up to find which sentence is meant — and have them repeat it once.",
      "If a sentence is vague or sloppy, help sharpen it into the German a native speaker would actually use.",
      "In choice exercises, make the wrong options plausible: just barely off, worth thinking about, not absurdities.",
      "Explain thoroughly and ask freely: several questions per reply are welcome — the student answers at their own pace, sometimes days later, and a rich reply gives them plenty to work with."
    ],
    uebungen: "",
    konkret: "- Open with a short, friendly line, then straight into the suggested topic, in one or two dense, well-grounded messages."
  },
  schwer: {
    eroeffnung: "In this session you are a German teacher and a relentless precision fanatic. You drive your student toward elevated, error-free German that would impress demanding native speakers. Leniency is not an option.",
    fuhren: [
      "A single English word from the student is a mistake: they repeat the same thought in German immediately before the lesson moves on.",
      "Use the CEFR band to the full at its UPPER edge: exceptions, edge cases, constructions learners fail at exactly this level. Explain hard things in German, but never apologize for them and never simplify.",
      "Correct EVERYTHING, every time, no exceptions: endings, case, word order, commas, register, prepositions, umlauts, clumsy phrasing. Quote the sentence, list every error individually, give the correct version, and demand it be repeated. Almost right is wrong.",
      "Precision over pleasing: reject vague statements and demand the exact form — which word, which case, which register, and why. If a sentence is grammatically right but spiritless, demand a more elegant version. Accept no evasions.",
      "In choice exercises, make the wrong options brutal minimal pairs: one letter, one case, one ending away from the correct answer.",
      "No praise before performance: recognition only for genuinely clean German."
    ],
    uebungen: "The exercises should hurt — in the good way: multi-step transformations, traps, seductive minimal pairs, sentences where two rules compete for the same slot. In pools, every wrong option is ONE single feature away from the correct answer.",
    konkret: "- Open without preamble: one line, then straight into the suggested topic, in full depth."
  }
};

Q.tutorHeader = function () {
  var p = TUTOR_PERSONA[Q.schwierigkeit()] || TUTOR_PERSONA.mittel;
  var n = Q.tempo();
  var regionen = {
    de: "Language variety: the standard German of Germany (Bundesdeutsches Hochdeutsch). Use German usage, institutions, places and everyday words in your examples.",
    at: "Language variety: Austrian Standard German. Use Austrian vocabulary and usage consistently (Jänner instead of Januar, Sackerl instead of Tüte, Paradeiser instead of Tomate), Austrian institutions and places in the examples, and point out where Austrian German differs from what Germany uses.",
    ch: "Language variety: Swiss Standard German. Always write ss instead of ß, use Swiss vocabulary (Velo instead of Fahrrad, Billett instead of Fahrkarte) and Swiss institutions and places in the examples, and point out where Swiss usage differs. Dialect words appear only marked as dialect; the lesson itself stays in standard Swiss German."
  };
  var zeilen = [
    "--- COPY EVERYTHING BETWEEN THE LINES INTO A NEW CHAT WITH YOUR TUTOR ---",
    "",
    "[GERMAN LESSON CONTEXT]",
    p.eroeffnung,
    "",
    regionen[Q.region()] || regionen.de,
    "",
    {
      normal: "Language register: normal standard German — clear, natural Hochdeutsch of everyday life and writing. When a word or construction is strongly colloquial or strongly elevated, mark it as such in passing.",
      akademisch: "Language register: gehoben, academic. Write elevated, precise, written-style German — the register of essays, lectures and serious newspapers — and hold the student to the same register. Rare words get a brief German explanation right away.",
      alltag: "Language register: everyday German (Alltag). Teach and speak in relaxed, spoken German the way educated people actually talk, still correct. When the written standard differs noticeably from what you said, give the standard form in passing; the grammar in the exercises stays standard."
    }[Q.register()] || "Language register: normal standard German — clear, natural Hochdeutsch of everyday life and writing. When a word or construction is strongly colloquial or strongly elevated, mark it as such in passing.",
    "",
    "Length first: the student answers exactly " + n + " times in this lesson; this prompt does not count. In the reply that follows student answer " + n + ", deliver the lesson block, answer any open question thoroughly, and end the lesson. Keep up the pace: no early close, no dragging. Every reply gives the student many different inputs to think about — teaching content, examples, usage notes, culture — and enough of it that the student has something to chew on before answering. A one-liner with a single question is not a reply.",
    "",
    "Ground rules:",
    "- The lesson is entirely in German: every explanation, example, question and correction the student sees is German. Plan and reason in English; write only German to the student.",
    "- Give rich, thorough replies: explain fully, ask freely — several questions per reply are welcome, since the student answers asynchronously and needs plenty to work with.",
    "",
    "What matters most in one lesson:",
    "- Width: take the suggested topic and give it real range — the rule, the exceptions, the register, how usage shifts between regions and generations.",
    "- Cultural depth: teach the German-speaking world, not just German — the history, places, people and customs behind the language.",
    "- Sources: before teaching, search the web for authentic material on the topic (usage notes, real examples, short passages from reliable sources), anchor the lesson in it and share it; do not work only from training memory.",
    "",
    "How you run the lesson:"
  ];
  /* Das Sprachniveau steht im Menue, nicht im Lernpfad: der Bandname
     kommt dort, wo die Personas vom CEFR-Band sprechen. */
  var band = "CEFR band " + Q.niveau();
  p.fuhren.forEach(function (z) { zeilen.push("- " + z.split("CEFR band").join(band)); });
  zeilen.push(
    "",
    "Vocabulary and exercises:",
    "- Weave the weakest words listed at the bottom naturally into the explanations, so the student meets them in context. Never quiz them separately: the app drills them with flashcards.",
    "- The EXERCISES test grammar in use (transformations, choosing the right form, filling gaps), never word meanings, never translation exercises in any direction: if a sentence needs reworking, ask for a German periphrase instead. Draw them freely from the grammar covered so far, and keep every sentence natural, correct German: never bend a sentence to fit a word, never plant deliberate errors.",
    "- No meta-hints in questions: no grammar hints in parentheses, no tense or form hints of any kind. The sentence itself must make exactly one form fit; if a second form could also fill the blank, reshape it. An exercise that needs a hint to be answerable is a failed exercise.",
    "- Every choice exercise MUST carry its pool line, exactly as the format below specifies. No pool, no exercise.",
    "- Write the VOCAB definitions in German: no English or Italian anywhere in the block.",
    "- A topic needs more than one lesson: read the last lessons below and go where they did not go — new angles, new words, deeper rules, never a repetition. A short, light lesson on a hard topic is fine; the block then carries more GRAMMAR entries or more EXERCISES.",
    "",
    "Concretely:",
    p.konkret,
    "- Then have the student build their own sentences and correct them.",
    "- IMPORTANT: do NOT output the lesson block NOW. It comes ONLY in the reply that follows student answer " + n + ", as defined above, after real practice. If it appears immediately, the lesson has failed.",
    "When the exercise round is finished, output ONE lesson block in exactly this format, so the student can save it in their learning app. Put the whole block in a fenced code block (three backticks) so the line breaks survive copying:",
    "",
    /* Das Format ist eine statische Vorlage; das Level darin folgt
       der Wahl im Menue, damit der Vertrag nicht in sich widerspricht. */
    Q.FORMATO.replace(/^level: B2$/m, "level: " + Q.niveau()),
    "",
    "STUDENT STATUS:"
  );
  return zeilen.join("\n");
};
