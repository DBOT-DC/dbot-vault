# DBOT Autonomous Build — Research Report
**Date:** 2026-03-28
**Agent:** Research Agent (DBOT Subagent)
**Status:** ✅ COMPLETE

---

## Summary

Dogechain is a small but highly underserved EVM Layer-2 blockchain for Dogecoin with massive ecosystem gaps. The community's #1 unmet need is real-time intelligence tools — whale tracking, portfolio management, token analytics, and alerts — currently only available through fragmented, generalist platforms not tailored to Dogechain. The most impactful project DBOT could build is a **Telegram Intelligence Bot for Dogechain** that unifies whale alerts, token deployment detection, price data, portfolio commands, and ecosystem health metrics into a single community-facing bot. This is technically achievable within 1-2 weeks, serves thousands of users immediately, and has a clear monetization path through token listing fees and premium tiers.

---

## 1. Community Needs

### Top Questions / Pain Points
- **"Is this token/project safe?"** — No dedicated rug-pull detection or contract security tools for Dogechain
- **"What's the TVL / dex volume?"** — Community relies on DefiLlama's bare-bones Dogechain page
- **"Who are the whales?"** — No Dogechain-specific whale tracking exists
- **"Why is gas so high?"** — No gas estimator or fee history tool for Dogechain
- **"How do I track my portfolio across Dogechain?"** — No dedicated portfolio tracker for $DC and Dogechain tokens
- **"What new tokens launched?"** — No new listing alerts for Dogechain DEXs
- **"How do I bridge?"** — PawPort exists but community needs better UI/guidance
- **"Who is building?"** — No GitHub activity tracker or developer dashboard for Dogechain projects

### What They Would Pay For
- **Whale alert subscriptions** — Traders pay $10-50/month for premium whale alerts on established chains
- **Portfolio premium** — Auto-tracking wallets, P&L, token distribution ($5-20/month)
- **Token listing promotion** — New projects pay to get featured in alerts ($50-500 one-time)
- **API access** — Developers pay for structured data feeds ($20-100/month)

### Community Vibe
- Strong Telegram-native culture (tip bots, community bots are popular)
- Memecoin-oriented — lots of new token launches, speculative trading
- Value humor and accessibility ("to the moon" mentality)
- Less technically sophisticated audience than Ethereum — need simple UX

---

## 2. Available Data Sources

### Dogechain RPC & Node APIs
- **Mainnet RPC:** `https://rpc.dogechain.dog` (public)
- **Testnet RPC:** `https://rpc-testnet.dogechain.dog`
- **JSON-RPC 2.0** — Standard EVM methods: `eth_getBalance`, `eth_getBlockByNumber`, `eth_getTransactionByHash`, `eth_call`, `eth_getLogs`
- **Chain ID:** 2000 (mainnet), 568 (testnet)
- **Docs:** https://docs.dogechain.dog/docs/working-with-node/query-json-rpc

### BlockScout Explorer API
- **URL:** `https://explorer.dogechain.dog/api`
- Standard EVM explorer API (`module=account&action=balance`, `module=block`, etc.)
- Supports token transfers, internal transactions, logs filtering
- Free, no auth required for basic queries

### Indexing Infrastructure
- **Envio** — HyperIndex for Dogechain (testnet available)
- **SubQuery** — Full Dogechain indexer (production-ready)
- **The Graph** — Could deploy subgraphs for Dogechain

### Price & Market Data
- **CoinGecko API** — Free tier, Dogechain ($DC) price, market data
- **CoinMarketCap API** — Free tier, similar coverage
- **TradingView** — Charting data via API

### Dune Analytics
- Dogechain data is indexed on Dune (ABI decoding, event logs)
- Few community-created dashboards exist — **opportunity gap**
- Dune API available for programmatic query access

### Twitter/X Sentiment
- No Dogechain-specific sentiment API
- Can scrape/listen via Twitter API v2 (requires auth)
- Alternative: LunarCrush, Santiment (generic crypto sentiment)

### GitHub Activity
- Dogechain Lab GitHub: `github.com/dogechain-lab/dogechain`
- No aggregated developer activity dashboard for ecosystem projects

---

## 3. Competitor Analysis

### What Exists for Dogechain

| Tool | Type | What It Does | Gaps |
|------|------|-------------|------|
| **DexScreener** | DEX aggregator | Real-time price charts, new pairs on Dogechain | No whale alerts, no portfolio, no bot-native |
| **DexTools** | DEX aggregator | Charts, trading history | No Dogechain-specific features |
| **DefiLlama** | TVL aggregator | Chain TVL, protocol list | Bare page for Dogechain, no alerts, no whale tracking |
| **Arkham Intelligence** | On-chain analytics | Top addresses, exchange flows | Not Dogechain-focused; general purpose |
| **CoinGecko/CoinMarketCap** | Price trackers | Price, market cap | No on-chain Dogechain data, no bot interface |
| **DogeTools TipBot** | Telegram bot | Tipping, token listing | No analytics, no whale tracking, purely community/social |
| **PooDoge** | Portfolio tracker | Basic holdings tracking | Single-token focus, limited functionality, no alerts |
| **BlockScout Explorer** | Block explorer | Transaction search, token lookup | No bot interface, no proactive alerts |

### What Competitors Do Well
- **DexScreener** — Fast, clean UI, real-time pair detection
- **DefiLlama** — Standard reference for TVL across chains
- **Arkham** — Beautiful address labeling and flow visualization
- **Whale Alert** — Established brand for large transaction alerts

### What They're ALL Missing for Dogechain

1. **No dedicated Dogechain whale alert bot** — General whale trackers (Whale Alert, WhaleBot) don't track Dogechain specifically
2. **No Telegram-native Dogechain portfolio tool** — Users want to check holdings without opening a browser
3. **No token deployment/new listing bot** — Community wants to know when new tokens launch
4. **No Dogechain-specific Dune dashboard** — No community-created analytics dashboards
5. **No developer/GitHub activity tracker** — No visibility into who's building
6. **No gas/fee estimator** — No tool to predict transaction costs on Dogechain
7. **No rug-pull / contract safety checker** — No tool to vet new contracts before ape-ing

---

## 4. Recommended Project: Dogechain Intelligence Telegram Bot

### Why This Project

| Criteria | Score | Notes |
|----------|-------|-------|
| **Community Value** | ⭐⭐⭐⭐⭐ | Directly solves #1 community need (intelligence tools) |
| **Build Complexity** | ⭐⭐ (Low-Medium) | Uses existing RPC/explorer APIs, well-understood patterns |
| **Uniqueness** | ⭐⭐⭐⭐⭐ | No Dogechain-specific competitor exists |
| **Monetization** | ⭐⭐⭐⭐ | Token listing fees, premium tier, API access |
| **Time to MVP** | ⭐⭐⭐ (1-2 weeks) | Core features achievable quickly |
| **Community Fit** | ⭐⭐⭐⭐⭐ | Telegram-native, matches community culture |
| **DBOT Skill Match** | ⭐⭐⭐⭐⭐ | Leverages existing agent infrastructure, CLI tools, Telegram bot skills |

### Unique Value Proposition
No tool today provides Dogechain-specific whale tracking, new token alerts, and portfolio commands in a Telegram-native interface. Building this creates **community stickiness** — once users rely on the bot, they stay. It also creates a **data moat** — the more transactions we index, the better our analytics become.

### Architecture Overview
```
┌─────────────────────────────────────────────────────┐
│  Dogechain Intelligence Bot (@YourBot)              │
├─────────────────────────────────────────────────────┤
│  DATA SOURCES          │  CORE FEATURES             │
│  ─────────────────     │  ────────────────          │
│  • Dogechain RPC       │  • /price DC token         │
│  • BlockScout API      │  • /whale [threshold]      │
│  • CoinGecko API       │  • /track [address]         │
│  • Dune Analytics      │  • /newtokens               │
│  • Envio/SubQuery      │  • /tvl [protocol]          │
│                        │  • /gas [speed]             │
│  ALERTS                │  • /portfolio [address]     │
│  ───────               │  • /alert [address]         │
│  • Whale tx monitoring │  • /info [token]            │
│  • New pair detection  │                             │
│  • Large transfer ping │  PREMIUM (future)           │
│  • Rug-pull signals    │  ────────────────           │
│                        │  • Portfolio tracking DB    │
│                        │  • Custom alert thresholds   │
│                        │  • API access               │
└─────────────────────────────────────────────────────┘
```

---

## 5. MVP Feature List

### Phase 1 — MVP (Week 1-2)

| # | Feature | Description | Data Source |
|---|---------|-------------|-------------|
| 1 | `/price [token]` | Live price, 24h change, volume | CoinGecko API |
| 2 | `/tvl` | Chain TVL, top protocols | DefiLlama API |
| 3 | `/whale [threshold]` | Large transactions above threshold | Dogechain RPC (eth_getLogs) |
| 4 | `/track [address]` | Watch an address, get tx notifications | BlockScout API |
| 5 | `/newtokens` | Recently deployed tokens on Dogechain | DexScreener API |
| 6 | `/gas` | Current gas prices (slow/normal/fast) | Dogechain RPC (eth_gasPrice) |
| 7 | `/info [token]` | Token holders, transfers, contract info | BlockScout API |
| 8 | Welcome message + command list | Onboarding UI | — |

### Phase 2 — Community Bot (Week 3-4)

| # | Feature | Description |
|---|---------|-------------|
| 9 | **Whale Alert Channel** | Auto-post whale txs to a public Telegram channel |
| 10 | **New Pair Alerts** | Auto-detect and post new DEX listings |
| 11 | `/portfolio [address]` | View token balances for any address |
| 12 | `/top` | Top tokens by volume, top protocols by TVL |
| 13 | Community posting commands | `/hype`, `/fomo` for community engagement |

### Phase 3 — Premium (Week 5+)

| # | Feature | Description |
|---|---------|-------------|
| 14 | **Private alert subscriptions** | Per-user wallet watching with custom thresholds |
| 15 | **Portfolio DB** | Persistent portfolio tracking with P&L |
| 16 | **Token listing service** | Projects pay to announce via bot channel |
| 17 | **API access tier** | Developers pay for structured data queries |

---

## 6. Build Estimate

### Effort Breakdown

| Component | Complexity | Estimated Time | Notes |
|-----------|-----------|----------------|-------|
| Bot framework setup | Low | 2-4 hours | Node.js Telegram Bot API or Python python-telegram-bot |
| RPC + API integrations | Medium | 4-6 hours | Dogechain RPC, BlockScout, CoinGecko |
| Whale monitoring engine | Medium | 6-8 hours | Poll blocks, filter large txs, deduplicate |
| Command handlers (8 commands) | Low | 8-10 hours | ~1-1.5 hrs each |
| Alert/notification system | Medium | 4-6 hours | Channel broadcasts, user subscriptions |
| Database (optional for MVP) | Low | 2-3 hours | SQLite for watchlists |
| Testing + deployment | Medium | 4-6 hours | Dockerize, set up cron for polling |
| **Total MVP** | | **~30-40 hours** | **1-2 weeks for one developer** |

### Recommended Stack
- **Language:** Python 3 (fastest for API/RPC work) or Node.js (if DBOT infrastructure)
- **Bot Framework:** `python-telegram-bot` or Node Telegram Bot API
- **Database:** SQLite (MVP) → PostgreSQL (production)
- **Hosting:** Railway, Render, or self-hosted on Mac Mini
- **Data Polling:** Cron jobs + background polling loops

### Risk Factors
- **Dogechain RPC reliability** — Public RPCs can be slow/unreliable; consider self-hosted node or DRPC
- **API rate limits** — BlockScout may throttle; add caching
- **New token detection** — Requires polling DexScreener or direct DEX contract monitoring

---

## 7. Supporting Research Notes

### Key URLs
- Dogechain Docs: https://docs.dogechain.dog
- BlockScout Explorer: https://explorer.dogechain.dog
- DefiLlama Dogechain: https://defillama.com/chain/Dogechain
- CoinGecko DC: https://www.coingecko.com/en/coins/dogechain
- DexScreener Dogechain: https://dexscreener.com/dogechain
- Envio Dogechain: https://docs.envio.dev/docs/HyperIndex/dogechain-testnet
- SubQuery Dogechain: https://subquery.network/indexer/dogechain

### Relevant Prior DBOT Research
- `~/Documents/DBOT-Vault/03-Research/Dogechain-Ecosystem-Gaps.md` — Confirms analytics/tools are HIGH PRIORITY
- `~/Documents/DBOT-Vault/03-Research/autonomous-build/PLAN.md` — Original plan already targets "Dogechain Ecosystem Monitor"

### Competitive References (for UI/UX)
- Whale Alert (Telegram): https://t.me/whale_alert_io
- DexCheck Telegram Bots: https://dexcheck.ai/app/telegram-bots
- OnChainFlows Telegram: https://onchainflows.io/telegram-alerts

---

*Research compiled by DBOT Research Agent — 2026-03-28*
