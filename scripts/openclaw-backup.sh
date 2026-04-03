#!/bin/bash
# Full OpenClaw Backup - Complete system recovery

VAULT_DIR="/home/node/shared"
OC_DIR="$VAULT_DIR/00-Internal-Files/OpenClaw-Full-Backup"
OCW_DIR="/home/node/.openclaw"

echo "=== Full OpenClaw Backup: $(date) ==="
mkdir -p "$OC_DIR"

# Backup everything
cp -r "$OCW_DIR/openclaw.json" "$OC_DIR/" 2>/dev/null
cp -r "$OCW_DIR/workspace" "$OC_DIR/" 2>/dev/null
cp -r "$OCW_DIR/skills" "$OC_DIR/" 2>/dev/null
cp -r "$OCW_DIR/memory" "$OC_DIR/" 2>/dev/null

echo "=== Full backup complete: $OC_DIR ==="
