# Troubleshooting Guide - OpenClaw Telegram Bot

## Bot Not Responding

### 1. Quick Health Check
```bash
bash ~/Documents/DBOT-Vault/health-check.sh
```

### 2. Check Container Status
```bash
cd /Users/penny/openclaw && docker compose ps
```

**Expected:** `openclaw-openclaw-gateway-1` should be `Up (healthy)`

### 3. Check Watchdog Status
```bash
launchctl list | grep openclaw
```

**Expected:** `com.openclaw.watchdog` should show a PID

### 4. Manual Container Restart
```bash
cd /Users/penny/openclaw && docker compose restart gateway
```

### 5. Check Recent Logs
```bash
cd /Users/penny/openclaw && docker logs --tail 50 gateway
```

---

## Specific Issues

### Issue: "MiniMax timeout" errors

**Symptoms:**
- Bot times out when responding
- Logs show `Profile minimax:default timed out`

**Cause:** Intermittent MiniMax API issues

**Solution:**
1. Usually resolves automatically (OpenClaw tries next account)
2. If persistent (>5 timeouts in 10 min), watchdog will auto-restart
3. Manual restart if needed:
   ```bash
   cd /Users/penny/openclaw && docker compose restart gateway
   ```

---

### Issue: Watchdog not running

**Symptoms:**
- `launchctl list | grep openclaw` shows nothing
- No auto-healing on issues

**Solution:**
```bash
launchctl load ~/Library/LaunchAgents/com.openclaw.watchdog.plist
```

---

### Issue: Container keeps restarting

**Symptoms:**
- Container status shows `Restarting`
- Watchdog logs show repeated restart attempts

**Possible Causes:**
1. Configuration error in `~/.openclaw/openclaw.json`
2. Network connectivity issues
3. API key problems

**Diagnosis:**
```bash
cd /Users/penny/openclaw && docker logs gateway --tail 100
```

---

### Issue: "Container not running" but watchdog doesn't fix it

**Symptoms:**
- Container stopped/exited
- Watchdog log shows "Container not running" but doesn't restart

**Solution:** Manual start:
```bash
cd /Users/penny/openclaw && docker compose up -d gateway
```

---

## Log Locations

| Log | Location |
|-----|----------|
| Watchdog output | `/tmp/openclaw-watchdog.log` |
| Watchdog errors | `/tmp/openclaw-watchdog.err` |
| Gateway logs | `docker logs openclaw-openclaw-gateway-1` |
| Gateway logs (follow) | `docker logs -f openclaw-openclaw-gateway-1` |
| Recent logs (last hour) | `docker logs --since 1h openclaw-openclaw-gateway-1` |

---

## Common Error Messages

### "closed before connect ... reason=connect challenge timeout"
- **What:** WebSocket connection issue (not the Telegram connection)
- **Impact:** Usually harmless, client-side connection issue
- **Action:** Ignore unless persistent

### "Profile minimax:default timed out. Trying next account..."
- **What:** MiniMax API timeout
- **Impact:** Bot may be slow to respond temporarily
- **Action:** Usually auto-recovers; watchdog restarts if persistent

### "plugins.allow is empty"
- **What:** OpenClaw warning about plugin discovery
- **Impact:** Harmless informational message
- **Action:** Can be ignored or configured if needed

### "tools.profile (coding) allowlist contains unknown entries (apply_patch)"
- **What:** Tool profile warning
- **Impact:** Harmless
- **Action:** Ignore

---

## Configuration Files

| File | Purpose | Backup Location |
|------|---------|-----------------|
| `~/.openclaw/openclaw.json` | Main config | See `config-backup.md` |
| `/Users/penny/openclaw/docker-compose.yml` | Container config | Git repository |
| `~/Library/LaunchAgents/com.openclaw.watchdog.plist` | Watchdog service | `DBOT-Vault/watchdog.plist.backup` |

---

## Emergency Procedures

### Full Reset
```bash
# Stop everything
cd /Users/penny/openclaw
docker compose down
launchctl unload ~/Library/LaunchAgents/com.openclaw.watchdog.plist

# Start fresh
docker compose up -d gateway
launchctl load ~/Library/LaunchAgents/com.openclaw.watchdog.plist

# Verify
bash ~/Documents/DBOT-Vault/health-check.sh
```

### Restore from Backup
See `config-backup.md` for configuration backup details.

---

## Getting Help

1. Check logs first (see Log Locations above)
2. Run health check: `bash ~/Documents/DBOT-Vault/health-check.sh`
3. Review OpenClaw docs: https://docs.openclaw.ai
4. Check GitHub issues: https://github.com/openclaw/openclaw/issues
