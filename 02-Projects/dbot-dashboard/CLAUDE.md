# DBOT Dev Dashboard

## Quick Start
```bash
npm run dev   # Starts on port 3849
```

## Password Protection
Set `DASHBOARD_PASSWORD` env var or use default: `dbot2026`

## API Routes
- `/api/dashboard/status` - GET system metrics
- `/api/dashboard/agents` - GET agent list/stats
- `/api/dashboard/workflows` - GET workflows/executions
- `/api/dashboard/activity` - GET recent activity
- `/api/dashboard/stream` - SSE real-time updates
- `/api/workflow/run` - POST trigger workflow
