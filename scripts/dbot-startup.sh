#!/bin/bash
# DBOT Auto-Start Script
# Run this when starting up

echo "=== DBOT Startup ==="

# 1. Restart gateway to pick up latest config
echo "Restarting gateway..."
docker restart openclaw-openclaw-gateway-1

# 2. Check Chrome is running
echo "Checking Chrome..."
if ! lsof -i :9222 > /dev/null 2>&1; then
    echo "Starting Chrome..."
    /Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome \
        --remote-debugging-port=9222 \
        --user-data-dir=/tmp/chrome-remote \
        --no-first-run \
        --no-default-browser-check &
    sleep 3
fi

# 3. Start socat for Tailscale
TAILSCALE_IP=$(tailscale ip -4 2>/dev/null)
if [ ! -z "$TAILSCALE_IP" ]; then
    echo "Starting socat on $TAILSCALE_IP..."
    socat TCP-LISTEN:9223,bind=$TAILSCALE_IP,fork TCP:127.0.0.1:9222 &
fi

echo "=== DBOT Ready! ==="
echo "Gateway: http://127.0.0.1:18789"
echo "Chrome: http://$TAILSCALE_IP:9223"
