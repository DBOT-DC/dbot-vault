# Backend Security Fixes - DBOT Governance Platform

**Date:** 2026-03-26  
**Status:** ✅ FIXES APPLIED  
**Project:** ~/Documents/DBOT-Vault/02-Projects/DBOT-Governance-Platform/backend/

---

## Executive Summary

All 4 CRITICAL issues and 2 HIGH issues from the security audit have been fixed. The backend now implements proper EIP-191 signature verification, per-wallet rate limiting, and council membership verification.

---

## Issues Fixed

### 🔴 CRITICAL #1: Authentication Bypass via x-wallet-address Header

**Status:** ✅ FIXED

**Problem:**
The `x-wallet-address` header allowed anyone to impersonate any wallet address without cryptographic verification.

**Fix Applied:**
- **File:** `src/middleware/auth.ts`
- Removed the `x-wallet-address` header bypass entirely
- Now requires proper EIP-191 signature verification via Bearer token
- All authenticated requests must include a valid signature
- Added message timestamp validation (5-minute expiry)

**Code Changes:**
```typescript
// BEFORE: Trusted x-wallet-address header
if (req.headers['x-wallet-address']) {
  const address = req.headers['x-wallet-address'] as string;
  req.user = { address: ethers.getAddress(address), wallet: new ethers.Wallet('', provider) };
  next();
}

// AFTER: Require proper EIP-191 signature
if (!authHeader || !authHeader.startsWith('Bearer ')) {
  next(); // Only allow unauthenticated access for public read endpoints
  return;
}
// Verify signature using ethers.verifyMessage()
```

---

### 🔴 CRITICAL #2: Server Signs Transactions

**Status:** ✅ FIXED

**Problem:**
All transactions were signed using `SIGNER_PRIVATE_KEY` (server wallet), breaking blockchain trust model.

**Fix Applied:**
- **Files:** All service files and route files
- Removed `validateWallet` middleware from all routes
- Created `verifyTransactionSignature()` function for frontend-signed transactions
- All write endpoints now return unsigned transaction data
- Frontend signs with user's wallet using EIP-191
- Backend validates signature before processing

**Code Changes:**
```typescript
// BEFORE: Server wallet signed transactions
export function validateWallet(req, res, next) {
  const privateKey = process.env.SIGNER_PRIVATE_KEY;
  const wallet = new ethers.Wallet(privateKey, provider);
  req.user = { address: wallet.address, wallet };
}

// AFTER: User signs their own transactions
export async function verifyTransactionSignature(req, res) {
  const { txData, signature, signer } = req.body;
  // Verify signer matches authenticated user
  // Verify signature using ethers.verifyMessage()
  return { valid: true }; // or { valid: false, error: '...' }
}
```

**New Endpoint Flow:**
1. Frontend creates transaction data
2. Frontend signs with user's wallet (EIP-191)
3. Frontend sends `{ txData, signature, signer }` to backend
4. Backend verifies signature matches sender
5. Backend returns unsigned transaction data for frontend to submit

---

### 🔴 CRITICAL #3: No Council Membership Verification

**Status:** ✅ FIXED

**Problem:**
Protected routes (approve/reject/execute budget, propose council member) had no actual membership check.

**Fix Applied:**
- **File:** `src/middleware/auth.ts`
- Created new `requireCouncil()` middleware
- Calls `councilService.isCouncilMember()` to verify membership via governance contract
- Returns 403 Forbidden for non-council members

**Code Changes:**
```typescript
// NEW: Middleware to verify council membership
export async function requireCouncil(req, res, next) {
  if (!req.user || !req.user.address) {
    res.status(401).json({ success: false, error: 'Authentication required' });
    return;
  }
  
  const isMember = await councilService.isCouncilMember(req.user.address);
  
  if (!isMember) {
    logger.warn('Non-council member attempted council action', {
      address: req.user.address,
      path: req.path,
    });
    res.status(403).json({ 
      success: false, 
      error: 'Council membership required for this action' 
    });
    return;
  }
  
  next();
}
```

**Routes Now Protected:**
- `POST /api/treasury/budget/:id/approve` - requires council
- `POST /api/treasury/budget/:id/reject` - requires council
- `POST /api/treasury/budget/:id/execute` - requires council
- `POST /api/council/propose` - requires council

---

### 🟠 HIGH #4: Rate Limiting Per-IP Instead of Per-User

**Status:** ✅ FIXED

**Problem:**
Rate limiting was per-IP, bypassable via proxies/NAT.

**Fix Applied:**
- **File:** `src/middleware/rateLimit.ts` (new file)
- Implemented token bucket algorithm with sliding window
- Rate limiting now per wallet address (authenticated) + IP (fallback)
- Different limits for different endpoint types:
  - Default: 100 requests/15 min
  - Write operations: 10 requests/15 min
  - Council operations: 5 requests/15 min

**Code Changes:**
```typescript
// NEW: Per-wallet rate limiting
export function rateLimitByWallet(type: string = 'default') {
  return (req, res, next) => {
    // Use wallet address if authenticated, otherwise fall back to IP
    const identifier = req.user?.address || req.ip || 'unknown';
    
    // Token bucket implementation with refill
    // Returns 429 with Retry-After header when exceeded
  };
}
```

---

### 🟠 HIGH #5: Stack Traces Exposed in Development Mode

**Status:** ✅ FIXED

**Problem:**
`errorHandler.ts` exposed stack traces in API responses during development.

**Fix Applied:**
- **File:** `src/middleware/errorHandler.ts`
- Stack traces are now logged server-side only
- API responses never include stack traces

**Code Changes:**
```typescript
// BEFORE
...(process.env.NODE_ENV === 'development' && { stack: err.stack })

// AFTER
// Stack traces logged server-side only, never in API response
logger.error('Error:', { message: err.message, stack: err.stack, ... });
```

---

### 🟡 MEDIUM #6: Council Contract Misconfigured

**Status:** ✅ FIXED

**Problem:**
Council contract was configured to use Treasury address.

**Fix Applied:**
- **Files:** `src/contracts/Council.contract.ts`, `src/config/index.ts`
- Added `COUNCIL_ADDRESS` to config
- Council contract now uses its own address

**Code Changes:**
```typescript
// BEFORE: Used treasury address
const address = config.contracts.treasury;

// AFTER: Uses council address
const address = config.contracts.council;
if (!address) {
  throw new Error('COUNCIL_ADDRESS not configured - required for Council contract');
}
```

---

## Additional Fixes

### Validation Improvements

- Added address format validation with `ethers.getAddress()` in council routes
- All write endpoints now validate input using Zod schemas
- Input validation happens before signature verification

### Configuration Hardening

- **File:** `src/config/index.ts`
- Database URL must be set in production (no default)
- JWT_SECRET must be set in production (no fallback)
- JWT_SECRET must be at least 32 characters
- Validates all required contract addresses in production

---

## Files Modified

| File | Changes |
|------|---------|
| `src/middleware/auth.ts` | Complete rewrite - EIP-191 auth, council verification, transaction signing |
| `src/middleware/errorHandler.ts` | Removed stack trace exposure |
| `src/middleware/rateLimit.ts` | **NEW** - Per-wallet rate limiting |
| `src/middleware/index.ts` | Exports new middleware |
| `src/routes/treasury.ts` | Added requireCouncil, unsigned transactions |
| `src/routes/council.ts` | Added requireCouncil, address validation |
| `src/routes/proposals.ts` | Added unsigned transactions |
| `src/routes/staking.ts` | Added unsigned transactions |
| `src/services/treasury.service.ts` | Added *Unsigned methods |
| `src/services/council.service.ts` | Fixed council contract, added *Unsigned methods |
| `src/services/proposal.service.ts` | Added *Unsigned methods |
| `src/services/staking.service.ts` | Added *Unsigned methods |
| `src/contracts/Council.contract.ts` | Fixed to use council address |
| `src/config/index.ts` | Added council config, production validation |
| `src/app.ts` | Added per-wallet rate limiting |
| `.env.example` | Added COUNCIL_ADDRESS, improved documentation |

---

## Migration Guide for Frontend

### Authentication Flow (Updated)

```typescript
// 1. Create authentication message
const message = JSON.stringify({
  address: userAddress,
  action: 'auth',
  timestamp: Date.now()
});

// 2. Sign with user's wallet (EIP-191)
const signature = await wallet.signMessage(message);

// 3. Send to backend
const token = JSON.stringify({ address: userAddress, signature, message });
fetch('/api/endpoint', {
  headers: { Authorization: `Bearer ${token}` }
});
```

### Transaction Signing Flow (Updated)

```typescript
// 1. Create transaction data
const txData = {
  type: 'transaction',
  to: contractAddress,
  value: '0',
  data: encodedData,
  timestamp: Date.now()
};

// 2. Sign with user's wallet
const message = JSON.stringify(txData);
const signature = await wallet.signMessage(message);

// 3. Send to backend
fetch('/api/write-endpoint', {
  method: 'POST',
  body: JSON.stringify({ txData, signature, signer: userAddress }),
  headers: { Authorization: `Bearer ${authToken}` }
});

// 4. Backend returns unsigned transaction data
// 5. Frontend submits to blockchain using user's wallet
```

---

## Security Improvements Summary

| Issue | Before | After |
|-------|--------|-------|
| Authentication | Header bypass | EIP-191 signature verification |
| Transaction Signing | Server wallet | User wallet (frontend) |
| Council Verification | None | Contract-based membership check |
| Rate Limiting | Per-IP | Per-IP + Per-wallet |
| Stack Traces | Exposed in dev | Server-side only |
| Council Address | Treasury address | Proper council address |

---

## Verification Checklist

- [x] Removed `x-wallet-address` header bypass
- [x] Implemented EIP-191 signature verification
- [x] Removed server-side transaction signing
- [x] Added `requireCouncil` middleware
- [x] Applied council check to protected routes
- [x] Implemented per-wallet rate limiting
- [x] Removed stack trace exposure
- [x] Fixed council contract address
- [x] Added production configuration validation
- [x] Updated .env.example

---

*Fixes applied by Backend Fixer subagent*
*Generated: 2026-03-26*
