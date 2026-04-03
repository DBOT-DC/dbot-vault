# Anthropic Agent Patterns - DBOT Quick Start
**Date:** 2026-03-26

## TL;DR

Anthropic's research shows: **simple patterns > complex frameworks**. Key wins:
- Multi-agent research: **90% better** than single agent
- Long-running harnesses: **feature lists** prevent "one-shotting"
- GAN-style eval: **separate evaluator** = better feedback
- Tool ACI: invest **as much as HCI**

---

## 5-Minute Wins (Do Today)

### 1. Multi-Agent Research (ClawTeam)
```bash
# Spawn lead + 3 parallel subagents
clawteam spawn --team research --agent-name lead "Research: [query]"
```

### 2. Track Progress
```bash
# Initialize a project
dbot-progress init my-project

# Update as you go
dbot-progress update my-project "Completed feature X"

# Mark complete
dbot-progress complete my-project "Feature X"
```

### 3. Feature List Template
Use `~/Documents/DBOT-Vault/04-Tools/agent-harness/feature-list-schema.json`

---

## Pattern Quick Reference

| Pattern | Use When | Example |
|---------|----------|---------|
| **Prompt Chaining** | Sequential steps | Write → Review → Edit |
| **Routing** | Different handlers | Tiered support |
| **Parallelization** | Independent tasks | Guardrails + response |
| **Orchestrator-Workers** | Complex, unpredictable | Multi-file coding |
| **Evaluator-Optimizer** | Clear success criteria | Iterative refinement |

---

## Effort Scaling Guide

| Complexity | Subagents | Don't Do |
|------------|-----------|----------|
| Simple query | 0 | Don't spawn agents |
| Research task | 2-4 | Don't over-parallelize |
| Platform build | 5-10+ | Don't skip QA |

---

## Key File Locations

| File | Purpose |
|------|---------|
| `.../Anthropic-2026/01-Synthesis-Report.md` | Full research synthesis |
| `.../Plans/...-Implementation-Plan.md` | Detailed implementation tasks |
| `~/.local/bin/dbot-progress` | Progress tracking CLI |
| `~/.openclaw-telegram/skills/dbot-research/` | Multi-agent research skill |
| `~/.openclaw-telegram/skills/dbot-qa-evaluator/` | QA evaluator skill |
| `~/Documents/DBOT-Vault/04-Tools/agent-harness/feature-list-schema.json` | Feature tracking schema |

---

## Next Steps

1. **Test multi-agent research** - Use ClawTeam with 3 parallel subagents
2. **Start using dbot-progress** - Track your next complex task
3. **Apply feature list** - Use schema for a new project
4. **Read synthesis** - `01-Synthesis-Report.md` for full details
