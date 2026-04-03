# Chrome + Tailscale Setup Guide

**Date:** 2026-03-15
**Purpose:** Documentation for setting up Chrome for DBOT browser automation

## Overview

DBOT runs in a Docker container and needs to control a Chrome browser on Penny's Mac. This is achieved through:
1. **Tailscale** - VPN to connect Docker to Mac
2. **Chrome with remote debugging** - Exposes DevTools protocol
3. **socat** - Forwards traffic from Docker-accessible IP to Chrome

## Setup Steps

### Step 1: Ensure Tailscale is Running

On Mac, check if Tailscale is connected:
```bash
tailscale status
```

If not connected:
```bash
tailscale up
```

Note your Tailscale IP (e.g., `100.119.35.78`):
```bash
tailscale ip -4
```

### Step 2: Start Chrome with Remote Debugging

Kill existing Chrome instances:
```bash
pkill -9 -f "Google Chrome" || true
sleep 2
```

Start Chrome with debugging enabled:
```bash
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome \
  --remote-debugging-port=9222 \
  --user-data-dir=/tmp/chrome-remote \
  --no-first-run \
  --no-default-browser-check &
```

### Step 3: Start socat for Network Forwarding

socat forwards traffic from Tailscale IP to localhost:
```bash
socat TCP-LISTEN:9223,bind=100.119.35.78,fork TCP:127.0.0.1:9222 &
```

Replace `100.119.35.78` with your actual Tailscale IP.

### Step 4: Verify Connection

Check if Chrome is accessible:
```bash
curl http://100.119.35.78:9223/json/version
```

Should return JSON with Chrome info.

## Quick Start Script

Create a file `~/start-dbot-chrome.sh`:
```bash
#!/bin/bash

# Get Tailscale IP
TAILSCALE_IP=$(tailscale ip -4)

echo "Using Tailscale IP: $TAILSCALE_IP"

# Kill existing
pkill -9 -f "chrome-remote" 2>/dev/null || true
pkill -9 socat 2>/dev/null || true
sleep 1

# Start Chrome
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome \
  --remote-debugging-port=9222 \
  --user-data-dir=/tmp/chrome-remote \
  --no-first-run \
  --no-default-browser-check &

sleep 3

# Start socat
socat TCP-LISTEN:9223,bind=$TAILSCALE_IP,fork TCP:127.0.0.1:9222 &

echo "Chrome ready at: $TAILSCALE_IP:9223"
```

Make executable:
```bash
chmod +x ~/start-dbot-chrome.sh
```

Run with:
```bash
~/start-dbot-chrome.sh
```

## Troubleshooting

### Chrome not listening on port 9222
- Make sure to use `--user-data-dir` flag
- Check with: `lsof -i :9222`

### Connection refused from Docker
- Ensure Tailscale is connected
- Check firewall: `sudo /usr/libexec/ApplicationFirewall/socketfilterfw --setglobalstate off`
- Verify socat is running: `lsof -i :9223`

### Docker can't reach Mac
- Check Tailscale status
- Verify IP is correct
- Try restarting Tailscale: `tailscale down && tailscale up`

## Connection Details

- **Tailscale IP:** 100.119.35.78
- **Chrome Debug Port:** 9222
- **socat Port:** 9223
- **CDP URL:** http://100.119.35.78:9223

## Usage in DBOT

DBOT uses agent-browser or chrome-devtools-mcp to control Chrome:
```bash
# Direct agent-browser usage
npx agent-browser --cdp "ws://100.119.35.78:9223/devtools/browser/xxx" open https://example.com
```

## Notes

- Chrome profile in `/tmp/chrome-remote` is separate from main Chrome
- Need to sign in again for each session
- socat must stay running for DBOT to access Chrome
- Tailscale must be connected for Docker to reach Mac
