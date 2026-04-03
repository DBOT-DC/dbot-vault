# Pre-Push Verification Tool

Git hooks helper for running quality checks before pushing code.

## Usage

```bash
# Run from project root
./verify.sh

# Run from specific project path
./verify.sh /path/to/project

# Install as git hook
cp verify.sh /path/to/project/.git/hooks/pre-push
chmod +x /path/to/project/.git/hooks/pre-push
```

## Checks Performed

| Check | Description | Blocking |
|-------|-------------|----------|
| Uncommitted changes | Warns if files are staged but not committed | ⚠️ Warning |
| Build | Runs `npm run build` if package.json exists | ✅ Yes |
| Tests | Runs `npm test` if test script exists | ✅ Yes |
| console.log | Scans src/ for debug statements | ✅ Yes |
| TODO/FIXME | Counts unresolved comments | ⚠️ Warning |

## Exit Codes

- `0` - All checks passed
- `1` - One or more checks failed

## Integration with Git

To automatically run before every push, copy the script to your git hooks:

```bash
# In your project directory
cp ~/Documents/DBOT-Vault/05-Tools/pre-push/verify.sh .git/hooks/pre-push
chmod +x .git/hooks/pre-push
```

## Customization

Add or modify checks by editing the script. Common additions:

- Linting (`npm run lint`)
- Type checking (`npx tsc --noEmit`)
- Security scans
- Coverage thresholds
