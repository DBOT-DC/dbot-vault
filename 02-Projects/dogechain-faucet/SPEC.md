# Dogechain Faucet - Specification

## Project Overview
- **Name:** Dogechain Faucet
- **Type:** Next.js Web App
- **Purpose:** Simple crypto faucet UI for claiming testnet DC tokens
- **Target Users:** Dogechain community members needing testnet tokens

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Dark theme

## Design Language

### Colors (Dogechain Branding)
- **Primary:** Purple `#8B5CF6` (Electric Purple)
- **Secondary:** Gold `#F59E0B` (DOGE Gold)
- **Background:** Dark `#0F0F23` / `#1A1A2E`
- **Surface:** `#16213E`
- **Text Primary:** `#FFFFFF`
- **Text Secondary:** `#A0AEC0`

### Mobile-First
- Single column layout
- Touch-friendly inputs
- Full-width on mobile, centered container on desktop (max-width: 480px)

## Features
1. Header with "Dogechain Faucet" title and 🐶⛓️ branding
2. Wallet address input with validation
3. "Claim DC" button with loading state
4. Success message showing "Claimed X DC"
5. Dark theme with purple/gold Dogechain branding
