#!/bin/sh
# voices-setup.sh — install a Piper voice for the app's speaker.
# Piper is a small offline text-to-speech engine; this script installs it,
# downloads one language's voices and wires them into Speech Dispatcher,
# so Firefox lists them in the app (Strumenti > La voce).
#
# Usage:   ./voices-setup.sh --it        install the Italian voices
#          ./voices-setup.sh --de       install the German voices
#          ./voices-setup.sh --it ripara   repair when the voice gets stuck
# Tested on Debian 13 and Ubuntu 24.04; needs sudo for system files.

set -u

LINGUA="it"
AZIONE="installa"
for arg in "$@"; do
  case "$arg" in
    --it|-i) LINGUA="it" ;;
    --de|-d) LINGUA="de" ;;
    ripara|repair) AZIONE="ripara" ;;
    *) echo "Unknown argument: $arg (use --it or --de)"; exit 1 ;;
  esac
done

if [ "$LINGUA" = "it" ]; then
  VOCI="MALE1:it_IT-riccardo-x_low FEMALE1:it_IT-serena-high FEMALE2:it_IT-paola-medium"
  CODICE="it"; LOCALE="it_IT"; SALUTA="La voce è pronta. Benvenuto nel Quaderno."
else
  VOCI="MALE1:de_DE-thorsten-high FEMALE1:de_DE-eva_k-x_low FEMALE2:de_DE-ramona-low"
  CODICE="de"; LOCALE="de_DE"; SALUTA="Die Stimme ist bereit. Willkommen im Notizbuch."
fi

DIR_VOCI="$HOME/.local/share/piper-voices"
CONF_MODULI="/etc/speech-dispatcher/modules/piper-generic.conf"
CONF_PRINC="/etc/speech-dispatcher/speechd.conf"
DEFAULT="${VOCI%% *}"; DEFAULT="${DEFAULT#*:}"

say() { printf '%s\n' "$*"; }

# The module config, identical for install and repair: every change to the
# GenericExecuteSynth line always reaches the daemon. The app speaks plain
# text on the command line ($DATA).
scrivi_modulo() {
  {
    echo 'GenericExecuteSynth "$HOME/.local/bin/piper -m $HOME/.local/share/piper-voices/$VOICE.onnx -f - -- '"'"'$DATA'"'"' | paplay"'
    echo ""
    echo "GenericLanguage \"$CODICE\" \"$LOCALE\" \"utf-8\""
    echo 'GenericDefaultCharset "utf-8"'
    echo ""
    for voce in $VOCI; do
      slot="${voce%%:*}"
      nome="${voce#*:}"
      [ -f "$DIR_VOCI/$nome.onnx" ] && echo "AddVoice \"$CODICE\" \"$slot\" \"$nome\""
    done
    echo ""
    echo "DefaultVoice \"$DEFAULT\""
  } | sudo tee "$CONF_MODULI" > /dev/null
}

# ---------- repair mode ----------
# When the voice gets stuck (no audio after a few clicks): leftover
# piper/paplay processes block the module, speechd skips piper on restart
# and Firefox falls back to the wrong voices. This unsticks it.
if [ "$AZIONE" = "ripara" ]; then
  [ -f "$CONF_PRINC" ] || { say "Cannot find $CONF_PRINC: run ./voices-setup.sh --$LINGUA first."; exit 1; }
  say "Killing stuck piper and paplay processes..."
  pkill -9 -x piper 2>/dev/null || true
  pkill -9 -x paplay 2>/dev/null || true
  say "Rewriting $CONF_MODULI..."
  scrivi_modulo
  sudo sed -i -e '/^AddModule "piper-generic"/d' "$CONF_PRINC"
  echo 'AddModule "piper-generic" "sd_generic" "piper-generic.conf"' | sudo tee -a "$CONF_PRINC" > /dev/null
  grep -q '^DefaultModule "piper-generic"' "$CONF_PRINC" \
    || { sudo sed -i -e 's/^DefaultModule/# DefaultModule/' "$CONF_PRINC" \
         && echo 'DefaultModule "piper-generic"' | sudo tee -a "$CONF_PRINC" > /dev/null; }
  systemctl --user restart speech-dispatcher.socket 2>/dev/null \
    || systemctl --user restart speech-dispatcher.service 2>/dev/null || true
  sleep 1
  if spd-say -o piper-generic -y "$DEFAULT" "$SALUTA"; then
    say "Done. Restart Firefox completely: killall firefox"
  else
    say "Not yet: check journalctl --user -u speech-dispatcher"
  fi
  exit 0
fi

# ---------- 1. piper and Speech Dispatcher ----------
# Everything needed belongs here, even with a piper binary already present:
# without piper-tts' pip module no voice comes from the catalog, and without
# the speech-dispatcher package Firefox sees no voices at all.
if command -v apt >/dev/null 2>&1; then
  say "Checking system packages (pipx, pulseaudio-utils, speech-dispatcher)..."
  sudo apt update
  sudo apt install -y pipx pulseaudio-utils speech-dispatcher
else
  say "Note: no apt: provide pipx, pulseaudio-utils and speech-dispatcher yourself."
fi
if [ -x "$HOME/.local/bin/piper" ]; then
  say "Piper is already installed."
fi
pipx ensurepath 2>/dev/null || true
pipx install piper-tts 2>/dev/null || true
PIPER="$HOME/.local/bin/piper"
[ -x "$PIPER" ] || { say "ERROR: piper is not at ~/.local/bin/piper"; exit 1; }

# piper-tts' Python: newer pipx homes in ~/.local/pipx, older in
# ~/.local/share/pipx, some elsewhere.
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
  say "This Python lacks the piper module: reinstalling piper-tts via pipx."
  pipx install --force piper-tts 2>/dev/null || true
  PYPIPER=$(finde_pypiper || true)
  if [ -z "$PYPIPER" ]; then
    say "WARNING: still missing: the voices cannot be downloaded."
    PYPIPER=python3
  fi
fi

# ---------- 2. the voices ----------
mkdir -p "$DIR_VOCI"
for voce in $VOCI; do
  nome="${voce#*:}"
  if [ -f "$DIR_VOCI/$nome.onnx" ] && [ -f "$DIR_VOCI/$nome.onnx.json" ]; then
    say "Voice already present: $nome"
  else
    say "Downloading voice: $nome"
    "$PYPIPER" -m piper.download_voices "$nome" --data-dir "$DIR_VOCI" \
      || say "WARNING: $nome was not downloaded; check the name in the catalog."
  fi
done

# ---------- 3. piper alone, a quick test ----------
if "$PIPER" -m "$DIR_VOCI/$DEFAULT.onnx" -f /tmp/voce-prova.wav -- "Voice test." >/dev/null 2>&1 \
   && [ -s /tmp/voce-prova.wav ]; then
  paplay /tmp/voce-prova.wav 2>/dev/null || aplay /tmp/voce-prova.wav 2>/dev/null || true
  rm -f /tmp/voce-prova.wav
  say "Piper speaks."
else
  say "WARNING: the piper test failed; continuing anyway."
fi

# ---------- 4. the module for Speech Dispatcher ----------
say "Writing $CONF_MODULI..."
scrivi_modulo

# ---------- 5. registration and default ----------
# Rewritten from scratch: a corrupted line does not survive.
sudo sed -i -e '/^AddModule "piper-generic"/d' "$CONF_PRINC"
echo 'AddModule "piper-generic" "sd_generic" "piper-generic.conf"' | sudo tee -a "$CONF_PRINC" > /dev/null

# Firefox only lists the voices of the default module: piper becomes it,
# and previous DefaultModule lines get commented out.
sudo sed -i -e 's/^DefaultModule/# DefaultModule/' "$CONF_PRINC"
echo 'DefaultModule "piper-generic"' | sudo tee -a "$CONF_PRINC" > /dev/null

# ---------- 6. restart and final test ----------
if ! command -v speech-dispatcher >/dev/null 2>&1; then
  say "WARNING: speech-dispatcher is not installed: 'sudo apt install speech-dispatcher' and run again."
fi
systemctl --user enable --now speech-dispatcher.socket >/dev/null 2>&1 || true
if ! systemctl --user restart speech-dispatcher.socket 2>/dev/null \
   && ! systemctl --user restart speech-dispatcher.service 2>/dev/null; then
  say "No systemd service for the voice: the daemon starts on demand by itself."
  speech-dispatcher -d >/dev/null 2>&1 || true
fi
sleep 1
say "Final test..."
if spd-say -o piper-generic -y "$DEFAULT" "$SALUTA"; then
  say "All set: close Firefox completely (killall firefox) and reopen it,"
  say "then pick the voice in the app, Strumenti > La voce."
else
  say "WARNING: the spd-say test failed; check journalctl --user -u speech-dispatcher,"
  say "or start 'speech-dispatcher' once by hand in a terminal: it will say what it lacks."
fi
