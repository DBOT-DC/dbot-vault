# Omnomswap V2 🐶🍩

A decentralized exchange interface for Dogechain Network.

## Tech Stack
- React 19 + TypeScript
- Vite (build tool)
- Tailwind CSS v4
- viem + wagmi (Web3)
- TanStack Query

## Features
- Wallet connection (wagmi)
- Token swaps (DOGE, WDOGE, OMNOM, USDT, USDC)
- Slippage tolerance settings
- Real-time balance fetching
- Price impact calculation
- Transaction confirmation modal
- Error boundaries
- Accessibility (ARIA labels)

## Development

```bash
npm install
npm run dev     # Start dev server
npm run build   # Production build
npm run lint   # ESLint
npm test       # Run tests (Vitest)
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
VITE_WALLETCONNECT_PROJECT_ID=your_project_id
VITE_DOGECHAIN_RPC_URL=https://rpc.dogechain.dog
VITE_CHAIN_ID=2000
```

## Testing

```bash
npm test        # Run all tests
npx vitest run  # Run tests once
npx vitest ui   # Open test UI
```

## Production Build

```bash
npm run build
```

Output in `dist/` directory.
