# OpenClaw to Hermes Agent Migration Plan

**Created:** 2026-03-31  
**Status:** Ready to Execute  
**Priority:** High  

---

## Summary

Transform DBOT from OpenClaw to Hermes Agent via direct cutover.

| Decision | Choice |
|----------|--------|
| Deployment | Local (Mac Mini) |
| Telegram | Reuse existing bot token |
| Cutover | Direct (no dual running) |
| Auto-start | Hermes service |
| OpenClaw | Fully disabled, plists removed |

---

## What Gets Imported

Hermes `hermes claw migrate` imports:
- SOUL.md, MEMORY.md, USER.md
- Skills
- API keys (Telegram, OpenRouter, OpenAI, etc.)
- Workspace instructions (AGENTS.md)

---

## Step-by-Step Instructions

### STEP 1: Stop and Disable OpenClaw

```bash
# Unload launch agents
launchctl unload ~/Library/LaunchAgents/ai.openclaw.gateway.plist
launchctl unload ~/Library/LaunchAgents/ai.openclaw.telegram.plist

# Remove plists entirely (prevents auto-restart)
rm ~/Library/LaunchAgents/ai.openclaw.gateway.plist
rm ~/Library/LaunchAgents/ai.openclaw.telegram.plist

# Verify disabled
launchctl list | grep openclaw
# Should show nothing
```

### STEP 2: Install Hermes

```bash
curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh | bash
source ~/.zshrc
```

### STEP 3: Migration Dry-Run

```bash
hermes claw migrate --dry-run
```

Review output - verify soul, memories, skills, API keys.

### STEP 4: Full Migration

```bash
hermes claw migrate
```

### STEP 5: Configure Telegram

```bash
# Get bot token from OpenClaw config first
cat ~/.openclaw-telegram/openclaw.json | grep -i token

# Set Telegram token
hermes config set telegram.bot_token YOUR_TOKEN
hermes config set telegram.enabled true
```

### STEP 6: Auto-Start Service

```bash
hermes service install
hermes service enable
hermes service start
hermes service status
```

### STEP 7: Verify

```bash
# OpenClaw disabled
launchctl list | grep openclaw

# Hermes running
hermes service status
curl http://localhost:3000/health 2>/dev/null | grep ok
```

---

## Rollback (If Issues)

```bash
# Stop Hermes
hermes service stop
hermes service uninstall

# Restore OpenClaw
launchctl load ~/Library/LaunchAgents/ai.openclaw.gateway.plist
launchctl load ~/Library/LaunchAgents/ai.openclaw.telegram.plist
```

---

## Resources

- Docs: https://hermes-agent.nousresearch.com/docs/
- Discord: https://discord.gg/NousResearch
