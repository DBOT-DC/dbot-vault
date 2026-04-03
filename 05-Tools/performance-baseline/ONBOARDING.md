# Developer Onboarding Guide

## Welcome to the Team!

This guide will help you get your development environment set up.

## Prerequisites
- Node.js 18+
- Docker
- Git

## Step 1: Clone Repos
```bash
git clone https://github.com/DBOT-DC/...
```

## Step 2: Install Dependencies
```bash
npm install
```

## Step 3: Environment Variables
Copy `.env.example` to `.env` and fill in values.

## Step 4: Start Services
```bash
npm run dev
```

## Step 5: Run Tests
```bash
npm test
```

## Step 6: Verify Everything Works
- Frontend: http://localhost:3000
- API: http://localhost:3000/api
- Tests: http://localhost:3000/api/tests

## Common Issues
| Problem | Solution |
|---------|----------|
| Port already in use | Kill process on port: `lsof -i :3000` |
| Node version mismatch | Use `nvm use` |
| Dependencies won't install | Delete node_modules, run `npm install` |

## Getting Help
- Check this wiki first
- Ask in #engineering
- Pair with a teammate
