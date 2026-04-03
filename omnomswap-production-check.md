# OmnomSwap V2 — Production Readiness Report

**Date:** 2026-03-24
**Dev Server:** http://localhost:9007
**Project:** /Users/penny/Documents/DBOT-Vault/02-Projects/omnomswap-v2
**Build Output:** dist/

---

## Build Output Analysis

| File | Size | Gzipped | Status |
|------|------|---------|--------|
| `index-CEW7KKxo.js` | 275.80 KB | 85.59 KB | ✅ OK |
| `index-Ji4VIR7t.css` | 28.76 KB | 5.51 KB | ✅ OK |
| `index.html` | 0.48 KB | 0.32 KB | ✅ OK |

**Notes:**
- Bundle size (275KB) is reasonable for a React + wagmi + viem Web3 app
- CSS is well-optimized (Tailwind CSS v4 tree-shaking working)
- Sourcemap included in dist (1.2MB map file) — ⚠️ **Should not ship to production** — either disable `sourcemap: true` in vite.config.ts production build, or ensure hosting server excludes `.map` files from serving
- Build completes in ~2.3s, clean output

---

## index.html SEO / Meta Tags

```html
<meta charset="UTF-8" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Omnomswap V2 — Dogechain DEX</title>
```

### ❌ CRITICAL: Missing Meta Tags

| Tag | Status | Impact |
|-----|--------|--------|
| `<meta name="description">` | **MISSING** | No SEO description for search engines |
| Open Graph (`og:title`, `og:description`, `og:image`) | **MISSING** | Poor link previews on Twitter/Discord/Telegram |
| Twitter Card (`twitter:card`, `twitter:title`) | **MISSING** | No Twitter/social sharing cards |
| `theme-color` | **MISSING** | Mobile browser chrome won't match brand |
| Canonical URL | **MISSING** | Potential duplicate content issues |

### Favicon
- `favicon.svg` ✅ Present in dist (9.5KB)
- `icons.svg` also included ✅
- SVG favicon is good (scalable, no ICO/PNG needed)

---

## 🚨 CRITICAL BUG: Wrong Blockchain Chain Config

**File:** `src/main.tsx`

```typescript
import { mainnet } from 'wagmi/chains'   // ← Ethereum Mainnet (chain ID 1)

const wagmiConfig = createConfig({
  chains: [mainnet],                     // ← WRONG CHAIN
  transports: {
    [mainnet.id]: http('https://rpc.dogechain.dog'),  // ← Dogechain RPC
  },
})
```

**Problem:** The app is configured with Ethereum Mainnet chain but connecting to Dogechain RPC. This means:
1. Wallet will expect Ethereum addresses (not Dogechain addresses)
2. Chain ID mismatch between config (1) and RPC (2000)
3. wagmi/wallet will likely reject or misbehave when actually connecting

**Dogechain chain (ID: 2000) is NOT exported from `wagmi/chains`** — must be defined manually:

```typescript
import { defineChain } from 'viem'
export const dogechain = defineChain({
  id: 2000,
  name: 'Dogechain',
  nativeCurrency: { name: 'DOGE', symbol: 'DOGE', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://rpc.dogechain.dog'] },
  },
  blockExplorers: {
    default: { name: 'DogeChain Explorer', url: 'https://explorer.dogechain.dog' },
  },
})
```

**Severity: CRITICAL** — App will not work correctly with real wallet connections.

---

## Source Code Quality Issues

### Error Handling
- ✅ `ErrorBoundary` component exists with fallback UI and reload button
- ✅ `swapError` state with user-friendly error display
- ✅ Input validation in `handleAmountChange` (rejects negative/NaN)
- ✅ Early return in `handleSwap` for zero amount

**Issues:**
- `handleSwap` wraps everything in try/catch but the actual logic is `setTimeout + alert` — real errors from blockchain calls are not caught
- Generic `alert()` used for swap confirmation — should be a styled in-app notification

### Loading States
- ✅ `mounted` state for SSR/hydration
- ✅ `isSwapPending` state for transaction processing
- ✅ Loading text shown during swap: "Processing..."
- ⚠️ No skeleton loaders or shimmer effects for initial load
- ⚠️ Balance always shows "0.0000" / "0.00" — no loading state for balances

### API Error Handling
- ⚠️ **No API error handling** — app uses mock data for swap rates
- No `useEffect` error handling for failed data fetches
- No network error recovery/retry logic

### TypeScript Strictness
- ✅ `strict: true` enabled in tsconfig
- ✅ `noUnusedLocals: true`, `noUnusedParameters: true`
- ✅ `erasableSyntaxOnly: true`
- ✅ `verbatimModuleSyntax: true`
- ⚠️ `skipLibCheck: true` — acceptable but means type errors in node_modules are ignored

**Type issues observed:**
- `LOGOS` typed as `Record<string, string>` — no explicit `const` assertion, keys could drift from `TOKENS`
- `TREASURY` address — no `0x` prefix validation
- `handleAmountChange` takes `value: string` but the `onChange` passes `React.ChangeEvent<HTMLInputElement>` — handled correctly in JSX but type is implicit

---

## Console Errors (Dev Server)

Unable to check browser console from CLI. Recommend manual testing in browser DevTools.

**Expected issues based on code analysis:**
- If wallet is connected: Chain mismatch error (Ethereum vs Dogechain)
- Wallet connection may fail silently due to chain config mismatch

---

## Production Checklist

### Must Fix Before Deploy

1. **🚨 Chain Config Bug** — Fix `mainnet` → Dogechain chain definition in `src/main.tsx`
2. **🚨 Remove sourcemaps from dist** — Set `sourcemap: false` in production build (or only enable for `mode === 'development'`)
3. **❌ Missing meta tags** — Add description, Open Graph, Twitter Card tags to `index.html`
4. **❌ Missing `theme-color`** — Add `<meta name="theme-color" content="#0f0a1e">`

### Should Fix Before Launch

5. Swap rate is hardcoded (`* 1.5`) — needs real price feed integration
6. Balances are hardcoded ("Balance: 0.0000") — needs actual blockchain queries via wagmi hooks
7. `alert('Swap confirmed!')` is placeholder — no real transaction is sent
8. Treasury address hardcoded — should come from environment variable
9. No error boundary fallback prop exposed — error boundary works but can't be customized via `<ErrorBoundary fallback={...}>`

### Nice to Have

10. Skeleton/shimmer loading states for initial render
11. Transaction history panel
12. Slippage settings UI (currently hardcoded to 0.5%)
13. Wallet connect modal (button is "Connect" but does nothing)
14. Gas estimation display
15. Add `robots.txt` and `sitemap.xml`

---

## Summary

| Category | Score | Verdict |
|----------|-------|---------|
| Build Output | 8/10 | Small, clean, but sourcemaps should not ship |
| SEO/Meta | 2/10 | Missing almost all meta tags |
| Error Handling | 7/10 | Good basics, missing real API error handling |
| TypeScript | 8/10 | Strict mode enabled, clean config |
| Chain Config | 0/10 | **CRITICAL BUG** — wrong chain |
| Overall | **4/10** | **NOT production ready** |

**Bottom line:** The app compiles and renders, but has a critical chain configuration bug that will cause wallet connection failures. The UI is presentable but the backend integration (pricing, swaps, balances) is entirely mocked. Meta tags for SEO/social sharing are almost entirely absent.

**Verdict: NOT ready for production deployment. Fix chain config, add meta tags, implement real swap logic first.**
