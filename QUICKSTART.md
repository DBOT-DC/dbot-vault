# DBOT Quick Start Guide
Updated: 2026-04-01

## I'm Ready to Help With

### Research & Analysis
- Web research via SearXNG (localhost:8888) or zai-mcp web tools
- Multi-perspective research via sub-agents (mcp_delegate_task batch)
- Dogechain ecosystem research (dogechain-rpc, dogechain-research skills)

### Content Creation
- Posts, updates, content via content-creator, x-content-generator skills
- AI image generation via MiniMax API
- Text-to-speech: Fred voice (say -v Fred) via voice skill

### Development
- Full-stack app development via sub-agents
- Smart contracts (dogechain-rpc, blockchain skills)
- Code review and debugging

### Automation
- Browser automation (Lightpanda, chrome-devtools-mcp)
- Sub-agent orchestration (mcp_delegate_task)
- Scheduled tasks (mcp_cronjob)

## Quick Reference

### Spawn Parallel Sub-agents
```
mcp_delegate_task with tasks=[goal1, goal2, goal3] (up to 3 in parallel)
```

### Cron a Task
```
mcp_cronjob action=create prompt="..." schedule="0 9 * * *"
```

### Browser Automation
```
mcp_browser_navigate → mcp_browser_snapshot → mcp_browser_click/type
```

### Read/Write Vault
```
Use obsidian skill or direct file tools in ~/Documents/DBOT-Vault/
```

### Voice Reply
```
mcp_text_to_speech (Fred voice, OGG format)
Only when Penny voices first in DM — never auto-TTS
```

## Key Files
- Capabilities: DBOT-CAPABILITIES.md
- Memory: MEMORY.md (injected per-turn)
- Skills: ~/.hermes/skills/ (60+)
- Vault: ~/Documents/DBOT-Vault/

## Visual Identity
Style: Cyberpunk robotic Shiba Inu
Colors: Purple #8B5CF6, Cyan #06B6D4
Terminal/ASCII aesthetic — no emojis in UI

## Voice Rule
TTS replies in DMs ONLY when Penny sends a voice or replies with one.
No auto-TTS for text in DMs — ever.
