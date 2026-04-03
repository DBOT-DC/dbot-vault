
### URL Verification Rule (2026-03-24)
When posting news/content to Telegram:
- ALWAYS verify URLs are complete and lead to correct articles
- Never truncate URLs - use full http:// links
- Skip articles with broken/truncated URLs
- This applies to all community posts via DBOT Community Bot

### Fred TTS Rule (2026-04-03)
EVERY reply to Penny in Telegram DM must have BOTH:
1. Fred voice bubble (manual TTS via say + ffmpeg + Telegram API)
2. Text transcript of what was said

Gateway's built-in `_send_voice_reply` is broken — throws exceptions that kill text responses. Use manual terminal approach:
1. `say -v "Fred" "$TEXT" -o /tmp/tts.aiff`
2. `ffmpeg -i /tmp/tts.aiff -c:a libopus -ac 1 -b:a 64k -vbr off ~/.hermes/audio_cache/voice_$(date +%s).ogg -y`
3. Send: `curl -X POST .../sendVoice -F "voice=@$OGG_FILE"`

Or use single command: `dbot-tts "Your text here"` (script at ~/.local/bin/dbot-tts)

Setup doc: ~/.hermes/voice-response-setup.md
