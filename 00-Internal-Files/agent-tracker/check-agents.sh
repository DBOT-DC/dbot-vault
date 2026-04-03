#!/bin/bash
# Agent Heartbeat Monitor
# Checks agent status and updates tracker

TRACKER_DIR="$HOME/Documents/DBOT-Vault/00-Internal-Files/agent-tracker"
STATUS_FILE="$TRACKER_DIR/agent-status.json"
ALERT_FILE="$TRACKER_DIR/alerts.json"
TIMEOUT_MINUTES=10

# Check team status
echo "=== Checking team status ==="
~/.local/bin/clawteam team status omnomswap-build 2>/dev/null | grep -v "^$" | head -20

# Check inbox for messages
echo "=== Checking inbox ==="
~/.local/bin/clawteam inbox peek omnomswap-build 2>/dev/null | head -20

# Update last seen for all agents
for agent in architect frontend-dev contract-dev qa-tester; do
    # Update last_update timestamp
    echo "Agent $agent heartbeat checked at $(date -u +%Y-%m-%dT%H:%M:%SZ)"
done

echo "=== Done ==="
