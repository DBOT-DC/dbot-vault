# Backend API Security Audit

**Project:** DBOT Governance Platform  
**Backend Location:** `~/Documents/DBOT-Vault/02-Projects/DBOT-Governance-Platform/backend/`  
**Audit Date:** 2026-03-26  
**Auditor:** Backend API Security Auditor (Subagent)

---

## Summary

**Status:** ❌ **NEEDS_WORK** - Critical security issues found

The backend has **3 CRITICAL**, **2 HIGH**, **3 MEDIUM**, and **4 LOW** severity issues that must be addressed before production deployment. The most severe issue is a complete authentication bypass via the `x-wallet-address` header that allows anyone to impersonate any wallet address without cryptographic verification.

---

## Issues Found

| Severity | Issue | Location | Status |
|----------|-------|----------|--------|
| 🔴 CRITICAL | Authentication bypass via x-wallet-address header | `middleware/auth.ts:25-40` | Open |
| 🔴 CRITICAL | All transactions signed by server wallet, not user wallet | `middleware/auth.ts:validateWallet` | Open |
| 🔴 CRITICAL | No council membership verification on protected routes | `routes/treasury.ts:60-95` | Open |
| 🟠 HIGH | Rate limiting per-IP instead of per-user | `app.ts:26-31` | Open |
| 🟠 HIGH | Stack traces exposed in development mode | `middleware/errorHandler.ts:24` | Open |
| 🟡 MEDIUM | Inconsistent response envelope structures | Multiple routes | Open |
| 🟡 MEDIUM | Incomplete input validation on some endpoints | `routes/council.ts` | Open |
| 🟡 MEDIUM | Council contract misconfigured (uses treasury address) | `contracts/Council.contract.ts:27` | Open |
| 🟢 LOW | Default JWT secret fallback in production | `config/index.ts:30` | Open |
| 🟢 LOW | Database credentials in connection string | `config/index.ts:37` | Open |
| 🟢 LOW | No checksum validation on addresses | Multiple files | Open |
| 🟢 LOW | JSON.parse on user-controlled token data | `middleware/auth.ts:50` | Open |

---

## Security Checklist Results

### Authentication

| Requirement | Status | Notes |
|-------------|--------|-------|
| Wallet signature verification implemented | ❌ FAIL | Bypass exists via `x-wallet-address` header |
| Invalid signatures rejected | ⚠️ PARTIAL | Only when Bearer token used; bypass via header |
| No bypass mechanisms | ❌ FAIL | `x-wallet-address` header allows address spoofing |

### Authorization

| Requirement | Status | Notes |
|-------------|--------|-------|
| Users can only access their own data | ❌ FAIL | No ownership checks; address spoofing possible |
| Admin routes protected | ❌ FAIL | "council only" routes have no actual verification |
| Rate limiting per user | ⚠️ PARTIAL | Per-IP only; can be bypassed via proxies |

### Input Validation

| Requirement | Status | Notes |
|-------------|--------|-------|
| All endpoints validate input | ⚠️ PARTIAL | Some endpoints lack schema validation |
| SQL injection prevention | ✅ PASS | Using parameterized queries (ethers.js) |
| No unsafe eval or exec | ✅ PASS | No dynamic code execution found |

### Error Handling

| Requirement | Status | Notes |
|-------------|--------|-------|
| Stack traces not exposed | ⚠️ PARTIAL | Exposed in development mode |
| Generic error messages for users | ⚠️ PARTIAL | Contract error messages returned directly |
| Logging doesn't contain secrets | ✅ PASS | Logger doesn't log private keys |

### API Design

| Requirement | Status | Notes |
|-------------|--------|-------|
| RESTful conventions followed | ⚠️ PARTIAL | Mostly correct, some inconsistencies |
| Proper HTTP status codes | ✅ PASS | 201, 400, 404 used appropriately |
| Response envelopes consistent | ⚠️ PARTIAL | Some routes return raw data instead of envelope |

---

## Detailed Issue Analysis

### 🔴 CRITICAL #1: Authentication Bypass via x-wallet-address Header

**File:** `src/middleware/auth.ts`  
**Lines:** 25-40

**Issue:**
```typescript
if (req.headers['x-wallet-address']) {
  // Allow wallet address only for read operations
  const address = req.headers['x-wallet-address'] as string;
  try {
    const provider = new ethers.JsonRpcProvider(config.dogechain.rpcUrl);
    req.user = {
      address: ethers.getAddress(address), // Validates address format only
      wallet: new ethers.Wallet('', provider), // Empty wallet for read-only
    };
    next();
    return;
  }
```

The middleware accepts `x-wallet-address` header and trusts it completely without any cryptographic verification. Anyone can set this header to any address and gain access to that user's data.

**Impact:**
- Any user can read any other user's data
- Read operations have no authentication guarantee
- The comment says "for read operations" but there's no enforcement

**Recommendation:**
1. Remove the `x-wallet-address` header bypass entirely
2. Require proper signature verification for all authenticated endpoints
3. If read-only access is needed, implement a separate read-only auth mechanism with API keys

---

### 🔴 CRITICAL #2: Transactions Signed by Server Wallet, Not User

**File:** `src/middleware/auth.ts`  
**Lines:** 65-88 (`validateWallet` function)

**Issue:**
```typescript
export function validateWallet(req: Request, res: Response, next: NextFunction): void {
  const privateKey = process.env.SIGNER_PRIVATE_KEY;
  // ...
  const wallet = new ethers.Wallet(privateKey, provider);
  req.user = {
    address: wallet.address, // Server's address
    wallet, // Server's wallet
  };
```

All transactions are signed using the server's `SIGNER_PRIVATE_KEY` wallet, not the authenticated user's wallet. This fundamentally breaks the trust model - transactions appear to come from users but are actually signed by the server.

**Impact:**
- Server has full control over all user transactions
- Users cannot verify their transactions were executed as intended
- Centralized trust model contradicts blockchain governance principles

**Recommendation:**
1. Implement proper per-user transaction signing flow
2. Use walletconnect/modal-style flow where users sign with their own wallet
3. Backend should only submit pre-signed transactions, not sign them

---

### 🔴 CRITICAL #3: No Council Membership Verification

**File:** `src/routes/treasury.ts`  
**Lines:** 60-95

**Issue:**
Routes for approve/reject/execute budget requests are labeled "council only" but have no actual verification:
```typescript
/**
 * POST /api/treasury/budget/:id/approve
 * Approve a budget request (council only)
 */
router.post(
  '/budget/:id/approve',
  verifySignature,
  validateWallet,
  // No council membership check!
  asyncHandler(async (req: Request, res: Response) => {
```

**Impact:**
- Any authenticated user can approve/reject/execute budget requests
- Treasury funds can be stolen by non-council members

**Recommendation:**
1. Add middleware to verify council membership before allowing these actions
2. Call `councilService.isCouncilMember(req.user.address)` before executing
3. Return 403 Forbidden if not a council member

---

### 🟠 HIGH #4: Rate Limiting Per-IP Instead of Per-User

**File:** `src/app.ts`  
**Lines:** 26-31

**Issue:**
```typescript
const limiter = rateLimit({
  windowMs: config.security.rateLimit.windowMs,
  max: config.security.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);
```

Rate limiting is applied per IP address. Users behind NAT or proxies share the same IP, and attackers can bypass limits using distributed proxies.

**Recommendation:**
1. Implement per-user rate limiting using the authenticated wallet address
2. Use Redis to track requests per wallet address
3. Different limits for different endpoint sensitivity levels

---

### 🟠 HIGH #5: Stack Traces Exposed in Development Mode

**File:** `src/middleware/errorHandler.ts`  
**Line:** 24

**Issue:**
```typescript
res.status(statusCode).json({
  success: false,
  error: message,
  code: err.code,
  ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
});
```

In development mode (`NODE_ENV=development`), full stack traces are returned in API responses. Stack traces can expose:
- Internal file paths
- Library versions
- Business logic details
- Potential exploitation vectors

**Recommendation:**
1. Never expose stack traces in API responses, even in development
2. Log stack traces server-side for debugging
3. Return only a generic error ID that can be correlated with server logs

---

### 🟡 MEDIUM #6: Inconsistent Response Envelope Structures

**Issue:**
Response structures are inconsistent across routes:

```typescript
// staking.ts returns direct data
res.json({
  success: true,
  data: {
    stats: statsResult.data,
    userStake: stakeInfoResult.data,
  },
});

// council.ts wraps council members
res.json({
  success: true,
  data: result.data?.members || [],  // Direct array, no envelope
});
```

**Recommendation:**
1. Define a single response envelope type and enforce it
2. Create a ResponseFactory utility for consistent responses
3. Document the response format for each endpoint

---

### 🟡 MEDIUM #7: Incomplete Input Validation on Council Routes

**File:** `src/routes/council.ts`  
**Lines:** 55-72

**Issue:**
```typescript
router.post(
  '/propose',
  verifySignature,
  validateWallet,
  // No schema validation for candidate!
  asyncHandler(async (req: Request, res: Response) => {
    const { candidate } = req.body;
    if (!candidate) {
      res.status(400).json({ success: false, error: 'Candidate address required' });
      return;
    }
```

Only a presence check is done - no address format validation. An invalid address could be passed to the contract.

**Recommendation:**
1. Add Zod schema validation for `/propose` and other council endpoints
2. Validate address format with `ethers.getAddress()` before processing
3. Return proper 400 errors for invalid input

---

### 🟡 MEDIUM #8: Council Contract Uses Treasury Address

**File:** `src/contracts/Council.contract.ts`  
**Line:** 27

**Issue:**
```typescript
constructor(provider: ethers.JsonRpcProvider) {
  const address = config.contracts.treasury; // Reusing treasury address placeholder
  if (!address) {
    throw new Error('TREASURY_ADDRESS not configured for Council');
  }
```

The Council contract is configured to use the Treasury contract address. This will fail silently and fall back to mock data in production.

**Recommendation:**
1. Add `council` to the `config.contracts` type
2. Require separate `COUNCIL_ADDRESS` environment variable
3. Add validation that addresses are different for each contract

---

### 🟢 LOW #9: Default JWT Secret Fallback

**File:** `src/config/index.ts`  
**Line:** 30

**Issue:**
```typescript
jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-in-production',
```

If `JWT_SECRET` is not set, a predictable default is used.

**Recommendation:**
1. Fail startup if `JWT_SECRET` is not set in production
2. Require a minimum secret length (32+ characters)
3. Generate a random secret on first startup if none exists

---

### 🟢 LOW #10: Database Credentials in Connection String

**File:** `src/config/index.ts`  
**Line:** 37

**Issue:**
```typescript
database: {
  url: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/dbot_governance',
},
```

Default credentials are visible in the codebase.

**Recommendation:**
1. Fail startup if `DATABASE_URL` is not set
2. Use a secrets manager instead of environment variables for production
3. Rotate credentials regularly

---

### 🟢 LOW #11: No Checksum Validation on Addresses

**Issue:**
While `ethers.getAddress()` validates address format, it doesn't enforce EIP-55 checksum. Mixed-case addresses (valid but not checksummed) are accepted.

**Recommendation:**
1. Add explicit checksum validation using `ethers.getAddress()` return value comparison
2. Reject non-checksummed addresses with a clear error message

---

### 🟢 LOW #12: JSON.parse on User-Controlled Token Data

**File:** `src/middleware/auth.ts`  
**Line:** 50

**Issue:**
```typescript
const { address, signature, message } = JSON.parse(token);
```

If `token` is malformed JSON, this throws an exception that is caught and returns 401. While handled, it's better to validate upfront.

**Recommendation:**
1. Wrap in try-catch with specific error message
2. Validate the structure after parsing before using values
3. Consider using a schema validator (like Zod) for the auth token

---

## API Quality Assessment

### REST Compliance: ⚠️ GOOD (with issues)

| Endpoint Pattern | Status | Notes |
|------------------|--------|-------|
| `GET /resource` | ✅ | List resources |
| `GET /resource/:id` | ✅ | Get single resource |
| `POST /resource` | ✅ | Create resource |
| `POST /resource/:id/action` | ⚠️ | Action endpoints work but REST purists prefer `POST /resource/:id/execute` |
| `POST /resource/:id/vote` | ⚠️ | Vote is a verb - could be `POST /resource/:id/votes` |

### HTTP Status Codes: ✅ GOOD

| Status Code | Usage | Status |
|-------------|-------|--------|
| 200 OK | Successful read operations | ✅ |
| 201 Created | Successful resource creation | ✅ |
| 400 Bad Request | Validation errors, failed operations | ✅ |
| 401 Unauthorized | Authentication required | ✅ |
| 404 Not Found | Resource not found | ✅ |
| 500 Internal Server Error | Server errors | ✅ |

### Response Envelope: ⚠️ INCONSISTENT

Most endpoints return:
```typescript
{ success: true, data: {...} }
{ success: false, error: "message" }
```

But some return raw data without the envelope:
```typescript
res.json(result.data?.members || [])  // Missing success envelope
```

---

## Recommendations (Priority Order)

### Immediate (Must Fix Before Production)

1. **[CRITICAL]** Remove `x-wallet-address` header bypass - requires cryptographic verification
2. **[CRITICAL]** Implement per-user transaction signing instead of server wallet signing
3. **[CRITICAL]** Add council membership verification middleware to protected routes
4. **[HIGH]** Remove stack trace exposure from error handler responses

### High Priority (Fix Before Public Launch)

5. **[HIGH]** Implement per-user rate limiting with Redis
6. **[MEDIUM]** Standardize response envelope across all endpoints
7. **[MEDIUM]** Add Zod schema validation to council routes
8. **[MEDIUM]** Fix Council contract address configuration

### Medium Priority (Technical Debt)

9. **[LOW]** Remove default JWT secret fallback
10. **[LOW]** Require database URL instead of using default
11. **[LOW]** Add EIP-55 checksum validation for addresses
12. **[LOW]** Improve JSON.parse error handling in auth

---

## Sign-off

**Status:** ❌ **NEEDS_WORK**

**Blocking Issues:**
- Authentication bypass allows address spoofing
- Server wallet signing breaks blockchain trust model
- Council-only endpoints have no membership verification

**Recommended Next Steps:**
1. Fix the 3 CRITICAL issues immediately
2. Re-run this audit after fixes are applied
3. Conduct a separate smart contract audit (out of scope for this backend audit)
4. Perform penetration testing before mainnet deployment

---

*Audit completed by Backend API Security Auditor*  
*Generated: 2026-03-26*
