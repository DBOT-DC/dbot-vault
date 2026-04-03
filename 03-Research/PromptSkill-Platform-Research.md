# Prompt & Skill Marketplace Platform Research

**Research Date:** March 16, 2026  
**Purpose:** Analyze market for AI Prompt Library + OpenClaw Skills marketplace

---

## Executive Summary

This document researches the viability of a combined platform for buying/selling:
1. **AI Prompts** - ChatGPT, Midjourney, Claude prompts
2. **OpenClaw Skills** - Agent skill packages

Existing competitors: PromptBase, ClawHub. Opportunity exists for differentiated approach.

---

## Market Analysis

### Existing Platforms

| Platform | Focus | Model | Price Range |
|----------|-------|-------|-------------|
| **PromptBase** | General prompts | Marketplace | $3-20/prompt |
| **PromptAi Market** | General prompts | Marketplace | $1-50/prompt |
| **ClawHub** | OpenClaw skills | Marketplace | Free/Paid |
| **AIPromptsMarket** | General prompts | Marketplace | $5-100+ |
| **LobeHub** | OpenClaw skills | Directory | Free |

**Source:** [PromptBase](https://promptbase.com/), [PromptAi Market](https://promptaimarket.com/), [ClawHub](https://clawhub.com/)

### Market Size

- AI prompt marketplace projected to grow significantly in 2026
- OpenClaw skills market emerging with limited competition
- Combined platform opportunity: prompts + skills

**Source:** [Research and Markets - Prompt Marketplace Report](https://www.researchandmarkets.com/reports/6226404/)

---

## Competitive Analysis

### PromptBase
**Strengths:**
- Established marketplace
- Large user base
- Good search/discovery
- Rating system

**Weaknesses:**
- General focus (not specialized)
- No skill packages
- Limited to prompts only

### ClawHub (OpenClaw Skills)
**Strengths:**
- Focuses on OpenClaw skills
- Growing library

**Weaknesses:**
- Security issues reported (820 malicious skills found)
- Limited to skills only
- No prompts

---

## Differentiation Opportunity

### Our Unique Value Proposition

**Combined Platform:** Prompts + Skills + Agents

| Feature | PromptBase | ClawHub | Our Platform |
|---------|-----------|---------|--------------|
| AI Prompts | ✅ | ❌ | ✅ |
| OpenClaw Skills | ❌ | ✅ | ✅ |
| Curated Quality | ❌ | ❌ | ✅ |
| Security Scanned | ❌ | ❌ | ✅ |
| Multi-Agent Support | ❌ | ❌ | ✅ |
| Skill+Prompt Bundles | ❌ | ❌ | ✅ |

---

## Platform Concept: SkillForge

### Name Ideas
- **SkillForge** - Build & sell AI skills
- **PromptSmith** - Prompt + Skill marketplace
- **AgentMart** - AI agent assets marketplace

### Core Features

1. **Prompt Marketplace**
   - Browse, buy, sell prompts
   - Categories: Writing, Coding, Design, Research, Crypto
   - Rating & review system
   - Preview functionality

2. **OpenClaw Skills Store**
   - Buy/sell OpenClaw-compatible skills
   - Skill categories by use case
   - Installation with one click
   - Version tracking

3. **Bundles**
   - Skill + Prompt combinations
   - Complete agent configurations
   - Pre-built workflows

4. **Quality Assurance**
   - Security scanning for skills
   - Prompt testing/validation
   - Curated collections

5. **Creator Tools**
   - Prompt/skill builder interface
   - Analytics dashboard
   - Revenue tracking

---

## Business Model

### Revenue Streams

| Stream | Description | Potential |
|--------|-------------|-----------|
| **Transaction Fee** | 10-20% on sales | High |
| **Premium Listings** | Featuredprompts/skills | Medium |
| **Subscription** | Pro creator tools | Medium |
| **Ads** | Targeted promotions | Low-Medium |

### Pricing Tiers

**For Buyers:**
- Free: Basic prompts, limited skills
- Premium ($5-19/mo): Full access, early releases

**For Sellers:**
- Free tier: 80/20 split (platform gets 20%)
- Pro ($9/mo): 90/10 split, analytics

---

## Technical Architecture

### Components

1. **Frontend** - Next.js/React web app
2. **Backend** - Node.js API
3. **Database** - PostgreSQL + Supabase
4. **Storage** - S3 for assets
5. **Auth** - Clerk or NextAuth
6. **Payments** - Stripe

### OpenClaw Skill Format

Skills are `.skill` files (zip format):
```
skill-name.skill/
├── SKILL.md
├── scripts/
├── references/
└── assets/
```

**Source:** [OpenClaw Skills Documentation](https://docs.openclaw.ai/)

---

## Implementation Phases

### Phase 1: MVP (Weeks 1-2)
- [ ] Basic prompt listing/browsing
- [ ] Simple skill upload
- [ ] Basic search
- [ ] Manual curation

### Phase 2: Marketplace (Weeks 3-4)
- [ ] User accounts/profiles
- [ ] Ratings & reviews
- [ ] Basic payments
- [ ] Skill installer

### Phase 3: Platform (Weeks 5-8)
- [ ] Creator tools
- [ ] Analytics
- [ ] Bundles
- [ ] Newsletter

### Phase 4: Scale (Month 3+)
- [ ] API access
- [ ] Mobile app
- [ ] Multi-platform support

---

## Risk Analysis

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Competition from PromptBase | High | Niche focus (skills + crypto) |
| Security issues with skills | Medium | Mandatory scanning, curation |
| Platform not gaining traction | Medium | Start small, iterate |
| Payment processing issues | Low | Use established providers |

---

## Success Metrics

| Metric | Target (Month 3) |
|--------|-----------------|
| Users | 500 |
| Listed Prompts | 200 |
| Listed Skills | 50 |
| GMV | $2,000 |
| Sellers | 25 |

---

## Sources

- [PromptBase Marketplace](https://promptbase.com/)
- [PromptAi Market](https://promptaimarket.com/)
- [OpenClaw Documentation](https://docs.openclaw.ai/)
- [ClawHub](https://clawhub.com)
- [LobeHub Skills](https://lobehub.com/skills)
- [Research and Markets - Prompt Marketplace](https://www.researchandmarkets.com/reports/6226404/)
- [VoltAgent Awesome OpenClaw Skills](https://github.com/VoltAgent/awesome-openclaw-skills)

## Research Methods
- ✅ SearXNG web search
- ✅ Direct platform analysis
- ✅ Market research
