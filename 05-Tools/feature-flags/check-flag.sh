#!/bin/bash
# Check if a feature flag is enabled
# Usage: ./check-flag.sh [flag-name]

FLAG="$1"
FLAGS_FILE="flags.json"

if [ -z "$FLAG" ]; then
    echo "Usage: ./check-flag.sh [flag-name]"
    exit 1
fi

ENABLED=$(jq -r ".flags.\"$FLAG\".enabled // false" "$FLAGS_FILE" 2>/dev/null)

if [ "$ENABLED" = "true" ]; then
    echo "✅ Flag '$FLAG' is ENABLED"
    exit 0
else
    echo "❌ Flag '$FLAG' is DISABLED"
    exit 1
fi
