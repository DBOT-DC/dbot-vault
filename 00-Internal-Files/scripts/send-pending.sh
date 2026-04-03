#!/bin/bash
# Send pending messages and images from queue
# Reads TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID from environment or config
set -euo pipefail

QUEUE_DIR="$HOME/Documents/DBOT-Vault/00-Internal-Files/pending-sends"
MESSAGES_QUEUE="$QUEUE_DIR/messages.queue"
IMAGES_QUEUE="$QUEUE_DIR/images.queue"
CONFIG_FILE="$QUEUE_DIR/config.json"
LOG_FILE="$QUEUE_DIR/send.log"
LOCK_FILE="$QUEUE_DIR/.lock"

log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

acquire_lock() {
    local max_wait=5
    local waited=0
    while [ -f "$LOCK_FILE" ] && [ $waited -lt $max_wait ]; do
        sleep 0.5
        waited=$((waited + 1))
    done
    if [ -f "$LOCK_FILE" ]; then
        log "ERROR: Could not acquire lock (timeout)"
        return 1
    fi
    echo $$ > "$LOCK_FILE"
}

release_lock() {
    rm -f "$LOCK_FILE"
}

cleanup() {
    rm -f "$QUEUE_DIR/.msg.tmp" "$QUEUE_DIR/.img.tmp"
    release_lock
}
trap cleanup EXIT INT TERM

get_bot_token() {
    # Priority: env var > config file
    if [ -n "${TELEGRAM_BOT_TOKEN:-}" ]; then
        echo "$TELEGRAM_BOT_TOKEN"
        return 0
    fi
    if [ -f "$CONFIG_FILE" ]; then
        jq -r '.bot_token // empty' "$CONFIG_FILE" 2>/dev/null
    fi
}

get_chat_id() {
    if [ -n "${TELEGRAM_CHAT_ID:-}" ]; then
        echo "$TELEGRAM_CHAT_ID"
        return 0
    fi
    if [ -f "$CONFIG_FILE" ]; then
        jq -r '.chat_id // empty' "$CONFIG_FILE" 2>/dev/null
    fi
}

send_telegram_message() {
    local msg="$1"
    local token="$2"
    local chat="$3"

    if [ -z "$token" ] || [ -z "$chat" ]; then
        log "ERROR: Telegram bot_token or chat_id not configured"
        return 1
    fi

    local http_code
    http_code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 \
        "https://api.telegram.org/bot${token}/sendMessage" \
        -d "chat_id=${chat}" \
        -d "text=${msg}" \
        -d "parse_mode=Markdown" 2>&1) || http_code=000

    if [ "$http_code" = "200" ]; then
        return 0
    else
        log "ERROR: Telegram API returned HTTP $http_code for message"
        return 1
    fi
}

send_telegram_photo() {
    local file_path="$1"
    local caption="$2"
    local token="$3"
    local chat="$4"

    if [ -z "$token" ] || [ -z "$chat" ]; then
        log "ERROR: Telegram bot_token or chat_id not configured"
        return 1
    fi

    if [ ! -f "$file_path" ]; then
        log "ERROR: Image file not found: $file_path"
        return 1
    fi

    local http_code
    http_code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 30 \
        -F "chat_id=${chat}" \
        -F "photo=@${file_path}" \
        ${caption:+-F "caption=${caption}"} \
        "https://api.telegram.org/bot${token}/sendPhoto" 2>&1) || http_code=000

    if [ "$http_code" = "200" ]; then
        return 0
    else
        log "ERROR: Telegram API returned HTTP $http_code for photo"
        return 1
    fi
}

process_messages() {
    local token chat_id
    token=$(get_bot_token)
    chat_id=$(get_chat_id)

    if [ ! -f "$MESSAGES_QUEUE" ] || [ ! -s "$MESSAGES_QUEUE" ]; then
        return 0
    fi

    local tmp="$QUEUE_DIR/.msg.tmp"
    : > "$tmp"  # Create/truncate temp file
    local sent=0
    local failed=0

    while IFS= read -r line || [ -n "$line" ]; do
        [ -z "$line" ] && continue

        if send_telegram_message "$line" "$token" "$chat_id"; then
            sent=$((sent + 1))
        else
            failed=$((failed + 1))
            echo "$line" >> "$tmp"  # Keep unsent messages
        fi
    done < "$MESSAGES_QUEUE"

    # Atomic replace — only queue items that failed
    if ! mv "$tmp" "$MESSAGES_QUEUE" 2>/dev/null; then
        log "ERROR: could not update message queue"
        cat "$tmp" >> "$MESSAGES_QUEUE" 2>/dev/null || true
    fi

    log "Messages: $sent sent, $failed kept for retry"
}

process_images() {
    local token chat_id
    token=$(get_bot_token)
    chat_id=$(get_chat_id)

    if [ ! -f "$IMAGES_QUEUE" ] || [ ! -s "$IMAGES_QUEUE" ]; then
        return 0
    fi

    local tmp="$QUEUE_DIR/.img.tmp"
    : > "$tmp"
    local sent=0
    local failed=0

    while IFS= read -r line || [ -n "$line" ]; do
        [ -z "$line" ] && continue

        # Format: "file_path|optional_caption"
        local file="${line%%|*}"
        local caption="${line#*|}"

        if [ "$caption" = "$line" ]; then
            caption=""
        fi

        if send_telegram_photo "$file" "$caption" "$token" "$chat_id"; then
            sent=$((sent + 1))
        else
            failed=$((failed + 1))
            echo "$line" >> "$tmp"
        fi
    done < "$IMAGES_QUEUE"

    if ! mv "$tmp" "$IMAGES_QUEUE" 2>/dev/null; then
        log "ERROR: could not update image queue"
        cat "$tmp" >> "$IMAGES_QUEUE" 2>/dev/null || true
    fi

    log "Images: $sent sent, $failed kept for retry"
}

# Main
mkdir -p "$QUEUE_DIR"

log "=== Processing Pending Queue ==="
log "Bot token: $(get_bot_token && echo "configured" || echo "MISSING")"
log "Chat ID: $(get_chat_id && echo "configured" || echo "MISSING")"

if ! acquire_lock; then
    log "ERROR: Another instance is running"
    exit 1
fi

if [ ! -f "$MESSAGES_QUEUE" ] && [ ! -f "$IMAGES_QUEUE" ]; then
    log "No queues found"
    exit 0
fi

process_messages
process_images

log "=== Queue Processing Complete ==="
