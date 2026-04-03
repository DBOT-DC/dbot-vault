#!/usr/bin/env python3
"""
DBOT Community Response Handler
- Responds to "hey dbot" mentions
- Generates periodic summaries
"""
import os
import json
import asyncio
from datetime import datetime, timedelta
from pathlib import Path

BOT_TOKEN = "8723947162:AAGLtSly3hfk2q3Voa2tOeMXZnrw-swhwwk"
CHAT_ID = "-1003761649626"
LOG_FILE = Path.home() / "Documents/DBOT-Vault/06-Community/Feedback/live-log.md"
SUMMARY_FILE = Path.home() / "Documents/DBOT-Vault/06-Community/Feedback/last-summary.md"

# Keywords that trigger response
HEY_TRIGGERS = ["hey dbot", "hey @dbot", "dbot,", "dbot:", "hey community bot"]

def load_messages_since(hours=24):
    """Load messages from log file in last N hours"""
    msgs = []
    try:
        with open(LOG_FILE) as f:
            content = f.read()
            lines = content.split("---")
            for line in lines:
                if "[20" in line and "]" in line:
                    # Extract timestamp
                    try:
                        ts_str = line.split("]")[0].split("[")[1]
                        ts = datetime.strptime(ts_str, "%Y-%m-%d %H:%M:%S")
                        if (datetime.now() - ts).total_seconds() < hours * 3600:
                            msgs.append(line.strip())
                    except:
                        pass
    except:
        pass
    return msgs

def generate_summary():
    """Generate a community summary"""
    msgs = load_messages_since(24)
    
    total = len(msgs)
    positive = sum(1 for m in msgs if "👍" in m)
    negative = sum(1 for m in msgs if "👎" in m)
    questions = sum(1 for m in msgs if "❓" in m)
    
    summary = f"""
📊 **DBOT Community Daily Summary**

🕐 *Generated: {datetime.now().strftime('%Y-%m-%d %H:%M')}*

**Message Activity (24h):**
• Total mentions: {total}
• 👍 Positive: {positive}
• 👎 Negative: {negative}  
• ❓ Questions: {questions}

**Recent Topics:**
"""
    # Extract recent topics from messages
    recent = msgs[-10:] if len(msgs) > 10 else msgs
    for m in recent:
        try:
            txt = m.split(": ", 1)[1] if ": " in m else m
            summary += f"• {txt[:100]}...\n"
        except:
            pass
    
    return summary[:1000]  # Keep under message limit

async def send_message(text):
    """Send message to community channel"""
    import urllib.request
    
    url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"
    data = json.dumps({
        "chat_id": CHAT_ID,
        "text": text,
        "parse_mode": "Markdown"
    }).encode()
    
    req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            return json.loads(resp.read().decode()).get("ok", False)
    except:
        return False

def check_for_mentions():
    """Check for new hey dbot mentions and respond"""
    import urllib.request
    
    url = f"https://api.telegram.org/bot{BOT_TOKEN}/getUpdates?limit=10&timeout=0"
    try:
        req = urllib.request.Request(url, headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=5) as resp:
            data = json.loads(resp.read().decode())
            
        if not data.get("ok"):
            return []
        
        new_mentions = []
        for update in data.get("result", []):
            msg = update.get("message", {})
            txt = (msg.get("text", "") or msg.get("caption", "")).lower()
            
            # Check if it's a hey dbot trigger
            if any(t in txt for t in HEY_TRIGGERS):
                new_mentions.append({
                    "id": msg.get("message_id"),
                    "text": msg.get("text", ""),
                    "chat": msg.get("chat", {}).get("id")
                })
        
        return new_mentions
    except:
        return []

if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1 and sys.argv[1] == "summary":
        # Generate and post summary
        summary = generate_summary()
        print(f"Summary:\n{summary[:500]}")
        sent = asyncio.run(send_message(summary))
        print(f"Summary sent: {sent}")
    elif len(sys.argv) > 1 and sys.argv[1] == "check":
        # Check for new mentions
        mentions = check_for_mentions()
        print(f"Found {len(mentions)} new mentions")
    else:
        print("Usage: response-handler.py [summary|check]")
