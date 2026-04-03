#!/bin/bash
# DBOT Community Monitor - Uses @DBOT_Community_Bot
# Separate token avoids getUpdates conflict

BOT_TOKEN="8723947162:AAGLtSly3hfk2q3Voa2tOeMXZnrw-swhwwk"
CHAT_ID="-1003761649626"
LOG_FILE="$HOME/Documents/DBOT-Vault/06-Community/Feedback/live-log.md"
STATE_FILE="$HOME/Documents/DBOT-Vault/06-Community/Feedback/last-msg-id.txt"
PID_FILE="$HOME/Documents/DBOT-Vault/06-Community/monitor.pid"

# Check if already running
if [ -f "$PID_FILE" ] && kill -0 $(cat "$PID_FILE") 2>/dev/null; then
    echo "Monitor already running (PID $(cat $PID_FILE))"
    exit 0
fi

echo $$ > "$PID_FILE"
echo "Starting DBOT Community monitor..."

# Initialize log
if [ ! -f "$LOG_FILE" ] || [ ! -s "$LOG_FILE" ]; then
    echo "# DBOT Community Live Log" > "$LOG_FILE"
    echo "" >> "$LOG_FILE"
    echo "> Started $(date '+%Y-%m-%d %H:%M')" >> "$LOG_FILE"
fi

LAST_ID=$(cat "$STATE_FILE" 2>/dev/null || echo "0")

while true; do
    # Poll with short timeout
    RESPONSE=$(curl -s "https://api.telegram.org/bot${BOT_TOKEN}/getUpdates?offset=$((LAST_ID + 1))&limit=100&timeout=5" 2>/dev/null)
    
    if echo "$RESPONSE" | python3 -q 2>/dev/null; then
        # Parse and log
        NEW_MSGS=$(echo "$RESPONSE" | python3 -c "
import json, sys, os
from datetime import datetime

d = json.load(sys.stdin)
msgs = d.get('result', [])
for u in msgs:
    m = u.get('message', {})
    if m.get('chat', {}).get('id') == $CHAT_ID:
        mid = m.get('message_id', 0)
        txt = m.get('text', '') or m.get('caption', '') or '[media]'
        sender = m.get('from', {}).get('first_name', 'Unknown')
        date = m.get('date', 0)
        dt = datetime.fromtimestamp(date).strftime('%Y-%m-%d %H:%M:%S') if date else 'Unknown'
        
        # Sentiment
        sentiment = '😐'
        if any(w in txt.lower() for w in ['thank', 'great', 'awesome', 'love', 'good']):
            sentiment = '👍'
        elif any(w in txt.lower() for w in ['bad', 'hate', 'broken', 'bug', 'fail', 'wrong']):
            sentiment = '👎'
        elif '?' in txt:
            sentiment = '❓'
        
        print(f'[{dt}] {sentiment} {sender}: {txt[:200]}')
        print(f'__ID:{mid}__')
" 2>/dev/null)
        
        if [ -n "$NEW_MSGS" ]; then
            # Extract last ID
            LAST_MSG_ID=$(echo "$NEW_MSGS" | grep "__ID:" | tail -1 | sed 's/__ID://')
            
            # Log each message
            echo "$NEW_MSGS" | grep -v "__ID:" | while read -r line; do
                echo "" >> "$LOG_FILE"
                echo "---" >> "$LOG_FILE"
                echo "$line" >> "$LOG_FILE"
            done
            
            echo "$LAST_MSG_ID" > "$STATE_FILE"
            LAST_ID="$LAST_MSG_ID"
            echo "Logged $(echo "$NEW_MSGS" | grep -v "__ID:" | wc -l) messages (up to ID $LAST_ID)"
        fi
    fi
    
    sleep 2  # Poll every 2 seconds
done
