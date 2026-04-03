# ADR-001: Local-First Architecture

**Date:** 2026-03-28
**Status:** Accepted
**Deciders:** Penny

## Context
Need for resilient offline-capable applications that work without constant internet connectivity while still syncing when possible.

## Decision
Use local-first architecture where data is stored locally first and synced to cloud when available.

## Consequences

### Positive
- Works offline
- Instant response times
- No data loss on network issues

### Negative
- Conflict resolution complexity
- More local storage management

### Neutral
- Sync adds infrastructure complexity
