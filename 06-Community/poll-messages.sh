#!/bin/bash
# Poll DBOT Community for new messages and log them
# Stores last processed message ID in a state file

BOT_TOKEN="8736566257:AAGzqQz8lY5gCurJs53SkTujo2Uh4U25d4g"
CHAT_ID="-1003761649626"
STATE_FILE="/tmp/dbot-community-last-msg-id.txt"
LOG_FILE="/Users/penny/Documents/DBOT-Vault/06-Community/Feedback/live-log.md"

# Get last processed message ID
LAST_ID=$(cat "$STATE_FILE" 2>/dev/null || echo "0")

# Fetch updates with offset to get only NEW messages
# Using offset parameter to avoid conflict
RESPONSE=$(curl -s "https://api.telegram.org/bot${BOT_TOKEN}/getUpdates?offset=$((LAST_ID + 1))&limit=100&timeout=1" 2>/dev/null)

# Check if we got new messages
MSG_COUNT=$(echo "$RESPONSE" | python3 -c "import json,sys; d=json.load(sys.stdin); print(len(d.get('result',[])))" 2>/dev/null)

if [ "$MSG_COUNT" -gt 0 ] 2>/dev/null; then
    echo "Found $MSG_COUNT new messages"
    
    # Parse and log messages
    echo "$RESPONSE" | python3 -c "
import json, sys, os
from datetime import datetime

d = json.load(sys.stdin)
messages = d.get('result', [])
for msg in messages:
    msg_id = msg.get('message_id', 0)
    date = msg.get('date', 0)
    text = msg.get('text', '') or msg.get('caption', '') or '[media]'
    sender = msg.get('from', {}).get('first_name', 'Unknown')
    chat = msg.get('chat', {}).get('username', 'Unknown')
    
    if chat == 'DBOTCommunity' and text:
        dt = datetime.fromtimestamp(date).strftime('%Y-%m-%d %H:%M') if date else 'Unknown'
        print(f'[{dt}] {sender}: {text[:200]}')
        
        # Save last processed ID
        with open('/tmp/dbot-community-last-msg-id.txt', 'w') as f:
            f.write(str(msg_id))
" >> "$LOG_FILE"
    
    echo "Logged $MSG_COUNT messages"
else
    echo "No new messages"
fi
