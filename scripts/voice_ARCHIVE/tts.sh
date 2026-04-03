#!/bin/bash
# Free TTS using Google Translate
# Usage: ./tts.sh "text to speak" [output_file]

TEXT="$1"
OUTPUT="${2:-/tmp/output.mp3}"

# URL encode the text
ENCODED_TEXT=$(python3 -c "import urllib.parse; print(urllib.parse.quote('$TEXT'))" 2>/dev/null) || {
    # Fallback if python not available
    ENCODED_TEXT=$(echo "$TEXT" | sed 's/ /+/g')
}

# Download audio
curl -s -A "Mozilla/5.0" "https://translate.google.com/translate_tts?ie=UTF-8&q=${ENCODED_TEXT}&tl=en-US&client=tw-ob" -o "$OUTPUT"

if [ -f "$OUTPUT" ]; then
    echo "Audio saved to: $OUTPUT"
    echo "Size: $(ls -lh $OUTPUT | awk '{print $5}')"
else
    echo "Failed to generate audio"
fi
