# Hermes Agent Setup — DBOT
Updated: 2026-04-01

## Overview

DBOT runs on Hermes Agent with a Telegram gateway on a Mac Mini M1 (16GB RAM, 256GB HD).

**Previous:** OpenClaw Telegram bot (`~/.openclaw-telegram/`)
**Current:** Hermes Agent (`~/.hermes/hermes-agent/`)

---

## Running DBOT

### Start
```bash
cd ~/.hermes/hermes-agent
source venv/bin/activate
python -m gateway.run
```

### Stop
```
Ctrl+C in terminal, or kill the process
```

### Logs
```bash
tail -f ~/.hermes/logs/gateway.log
```

### Config
```bash
~/.hermes/config.yaml  # Main config
~/.hermes/hermes-agent/gateway/run.py  # Gateway source
```

---

## Architecture

```
Telegram (@DBOT_DC_BOT)
  └── Hermes Gateway (gateway/run.py)
        ├── AIAgent (GLM-5-Turbo via zai)
        │     ├── MCP: zai-mcp (web search, vision)
        │     ├── MCP: chrome-devtools-mcp (browser)
        │     └── Skills: ~/.hermes/skills/ (60+)
        └── Session Store (SQLite)
```

---

## Channels

| Channel | ID | Mode |
|---------|-----|------|
| @DogeChainOfficial | -1001635706132 | PASSIVE — respond only if @mentioned |
| @DBOTCommunity | -1003761649626 | ACTIVE — free response |
| DMs | 5268575245 (Penny) | FULL — everything enabled |

---

## Tools Reference

| Tool | Purpose |
|------|---------|
| `mcp_browser_*` | Browser automation (Chrome DevTools MCP) |
| `mcp_delegate_task` | Spawn sub-agents (up to 3 in parallel) |
| `mcp_cronjob` | Schedule tasks |
| `mcp_execute_code` | Run Python with tool access |
| `mcp_text_to_speech` | Fred voice (say -v Fred) |
| `mcp_*: session_search, memory, skill_*` | Memory, skills, vault |
| `mcp_search_files, mcp_read_file, mcp_write_file` | File operations |

---

## Voice Rule

**DM (Penny only):** TTS reply ONLY when Penny sends a voice or replies with one. Never auto-TTS.

**Channels:** Text only — no voice in @DogeChainOfficial or @DBOTCommunity.

---

## Skill Loading

Always check for relevant skills before acting:
1. Scan available skills in system context
2. Load with `mcp_skill_view(name)` if matches
3. Follow skill workflow
4. Proceed with general implementation after

Skills live at: `~/.hermes/skills/`

---

## Config Keys

```yaml
agent:
  execution_output_mode: hidden  # suppress exec_code tool output in Telegram
  reasoning_effort: medium       # none/medium/high
  max_turns: 30
  verbose: false

display:
  tool_progress: final          # off/new/all/verbose/final
  execution_output_mode: hidden # full/summary/hidden

channels:
  telegram:
    allowed_users: [5268575245]  # Penny only in DMs
```

---

## Known Issues

- Built-in `image` tool hangs — use `analyze_image` MCP via `@z_ai/mcp-server` instead
- Streaming ON mode: tool outputs embedded in streamed text can't be filtered per-tool cheaply

---

## Vault

DBOT's knowledge base: `~/Documents/DBOT-Vault/`

Key files:
- `DBOT-CAPABILITIES.md` — this file, updated
- `QUICKSTART.md` — quick reference
- `AGENT-PROMPT.md` — sub-agent instructions
- `USER.md` — Penny's info
- `Network-Rule.md` — X/Twitter posting rules
