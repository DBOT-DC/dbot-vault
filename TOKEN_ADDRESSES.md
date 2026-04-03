# Dogechain Token Addresses (Chain ID: 2000)

## Network Information
- **Chain ID**: 2000 (0x7D0)
- **RPC Endpoint**: https://rpc.dogechain.dog
- **Explorer**: https://explorer.dogechain.dog

---

## ✅ CONFIRMED TOKEN ADDRESSES

### OmniNomSwap V2 Tokens

| Token | Symbol | Contract Address | Verified |
|-------|--------|------------------|----------|
| Doge Eat Doge (OMNOM) | OMNOM | `0xe3fca919883950c5cd468156392a6477ff5d18de` | ✅ RPC (name: "Doge Eat Doge", symbol: "OMNOM") |
| Wrapped WDOGE | WWDOGE | `0xb7ddc6414bf4f5515b52d8bdd69973ae205ff101` | ✅ RPC (name: "Wrapped WDOGE", symbol: "WWDOGE") |
| USD Coin (Multichain) | USDC | `0x765277eebeca2e31912c9946eae1021199b39c61` | ✅ CoinGecko confirmed |

### Native/Governance Tokens

| Token | Symbol | Contract Address | Verified |
|-------|--------|------------------|----------|
| Dogechain Token | DC | `0x7b4328c127b85369d9f82ca0503b000d09cf9180` | ✅ RPC + Explorer |
| Vote-Escrowed DC | VEDC | `0x70af23749e2ad56903a498495832df3a4fd7b59b` | ✅ Explorer |

### Wrapped Assets

| Token | Symbol | Contract Address | Verified |
|-------|--------|------------------|----------|
| Wrapped WDOGE | WWDOGE | `0xb7ddc6414bf4f5515b52d8bdd69973ae205ff101` | ✅ RPC (name: "Wrapped WDOGE", symbol: "WWDOGE") |

### Stablecoins

| Token | Symbol | Contract Address | Source |
|-------|--------|------------------|--------|
| USD Coin (Multichain) | USDC | `0x765277eebeca2e31912c9946eae1021199b39c61` | ✅ CoinGecko confirmed |

### Other Notable Tokens

| Token | Symbol | Contract Address | Verified |
|-------|--------|------------------|----------|
| XEN Crypto (dcXEN) | dcXEN | `0x948eed4490833d526688fd1e5ba0b9b35cd2c32e` | ✅ Explorer |
| X | X | `0x3abde71c12b7f34bc33d7d2c5f3236393eac7880` | ✅ Explorer |
| Rugchain | RC | `0x55cafd76016abe2e66085b8c5c15c94612a0c7d9` | ✅ Explorer |

---

## ❓ UNVERIFIED / NEEDS RESEARCH

### Tokens Requiring Confirmation

| Token | Expected Symbol | Suspected Address | Notes |
|-------|----------------|-------------------|-------|
| OMNOM | OMNOM | Unknown | OmniNomSwap V2 token - needs verification |
| Tether USD | USDT | Unknown | Common bridging may differ from mainnet |
| Wrapped ETH | WETH | Unknown | Check via Wormhole/Multichain |
| Wrapped BTC | WBTC | Unknown | Check via Wormhole/Multichain |

---

## DEX / Liquidity Pools

### DogeSwap (Heco - NOT Dogechain)
⚠️ **Note**: The DogeSwap contracts found are on Heco Network, NOT Dogechain mainnet.

**Heco Testnet Router**: `0x539A9Fbb81D1D2DC805c698B55C8DF81cbA6b350`
**Heco Mainnet Router**: `0x539A9Fbb81D1D2DC805c698B55C8DF81cbA6b350`
**Factory**: `0x0419082bb45f47Fe5c530Ea489e16478819910F3`

### Dogechain DEX Router
🔍 **NOT YET FOUND** - Needs research

---

## OmniNomSwap V2 Specific

### ✅ CONFIRMED OmniNomSwap V2 Token Addresses

| Token | Symbol | Contract Address | Status |
|-------|--------|------------------|--------|
| Doge Eat Doge | OMNOM | `0xe3fca919883950c5cd468156392a6477ff5d18de` | ✅ VERIFIED |
| Wrapped WDOGE | WWDOGE | `0xb7ddc6414bf4f5515b52d8bdd69973ae205ff101` | ✅ VERIFIED |
| USD Coin | USDC | `0x765277eebeca2e31912c9946eae1021199b39c61` | ✅ VERIFIED |

### ❓ STILL NEEDED

| Token | Status | Notes |
|-------|--------|-------|
| USDT | Not found | Need verification |
| WETH | Not found | Need verification |
| WBTC | Not found | Need verification |

---

## Verification Commands

```bash
# Verify RPC connection
curl -s -X POST https://rpc.dogechain.dog \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"eth_chainId","params":[],"id":1}'

# Expected response: {"jsonrpc":"2.0","id":1,"result":"0x7d0"}

# Check token contract code
curl -s -X POST https://rpc.dogechain.dog \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"eth_getCode","params":["<address>","latest"],"id":1}'

# Get token name (ERC-20 name())
curl -s -X POST https://rpc.dogechain.dog \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"eth_call","params":[{"to":"<address>","data":"0x06fdde03"},"latest"],"id":1}'

# Get token symbol (ERC-20 symbol())
curl -s -X POST https://rpc.dogechain.dog \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"eth_call","params":[{"to":"<address>","data":"0x95d89b41"},"latest"],"id":1}'
```

---

## Explorer Verification Links

- OMNOM (Doge Eat Doge): https://explorer.dogechain.dog/token/0xe3fca919883950c5cd468156392a6477ff5d18de
- DC Token: https://explorer.dogechain.dog/token/0x7b4328c127b85369d9f82ca0503b000d09cf9180
- WWDOGE: https://explorer.dogechain.dog/token/0xb7ddc6414bf4f5515b52d8bdd69973ae205ff101
- USDC: https://explorer.dogechain.dog/token/0x765277eebeca2e31912c9946eae1021199b39c61

---

## Last Updated
2026-03-23

## Notes
- OMNOM token (Doge Eat Doge) has been verified ✅
- USDT does not appear to be widely bridged to Dogechain (not found via CoinGecko or common addresses)
- WETH and WBTC not found via standard searches - may need specific bridge verification
- DogeSwap found is on Heco network, NOT Dogechain - need to find correct Dogechain DEX router
- WDOGE exists as "WWDOGE" (Wrapped WDOGE) at 0xb7ddc6414bf4f5515b52d8bdd69973ae205ff101
