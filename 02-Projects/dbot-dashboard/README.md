# DBOT Dev Dashboard

Web dashboard for DBOT system monitoring, agent activity, and workflow management.

## Running

```bash
cd ~/Documents/DBOT-Vault/02-Projects/dbot-dashboard
npm run dev
```

Access at: http://192.168.2.49:3849

## Default Password

`dbot2026` (or set `DASHBOARD_PASSWORD` env var)

## Features

- System status (CPU, memory, disk)
- Agent activity monitoring
- Workflow status and executions
- Real-time updates via SSE
- Activity feed

## API Endpoints

- GET /api/dashboard/status - System metrics
- GET /api/dashboard/agents - Agent list and stats
- GET /api/dashboard/workflows - Workflows and executions
- GET /api/dashboard/activity - Recent activity
- GET /api/dashboard/stream - SSE real-time updates
- POST /api/workflow/run - Trigger workflow
