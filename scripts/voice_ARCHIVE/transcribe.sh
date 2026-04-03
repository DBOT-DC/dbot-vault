#!/bin/bash
# Transcribe audio file using whisper
# Usage: ./transcribe.sh <audio_file>

AUDIO_FILE="$1"

if [ -z "$AUDIO_FILE" ]; then
    echo "Usage: ./transcribe.sh <audio_file.ogg>"
    exit 1
fi

if ! command -v whisper &> /dev/null; then
    echo "Error: whisper not installed. Run install-whisper-mac.sh first."
    exit 1
fi

# Convert to wav if needed and transcribe
whisper "$AUDIO_FILE" --language English --fp16 False 2>&1
