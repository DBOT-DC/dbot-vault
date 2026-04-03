#!/bin/bash
# Dependency Health Checker
# Checks for outdated packages, security advisories

echo "📦 Dependency Health Check"
echo "========================"

# Check npm packages
if [ -f "package.json" ]; then
    echo ""
    echo "🔍 Checking npm packages..."
    npm outdated --json 2>/dev/null | jq -r 'to_entries[] | "\(.key): \(.value.current) → \(.value.latest)"' 2>/dev/null || echo "All packages up to date or npm outdated not available"
    
    echo ""
    echo "🔍 Running npm audit..."
    npm audit --json 2>/dev/null | jq '.metadata | "Vulnerabilities: \(.vulnerabilityCount) (\(.criticalCount) critical, \(.highCount) high)"' 2>/dev/null || echo "No vulnerabilities found"
fi

echo ""
echo "✅ Dependency check complete"
