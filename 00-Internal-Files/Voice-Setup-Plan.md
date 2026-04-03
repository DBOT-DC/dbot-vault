# Voice Setup Plan for DBOT

**Created:** March 16, 2026

---

## Current Status

OpenClaw has **built-in audio transcription** but TTS requires additional setup.

---

## Speech-to-Text (STT) - Receiving Voice Messages

### Option A: Free Local CLI (Recommended)
| Tool | Status | Cost |
|------|--------|------|
| whisper-cli (whisper-cpp) | Need to install | FREE |
| sherpa-onnx-offline | Need to install | FREE |
| whisper (Python) | Need to install | FREE |

### Option B: Provider API
| Provider | Cost | Quality |
|----------|------|---------|
| OpenAI (gpt-4o-mini-transcribe) | ~$0.004/min | Best |
| Deepgram (nova-3) | ~$0.004/min | Best |
| Mistral (voxtral) | Free tier available | Good |

---

## Text-to-Speech (TTS) - Sending Voice Responses

### Option A: macOS Built-in (Easiest)
```bash
# Test on your Mac:
say -v Guy "Hello, this is DBOT"
say -v Alex "Your text here"
```

### Option B: Piper TTS (Free, Open Source)
- Local, runs offline
- Good quality neural voices
- Need to install

### Option C: Edge TTS (Free)
- Microsoft Edge TTS
- No API key needed for basic use
- Multiple voices

---

## Recommended Setup

### For Transcription (STT)
1. **Quick start:** Use OpenAI provider (just needs API key)
2. **Free option:** Install whisper-cli on the Mac

### For Speaking (TTS)
1. Use macOS `say` command - already available!
2. For website: Generate audio files with macOS or Edge TTS

---

## Action Items

### Immediate (Your Mac)
- [ ] Test macOS voices: `say -v "?"`
- [ ] Pick preferred voice (Guy, Alex, etc.)
- [ ] Install whisper-cli for free transcription

### For DBOT
- [ ] Configure OpenClaw audio transcription
- [ ] Set up TTS for responses
- [ ] Test voice message receiving
- [ ] Test voice response sending

---

## Voice Options on macOS

```
say -v "?"  # List all available voices
say -v Guy "Hello"  # Male voice
say -v Alex "Hello" # Male voice
say -v Samantha "Hello" # Female voice
say -v Victoria "Hello" # Female voice
```

---

*Plan ready for review*
