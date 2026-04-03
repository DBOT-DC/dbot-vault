# DBOT Morning Reports

## How It Works

Every morning at 6:00 AM UTC, a morning report is generated summarizing:
- What was accomplished the previous day
- What's planned for today
- Blockers and needs
- Upcoming milestones

## Files

| File | Purpose |
|------|---------|
| Morning-Report-TEMPLATE.md | Template for reports |
| 2026-03-15-Morning-Report.md | First report (setup day) |
| YYYY-MM-DD-Morning-Report.md | Daily reports |

## Manual Generation

To generate a morning report manually:
```bash
/home/node/shared/.openclaw-scripts/morning-report.sh
```

## What's Included

1. **Yesterday's Progress** - All completed tasks
2. **Today's Focus** - Priority tasks for the day
3. **Blockers** - Anything blocking progress
4. **Notes** - General notes
5. **Upcoming Milestones** - Future dates to track

## Future Enhancements

- Auto-populate from task tracking
- Include market data / crypto news
- Community engagement metrics
- Token holder updates

