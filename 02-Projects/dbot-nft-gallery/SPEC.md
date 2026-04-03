# DBO-8: NFT Gallery Page

## Overview
Responsive NFT gallery built with Next.js 15, React, Tailwind CSS, and shadcn/ui. Mobile-first, accessible, performant.

## Pages
1. **/** — Gallery grid with search, filters, sort
2. **/nft/[id]** — NFT detail page with metadata, traits, price history

## Features
- Responsive grid (1 col mobile, 2 tablet, 3-4 desktop)
- Filter by collection, price range, rarity
- Sort by price, recently listed, rarity
- Search by name/artist
- NFT cards with image, name, artist, price, collection badge
- Detail page: full image, traits table, price history chart, description
- Dark theme (default)
- Skeleton loading states
- Keyboard accessible, ARIA labels

## Tech Stack
- Next.js 15 (App Router), React 19, Tailwind CSS 4, shadcn/ui
- Mock data (no external API)

## Design
- Dark background (#0a0a0f), accent colors
- Cards with hover effects, subtle glow
- Gradient borders on featured items
