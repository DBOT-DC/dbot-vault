#!/bin/bash
# Performance Metrics Tracker
# Usage: ./track-metrics.sh

TIMESTAMP=$(date +%Y-%m-%dT%H:%M:%S)
METRICS_FILE="metrics.json"

echo "📊 Capturing performance metrics..."

# Page load time (if curl available)
PAGE_LOAD=$(curl -o /dev/null -s -w '%{time_total}' http://localhost:3000 2>/dev/null || echo "N/A")

# Build time (if package.json exists)
if [ -f "package.json" ]; then
    BUILD_START=$(date +%s%3N)
    npm run build --silent 2>/dev/null
    BUILD_END=$(date +%s%3N)
    BUILD_TIME=$((BUILD_END - BUILD_START))
else
    BUILD_TIME="N/A"
fi

# Bundle size (if .next exists)
if [ -d ".next" ]; then
    BUNDLE_SIZE=$(du -sh .next 2>/dev/null | cut -f1)
else
    BUNDLE_SIZE="N/A"
fi

# Create metrics entry
ENTRY=$(cat <<ENTRYEOF
{
    "timestamp": "$TIMESTAMP",
    "page_load_ms": $PAGE_LOAD,
    "build_time_ms": $BUILD_TIME,
    "bundle_size": "$BUNDLE_SIZE"
}
ENTRYEOF
)

echo "$ENTRY" | jq '.' 2>/dev/null || echo "$ENTRY"
echo "✅ Metrics captured"
