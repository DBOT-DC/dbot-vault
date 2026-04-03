#!/bin/bash
# retry-write.sh - Retry write operations until successful
# Usage: ./retry-write.sh <file_path> <content>

FILE_PATH="$1"
CONTENT="$2"
MAX_RETRIES=5
RETRY_DELAY=1

if [ -z "$FILE_PATH" ] || [ -z "$CONTENT" ]; then
    echo "Usage: retry-write.sh <file_path> <content>"
    exit 1
fi

for i in $(seq 1 $MAX_RETRIES); do
    echo "$CONTENT" > "$FILE_PATH"
    if [ $? -eq 0 ]; then
        echo "SUCCESS: Written to $FILE_PATH on attempt $i"
        exit 0
    fi
    echo "Retry $i/$MAX_RETRIES for $FILE_PATH..."
    sleep $RETRY_DELAY
done

echo "FAILED: Could not write to $FILE_PATH after $MAX_RETRIES attempts"
exit 1
