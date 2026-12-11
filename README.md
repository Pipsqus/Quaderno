# Quaderno

Working repo for **Quaderno**, an offline Italian study app that pairs with an AI tutor.

It's a plain static website: real files, no build step, no packaging. Download or clone
the repo and open **index.html** in a browser — it works offline in any modern browser.
(To use it from any device, host the folder anywhere static: GitHub Pages, Netlify Drop, …)

- `index.html` — the app page
- `app/` — everything the page loads: `js/` (roadmap data, spaced-repetition engine, tutor-block parser, storage, verb tables, interface), `style.css` and `styles/` (the four themes; oliva is the default), `icon.svg`
- `lezioni/` — lesson files (`lezione-NN.js`); new lessons from the tutor also arrive by drag-and-drop
- `installa-voce.sh` — one-shot installer for the local Piper TTS voice (see below)
- `README.txt` — manuale in italiano
- `_headers` — security headers for static hosts (CSP and friends)

## Security model

Lesson files are **data capsules**: the lesson travels as JSON inside a single
string literal (`window.LEZIONI.push("…")`), so a lesson file cannot contain
executable code by construction. On `http(s)` — including any static host —
files are read with `fetch` and parsed strictly: **lesson code is never
executed**. (Only on `file://`, where browsers block `fetch` of local files,
does the legacy `<script>` loading remain, since there it is the only way to
read a local file.)

- Anything that is not exactly the capsule format is **rejected whole** —
  dragged-in files are never run and never repaired.
- Backup imports are validated field-by-field (`Q.lezionePura`); a backup with
  unexpected fields (e.g. a smuggled `html` flag) is refused with the reasons.
- `_headers` pins a CSP: script/style sources to the site itself, network
  access only to the Wikimedia APIs used by the audio and word-of-the-day
  features.

## Voce (text to speech)

The 🔊 buttons speak through the browser's speech synthesis. On Linux that means
**Speech Dispatcher**, whose stock voices are poor — so Quaderno works best with a
local **Piper** voice. One command sets everything up (Debian/Ubuntu, needs sudo):

```bash
./installa-voce.sh
```

It installs `piper-tts` via pipx, downloads the Italian voices
(`it_IT-riccardo-x_low`, `it_IT-serena-high`, `it_IT-paola-medium`) into
`~/.local/share/piper-voices/`, writes the Speech Dispatcher module
(`/etc/speech-dispatcher/modules/piper-generic.conf`), registers it and makes it
the **default** module — Firefox only lists voices of the default module, so this
step is what makes the voices appear in Strumenti. Then it restarts
`speech-dispatcher.socket` and speaks a test line. Restart Firefox completely
(`killall firefox`) and pick the voice in Strumenti ("Automatica" prefers the best
one installed).

Notes:

- To add a voice: find its name with
  `~/.local/share/pipx/venvs/piper-tts/bin/python3 -m piper.download_voices`,
  add a `SLOT:voice-name` entry to the `VOCI` list at the top of the script
  (slots: `MALE1..MALE3`, `FEMALE1..FEMALE3`), and rerun it.
- If the audio dies after a few quick 🔊 clicks (each one spawns a fresh piper
  process, and canceling mid-synthesis can wedge the module): run
  `./installa-voce.sh ripara`, then restart Firefox.
- Single words additionally use real human recordings from Wikimedia Commons
  when available; Piper covers everything else, fully offline.
- Chromium loads Speech Dispatcher voices from all modules; Firefox only from the
  default one — that's why the script sets the default instead of just adding the
  module (see [Firefox bug 1907786](https://bugzilla.mozilla.org/show_bug.cgi?id=1907786)).

Each round of changes lands as direct edits to these files.
