# Mission Control Issue Found & Solution

## Problem Identified

Mission Control is trying to connect to the **wrong gateway address**!

**What's Happening:**
- You added: `ws://192.168.2.49:18799` ✅ Correct
- Environment shows:
  - NEXT_PUBLIC_GATEWAY_URL=ws://192.168.2.49:18799
  - NEXT_PUBLIC_GATEWAY_HOST=192.168.2.49
  - NEXT_PUBLIC_GATEWAY_PORT=18789
- BUT Mission Control tries to connect to: `127.0.0.1:18789` ❌ Wrong!

**Why This Happens:**
Mission Control is hardcoded to use 127.0.0.1:18789 and ignoring the environment variables.

## Solutions

### Option 1: Force Restart Mission Control (QUICK FIX)
Restart Mission Control so it picks up the correct environment variables:
```bash
docker restart mission-control
```

### Option 2: Use Local Mode Then Add Gateway Later
1. Complete setup with Local Mode (to get past the "no gateway detected" screen)
2. Login and add Docker gateway from Settings
3. This works around the connection detection issue

## Why Mission Control Uses Wrong Address

The logs show:
```
connect ECONNREFUSED 127.0.0.1:18789
```

This means Mission Control is trying to connect to **localhost:18789** from within the Docker container. But your Docker gateway is on port 18799 on the **host** (192.168.2.49), not on localhost!

## Recommendation

**Use Option 1** - Restart Mission Control:
```bash
docker restart mission-control
```

This will force Mission Control to reload the environment variables and connect to the correct address: `ws://192.168.2.49:18799`

After restart:
1. Login to Mission Control
2. Add Docker gateway (if not already added)
3. Both gateways should connect!

Let me know which option you want to try, or I can restart Mission Control for you!
