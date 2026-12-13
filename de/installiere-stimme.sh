#!/bin/sh
# Installiert die deutsche Stimme von Piper für das Notizbuch: die
# Engine, die Stimmen und die Verbindung mit Speech Dispatcher, so
# dass auch Firefox sie im Menü von Werkzeuge sieht.
#
# Gebrauch:  ./installiere-stimme.sh            installiert alles
#            ./installiere-stimme.sh ripara     blockiert die Stimme frei
# Getestet auf Debian 13 und Ubuntu 24.04; sudo für Systemdateien nötig.

set -u


# slot:voci — per aggiungerne altre: scarica il nome giusto dal catalogo
# (`~/.local/share/pipx/venvs/piper-tts/bin/python3 -m piper.download_voices`
# senza argomenti lo elenca) e aggiungi una riga qui, con uno slot libero
# (MALE1..MALE3, FEMALE1..FEMALE3).
VOCI="MALE1:de_DE-thorsten-high FEMALE1:de_DE-eva_k-x_low FEMALE2:de_DE-ramona-low"
DIR_VOCI="$HOME/.local/share/piper-voices"
CONF_MODULI="/etc/speech-dispatcher/modules/piper-generic.conf"
CONF_PRINC="/etc/speech-dispatcher/speechd.conf"
DEFAULT="${VOCI%% *}"          # MALE1:de_DE-thorsten-high
DEFAULT="${DEFAULT#*:}"        # de_DE-thorsten-high

say() { printf '%s\n' "$*"; }

# La configurazione del modulo, uguale per installa e ripara: così ogni
# modifica alla riga GenericExecuteSynth arriva comunque al demone.
# Il testo va a piper sulla riga di comando ($DATA): l'applica parlano
# solo ASCII, e le lettere accentate dal terminale restano l'unico
# caso in cui questo speech-dispatcher si incastra.
scrivi_modulo() {
  {
    echo 'GenericExecuteSynth "$HOME/.local/bin/piper -m $HOME/.local/share/piper-voices/$VOICE.onnx -f - -- '"'"'$DATA'"'"' | paplay"'
    echo ""
    echo 'GenericLanguage "de" "de_DE" "utf-8"'
    echo 'GenericDefaultCharset "utf-8"'
    echo ""
    for voce in $VOCI; do
      slot="${voce%%:*}"
      nome="${voce#*:}"
      [ -f "$DIR_VOCI/$nome.onnx" ] && echo "AddVoice \"de\" \"$slot\" \"$nome\""
    done
    echo ""
    echo "DefaultVoice \"$DEFAULT\""
  } | sudo tee "$CONF_MODULI" > /dev/null
}

# ---------- modalità ripara ----------
# Se il piffero si pianta (niente audio dopo qualche click): i processi
# piper/paplay rimasti appesi bloccano il modulo, e al riavvio speechd
# salta piper e Firefox riprende le voci sbagliate. Qui si sblocca.
if [ "${1:-}" = "ripara" ]; then
  [ -f "$CONF_PRINC" ] || { say "Non trovo $CONF_PRINC: lancia prima ./installa-voce.sh"; exit 1; }
  say "Ammazzo i processi piper e paplay appesi..."
  pkill -9 -x piper 2>/dev/null || true
  pkill -9 -x paplay 2>/dev/null || true
  say "Riscrivo $CONF_MODULI..."
  scrivi_modulo
  sudo sed -i -e '/^AddModule "piper-generic"/d' "$CONF_PRINC"
  echo 'AddModule "piper-generic" "sd_generic" "piper-generic.conf"' | sudo tee -a "$CONF_PRINC" > /dev/null
  grep -q '^DefaultModule "piper-generic"' "$CONF_PRINC" \
    || { sudo sed -i -e 's/^DefaultModule/# DefaultModule/' "$CONF_PRINC" \
         && echo 'DefaultModule "piper-generic"' | sudo tee -a "$CONF_PRINC" > /dev/null; }
  systemctl --user restart speech-dispatcher.socket 2>/dev/null \
    || systemctl --user restart speech-dispatcher.service 2>/dev/null || true
  sleep 1
  if spd-say -o piper-generic -y "$DEFAULT" "Repariert."; then
    say "A posto. Riavvia Firefox del tutto: killall firefox"
  else
    say "Non ancora: guarda journalctl --user -u speech-dispatcher"
  fi
  exit 0
fi

# ---------- 1. piper und Speech Dispatcher ----------
# Alles Nötige gehört hierher, auch wenn ein piper-Binary schon da
# ist: ohne das pip-Modul von piper-tts kommt keine Stimme aus dem
# Katalog, und ohne das Paket speech-dispatcher fehlt der Dienst,
# über den Firefox die Stimmen sieht.
if command -v apt >/dev/null 2>&1; then
  say "Prüfe die Systempakete (pipx, pulseaudio-utils, speech-dispatcher)..."
  sudo apt update
  sudo apt install -y pipx pulseaudio-utils speech-dispatcher
else
  say "Hinweis: kein apt: sorge selbst für pipx, pulseaudio-utils und speech-dispatcher."
fi
if [ -x "$HOME/.local/bin/piper" ]; then
  say "Piper ist schon da."
fi
pipx ensurepath 2>/dev/null || true
pipx install piper-tts 2>/dev/null || true
PIPER="$HOME/.local/bin/piper"
[ -x "$PIPER" ] || { say "ERRORE: piper non risulta in ~/.local/bin/piper"; exit 1; }

# Das Python von piper-tts: neuere pipx-Arten wohnen in
# ~/.local/pipx, ältere in ~/.local/share/pipx, manche woanders.
finde_pypiper() {
  local basis
  for basis in "$HOME/.local/pipx" "$HOME/.local/share/pipx"; do
    if [ -x "$basis/venvs/piper-tts/bin/python3" ]; then
      printf '%s\n' "$basis/venvs/piper-tts/bin/python3"
      return 0
    fi
  done
  basis=$(pipx environment 2>/dev/null | sed -n 's/^PIPX_HOME=//p' | tail -1)
  if [ -n "$basis" ] && [ -x "$basis/venvs/piper-tts/bin/python3" ]; then
    printf '%s\n' "$basis/venvs/piper-tts/bin/python3"
    return 0
  fi
  return 1
}

PYPIPER=$(finde_pypiper || true)
[ -n "$PYPIPER" ] || PYPIPER=python3
if ! "$PYPIPER" -m piper.download_voices --help >/dev/null 2>&1; then
  say "Das Modul piper fehlt diesem Python: piper-tts kommt über pipx neu."
  pipx install --force piper-tts 2>/dev/null || true
  PYPIPER=$(finde_pypiper || true)
  if [ -z "$PYPIPER" ]; then
    say "ACHTUNG: auch danach fehlt das Modul: die Stimmen können nicht geladen werden."
    PYPIPER=python3
  fi
fi

# ---------- 2. le voci ----------
mkdir -p "$DIR_VOCI"
for voce in $VOCI; do
  nome="${voce#*:}"
  if [ -f "$DIR_VOCI/$nome.onnx" ] && [ -f "$DIR_VOCI/$nome.onnx.json" ]; then
    say "Voce già presente: $nome"
  else
    say "Scarico la voce: $nome"
    "$PYPIPER" -m piper.download_voices "$nome" --data-dir "$DIR_VOCI" \
      || say "ATTENZIONE: $nome non è stata scaricata; controlla il nome nel catalogo."
  fi
done

# ---------- 3. prova di piper da solo ----------
if "$PIPER" -m "$DIR_VOCI/$DEFAULT.onnx" -f /tmp/quaderno-prova.wav -- "Prova della voce." >/dev/null 2>&1 \
   && [ -s /tmp/quaderno-prova.wav ]; then
  paplay /tmp/quaderno-prova.wav 2>/dev/null || aplay /tmp/quaderno-prova.wav 2>/dev/null || true
  rm -f /tmp/quaderno-prova.wav
  say "Piper parla."
else
  say "ATTENZIONE: la prova di piper non è riuscita; continuo comunque."
fi

# ---------- 4. il modulo per Speech Dispatcher ----------
say "Scrivo $CONF_MODULI..."
scrivi_modulo

# ---------- 5. registrazione e predefinito ----------
# Si riscrive da zero: una riga corrotta non sopravvive.
sudo sed -i -e '/^AddModule "piper-generic"/d' "$CONF_PRINC"
echo 'AddModule "piper-generic" "sd_generic" "piper-generic.conf"' | sudo tee -a "$CONF_PRINC" > /dev/null

# Firefox elenca solo le voci del modulo predefinito: piper lo diventa,
# e le righe DefaultModule precedenti vengono commentate.
sudo sed -i -e 's/^DefaultModule/# DefaultModule/' "$CONF_PRINC"
echo 'DefaultModule "piper-generic"' | sudo tee -a "$CONF_PRINC" > /dev/null

# ---------- 6. riavvio e prova ----------
if ! command -v speech-dispatcher >/dev/null 2>&1; then
  say "ACHTUNG: speech-dispatcher ist nicht installiert: 'sudo apt install speech-dispatcher' und noch einmal laufen lassen."
fi
systemctl --user enable --now speech-dispatcher.socket >/dev/null 2>&1 || true
if ! systemctl --user restart speech-dispatcher.socket 2>/dev/null \
   && ! systemctl --user restart speech-dispatcher.service 2>/dev/null; then
  say "Kein systemd-Dienst für die Stimme: der Dämon startet bei Bedarf von selbst."
  speech-dispatcher -d >/dev/null 2>&1 || true
fi
sleep 1
say "Prova finale..."
if spd-say -o piper-generic -y "$DEFAULT" "La voce è pronta. Benvenuto nel Quaderno."; then
  say "Tutto a posto: chiudi Firefox del tutto (killall firefox) e riaprilo,"
  say "poi trovi le voci nel menu di Strumenti del Quaderno."
else
  say "ATTENZIONE: la prova con spd-say non è riuscita; guarda journalctl --user -u speech-dispatcher,"
  say "oder starte 'speech-dispatcher' einmal von Hand im Terminal: er sagt dann selbst, was ihm fehlt."
fi
