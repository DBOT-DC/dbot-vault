#!/bin/bash
# Fetch recent messages from DBOT Community and log to Obsidian
# Usage: Run via cron or manually

BOT_TOKEN="8736566257:AAGzqQz8lY5gCurJs53SkTujo2Uh4U25d4g"
CHAT_ID="-1003761649626"
INBOX="~/Documents/DBOT-Vault/06-Community/Feedback/Inbox.md"

# Get recent messages (last 24 hours worth approximately)
RESPONSE=$(curl -s "https://api.telegram.org/bot${BOT_TOKEN}/getChatHistory?chat_id=${CHAT_ID}&limit=100&from_cache_first=false")

# Extract message text and date - this is a simplified parser
echo "$RESPONSE" | python3 -c "
import json, sys, os
from datetime import datetime

data = json.load(sys.stdin)
if data.get('ok'):
    messages = data.get('result', [])
    for msg in messages[:20]:  # Last 20 messages
        msg_id = msg.get('message_id', '?')
        date = msg.get('date', '')
        text = msg.get('text', '')
        sender = msg.get('from', {}).get('first_name', 'Unknown')
        if text:
            dt = datetime.fromtimestamp(date) if date else 'Unknown'
            print(f'[{dt}] {sender}: {text[:100]}')
else:
    print('Failed to fetch messages')
" 2>/dev/null

