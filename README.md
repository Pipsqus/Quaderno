# Quaderno / Notizbuch

A study app that pairs with an AI tutor. Open it in a browser, learn a language. No build, no install.

## Run

Open `index.html` (choose a language) or go straight to `notebooks/it/index.html` (Italian) or `notebooks/de/index.html` (German). Any static host works (Cloudflare Pages, functions included), or just open the file from disk.

## Voices

Text-to-speech is offline, via [Piper](https://github.com/rhasspy/piper):

```sh
./voices-setup.sh --it    # Italian voices (Quaderno)
./voices-setup.sh --de    # German voices (Notizbuch)
./voices-setup.sh --de ripara   # unstick it
```

## Layout

```
index.html        landing page: pick a notebook
notebooks/        one folder per language; a new language is a new folder here
  it/  de/        the language pack (words, roadmap, dictionary), the page, example capsules
core/             the single engine: app, parser, srs, storage, themes, book, base.css
themes/           palette files, shared by all notebooks
fonts/            shared fonts
functions/        Cloudflare Pages functions (DWDS proxy)
tools/            parita.js (parity guard), the harnesses (test-*.js, verifica-*.js) and anteprima-ascii.sh for sketching art
```

## Security

Lesson files are data capsules — JSON inside a single string literal — so a lesson file cannot contain executable code by construction. Imports are strict (reject, never clean); backups are whitelisted; the CSP lives in `_headers`.
