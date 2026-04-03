#!/bin/bash
# Transcribe voice using Mac's whisper
# Usage: ./dbot-transcribe.sh <audio_file>

AUDIO_FILE="$1"

if [ -z "$AUDIO_FILE" ]; then
    # Default to latest incoming
    AUDIO_FILE="/Users/penny/Documents/DBOT-Vault/05-Tasks/Voice/incoming-voice.ogg"
fi

# Expand path
AUDIO_EXPANDED=$(eval echo "$AUDIO_FILE")

# SSH to Mac and run whisper
ssh -o StrictHostKeyChecking=no penny@host.docker.internal "export PATH=/opt/homebrew/bin:\$PATH && whisper '$AUDIO_EXPANDED' --language English --fp16 False" 2>&1 | grep -v "UserWarning\|warnings.warn"
