# Skills Audit Report

**Date:** 2026-04-01
**Audited:** ~/.hermes/skills/ vs ~/.openclaw-telegram/skills/ vs ~/Documents/DBOT-Vault/

---

## ⚠️ CORRECTION (2026-04-01 PM)

The original audit reported 34 skills as "MISSING from ~/.hermes/skills/". This was INCORRECT.

**Reality:** DBOT uses TWO skills directories:
- `~/.hermes/skills/` — Hermes native skills (67 found)
- `~/.openclaw-telegram/skills/` — OpenClaw skills (128 found, many overlapping)

All 34 "missing" skills exist in `~/.openclaw-telegram/skills/` including:
brainstorming, writing-plans, test-driven-development, systematic-debugging,
skill-creator, agent-heartbeat, dbot-qa-evaluator, visual-qa-checklist,
github, react, nextjs, tailwindcss, shadcn, docker, git-workflow, and more.

---

## Summary

| Metric | Count |
|--------|-------|
| **Hermes skills** | 67 folders |
| **OpenClaw skills** | 128 folders |
| **Skills with valid SKILL.md in hermes/** | 45 |
| **Skills missing SKILL.md in hermes/** | 22 |
| **Skills referenced in docs but "missing"** | 0 (all found in openclaw-telegram/) |
| **Skills referenced in docs but MISSING** | 34 |

---

## Skills Missing SKILL.md (22 skills)

These skills exist as folders but lack a valid SKILL.md or skill.md file:

1. apple
2. autonomous-ai-agents
3. creative
4. data-science
5. devops
6. diagramming
7. domain
8. email
9. feeds
10. gaming
11. gifs
12. github
13. inference-sh
14. mcp
15. media
16. mlops
17. note-taking
18. productivity
19. research
20. smart-home
21. social-media
22. software-development

---

## Skills with Empty/Broken SKILL.md (1 skill)

- **fooocus-image**: Has an empty `SKILL.md` directory instead of a file - incomplete/skipped installation

---

## Skills Installed with Valid SKILL.md (45 skills)

```
agentmail, ai-crypto, backup-workflow, blockchain-tracker, briefing,
charts, chromadb, chrome-devtools-mcp, cli-anything, coding-handoff,
content-creator, content-repurpose, crypto-alerts, crypto-ta,
dbot-community-bot, dbot-improvements, defi-scanner, docker-management,
docker-master, dogechain-research, dogechain-rpc, dogechain-tokens,
email-summarizer, eval-agent, fast-research, fooocus-image, lightpanda,
meeting-prep, memory-system, notebooklm-bridge, obsidian, orchestrator,
pdf-generator, poll-master, prompt-enhancer, prompt-registry,
research-assistant, research-intel, screenshot, searxng, vector-cache,
video-transcription, voice, x-content-generator, zai-mcp
```

Plus sub-skills in productivity/:
- clean-terminal-output, google-workspace, linear, nano-pdf, notion, ocr-and-documents, powerpoint

---

## Skills Referenced in Docs but Originally Reported "Missing" (34 skills) — ALL FOUND

### Critical (Referenced Multiple Times)
| Skill | Referenced By |
|-------|--------------|
| brainstorming | AGENTS.md, DBOT-CEO-OPS.md, AI-Knowledge-Systems/README.md, AGENT-PROMPT.md |
| writing-plans | AGENTS.md, DBOT-ENGINEERING.md, DBOT-RESEARCH.md, DBOT-CTO.md, DBOT-CEO-OPS.md, AI-Knowledge-Systems/README.md, AGENT-PROMPT.md |
| test-driven-development (TDD) | AGENTS.md, DBOT-ENGINEERING.md, AI-Knowledge-Systems/README.md, AGENT-PROMPT.md |
| systematic-debugging | AGENTS.md, DBOT-ENGINEERING.md, DBOT-RESEARCH.md, DBOT-CTO.md, DBOT-SOLIDITY.md, DBOT-DEVOPS.md, AI-Knowledge-Systems/README.md |
| agent-heartbeat | AGENTS.md, DBOT-CEO-OPS.md |
| dbot-qa-evaluator | AGENTS.md, 2026-03-26 daily log |
| visual-qa-checklist | AGENTS.md |
| skill-creator | AGENTS.md |

### Engineering & DevOps
| Skill | Referenced By |
|-------|--------------|
| healthcheck | DBOT-DEVOPS.md |
| code-review | DBOT-ENGINEERING.md |
| git-workflow | DBOT-ENGINEERING.md |
| docker | DBOT-DEVOPS.md |
| cicd | DBOT-DEVOPS.md |
| linux-admin | DBOT-DEVOPS.md |
| monitoring | DBOT-DEVOPS.md |

### Agent Specializations
| Skill | Referenced By |
|-------|--------------|
| frontend-design | DBOT-FRONTEND.md |
| react | DBOT-FRONTEND.md |
| nextjs | DBOT-FRONTEND.md |
| tailwindcss | DBOT-FRONTEND.md |
| shadcn-ui | DBOT-FRONTEND.md |
| ui-design | DBOT-SPECIALIST.md |
| image-prompts | DBOT-SPECIALIST.md |
| visual-systems | DBOT-SPECIALIST.md |
| user-research | DBOT-SPECIALIST.md |
| usability-testing | DBOT-SPECIALIST.md |

### Business & Research
| Skill | Referenced By |
|-------|--------------|
| community-management | DBOT-COMMUNITY.md |
| growth-hacking | DBOT-OPS-BUSINESS.md |
| token-economics | DBOT-OPS-BUSINESS.md |
| compliance | DBOT-OPS-BUSINESS.md |
| technical-writing | DBOT-OPS-BUSINESS.md |
| system-design | DBOT-CTO.md |
| architecture | DBOT-CTO.md |
| technical-planning | DBOT-CTO.md |
| solidity | DBOT-SOLIDITY.md |
| defi-protocols | DBOT-SOLIDITY.md |
| smart-contract-security | DBOT-SOLIDITY.md |
| hardhat | DBOT-SOLIDITY.md |
| foundry | DBOT-SOLIDITY.md |
| ethers.js | DBOT-SOLIDITY.md |
| defi-research | DBOT-RESEARCH.md |
| tokenomics-analysis | DBOT-RESEARCH.md |
| partnership-development | DBOT-RESEARCH.md |

### Other
| Skill | Referenced By |
|-------|--------------|
| paperclip | DBOT-CEO-OPS.md |
| dbot-operations | DBOT-CEO-OPS.md |
| task-delegation | DBOT-CEO-OPS.md |
| subagent-dev | 2026-03-19 daily log |

---

## Notes

- The vault docs reference many skills that appear to be planned/ideal but not yet installed
- Several skill references point to `~/.openclaw-telegram/skills/` (e.g., agent-heartbeat, frontend-design) which is a different path than `~/.hermes/skills/`
- Some referenced skills may be aliases or categories rather than actual skill folders (e.g., "react", "nextjs" are technologies, not skills)
- The "ocr-and-documents" skill exists but OCR is not referenced in any vault doc checked

---

## Recommendations

1. **Install missing critical skills:** brainstorming, writing-plans, test-driven-development, systematic-debugging, skill-creator
2. **Create SKILL.md** for the 22 skills missing documentation
3. **Update vault docs** to reflect actual available skills, or clarify which are planned vs. installed
4. **Clarify skill paths:** Some docs reference `~/.openclaw-telegram/skills/` which differs from `~/.hermes/skills/`
