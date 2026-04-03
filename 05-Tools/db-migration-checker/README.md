# Database Migration Checker

Validates database migrations before deployment to catch destructive changes and ensure proper migration ordering.

## Usage

```bash
./check-migrations.sh [migrations-dir]
```

### Arguments
- `migrations-dir` - Path to migrations directory (default: ./migrations)

## Features

- **Destructive Change Detection**: Scans for DROP TABLE, DROP COLUMN, DROP INDEX operations
- **Migration Order Verification**: Lists migration files to verify proper sequencing
- **Safety Warnings**: Blocks deployment of irreversible changes

## Examples

```bash
# Check default migrations directory
./check-migrations.sh

# Check specific directory
./check-migrations.sh ./db/migrations

# Check with full path
./check-migrations.sh /path/to/project/migrations
```

## Exit Codes

- `0` - No destructive changes detected
- `1` - Destructive changes found (BLOCKS deployment)

## Detected Dangers

The tool flags these potentially destructive operations:
- `DROP TABLE`
- `DROP COLUMN`
- `DROP INDEX`

## Requirements

- bash
- grep

## CI/CD Integration

Add to your pipeline before running migrations:

```yaml
- name: Check migrations
  run: ./check-migrations.sh ./migrations
```
