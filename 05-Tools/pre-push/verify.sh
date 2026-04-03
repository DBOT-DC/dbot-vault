#!/bin/bash
# Pre-Push Verification Script
# Usage: ./verify.sh [project-path]

set -e

PROJECT="${1:-.}"

echo "🔍 Pre-Push Verification"
echo "========================"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

PASS=0
FAIL=0

check() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓${NC} $1"
        ((PASS++))
    else
        echo -e "${RED}✗${NC} $1"
        ((FAIL++))
    fi
}

cd "$PROJECT"

echo ""
echo "📦 Running checks..."

# 1. Check for uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    echo -e "${YELLOW}⚠${NC} Uncommitted changes found:"
    git status --short
fi

# 2. Run build (if package.json exists)
if [ -f "package.json" ]; then
    echo ""
    echo "📦 Running build..."
    npm run build 2>/dev/null && check "Build passes" || check "Build failed"
fi

# 3. Run tests (if test script exists)
if [ -f "package.json" ] && grep -q '"test"' package.json; then
    echo ""
    echo "🧪 Running tests..."
    npm test 2>/dev/null && check "Tests pass" || check "Tests failed"
fi

# 4. Check for console.log statements
if grep -r "console.log" --include="*.js" --include="*.ts" --include="*.tsx" --include="*.jsx" src/ 2>/dev/null | grep -v ".test." | grep -v ".spec." | grep -qv "^Binary"; then
    echo -e "${RED}⚠${NC} console.log statements found in source"
    ((FAIL++))
else
    check "No console.log statements"
fi

# 5. Check for TODO/FIXME comments (optional - warn only)
TODO_COUNT=$(grep -r "TODO\|FIXME" --include="*.js" --include="*.ts" --include="*.tsx" src/ 2>/dev/null | grep -v ".test." | grep -v ".spec." | wc -l)
if [ "$TODO_COUNT" -gt 0 ]; then
    echo -e "${YELLOW}⚠${NC} Found $TODO_COUNT TODO/FIXME comments"
fi

echo ""
echo "========================"
echo -e "Results: ${GREEN}$PASS passed${NC} | ${RED}$FAIL failed${NC}"

if [ $FAIL -gt 0 ]; then
    echo -e "${RED}Push blocked - fix failures first${NC}"
    exit 1
fi

echo -e "${GREEN}All checks passed - ready to push${NC}"
exit 0
