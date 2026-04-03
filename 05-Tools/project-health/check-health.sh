#!/bin/bash
# Project Health Check Script
# Checks running services and ports

set -e

echo "🏥 Project Health Check"
echo "======================"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Configuration - Edit these for your projects
PORTS=(3000 8080 5432 27017 6379)
SERVICES=("node" "postgres" "redis" "mongod")
PROJECT_DIR="${HOME}/Documents/DBOT-Vault/02-Projects"

echo "📊 System Resources"
echo "------------------"
echo "CPU: $(top -l 1 | grep "CPU usage" | awk '{print $3}')"
echo "Memory: $(memory_pressure | head -1)"
echo ""

echo "🔌 Port Status"
echo "--------------"
for PORT in "${PORTS[@]}"; do
    if lsof -i :$PORT > /dev/null 2>&1; then
        PROCESS=$(lsof -i :$PORT | grep LISTEN | awk '{print $1}' | head -1)
        echo -e "Port $PORT: ${GREEN}✓${NC} $PROCESS"
    else
        echo -e "Port $PORT: ${RED}✗${NC} Not listening"
    fi
done
echo ""

echo "⚙️ Service Status"
echo "-----------------"
for SERVICE in "${SERVICES[@]}"; do
    if pgrep -x "$SERVICE" > /dev/null; then
        PID=$(pgrep -x "$SERVICE")
        UPTIME=$(ps -o etime= -p "$PID" 2>/dev/null || echo "unknown")
        echo -e "$SERVICE: ${GREEN}✓${NC} PID $PID (up $UPTIME)"
    else
        echo -e "$SERVICE: ${RED}✗${NC} Not running"
    fi
done
echo ""

echo "📁 Project Directories"
echo "---------------------"
if [ -d "$PROJECT_DIR" ]; then
    for dir in "$PROJECT_DIR"/*/; do
        if [ -d "$dir" ]; then
            PROJECT=$(basename "$dir")
            if [ -f "$dir/package.json" ]; then
                echo -e "$PROJECT: ${GREEN}✓${NC} Node project"
            elif [ -f "$dir/requirements.txt" ] || [ -f "$dir/pyproject.toml" ]; then
                echo -e "$PROJECT: ${GREEN}✓${NC} Python project"
            else
                echo -e "$PROJECT: ${YELLOW}?${NC} Unknown type"
            fi
        fi
    done
else
    echo -e "${YELLOW}⚠${NC} Project directory not found"
fi
echo ""

echo "======================"
echo "Health check complete"
