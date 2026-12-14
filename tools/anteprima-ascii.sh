#!/bin/bash
# ============================================================
# anteprima-ascii.sh: guarda un disegno prima di incollarlo.
# Rende un file .svg (o ogni SVG dentro un .css) come immagine
# ASCII, con le proporzioni giuste per un terminale.
# Serve solo a chi disegna: l'app non usa questo strumento.
#
# Uso: tools/anteprima-ascii.sh <file.svg|file.css> [larghezza] [scuro]
#   larghezza  colonne di caratteri (default 46)
#   scuro      fondo nero invece che bianco (per il gesso, le stelle…)
# Richiede: inkscape, imagemagick (convert/identify).
# ============================================================
set -euo pipefail

file="${1:?uso: anteprima-ascii.sh <file.svg|file.css> [larghezza] [scuro]}"
larghezza="${2:-46}"
fondo="${3:-chiaro}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

command -v inkscape >/dev/null || { echo "manca inkscape" >&2; exit 1; }
command -v convert >/dev/null || { echo "manca imagemagick" >&2; exit 1; }

mostra() { # $1 = svg, $2 = etichetta
  local svg="$1" etichetta="${2:-}"
  local sfondo="-background white"
  [ "$fondo" = "scuro" ] && sfondo="-background black"
  if ! inkscape "$svg" --export-type=png --export-filename="$tmp/a.png" -w 600 >/dev/null 2>&1; then
    echo "  (inkscape non ha reso $etichetta)"; return
  fi
  local dim w h altezza
  dim="$(identify -format '%w %h' "$tmp/a.png")"
  w="${dim%% *}"; h="${dim##* }"
  # un carattere di terminale è circa alto il doppio che largo
  altezza="$(awk -v h="$h" -v w="$w" -v W="$larghezza" 'BEGIN { v=int(h*W/w/2+0.5); if (v<1) v=1; print v }')"
  echo "--- $etichetta (${larghezza}x${altezza}) ---"
  convert "$tmp/a.png" $sfondo -flatten -resize "${larghezza}x${altezza}!" -colorspace Gray -compress none pgm:- \
    | awk 'NR>3 { for (i=1;i<=NF;i++) { v=$i; c=" .:-=+*#%@"; k=int((255-v)/25.6)+1; if (k>9) k=9; if (k<0) k=0; printf "%s", substr(c,k+1,1) } print "" }'
}

if [[ "$file" == *.css ]]; then
  n=0
  while read -r uri; do
    n=$((n+1))
    printf '%s' "${uri#data:image/svg+xml,}" \
      | sed 's/%23/#/g; s/%3C/</g; s/%3E/>/g; s/%22/"/g' > "$tmp/motivo$n.svg"
    mostra "$tmp/motivo$n.svg" "$(basename "$file") motivo $n"
  done < <(grep -o 'data:image/svg+xml,[^"]*' "$file")
  [ "$n" -gt 0 ] || { echo "nessun disegno dentro $file" >&2; exit 1; }
else
  mostra "$file" "$(basename "$file")"
fi
