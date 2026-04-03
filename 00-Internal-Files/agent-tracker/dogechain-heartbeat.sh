#!/bin/bash
# Dogechain Team Heartbeat Monitor - Fixed
# Checks ALL teams and ensures tasks complete

set -o pipefail

log() {
    echo "[$(date -u +%Y-%m-%dT%H:%M:%SZ)] $1"
}

# Validate clawteam binary exists
if ! command -v clawteam &>/dev/null && [ ! -x ~/.local/bin/clawteam ]; then
    log "ERROR: 'clawteam' binary not found" >&2
    exit 1
fi

# Discover with full error capture
TEAM_LINES_OUTPUT=$(clawteam team discover 2>&1)
discover_rc=$?

if [ $discover_rc -ne 0 ]; then
    log "ERROR: clawteam team discover failed with exit code $discover_rc" >&2
    log "Output: ${TEAM_LINES_OUTPUT:0:500}" >&2
    exit 1
fi

if [ -z "$TEAM_LINES_OUTPUT" ]; then
    log "ERROR: clawteam team discover returned empty output (auth failure? API down?)" >&2
    exit 1
fi

# Parse teams with validation
TEAMS=""
while IFS= read -r line; do
    if [[ "$line" =~ ^│\  ]]; then
        team_name=$(echo "$line" | awk '{print $2}' | tr -d '│')
        # Validate: non-empty, no special chars
        if [[ -n "$team_name" && "$team_name" =~ ^[a-zA-Z0-9_-]+$ ]]; then
            TEAMS="$TEAMS $team_name"
        fi
    fi
done <<< "$TEAM_LINES_OUTPUT"
TEAMS=${TEAMS# }

if [ -z "$TEAMS" ]; then
    log "WARN: No teams parsed from clawteam output — verify clawteam version and team list" >&2
    exit 0
fi

log "Monitoring teams:$TEAMS"

TOTAL_PENDING=0
TOTAL_AGENTS=0

for TEAM in $TEAMS; do
    # Capture both stdout and stderr; check real exit code via PIPESTATUS
    BOARD=$(clawteam board show "$TEAM" 2>&1)
    board_rc=${PIPESTATUS[0]}

    if [ $board_rc -ne 0 ] || [ -z "$BOARD" ]; then
        log "ERROR: clawteam board show $TEAM failed (exit $board_rc)"
        continue
    fi

    PENDING=$(echo "$BOARD" | grep -E "^│ #" | grep -v -E "COMPLETED|BLOCKED" | wc -l | tr -d ' ')
    COMPLETED=$(echo "$BOARD" | grep -c "COMPLETED" || echo "0")
    MEMBERS=$(echo "$BOARD" | grep "general-purpose" | wc -l | tr -d ' ')

    # Default unset vars to 0 before arithmetic
    PENDING=${PENDING:-0}
    COMPLETED=${COMPLETED:-0}
    MEMBERS=${MEMBERS:-0}

    TOTAL_PENDING=$((TOTAL_PENDING + PENDING))
    TOTAL_AGENTS=$((TOTAL_AGENTS + MEMBERS))

    log "Team $TEAM: $MEMBERS agents | $PENDING pending | $COMPLETED completed"

    if [ "$PENDING" -eq 0 ]; then
        log "Team $TEAM - all tasks complete!"
    fi
done

log "Heartbeat complete: $TOTAL_AGENTS agents | $TOTAL_PENDING pending"
