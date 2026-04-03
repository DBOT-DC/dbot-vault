#!/usr/bin/env python3
"""
DBOT Community Monitor - Autonomous message logger
Runs continuously, logs messages to Obsidian
"""
import os
import json
import time
import asyncio
from datetime import datetime
from pathlib import Path

BOT_TOKEN = "8736566257:AAGzqQz8lY5gCurJs53SkTujo2Uh4U25d4g"
CHAT_ID = "-1003761649626"
LOG_FILE = Path.home() / "Documents/DBOT-Vault/06-Community/Feedback/live-log.md"
STATE_FILE = Path.home() / "Documents/DBOT-Vault/06-Community/Feedback/last-msg-id.txt"

async def log_message(msg_data: dict):
    """Log a message to Obsidian"""
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    msg_id = msg_data.get("message_id", "?")
    text = msg_data.get("text", "") or msg_data.get("caption", "[media]")
    sender = msg_data.get("from", {}).get("first_name", "Unknown")
    
    # Categorize
    sentiment = "😐"
    category = "general"
    
    text_lower = text.lower()
    if any(w in text_lower for w in ["thank", "great", "awesome", "love", "good"]):
        sentiment = "👍"
    elif any(w in text_lower for w in ["bad", "hate", "broken", "bug", "fail", "wrong"]):
        sentiment = "👎"
    elif "?" in text:
        category = "❓"
    
    # Build log entry
    log_entry = f"""\n---\n**[{timestamp}]** {sentiment} {category}\n- **From**: {sender}\n- **Msg #{msg_id}**: {text[:300]}"""
    
    # Append to log
    with open(LOG_FILE, "a") as f:
        f.write(log_entry)
    
    # Save state
    with open(STATE_FILE, "w") as f:
        f.write(str(msg_id))
    
    return True

async def main():
    """Main polling loop"""
    LOG_FILE.parent.mkdir(parents=True, exist_ok=True)
    
    # Initialize log if empty
    if not LOG_FILE.exists() or LOG_FILE.stat().st_size == 0:
        with open(LOG_FILE, "w") as f:
            f.write(f"# DBOT Community Live Log\n\n> Started {datetime.now().strftime('%Y-%m-%d %H:%M')}\n")
    
    last_id = int(STATE_FILE.read_text().strip()) if STATE_FILE.exists() else 0
    print(f"Starting monitor from message {last_id}")
    
    while True:
        try:
            import urllib.request
            url = f"https://api.telegram.org/bot{BOT_TOKEN}/getUpdates?offset={last_id + 1}&limit=100&timeout=1"
            
            req = urllib.request.Request(url, headers={"Content-Type": "application/json"})
            with urllib.request.urlopen(req, timeout=5) as response:
                data = json.loads(response.read().decode())
            
            if data.get("ok") and data.get("result"):
                updates = data["result"]
                # Filter to only messages from our chat
                for update in updates:
                    msg = update.get("message", {})
                    if msg.get("chat", {}).get("id") == int(CHAT_ID):
                        await log_message(msg)
                        last_id = max(last_id, msg.get("message_id", 0))
                
                if updates:
                    print(f"Processed {len(updates)} updates, last_id={last_id}")
            
        except Exception as e:
            print(f"Error: {e}")
            time.sleep(5)
        
        await asyncio.sleep(1)

if __name__ == "__main__":
    asyncio.run(main())
