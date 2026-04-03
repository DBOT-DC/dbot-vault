# Automated Release Notes Generator

A bash script that generates changelog entries from git commit messages.

## Features

- 📝 Extracts features (commits with `feat:`)
- 🐛 Extracts bug fixes (commits with `fix:`)
- ⚠️ Identifies breaking changes (commits with `BREAKING`)
- 🎯 Works with git tags or commit ranges

## Usage

```bash
# Generate since last tag
./gen-changelog.sh

# Generate between specific tags
./gen-changelog.sh v1.0.0 v1.1.0

# Generate from specific tag to HEAD
./gen-changelog.sh v1.0.0
```

## Requirements

- git
- Standard Unix utilities

## Commit Message Convention

The script expects conventional commit format:

```
feat: add new login page
fix: resolve authentication bug
BREAKING: change API response format
```

## Output Example

```
📝 Generating Changelog
====================
From: v1.0.0
To: v1.1.0

## Features
- add user dashboard
- add payment integration

## Bug Fixes
- resolve login timeout issue
- fix memory leak in worker

## Breaking Changes
- change API response format
```

## Integration

### GitHub Releases

```bash
# Generate and copy to release body
./gen-changelog.sh >> release_notes.md
```

### CI/CD Pipeline

```bash
# In your release workflow
CHANGELOG=$(./gen-changelog.sh v$PREV_TAG v$NEW_TAG)
echo "## Release Notes\n$CHANGELOG" > release.body
```
