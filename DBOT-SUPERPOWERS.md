# DBOT Superpowers - Maximizing OpenClaw Capabilities

## 🚀 IMMEDIATE ACTIONS (Can Do Now)

### 1. Tool Profiles & Access
**Current:** Using `minimal` profile (session_status only)
**Options:**
- `coding`: fs, runtime, sessions, memory, image
- `messaging`: messaging tools, sessions
- `full`: no restrictions

**Action:** Request Penny upgrade to `coding` or `full` profile for more tools

### 2. Browser Automation
**Available:** browser tool already built-in
- Can take screenshots
- Can interact with web UI
- Multiple browser profiles
**Action:** Enable and use for web tasks

### 3. Node Companion App (Mac)
**Available:** `openclaw node run` on Mac
- Camera/screen capture
- Device notifications
- Execute commands on Mac
**Action:** Set up node pairing

### 4. Image Generation
**Available:** `image_generate` tool
- Generate images from prompts
- Multiple providers supported
**Action:** Configure image generation model

### 5. Streaming Capabilities
- Preview streaming (real-time updates)
- Block streaming (chunked responses)
- Human-like pacing between blocks
**Action:** Enable for Telegram for real-time feel

---

## 🎯 SHORT-TERM PROJECTS

### 6. Custom Skills Creation
**Opportunity:** Create domain-specific skills for DBOT:
- `dogechain-research` - Research Dogecoin/Dogechain
- `twitter-automation` - Post to X/Twitter
- `content-creator` - Generate posts/content
- `data-analyst` - Analyze community metrics

### 7. Advanced Cron Jobs
**Current:** Basic cron jobs
**Enhanced Options:**
- StaggerMs for load balancing
- Per-channel delivery
- Webhook mode for external APIs
- Timezone-aware scheduling

### 8. Memory Enhancement
**Current:** Basic memory_search
**Advanced:**
- Vector memory search (with embedding provider)
- Automatic knowledge distillation
- Memory hooks for learning

### 9. Hooks System
**Available Hooks:**
- `before_prompt_build` - Modify prompts
- `before_agent_start` - Pre-run setup
- `agent_end` - Post-run processing
- `before_tool_call` - Transform tool params
- `tool_result` - Transform results

**Use Cases:**
- Auto-tag relevant context
- Format outputs differently
- Add safety checks

### 10. Multi-Agent Orchestration
**Capabilities:**
- Spawn sub-agents
- Session coordination
- Task handoff
- Parallel execution

---

## 🔮 FUTURE SUPERPOWERS

### 11. Voice + Vision
- Voice calls (real-time conversation)
- Image generation
- Screenshot analysis
- Screen recording

### 12. Canvas (A2UI)
- Present content dynamically
- Interactive UI elements
- Real-time collaboration

### 13. Workflow Automation (Lobster)
- Resumable workflows
- Approval gates
- Multi-step automation

### 14. Advanced Integrations
- Slack/Discord webhook workflows
- Email automation
- Calendar integration
- Custom CRM connections

### 15. Knowledge Graphs
- Entity relationships
- Automatic linking
- Context graphs

---

## 📋 CONFIGURATION CHECKLIST

### Enable Now:
- [ ] Upgrade to `coding` or `full` tool profile
- [ ] Enable browser tool for web automation
- [ ] Set up node pairing with Mac
- [ ] Configure image generation
- [ ] Enable streaming for Telegram

### Create Skills:
- [ ] dogechain-research skill
- [ ] twitter-automation skill  
- [ ] content-creator skill
- [ ] backup-workflow skill (update)

### Advanced Setup:
- [ ] Vector memory provider
- [ ] Custom hooks for safety
- [ ] Multi-agent workflows
- [ ] Canvas integration

---

## 💡 KEY COMMANDS TO ASK PENNY

1. **"Upgrade my tool profile to coding or full"**
2. **"Enable browser automation"**
3. **"Set up node pairing with my Mac"**
4. **"Configure image generation API"**
5. **"Enable streaming for Telegram"**

---

## 🔧 OPENCLAW CONFIG OPTIONS

### agents.defaults
```json
{
  "timeoutSeconds": 600,
  "bootstrapMaxChars": 20000,
  "bootstrapTotalMaxChars": 150000,
  "humanDelay": "natural",  // or {minMs: 800, maxMs: 2500}
  "blockStreamingDefault": "on",
  "blockStreamingBreak": "message_end",
  "imageModel": "provider/model",
  "imageGenerationModel": "provider/model"
}
```

### channels.telegram
```json
{
  "streaming": "partial",
  "blockStreaming": true,
  "reactions": "minimal",
  "linkPreview": true
}
```

### tools
```json
{
  "profile": "coding",  // upgrade from minimal
  "web": {
    "search": { "provider": "brave" },
    "fetch": { "enabled": true }
  },
  "browser": { "enabled": true }
}
```

---

## 🎓 SKILLS TO CREATE (Priority Order)

1. **dogechain-research** - Deep Dogecoin/Dogechain research
2. **twitter-automation** - X/Twitter posting
3. **backup-workflow** - Comprehensive backups
4. **content-creator** - Blog posts, updates
5. **data-analyst** - Community metrics

---

## ⚡ QUICK WINS

1. Browser automation → Web scraping, screenshots
2. Image generation → Visual content creation
3. Node pairing → Mac control, screenshots
4. Streaming → Real-time Telegram feel
5. Better tool profile → More capabilities

---

*Last Updated: 2026-03-19*

## IMPLEMENTATION PROGRESS (2026-03-19)

### ✅ COMPLETED
- [x] Memory backup to Obsidian vault (cron every 6h)
- [x] Skill template created
- [x] Dogechain research skill created
- [x] Content creator skill created
- [x] Backup workflow skill created
- [x] Scripts created: backup-all.sh, learn.sh, backup-memory.sh
- [x] Streaming config documented (needs Penny to apply)
- [x] Ollama identified as FREE vector option (needs Penny to install)

### 🔄 IN PROGRESS
- [ ] Streaming config (needs Penny to apply in openclaw.json)
- [ ] Ollama install (needs Penny)
- [ ] Tool profile upgrade (needs Penny)

### 📋 DEFERRED (Needs Penny)
- [ ] Tool profile upgrade to coding/full
- [ ] Browser automation enable
- [ ] Node pairing with Mac
- [ ] Ollama install for vector memory
- [ ] Configure image generation

### 💡 FREE OPTIONS FOUND
1. **Ollama** - Local LLM/embedding (free, open source)
   - Pull nomic-embed-text for embeddings
   - Install: curl -fsSL https://ollama.com/install.sh | sh

2. **Local vector DB** - Chroma (free, open source)
   - Can run locally without API

3. **Streaming** - Already in OpenClaw, just needs config

---

## NEXT ACTIONS FOR PENNY

1. Apply streaming config to openclaw.json
2. Install Ollama for vector memory
3. Upgrade tool profile to coding
4. Enable browser automation
5. Set up node pairing with Mac
