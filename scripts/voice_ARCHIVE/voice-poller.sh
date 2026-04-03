#!/bin/bash
# Voice message poller - checks for new voice messages and responds automatically

BOT_TOKEN="8736566257:AAGzqQz8lY5gCurJs53SkTujo2Uh4U25d4g"
OFFSET_FILE="/home/node/shared/05-Tasks/Voice/last-update.txt"

# Get last update ID
if [ -f "$OFFSET_FILE" ]; then
    OFFSET=$(cat "$OFFSET_FILE")
else
    OFFSET=0
fi

# Check for new updates
UPDATES=$(curl -s "https://api.telegram.org/bot$BOT_TOKEN/getUpdates?offset=$((OFFSET+1)&timeout=60")

# Check if there's a voice message
VOICE_ID=$(echo "$UPDATES" | grep -o '"file_id":"[^"]*"' | head -1 | cut -d'"' -f4)

if [ -n "$VOICE_ID" ]; then
    echo "New voice message detected!"
    # Get the file
    # Download the voice file
    # Transcribe
    # Respond in FRED voice
    # Send response
fi
