#!/bin/bash
# Run whisper on a file and output the result
# Usage: ./run-transcription.sh <audio_file>

AUDIO_FILE="$1"

if [ -z "$AUDIO_FILE" ]; then
    echo "Usage: ./run-transcription.sh <audio_file>"
    echo "Example: ./run-transcription.sh ~/Documents/DBOT-Vault/05-Tasks/Voice/incoming-voice.ogg"
    exit 1
fi

# Expand ~
AUDIO_FILE_EXPANDED=$(eval echo "$AUDIO_FILE")

echo "Transcribing: $AUDIO_FILE_EXPANDED"
echo "---"

# Run whisper
whisper "$AUDIO_FILE_EXPANDED" --language English --fp16 False

echo "---"
echo "Done!"
