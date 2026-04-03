# Anthropic Agent Engineering Research - Comprehensive Analysis
**Source:** 4 Anthropic Engineering Blog Posts (March 2026)
**Date:** 2026-03-26
**Status:** 📋 Research Complete

---

## Executive Summary

Anthropic's engineering team published 4 seminal posts on building effective AI agents. Combined, they provide a complete playbook from simple patterns to production-grade multi-agent systems. Key insight: **simple patterns outperform complex frameworks**, and **tool/harness design often matters more than the underlying model**.

---

## Part 1: Building Effective Agents

**URL:** https://www.anthropic.com/engineering/building-effective-agents

### Core Distinction: Workflows vs Agents

| Type | Description | Use When |
|------|-------------|----------|
| **Workflows** | Predefined code paths, LLM + tools orchestrated | Predictable, well-defined tasks |
| **Agents** | LLM dynamically directs own processes and tool usage | Flexibility needed, model-driven decisions at scale |

### The 5 Essential Workflow Patterns

#### 1. Prompt Chaining
Sequential decomposition — each LLM processes output of previous.
```
Input → LLM1 → LLM2 → LLM3 → Output
```
**Best for:** Task = fixed subtasks (e.g., write → translate → review)

#### 2. Routing
Classify input → direct to specialized followup.
```
Input → Classifier → Specialized Handler A/B/C
```
**Best for:** Distinct categories needing different handling

#### 3. Parallelization
LLMs work simultaneously, outputs aggregated.
- **Sectioning:** Independent subtasks parallel
- **Voting:** Same task multiple times for diverse outputs
```
[LLM1] ─┐
[LLM2] ─┤→ Aggregator → Output
[LLM3] ─┘
```
**Best for:** Guardrails + core response, code review, multi-perspective evaluation

#### 4. Orchestrator-Workers
Central LLM dynamically breaks down tasks, delegates, synthesizes.
```
Lead LLM → Subagent1 →─┐
         → Subagent2 →─┼→ Synthesizer → Output
         → Subagent3 →─┘
```
**Best for:** Complex tasks with unpredictable subtasks (coding, multi-source research)

#### 5. Evaluator-Optimizer
Generate → Evaluate → Refine in loop.
```
Generator → Output → Evaluator → Feedback → Generator (loop)
```
**Best for:** Clear evaluation criteria, iterative improvement (translations, search)

### The 3 Core Principles for Agents

1. **Maintain simplicity** in agent design
2. **Prioritize transparency** — explicitly show the agent's planning steps
3. **Carefully craft your ACI** (Agent-Computer Interface) — thorough tool documentation and testing

### Critical Insight: Tool Design is HCI-equivalent

> "Think about how much effort goes into human-computer interfaces (HCI), and plan to invest just as much effort in creating good agent-computer interfaces (ACI)."

**Tool Design Rules:**
- Give model enough tokens to "think" before writing
- Keep format close to natural text
- Minimize formatting overhead (escaping, counting lines)
- Think in docstrings for junior developers
- **Poka-yoke** your tools — make mistakes harder
- Test extensively with real inputs

---

## Part 2: Multi-Agent Research System

**URL:** https://www.anthropic.com/engineering/multi-agent-research-system

### When Multi-Agent Architecture Wins

Multi-agent outperforms single-agent by **90.2%** on research tasks when:
- Breadth-first queries (pursuing multiple directions)
- Information exceeds single context window
- Heavy parallelization possible
- Many complex tools to interface

### Token Usage = 80% of Performance Variance

In BrowseComp evaluation, **token usage alone** explained 80% of variance. Multi-agent systems effectively **scale token usage** for tasks exceeding single-agent limits.

### Architecture: Lead Researcher + Subagents

```
User Query → LeadResearcher (plans, coordinates)
                   ├── Subagent 1 (parallel search)
                   ├── Subagent 2 (parallel search)
                   └── Subagent N (parallel search)
            → Synthesis → CitationAgent → Final Report
```

### Key Lessons Learned

#### 1. Teach Orchestrators How to Delegate
- Each subagent needs: objective, output format, tool guidance, clear boundaries
- Vague instructions → duplicate work, gaps, misinterpretation
- **Failure mode:** "research the semiconductor shortage" → 3 agents doing same searches

#### 2. Scale Effort to Query Complexity
| Query Type | Subagents | Tool Calls |
|------------|-----------|------------|
| Simple fact-finding | 1 | 3-10 |
| Direct comparisons | 2-4 | 10-15 each |
| Complex research | 10+ | clearly divided |

#### 3. Tool Design is Critical
- Right tool = efficient, often strictly necessary
- Agents fail when context exists in unintegrated systems
- Explicit heuristics needed:
  - Examine all tools first
  - Match tool to user intent
  - Prefer specialized over generic

#### 4. Let Agents Improve Themselves
Claude 4 models can be excellent **prompt engineers**. A tool-testing agent that rewrites flawed MCP tool descriptions:
- 40% decrease in task completion time
- Found key nuances and bugs through dozens of test runs

#### 5. Start Wide, Then Narrow
Expert human research strategy: explore landscape first, then drill into specifics. Agents default to overly long, specific queries → few results.

#### 6. Guide the Thinking Process
- **Extended thinking:** Lead agent plans approach, complexity assessment, subagent role definitions
- **Interleaved thinking:** Subagents evaluate tool results, identify gaps, refine next query

#### 7. Parallel Tool Calling = 90% Speed Improvement
- Lead agent spawns 3-5 subagents in parallel
- Subagents use 3+ tools in parallel

### Evaluation Strategy

#### Start Small, Iterate Fast
Early changes have dramatic impacts (30% → 80% success). 20 test queries sufficient to see changes.

#### LLM-as-Judge
```
Single LLM call with rubric:
- Factual accuracy
- Citation accuracy
- Completeness
- Source quality
- Tool efficiency
```
Single pass with 0.0-1.0 scores + pass/fail most consistent.

#### Human Evaluation Catches What Automation Misses
- Hallucinated answers on unusual queries
- Source selection biases (e.g., SEO farms vs authoritative sources)

### Production Reliability

| Challenge | Solution |
|----------|----------|
| Agents stateful, errors compound | Resumable systems, retry logic, checkpoints |
| Debugging non-deterministic | Full production tracing |
| Deployment coordination | Rainbow deployments |
| Synchronous bottlenecks | Async execution (future) |

### Subagent Output Strategy: Filesystem Over Telephone

Instead of everything through lead agent:
- Subagents write outputs to external systems
- Pass lightweight references to coordinator
- Prevents information loss, reduces token overhead
- Works well for: code, reports, data visualizations

---

## Part 3: Effective Harnesses for Long-Running Agents

**URL:** https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents

### The Long-Running Agent Problem

Context windows are limited. Complex projects can't complete in single windows. Without proper harnesses:
- Agents try to **one-shot** tasks → context overflow
- Later agents **declare victory prematurely**
- Half-implemented features, undocumented progress

### Two-Fold Solution

```
┌─────────────────────────────────────────────────────────────┐
│ INITIALIZER AGENT (First Run Only)                          │
│ - Set up feature list JSON                                  │
│ - Create init.sh for development server                     │
│ - Write claude-progress.txt                                 │
│ - Initial git commit                                        │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│ CODING AGENT (Every Session)                                │
│ - Read progress file + git history                         │
│ - Run basic sanity test on dev server                       │
│ - Pick ONE feature from list                                │
│ - Implement, test, commit                                   │
│ - Update progress file                                       │
└─────────────────────────────────────────────────────────────┘
```

### Essential Artifacts

#### 1. Feature List (JSON)
```json
{
  "category": "functional",
  "description": "New chat button creates fresh conversation",
  "steps": [
    "Navigate to main interface",
    "Click 'New Chat' button",
    "Verify new conversation created"
  ],
  "passes": false
}
```
- All features start as "failing"
- Agents only change `passes` field
- **JSON > Markdown** — model less likely to corrupt

#### 2. Progress File (claude-progress.txt)
```
## Session Log
- 2026-03-26: Implemented user authentication. Next: chat interface.
- 2026-03-25: Set up project structure, init.sh created.
```

#### 3. Init Script (init.sh)
```bash
#!/bin/bash
cd /path/to/project
npm run dev
```

### Session Startup Protocol

Every session agent runs:
1. `pwd` — see working directory
2. Read `claude-progress.txt` — get up to speed
3. Read `feature_list.json` — choose next feature
4. Run `init.sh` — start dev server
5. **Sanity test** — verify app still works before adding code
6. Implement ONE feature
7. Commit with descriptive message
8. Update progress file

### Testing with Browser Automation

Explicit prompting to use **Puppeteer MCP** or Playwright to test like a human user:
- Click through UI
- Verify end-to-end functionality
- Catch bugs not obvious from code

### Failure Modes & Solutions

| Problem | Solution |
|---------|----------|
| Declares victory too early | Feature list file, must mark passes after testing |
| Leaves bugs/unfinished | Clean state at session end, commit + progress update |
| Marks features done prematurely | Self-verify all features before marking |
| Spends time figuring out app | init.sh script |

---

## Part 4: Harness Design for Long-Running Apps

**URL:** https://www.anthropic.com/engineering/harness-design-long-running-apps

### GAN-Inspired Architecture

Key insight: **separate generator from evaluator**. Agents praising their own work = poor judgment. Separate evaluator that can be tuned skeptical = strong feedback loop.

### Three-Agent Architecture

```
┌────────────────────────────────────────────────────────────────┐
│ PLANNER                                                       │
│ - Takes 1-4 sentence prompt                                   │
│ - Expands into full product spec                              │
│ - Stays at high level (product context, tech design)         │
│ - Weaves AI features into spec                                │
└────────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────────┐
│ GENERATOR                                                     │
│ - Implements one sprint at a time                              │
│ - Works feature-by-feature                                    │
│ - Self-evaluates before handoff                               │
│ - Uses git for version control                                 │
└────────────────────────────────────────────────────────────────┘
                              ↓
┌────────────────────────────────────────────────────────────────┐
│ EVALUATOR (QA)                                                │
│ - Uses Playwright MCP to test live app                        │
│ - Grades: product depth, functionality, visual, code quality  │
│ - Hard thresholds — any fail = sprint fails                   │
│ - Provides specific, actionable feedback                      │
└────────────────────────────────────────────────────────────────┘
```

### Frontend Design Grading Criteria

| Criterion | Weight | What It Catches |
|-----------|--------|-----------------|
| **Design Quality** | High | Coherent whole, distinct mood/identity |
| **Originality** | High | Custom decisions vs template defaults, "AI slop" |
| **Craft** | Normal | Typography hierarchy, spacing, color harmony |
| **Functionality** | Normal | Can users complete tasks? |

### Sprint Contracts

Before each sprint:
1. Generator proposes what it will build + verification method
2. Evaluator reviews — makes sure it's building the right thing
3. Iterate until agreement
4. Generator builds against contract
5. Evaluator tests against contract

### Context Anxiety & Compaction

- **Context anxiety:** Models wrap up prematurely approaching limits
- **Compaction:** Summarizes conversation in place — preserves continuity but doesn't give clean slate
- **Context reset:** Fresh agent with structured handoff artifact — solves anxiety but adds complexity

**V2 Finding:** Opus 4.6 largely eliminated context anxiety → could drop context resets entirely, use continuous session with automatic compaction.

### Iterative Simplification

When models improve:
1. Remove one component at a time
2. Test impact on final output
3. Keep load-bearing pieces
4. Add new pieces for expanded capability

**V2 Results (DAW generation):**
| Phase | Duration | Cost |
|-------|----------|------|
| Planner | 4.7 min | $0.46 |
| Build R1 | 2hr 7min | $71.08 |
| QA R1 | 8.8 min | $3.24 |
| Build R2 | 1hr 2min | $36.89 |
| QA R2 | 6.8 min | $3.09 |
| Build R3 | 10.9 min | $5.88 |
| QA R3 | 9.6 min | $4.06 |
| **Total** | **3hr 50min** | **$124.70** |

### Key Takeaways

1. **Separation of concerns** is fundamental — generator vs evaluator vs planner
2. **Evaluator is not fixed yes/no** — worth cost when task sits beyond model's solo capability
3. **Harness complexity should match model capability** — simplify as models improve
4. **Scaffold assumptions go stale** — re-examine as new models release

---

## Cross-Cutting Insights

### Pattern Map

| Report | Core Pattern | Key Innovation |
|--------|--------------|----------------|
| Building Effective Agents | 5 workflow types | Simple > complex |
| Multi-Agent Research | Lead + parallel subagents | Token scaling |
| Long-Running Harnesses | Initializer + coder | Artifact handoff |
| Harness Design | Planner + generator + evaluator | GAN separation |

### The Unified Pattern

```
SIMPLE PATTERNS
     ↓
AUGMENTED LLM (tools, retrieval, memory)
     ↓
WORKFLOWS (chaining, routing, parallelization)
     ↓
AGENTS (autonomous, tool-use loops)
     ↓
MULTI-AGENT (orchestrator-workers)
     ↓
HARNESS (production reliability layer)
```

### Common Threads

1. **Simple > Complex** — add complexity only when needed
2. **Tool/ACI design is critical** — invest as much as HCI
3. **Separation of concerns** — generator/evaluator, lead/subagents
4. **Artifacts for handoff** — feature lists, progress files, contracts
5. **Scaling effort to complexity** — don't over-engineer simple tasks
6. **Transparency** — show planning steps, enable debugging

---

## DBOT-Specific Application

### Current Setup Analysis

DBOT runs on OpenClaw with:
- MiniMax M2.7 (primary), GLM-4.7 (fallback)
- ClawTeam v0.1.2 for multi-agent orchestration
- Sessions_spawn for parallel subagents
- Up to 8 parallel agents

### Gaps Identified

| Gap | Anthropic Solution | DBOT Current |
|-----|-------------------|--------------|
| No feature tracking | JSON feature list | None |
| No progress persistence | Progress files + git | Session-based only |
| No harness scaffolding | Initializer + coder | Basic spawn |
| No evaluator agents | Separate QA agent | Self-evaluation |
| No tool testing protocols | Puppeteer/Playwright MCP | Limited |
| No effort scaling | Complexity-based allocation | Uniform |

### Opportunities

1. **Multi-agent research** — ClawTeam for parallel subagents on Dogechain research
2. **Long-running task harnesses** — feature lists + progress files for multi-session builds
3. **Evaluator separation** — separate QA agent from implementation
4. **Tool ACI improvement** — invest in better tool documentation
5. **Token budgeting** — scale effort to query complexity

---

## References

1. [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)
2. [Multi-Agent Research System](https://www.anthropic.com/engineering/multi-agent-research-system)
3. [Effective Harnesses for Long-Running Agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
4. [Harness Design for Long-Running Apps](https://www.anthropic.com/engineering/harness-design-long-running-apps)
