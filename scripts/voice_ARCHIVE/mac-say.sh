#!/bin/bash
# Use macOS built-in say command for TTS
# Usage: ./mac-say.sh "Text to speak" [voice]

VOICE="${2:-Guy}"  # Default to Guy voice
TEXT="$1"

if [ -z "$TEXT" ]; then
    echo "Usage: ./mac-say.sh \"text to speak\" [voice]"
    echo "Available voices: say -v '?'"
    echo "Example: ./mac-say.sh \"Hello world\" Guy"
    exit 1
fi

echo "Speaking as $VOICE: $TEXT"
say -v "$VOICE" "$TEXT"
