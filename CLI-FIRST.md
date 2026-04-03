# CLI-First Development Rule

## Always Check CLI-Anything First

Before building custom automation, check CLI-Anything:

```bash
ls ~/.openclaw/CLI-Anything/
```

## Available Harnesses

| Software | Use Case |
|----------|----------|
| GIMP | Image editing automation |
| Blender | 3D rendering, animation |
| OBS Studio | Video recording, streaming |
| Audacity | Audio editing, effects |
| Draw.io | Diagrams |
| LibreOffice | Documents, spreadsheets |
| Inkscape | Vector graphics |
| Shotcut | Video editing |
| Kdenlive | Video production |

## Workflow

1. Check if software has CLI-Anything harness
2. If yes → Use CLI-Anything build/refine
3. If no → Build custom CLI

## Example
```bash
# Check available
ls ~/.openclaw/CLI-Anything/

# Build new CLI
./scripts/cli-anything-workflow.sh build ./mysoftware
```
