# TOOLS.md - DBOT Local Environment
Updated: 2026-04-01

Skills define how tools work. This file is for environment-specific notes — infrastructure, paths, API keys, and anything unique to this setup.

---

## Hardware

- **Mac Mini M1**, 16GB RAM, 256GB HD
- Running natively on macOS (no Docker for DBOT)
- OpenClaw Discord bot also running on same machine (separate bot, separate channels)

---

## Network

| Interface | IP | Notes |
|-----------|-----|-------|
| Local | 192.168.2.49 | Use this, not localhost |
| Tailscale | 100.119.35.78 | For external access |

**Rule:** Always use `192.168.2.49` for network URLs, never `localhost`

---

## API Keys & Providers

### Primary: z.ai (GLM-5-Turbo)
- Used for main agent + sub-agents
- Endpoint: api.zai.dev/v1/chat/completions

### Failover: MiniMax M2.7
- Endpoint: api.minimax.io/v1/text/chatcompletion_v2
- 4,500 units/5hrs

### MiniMax Image Generation
- Endpoint: https://api.minimax.io/v1/image_generation
- Model: image-01
- Limit: 50/day

### MiniMax TTS
- Endpoint: https://api.minimax.io/v1/t2a_v2
- Model: speech-2.8-hd
- Limit: 4,000 units/day
- Status: Working via Fred voice (macOS say) as primary

---

## Vision Provider Rules

| Task | Provider | Tool |
|------|----------|------|
| Vision Analysis | GLM-4.6V (PRIMARY) | `analyze_image` via zai-mcp |
| Image Generation | MiniMax VL-01 | MiniMax API |
| Fallback | MiniMax VL-01 | `image` tool |

**Rule:** GLM-4.6V for ALL image analysis. MiniMax VL-01 for generation/creation only.

---

## Local Services

### SearXNG (Private Web Search)
- **Endpoint:** http://localhost:8888
- **Usage:** `curl -s 'http://localhost:8888/search?q=QUERY&format=json'`
- **Skill:** `searxng` in ~/.hermes/skills/

### Lightpanda (Headless Browser)
- **Binary:** ~/.local/bin/lightpanda
- **Purpose:** Headless browser — 9x less memory than Chrome, 11x faster
- **CDP Server:** Port 9224
- **Commands:**
```bash
lightpanda fetch --dump markdown "URL"   # Fetch as markdown
lightpanda fetch --dump html "URL"        # Fetch as HTML
lightpanda serve --host 127.0.0.1 --port 9224  # Start CDP server
```
- **Skill:** `lightpanda` in ~/.hermes/skills/

### Chrome DevTools MCP
- **Purpose:** Full browser automation with screenshots, JS, form interaction
- **Binary:** /opt/homebrew/bin/chrome-devtools
- **Preferred mode:** Connect to existing Chrome session with debug port
- **Use when:** Need screenshots, JS rendering, authenticated sessions
- **Use Lightpanda instead:** For fast text-only fetching

### Pandoc (Document Conversion)
- **Binary:** /opt/homebrew/bin/pandoc (v3.9)
- **Usage:** `pandoc input.md -o output.pdf`
- Shared between Penny and DBOT

---

## Port Allocation

| Service | Port | Owner |
|---------|------|-------|
| Chrome Debug | 9222/9223 | Penny |
| Lightpanda CDP | 9224 | DBOT |
| SearXNG | 8888 | Shared |

---

## Voice

**Primary:** Fred (macOS `say -v Fred`) → OGG via ffmpeg
- Config: `~/.hermes/config.yaml` voice settings
- **DM Rule:** TTS reply ONLY when Penny sends voice or replies with one

**MiniMax TTS** available as backup via MiniMax API (speech-2.8-hd model)

---

## Skills

Location: `~/.hermes/skills/` (60+ skills)

Key skills:
| Skill | Purpose |
|-------|---------|
| `dogechain-rpc` | Dogechain RPC |
| `dogechain-research` | Dogechain ecosystem |
| `defi-scanner` | DeFi yield, whale tracking |
| `crypto-ta` | Technical analysis |
| `searxng` | Private web search |
| `lightpanda` | Headless browser |
| `chrome-devtools-mcp` | Browser automation |
| `voice` | Fred TTS |
| `obsidian` | Vault operations |
| `orchestrator` | Sub-agent coordination |
| `xitter` | X/Twitter posting |
| `content-creator` | Content generation |
| `fast-research` | Web research |

---

## Obsidian Vault

- **Location:** ~/Documents/DBOT-Vault/
- **Skill:** `obsidian` for CLI operations
- **Common ops:** Read, write, search files directly via file tools

---

## Sub-Agent Orchestration

**Tool:** `mcp_delegate_task` (built into Hermes)

```python
# Parallel (up to 3)
delegate_task(tasks=[goal1, goal2, goal3])

# Single
delegate_task(goal="...")
```

**vs ClawTeam (old):** mcp_delegate_task replaces ClawTeam CLI. Same use cases — complex multi-agent tasks — but native to Hermes.

---

## Hermes Config

- **Main:** `~/.hermes/config.yaml`
- **Gateway:** `~/.hermes/hermes-agent/gateway/run.py`
- **Skills:** `~/.hermes/skills/`
- **Logs:** `~/.hermes/logs/gateway.log`

Key config:
```yaml
agent:
  execution_output_mode: hidden  # suppress exec_code output in Telegram
  reasoning_effort: medium
display:
  tool_progress: final
channels:
  telegram:
    allowed_users: [5268575245]  # Penny only
```

---

## X/Twitter Posting Rules

See: `Network-Rule.md` in vault

Summary:
- Max 2 hashtags, one MUST be #Dogechain
- Never "." before emoji
- Image prompt: dark purple #8B5CF6, cyan #06B6D4, robot Shiba Inu, tech aesthetic
- Skill: `xitter` for posting

---

## Content Posting

- Skill: `content-creator` for posts and updates
- Skill: `x-content-generator` for X/Twitter drafts
- Format: Terminal/ASCII style — no emojis in UI
- Colors: Purple #8B5CF6 / Cyan #06B6D4
