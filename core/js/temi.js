/* ============================================================
   TACCUIVO — core/temi: il registro centrale dei temi.
   Un elenco solo, per tutti i quaderni: ogni tema dice in quali
   lingue si mostra (lingue: ["it"], ["de"], o niente = ovunque).
   I quaderni prendono il loro elenco con Q.temiDi("it"|"de") e
   restano liberi di avere tema predefinito e chiave di memoria
   propri. I file dei temi stanno in /themes/ alla radice: variabili
   e ritocchi del tema, mentre la struttura comune sta in
   core/css/base.css.
   ============================================================ */
Q.TEMI_TUTTI = [
  /* ---- Italia ---- */
  /* L'ordine alterna i temi col segno dopo il titolo: due di
     seguito non ne hanno mai uno. */
  { id: "oliva",     nome: "Oliva",     file: "/themes/oliva.css?v=80",     colore: "#8a9a5b", lingue: ["it"] },
  { id: "lago",      nome: "Lago",      file: "/themes/lago.css?v=80",      colore: "#6fa89a", lingue: ["it"] },
  { id: "carta",     nome: "Carta",     file: "/themes/carta.css?v=81",     colore: "#b98d4f", lingue: ["it"] },
  { id: "ardesia",   nome: "Ardesia",   file: "/themes/ardesia.css?v=80",   colore: "#7f93ad", lingue: ["it"] },
  { id: "rinascimento", nome: "Rinascimento", file: "/themes/rinascimento.css?v=80", colore: "#31518f", lingue: ["it"] },
  { id: "salvia",    nome: "Salvia",    file: "/themes/salvia.css?v=82",    colore: "#a3b18a", lingue: ["it"] },
  { id: "vespro",    nome: "Vespro",    file: "/themes/vespro.css?v=80",    colore: "#7d5f96", lingue: ["it"] },
  { id: "ruggine",   nome: "Ruggine",   file: "/themes/ruggine.css?v=80",   colore: "#b86b4a", lingue: ["it"] },
  { id: "colosseo",  nome: "Colosseo",  file: "/themes/colosseo.css?v=82",  colore: "#8a3220", lingue: ["it"] },
  { id: "notte",     nome: "Notte",     file: "/themes/notte.css?v=82",     colore: "#8496c4", lingue: ["it"] },
  { id: "abete",     nome: "Abete",     file: "/themes/abete.css?v=80",     colore: "#6f9973", lingue: ["it"] },
  { id: "carnevale", nome: "Carnevale", file: "/themes/carnevale.css?v=80", colore: "#ff4fa3", lingue: ["it"] },
  { id: "sakura",    nome: "Sakura",    file: "/themes/sakura.css?v=80",    colore: "#c2556b", lingue: ["it"] },
  { id: "carbone",   nome: "Carbone",   file: "/themes/carbone.css?v=80",   colore: "#6e6a61", lingue: ["it"] },
  { id: "miele",     nome: "Miele",     file: "/themes/miele.css?v=80",     colore: "#d9a441", lingue: ["it"] },
  /* ---- Germania ---- */
  { id: "preussen",       nome: "Preußen",       file: "/themes/preussen.css?v=80",       colore: "#3f5e94", lingue: ["de"] },
  { id: "bernstein",      nome: "Bernstein",     file: "/themes/bernstein.css?v=80",      colore: "#c9922f", lingue: ["de"] },
  { id: "buche",          nome: "Buche",         file: "/themes/buche.css?v=80",          colore: "#a5825c", lingue: ["de"] },
  { id: "tinte",          nome: "Tinte",         file: "/themes/tinte.css?v=80",          colore: "#7fa3c9", lingue: ["de"] },
  { id: "schulheft",      nome: "Schulheft",     file: "/themes/schulheft.css?v=80",      colore: "#1f5bb5", lingue: ["de"] },
  { id: "wald",           nome: "Wald",          file: "/themes/wald.css?v=80",           colore: "#4e7a52", lingue: ["de"] },
  { id: "schwarzrotgold", nome: "Schwarzrotgold", file: "/themes/schwarzrotgold.css?v=80", colore: "#b8912a", lingue: ["de"] },
  { id: "herbst",         nome: "Herbst",        file: "/themes/herbst.css?v=80",         colore: "#d98e3a", lingue: ["de"] },
  { id: "kaffeehaus",     nome: "Kaffeehaus",    file: "/themes/kaffeehaus.css?v=80",     colore: "#6f4a2f", lingue: ["de"] },
  { id: "nordsee",        nome: "Nordsee",       file: "/themes/nordsee.css?v=80",        colore: "#4f8f96", lingue: ["de"] },
  { id: "bayern",         nome: "Bayern",        file: "/themes/bayern.css?v=80",         colore: "#2657a8", lingue: ["de"] },
  /* Il Natale non è di una lingua: durante la stagione si mostra in
     tutti i quaderni (il menu lo nasconde fuori stagione), e il
     nome si riveste con Q.T: Natale qui, Weihnachten là. */
  { id: "weihnachten",    nome: "Natale",       file: "/themes/weihnachten.css?v=80",    colore: "#d9a441" },
  { id: "maerchen",       nome: "Märchen",       file: "/themes/maerchen.css?v=80",       colore: "#7c2430", lingue: ["de"] },
  { id: "sternwarte",     nome: "Sternwarte",    file: "/themes/sternwarte.css?v=80",     colore: "#d4b05f", lingue: ["de"] },
  { id: "bauhaus",        nome: "Bauhaus",       file: "/themes/bauhaus.css?v=80",        colore: "#cf3a2b", lingue: ["de"] },
  { id: "bahnhof",        nome: "Bahnhof",       file: "/themes/bahnhof.css?v=80",        colore: "#c62f2a", lingue: ["de"] }
];
/* I temi del quaderno indicato: quelli senza lingua compaiono
   ovunque; gli altri solo dove sono dichiarati. */
Q.temiDi = function (lingua) {
  return Q.TEMI_TUTTI.filter(function (t) {
    return !t.lingue || t.lingue.indexOf(lingua) !== -1;
  });
};
