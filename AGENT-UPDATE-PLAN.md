# DBOT Agent Instructions Update Plan

## Overview
Update all 42 agent instructions in Paperclip to ensure consistency, quality, and proper Paperclip integration.

## Priority Categories

### 🔴 CRITICAL (Leadership & Core)
| # | Agent | Priority | Tasks |
|---|-------|----------|-------|
| 1 | DBOT Operations | Critical | Update COO instructions, Paperclip integration, workflow |
| 2 | DBOT CTO | Critical | Update CTO instructions, architecture decisions, Paperclip integration |
| 3 | DBOT Hermes Worker | Critical | General purpose - needs thorough testing |

### 🟠 HIGH (Development Leads)
| # | Agent | Priority | Tasks |
|---|-------|----------|-------|
| 4 | DBOT Frontend Dev | High | React/Next.js, screenshot verification, Paperclip mandatory |
| 5 | DBOT Solidity Dev | High | Solidity, EVM, DeFi protocols |
| 6 | DBOT DevOps | High | CI/CD, Docker, deployments, Paperclip mandatory |
| 7 | DBOT Backend | High | Node.js, APIs, database |
| 8 | DBOT Software Architect | High | System design, architecture decisions |

### 🟡 MEDIUM (Specialized Development)
| # | Agent | Priority | Tasks |
|---|-------|----------|-------|
| 9 | DBOT Security Engineer | Medium | Security audits, penetration testing |
| 10 | DBOT Blockchain Security | Medium | Smart contract auditing |
| 11 | DBOT ZK Engineer | Medium | Zero-knowledge proofs, zkRollups |
| 12 | DBOT Database Optimizer | Medium | PostgreSQL, query optimization |
| 13 | DBOT SRE | Medium | Monitoring, SLIs/SLOs |
| 14 | DBOT Pipeline Analyst | Medium | CI/CD automation |
| 15 | DBOT AI Engineer | Medium | AI/ML integration |
| 16 | DBOT Performance | Medium | Optimization, Core Web Vitals |

### 🟢 NORMAL (Content & Community)
| # | Agent | Priority | Tasks |
|---|-------|----------|-------|
| 17 | DBOT Content | Normal | Content writing, documentation |
| 18 | DBOT Marketing Lead | Normal | Marketing strategy, campaigns |
| 19 | DBOT Social | Normal | Social media management |
| 20 | DBOT Twitter | Normal | Twitter/X management |
| 21 | DBOT Reddit | Normal | Reddit community |
| 22 | DBOT Brand Guardian | Normal | Brand guidelines |
| 23 | DBOT Growth | Normal | Growth hacking, analytics |

### 🔵 OPERATIONS (Business Dev)
| # | Agent | Priority | Tasks |
|---|-------|----------|-------|
| 24 | DBOT Listings | Normal | CEX listings, partnerships |
| 25 | DBOT Partnerships Agent | Normal | Partnership development |
| 26 | DBOT Token Operations | Normal | Token management |
| 27 | DBOT Tokenomics Analyst | Normal | Tokenomics research |
| 28 | DBOT Compliance | Normal | KYC/AML, regulatory |
| 29 | DBOT DeFi Protocol Researcher | Normal | DeFi research |

### ⚪ SUPPORT (Quality & QA)
| # | Agent | Priority | Tasks |
|---|-------|----------|-------|
| 30 | DBOT Technical Writer | Low | Documentation |
| 31 | DBOT Code Reviewer | Low | PR reviews |
| 32 | DBOT API Tester | Low | Testing |
| 33 | DBOT Support | Low | Customer support |
| 34 | DBOT Incident Commander | Low | Incident response |
| 35 | DBOT Data Engineer | Low | Data pipelines |

### ⚫ SPECIALIZED
| # | Agent | Priority | Tasks |
|---|-------|----------|-------|
| 36 | DBOT Designer | Normal | UI/UX design |
| 37 | DBOT UX Researcher | Low | User research |
| 38 | DBOT Mobile App Builder | Medium | React Native |
| 39 | DBOT Senior Developer | Medium | Senior-level code |
| 40 | DBOT Rapid Prototyper | Low | Prototyping |
| 41 | DBOT DiscordMod | Low | Discord management |
| 42 | DBOT Telegram | Low | Telegram management |

---

## Update Template

Each agent needs:
1. **Name**: Display name in Paperclip
2. **Title**: Role title
3. **Role**: general/lead/specialist/executive
4. **Capabilities**: What they do (detailed)
5. **ReportsTo**: Hierarchy
6. **Heartbeat**: Interval (300000ms = 5min standard)
7. **Budget**: Monthly budget allocation

---

## Workflow

1. **Phase 1**: Critical agents (Operations, CTO, Hermes Worker) - Test thoroughly
2. **Phase 2**: High priority dev agents (Frontend, Solidity, DevOps, Backend)
3. **Phase 3**: Medium priority - Specialized dev
4. **Phase 4**: Normal priority - Content/Community
5. **Phase 5**: Operations - Business dev
6. **Phase 6**: Support - Quality & QA
7. **Phase 7**: Specialized agents

---

## Execution

For each agent:
1. Get current config via API
2. Review current capabilities
3. Draft improved instructions
4. Update via PATCH API
5. Test with heartbeat trigger
6. Verify execution

---

## Status

- [ ] Phase 1: Critical (3 agents)
- [ ] Phase 2: High (5 agents)
- [ ] Phase 3: Medium (8 agents)
- [ ] Phase 4: Normal (7 agents)
- [ ] Phase 5: Operations (6 agents)
- [ ] Phase 6: Support (6 agents)
- [ ] Phase 7: Specialized (7 agents)

**Created**: 2026-03-31
**Total Agents**: 42
**Estimated Time**: 2-4 hours (systematic approach)
