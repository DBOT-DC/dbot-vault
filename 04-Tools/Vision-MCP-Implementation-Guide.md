---
title: Vision MCP Implementation Guide
tags: [vision, mcp, minimax, glm, hermes-agent, implementation]
date: 2026-04-02
---

# Vision MCP Implementation Guide
## How to Use MiniMax and GLM Vision Tools in Hermes Agent

> **Status:** Operational  
> **Providers:** MiniMax (via MCP), Z.AI GLM (via MCP + Direct API)  
> **Last Updated:** 2026-04-02

---

## Overview

Hermes Agent has two MCP-based vision tools for image and video analysis:

| Provider | MCP Tool | Speed | Route |
|----------|----------|-------|-------|
| MiniMax | `minimax::understand_image` | ~12s | MCP only |
| Z.AI GLM | `glm-vision::analyze_image` | ~39s | MCP + Direct API |
| Z.AI GLM | `glm-vision::analyze_video` | ~60s+ | MCP only |

MiniMax is significantly faster but requires the MCP server (direct API access returns 404). GLM is slower but offers more structured output and also works via the built-in `vision_analyze` tool path.

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│  Hermes Agent                                           │
│                                                          │
│  vision_analyze tool ──┬──► auxiliary_client.py        │
│                        │   (_try_zai → GLM-4.6V)       │
│                        │   Built-in, ~39s               │
│                        │                                │
│  MCP: minimax ─────────┼──► minimax-coding-plan-mcp     │
│  ::understand_image    │   (uvx, proprietary endpoint)  │
│                        │   Fast, ~12s                    │
│                        │                                │
│  MCP: glm-vision ──────┴──► zai-mcp-server             │
│  ::analyze_image       │   (GLM-4.6V direct)           │
│                        │   Detailed, ~39s                │
└─────────────────────────────────────────────────────────┘
         │
         ▼
   ┌─────────────────┐
   │  MiniMax API     │ ← sk-cp-... (coding plan key)
   │  api.minimax.io  │   NOT accessible via direct API
   └─────────────────┘   Only via MCP server
```

---

## Configuration Files

### MCP Config: `~/.hermes/config.yaml`

```yaml
mcp_servers:
  minimax:
    command: uvx
    args:
      - minimax-coding-plan-mcp
      - -y
    env:
      MINIMAX_API_HOST: https://api.minimax.io
      MINIMAX_API_KEY: sk-cp-qoJ5CCZn...  # Full coding plan key

  glm-vision:
    command: uvx
    args:
      - zai-mcp-server
      - --mode
      - ZHIPU
    env:
      ZAI_API_KEY: 96f934e7c247...  # GLM coding plan key
```

### Environment: `~/.hermes/.env`

```
MINIMAX_API_KEY=sk-cp-qoJ5CCZnLhRz1jW4nqFqDKa_rKl8ri0B-QmQZrHnfvBJBgi8uvffBgWLAZqaIjknJWLUtKdc1u2ZQ0CpfZSmpCXacxgWgbSLwGFKwFmN3fpA8moleMd613k
GLM_API_KEY=96f934e7c247476f9546639e4679b5b8.q0uRscuMdov4EYvJ
```

### Model Config: `~/.hermes/config.yaml` (auxiliary vision)

```yaml
auxiliary:
  vision:
    model: MiniMax-M2.7  # Reference only — MCP tools used directly
```

---

## API Keys

### MiniMax Coding Plan Key

- **Format:** `sk-cp-...`
- **Endpoint:** `https://api.minimax.io/anthropic` (MCP only)
- **Direct API:** Returns 404 — key is MCP-scoped
- **Speed:** ~12s per image
- **Limitations:** Only accessible via `minimax-coding-plan-mcp` server

### Z.AI GLM Coding Plan Key

- **Format:** UUID-like string ending in `.q0uRscuMdov4EYvJ`
- **Endpoint:** `https://api.z.ai/api/coding/paas/v4`
- **Direct API:** Works via `GLM-4.6V` model
- **Speed:** ~39s per image
- **Capabilities:** Vision + text, structured output

---

## How to Invoke

### Via MCP Tools (Primary)

In any Hermes session, call the MCP tools directly:

```python
# MiniMax — fast general analysis
call_mcp_tool('minimax', 'understand_image', {
    'prompt': 'Describe what you see in this image.',
    'image_source': '/path/to/image.jpg'
})

# GLM — detailed structured analysis
call_mcp_tool('glm-vision', 'analyze_image', {
    'prompt': 'Describe what you see in detail.',
    'image_source': '/path/to/image.jpg'
})

# GLM — video analysis (MP4/MOV/M4V up to 8MB)
call_mcp_tool('glm-vision', 'analyze_video', {
    'prompt': 'Describe what happens in this video.',
    'video_source': '/path/to/video.mp4'
})
```

### Via Built-in vision_analyze Tool

The `vision_analyze` tool routes through `auxiliary_client.py`:

```
zai (GLM-4.6V) → openrouter → nous → openai-codex → anthropic → custom
```

```python
vision_analyze(
    image_url='/path/to/image.jpg',
    user_prompt='Describe this image.',
    model=None  # Auto-selects zai (GLM-4.6V)
)
```

**Note:** MiniMax is NOT in this fallback chain because its direct API is inaccessible.

---

## Code Changes Made (2026-04-02)

### 1. Fixed `_try_zai()` in `agent/auxiliary_client.py`

**Before:**
```python
def _try_zai() -> Tuple[Optional[Any], Optional[str]]:
    """Z.AI / GLM direct API — supports vision via GLM-4.5-Flash (which has vision)."""
    zai_key = os.getenv("ZAI_API_KEY") or os.getenv("Z_AI_API_KEY") or os.getenv("GLM_API_KEY")
    if not zai_key:
        return None, None
    base_url = "https://api.z.ai/api/coding/paas/v4"
    logger.debug("Auxiliary client: Z.AI GLM (custom endpoint)")
    return OpenAI(api_key=zai_key, base_url=base_url), "GLM-4.5-Flash"
```

**After:**
```python
def _try_zai() -> Tuple[Optional[Any], Optional[str]]:
    """Z.AI / GLM direct API — supports vision via GLM-4.6V (which has vision)."""
    zai_key = os.getenv("ZAI_API_KEY") or os.getenv("Z_AI_API_KEY") or os.getenv("GLM_API_KEY")
    if not zai_key:
        return None, None
    base_url = "https://api.z.ai/api/coding/paas/v4"
    logger.debug("Auxiliary client: Z.AI GLM (custom endpoint)")
    # Use GLM-4.6V for vision (supports images); falls back to GLM-4.5-Flash for text
    return OpenAI(api_key=zai_key, base_url=base_url), "GLM-4.6V"
```

**Impact:** Built-in `vision_analyze` tool now properly supports image analysis via Z.AI GLM.

### 2. Added `_try_minimax()` in `agent/auxiliary_client.py`

```python
def _try_minimax() -> Tuple[Optional[Any], Optional[str]]:
    """MiniMax direct API — MiniMax-M2.7 has native vision support."""
    minimax_key = os.getenv("MINIMAX_API_KEY")
    if not minimax_key:
        return None, None
    base_url = "https://api.minimax.io/anthropic"
    logger.debug("Auxiliary client: MiniMax (custom endpoint)")
    # MiniMax-M2.7 has native vision — use it for both text and image tasks
    return OpenAI(api_key=minimax_key, base_url=base_url), "MiniMax-M2.7"
```

**Status:** Added for future use. Current MiniMax coding plan key returns 404 when called directly — only works via MCP.

### 3. Fixed MCP Package in `config.yaml`

**Before:**
```yaml
mcp_servers:
  minimax:
    command: uvx
    args:
      - minimax-mcp  # Wrong package — TTS only
```

**After:**
```yaml
mcp_servers:
  minimax:
    command: uvx
    args:
      - minimax-coding-plan-mcp  # Correct — vision + coding
```

---

## MCP Server Startup Flow

```
Gateway startup
    │
    ▼
discover_mcp_tools()  [tools/mcp_tool.py]
    │
    ├─► _load_mcp_config()        — reads config.yaml
    ├─► _ensure_mcp_loop()        — starts async event loop
    └─► _discover_and_register_server()
            │
            ├─► _connect_server() — connects to uvx process (persistent)
            └─► _register_server_tools() — exposes tools to agent
```

**Key distinction:**
- `discover_mcp_tools()` — creates PERSISTENT connections (what gateway uses)
- `probe_mcp_server_tools()` — probe-and-disconnect (for one-shot testing)

---

## Verification Commands

### Check connected servers:
```python
from tools import mcp_tool
mcp_tool.discover_mcp_tools()
with mcp_tool._lock:
    print(list(mcp_tool._servers.keys()))
# Expected: ['glm-vision', 'minimax', 'openspace', 'github', 'context7']
```

### Check available vision backends:
```python
from agent.auxiliary_client import get_available_vision_backends
print(get_available_vision_backends())
# Expected: ['zai']
```

### Test MiniMax MCP:
```python
r = mcp_tool.call_mcp_tool('minimax', 'understand_image', {
    'prompt': 'What is this?',
    'image_source': 'https://httpbin.org/image/png'
})
print(r['result'])  # → "Pink"
```

### Test GLM MCP:
```python
r = mcp_tool.call_mcp_tool('glm-vision', 'analyze_image', {
    'prompt': 'What is this?',
    'image_source': 'https://httpbin.org/image/png'
})
print(r['result'])  # → detailed description
```

### Test GLM direct (built-in):
```python
from tools.vision_tools import vision_analyze_tool
import asyncio
result = asyncio.get_event_loop().run_until_complete(
    vision_analyze_tool(
        image_url='/path/to/image.jpg',
        user_prompt='Describe this image.',
        model=None
    )
)
print(json.loads(result)['analysis'])
```

---

## Performance Comparison

| Method | Provider | Speed | Throughput |
|--------|----------|-------|------------|
| `minimax::understand_image` | MiniMax MCP | ~12s | ~5/min |
| `glm-vision::analyze_image` | GLM MCP | ~39s | ~1.5/min |
| `vision_analyze` (built-in) | GLM Direct | ~39s | ~1.5/min |
| `glm-vision::analyze_video` | GLM MCP | ~60s+ | ~1/min |

---

## Troubleshooting

### MiniMax MCP not connecting
1. Check `minimax-coding-plan-mcp` is installed: `uvx minimax-coding-plan-mcp --help`
2. Verify `MINIMAX_API_KEY` in `~/.hermes/.env`
3. Check `config.yaml` uses `minimax-coding-plan-mcp` (not `minimax-mcp`)
4. Restart gateway: `/reload-mcp`

### GLM MCP not connecting
1. Check `zai-mcp-server` is installed
2. Verify `ZAI_API_KEY` in `~/.hermes/.env`
3. Restart gateway: `/reload-mcp`

### vision_analyze tool failing
1. Check `auxiliary.vision` config in `config.yaml`
2. Verify `ZAI_API_KEY` env var is loaded
3. Test `_try_zai()` directly:
```python
from agent.auxiliary_client import _try_zai
client, model = _try_zai()
print(f"Client: {client}, Model: {model}")
```

### 404 from MiniMax direct API
**Expected.** MiniMax coding plan key only works via MCP. Direct API access is blocked. Use `minimax::understand_image` MCP tool instead.

---

## Related Documentation

- [[Vision MCP Skill]] — Quick reference for agents
- [[MCP Server Setup]] — How MCP servers are configured
- [[auxiliary_client.py]] — Vision routing logic
- [[Hermes Agent Tools]] — Full tool reference
