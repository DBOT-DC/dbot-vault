#!/bin/bash
# Generate male voice using Mac's say command
# Default voice: FRED
# Usage: ./dbot-male-voice.sh "Your message" [voice]

TEXT="$1"
VOICE="${2:-Fred}"  # Default to Fred
OUTPUT="/tmp/dbot-voice.m4a"

if [ -z "$TEXT" ]; then
    echo "Usage: $0 \"Your message\" [voice]"
    echo "Default voice: Fred"
    exit 1
fi

# SSH to Mac and use say command
ssh -o StrictHostKeyChecking=no penny@host.docker.internal "say -v '$VOICE' -o /tmp/dbot-voice.aiff '$TEXT'"

# Convert to MP3
ssh -o StrictHostKeyChecking=no penny@host.docker.internal "/opt/homebrew/bin/ffmpeg -i /tmp/dbot-voice.aiff -acodec mp3 -y /tmp/dbot-voice.mp3"

# Copy back
scp -o StrictHostKeyChecking=no penny@host.docker.internal:/tmp/dbot-voice.mp3 /home/node/shared/05-Tasks/Voice/dbot-voice-output.mp3 2>/dev/null

echo "Generated: /home/node/shared/05-Tasks/Voice/dbot-voice-output.mp3"
ls -la /home/node/shared/05-Tasks/Voice/dbot-voice-output.mp3
