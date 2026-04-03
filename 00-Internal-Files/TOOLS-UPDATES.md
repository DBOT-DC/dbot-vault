# TOOLS Updates - March 16, 2026

## Added This Session

### Email - AgentMail

| Setting | Value |
|---------|-------|
| Inbox | dbot-dc@agentmail.to |
| CLI | /home/node/.local/bin/dbot-email |
| Status | ✅ Working |

**Commands:**
```bash
dbot-email inbox     # Show inbox
dbot-email list 5   # List emails
dbot-email send "to" "subject" "body"  # Send
```

### New Skills

- `agentmail` - For email operations
- `obsidian` - For vault access

### Updated Documents

- Infrastructure-Plan.md
- AgentMail-Credentials.md
- All branding docs (new tagline)
- All marketing docs (Telegram instead of Discord)

---

*Updates: 2026-03-16*

## Voice Setup - April 3, 2026

### New Tool: dbot-tts
| Setting | Value |
|---------|-------|
| Path | ~/.local/bin/dbot-tts |
| Purpose | Send Fred voice bubbles to Telegram DM |
| Usage | `dbot-tts "Your text here"` |

### Voice Components
- `say -v Fred` — TTS (macOS built-in)
- `whisper-cli` — Transcription (already installed)
- `ffmpeg` — Format conversion (OGG Opus)

### Fred TTS Rule
EVERY reply to Penny in Telegram DM must have BOTH:
1. Fred voice bubble
2. Text transcript

### Setup Files
- `~/.hermes/voice-response-setup.md` — Full setup documentation
- `~/.local/bin/dbot-tts` — TTS script
