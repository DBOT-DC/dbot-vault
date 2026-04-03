# Paperclip Hermes Skill Sync Patch

## Problem
When viewing skills for Hermes agents in Paperclip UI, it shows:
> "This adapter does not implement skill sync yet."

## Root Cause
1. **hermes-paperclip-adapter** v0.1.1 (bundled with Paperclip) does NOT have skill sync functions
2. v0.2.0+ HAS skill sync (`listSkills`, `syncSkills`, `resolveDesiredSkillNames`)
3. Paperclip server registry (`registry.js`) doesn't register these functions for hermes_local adapter

## Solution
Manually patch the Paperclip server to:
1. Update hermes-paperclip-adapter to v0.2.1
2. Modify registry.js to register skill functions

## Patch Steps

### Step 1: Update hermes-paperclip-adapter in @paperclipai/server

```bash
cd /opt/homebrew/lib/node_modules/paperclipai/node_modules/@paperclipai/server
npm install hermes-paperclip-adapter@0.2.1 --force
```

### Step 2: Patch registry.js

Location: `/opt/homebrew/lib/node_modules/paperclipai/node_modules/@paperclipai/server/dist/adapters/registry.js`

**Change the import from:**
```javascript
import { execute as hermesExecute, testEnvironment as hermesTestEnvironment, sessionCodec as hermesSessionCodec, } from "hermes-paperclip-adapter/server";
```

**To:**
```javascript
import { execute as hermesExecute, testEnvironment as hermesTestEnvironment, sessionCodec as hermesSessionCodec, listSkills, syncSkills, } from "hermes-paperclip-adapter/server";
```

**Change hermesLocalAdapter from:**
```javascript
const hermesLocalAdapter = {
    type: "hermes_local",
    execute: hermesExecute,
    testEnvironment: hermesTestEnvironment,
    sessionCodec: hermesSessionCodec,
    models: hermesModels,
    supportsLocalAgentJwt: true,
    agentConfigurationDoc: hermesAgentConfigurationDoc,
};
```

**To:**
```javascript
const hermesLocalAdapter = {
    type: "hermes_local",
    execute: hermesExecute,
    testEnvironment: hermesTestEnvironment,
    listSkills: listSkills,
    syncSkills: syncSkills,
    sessionCodec: hermesSessionCodec,
    models: hermesModels,
    supportsLocalAgentJwt: true,
    agentConfigurationDoc: hermesAgentConfigurationDoc,
};
```

### Step 3: Restart Paperclip

```bash
# Kill existing Paperclip process
pkill -f "paperclipai/dist/index.js"

# Start Paperclip
cd /opt/homebrew/lib/node_modules/paperclipai
node dist/index.js run &
```

## Automated Patch Script

Location: `/Users/penny/.local/bin/patch-hermes-skills.sh`

```bash
#!/bin/bash
# patch-hermes-skills.sh

echo "Patching Hermes skill sync for Paperclip..."

# Step 1: Update adapter
echo "Updating hermes-paperclip-adapter to v0.2.1..."
cd /opt/homebrew/lib/node_modules/paperclipai/node_modules/@paperclipai/server
npm install hermes-paperclip-adapter@0.2.1 --force 2>&1 | tail -5

# Step 2: Patch registry.js
echo "Patching registry.js..."
REGISTRY="/opt/homebrew/lib/node_modules/paperclipai/node_modules/@paperclipai/server/dist/adapters/registry.js"
BACKUP="$REGISTRY.bak"

# Backup first
cp "$REGISTRY" "$BACKUP"

# Use Python for reliable patching
python3 << 'EOF'
import re

file_path = '/opt/homebrew/lib/node_modules/paperclipai/node_modules/@paperclipai/server/dist/adapters/registry.js'

with open(file_path, 'r') as f:
    content = f.read()

# Fix the import
old_import = 'execute as hermesExecute, testEnvironment as hermesTestEnvironment, sessionCodec as hermesSessionCodec, } from "hermes-paperclip-adapter/server";'
new_import = 'execute as hermesExecute, testEnvironment as hermesTestEnvironment, sessionCodec as hermesSessionCodec, listSkills, syncSkills, } from "hermes-paperclip-adapter/server";'
content = content.replace(old_import, new_import)

# Fix hermesLocalAdapter
old_adapter = '''const hermesLocalAdapter = {
    type: "hermes_local",
    execute: hermesExecute,
    testEnvironment: hermesTestEnvironment,
    sessionCodec: hermesSessionCodec,
    models: hermesModels,
    supportsLocalAgentJwt: true,
    agentConfigurationDoc: hermesAgentConfigurationDoc,
};'''

new_adapter = '''const hermesLocalAdapter = {
    type: "hermes_local",
    execute: hermesExecute,
    testEnvironment: hermesTestEnvironment,
    listSkills: listSkills,
    syncSkills: syncSkills,
    sessionCodec: hermesSessionCodec,
    models: hermesModels,
    supportsLocalAgentJwt: true,
    agentConfigurationDoc: hermesAgentConfigurationDoc,
};'''
content = content.replace(old_adapter, new_adapter)

with open(file_path, 'w') as f:
    f.write(content)

print("Patch applied successfully")
EOF

# Step 3: Restart Paperclip
echo "Restarting Paperclip..."
pkill -f "paperclipai/dist/index.js" 2>/dev/null
sleep 2
cd /opt/homebrew/lib/node_modules/paperclipai
nohup node dist/index.js run > /tmp/paperclip.log 2>&1 &
sleep 5

# Verify
if curl -s http://localhost:3100/api/health > /dev/null 2>&1; then
    echo "✅ Paperclip restarted successfully!"
else
    echo "❌ Paperclip failed to start. Check logs."
fi
```

## Rollback

To rollback to original state:

```bash
cp /opt/homebrew/lib/node_modules/paperclipai/node_modules/@paperclipai/server/dist/adapters/registry.js.bak \
   /opt/homebrew/lib/node_modules/paperclipai/node_modules/@paperclipai/server/dist/adapters/registry.js

pkill -f "paperclipai/dist/index.js"
cd /opt/homebrew/lib/node_modules/paperclipai
node dist/index.js run &
```

## GitHub Issue
**URL:** https://github.com/paperclipai/paperclip/issues/2316

## Version Info
| Component | Version |
|-----------|---------|
| Paperclip | v2026.325.0 |
| hermes-paperclip-adapter (bundled) | v0.1.1 |
| hermes-paperclip-adapter (patched) | v0.2.1 |

## Date Applied
2026-03-31

## Notes
- This is a MANUALLY APPLIED patch
- If Paperclip updates, the patch will need to be reapplied
- Keep the backup file (`registry.js.bak`) for easy rollback
