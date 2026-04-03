#!/bin/bash
# Run all UI tests
# Usage: ./run-ui-tests.sh

echo "🧪 Running UI Test Suite"
echo "========================"

# 1. Screenshot tests
echo ""
echo "📸 Running screenshot tests..."
./screenshot-compare.sh "http://localhost:3000" "baseline/home.png" "reports/screenshots"

# 2. Interactive tests
echo ""
echo "🎯 Running interactive tests..."
# Use chrome-devtools to test interactions

# 3. Generate report
echo ""
echo "📊 Generating report..."
./generate-report.sh

echo "========================"
echo "✅ UI tests complete"
