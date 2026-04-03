# Dependency Health Dashboard

A simple bash script to check for outdated npm packages and security vulnerabilities.

## Features

- ✅ Check for outdated npm packages
- ✅ Run npm audit for security vulnerabilities
- ✅ Color-coded vulnerability summary

## Usage

```bash
# Run from a directory with package.json
./check-deps.sh

# Or copy to your project and run
cd /path/to/project
~/Documents/DBOT-Vault/05-Tools/dependency-health/check-deps.sh
```

## Requirements

- npm (Node.js)
- jq (for JSON parsing)

## Output Example

```
📦 Dependency Health Check
========================

🔍 Checking npm packages...
lodash: 4.17.20 → 4.17.21

🔍 Running npm audit...
Vulnerabilities: 3 (0 critical, 2 high)

✅ Dependency check complete
```

## Automation

Add to CI/CD or pre-commit hooks:

```bash
# In pre-commit hook
~/Documents/DBOT-Vault/05-Tools/dependency-health/check-deps.sh
```
