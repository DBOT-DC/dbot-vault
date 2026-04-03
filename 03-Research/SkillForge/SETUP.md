# SkillForge - Setup & Run Guide

## Current Status

**Project Location:** `/home/node/shared/03-Research/SkillForge/`

**Files Created:** 37 TypeScript/React files

**Status:** Needs manual setup to run

## Quick Start (On Your Mac)

```bash
# Navigate to project
cd /home/node/shared/03-Research/SkillForge

# Install dependencies
npm install

# Run development server
npm run dev
```

## Issues Found During Audit

### 1. Tailwind CSS Configuration
- The PostCSS + Tailwind setup needs proper configuration
- Run on local machine with proper Node environment

### 2. Environment Variables Needed
Create `.env.local`:
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

## What's Built

### Pages (27 total)
- Homepage
- Prompts (list, detail, create)
- Skills (list, detail, create)
- Bundles (list, detail, create)
- Collections
- About, FAQ
- Dashboard (overview, items, analytics, revenue, bundles)
- API routes (checkout, webhooks, reviews)

### Components (13 total)
- Navbar, PromptCard, PromptGrid, PromptFilters
- SkillCard, SkillGrid, SkillFilters
- BundleCard, CollectionCard
- StarRating, ReviewCard, ReviewList, WriteReview

### Database
- Supabase schema with 6 tables + RLS policies

## To Run Properly

1. Clone repo to local machine
2. Run `npm install`
3. Configure environment variables
4. Set up Supabase and add schema
5. Run `npm run dev`

## Project Structure

```
SkillForge/
├── app/              # Next.js App Router pages
├── components/       # React components  
├── lib/             # Utility functions
├── public/          # Static assets
├── supabase-schema.sql  # Database schema
├── package.json
├── tailwind.config.ts
└── README.md
```
