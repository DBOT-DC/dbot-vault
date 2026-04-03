#!/bin/bash
# This script is called when morning routine cron fires
# It runs backups then sends the report

SCRIPT_DIR="/home/node/shared/scripts"

# Run backups
echo "Running backups..."
bash "$SCRIPT_DIR/vault-backup.sh"
bash "$SCRIPT_DIR/openclaw-backup.sh"

# Generate report
echo "Generating report..."
bash "$SCRIPT_DIR/morning-routine.sh"

echo "Morning routine complete!"
