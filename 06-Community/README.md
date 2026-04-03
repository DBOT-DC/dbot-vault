# DBOT Community Monitor

## Overview
Autonomous monitoring system for @DBOTCommunity channel.

## Components

### 1. Community Bot
- **Username**: @DBOT_Community_Bot
- **Token**: `8723947162:AAGLtSly3hfk2q3Voa2tOeMXZnrw-swhwwk`
- **Chat ID**: -1003761649626 (@DBOTCommunity)
- **Privacy**: Disabled (can read all messages)

### 2. Monitoring Scripts
- `community-monitor.sh` - Background polling script
- `response-handler.py` - Handles responses and summaries
- `community-monitor.pid` - Process ID file

### 3. Cron Jobs
| Job | Schedule | Purpose |
|-----|----------|---------|
| `dbot-community-mentions` | Every 5 min | Check for "hey dbot" mentions |
| `dbot-community-summary` | Daily 9 PM | Post daily summary |

### 4. Obsidian Files
- `Feedback/live-log.md` - Raw message log
- `Feedback/last-msg-id.txt` - Last processed message ID
- `Feedback/last-summary.md` - Latest summary

## Triggers
The bot responds to:
- "hey dbot"
- "@DBOT_Community_Bot"
- "dbot," / "dbot:"

## Auto-Categorization
- 😐 Neutral
- 👍 Positive (thank, great, awesome, love, good)
- 👎 Negative (bad, hate, broken, bug, fail, wrong)
- ❓ Question (contains "?")

## Usage

### Manual Summary
```bash
python3 ~/Documents/DBOT-Vault/06-Community/response-handler.py summary
```

### Check Mentions
```bash
python3 ~/Documents/DBOT-Vault/06-Community/response-handler.py check
```

### View Log
```bash
tail -50 ~/Documents/DBOT-Vault/06-Community/Feedback/live-log.md
```

### Stop Monitor
```bash
kill $(cat ~/Documents/DBOT-Vault/06-Community/monitor.pid)
```

### Start Monitor
```bash
nohup ~/Documents/DBOT-Vault/06-Community/community-monitor.sh > ~/Documents/DBOT-Vault/06-Community/monitor.log 2>&1 &
```

## Status
✅ Active - Monitoring @DBOTCommunity
