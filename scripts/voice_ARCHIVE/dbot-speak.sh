#!/bin/bash
# DBOT Voice - Generate spoken audio
# Usage: ./dbbot-speak.sh "Your message"

TEXT="$1"
OUTPUT_DIR="/home/node/shared/05-Tasks/Voice"
mkdir -p "$OUTPUT_DIR"

TIMESTAMP=$(date +%Y%m%d-%H%M%S)
OUTPUT_FILE="$OUTPUT_DIR/dbot-$TIMESTAMP.mp3"

if [ -z "$TEXT" ]; then
    echo "Usage: $0 \"Your message here\""
    exit 1
fi

# Simple URL encoding using sed
ENCODED_TEXT=$(echo "$TEXT" | sed 's/ /+/g' | sed 's/"/%22/g' | sed "s/'/%27/g" | sed 's/,/%2C/g' | sed 's/\./%2E/g' | sed 's/:/%3A/g' | sed 's/(/%28/g' | sed 's/)/%29/g')

# Download audio
curl -s -A "Mozilla/5.0" \
    "https://translate.google.com/translate_tts?ie=UTF-8&q=${ENCODED_TEXT}&tl=en-US&client=tw-ob" \
    -o "$OUTPUT_FILE"

if [ -f "$OUTPUT_FILE" ] && [ -s "$OUTPUT_FILE" ]; then
    echo "Generated: $OUTPUT_FILE ($(ls -lh $OUTPUT_FILE | awk '{print $5}'))"
else
    echo "ERROR generating audio"
    exit 1
fi
