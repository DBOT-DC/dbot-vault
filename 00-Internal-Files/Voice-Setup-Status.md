# Voice Setup Status

## Status: ✅ COMPLETE (2026-04-03)

### What's Working
- **TTS (Text-to-Speech):** ✅ Fully operational via `say -v Fred` + `ffmpeg` + Telegram API
- **STT (Speech-to-Text):** ✅ Fully operational via `whisper-cli`
- **Manual workflow:** ✅ Tested and confirmed working

### The Problem (Fixed)
Gateway's built-in `_send_voice_reply` auto-reply is **broken** — throws exceptions that kill text responses.

### The Solution: Manual TTS
Instead of relying on gateway auto-reply, handle TTS manually via terminal:

**Single command:**
```bash
dbot-tts "Your text here"
```

**Full workflow:**
```bash
say -v "Fred" "$TEXT" -o /tmp/tts.aiff
ffmpeg -i /tmp/tts.aiff -c:a libopus -ac 1 -b:a 64k -vbr off ~/.hermes/audio_cache/voice_$(date +%s).ogg -y
curl -s -X POST "https://api.telegram.org/bot$TOKEN/sendVoice" -F "chat_id=5268575245" -F "voice=@$OGG_FILE"
```

### Fred TTS Rule (MANDATORY)
EVERY reply to Penny in Telegram DM must have BOTH:
1. Fred voice bubble (via `dbot-tts`)
2. Text transcript of what was said

### Files
- Script: `~/.local/bin/dbot-tts`
- Setup doc: `~/.hermes/voice-response-setup.md`
- Audio cache: `~/.hermes/audio_cache/`

### Transcription
Use `whisper-cli` to transcribe incoming voice messages:
```bash
whisper ~/.hermes/audio_cache/audio_<hash>.ogg --language English --model small
```

---

*Updated: 2026-04-03*
