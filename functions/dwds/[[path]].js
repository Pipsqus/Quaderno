/* Der Vermittler zum DWDS: die Seite darf das DWDS nicht direkt
   lesen (es schickt keine CORS-Kopfzeilen), dieser Weg auf der-
   selben Domain holt es herüber. Er nimmt nur GET, nur bekann-
   te Wege, und nur Anfragen, die die App mit dem Kopfzeilen-
   stück X-Notizbuch: 1 schickt — so bleibt er kein offenes Tor
   für fremde Seiten. Kein Keks geht hin und her, nichts wird
   geschrieben, es ist nur ein Blick ins Wörterbuch.

   Die Schnittstelle api/wb/snippet schickt nur Beschreibungen
   (Lemma, Wortart), keine Erklärungen: der Vermittler holt
   deshalb für jedes gefundene Lemma auch die Eintrittsseite
   /wb/<Lemma> und liest dort die Bedeutungen heraus. */

const ZIEL = "https://www.dwds.de";
const WEGE = [/^api\/wb\/snippet$/, /^api\/wb\/zufall$/, /^api\/q\//, /^wb\/[^\/]+$/];
const KOPF = { "User-Agent": "Notizbuch (private Lern-App)" };

/* Der Zufallswort-Finder: das DWDS kennt keinen Weg für einen
   zufälligen Eintrag, also fragt der Vermittler die Suche mit
   zufälligen Anfangsbuchstaben und sammelt, was zurückkommt.
   Ein Buchstabe bringt die volleren Trefferlisten, zwei die
   selteneren Wörter: abwechselnd beides. Der Tag in der Adresse
   hält die Zwischenschicht davon ab, den ersten Wurf den ganzen
   Tag zu wiederholen. */
function zufallsAnfang(versuch) {
  const zeichen = "abcdefghijklmnopqrstuvwxyz";
  const erster = zeichen[Math.floor(Math.random() * 26)];
  if (versuch % 2 === 0) return erster;
  return erster + zeichen[Math.floor(Math.random() * 26)];
}

async function zufallsWoerter(anzahl) {
  const kandidaten = [];
  for (let versuch = 0; versuch < 14 && kandidaten.length < anzahl; versuch++) {
    try {
      const antwort = await fetch(ZIEL + "/api/wb/snippet?format=json&q=" + zufallsAnfang(versuch), { headers: KOPF });
      if (antwort.status !== 200) continue;
      const daten = await antwort.json();
      for (const e of (Array.isArray(daten) ? daten : [])) {
        if (e && e.lemma && e.wortart && !kandidaten.some(function (k) { return k.lemma === e.lemma; })) {
          kandidaten.push({ input: e.lemma, lemma: e.lemma, wortart: e.wortart,
            url: ZIEL + "/wb/" + encodeURIComponent(e.lemma) });
          if (kandidaten.length >= anzahl) break;
        }
      }
    } catch (e) { /* der nächste Versuch */ }
  }
  return kandidaten;
}

function entzielen(s) {
  return String(s || "")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"").replace(/&#39;|&apos;/g, "'").replace(/&szlig;/g, "ß")
    .replace(/&auml;/g, "ä").replace(/&ouml;/g, "ö").replace(/&uuml;/g, "ü")
    .replace(/&Auml;/g, "Ä").replace(/&Ouml;/g, "Ö").replace(/&Uuml;/g, "Ü")
    .replace(/&#(\d+);/g, function (_, n) { return String.fromCharCode(+n); });
}

/* Die Bedeutungen aus der Eintrittsseite. Erster Weg: die Ele-
   mente mit der Klasse dwdswb-definition — die kennt jede Sei-
   te des Wörterbuchs, ohne Rücksicht auf Überschriften und Lis-
   ten. Hält das nicht: der Abschnitt unter der Überschrift
   „Bedeutungen“, daraus die Punkte der geordneten Liste; hält
   auch das nicht, eine Liste, deren Name definition oder bedeu-
   tung trägt. Unterlisten weg, Tags weg, jeder Punkt kurz. */
function textAusHtml(s) {
  return entzielen(String(s || "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}
function kuerze(text) {
  if (text.length <= 240) return text;
  var schnitt = text.slice(80).search(/[.;:]/);
  return schnitt >= 0 ? text.slice(0, 81 + schnitt) : text.slice(0, 220);
}
function bedeutungenAusHtml(html) {
  var liste = [];
  var dm, reDef = /<(span|div)[^>]*class="[^"]*dwdswb-?definition[^"]*"[^>]*>([\s\S]*?)<\/\1>/gi;
  while ((dm = reDef.exec(html)) && liste.length < 3) {
    var text = kuerze(textAusHtml(dm[2]));
    if (text.length >= 8) liste.push(text);
  }
  if (liste.length) return liste;

  var stueck = "", genau = null, ungefaehr = null, m, re = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/g;
  while ((m = re.exec(html))) {
    var titel = m[2].replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    if (/^bedeutung(en)?$/i.test(titel)) { genau = { m: m, nach: re.lastIndex }; break; }
    if (!ungefaehr && /bedeutung/i.test(titel)) ungefaehr = { m: m, nach: re.lastIndex };
  }
  var fund = genau || ungefaehr;
  if (fund) {
    var rest = html.slice(fund.nach);
    var danach = rest.search(new RegExp("<h" + fund.m[1] + "[\\s>]"));
    stueck = danach > 0 ? rest.slice(0, danach) : rest;
  }
  if (!stueck) {
    var ol = html.match(/<ol[^>]*(?:definition|bedeutung)[^>]*>[\s\S]*?<\/ol>/i);
    if (ol) stueck = ol[0];
  }
  if (!stueck) return [];
  /* der Listenkörper: das äußere <ol> ab (der letzte Abschluss
     gilt, auch bei verschachtelten Listen), dann die Unterlisten
     weg, bevor man die Punkte nimmt */
  var anfang = stueck.search(/<ol[^>]*>/i);
  if (anfang < 0) return [];
  var koerper = stueck.slice(anfang).replace(/^<ol[^>]*>/i, " ");
  var ende = koerper.lastIndexOf("</ol>");
  if (ende >= 0) koerper = koerper.slice(0, ende);
  koerper = koerper.replace(/<(ol|ul)[^>]*>[\s\S]*?<\/\1>/gi, " ");
  /* manche Seiten lassen das Abschlussstück </li> weg (in HTML
     erlaubt): dann gibt man die Punkte nach dem nächsten <li> */
  if (/<\/li>/i.test(koerper)) {
    var lm, reLi = /<li[^>]*>([\s\S]*?)<\/li>/gi;
    while ((lm = reLi.exec(koerper)) && liste.length < 3) {
      var text = kuerze(textAusHtml(lm[1]));
      if (text.length >= 8) liste.push(text);
    }
  } else {
    var stuecke = koerper.split(/<li[^>]*>/i);
    for (var i = 1; i < stuecke.length && liste.length < 3; i++) {
      var text = kuerze(textAusHtml(stuecke[i]));
      if (text.length >= 8) liste.push(text);
    }
  }
  return liste;
}

export async function onRequestGet(context) {
  const anfrage = context.request;
  const url = new URL(anfrage.url);
  if (anfrage.headers.get("x-notizbuch") !== "1") {
    return new Response("Verweigert", { status: 403 });
  }
  const weg = (context.params.path || []).join("/");
  if (!WEGE.some(function (re) { return re.test(weg); })) {
    return new Response("Unbekannter Weg", { status: 404 });
  }
  const cache = caches.default;
  const imGedaechtnis = await cache.match(anfrage);
  if (imGedaechtnis) return imGedaechtnis;
  if (weg === "api/wb/zufall") {
    const anzahl = Math.min(Math.max(parseInt(url.searchParams.get("n") || "8", 10) || 8, 1), 20);
    const liste = await zufallsWoerter(anzahl);
    const zufallKopf = new Headers();
    zufallKopf.set("Content-Type", "application/json; charset=utf-8");
    zufallKopf.set("Cache-Control", "public, max-age=600");
    zufallKopf.set("Access-Control-Allow-Origin", url.origin);
    zufallKopf.set("X-Vermittler", "5");
    const zufall = new Response(JSON.stringify(liste), { status: 200, headers: zufallKopf });
    await cache.put(anfrage, zufall.clone());
    return zufall;
  }
  let antwort;
  try {
    antwort = await fetch(ZIEL + "/" + weg + url.search, { headers: KOPF });
  } catch (e) {
    return new Response("DWDS nicht erreichbar", { status: 502 });
  }
  if (antwort.status !== 200) {
    return new Response("DWDS antwortet " + antwort.status, { status: 502 });
  }
  let koerper = antwort.body;
  const kopf = new Headers(antwort.headers);
  /* Der Körper kann umgeschrieben werden: Länge, Kodierung und
     Kekse der Herkunft dürfen nicht mitkommen. */
  ["set-cookie", "content-length", "content-encoding", "transfer-encoding",
   "connection", "keep-alive", "cache-control", "expires", "pragma"].forEach(function (k) { kopf.delete(k); });
  if (weg === "api/wb/snippet") {
    const kopie = antwort.clone();
    try {
      const daten = JSON.parse(await antwort.text());
      const eintrag = Array.isArray(daten)
        ? daten.find(function (e) { return e && (e.lemma || e.input); }) : null;
      if (eintrag) {
        const lemma = eintrag.lemma || eintrag.input;
        const seite = await fetch(ZIEL + "/wb/" + encodeURIComponent(lemma), { headers: KOPF });
        const quell = seite.status === 200 ? await seite.text() : "";
        const liste = quell ? bedeutungenAusHtml(quell) : [];
        if (liste.length) eintrag.bedeutungen = liste;
        else eintrag.pruef = { status: seite.status, zeichen: quell.length,
          ueberschrift: /bedeutung/i.test(quell), geordneteListe: /<ol[\s>]/i.test(quell),
          definitionsklasse: /dwdswb-?definition/i.test(quell) };
      }
      koerper = JSON.stringify(daten);
      kopf.set("Content-Type", "application/json; charset=utf-8");
    } catch (e) { koerper = kopie.body; /* der Klon trägt die ursprüngliche Antwort */ }
  }
  kopf.set("Cache-Control", "public, max-age=600");
  kopf.set("Access-Control-Allow-Origin", url.origin);
  /* die Handmarke: zeigt im Prüfwerkzeug, welcher Bau des
     Vermittlers wirklich antwortet */
  kopf.set("X-Vermittler", "5");
  const weiter = new Response(koerper, { status: 200, headers: kopf });
  await cache.put(anfrage, weiter.clone());
  return weiter;
}
