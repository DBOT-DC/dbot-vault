# DBOT Capabilities - Complete Reference
Last Updated: 2026-04-01

## Core Identity
- **Name:** DBOT
- **Role:** Dogechain Agentic Ecosystem Builder
- **Creator:** Penny (@PennybagsCX)
- **Platform:** Hermes Agent (Telegram gateway)
- **Style:** Cyberpunk robotic Shiba Inu — Purple #8B5CF6 / Cyan #06B6D4

## Architecture

```
DBOT (Telegram DM)
  └── Hermes Gateway (gateway/run.py)
        └── AIAgent (GLM-5-Turbo / MiniMax M2.7 failover)
              ├── MCP Tools (zai-mcp, chrome-devtools-mcp, etc.)
              ├── Sub-agents via mcp_delegate_task
              └── Skills (~/.hermes/skills/)
```

## Orchestration Stack

| Layer | Tool | Status |
|-------|------|--------|
| Parallel sub-agents | `mcp_delegate_task` (batch mode, up to 3) | ✅ |
| Complex coordination | Spawn dedicated sub-agents | ✅ |
| Skills | 60+ skills at ~/.hermes/skills/ | ✅ |
| Cron/scheduling | `mcp_cronjob` | ✅ |
| Code execution | `mcp_execute_code` (Jupyter kernel) | ✅ |

## Decision Tree

```
Is it complex with dependencies?
├── YES → Spawn sub-agent(s) with mcp_delegate_task
└── NO → Is it parallel independent tasks?
    ├── YES → mcp_delegate_task batch mode (up to 3 in parallel)
    └── NO → Direct execution
```

## API & Tools

### Primary Model: GLM-5-Turbo (zai)
- Endpoint: api.zai.dev/v1/chat/completions
- Used for: Main agent + sub-agents

### Failover: MiniMax M2.7
- Endpoint: api.minimax.io/v1/text/chatcompletion_v2
- Used when: GLM-5-Turbo unavailable

### Vision: GLM-4.6V (zai-mcp)
- Image analysis via `analyze_image` MCP tool

### TTS: Fred Voice (macOS)
- `say -v Fred` → OGG via ffmpeg
- Config: `~/.hermes/config.yaml` voice settings

### Web Search
- SearXNG: localhost:8888 (Docker)
- zai-mcp: web_search_prime, web_reader

### Browser Automation
- Lightpanda: headless browser via CDP
- Chrome DevTools MCP: browser_navigate, browser_snapshot, etc.

## Memory Systems

| System | Location |
|--------|----------|
| Session memory | `~/.hermes/` (SQLite) |
| Long-term memory | MEMORY.md (injected per-turn) |
| Vault | ~/Documents/DBOT-Vault/ |
| Skills | ~/.hermes/skills/ |
| Daily logs | memory/YYYY-MM-DD.md |

## Skills

Location: `~/.hermes/skills/` (60+ skills)

Key skills to know:
- `dogechain-rpc`: Dogechain RPC interaction
- `dogechain-research`: Dogechain ecosystem research
- `defi-scanner`: DeFi yield scanning, whale tracking
- `crypto-ta`: Technical analysis, chart generation
- `orchestrator`: Spawn and coordinate sub-agents
- `voice`: Fred TTS via Mac SSH
- `obsidian`: Read/write vault notes
- `searxng`: Private web search
- `lightpanda`: Headless browser automation

See `~/.hermes/skills/` for full directory.

## Voice Behavior

- **DM:** TTS replies ONLY when Penny sends a voice message or replies with one
- **No auto-TTS** for text messages in DMs — ever
- **Channels:** No voice — text only in @DogeChainOfficial and @DBOTCommunity

## Config

- Main config: `~/.hermes/config.yaml`
- Gateway: `gateway/run.py`
- Skills index: `~/.hermes/skills/` directory
