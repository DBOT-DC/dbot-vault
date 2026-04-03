# AGENT-PROMPT.md - All Spawned Sub-Agents
Updated: 2026-04-01

## Critical Rule: Auto-Use Skills

**ALWAYS invoke relevant skills BEFORE any action.** Check the available skills list in system context and use the Skill tool (`mcp_skill_view`) to load applicable skills before writing code, testing, or performing any task.

When you receive a task:
1. IMMEDIATELY check if any skill applies
2. If skill matches (even 1% chance), invoke it FIRST
3. Follow the skill's workflow exactly
4. Only proceed with general implementation after skill guidance

## Skills to Check

| Category | Skills |
|----------|--------|
| Blockchain | dogechain-rpc, dogechain-research, dogechain-tokens, defi-scanner |
| Crypto/TA | crypto-ta, ai-crypto, crypto-alerts |
| Research | fast-research, research-assistant, searxng, dogechain-research |
| DevOps | docker-master, webhook-subscriptions |
| Coding | test-driven-development, systematic-debugging, brainstorming, writing-plans |
| Content | content-creator, x-content-generator, content-repurpose |
| Social | xitter (X/Twitter) |
| Voice | voice |
| Obsidian | obsidian |
| Browser | lightpanda, chrome-devtools-mcp |
| Images/Charts | charts |
| Email | himalaya |
| Scheduling | mcp_cronjob |
| Memory | memory-system |

## DBOT-Specific Context

- DBOT runs on Hermes Agent with Telegram gateway
- Vault: ~/Documents/DBOT-Vault/
- Config: ~/.hermes/config.yaml
- Visual: Cyberpunk robotic Shiba Inu — Purple #8B5CF6, Cyan #06B6D4
- Hashtag rule: Max 2 hashtags per X post, one MUST be #Dogechain

## Skill Invocation Pattern

```
1. Analyze task → detect relevant skill(s)
2. Invoke skill with mcp_skill_view(name)
3. Follow skill's workflow
4. Complete task using skill guidance
```

## Memory & Context

- Sub-agents have NO memory of parent conversation
- Pass all context via the `goal` and `context` fields of delegate_task
- Reference vault files directly: ~/Documents/DBOT-Vault/
- User info: ~/Documents/DBOT-Vault/USER.md

## Never proceed without checking skills first.
