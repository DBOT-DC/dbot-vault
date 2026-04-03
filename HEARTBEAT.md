# HEARTBEAT.md

## Check Failures Task
When you receive "check-failures":

1. Check all service ports (curl each):
   - 3848 (RPC Checker)
   - 3851 (Faucet)
   - 3855 (NFT Analytics)
   - 3857 (Token Tracker)
   - 3862 (Yield Finder)
   - 3861 (Leaderboard)
   - 3870 (Tools Homepage)

2. Check Paperclip:
   curl -s "http://localhost:3100/api/companies/1293ff38-72a4-4c94-b415-6ab63d0493ba/dashboard" -H "Authorization: Bearer PAPERCLIP_BOARD_TOKEN_PLACEHOLDER"

3. If all OK: Reply "ALL_OK" only
4. If issues found: Reply with specific failures (port numbers and what's down)

## Notes
- Do NOT mention Blockbook - it's an external service we don't use
- Do NOT mention openspace, vision tools, or MCP server status
- Keep response SHORT and CONCISE
🚨 <b>DBOT Service Failure!</b>

❌ NFT Analytics (:3855)
❌ Token Tracker (:3857)

🚨 <b>DBOT Service Failure!</b>

❌ RPC Checker (:3848)
❌ Tools Homepage (:3870)

🔗 <b>Homepage Link Error!</b>

Homepage missing link to Port 3848 (3848)
Homepage missing link to Port 3851 (3851)
Homepage missing link to Port 3855 (3855)
Homepage missing link to Port 3857 (3857)
Homepage missing link to Port 3862 (3862)
Homepage missing link to Port 3861 (3861)
🚨 <b>DBOT Service Failure!</b>

❌ Tools Homepage (:3870)

