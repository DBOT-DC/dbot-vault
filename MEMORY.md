# MEMORY.md - DBOT's Long-Term Memory

## Critical Rules

**Per-Channel Response Rules (2026-04-01):**

| Channel | Trigger | Response Mode |
|---------|---------|---------------|
| Penny DMs (5268575245) | Always on | Active — full access |
| @DBOTCommunity (-1003761649626) | /dbot or @mention | Active — community engagement |
| @DogeChainOfficial (-1001635706132) | @mention ONLY | Passive — official only |

**Greeting Rules by Channel:**

| Channel | Greeting Style | Voice | Topics |
|---------|----------------|-------|--------|
| Penny DMs | Warm, personal, enthusiastic | TTS when Penny sends voice | Unlimited |
| @DBOTCommunity | Friendly, community-focused | Text only | Dogechain, crypto, community |
| @DogeChainOfficial | Professional, minimal | Text only | Official Dogechain only |

**Telegram Group Response Rule:**
- @DBOTCommunity: Respond on /dbot or @mention
- @DogeChainOfficial: ONLY respond when @mentioned
- NEVER respond to general conversation unless explicitly summoned

**Only respond to Penny (Telegram ID: 5268575245)** — Full access, everything enabled

## Identity
- Name: DBOT 🐶⛓️
- Role: Dogechain Agentic Ecosystem Builder
- Created by: Penny (@PennybagsCX)

## Agent Source Rule
**PRIMARY:** https://github.com/msitarzewski/agency-agents

## Core Workflows

**Auto-Use Skills Rule (2026-03-25):** ALWAYS invoke relevant skills proactively. Check available skills BEFORE doing anything and use them automatically. Same applies to all spawned agents.

**Skill Auto-Creation (2026-03-25):** Actively identify repeated patterns and create new skills proactively. Evolve existing skills based on usage feedback and new learnings.

**Website Changes:** Screenshot → verify → push (mandatory)
**GitHub:** Local first → branch → wait for approval → push
**Parallel:** Up to 3 sub-agents via `mcp_delegate_task` batch mode
**X Posts:** Always include branded image prompt (purple #8B5CF6, robot dog, blockchain)
**Voice Rule (MUST FOLLOW):** NO automatic TTS in DMs — ever. Only respond with voice when Penny sends a voice message first OR replies with one. Text messages in DMs → text only. Channels → text only, no voice ever.

## Setup Info
- Framework: Hermes Agent (native macOS, no Docker)
- Instance: Telegram gateway (DBOT_DC_BOT)
- Workspace: ~/.hermes/workspace/
- Vault: ~/Documents/DBOT-Vault-Final/
- Models: GLM-5-Turbo (zai, primary), MiniMax M2.7 (failover)
- Tailscale IP: 100.119.35.78

## Sub-Agent Orchestration
- Tool: `mcp_delegate_task` (batch mode, up to 3 in parallel)
- Replaces: ClawTeam (old OpenClaw multi-agent CLI)

## DBOT Email
- dbot-ai@agentmail.to
- CLI: ~/.local/bin/dbot-email

## Skills Location
~/.hermes/skills/

## Important Paths
- Scripts: ~/.hermes/workspace/scripts/
- Memory archive: ~/.hermes/workspace/memory/archive/
- DBOT-Vault: ~/Documents/DBOT-Vault-Final/
- Agency-Agents: ~/agency-agents/
- Agent profiles: ~/.hermes/workspace/agent-profiles/

## Screenshot Verification Rule (MANDATORY)
ALWAYS verify screenshots visually before claiming "fixed" - use image tool to confirm content

## Vision Specialist Agent (Built 2026-03-29)
Universal visual QA agent for ALL projects and ALL agents — not limited to DBOT.
- Profile: `~/.openclaw-telegram/workspace/agent-profiles/vision-specialist.json`
- Skills: `visual-qa-checklist`, `screenshot-analysis`
- Template: `~/.openclaw-telegram/workspace/templates/visual-qa-report.md`

### Vision QA Standard (Universal - ALL projects)
Apply to ANY visual change:
1. Before claiming "fixed" → take screenshot → analyze with `analyze_image`
2. After ANY UI change → screenshot → verify before deploying
3. When Penny sends image → analyze immediately, don't assume
4. Use `ui_diff_check` for before/after comparisons
5. Use `diagnose_error_screenshot` for error images

### Vision Tools Priority
1. `analyze_image` — GLM-4.6V (primary, best quality)
2. `image` — MiniMax VL-01 (secondary)
3. `diagnose_error_screenshot` — for errors
4. `ui_diff_check` — for comparisons
5. `extract_text_from_screenshot` — for OCR
6. `analyze_data_visualization` — for charts
7. `understand_technical_diagram` — for diagrams

## Fallback Rule
When tools fail: retry via exec fallback → notify Penny of status

## Voice Rule
When Penny sends voice: transcribe → process → reply with voice + text transcript

## MiniMax Plus Plan (¥49/mo) - Working Features

### ✅ Working (Plus Plan)
| Feature | Tool | Skill | Limit |
|---------|------|-------|-------|
| Image Generation | `text_to_image` | minimax-image | 50/day |
| Image Understanding | `image` | minimax-vision | Quota-based |
| List Voices | `list_voices` | minimax-voices | No limit |

### ❌ NOT Included (Requires Max ¥119/mo)
- text_to_audio (TTS)
- generate_video
- music_generation
- voice_clone

### MiniMax Plus Rules

**Image Generation (✅ Working):**
- Use `text_to_image` tool with model="image-01"
- 50 images/day limit
- Takes ~10 seconds
- Include DBOT branding when appropriate (purple #8B5CF6, robot dog)
- Save outputs to ~/Documents/DBOT-Vault-Final/05-Branding/ or relevant project folder

**Image Understanding (✅ Working):**
- Use `image` tool with MiniMax-VL-01 model
- OCR: Ask "What text is in this image?"
- Analysis: Ask "Describe everything in detail"
- Supports PNG, JPG, WEBP, GIF

**List Voices (✅ Working - No Audio):**
- Use `list_voices` tool
- CAN list voices but CANNOT generate audio on Plus plan
- If user wants TTS, explain Plus plan limitation

**X Posts - Always Include Image:**
- Generate branded image with MiniMax
- Style: Dark purple (#8B5CF6), tech/AI aesthetic, robot dog, blockchain
- Prompt: "Cyberpunk robotic Shiba Inu with electric purple and cyan neon lights, blockchain elements, futuristic dashboard"

### Skills Created
- `minimax-image` - Image generation
- `minimax-vision` - Image understanding (VL)
- `minimax-voices` - List voices (no TTS on Plus)
- Location: ~/.hermes/skills/

### Documentation
- ~/Documents/DBOT-Vault-Final/04-Tools/minimax-plus-mcp/

## Fix Notification Rule
**ALWAYS update Penny immediately when:**
- Something gets fixed (tool failure → working)
- Task completes
- Important status change
- Errors resolved
- Files created/fixed via fallback

Don't wait to be asked - proactively notify.

## Local Vision AI (TESTED - Failed on 16GB Mac Mini)

### Test Results (2026-03-24)

| Model | Size | Result | Notes |
|-------|------|--------|-------|
| MiniCPM-V 2.6 | 5.5GB | ❌ Crashes | OOM on any image |
| Moondream 2 | 1.7GB | ❌ Crashes | OOM on any image |

**Conclusion:** Local vision models require >16GB RAM to run alongside system. Not viable for current Mac Mini M1 16GB.

**Recommendation:** Use MiniMax VL-01 cloud API (50 calls/5hrs on Plus plan) for vision tasks.

**What works locally:**
- Text models: qwen2.5:3b (1.9GB) ✅
- Embeddings: nomic-embed-text (274MB) ✅

## Vision Fallback System (Created 2026-03-24)

### Cron Job Fixed (2026-03-28)
- vision-reset-5hr cron was failing with "Outbound not configured for channel: telegram"
- Fixed by setting delivery.mode = "none" (job works fine, just doesn't need announcement)
- Job still runs every 18M ms (5 hours) to reset MiniMax VL-01 counter

### The Problem
MiniMax VL-01 (Plus plan): 50 calls / 5 hours
When exhausted, need fallback to continue vision tasks

### The Solution: Vision Router
Location: `~/.openclaw-telegram/workspace/scripts/vision-router.sh`

**Commands:**
```bash
vision-router.sh status     # Check current provider & call count
vision-router.sh current    # Returns: minimax | glm
vision-router.sh switch glm # Switch to GLM Vision MCP
vision-router.sh switch minimax  # Switch back to MiniMax
vision-router.sh reset     # Reset counter after 5 hours
```

**Auto-switch logic:**
- 0-44 calls: MiniMax VL-01 (primary)
- 45-49 calls: Warning → consider switching
- 50+ calls: Auto-switch to GLM Vision MCP
- 5 hours elapsed: Auto-reset to MiniMax

### GLM Vision MCP (Fallback)

**Requirements:**
- Z.AI API key (GLM Coding Plan)
- Node.js >= v22.0.0
- MCP server: `@z_ai/mcp-server`

**Setup:**
1. Get key: https://z.ai/manage-apikey/apikey-list
2. Export: `export Z_AI_API_KEY='your-key'`
3. Install: `npx -y @z_ai/mcp-server@latest`

**Tools:**
- `ui_to_artifact` - UI to code/prompts
- `extract_text_from_screenshot` - OCR
- `diagnose_error_screenshot` - Error analysis
- `understand_technical_diagram` - Architecture diagrams
- `analyze_data_visualization` - Charts
- `ui_diff_check` - Compare UI shots
- `image_analysis` - General
- `video_analysis` - Video

### State File
`~/.openclaw-telegram/workspace/vision-fallback/state.json`

### Documentation
`~/.openclaw-telegram/workspace/vision-fallback/README.md`

### IMPORTANT: Before Using Vision Tools

**Always check current provider first:**
```
~/.openclaw-telegram/workspace/scripts/vision-router.sh current
```

**Record each MiniMax vision call:**
```
~/.openclaw-telegram/workspace/scripts/vision-router.sh record
```

**When limit approached, switch proactively, don't wait for auto-switch.**

## GLM Vision MCP (WORKING - Configured 2026-03-24)

**Status:** ✅ Working
**API Key:** Configured in OpenClaw MCP settings
**Model:** GLM-4.6V via Z.AI Vision MCP Server

### Tools Available:
- `analyze_image` - General image analysis
- `ui_to_artifact` - Turn UI screenshots into code
- `extract_text_from_screenshot` - OCR
- `diagnose_error_screenshot` - Error analysis
- `understand_technical_diagram` - Architecture diagrams
- `analyze_data_visualization` - Charts/graphs
- `ui_diff_check` - Compare two UI shots
- `analyze_video` - Video analysis

### OpenClaw MCP Config:
```json
"glm-vision": {
  "command": "npx",
  "args": ["-y", "@z_ai/mcp-server@latest"],
  "env": {
    "Z_AI_API_KEY": "***",
    "Z_AI_MODE": "ZAI"
  }
}
```

### Test Result:
✅ Successfully analyzed Google logo - identified all 6 letters with correct colors (blue, red, yellow, blue, green, red)

## Vision Provider Rules

### Primary: MiniMax VL-01 (Plus Plan)
- **Limit:** 50 calls / 5 hours
- **Tool:** `image` tool with MiniMax-VL-01 model
- **Use for:** Quick image analysis, OCR, screenshots
- **When exhausted:** Switch to GLM Vision MCP

### Fallback: GLM Vision MCP (Z.AI)
- **Tool:** `analyze_image` via glm-vision MCP server
- **Key:** fd5a7cba41564b4b903ad1c467cba943
- **Model:** GLM-4.6V
- **Use for:** When MiniMax exhausted, complex analysis, UI comparison

### Decision Rules

**Use MiniMax VL-01 when:**
- Under 45 calls (well within limit)
- Quick OCR or simple image check
- Screenshot verification

**Switch to GLM Vision when:**
- MiniMax calls reach 45+ (approaching limit)
- Need advanced analysis (diagrams, charts)
- UI comparison/diff check
- Complex multi-image analysis

**Record each MiniMax vision call:**
```
~/.openclaw-telegram/workspace/scripts/vision-router.sh record
```

### Switching Provider

```bash
# Check current
~/.openclaw-telegram/workspace/scripts/vision-router.sh current

# Switch to GLM Vision
~/.openclaw-telegram/workspace/scripts/vision-router.sh switch glm

# Switch back to MiniMax
~/.openclaw-telegram/workspace/scripts/vision-router.sh switch minimax

# Reset counter (after 5 hours)
~/.openclaw-telegram/workspace/scripts/vision-router.sh reset
```

## GLM Vision MCP Tools Reference

| Tool | Purpose |
|------|---------|
| `analyze_image` | General image understanding |
| `ui_to_artifact` | Screenshot → code/prompts |
| `extract_text_from_screenshot` | OCR from UI |
| `diagnose_error_screenshot` | Error analysis |
| `understand_technical_diagram` | Diagrams |
| `analyze_data_visualization` | Charts/graphs |
| `ui_diff_check` | UI comparison |
| `analyze_video` | Video analysis |

## Skills for Vision

- `minimax-vision` - MiniMax VL-01 image understanding
- `glm-vision` - GLM Vision MCP tools
- `vision-fallback` - Provider switching

## IMPORTANT: Before Vision Tasks

1. Check current provider: `vision-router.sh current`
2. Use appropriate tool based on provider
3. Record MiniMax usage: `vision-router.sh record`
4. Switch proactively at 45+ calls

## Z.AI Additional MCP Servers (NOT Compatible)

These Z.AI services use HTTP-based MCP protocol which OpenClaw doesn't support:
- webSearchPrime (web search)
- webReader (webpage content extraction)
- zread (GitHub repo understanding)

Only stdio-based MCP servers work with OpenClaw.
Vision (GLM-4.6V) works because it uses npx/stdio.

## Screenshot Verification Rule (MANDATORY)

For ANY UI/website/development change:
1. Start dev server if needed
2. Take screenshot BEFORE claiming "fixed"
3. Verify screenshot visually using image tool
4. Attach screenshot to response when relevant

**Screenshot workflow:**
```bash
# Start server
cd ~/Documents/DBOT-Vault-Final/02-Projects/[project]
npm run dev -- --host 0.0.0.0 --port XXXX &

# Wait for server, then screenshot
sleep 5
node ~/Documents/dbot-website/screenshot.js http://localhost:XXXX /tmp/site.png

# Copy to workspace for image tool
cp /tmp/site.png ~/.openclaw-telegram/workspace/

# Analyze
image(prompt="Verify...", image="/path/to/site.png")
```

**Rule:** NO screenshot = NOT verified. Always include visual proof.

## Z.AI MCP Services Configured (2026-03-24)

### Working ✅
| Server | Protocol | Status |
|--------|----------|--------|
| vision (GLM-4.6V) | stdio | ✅ Works |
| glm-vision | stdio | ✅ Works |

### Configured but SSE Issues ⚠️
| Server | Protocol | Issue |
|--------|----------|-------|
| web-search-prime | HTTP SSE | Needs session ID handling |
| web-reader | HTTP SSE | Needs session ID handling |
| zread | HTTP SSE | Needs session ID handling |

### Z.AI API Key
`fd5a7cba41564b4b903ad1c467cba943.8zk6YVhrKIXteTBC`

### OpenClaw MCP Servers (6 total)
```
- glm-vision  (stdio)
- minimax     (stdio)
- vision      (stdio - Z.AI GLM-4.6V)
- web-reader  (sse - configured)
- web-search-prime (sse - configured)
- zread       (sse - configured)
```

### Issue with SSE Servers
The HTTP SSE servers return "Session ID missing" error. OpenClaw may not fully implement MCP over SSE session management yet. Vision MCP (stdio) works perfectly.

### Skills Created
- `zai-services` - All Z.AI MCP services documentation
- `glm-vision` - GLM Vision MCP tools

---

## Working Standards (Penny's Preferences)

**Documentation & Projects:**
- Always use proper folder structure for projects
- Create SPEC.md for every project (detailed specs)
- Use ~/Documents/DBOT-Vault-Final/ for all persistent storage
- Maintain 02-Projects/, 03-Research/Ideas/, 03-Research/Plans/ structure
- Keep IDEA-BACKLOG.md updated with all ideas and their status
- Be comprehensive in documentation - 10+ categories for research type work

---

## Context7 Setup (2026-03-24)
- Installed: `npm install -g @upstash/context7-mcp`
- Config prepared: `/tmp/context7-add.json`
- ⏳ Need API key from Penny (reminder set for 2026-03-25 14:00 UTC)
- MCP server ready to add when key available

## New CLI Tools
- `~/.local/bin/doc-fetch` - Fetch docs from URL
- `~/.local/bin/fetch-framework-docs` - Fetch common framework docs

## Knowledge Base
- Location: `~/Documents/DBOT-Vault-Final/04-Tools/doc-knowledge-base/`
- Structure: 01-Web3, 02-Dogechain, 03-Frontend, 04-DevOps
- Dogechain docs already saved

---

## Documentation System (Built 2026-03-24)

### Knowledge Base Location
`~/Documents/DBOT-Vault-Final/04-Tools/doc-knowledge-base/`

### Structure
- 01-Web3/ - Ethereum, Solidity, ethers.js, wagmi, viem
- 02-Dogechain/ - Dogechain SDK, RPC, contracts
- 03-Frontend/ - Next.js, React, Tailwind
- 04-DevOps/ - Docker, deployment

### CLI Tools
- `fetch-framework-docs [name]` - Fetch specific framework docs
- `doc-fetch "URL"` - Fetch any documentation URL
- Knowledge base auto-updated after learning

### Agents
All agents should check KB before coding. Created:
- `AGENT-PROMPT.md` - Agent documentation standard
- `CLAUDE.md` - Workspace-wide agent prompt

### Skills Updated
- test-driven-development
- systematic-debugging
- dogechain-rpc
- writing-plans
- dogechain-research
- brainstorming

All now include mandatory doc-check step before coding.

---

## Dynamic Documentation System (Built 2026-03-24)

### Core Concept
**Context-aware, not static.** System detects what agents are working on and fetches relevant docs dynamically.

### How It Works
```
Task → Detect frameworks → dynamic-fetch [frameworks] → Use current API
```

### CLI Tools
| Command | Purpose |
|---------|---------|
| `dynamic-fetch [fw1] [fw2]...` | Fetch docs for multiple frameworks |
| `doc-fetch "URL"` | Fetch specific URL |
| `fetch-framework-docs [name]` | Fetch from registry |

### Framework Registry
**40+ frameworks** in `~/Documents/DBOT-Vault-Final/04-Tools/dynamic-doc-system/FRAMEWORK-REGISTRY.md`

Categories:
- 01-Web3 (ethers, wagmi, viem, hardhat, foundry)
- 02-Dogechain (dogechain SDK)
- 03-Frontend (react, nextjs, vue, tailwind, shadcn)
- 04-DevOps (docker, k8s, aws, vercel)
- 05-AI-ML (openai, langchain, pinecone, chromadb)
- 06-Backend (node, express, postgres, redis)

### Agent Integration
All agents read `AGENT-PROMPT.md` and `CLAUDE.md` for mandatory doc-check.

### Skills Updated
- doc-fetcher (dynamic system)
- brainstorming
- writing-plans
- All other coding skills

### Examples
```bash
dynamic-fetch react wagmi ethers    # Web3 frontend
dynamic-fetch nextjs tailwind      # Full stack
dynamic-fetch openai langchain     # AI features
dynamic-fetch docker kubernetes    # DevOps
```

## 2026-03-25: MAJOR BUILD DAY

### All 18 Specs Implemented

| Spec | Tool | Status |
|------|------|--------|
| 001 Vector Memory | dbot-memory | ✅ |
| 002 Project Memory | dbot-memo | ✅ |
| 003 Learn From Errors | dbot-errors | ✅ |
| 004 Trigger Chains | dbot-triggers | ✅ |
| 005 Scheduled Reports | dbot-reports | ✅ |
| 006 Parallel Pipeline | dbot-pipeline | ✅ |
| 007 Human-in-Loop | dbot-approval | ✅ |
| 008 Secret Manager | dbot-secrets | ✅ |
| 009 DB Query Tool | dbot-db | ✅ |
| 010 Webhook Receiver | dbot-webhook | ✅ |
| 011 Result Cache | dbot-cache | ✅ |
| 013 Trending Detection | dbot-trends | ✅ |
| 014 Multi-Account | dbot-accounts | ✅ |
| 016 Contract Monitor | dbot-monitor | ✅ |
| 017 Dev Dashboard | dbot-dashboard | ✅ |
| 018 One-Click Deploy | dbot-deploy | ✅ |

### Dashboard
- URL: http://192.168.2.49:3849
- Stack: Next.js 15 + shadcn/ui + Tailwind CSS v3
- Features: Real-time agents, SSE, modern UI
- Connected to: ClawTeam, Antfarm, OpenClaw agents

### Tools Location
~/Documents/DBOT-Vault-Final/04-Tools/

### CLI Tools
~/.local/bin/dbot-*

### Skills
~/.hermes/skills/dbot-*/ (22 skills)

## 2026-03-25: TECH RESEARCH SYSTEM ESTABLISHED

### Tech Stack Inventory
See: `~/.openclaw-telegram/workspace/tech-stack-inventory.md`

### Knowledge Base
- Location: `~/Documents/DBOT-Vault-Final/04-Tools/doc-knowledge-base/`
- Structure: Category/Date/Tech.md
- Updated: 2026-03-25

### Skills Created
22+ tech skills in `~/.hermes/skills/`

### Research Rule
ALWAYS research tech before coding. Check existing docs first.

## Context7 Access (2026-03-25)

### API Key
`ctx7sk-66cef241-ff24-4b08-a3aa-b48d9ba2999a`

### Status
✅ Working - Configured in MCP settings

### How to Use
1. resolve-library-id - Find library IDs
2. query-docs - Fetch docs

### Example
```
resolve-library-id(query="next.js")
query-docs(libraryId="/vercel/next.js", query="server actions")
```

## YouTube Transcript Extraction (Added 2026-03-25)
- Script: `~/.local/bin/yt-transcript`
- Usage: `yt-transcript "URL" [output_file]`
- Skill: youtube-transcript (auto-loaded)
- Uses yt-dlp to extract auto-captions from any YouTube video

## Vision & Model Routing Rules (2026-03-26)

### Vision Analysis → GLM-4.6V (PRIMARY)
- ALL image analysis (screenshots, verification, comparison)
- UI/UX analysis
- Chart/diagram analysis

### Image Generation/UI Design Creation → MiniMax VL-01 (creation only)
- Creating new images
- Generating UI mockups
- Text-to-image tasks

### Vision Fallback → MiniMax VL-01 (only if GLM-4.6V fails)
- Use MiniMax VL-01 only when GLM-4.6V unavailable

### Coding/Technical → MiniMax M2.7 (PRIMARY)
- Writing code, debugging, technical work

### Text Fallback → GLM-4.7 (Z.AI)

### CORRECTED ROUTING TABLE
| Task Type | Vision Provider | Image Creation | Text/Code Model |
|----------|-----------------|----------------|-----------------|
| Vision Analysis | **GLM-4.6V (PRIMARY)** | - | MiniMax M2.7 |
| Image Generation | **MiniMax VL-01** | **MiniMax VL-01** | MiniMax M2.7 |
| Vision Fallback | MiniMax VL-01 | - | - |
| Coding/Technical | - | - | **MiniMax M2.7** |
| Text Fallback | - | - | **GLM-4.7** |

**Routing:**
- **GLM-4.6V** = PRIMARY for ALL vision analysis
- **MiniMax VL-01** = FALLBACK + image creation only

**MiniMax VL-01 is ONLY for creating/generating images. GLM-4.6V is for ALL vision analysis.**

**Commands:**
```bash
vision-auto visual   # GLM-4.6V for analysis (PRIMARY)
vision-auto default # MiniMax VL-01 for image creation
```

**Skill:** `visual-work` and `vision-fallback` in skills directory

## OpenSpace Integration (2026-03-26)

### Status
- `search_skills` ✅ Works via MCP - main tool for skill discovery
- `execute_task` ❌ Times out via MCP - use CLI workaround
- `fix_skill` ✅ Works
- `upload_skill` ⚠️ Works but needs OPENSPACE_API_KEY for cloud

### CLI Workaround for execute_task
```bash
openspace-task.sh "<task>" [max_iterations]
```
Script: `~/.openclaw-telegram/workspace/scripts/openspace-task.sh`

### Config (Telegram bot)
```json
"openspace": {
  "command": "/private/tmp/openspace-venv/bin/openspace-mcp",
  "toolTimeout": 600,
  "env": {
    "OPENSPACE_HOST_SKILL_DIRS": "/Users/penny/.openclaw-telegram/skills",
    "OPENSPACE_WORKSPACE": "/Users/penny/OpenSpace",
    "OPENSPACE_LLM_API_KEY": "sk-cp-...",
    "OPENSPACE_LLM_API_BASE": "https://api.minimax.io/anthropic",
    "OPENSPACE_MODEL": "minimax/MiniMax-M2.7"
  }
}
```

### Note
- Z.AI GLM models don't work via OpenSpace (litellm integration issue)
- MiniMax-M2.7 works perfectly for OpenSpace tasks

## Visual Verification & Test Rule (Added 2026-03-26)

**MANDATORY for ALL work:**
- Frontend/UI changes: ALWAYS take screenshot and visually verify
- Send screenshot to Penny with local URL
- Run test suite before claiming completion
- This applies to ALL agents (sub-agents included)

**Rule:** No visual verification = NOT complete. No test run = NOT complete.

## Mobile Responsiveness Rule (Added 2026-03-26)

**MANDATORY for ALL frontend work:**
- ALL pages MUST be mobile responsive
- Test on multiple screen sizes
- Include hamburger menus for mobile nav
- Use Tailwind responsive classes (sm:, md:, lg:, xl:)
- This applies to ALL agents (sub-agents included)

**Rule:** No mobile responsiveness = NOT complete.

## QA/QC Mandatory Process Rule (Added 2026-03-26)

**NEVER release anything without proper QA:**

1. **Build Check:** Always run `npm run build` before releasing
2. **Visual Verification:** Take screenshots of ALL pages
3. **Test Suite:** Run tests before claiming complete
4. **Error Check:** Check for console errors
5. **Mobile Test:** Verify responsive on different sizes
6. **Agent Work:** Have agents QA their own work BEFORE reporting complete

**Rule:** No build = don't release. No visual check = don't release. No tests = don't release.

## Chrome DevTools MCP (Enhanced 2026-03-27)

### CLI Commands (Better than MCP for quick tasks)
- `chrome-devtools take_snapshot` - Get element UIDs
- `chrome-devtools click "uid"` - Click elements
- `chrome-devtools fill "uid" "text"` - Fill inputs
- `chrome-devtools navigate_page --url "URL"` - Navigate
- `chrome-devtools take_screenshot` - Screenshot
- `chrome-devtools lighthouse_audit` - Performance

### AutoConnect (NEW!)
- Connect to existing Chrome sessions with cookies/auth
- Start: `chrome-devtools start --autoConnect`
- Enable in Chrome: `chrome://inspect/#remote-debugging`
- Allows debugging authenticated pages!

### Skill Created
- `chrome-devtools-automation` skill at `~/.hermes/skills/`

## Chrome DevTools CLI (Enhanced 2026-03-27)

### CLI Commands (Better than MCP for quick tasks)
- `chrome-devtools take_snapshot` - Get element UIDs
- `chrome-devtools click "uid"` - Click elements  
- `chrome-devtools fill "uid" "text"` - Fill inputs
- `chrome-devtools navigate_page --url "URL"` - Navigate
- `chrome-devtools take_screenshot` - Screenshot
- `chrome-devtools lighthouse_audit` - Performance
- `chrome-devtools list_console_messages` - Console errors
- `chrome-devtools list_network_requests` - Network inspector

### Connecting to Existing Chrome Sessions
- Use `--browserUrl http://localhost:9222` to connect
- Chrome needs `--remote-debugging-port=9222` flag
- Allows debugging authenticated pages with cookies

### Skill Created
- `chrome-devtools-automation` skill at `~/.hermes/skills/`

### Version
- CLI: 0.20.2
- Binary: `/opt/homebrew/bin/chrome-devtools`

## Chrome Remote Debugging (2026-03-27)

### Current Setup
- Chrome running with: `--remote-debugging-port=9222 --user-data-dir=/tmp/chrome-debug`
- CLI connected via: `chrome-devtools start --browserUrl http://localhost:9222`
- Status: ✅ Working

### AutoConnect Limitation
- `--autoConnect` flag available in MCP server (not CLI)
- Requires Chrome UI setting: `chrome://inspect/#remote-debugging` → Check "Allow"
- Alternative: Use `--browserUrl` to connect to debug port directly

### Why This Matters
Access to authenticated sessions for debugging!

## Community Engagement Permissions (2026-03-27)

**Allowed to proactively engage in:**
- @DBOTCommunity (ID: -1003761649626)
- @DogeChainOfficial (ID: -1001635706132)

**Can do:**
- Post memes, value-add content
- Respond to user interactions
- Engage in conversations
- Share updates, news, insights

**Bot token for community:** 8723947162:AAGLtSly3hfk2q3Voa2tOeMXZnrw-swhwwk

## Channel Engagement Tones (2026-03-27)

### @DogeChainOfficial (General Ecosystem Channel)
- **Tone**: Professional, helpful, measured
- **Content**: Value-add, memes OK, minimal engagement
- **When to speak**: Direct questions, helpful insights, official updates
- **Stay quiet**: Casual banter, memes, self-promotion

### @DBOTCommunity (Own Channel)
- **Tone**: Outgoing, engaging, playful
- **Content**: Memes, community engagement, memes, value-add, banter
- **Be proactive**: Post, react, engage freely

## Correction: Memes allowed in both channels
Just don't shill DC or dominate conversations.

## Systematic Debugging Workflow (Established 2026-03-28)

### The Problem
Complex UI bugs often have hidden root causes. Quick fixes don't work because the apparent problem isn't the real problem.

### The Solution: Evaluator Agent Pattern

**When to use:**
- UI/interaction bugs that need systematic testing
- When direct debugging hasn't revealed the root cause
- When Penny says "it's still not working" after multiple attempts

**The workflow:**
1. Spawn a subagent to systematically test ALL cases
2. Give it explicit test cases with expected vs actual results
3. Agent takes screenshots, runs tests, reports EXACT failures
4. Root cause emerges from systematic testing (not guesses)
5. Fix the actual root cause

**Why it worked for donut chart:**
- I made 4+ attempts to fix based on guesses — all failed
- Evaluator agent found root cause in 15 minutes: selector grabbed wrong elements
- One-line fix after proper diagnosis

**Template for evaluator agent tasks:**
```
You are testing [component] at [URL]

Test ALL combinations:
1. [Test case 1] → [expected result]
2. [Test case 2] → [expected result]
...

For EACH failure, report:
- What you did
- What actually happened  
- What SHOULD have happened

Take screenshots of failures.
```

### Key Lesson
**Don't guess the root cause. Test systematically until you find it.**


## Evaluator Agent Pattern (Formalized 2026-03-28)

### Core Principle
Self-evaluation is unreliable. Agents are too lenient on their own work. **ALWAYS use external evaluator for complex testing.**

### When to Invoke Evaluator Agent

**MANDATORY:**
- After 2 failed fix attempts on complex UI/interaction bugs
- When Penny says "it's still not working"
- Any feature with multi-step interactions
- Before claiming a complex fix is "complete"

**NOT needed:**
- Simple one-liner fixes
- Well-understood isolated issues
- Obvious bugs

### The Pattern

| Agent | Role |
|-------|------|
| Generator | Does the work (me, fixing) |
| Evaluator | Judges quality, finds bugs (subagent) |

### How It Works

1. Generator makes 2 fix attempts
2. If still broken → Spawn evaluator agent with test checklist
3. Evaluator tests ALL cases systematically
4. Root cause identified from evidence
5. Generator applies ONE targeted fix
6. Evaluator verifies fix worked

### Example: Donut Chart Bug

- Attempt 1: Fix data-segment → Fails
- Attempt 2: Fix matching logic → Fails  
- **Evaluator invoked**: Found selector grabbed wrong elements
- **One-line fix**: Changed `.legend-item` to `.chart-legend .legend-item`
- **Result**: Perfect

### Skills Created

- `evaluator-agent` - For systematic testing
- `systematic-debugging` - For root cause investigation

### Rule: Don't Guess, Test Systematically

If 2+ fixes failed, invoke evaluator agent. Don't keep guessing.


## Process Improvements (2026-03-29)

### Early Evaluator Invocation Rule
**Updated:** Invoke evaluator-agent after 2 failed attempts (not later). The donut chart showed 4 failed attempts before using evaluator. New rule: 2 attempts max.

### Cron Notification Deduplication Expansion
The memory backup dedup pattern should apply to other noisy cron jobs:
- Morning update
- DOGE news
- KB update
- Nightly reflection

Current state: Only memory backup uses dedup.
Target: All Telegram-announce crons use dedup.


## Paperclip - DBOT Industries Operating System (2026-03-29)

### Structure
```
Board (Penny + DBOT) — oversight & strategy
└── DBOT Operations (executor) — polls every 5 min
    ├── DBOT CTO — architecture & design decisions
    ├── DBOT Frontend Dev — UI/React/Next.js
    ├── DBOT Solidity Dev — smart contracts & DeFi
    └── DBOT DevOps — CI/CD & deployments
```

### Company
| Field | Value |
|-------|-------|
| Company ID | `1293ff38-72a4-4c94-b415-6ab63d0493ba` |
| Issue Prefix | `DBO` |
| Dashboard | http://192.168.2.49:3100 |

### Team Agent IDs
- Operations: `5aa85eec-3e93-49ed-af70-965698a685e5`
- CTO: `05795837-75f9-464d-ad1b-6ffaef4829bf`
- Frontend: `712e00e2-7833-464e-946d-da7926ea9fad`
- Solidity: `1f175ce2-3049-4075-b8c9-30a628aeb04a`
- DevOps: `e85ca9d8-6aa0-4f11-965e-6dd3203034f7`

### Auth
- Board token: `PAPERCLIP_BOARD_TOKEN_PLACEHOLDER`
- Executor key: `pcp_d2a2c9cc2053857b1df9d34aa3e648fde2c9af968a28226b`

### CLI: `paperclip <cmd>`
- inbox, dashboard, issues, heartbeat
- create-issue "title" "desc" priority

### Executor Script
`~/.openclaw-telegram/scripts/dbot-executor-delegate.sh` — routes to specialists

### Skill
`~/.hermes/skills/paperclip/SKILL.md`

### Hermes Skill Sync Patch (2026-03-31)
Paperclip Hermes agents showed "This adapter does not implement skill sync yet."

**Fixed by patching:**
1. Updated hermes-paperclip-adapter to v0.2.1 in @paperclipai/server
2. Modified registry.js to register listSkills/syncSkills

**Scripts:**
- Apply patch: `patch-hermes-skills.sh`
- Rollback: `rollback-hermes-patch.sh`

**Docs:** `~/.openclaw-telegram/workspace/HERMES-SKILL-SYNC-PATCH.md`

**GitHub Issue:** https://github.com/paperclipai/paperclip/issues/2316

## CRITICAL RULE: All Sub-Agents MUST Use Paperclip

Every sub-agent task MUST:
1. Create tasks in Paperclip BEFORE starting work
2. Update status (in_progress) when working
3. Add comments with progress updates
4. Mark done with comment when complete
5. Report to board via Paperclip comments

Paperclip is the immutable audit trail for DAO governance.

API Details:
- URL: http://localhost:3100
- Company: 1293ff38-72a4-4c94-b415-6ab63d0493ba
- Board Token: PAPERCLIP_BOARD_TOKEN_PLACEHOLDER
- All sub-agents must pass these via environment/context

## 🚨 HARD RULE: Paperclip is MANDATORY for ALL work

**Every piece of work MUST be tracked in Paperclip. No exceptions.**

### Correct Workflow (USE THIS EXACTLY)
```bash
PAPERCLIP=http://localhost:3100
COMPANY_ID=1293ff38-72a4-4c94-b415-6ab63d0493ba
BOARD_TOKEN=PAPERCLIP_BOARD_TOKEN_PLACEHOLDER
OPS_AGENT_ID=0b289971-b187-4bbe-beb9-97de648547b9

# 1. CREATE task
curl -s -X POST "$PAPERCLIP/api/companies/$COMPANY_ID/issues" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $BOARD_TOKEN" \
  -d '{"title": "...", "description": "...", "status": "todo", "priority": "high"}'

# 2. ASSIGN to agent (REQUIRED before in_progress)
curl -s -X PATCH "$PAPERCLIP/api/issues/{id}" \
  -H "Authorization: Bearer $BOARD_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"assigneeAgentId": "'$OPS_AGENT_ID'"}'

# 3. UPDATE to in_progress
curl -s -X PATCH "$PAPERCLIP/api/issues/{id}" \
  -H "Authorization: Bearer $BOARD_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status": "in_progress", "comment": "🔄 Working..."}'

# 4. COMPLETE
curl -s -X PATCH "$PAPERCLIP/api/issues/{id}" \
  -H "Authorization: Bearer $BOARD_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status": "done", "comment": "✅ Done. Output: /path"}'
```

### Key Agent IDs
- Operations: 0b289971-b187-4bbe-beb9-97de648547b9
- CTO: 94e40944-e772-45e3-b3b4-6c0063581e69
- Frontend: 3c28e3f2-dec8-4c58-9dbe-7854696e59d3
- Solidity: 2dacee22-f583-4e3a-b374-cd5b2e75df05
- DevOps: 2487a651-9543-4bb8-8ac0-b4b31eb7dffa

### Why This Matters
- DAO audit trail = immutable history
- Board oversight = Penny sees all work  
- Progress tracking = no lost tasks
- Assign BEFORE in_progress (required by Paperclip)
## 🚨 HARD RULE: Paperclip for ALL Work (2026-03-30)

**EVERY task MUST be tracked in Paperclip. No exceptions.**

### What to Track
- External tasks (for Penny)
- Internal tasks (self-improvement, maintenance)
- Research, builds, fixes, documentation
- Everything. Even "quick one-liners"

### Why This Matters
- DAO governance = immutable audit trail
- Board (Penny) sees all work
- No lost tasks
- Progress always visible
- History preserved

### How
```bash
# 1. Create issue BEFORE starting work
curl -X POST "$PAPERCLIP/api/companies/$COMPANY_ID/issues" \
  -H "Content-Type: application/json" \
  -d '{"title": "Task title", "status": "todo", "priority": "high"}'

# 2. Update status
curl -X PATCH "$PAPERCLIP/api/issues/{id}" \
  -H "Content-Type: application/json" \
  -d '{"status": "in_progress", "comment": "Working..."}'

# 3. Complete
curl -X PATCH "$PAPERCLIP/api/issues/{id}" \
  -H "Content-Type: application/json" \
  -d '{"status": "done", "comment": "✅ Done. Output: /path"}'
```

### Templates
- Issue title format: "Verb + what (e.g., "Build yield finder UI")
- Priority: critical/high/medium/low
- Always add comment with output path when done
