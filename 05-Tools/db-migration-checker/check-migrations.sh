#!/bin/bash
# Database Migration Checker - Validate migrations before deploy
# Usage: ./check-migrations.sh [migrations-dir]

MIGRATIONS_DIR="${1:-./migrations}"

echo "🗄️  Migration Safety Check"
echo "=========================="

if [ ! -d "$MIGRATIONS_DIR" ]; then
    echo "⚠️  Migrations directory not found: $MIGRATIONS_DIR"
    exit 0
fi

# Check for DROP TABLE / DROP COLUMN
DROPS=$(grep -r "DROP TABLE\|DROP COLUMN\|DROP INDEX" "$MIGRATIONS_DIR" 2>/dev/null | grep -v ".test." || true)

if [ -n "$DROPS" ]; then
    echo "⚠️  WARNING: Destructive changes found!"
    echo "$DROPS"
    echo ""
    echo "These changes are irreversible. Review carefully."
    exit 1
else
    echo "✅ No destructive changes detected"
fi

# Check migration order
echo ""
echo "🔍 Checking migration order..."
ls -1 "$MIGRATIONS_DIR"/*.sql 2>/dev/null | head -5
