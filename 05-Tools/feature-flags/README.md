# Feature Flags System

A simple JSON-based feature flag system for controlling feature rollouts.

## Structure

- `flags.json` - Contains all feature flag definitions
- `check-flag.sh` - Script to check if a flag is enabled

## Usage

### Check a Flag

```bash
./check-flag.sh <flag-name>
```

### Examples

```bash
# Check if new-dashboard is enabled
./check-flag.sh new-dashboard

# Check if advanced-analytics is enabled
./check-flag.sh advanced-analytics
```

### Exit Codes

- `0` - Flag is enabled
- `1` - Flag is disabled or not found

## Adding New Flags

Edit `flags.json` to add new flags:

```json
{
    "flags": {
        "your-flag-name": {
            "enabled": true,
            "rollout_percentage": 50,
            "description": "What this flag controls"
        }
    }
}
```

## Flags

| Flag | Enabled | Rollout | Description |
|------|---------|---------|-------------|
| new-dashboard | false | 10% | Enable new dashboard design |
| advanced-analytics | true | 100% | Show advanced analytics tab |
