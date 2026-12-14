# DESIGN.md

The visual system of Quaderno / Notizbuch. It records what exists; it is not a manual.

## Shape of the thing

- `core/` holds the engine and `core/css/base.css` holds every shared rule.
- `notebooks/<lingua>/` holds only what a language changes: its licence, roadmap, verbs, dictionary, page.
- `themes/` holds one CSS file per theme: the `:root` palette plus that theme's own rules. A theme never repeats a base rule.
- `Q.T()` translates Italian UI strings; code and attribute fragments never pass through it.

## Color roles

Every theme defines the full set: `--bg`, `--bg-soft`, `--card`, `--ink`, `--muted`, `--line`, `--accent`, `--accent-ink`, `--verde`, `--rosso`, `--blu`, `--flag`, `--font-titel`.

- `bg` / `bg-soft` / `card` are surfaces, darkest to lightest (or the reverse in light themes).
- `ink` is text, `muted` is secondary text, `line` is borders.
- `accent` is the theme's one voice; `accent-ink` is what sits on top of it (buttons).
- `verde` / `rosso` / `blu` are semantic (right, wrong, information) and belong to the theme, not to a shared default.
- `flag` is the national tricolour under the active tab.

Contrast target: **AA**. Text pairs at least 4.5:1, large display type at least 3:1. Every theme is measured against `bg`, `bg-soft` and `card`; there is no exception for light themes, which must stay warm and never glare.

## Type

- Title: `--font-titel`, one family per theme, from `fonts/` (Cinzel, Cormorant, EB Garamond, Caveat, Staatliches, Pirata One, UnifrakturMaguntia) or a system stack.
- Body and headings: `--schrift-t` / `--schrift-h`, falling back to Inter.
- Current scale: h1 `clamp(38px, 6vw, 50px)`, card h3 24px, body 17px, sub 15px, hints 12.5–14.5px, micro labels 11.5px.
- Rule for new work: nothing a person must read goes below 13px. Inter is the house body voice unless a theme deliberately says otherwise.

## Space, radius

- Spacing is a scale, not ad-hoc numbers: 2, 4, 6, 8, 10, 12, 14, 16, 18, 22, 28.
- Radius: cards 16px, flashcards 18px, buttons and inputs 13px, chips 10px.
- Measure: prose stops at 76ch (`card p`, `foglio p`, notices).

## The theme contract

A theme is a material, not a sticker sheet.

- **One signature, one ambient, one micro-detail.** The signature is what you remember (the slate plate, the kintsugi sheen, the Deco fan). The ambient is a background whisper. The micro-detail is one small reward (a rivet, a stitch, a moon for the dot).
- Material metaphors are welcome and may bend the anti-pattern rules: leather, slate, coal and gold, paper, water. Generic AI decoration is not: glass everywhere, centered radial halos, stripes as texture, glowing accents as the only idea, wax seals on stationery.
- The title dot may carry a drawing, but not in two neighbouring themes in the registry list.
- Motion is drift, sway, shimmer or fade: nothing that bounces, jumps or spins. Every animation has a `prefers-reduced-motion` fallback in the same file.
- There is no `<footer>` in the notebook pages: hang decoration on `body`, `header`, `nav`, `main`, `.card`, `.flashcard`.
- Light themes stay cream/linen, not white; dark themes keep text clearly above decoration.

## Drawing workflow

1. Sketch the motif as SVG in isolation.
2. `tools/anteprima-ascii.sh <file.svg|file.css> [width] [scuro]` and judge the silhouette in ASCII.
3. Embed it as a data URI (single quotes in the SVG, `#`, `<`, `>` percent-encoded).
4. Decode the embedded URI, render it, and compare it pixel-by-pixel with the source.
5. Only then commit.

## Checks

`node tools/parita.js` plus the harnesses (`tools/test-*.js`, `tools/verifica-*.js`). Parita guards the structure, the full theme variable set, that every embedded SVG decodes with real dimensions, and that animation respects reduced motion.
