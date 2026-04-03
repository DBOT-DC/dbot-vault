#!/bin/bash
# Generate changelog from git commits
# Usage: ./gen-changelog.sh [from-tag] [to-tag]

FROM="${1:-}"
TO="${2:-HEAD}"

echo "📝 Generating Changelog"
echo "===================="

if [ -z "$FROM" ]; then
    # Get all commits since last tag
    FROM=$(git describe --tags --abbrev=0 2>/dev/null || echo "HEAD~10")
fi

echo "From: $FROM"
echo "To: $TO"
echo ""

echo "## Features"
git log "$FROM".."$TO" --grep="feat" --pretty=format:"- %s" 2>/dev/null || echo "None"

echo ""
echo "## Bug Fixes"
git log "$FROM".."$TO" --grep="fix" --pretty=format:"- %s" 2>/dev/null || echo "None"

echo ""
echo "## Breaking Changes"
git log "$FROM".."$TO" --grep="BREAKING" --pretty=format:"- %s" 2>/dev/null || echo "None"
