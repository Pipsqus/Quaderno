/* ============================================================
   Quaderno harness: one shared sandbox for every test.
   It builds the minimum browser surface the notebooks touch, runs
   their scripts in the order index.html asks for them, and gives
   every harness the same tiny assertion kit. Node built-ins only:
   vm, fs, path.
   ============================================================ */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const RADICE = path.resolve(__dirname, "..", "..");

/* ---------- assertion kit (English output) ---------- */
let prove = 0;
let fallite = 0;

function sezione(nome) {
  console.log("");
  console.log("== " + nome + " ==");
}

function prova(nome, cond, dettaglio) {
  prove++;
  if (cond) {
    console.log("  ok  " + nome);
  } else {
    fallite++;
    console.log("  NO  " + nome + (dettaglio ? "  [" + dettaglio + "]" : ""));
  }
  return !!cond;
}

function riepilogo(nome) {
  console.log("");
  if (fallite) {
    console.log(nome + ": " + prove + " checks, " + fallite + " failed.");
    process.exitCode = 1;
  } else {
    console.log(nome + ": " + prove + " checks, all green.");
  }
}

/* ---------- style and classes ---------- */
function creaStile() {
  const st = {
    _v: {},
    setProperty(k, v) { st._v[k] = String(v); },
    removeProperty(k) { delete st._v[k]; },
    getPropertyValue(k) { return st._v[k] || ""; }
  };
  return st;
}

function creaClassList(el) {
  const lista = function () { return el._classi; };
  return {
    add() {
      for (let i = 0; i < arguments.length; i++) {
        const c = arguments[i];
        if (c && !lista().includes(c)) lista().push(c);
      }
    },
    remove() {
      for (let i = 0; i < arguments.length; i++) {
        const c = arguments[i];
        el._classi = lista().filter(function (x) { return x !== c; });
      }
    },
    contains(c) { return lista().includes(c); },
    toggle(c, forza) {
      const acceso = forza === undefined ? !this.contains(c) : !!forza;
      if (acceso) this.add(c); else this.remove(c);
      return acceso;
    },
    get length() { return lista().length; },
    item(i) { return lista()[i] || null; }
  };
}

/* ---------- one DOM element ---------- */
function Elemento(tag, doc) {
  this.ownerDocument = doc;
  this.tagName = String(tag || "div").toUpperCase();
  this.nodeName = this.tagName;
  this.nodeType = 1;
  this._id = "";
  this._classi = [];
  this._atts = {};
  this._figli = [];
  this._genitore = null;
  this._html = "";
  this._ascoltatori = {};
  this.textContent = "";
  this.value = "";
  this.src = "";
  this.href = "";
  this.rel = "";
  this.disabled = false;
  this.scrollTop = 0;
  this.style = creaStile();
  this.dataset = {};
  this.classList = creaClassList(this);
  this.onload = null;
  this.onerror = null;
  this.onclick = null;
  this.onchange = null;
  this.oninput = null;
}

Object.defineProperty(Elemento.prototype, "id", {
  get() { return this._id; },
  set(v) {
    this._id = String(v);
    if (this._id && this.ownerDocument) this.ownerDocument._registra(this);
  }
});
Object.defineProperty(Elemento.prototype, "className", {
  get() { return this._classi.join(" "); },
  set(v) { this._classi = String(v || "").split(/\s+/).filter(Boolean); }
});
Object.defineProperty(Elemento.prototype, "innerHTML", {
  get() { return this._html; },
  set(v) { this._html = String(v == null ? "" : v); this._figli = []; }
});
Object.defineProperty(Elemento.prototype, "children", { get() { return this._figli.slice(); } });
Object.defineProperty(Elemento.prototype, "childNodes", { get() { return this._figli.slice(); } });
Object.defineProperty(Elemento.prototype, "parentNode", { get() { return this._genitore; } });
Object.defineProperty(Elemento.prototype, "parentElement", { get() { return this._genitore; } });
Object.defineProperty(Elemento.prototype, "firstChild", { get() { return this._figli[0] || null; } });

Elemento.prototype.appendChild = function (el) {
  if (!el) return el;
  this._figli.push(el);
  el._genitore = this;
  if (el.tagName === "SCRIPT" && el.src) this.ownerDocument._scriptAggiunto(el);
  return el;
};
Elemento.prototype.removeChild = function (el) {
  const i = this._figli.indexOf(el);
  if (i !== -1) this._figli.splice(i, 1);
  if (el) el._genitore = null;
  return el;
};
Elemento.prototype.remove = function () { if (this._genitore) this._genitore.removeChild(this); };
Elemento.prototype.setAttribute = function (k, v) {
  k = String(k);
  this._atts[k] = String(v);
  if (k === "id") this.id = v;
  else if (k === "class") this.className = v;
  else if (k === "style") this.style.cssText = String(v);
};
Elemento.prototype.getAttribute = function (k) {
  return Object.prototype.hasOwnProperty.call(this._atts, String(k)) ? this._atts[String(k)] : null;
};
Elemento.prototype.removeAttribute = function (k) { delete this._atts[String(k)]; };
Elemento.prototype.hasAttribute = function (k) { return Object.prototype.hasOwnProperty.call(this._atts, String(k)); };
Elemento.prototype.addEventListener = function (tipo, fn) {
  (this._ascoltatori[tipo] = this._ascoltatori[tipo] || []).push(fn);
};
Elemento.prototype.removeEventListener = function (tipo, fn) {
  const l = this._ascoltatori[tipo] || [];
  const i = l.indexOf(fn);
  if (i !== -1) l.splice(i, 1);
};
Elemento.prototype.dispatchEvent = function (ev) {
  (this._ascoltatori[ev.type] || []).forEach((fn) => fn.call(this, ev));
  return true;
};
Elemento.prototype.click = function () {
  const ev = { type: "click", target: this, preventDefault() {}, stopPropagation() {} };
  if (typeof this.onclick === "function") this.onclick(ev);
  this.dispatchEvent(ev);
};
Elemento.prototype.focus = function () { if (this.ownerDocument) this.ownerDocument.activeElement = this; };
Elemento.prototype.blur = function () {};
Elemento.prototype.contains = function (el) {
  for (let n = el; n; n = n._genitore) if (n === this) return true;
  return false;
};
Elemento.prototype.querySelectorAll = function (sel) { return this.ownerDocument._cerca(this, sel); };
Elemento.prototype.querySelector = function (sel) { return this.querySelectorAll(sel)[0] || null; };
Elemento.prototype.getBoundingClientRect = function () {
  return { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 };
};
Elemento.prototype.insertAdjacentHTML = function (pos, html) { this._html += String(html); };
Elemento.prototype.setSelectionRange = function () {};
Elemento.prototype.setAttributeNS = function (ns, k, v) { this.setAttribute(k, v); };

/* ---------- the document ---------- */
function creaDocumento() {
  const doc = {
    _ids: new Map(),
    activeElement: null,
    styleSheets: []
  };
  doc._registra = function (el) { if (el && el._id) doc._ids.set(el._id, el); };
  doc.getElementById = function (id) { return doc._ids.get(String(id)) || null; };
  doc.createElement = function (tag) { return new Elemento(tag, doc); };
  doc.createTextNode = function (t) { return { nodeType: 3, textContent: String(t), _genitore: null }; };
  doc.createDocumentFragment = function () { return new Elemento("fragment", doc); };
  doc.addEventListener = function () {};
  doc.removeEventListener = function () {};
  doc.contains = function (el) { return !!el; };
  doc.querySelectorAll = function (sel) { return doc._cerca(doc.documentElement, sel); };
  doc.querySelector = function (sel) { return doc.querySelectorAll(sel)[0] || null; };
  doc.execCommand = function () { return false; };
  doc.write = function () {};
  doc.close = function () {};
  doc._cerca = function (radice, sel) {
    const out = [];
    const s = String(sel || "").trim();
    function combacia(el) {
      if (s === "*") return true;
      if (s.charAt(0) === "#") return el._id === s.slice(1);
      if (s.charAt(0) === ".") return el.classList.contains(s.slice(1));
      return el.tagName === s.toUpperCase();
    }
    (function cammina(el) {
      el._figli.forEach(function (f) {
        if (f && f.nodeType === 1) {
          if (combacia(f)) out.push(f);
          cammina(f);
        }
      });
    })(radice);
    return out;
  };
  doc._head = new Elemento("head", doc);
  doc._body = new Elemento("body", doc);
  doc._radice = new Elemento("html", doc);
  Object.defineProperty(doc, "head", { get() { return doc._head; } });
  Object.defineProperty(doc, "body", { get() { return doc._body; } });
  Object.defineProperty(doc, "documentElement", { get() { return doc._radice; } });
  return doc;
}

/* ---------- localStorage ---------- */
function creaLocalStorage(semi) {
  const mappa = new Map(Object.keys(semi || {}).map(function (k) { return [k, String(semi[k])]; }));
  return {
    _mappa: mappa,
    getItem(k) { k = String(k); return mappa.has(k) ? mappa.get(k) : null; },
    setItem(k, v) { mappa.set(String(k), String(v)); },
    removeItem(k) { mappa.delete(String(k)); },
    clear() { mappa.clear(); },
    key(i) { return Array.from(mappa.keys())[i] || null; },
    get length() { return mappa.size; }
  };
}

/* ---------- a tiny IndexedDB (only what storage.js uses) ---------- */
function creaIndexedDB() {
  const banche = {};
  function Richiesta() { this.onsuccess = null; this.onerror = null; this.result = null; }
  function Negozio() { this.dati = new Map(); }
  Negozio.prototype.put = function (valore, chiave) {
    const r = new Richiesta();
    this.dati.set(chiave, valore);
    Promise.resolve().then(function () { if (r.onsuccess) r.onsuccess(); });
    return r;
  };
  Negozio.prototype.get = function (chiave) {
    const r = new Richiesta();
    const dati = this.dati;
    Promise.resolve().then(function () {
      r.result = dati.get(chiave);
      if (r.onsuccess) r.onsuccess();
    });
    return r;
  };
  function Banca() { this.negozi = {}; this.pronta = false; }
  Banca.prototype.createObjectStore = function (nome) {
    if (!this.negozi[nome]) this.negozi[nome] = new Negozio();
    return this.negozi[nome];
  };
  Banca.prototype.transaction = function (nome) {
    const negozio = this.negozi[nome];
    return { objectStore: function () { return negozio; } };
  };
  return {
    open(nome) {
      const r = new Richiesta();
      const banca = banche[nome] || (banche[nome] = new Banca());
      r.result = banca;
      Promise.resolve().then(function () {
        if (!banca.pronta) {
          banca.pronta = true;
          if (r.onupgradeneeded) r.onupgradeneeded();
        }
        if (r.onsuccess) r.onsuccess();
      });
      return r;
    }
  };
}

/* ---------- fixed clock ---------- */
function creaDataFinta(iso) {
  const Reale = Date;
  const fisso = new Reale(iso + "T12:00:00");
  return class Finta extends Reale {
    constructor() {
      if (!arguments.length) super(fisso.getTime());
      else super(...arguments);
    }
    static now() { return fisso.getTime(); }
  };
}

/* ---------- the sandbox ---------- */
function creaAmbiente(opzioni) {
  opzioni = opzioni || {};
  const avvisi = [];
  const timers = [];
  let timerId = 0;

  const localStorage = creaLocalStorage(opzioni.localStorage);
  const documento = creaDocumento();
  const ambiente = {
    RADICE,
    documento,
    avvisi,
    localStorage,
    pronto: false,
    lingua: null,
    dir: RADICE
  };

  function risolvi(url) {
    const s = String(url).split("?")[0].split("#")[0];
    if (/^[a-z]+:/i.test(s) && !/^file:/i.test(s)) return null;
    const pulito = s.replace(/^file:\/\//, "");
    return pulito.charAt(0) === "/" ? path.join(RADICE, pulito) : path.join(ambiente.dir || RADICE, pulito);
  }

  function fetchFinto(url) {
    const file = risolvi(url);
    if (file && fs.existsSync(file) && fs.statSync(file).isFile()) {
      const testo = fs.readFileSync(file, "utf8");
      return Promise.resolve({
        ok: true,
        status: 200,
        text() { return Promise.resolve(testo); },
        json() { return Promise.resolve(JSON.parse(testo)); }
      });
    }
    return Promise.reject(new Error("fake network has no route: " + url));
  }

  const sintesi = {
    getVoices() { return []; },
    speak() {},
    cancel() {},
    onvoiceschanged: null
  };

  /* The app warns when the fake network has no route: that is the
     expected graceful fallback, not a test failure. Keep warnings
     readable but quiet, so a harness can assert on them if it wants. */
  const avvisiConsole = [];
  const consoleFinto = {
    log: console.log,
    info: console.info,
    debug: console.debug,
    error: console.error,
    warn() { avvisiConsole.push(Array.prototype.map.call(arguments, String).join(" ")); }
  };
  ambiente.avvisiConsole = avvisiConsole;

  const sandbox = {
    console: consoleFinto,
    document: documento,
    localStorage,
    location: {
      protocol: opzioni.protocollo || "https:",
      href: "https://quaderno.test/",
      pathname: "/"
    },
    navigator: {
      language: opzioni.linguaBrowser || "it-IT",
      languages: [opzioni.linguaBrowser || "it-IT"],
      clipboard: { writeText() { return Promise.resolve(); } }
    },
    speechSynthesis: sintesi,
    SpeechSynthesisUtterance: function (t) { this.text = String(t); },
    Audio: function (src) { this.src = src; this.play = function () { return Promise.resolve(); }; },
    matchMedia: function () {
      return { matches: false, addEventListener() {}, removeEventListener() {}, addListener() {} };
    },
    scrollTo() {},
    scrollY: 0,
    addEventListener() {},
    removeEventListener() {},
    setTimeout(fn, ms) {
      const id = ++timerId;
      timers.push({ id, fn, ms: ms || 0, annullato: false });
      return id;
    },
    clearTimeout(id) {
      const t = timers.find(function (x) { return x.id === id; });
      if (t) t.annullato = true;
    },
    setInterval(fn, ms) {
      const id = ++timerId;
      timers.push({ id, fn, ms: ms || 0, annullato: false });
      return id;
    },
    clearInterval(id) {
      const t = timers.find(function (x) { return x.id === id; });
      if (t) t.annullato = true;
    },
    fetch: fetchFinto,
    alert(m) { avvisi.push(String(m)); },
    confirm(m) {
      avvisi.push(String(m));
      return opzioni.conferma ? !!opzioni.conferma(m) : true;
    },
    prompt() { return null; },
    URL: { createObjectURL() { return "blob:finto"; }, revokeObjectURL() {} },
    Blob: function (parti, opz) {
      this.parti = parti || [];
      this.type = opz && opz.type;
      this.testo = this.parti.join("");
    },
    FileReader: function () {
      const self = this;
      this.readAsText = function (blob) {
        Promise.resolve().then(function () {
          if (self.onload) self.onload({ target: { result: String((blob && blob.testo) || "") } });
        });
      };
    },
    indexedDB: opzioni.indexedDB ? creaIndexedDB() : undefined
  };
  if (opzioni.oggi) sandbox.Date = creaDataFinta(opzioni.oggi);

  sandbox.window = sandbox;
  sandbox.self = sandbox;

  const contesto = vm.createContext(sandbox);
  ambiente.contesto = contesto;
  ambiente.finestra = sandbox;
  Object.defineProperty(ambiente, "Q", { get() { return sandbox.Q; } });

  ambiente.timerEsegui = function (quanti) {
    const lista = timers.splice(0, quanti || timers.length);
    lista.forEach(function (t) { if (!t.annullato) t.fn(); });
  };
  ambiente.data = function (iso) { sandbox.Date = creaDataFinta(iso); };

  ambiente.esegui = function (file) {
    const codice = fs.readFileSync(file, "utf8");
    vm.runInContext(codice, contesto, { filename: file });
  };
  ambiente.eseguiRel = function (rel) { ambiente.esegui(path.join(RADICE, rel)); };

  /* The file:// path of storage.js loads lessons through <script>:
     honour that by reading and running the file, then firing onload. */
  documento._scriptAggiunto = function (el) {
    if (!opzioni.scriptDaDisco || el._caricato) return;
    el._caricato = true;
    Promise.resolve().then(function () {
      const file = risolvi(el.src);
      if (file && fs.existsSync(file)) {
        try {
          ambiente.esegui(file);
        } catch (e) {
          if (typeof el.onerror === "function") el.onerror(e);
          return;
        }
        if (typeof el.onload === "function") el.onload();
      } else if (typeof el.onerror === "function") {
        el.onerror(new Error("missing script " + el.src));
      }
    });
  };

  ambiente.attendi = function (cond, giri) {
    giri = giri || 200;
    let i = 0;
    function passo() {
      if (!cond || cond()) return Promise.resolve(true);
      if (i++ >= giri) return Promise.resolve(cond());
      return new Promise(function (r) { setImmediate(r); }).then(passo);
    }
    return passo();
  };

  /* Let pending promise chains (fetch, IndexedDB callbacks) run. */
  ambiente.gira = function (giri) {
    giri = giri || 5;
    let p = Promise.resolve();
    for (let i = 0; i < giri; i++) {
      p = p.then(function () { return new Promise(function (r) { setImmediate(r); }); });
    }
    return p;
  };

  /* Open a notebook: run its scripts in index.html order, then wait
     for the asynchronous boot to reach Q.vai. */
  ambiente.apriQuaderno = function (id) {
    const dir = path.join(RADICE, "notebooks", id);
    ambiente.dir = dir;
    ambiente.lingua = id;
    const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");

    ["nav", "app", "notifiche", "tema-scelta"].forEach(function (nome) {
      const el = documento.createElement(nome === "app" ? "main" : "div");
      el.id = nome;
    });
    const link = html.match(/<link[^>]*id="tema-css"[^>]*href="([^"]+)"/);
    if (link) {
      const el = documento.createElement("link");
      el.rel = "stylesheet";
      el.setAttribute("href", link[1]);
      el.id = "tema-css";
      documento.head.appendChild(el);
    }

    const srcRe = /<script\s+src="([^"]+)"/g;
    let m;
    while ((m = srcRe.exec(html))) {
      const src = m[1].split("?")[0];
      if (/^https?:/.test(src)) continue;
      ambiente.esegui(path.resolve(dir, src));
    }

    const Q = sandbox.Q;
    const vai = Q.vai;
    Q.vai = function () {
      ambiente.pronto = true;
      return vai.apply(this, arguments);
    };
    return ambiente;
  };

  ambiente.attendiBoot = function () {
    return ambiente.attendi(function () { return ambiente.pronto; });
  };

  return ambiente;
}

module.exports = { RADICE, creaAmbiente, sezione, prova, riepilogo };
