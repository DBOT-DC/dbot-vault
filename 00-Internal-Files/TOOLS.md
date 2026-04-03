# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your specifics — the stuff that's unique to your setup.

## What Goes Here

Things like:

- Camera names and locations
- SSH hosts and aliases
- Preferred voices for TTS
- Speaker/room names
- Device nicknames
- Anything environment-specific

## Examples

```markdown
### Cameras

- living-room → Main area, 180° wide angle
- front-door → Entrance, motion-triggered

### SSH

- home-server → 192.168.1.100, user: admin

### TTS

- Preferred voice: "Nova" (warm, slightly British)
- Default speaker: Kitchen HomePod
```

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share skills without leaking your infrastructure.

---

Add whatever helps you do your job. This is your cheat sheet.

---

## My Setup

### Hardware

- Mac Mini M1, 16GB RAM, 256GB HD
- Running in Docker container
- Another OpenClaw agent also running on same machine (different gateway/channels)

### Models Available

- **Primary:** Minimax 2.5 Pro Coding Plan (300 prompts / 5 hrs)
- **Backup:** z.ai GLM Coding Plan with GLM 4.7 (500+ prompts / 5 hrs)

### Obsidian Vault (Shared Folder)

- **Location:** `/home/node/shared/`
- **On your Mac:** `/Users/penny/Documents/DBOT-Vault`
- This is a SHARED folder — I can write here and you can see it in Obsidian!

### Tailscale (Browser Control)

- **Your Mac Tailscale IP:** 100.119.35.78
- **Chrome Debug Port:** 9222 → Forwarded to 9223
- **CDP URL:** http://100.119.35.78:9223
- To restart Chrome on Mac: Run `~/start-dbot-chrome.sh`
- Current WebSocket: ws://100.119.35.78:9223/devtools/browser/57c7b046-353c-4f47-866f-01f3d7d97afc
