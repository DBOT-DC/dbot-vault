#!/bin/bash
# Screenshot comparison tool
# Usage: ./screenshot-compare.sh [url] [baseline-image] [output-dir]

URL="$1"
BASELINE="$2"
OUTPUT="$3"

TIMESTAMP=$(date +%Y%m%d-%H%M%S)
NEW_SCREENSHOT="$OUTPUT/screenshot-$TIMESTAMP.png"

echo "📸 Taking screenshot..."
# Take screenshot using dbot-website screenshot script or curl
node ~/Documents/dbot-website/screenshot.js "$URL" "$NEW_SCREENSHOT"

echo "📊 Comparing with baseline..."
# Simple diff - just report if files differ
if [ -f "$BASELINE" ]; then
    if diff "$BASELINE" "$NEW_SCREENSHOT" > /dev/null 2>&1; then
        echo "✓ Screenshots match"
    else
        echo "⚠ Screenshots differ"
        echo "New screenshot: $NEW_SCREENSHOT"
    fi
else
    echo "✓ Baseline created: $NEW_SCREENSHOT"
fi
