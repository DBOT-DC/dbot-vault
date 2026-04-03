# DBOT Monitor Dashboard

## Overview
Real-time uptime monitoring dashboard for all DBOT Industries services. Mobile-first, accessible, performant.

## Tech Stack
- Next.js 16 (App Router), React, TypeScript
- Tailwind CSS (dark theme, slate/zinc palette)
- Lucide React (icons)
- Pure CSS animations (pulse indicators)
- No external chart library needed — custom bar chart component

## Features
1. **Overall Status Banner** — Aggregated health indicator (all up / partial degradation / major outage)
2. **Service Grid** — Cards per service with live pulse, status badge, uptime %, response time, incident count
3. **Interactive Charts** — Click a service to see 24h response time bar chart
4. **Incident Timeline** — Chronological incident feed with type icons and relative timestamps
5. **Summary Stats** — Total services, avg uptime, active incidents, avg response time
6. **Auto-refresh** — 30s polling with pause/resume toggle
7. **Sticky Header** — Always-visible status with last update time

## Mock Services
- Paperclip API (localhost:3100) — Operational
- DBOT Dashboard (localhost:3000) — Operational
- Governance Platform — Operational
- DogeChain Explorer — Degraded (850ms response)
- SkillForge Platform — Operational
- Market Intelligence — Down

## Design Decisions
- Dark theme (zinc-900/950 background)
- Green/Yellow/Red status indicators with CSS pulse animations
- Responsive: 1 col mobile → 2 col tablet → 3 col desktop
- No external chart library — lightweight custom bar charts
- Keyboard accessible, ARIA labels on all interactive elements

## Run
```bash
cd ~/Documents/DBOT-Vault/02-Projects/dbot-monitor-dashboard
npm run dev  # or npm run build && npm start
```
