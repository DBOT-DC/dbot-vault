# Anthropic Agent Patterns - DBOT Implementation Plan
**Date:** 2026-03-26
**Based on:** Anthropic Engineering Research (4 posts)
**Status:** 🚧 Implementation Planned

---

## Overview

Anthropic's research reveals patterns that can significantly improve DBOT's agent capabilities. This plan outlines specific implementations across 5 priority tiers.

**Expected Impact:**
- More reliable long-running tasks
- Better multi-agent coordination
- Cleaner separation of concerns
- Improved tool design practices

---

## Priority Tier 1: Foundation (This Week)

### Task 1.1: Create Feature List JSON Schema

**What:** Standardized feature tracking for all DBOT projects.

**Schema:**
```json
{
  "version": "1.0",
  "project": "project-name",
  "features": [
    {
      "id": "feat-001",
      "category": "functional|ui|api|security",
      "priority": "P0|P1|P2",
      "description": "Clear description",
      "steps": ["step 1", "step 2"],
      "验收标准": "pass criteria",
      "passes": false,
      "tested_by": null,
      "test_date": null
    }
  ]
}
```

**Location:** `~/Documents/DBOT-Vault/04-Tools/agent-harness/feature-list-schema.json`

**Steps:**
- [ ] Create schema file
- [ ] Create template generator script
- [ ] Document usage in AGENTS.md

**Owner:** DBOT
**Effort:** 1 hour

---

### Task 1.2: Create Progress Persistence System

**What:** Standardized progress files for multi-session tasks.

**Files:**
- `~/.openclaw-telegram/workspace/templates/progress-template.txt`
- `~/.openclaw-telegram/workspace/scripts/dbot-progress.sh`

**Template:**
```bash
# DBOT Progress Log
## Project: [name]
## Started: [date]
## Last Updated: [date]

## Current Status
- Phase: [planning|development|testing|deployment]
- Current Feature: [id]
- Next Steps:
  1. [step]
  2. [step]

## Session History
### 2026-03-26
- [Session summary]
- blockers: [if any]
- next: [what comes next]
```

**Steps:**
- [ ] Create progress template
- [ ] Create dbot-progress CLI (init, update, show)
- [ ] Add to AGENTS.md as standard for long tasks

**Owner:** DBOT
**Effort:** 2 hours

---

### Task 1.3: Create Init Script Template

**What:** Standardized project initialization for coding agents.

**Template:** `~/.openclaw-telegram/workspace/templates/init-script-template.sh`
```bash
#!/bin/bash
# Project Init Script
# Usage: ./init.sh [command]
# Commands: start, stop, status, test, build

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

case "$1" in
  start)
    echo "Starting [project]..."
    # Add start commands
    ;;
  stop)
    echo "Stopping [project]..."
    # Add stop commands
    ;;
  status)
    echo "Checking [project] status..."
    # Add status check
    ;;
  test)
    echo "Running tests..."
    # Add test commands
    ;;
  build)
    echo "Building [project]..."
    # Add build commands
    ;;
  *)
    echo "Usage: $0 {start|stop|status|test|build}"
    exit 1
    ;;
esac
```

**Steps:**
- [ ] Create template file
- [ ] Add to project creation workflow
- [ ] Document in AGENTS.md

**Owner:** DBOT
**Effort:** 1 hour

---

## Priority Tier 2: Multi-Agent Coordination (Next Week)

### Task 2.1: Implement Lead + Subagent Research Pattern

**What:** Multi-agent research using ClawTeam with proper delegation.

**Architecture:**
```
User Query → LeadResearcher (DBOT main)
                   ├── Subagent-1 (parallel web search)
                   ├── Subagent-2 (parallel Dogechain docs)
                   └── Subagent-3 (parallel code analysis)
            → Synthesis → DBOT main → Final Report
```

**Implementation:**
1. Create `research-lead` prompt template
2. Create `research-subagent` prompt template
3. Create `clawteam-research.sh` CLI wrapper
4. Test on Dogechain ecosystem research

**Steps:**
- [ ] Create research lead template with delegation instructions
- [ ] Create subagent template with output format spec
- [ ] Create CLI wrapper for ClawTeam research
- [ ] Test with 3 parallel subagents
- [ ] Measure vs single-agent performance

**Location:** `~/.openclaw-telegram/skills/dbot-research/`

**Owner:** DBOT
**Effort:** 4 hours

---

### Task 2.2: Create Effort Scaling Framework

**What:** Categorize queries and allocate resources accordingly.

**Framework:**

| Complexity | Subagents | Tool Calls | Examples |
|------------|-----------|------------|----------|
| **Simple** (L1) | 0-1 | 3-10 | Factual queries, simple lookups |
| **Medium** (L2) | 2-4 | 10-15 each | Comparisons, multi-source research |
| **Complex** (L3) | 5-10 | 15+ each | Deep research, ecosystem analysis |
| **Major** (L4) | 10+ | Distributed | Full platform builds, comprehensive studies |

**Implementation:**
```bash
#!/bin/bash
# dbot-effort-scale.sh
# Usage: dbot-effort-scale.sh "[query]" [complexity_override]

QUERY="$1"
OVERRIDE="$2"

# Simple heuristic: count keywords, question marks, length
COMPLEXITY=$(calculate_complexity "$QUERY")

case "$COMPLEXITY" in
  L1) echo "simple" ;;
  L2) echo "medium" ;;
  L3) echo "complex" ;;
  L4) echo "major" ;;
esac
```

**Steps:**
- [ ] Create complexity heuristic script
- [ ] Integrate into ClawTeam spawn commands
- [ ] Document scaling guidelines

**Owner:** DBOT
**Effort:** 3 hours

---

### Task 2.3: Implement Parallel Tool Calling

**What:** Maximize parallelism in subagents.

**Current Issue:** Subagents may use sequential tool calls.

**Solution:**
- Explicit instruction to use 3+ parallel tool calls
- Prompt: "Search all sources simultaneously, not sequentially"
- Template update for all research prompts

**Steps:**
- [ ] Update research subagent template
- [ ] Add parallel execution instruction
- [ ] Test parallelism with timing comparison

**Owner:** DBOT
**Effort:** 1 hour

---

## Priority Tier 3: Evaluator Separation (Week 3)

### Task 3.1: Create QA Evaluator Agent

**What:** Separate evaluation agent for code quality.

**Concept:**
```
Generator Agent → Code Output → QA Evaluator Agent
                                   ↓
                              Pass/Fail + Feedback
                                   ↓
                              Generator (if fail) → Output
```

**Evaluator Prompt Template:**
```
You are a QA Evaluator for DBOT code.

Review the following code against these criteria:
1. **Correctness** - Does it solve the problem?
2. **Security** - Any vulnerabilities?
3. **Performance** - Efficient algorithms?
4. **Style** - Follows best practices?
5. **Testing** - Adequate test coverage?

Code to review:
[CODE_PLACEHOLDER]

Provide:
- Grade per criterion (0-10)
- Overall Pass/Fail
- Specific issues with line references
- Suggested fixes
```

**Steps:**
- [ ] Create evaluator prompt template
- [ ] Create evaluator skill for DBOT
- [ ] Integrate into coding workflow
- [ ] Test on sample projects

**Location:** `~/.openclaw-telegram/skills/dbot-qa-evaluator/`

**Owner:** DBOT
**Effort:** 4 hours

---

### Task 3.2: Create Design Evaluator Criteria

**What:** Apply Anthropic's frontend design criteria to DBOT projects.

**Criteria:**

| Criterion | Weight | Check |
|-----------|--------|-------|
| **Design Quality** | 30% | Coherent whole, consistent visual identity |
| **Originality** | 30% | No template defaults, custom decisions |
| **Craft** | 20% | Typography, spacing, color harmony |
| **Functionality** | 20% | Users can complete tasks |

**Application:**
- Apply to all DBOT dashboard projects
- Use as acceptance criteria in feature lists
- Include in evaluator agent prompts

**Steps:**
- [ ] Add design criteria to feature list schema
- [ ] Create design review checklist
- [ ] Train evaluator on criteria
- [ ] Apply to current projects

**Owner:** DBOT
**Effort:** 2 hours

---

### Task 3.3: Implement Sprint Contracts

**What:** Formal agreement between generator and evaluator before work.

**Contract Template:**
```markdown
# Sprint Contract

## Sprint: [N]
## Generator: [agent]
## Evaluator: [qa-agent]

### Deliverables
1. [Feature 1]
2. [Feature 2]

### Success Criteria
- [ ] [Criteria 1]
- [ ] [Criteria 2]

### Testing Protocol
- [ ] Test 1
- [ ] Test 2

### Sign-off
Generator: [date]
Evaluator: [date]
```

**Steps:**
- [ ] Create contract template
- [ ] Integrate into coding workflow
- [ ] Document in AGENTS.md

**Owner:** DBOT
**Effort:** 2 hours

---

## Priority Tier 4: Tool ACI Improvement (Week 4)

### Task 4.1: Tool Documentation Audit

**What:** Audit all DBOT tools for ACI quality.

**Checklist per tool:**
- [ ] Clear description (what it does, not how)
- [ ] Parameter names are obvious
- [ ] Example usage provided
- [ ] Edge cases documented
- [ ] Error cases explained
- [ ] Related tools listed

**Tool Inventory:**
1. `dbot-memo` - Project memory generator
2. `dbot-errors` - Error learning system
3. `dbot-reports` - Daily/weekly reports
4. `dbot-approval` - Human-in-loop approvals
5. `dbot-db` - Database queries
6. `dbot-cache` - Result cache
7. `dbot-trends` - Trending detection
8. `dbot-accounts` - Multi-account management
9. `dbot-monitor` - Contract monitoring
10. `dbot-deploy` - One-click deploy

**Steps:**
- [ ] Audit each tool
- [ ] Update SKILL.md files
- [ ] Add examples where missing
- [ ] Test with fresh agent context

**Owner:** DBOT
**Effort:** 6 hours

---

### Task 4.2: Poka-yoke Tool Improvements

**What:** Make tools harder to misuse.

**Examples:**
- Add validation that prevents common mistakes
- Add dry-run mode to destructive operations
- Add confirmation prompts for destructive commands
- Use absolute paths where relative causes confusion

**Current Issues Found:**
- `dbot-trash` should be used over `rm` (already noted in AGENTS.md)
- File paths should be validated before operations
- Confirmation for multi-file deletions

**Steps:**
- [ ] Add validation to critical tools
- [ ] Add --dry-run flag to dangerous operations
- [ ] Add confirmation for destructive ops
- [ ] Document poka-yoke in tool SKILLs

**Owner:** DBOT
**Effort:** 4 hours

---

### Task 4.3: Tool Self-Improvement System

**What:** Let agents improve tool descriptions based on failures.

**Concept:**
When a tool fails repeatedly, agent analyzes why and updates description.

**Implementation:**
```python
# Tool Improvement Log
tool_failures = {
    "tool_name": {
        "failures": 3,
        "pattern": "agent used wrong endpoint",
        "suggested_fix": "Add endpoint parameter description",
        "auto_applied": false
    }
}
```

**Steps:**
- [ ] Create failure tracking system
- [ ] Add improvement suggestion prompts
- [ ] Create tool-improvement skill
- [ ] Test on MCP tools

**Owner:** DBOT
**Effort:** 4 hours

---

## Priority Tier 5: Production Reliability (Ongoing)

### Task 5.1: Implement Checkpoint System

**What:** Save state for resumable long-running tasks.

**Checkpoint Data:**
```json
{
  "task_id": "task-123",
  "timestamp": "2026-03-26T12:00:00Z",
  "phase": "development",
  "current_feature": "feat-005",
  "context_summary": "...",
  "artifacts": {
    "progress_file": "/path/to/progress.txt",
    "feature_list": "/path/to/features.json",
    "git_commit": "abc123"
  },
  "next_steps": ["step 1", "step 2"]
}
```

**Steps:**
- [ ] Create checkpoint schema
- [ ] Add checkpoint CLI commands
- [ ] Integrate into session management
- [ ] Test resume functionality

**Owner:** DBOT
**Effort:** 6 hours

---

### Task 5.2: Rainbow Deployment System

**What:** Gradual rollout of agent updates without disruption.

**Concept:**
When DBOT updates, running agents continue with old version. New agents get new version. Traffic shifts gradually.

**Implementation:**
- Version tagging for agent prompts
- Session affinity (old sessions stay on old version)
- Feature flags for new capabilities
- Rollback capability

**Steps:**
- [ ] Create version management system
- [ ] Add version detection to agent prompts
- [ ] Implement session affinity
- [ ] Document rollback procedure

**Owner:** DBOT
**Effort:** 8 hours (complex)

---

### Task 5.3: Production Tracing & Observability

**What:** Debug agent decisions in production.

**Metrics to Track:**
- Task completion rate
- Tool usage patterns
- Token consumption
- Error rates
- Session durations
- Agent decision patterns

**Implementation:**
```bash
# Agent trace log format
{
  "session_id": "...",
  "timestamp": "...",
  "action": "tool_call|decision|error",
  "details": {
    "tool": "...",
    "input": "...",
    "output": "...",
    "reasoning": "..."
  }
}
```

**Steps:**
- [ ] Design trace schema
- [ ] Create trace collector
- [ ] Build dashboard for visualization
- [ ] Integrate with existing logging

**Owner:** DBOT
**Effort:** 8 hours

---

## Implementation Timeline

```
Week 1: Tier 1 (Foundation)
├── Task 1.1: Feature List Schema (1hr)
├── Task 1.2: Progress Persistence (2hr)
└── Task 1.3: Init Script Template (1hr)
Total: 4 hours

Week 2: Tier 2 (Multi-Agent)
├── Task 2.1: Lead + Subagent Pattern (4hr)
├── Task 2.2: Effort Scaling Framework (3hr)
└── Task 2.3: Parallel Tool Calling (1hr)
Total: 8 hours

Week 3: Tier 3 (Evaluator Separation)
├── Task 3.1: QA Evaluator Agent (4hr)
├── Task 3.2: Design Evaluator Criteria (2hr)
└── Task 3.3: Sprint Contracts (2hr)
Total: 8 hours

Week 4: Tier 4 (Tool ACI)
├── Task 4.1: Tool Documentation Audit (6hr)
├── Task 4.2: Poka-yoke Improvements (4hr)
└── Task 4.3: Tool Self-Improvement (4hr)
Total: 14 hours

Ongoing: Tier 5 (Production)
├── Task 5.1: Checkpoint System (6hr)
├── Task 5.2: Rainbow Deploy (8hr)
└── Task 5.3: Production Tracing (8hr)
Total: 22 hours (phased)
```

---

## Immediate Actions (Today)

1. **Create feature list schema** - Start tracking DBOT project features properly
2. **Update AGENTS.md** - Add multi-agent coordination guidelines
3. **Test parallel subagents** - Run ClawTeam with 3 parallel agents on research task
4. **Audit one tool** - Pick most-used tool and apply ACI checklist

---

## Success Metrics

| Metric | Current | Target |
|--------|---------|--------|
| Multi-agent research efficiency | Baseline | +50% speed |
| Feature completion tracking | None | 100% |
| Long-running task success | ~60% | >90% |
| Tool misuse rate | Unknown | -50% |
| QA catch rate | Self-eval | External eval |

---

## Dependencies

- ClawTeam v0.1.2 (installed)
- OpenClaw sessions_spawn (working)
- MiniMax M2.7 API (working)
- Git (for version control)

---

## Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Too much complexity added | Start simple, iterate based on need |
| Token cost increase | Use effort scaling, not uniform |
| Agent coordination overhead | Parallel where possible, sequential where needed |
| Tool documentation rot | Auto-improve on failure |

---

## References

- [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)
- [Multi-Agent Research System](https://www.anthropic.com/engineering/multi-agent-research-system)
- [Effective Harnesses for Long-Running Agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- [Harness Design for Long-Running Apps](https://www.anthropic.com/engineering/harness-design-long-running-apps)
- DBOT Synthesis Report: `~/Documents/DBOT-Vault/03-Research/Agent-Research/Anthropic-2026/01-Synthesis-Report.md`
