# DBOT Build Status
**Last Updated:** 2026-04-01

## Framework Migration

DBOT migrated from OpenClaw → **Hermes Agent** with Telegram gateway.

| Component | Status | Location |
|-----------|--------|---------|
| Hermes Agent | ✅ Running | `~/.hermes/hermes-agent/` |
| Telegram Gateway | ✅ Connected | `gateway/run.py` |
| Skills System | ✅ Active | `~/.hermes/skills/` (60+) |
| Vault | ✅ Clean | `~/Documents/DBOT-Vault/` |

## Legacy Tools — Moved to Backup

All OpenClaw Discord bot tools moved to:
`~/Documents/OpenClaw-Discord-Backup/04-Tools/`

Includes: approvals, contract-monitor, db-query, engagement, error-db, evaluator-agent, pipeline, reports, result-cache, secret-manager, trending, trigger-engine, vector-memory, webhook-server, etc.

## Current Stack

| Layer | Status |
|-------|--------|
| Model: GLM-5-Turbo (zai) | ✅ |
| Failover: MiniMax M2.7 | ✅ |
| Vision: GLM-4.6V | ✅ |
| TTS: Fred voice (macOS) | ✅ |
| Web Search: SearXNG | ✅ |
| Browser: Lightpanda + Chrome DevTools MCP | ✅ |
| Vault sync | ✅ |

## Key Skills

- dogechain-rpc, dogechain-research, dogechain-tokens
- defi-scanner, crypto-ta, crypto-alerts
- searxng, lightpanda, chrome-devtools-mcp
- orchestrator, content-creator, voice, obsidian
- xitter, content-repurpose

Full list: `~/.hermes/skills/`
