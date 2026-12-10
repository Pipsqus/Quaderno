#!/bin/sh
# Installa la voce di Piper per il Quaderno: il motore, le voci italiane
# e il collegamento con Speech Dispatcher, così Firefox le vede nel menu
# di Strumenti (Firefox legge solo il modulo predefinito, quindi piper
# diventa il modulo predefinito).
#
# Uso:  ./installa-voce.sh          installa tutto
#       ./installa-voce.sh ripara   sblocca la voce quando si pianta
# Provato su Debian 13 e Ubuntu 24.04; serve sudo per i file di sistema.

set -u


# slot:voci — per aggiungerne altre: scarica il nome giusto dal catalogo
# (`~/.local/share/pipx/venvs/piper-tts/bin/python3 -m piper.download_voices`
# senza argomenti lo elenca) e aggiungi una riga qui, con uno slot libero
# (MALE1..MALE3, FEMALE1..FEMALE3).
VOCI="MALE1:it_IT-riccardo-x_low FEMALE1:it_IT-serena-high FEMALE2:it_IT-paola-medium"
DIR_VOCI="$HOME/.local/share/piper-voices"
CONF_MODULI="/etc/speech-dispatcher/modules/piper-generic.conf"
CONF_PRINC="/etc/speech-dispatcher/speechd.conf"
DEFAULT="${VOCI%% *}"          # MALE1:it_IT-riccardo-x_low
DEFAULT="${DEFAULT#*:}"        # it_IT-riccardo-x_low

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
    echo 'GenericLanguage "it" "it_IT" "utf-8"'
    echo 'GenericDefaultCharset "utf-8"'
    echo ""
    for voce in $VOCI; do
      slot="${voce%%:*}"
      nome="${voce#*:}"
      [ -f "$DIR_VOCI/$nome.onnx" ] && echo "AddVoice \"it\" \"$slot\" \"$nome\""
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
  systemctl --user restart speech-dispatcher.socket
  sleep 1
  if spd-say -o piper-generic -y it_IT-riccardo-x_low "Riparata."; then
    say "A posto. Riavvia Firefox del tutto: killall firefox"
  else
    say "Non ancora: guarda journalctl --user -u speech-dispatcher"
  fi
  exit 0
fi

# ---------- 1. piper ----------
if [ -x "$HOME/.local/bin/piper" ]; then
  say "Piper è già installato."
else
  say "Installo pipx e piper-tts..."
  if command -v apt >/dev/null 2>&1; then
    sudo apt update && sudo apt install -y pipx pulseaudio-utils
  else
    say "ATTENZIONE: niente apt: installa pipx e pulseaudio-utils a mano e rilancia."
    exit 1
  fi
  pipx ensurepath
  pipx install piper-tts
fi
PIPER="$HOME/.local/bin/piper"
[ -x "$PIPER" ] || { say "ERRORE: piper non risulta in ~/.local/bin/piper"; exit 1; }

PYPIPER="$HOME/.local/share/pipx/venvs/piper-tts/bin/python3"
[ -x "$PYPIPER" ] || PYPIPER=python3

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
systemctl --user enable --now speech-dispatcher.socket >/dev/null 2>&1 || true
systemctl --user restart speech-dispatcher.socket
sleep 1
say "Prova finale..."
if spd-say -o piper-generic -y "$DEFAULT" "La voce è pronta. Benvenuto nel Quaderno."; then
  say "Tutto a posto: chiudi Firefox del tutto (killall firefox) e riaprilo,"
  say "poi trovi le voci nel menu di Strumenti del Quaderno."
else
  say "ATTENZIONE: la prova con spd-say non è riuscita; guarda journalctl --user -u speech-dispatcher"
fi
