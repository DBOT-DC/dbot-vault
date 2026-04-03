# 🐕 Dogechain Testnet Faucet

> ⚠️ **Backend on hold — testnet not live**
> 
> The UI is fully built and ready. Backend integration will proceed once Dogechain testnet is live.

## Overview

DBOT-hosted faucet that dispenses testnet DOGE to developers building on Dogechain.

## Tech Stack

- **Frontend:** Next.js 14 (App Router)
- **Backend:** Express API (pending testnet)
- **Chain:** Dogechain testnet RPC (pending)
- **Storage:** SQLite for rate limiting (pending)

## Features

- Wallet address input with validation
- Amount selector: 1,000 / 5,000 / 10,000 tDOGE
- OAuth verification (Discord, GitHub) for higher limits
- Rate limit display
- Claim status with TX hash

## Verification Limits

| Level | Daily Limit | Amount |
|-------|-------------|--------|
| Anonymous | 1 | 1,000 |
| Discord | 3 | 5,000 |
| GitHub | 10 | 10,000 |

## Getting Started

```bash
cd ~/Documents/DBOT-Vault/02-Projects/dogechain-faucet
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## API Routes

| Endpoint | Method | Status |
|----------|--------|--------|
| `/api/claim` | POST | Stub — returns "testnet not live" |
| `/api/status/:address` | GET | Stub — returns empty status |
| `/api/stats` | GET | Stub — returns zero stats |

## Backend Status

🚧 **ON HOLD**

- Dogechain testnet not live
- Need Dogechain team to fund faucet wallet
- UI fully built and ready for backend integration

## File Structure

```
dogechain-faucet/
├── app/
│   ├── page.tsx              # Faucet UI
│   ├── layout.tsx
│   └── api/
│       ├── claim/route.ts    # POST /api/claim
│       ├── status/route.ts    # GET /api/status/:address
│       └── stats/route.ts     # GET /api/stats
├── lib/
│   ├── db.ts                 # SQLite (stub)
│   ├── rate-limit.ts         # Rate limiting (stub)
│   ├── dispenser.ts         # tDOGE dispenser (stub)
│   └── verifier.ts          # OAuth verification (stub)
├── package.json
└── README.md
```

## To Do (when testnet live)

- [ ] Configure faucet wallet with testnet DOGE
- [ ] Implement `/api/claim` with real Dogechain RPC
- [ ] Add SQLite for rate limiting and claim logging
- [ ] Implement Discord OAuth verification
- [ ] Implement GitHub OAuth verification
- [ ] Add faucet stats dashboard
- [ ] Deploy to hosting (Vercel/DigitalOcean)
- [ ] Add to Dogechain docs

## Contact

Need help? Join our [Discord](https://discord.gg/dogechain)
