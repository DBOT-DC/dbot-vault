# AI Knowledge Systems for Code, Frameworks & Design

## Status: ✅ System Built

---

## What Was Built (2026-03-24)

### 1. Knowledge Base
**Location:** `~/Documents/DBOT-Vault/04-Tools/doc-knowledge-base/`

```
doc-knowledge-base/
├── 01-Web3/           # Ethereum, Solidity, wagmi, viem
├── 02-Dogechain/      # Dogechain SDK, RPC (✅ populated)
├── 03-Frontend/       # Next.js, React, Tailwind
└── 04-DevOps/         # Docker, deployment
```

### 2. CLI Tools
| Command | Purpose |
|---------|---------|
| `fetch-framework-docs [name]` | Fetch full framework docs |
| `doc-fetch "URL"` | Fetch specific doc page |
| `update-kb` | Refresh KB with latest (daily cron) |

### 3. Skills Updated
All now include mandatory doc-check:
- ✅ test-driven-development
- ✅ systematic-debugging
- ✅ dogechain-rpc
- ✅ writing-plans
- ✅ dogechain-research
- ✅ brainstorming

### 4. Agent Prompts
- ✅ `AGENT-PROMPT.md` - Standard for all agents
- ✅ `CLAUDE.md` - Workspace-wide agent instructions

### 5. Daily Cron
**Runs at 12:00 UTC (8AM EDT):**
- Auto-updates Dogechain docs
- Logs to `update.log`

---

## How It Works

### Automatic Flow
```
1. Agent starts task
2. Agent reads AGENT-PROMPT.md / CLAUDE.md
3. Agent checks: ls ~/Documents/DBOT-Vault/04-Tools/doc-knowledge-base/
4. If docs missing/stale → fetch-framework-docs
5. Use CURRENT API in code
6. Update KB with new findings
```

### On-Demand Flow
```bash
# Agent needs docs for ethers.js
fetch-framework-docs ethers
# → Saves to 01-Web3/ethers-docs.md

# Later agent checks KB
ls ~/Documents/DBOT-Vault/04-Tools/doc-knowledge-base/01-Web3/
# → Finds ethers-docs.md already there
```

---

## Framework Coverage

### ✅ Pre-Built Commands
```bash
fetch-framework-docs dogechain   # Dogechain docs
fetch-framework-docs ethers       # Ethers.js v6
fetch-framework-docs wagmi        # Wagmi React
fetch-framework-docs viem         # Viem EVM
fetch-framework-docs hardhat     # Hardhat
fetch-framework-docs nextjs      # Next.js
fetch-framework-docs react        # React
fetch-framework-docs tailwind   # Tailwind CSS
```

### 📝 On-Demand
```bash
doc-fetch "https://any-docs-site.com"
```

---

## Integration Points

### Superpowers Workflow
All Superpowers skills now check docs first:
1. brainstorming → Check current tech capabilities
2. writing-plans → Pin current API versions
3. TDD → Verify API before writing tests
4. debugging → Check for known issues

### Agent Orchestra
All spawned agents inherit doc-check standard from AGENT-PROMPT.md

### Cron Jobs
- Daily KB refresh at 12:00 UTC
- Context7 reminder at 14:00 UTC tomorrow

---

## Context7 MCP Status

### ⏳ Awaiting API Key
**Reminder set:** 2026-03-25 14:00 UTC

**Penny needs:**
1. Visit https://context7.com
2. Run: `npx ctx7 setup --mcp`
3. Complete OAuth
4. Give API key to DBOT

**Config ready:** `/tmp/context7-add.json`

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│  Task Received                                          │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│  Check AGENT-PROMPT.md / CLAUDE.md                      │
│  (Mandatory doc-check instruction)                       │
└─────────────────┬───────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│  Check Knowledge Base                                    │
│  ls ~/Documents/DBOT-Vault/04-Tools/doc-knowledge-base/  │
└─────────────────┬───────────────────────────────────────┘
                  │
         ┌────────┴────────┐
         │ Missing/Stale?   │
         └────────┬────────┘
                  │ Yes
                  ▼
         ┌─────────────────┐
         │ fetch-framework │
         │ -docs [name]    │
         └────────┬────────┘
                  │
                  ▼
         ┌─────────────────┐
         │ Update KB       │
         │ Save findings   │
         └────────┬────────┘
                  │
                  ▼
         ┌─────────────────┐
         │ Use CURRENT API │
         │ Write code     │
         └─────────────────┘
```

---

## Status
✅ **COMPLETE** - Custom system operational

## Next Steps
1. ✅ Build custom doc-fetcher
2. ✅ Create knowledge base structure
3. ✅ Update skills with doc-check
4. ✅ Create agent prompts
5. ✅ Set up daily cron
6. ⏳ Add Context7 MCP (tomorrow)

---

*Last updated: 2026-03-24*
