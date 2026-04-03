#!/bin/bash
# Automated Agent Monitor
# Runs every 5 minutes, sends alerts if agents stuck

TEAM="omnomswap-build"
STATUS_FILE="$HOME/Documents/DBOT-Vault/00-Internal-Files/agent-tracker/agent-status.json"
ALERT_FILE="$HOME/Documents/DBOT-Vault/00-Internal-Files/agent-tracker/alerts.json"
LOG_FILE="$HOME/Documents/DBOT-Vault/00-Internal-Files/agent-tracker/monitor.log"
TIMEOUT_SECONDS=600  # 10 minutes

log() {
    echo "[$(date -u +%Y-%m-%dT%H:%M:%SZ)] $1" >> "$LOG_FILE"
}

# Check team status
log "Checking team status..."
TEAM_STATUS=$(~/.local/bin/clawteam team status $TEAM 2>/dev/null)

# Count agents
AGENT_COUNT=$(echo "$TEAM_STATUS" | grep -c "general-purpose" || echo "0")
log "Found $AGENT_COUNT agents working"

# Check for completed agents (no longer in team)
while read -r agent; do
    if ! echo "$TEAM_STATUS" | grep -q "$agent"; then
        log "Agent '$agent' completed!"
        # Update status file
        python3 -c "
import json
with open('$STATUS_FILE') as f:
    data = json.load(f)
if '$agent' in data['agents']:
    data['agents']['$agent']['status'] = 'completed'
    data['agents']['$agent']['completed'] = $(date -u +%s)
    data['completed'].append('$agent')
    with open('$STATUS_FILE', 'w') as f:
        json.dump(data, f, indent=2)
"
    fi
done < <(python3 -c "import json; data=json.load(open('$STATUS_FILE')); [print(a) for a in data['agents'] if data['agents'][a]['status']=='working']")

# Check inbox for messages
INBOX=$(~/.local/bin/clawteam inbox peek $TEAM 2>/dev/null)
MSG_COUNT=$(echo "$INBOX" | grep -c "Pending" || echo "0")
log "Inbox messages: $MSG_COUNT"

# If completed agents, queue notification
COMPLETED=$(python3 -c "import json; data=json.load(open('$STATUS_FILE')); print(len(data['completed']))")
log "Total completed: $COMPLETED"

echo "Monitor check complete at $(date)"
