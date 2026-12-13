# Quaderno · Notizbuch — monorepo

One codebase, two language apps. **Quaderno** (Italian) and **Notizbuch** (German)
are the same study app that pairs with an AI tutor, sharing a single engine and
dividing only what truly differs per language.

Still a plain static website: real files, no build step, no packaging. Host the
folder anywhere static (Cloudflare Pages does it, functions included) or open
`notebooks/it/index.html` / `notebooks/de/index.html` straight from disk.

## Layout

```
index.html        landing page: choose a language
notebooks/        one folder per language edition — a new language is a new folder here
  it/             Quaderno — the Italian app
    index.html    the app page (loads the engine from ../../core)
    app/js/       language pack: lingua, roadmap, lessico, verbi, falsi amici
    esempi/       demo lesson capsules
    lezioni/      lesson capsules (lezione-NN.js)
    README.txt    manuale in italiano
  de/             Notizbuch — the German app
    index.html    the app page (loads the dizionario + the engine from ../../core)
    app/js/       language pack: lingua, dizionario (the Q.T dictionary),
                  roadmap, lessico, verbi, falsi
    beispiele/    Beispiellektionen (beispiel-NN.js)
    lektionen/    Lektionskapseln (lektion-NN.js)
core/             the engine + shared infrastructure, one copy for every language
  js/app.js       the whole interface: views, exercises, tutor block, Scopri (with
                  the DWDS route), the seasons (snow, leaves, Bretzel, Christmas);
                  every user-facing string is wrapped in Q.T(key) — the key IS the
                  Italian phrase, a language's dizionario re-clothes it
  js/temi.js      the central theme registry (a `lingue` field decides where a theme shows)
  js/libro.js     the book mechanics of the Percorso/Lernpfad (cover, pages, ribbons)
  js/parser.js    lesson-block parser
  js/srs.js       spaced repetition
  js/storage.js   capsules, backups, IndexedDB mirror
                  (parser/srs/storage take their words and names from Q.LINGUA,
                   the language patent that each pack carries in app/js/lingua.js)
  css/base-it.css / base-de.css   shared page structure + fallback palette
themes/           every theme as a tiny palette file (+ its own extra rules)
fonts/          shared OFL fonts, plus schriften.css (the single @font-face list,
                referenced by absolute /fonts/ paths)
functions/      Cloudflare Pages functions (DWDS proxy for the German Scopri)
tools/parita.js the parity guard — run `node tools/parita.js` after every change
_headers        security headers (CSP covers both languages' sources)
_redirects      old URLs (/it/…, /de/…, pre-monorepo roots) → /notebooks/…, so pinned tabs keep working
```

## How the languages work

The engine speaks Italian as its **source language**: every string in `core/`
is Italian, and `Q.T(key)` returns a translation from `Q.DIZIONARIO` when a
language pack provides one, falling back to the key itself. So the Italian app
needs no dictionary at all, and a new language is just a new folder of content
packs — no engine changes.

Both editions run the **same single engine**: there is no per-language app.js
and no name bridge anymore. `it` and `de` differ only in their packs, their
index.html and their base CSS.

## Parity

`node tools/parita.js` verifies the structure: syntax of every JS file, that the
engine lives only in `core/` and that each language hooks it correctly, shared
fonts, redirects and headers. It exits non-zero on drift. Run it (plus the test
harnesses) after every change — divergence between the languages is a build
failure, not a surprise discovered months later.

## Phase 2 (done) and next

Phase 2 unified the engine: parser, srs and storage moved to `core/` first,
then the archivist, then the whole app with the `Q.T` dictionary layer. The
Scopri extras (DWDS proxy + word history), the seasons and the tutor lists now
live in the engine, driven by each language's patent (`Q.LINGUA`).

Next: the **full sweep** — trim each notebook folder down to just its pack,
its index and its capsules.

The DWDS proxy (`functions/dwds`) serves `/dwds/…` from the site root; any
future language pack that needs a server-side mediator adds a sibling there.

## Security model

Unchanged: lesson files are **data capsules** — JSON inside a single string
literal (`window.LEZIONI.push("…")`), so a lesson file cannot contain executable
code by construction. Imports are strict (reject, never clean); backups are
whitelisted; the CSP lives in `_headers` and covers both languages' network
sources.
