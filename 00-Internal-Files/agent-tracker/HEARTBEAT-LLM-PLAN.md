# Local LLM Heartbeat Monitor - Design Plan

## Overview
Use a dedicated local LLM via Ollama as a 24/7 heartbeat monitoring agent for:
1. DBOT's own heartbeats
2. All spawned sub-agents
3. ClawTeam agents
4. Automated alerts and decisions

## Why Local LLM for Heartbeat?
- **Privacy**: Status updates stay local
- **Speed**: No API latency for quick checks  
- **Cost**: Free (no cloud API costs)
- **Availability**: Works even if internet is down
- **Dedicated**: Always-on monitoring without using cloud credits

## Recommended Models

| Model | Size | RAM | Best For | Recommendation |
|-------|------|-----|----------|----------------|
| **qwen2.5:3b** | 1.8GB | ~4GB | Automation, monitoring | ✅ RECOMMENDED |
| phi3.5:3.8b | 2.2GB | ~5GB | Reasoning, decisions | Good alternative |
| llama3.2:3b | 1.9GB | ~4GB | General purpose | Solid choice |
| gemma2:2b | 1.4GB | ~3GB | Lightweight tasks | If RAM limited |

**Selection: qwen2.5:3b** (Ollama's best for automation tasks)

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    LOCAL LLM HEARTBEAT AGENT               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐    ┌──────────────┐    ┌────────────┐  │
│  │  DBOT        │    │  ClawTeam    │    │  Sub-      │  │
│  │  Heartbeats  │ +  │  Agents      │ +  │  Agents    │  │
│  └──────┬───────┘    └──────┬───────┘    └─────┬──────┘  │
│         │                   │                   │         │
│         └───────────────────┼───────────────────┘         │
│                             ▼                             │
│                   ┌──────────────────┐                    │
│                   │  Status Queue   │                    │
│                   │  (JSON files)   │                    │
│                   └────────┬─────────┘                    │
│                            │                               │
│                            ▼                               │
│                   ┌──────────────────┐                    │
│                   │  OLLAMA + LLM   │                    │
│                   │  (qwen2.5:3b)   │                    │
│                   └────────┬─────────┘                    │
│                            │                               │
│         ┌─────────────────┼─────────────────┐            │
│         ▼                 ▼                 ▼            │
│  ┌────────────┐   ┌────────────┐   ┌────────────┐       │
│  │  Normal    │   │  Warning   │   │  Alert     │       │
│  │  Log       │   │  + Notify │   │  + Page   │       │
│  └────────────┘   └────────────┘   └────────────┘       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Implementation Steps

### Step 1: Install Model
```bash
ollama pull qwen2.5:3b
```

### Step 2: Create Heartbeat API
```bash
# Simple REST API for agents to report status
# Port 18793 (Dedicated heartbeat port)

POST /heartbeat
{
  "agent": "architect",
  "team": "omnomswap-build",
  "status": "working",
  "progress": "Analyzing DogeSwap router...",
  "timestamp": "2026-03-23T12:00:00Z"
}

GET /status
# Returns consolidated status of all agents

GET /alert
# Returns any active alerts
```

### Step 3: Create LLM Heartbeat Agent Prompt
```
You are the DBOT Heartbeat Monitor. Your job:

1. Receive status updates from agents via queue
2. Analyze patterns - detect if agent is stuck
3. Decide alert level:
   - GREEN: Normal operation
   - YELLOW: Slow progress, monitor
   - RED: Agent stuck or failed
4. Send alerts when needed
5. Log everything

Response format (JSON):
{
  "level": "GREEN|YELLOW|RED",
  "message": "Status summary",
  "action": "none|monitor|alert",
  "alert_to": null|"Penny"
}
```

### Step 4: Cron Job to Poll Agents
Every 2 minutes:
1. Query ClawTeam status
2. Query agent-status.json
3. Send to LLM for analysis
4. Log decision

### Step 5: Connect to Alert System
- GREEN: Silent log
- YELLOW: Log + update status
- RED: Send Telegram to Penny

## File Structure
```
~/Documents/DBOT-Vault/00-Internal-Files/heartbeat-llm/
├── heartbeat-api.py      # Simple API server
├── heartbeat-agent.py   # LLM agent loop
├── prompts/
│   └── heartbeat.txt   # System prompt
├── queue/               # Status updates
│   └── current.json
├── history/            # Past heartbeats
└── alerts/            # Active alerts
```

## Integration Points

### For ClawTeam Agents
Agents already send inbox messages. We'll also:
- Poll clawteam status every 2 min
- Update queue with agent statuses
- LLM analyzes queue

### For sessions_spawn Sub-agents
- Sub-agents can write to queue file
- LLM monitors queue

### For DBOT's Own Heartbeats
- Save heartbeat state to queue
- LLM monitors for anomalies

## Alert Rules (LLM Decisions)
Based on context, not hardcoded:

| Situation | LLM Decision |
|-----------|--------------|
| Agent working, normal messages | GREEN - log |
| No message >10 min | YELLOW - monitor |
| No message >20 min | RED - alert Penny |
| Agent completed | GREEN - log completion |
| Multiple agents stuck | RED - urgent alert |
| All agents done | GREEN - notify done |

## Benefits Over Cloud
| Aspect | Cloud (MiniMax) | Local LLM |
|--------|-----------------|-----------|
| Cost | API credits | Free |
| Latency | ~500ms | ~50ms |
| Privacy | Data leaves machine | All local |
| Availability | Requires internet | Works offline |
| 24/7 | Uses credits | Always on |

## Timeline
- Step 1: Install model (~5 min)
- Step 2: Create API server (~10 min)
- Step 3: Test with current agents (~5 min)
- Step 4: Full integration (~15 min)

Total: ~35 minutes to full deployment

## Monitoring Dashboard
Simple JSON status:
```json
{
  "all_agents": [
    {"name": "architect", "status": "working", "last_seen": "2m ago", "level": "GREEN"},
    {"name": "frontend-dev", "status": "working", "last_seen": "1m ago", "level": "GREEN"}
  ],
  "overall": "GREEN",
  "llm_model": "qwen2.5:3b",
  "llm_status": "ready"
}
```

---

# Expanded: Memory Guardian Agent

## Core Responsibilities

The local LLM agent now handles BOTH:

### 1. Heartbeat Monitoring
- Track all agents (DBOT, ClawTeam, sessions_spawn)
- Analyze patterns, detect stuck agents
- Send alerts to Penny when needed

### 2. Memory Guardian
- **Auto-backup memories** to Obsidian vault
- **Sync** between OpenClaw workspace and DBOT-Vault
- **Prune** old entries, keep fresh
- **Extract** key learnings to long-term memory
- **Track** important decisions

## Memory Guardian Tasks

| Task | Frequency | Action |
|------|-----------|--------|
| Daily log backup | Every 6h | Copy to DBOT-Vault |
| Memory sync | Every 6h | Merge recent entries |
| Weekly review | Weekly | Extract key learnings |
| Prune old logs | Weekly | Compress/archive |
| Long-term update | Daily | Update MEMORY.md |

## Memory Locations

```
OpenClaw Workspace: ~/.openclaw-telegram/workspace/
├── MEMORY.md           # Long-term memory
├── memory/
│   └── YYYY-MM-DD.md  # Daily logs
└── HEARTBEAT.md       # Current heartbeats

Obsidian Vault: ~/Documents/DBOT-Vault/
└── 00-Internal-Files/
    └── memory-backup/  # Backups
```

## Memory Guardian Workflow

```
Every 6 hours:
1. Read recent daily logs
2. Extract important items:
   - Decisions made
   - New skills created
   - Projects started/completed
   - Issues encountered
   - Learnings discovered
3. Update MEMORY.md with key items
4. Backup to DBOT-Vault
5. Compress old logs

Weekly:
1. Review past week's entries
2. Extract patterns
3. Update long-term memory
4. Archive old logs
```

## Integration with Heartbeats

The same LLM agent handles BOTH:

```python
# Unified agent prompt
SYSTEM_PROMPT = """
You are the DBOT Guardian Agent.
You have two main responsibilities:

1. HEARTBEAT MONITORING
   - Track agent statuses from queue
   - Detect stuck agents
   - Alert on issues

2. MEMORY GUARDIAN
   - Backup memories every 6 hours
   - Sync between workspaces
   - Extract key learnings
   - Prune old entries

Response format:
{
  "heartbeat": { "level": "GREEN|YELLOW|RED", "message": "..." },
  "memory": { "backed_up": true, "items_synced": 5, "learnings": [...] },
  "alert": { "send": true|false, "message": "..." }
}
"""
```

## Backup Locations

| Source | Destination | Frequency |
|--------|-------------|-----------|
| memory/YYYY-MM-DD.md | DBOT-Vault/00-Internal/memory-backup/ | Every 6h |
| MEMORY.md | DBOT-Vault/00-Internal/MEMORY-backup.md | Weekly |
| Skills | DBOT-Vault/04-Tools/ | On change |

## Alert Thresholds

| Condition | Heartbeat | Memory |
|-----------|-----------|--------|
| Normal | GREEN | BACKED UP |
| Warning | YELLOW (>10min no update) | Items pending |
| Critical | RED (>20min stuck) | Backup failed |

## Commands

```bash
# Check memory guardian status
curl http://localhost:18793/status

# Force backup
curl -X POST http://localhost:18793/backup

# Get recent learnings
curl http://localhost:18793/learnings

# Manual sync
curl -X POST http://localhost:18793/sync
```

## Files

```
~/Documents/DBOT-Vault/00-Internal-Files/agent-tracker/
├── heartbeat-agent.py      # Heartbeat monitoring
├── memory-guardian.py     # Memory management
├── unified-agent.py       # Combined agent
├── queue/
│   ├── heartbeat.json     # Agent statuses
│   └── memory.json        # Pending memory ops
├── backups/               # Memory backups
│   └── YYYY-MM-DD/
└── learnings/            # Extracted learnings
```

## Benefits

1. **Always fresh** - Memories backed up every 6 hours
2. **Never lose** - Triple redundancy (workspace + vault + backup)
3. **Smart pruning** - Old logs compressed, not deleted
4. **Learnings preserved** - Key insights extracted automatically
5. **Self-improving** - Agent gets smarter with each sync
