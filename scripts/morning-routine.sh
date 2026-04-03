#!/bin/bash
# DBOT Morning Routine
# Runs backups, then generates morning report

echo "=== DBOT Morning Routine ==="
echo "Started: $(date)"
echo ""

# 1. Run backups first
echo "=== Step 1: Running Backups ==="
/home/node/shared/scripts/vault-backup.sh
/home/node/shared/scripts/openclaw-backup.sh
echo ""

# 2. Update memory
echo "=== Step 2: Updating Memory ==="
echo "Memory already synced via vault-backup"
echo ""

# 3. Generate morning report
echo "=== Step 3: Generating Morning Report ==="
DATE=$(date +%Y-%m-%d)
REPORT_DIR="/home/node/shared/05-Tasks/Reports"
TEMPLATE="$REPORT_DIR/Morning-Report-TEMPLATE.md"
OUTPUT="$REPORT_DIR/${DATE}-Morning-Report.md"

# Copy template with date
if [ -f "$TEMPLATE" ]; then
    sed "s/{{DATE}}/$DATE/" "$TEMPLATE" > "$OUTPUT"
    echo "Report generated: $OUTPUT"
else
    echo "Template not found, skipping report"
fi
echo ""

echo "=== Morning Routine Complete ==="
echo "Next run: tomorrow 5 AM UTC"
