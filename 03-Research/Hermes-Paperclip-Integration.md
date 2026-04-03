# Hermes Agent + Paperclip Adapter — Research Document

**Research Date:** 2026-03-30
**Company:** DBOT Industries (ID: `1293ff38-72a4-4c94-b415-6ab63d0493ba`)
**Issue:** DBOAAA-42 — "Research Hermes Agent + Paperclip integration"
**Status:** ✅ Research Complete

---

## 1. Overview

**hermes-paperclip-adapter** is an npm package (`hermes-paperclip-adapter`) that connects [Hermes Agent](https://github.com/NousResearch/hermes-agent) to the [Paperclip](https://paperclip.ing) agent orchestration platform. It allows Hermes to run as a managed employee within a Paperclip company, receiving task assignments via heartbeats and reporting results back.

**Source:** https://github.com/NousResearch/hermes-paperclip-adapter
**License:** MIT
**Maintainer:** Nous Research

---

## 2. Architecture

```
Paperclip                          Hermes Agent
┌──────────────────┐               ┌──────────────────┐
│  Heartbeat       │               │                  │
│  Scheduler       │───execute()──▶│  hermes chat -q  │
│                  │               │                  │
│  Issue System    │               │  30+ Tools       │
│  Comment Wakes   │◀──results─────│  Memory System   │
│                  │               │  Session DB      │
│  Cost Tracking   │               │  Skills          │
│                  │               │  MCP Client     │
│  Skill Sync      │◀──snapshot────│  ~/.hermes/skills│
│  Org Chart       │               │                  │
└──────────────────┘               └──────────────────┘
```

### Execution Flow

1. **Heartbeat triggers** — Paperclip scheduler fires an execute() call
2. **Adapter spawns** — `hermes chat -q` CLI in single-query mode with task context
3. **Hermes processes** — Uses its full 30+ tool suite (terminal, file, web, browser, vision, git, etc.)
4. **Output parsing** — Adapter captures stdout/stderr, parses into `TranscriptEntry` objects
5. **Post-processing** — Converts Hermes ASCII formatting → clean GFM markdown
6. **Results reported** — Back to Paperclip with cost, usage, session state

### Key Adapter Components

| Export | Purpose |
|--------|---------|
| `execute` | Main execution function called on heartbeat |
| `testEnvironment` | Validates Hermes + Python are installed |
| `detectModel` | Reads `~/.hermes/config.yaml` for auto model detection |
| `listSkills` | Lists Paperclip-managed + Hermes-native skills |
| `syncSkills` | Syncs skill snapshots between systems |
| `sessionCodec` | Validates + migrates session state across heartbeats |

---

## 3. Hermes Agent Capabilities

Hermes Agent is a full-featured AI agent by Nous Research with significant advantages over Claude Code and Codex:

| Feature | Claude Code | Codex | Hermes Agent |
|---------|------------|-------|-------------|
| Persistent memory | ❌ | ❌ | ✅ Remembers across sessions |
| Native tools | ~5 | ~5 | 30+ (terminal, file, web, browser, vision, git, etc.) |
| Skills system | ❌ | ❌ | ✅ 80+ loadable skills |
| Session search | ❌ | ❌ | ✅ FTS5 search over past conversations |
| Sub-agent delegation | ❌ | ❌ | ✅ Parallel sub-tasks |
| Context compression | ❌ | ❌ | ✅ Auto-compresses long conversations |
| MCP client | ❌ | ❌ | ✅ Connect to any MCP server |
| Multi-provider | Anthropic only | OpenAI only | ✅ 8 providers out of the box |

### Supported Providers

Hermes supports **8 inference providers** natively:

| Provider | Env Variable | Notes |
|----------|-------------|-------|
| `openrouter` | `OPENROUTER_API_KEY` | 200+ models, default |
| `anthropic` | `ANTHROPIC_API_KEY` | Direct Anthropic API |
| `nous` | OAuth / Nous Portal | Nous Research portal |
| `openai-codex` | OAuth | GitHub Copilot Codex |
| `zai` | `GLM_API_KEY` | Z.ai / GLM models |
| `kimi-coding` | `KIMI_API_KEY` | Kimi / Moonshot AI |
| **`minimax`** | **`MINIMAX_API_KEY`** | **MiniMax global endpoint** |
| **`minimax-cn`** | **`MINIMAX_CN_API_KEY`** | **MiniMax China endpoint** |
| `alibaba` | `DASHSCOPE_API_KEY` | Alibaba / DashScope / Qwen |
| `huggingface` | `HF_TOKEN` | Hugging Face Inference Providers |
| `copilot` | GitHub OAuth | GPT-5+ via Copilot API |
| `custom` | Various | Any OpenAI-compatible endpoint |

### MiniMax Provider Configuration

**Global endpoint:**
```bash
MINIMAX_API_KEY=your_key_here
hermes chat --provider minimax --model MiniMax-M2.7
```

**China endpoint:**
```bash
MINIMAX_CN_API_KEY=your_key_here
hermes chat --provider minimax-cn --model MiniMax-M2.7
```

**Base URL override (optional):**
```bash
MINIMAX_BASE_URL=https://api.minimax.io/v1  # global (default)
MINIMAX_CN_BASE_URL=https://api.minimax.cn/v1  # china
```

**In config.yaml:**
```yaml
model:
  provider: "minimax"  # or "minimax-cn"
  default: "MiniMax-M2.7"
```

**MiniMax models to use with Hermes:**
- `MiniMax-M2.7` — Primary model (used by DBOT currently)
- `MiniMax-M2` — Standard model
- Any MiniMax model available via the API

---

## 4. Adapter Configuration Reference

### Core Settings

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `model` | string | `anthropic/claude-sonnet-4` | Model in `provider/model` format |
| `provider` | string | (auto) | `auto`, `openrouter`, `nous`, `openai-codex`, `zai`, `kimi-coding`, `minimax`, `minimax-cn` |
| `timeoutSec` | number | `300` | Execution timeout in seconds |
| `graceSec` | number | `10` | Grace period before SIGKILL |

### Tools Configuration

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `toolsets` | string | (all) | Comma-separated: `terminal`, `file`, `web`, `browser`, `code_execution`, `vision`, `mcp`, `creative`, `productivity` |

### Session & Workspace

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `persistSession` | boolean | `true` | Resume sessions across heartbeats |
| `worktreeMode` | boolean | `false` | Git worktree isolation |
| `checkpoints` | boolean | `false` | Filesystem checkpoints for rollback |

### Advanced

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `hermesCommand` | string | `hermes` | Custom CLI binary path |
| `verbose` | boolean | `false` | Enable verbose output |
| `quiet` | boolean | `true` | Quiet mode (no banner/spinner) |
| `extraArgs` | string[] | `[]` | Additional CLI arguments |
| `env` | object | `{}` | Extra environment variables |
| `promptTemplate` | string | (built-in) | Custom prompt template |
| `paperclipApiUrl` | string | `http://127.0.0.1:3100/api` | Paperclip API base URL |

### Prompt Template Variables

| Variable | Description |
|----------|-------------|
| `{{agentId}}` | Paperclip agent ID |
| `{{agentName}}` | Agent display name |
| `{{companyId}}` | Company ID |
| `{{companyName}}` | Company name |
| `{{runId}}` | Current heartbeat run ID |
| `{{taskId}}` | Assigned task/issue ID |
| `{{taskTitle}}` | Task title |
| `{{taskBody}}` | Task instructions |
| `{{projectName}}` | Project name |
| `{{paperclipApiUrl}}` | Paperclip API base URL |
| `{{commentId}}` | Comment ID (when woken by comment) |
| `{{wakeReason}}` | Reason this run was triggered |

**Conditional sections:**
- `{{#taskId}}...{{/taskId}}` — only when task assigned
- `{{#noTask}}...{{/noTask}}` — only when no task (heartbeat check)
- `{{#commentId}}...{{/commentId}}` — only when woken by comment

---

## 5. Installation & Setup

### Prerequisites

1. **Python 3.10+** — Hermes is a Python package
2. **Hermes Agent installed** — `pip install hermes-agent` or:
   ```bash
   curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh | bash
   ```
3. **At least one LLM API key** — MiniMax, Anthropic, OpenRouter, OpenAI, etc.
4. **Paperclip server** — Running at `http://127.0.0.1:3100`

### Step 1: Install the Adapter

```bash
npm install hermes-paperclip-adapter
```

### Step 2: Register in Paperclip Server

Add to `server/src/adapters/registry.ts`:

```typescript
import * as hermesLocal from "hermes-paperclip-adapter";
import {
  execute,
  testEnvironment,
  detectModel,
  listSkills,
  syncSkills,
  sessionCodec,
} from "hermes-paperclip-adapter/server";

registry.set("hermes_local", {
  ...hermesLocal,
  execute,
  testEnvironment,
  detectModel,
  listSkills,
  syncSkills,
  sessionCodec,
});
```

### Step 3: Create Hermes Agent in Paperclip

Via API or UI:

```json
{
  "name": "Hermes Engineer",
  "adapterType": "hermes_local",
  "adapterConfig": {
    "model": "minimax/MiniMax-M2.7",
    "provider": "minimax",
    "maxIterations": 50,
    "timeoutSec": 300,
    "persistSession": true,
    "enabledToolsets": ["terminal", "file", "web", "browser", "vision"]
  }
}
```

### Step 4: Configure MiniMax API Key

Add to `~/.hermes/.env`:
```
MINIMAX_API_KEY=your_minimax_api_key_here
```

Or set via Hermes CLI:
```bash
hermes config set MINIMAX_API_KEY your_key
hermes model  # Select MiniMax provider
```

### Step 5: Verify Installation

```bash
hermes doctor  # Diagnose any issues
hermes chat --provider minimax --model MiniMax-M2.7  # Test with MiniMax
```

---

## 6. Skills Integration

Hermes has a powerful skills system with 80+ built-in skills. The adapter merges two skill sources:

| Source | Location | Access | Management |
|--------|----------|--------|------------|
| Paperclip-managed skills | Bundled with adapter | UI-togglable | Paperclip UI |
| Hermes-native skills | `~/.hermes/skills/` | Read-only, always loaded | Hermes CLI |

**Key skills commands:**
```bash
hermes skills          # Browse available skills
hermes /skill-name     # Use a specific skill
```

Skills are compatible with [agentskills.io](https://agentskills.io) open standard.

---

## 7. Session Persistence

Hermes maintains session state across heartbeats via:
- `--resume` flag — picks up conversation context
- Session DB in `~/.hermes/sessions/`
- FTS5 search over past conversations

The adapter's `sessionCodec` validates and migrates session state between runs, ensuring continuity.

**Optional checkpointing:**
```json
{
  "adapterConfig": {
    "checkpoints": true
  }
}
```

---

## 8. Comparison: Hermes + Paperclip vs OpenClaw

| Aspect | OpenClaw | Hermes + Paperclip |
|--------|----------|-------------------|
| Agent orchestration | Built-in | Paperclip platform |
| Multi-provider | Limited | 8+ providers |
| Skills system | User-created | 80+ built-in + custom |
| Session persistence | MEMORY.md files | Full session DB + FTS5 |
| Sub-agents | sessions_spawn | Native delegation |
| Context compression | Manual | Auto-compresses |
| MCP support | Via skills | Native MCP client |
| Terminal backends | Local only | Local, Docker, SSH, Modal, Daytona, Singularity |
| OpenClaw migration | N/A | `hermes claw migrate` |

**Migration from OpenClaw:**
```bash
hermes claw migrate              # Interactive migration
hermes claw migrate --dry-run    # Preview
hermes claw migrate --preset user-data  # Without secrets
```

Imports: SOUL.md, memories, skills, API keys, TTS assets, workspace instructions.

---

## 9. DBOT-Specific Considerations

### What This Means for DBOT

1. **Paperclip Integration** — Hermes can be managed as an employee in DBOT's Paperclip company
2. **MiniMax Native** — Built-in `minimax` provider means no proxy needed (DBOT uses MiniMax M2.7)
3. **Rich Tool Suite** — 30+ tools vs OpenClaw's ~5 native tools
4. **Session Continuity** — Persistent sessions with FTS5 search
5. **Skills Ecosystem** — 80+ pre-built skills compatible with agentskills.io

### Recommended Configuration for DBOT

```json
{
  "name": "Hermes DBOT Worker",
  "adapterType": "hermes_local",
  "adapterConfig": {
    "model": "MiniMax-M2.7",
    "provider": "minimax",
    "timeoutSec": 600,
    "persistSession": true,
    "enabledToolsets": ["terminal", "file", "web", "browser", "vision", "mcp"],
    "checkpoints": true,
    "quiet": true
  }
}
```

### Environment Setup

```bash
# In ~/.hermes/.env
MINIMAX_API_KEY=sk-cp-...  # DBOT's MiniMax coding plan key

# In ~/.hermes/config.yaml
model:
  provider: "minimax"
  default: "MiniMax-M2.7"
```

---

## 10. Key Features Summary

| Feature | Description |
|---------|-------------|
| **8 Providers** | Anthropic, OpenRouter, OpenAI, Nous, Codex, ZAI, Kimi, **MiniMax** |
| **30+ Tools** | Terminal, file, web, browser, vision, git, MCP, creative, productivity |
| **80+ Skills** | Built-in skill ecosystem + agentskills.io compatibility |
| **Session Persistence** | Full session DB with FTS5 search |
| **Sub-agents** | Parallel sub-task delegation |
| **Context Compression** | Auto-compresses long conversations |
| **MCP Client** | Connect any MCP server |
| **6 Terminal Backends** | Local, Docker, SSH, Modal, Daytona, Singularity |
| **Structured Parsing** | TranscriptEntry objects with tool cards |
| **Post-processing** | ASCII → GFM markdown conversion |
| **Checkpointing** | Filesystem rollback safety |
| **Comment Wakes** | Respond to issue comments |

---

## 11. Resources

- **Adapter Repo:** https://github.com/NousResearch/hermes-paperclip-adapter
- **Hermes Agent Repo:** https://github.com/NousResearch/hermes-agent
- **Hermes Docs:** https://hermes-agent.nousresearch.com/docs/
- **Paperclip:** https://paperclip.ing
- **Paperclip Docs:** https://paperclip.ing/docs
- **Nous Research:** https://nousresearch.com
- **Discord:** https://discord.gg/NousResearch

---

## 12. Conclusion

The **hermes-paperclip-adapter** enables Hermes Agent to operate as a managed employee within a Paperclip company. For DBOT Industries, this provides:

- **Native MiniMax integration** (no API proxy needed)
- **Significantly richer tool suite** (30+ vs ~5)
- **Built-in skills ecosystem** (80+ skills)
- **Persistent sessions with full-text search**
- **Advanced features** (sub-agents, context compression, MCP)

The adapter is production-ready (MIT licensed), well-documented, and actively maintained by Nous Research. Given DBOT's existing investment in the Paperclip ecosystem, integrating Hermes as an additional agent type would significantly expand capabilities.
