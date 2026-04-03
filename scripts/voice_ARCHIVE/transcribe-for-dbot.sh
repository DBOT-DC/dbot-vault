#!/bin/bash
# Transcribe audio and save to file for DBOT to read
# Run this after receiving a voice message

AUDIO_FILE="$1"
OUTPUT_FILE="/Users/penny/Documents/DBOT-Vault/05-Tasks/Voice/last-transcript.txt"

if [ -z "$AUDIO_FILE" ]; then
    echo "Usage: ./transcribe-for-dbot.sh <audio_file>"
    echo "Example: ./transcribe-for-dbot.sh ~/Documents/DBOT-Vault/05-Tasks/Voice/incoming-voice.ogg"
    exit 1
fi

# Expand path
AUDIO_EXPANDED=$(eval echo "$AUDIO_FILE")

echo "Transcribing: $AUDIO_EXPANDED"

# Run whisper and save output
whisper "$AUDIO_EXPANDED" --language English --fp16 False > "$OUTPUT_FILE" 2>&1

echo "Transcript saved to: $OUTPUT_FILE"
echo ""
echo "=== TRANSCRIPT ==="
cat "$OUTPUT_FILE"
echo ""
echo "=== END ==="
