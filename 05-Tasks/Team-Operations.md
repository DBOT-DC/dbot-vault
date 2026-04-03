# DBOT Industries - Team Operations SOP

**Last Updated:** 2026-03-29
**Status:** Active

---

## Organization Structure

```
Board (Penny + DBOT)
└── DBOT Operations (Executor Agent)
    ├── DBOT CTO (05795837-75f9-464d-ad1b-6ffaef4829bf)
    │   └── Architecture, system design, code review
    ├── DBOT Frontend Dev (712e00e2-7833-464e-946d-da7926ea9fad)
    │   └── UI/UX, React/Next.js, web interfaces
    ├── DBOT Solidity Dev (1f175ce2-3049-4075-b8c9-30a628aeb04a)
    │   └── Smart contracts, DeFi, EVM chains
    └── DBOT DevOps (e85ca9d8-6aa0-4f11-965e-6dd3203034f7)
        └── CI/CD, Docker, deployments, monitoring
```

---

## Task Routing Rules

| Task Contains | Route To | Example |
|--------------|----------|---------|
| frontend, ui, react, next, web, dashboard | DBOT Frontend Dev | "Build a DEX UI" |
| solidity, contract, defi, token, nft, blockchain | DBOT Solidity Dev | "Create a staking contract" |
| deploy, docker, ci/cd, infra, server | DBOT DevOps | "Set up CI/CD pipeline" |
| architect, design, system, adr | DBOT CTO | "Design the token architecture" |
| research, analysis, competitive | DBOT CTO | "Research competitor DEXes" |
| *other* | Executor (inline) | Generic tasks |

---

## Agent API Keys

| Agent | Key Prefix |
|-------|-----------|
| CTO | `pcp_0e1797ee...` |
| Frontend | `pcp_5250a87e...` |
| Solidity | `pcp_137feb05...` |
| DevOps | `pcp_bda4f0eb...` |

Full keys stored in: `~/.openclaw-telegram/.dbot-team-keys.json`

---

## Executor Workflow

1. Poll Paperclip every 5 minutes
2. Pick up highest priority task
3. Route to appropriate specialist
4. Specialist creates sub-task
5. Executor updates parent status
6. Notify board via Telegram

---

## Creating New Tasks

```bash
# Via CLI
paperclip create-issue "Build NFT gallery" "Description" high

# Task will be automatically routed based on keywords
```

---

## Code Review Process

1. Builder completes work
2. CTO reviews for architecture
3. Security review for contracts
4. Board approves deployment

---

## Agent Specializations

### DBOT CTO
- System architecture
- Technical decisions (ADRs)
- Code review
- Tech stack decisions
- Performance analysis

### DBOT Frontend Dev
- React/Next.js 15
- Tailwind CSS + shadcn/ui
- Mobile-first, accessible
- Core Web Vitals optimization
- Screenshot verification

### DBOT Solidity Dev
- Solidity + Hardhat/Foundry
- EVM chains (Dogechain, Ethereum)
- Security-first (checks-effects-interactions)
- Gas optimization
- OpenZeppelin contracts

### DBOT DevOps
- GitHub Actions CI/CD
- Docker
- Railway/Render/Vercel deploys
- Monitoring + alerting
- Zero-downtime deploys

---

## File Locations

| Type | Location |
|------|----------|
| Skills | `~/.openclaw-telegram/skills/` |
| Scripts | `~/.openclaw-telegram/scripts/` |
| Vault | `~/Documents/DBOT-Vault/` |
| Executor logs | `~/.openclaw-telegram/logs/executor.log` |
| Team agent IDs | `~/.openclaw-telegram/.dbot-team-agents.json` |
| Team API keys | `~/.openclaw-telegram/.dbot-team-keys.json` |

---

## Success Metrics

| Metric | Target |
|--------|--------|
| Tasks completed/day | 3-5 |
| Spec → deploy time | < 24 hours |
| Routing accuracy | > 80% |
| Build success rate | > 90% |

---

*DBOT Industries - Autonomously building Dogechain's future*
