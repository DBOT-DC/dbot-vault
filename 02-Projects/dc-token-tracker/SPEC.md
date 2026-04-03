# Dogechain Token Tracker Dashboard - Specification

## Overview
- **Project Name:** Dogechain Token Tracker
- **Type:** Real-time cryptocurrency dashboard
- **Core Functionality:** Display live Dogechain ($DC) token statistics with auto-refresh
- **Target Users:** Dogechain community members and investors

## Visual Design

### Color Palette
- **Background Primary:** #0f0f23 (deep navy/black)
- **Background Secondary:** #1a1a2e (card backgrounds)
- **Accent Primary:** #8B5CF6 (purple)
- **Accent Secondary:** #A78BFA (light purple)
- **Text Primary:** #FFFFFF
- **Text Secondary:** #94A3B8 (slate)
- **Success:** #10B981 (green for positive changes)
- **Error:** #EF4444 (red for negative changes)

### Typography
- **Font:** Inter (Google Fonts)
- **Headings:** Bold, large sizes
- **Body:** Regular weight

### Layout
- Single page dashboard
- Responsive grid layout
- Dark theme throughout
- Purple accent highlights

## Features

### Core Metrics Display
1. **DC Price** - Current USD price with 24h change %
2. **Market Cap** - Total market capitalization
3. **24h Volume** - Trading volume
4. **Holders Count** - Number of token holders

### Auto-Refresh
- Refresh data every 30 seconds automatically
- Display last updated timestamp
- Visual loading indicator during refresh

### Data Source
- CoinGecko API for price/market data
- Dogechain explorer API for holders count

## Technical Stack
- **Framework:** Next.js 14
- **Styling:** Tailwind CSS
- **State:** React hooks (useState, useEffect)
- **API:** Native fetch with SWR pattern

## Deployment
- **Port:** 3857
- **Environment:** Node.js

## Success Criteria
- Dashboard loads with all 4 metrics visible
- Data refreshes automatically every 30 seconds
- Dark theme consistently applied
- No console errors on load
