#!/bin/bash
# Daily Vault Backup - Run daily
# Backs up all vault data + internal files

VAULT_DIR="/home/node/shared"
INTERNAL_DIR="/home/node/.openclaw/workspace"

echo "=== Vault Backup: $(date) ==="

# Copy internal files to vault
cp "$INTERNAL_DIR/AGENTS.md" "$VAULT_DIR/00-Internal-Files/" 2>/dev/null
cp "$INTERNAL_DIR/SOUL.md" "$VAULT_DIR/00-Internal-Files/" 2>/dev/null
cp "$INTERNAL_DIR/IDENTITY.md" "$VAULT_DIR/00-Internal-Files/" 2>/dev/null
cp "$INTERNAL_DIR/USER.md" "$VAULT_DIR/00-Internal-Files/" 2>/dev/null
cp "$INTERNAL_DIR/TOOLS.md" "$VAULT_DIR/00-Internal-Files/" 2>/dev/null
cp "$INTERNAL_DIR/HEARTBEAT.md" "$VAULT_DIR/00-Internal-Files/" 2>/dev/null
cp "$INTERNAL_DIR/memory/"*.md "$VAULT_DIR/00-Internal-Files/" 2>/dev/null

# Update manifest
echo "Backup: $(date)" > "$VAULT_DIR/00-Internal-Files/LAST_BACKUP.txt"

echo "=== Vault backup complete ==="
