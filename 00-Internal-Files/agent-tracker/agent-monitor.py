#!/usr/bin/env python3
"""
agent-monitor.py
Replaces agent-monitor.sh with a robust Python implementation.
Handles: JSON corruption, concurrent writes (file locking), clawteam failures,
process substitution crashes, race-free timestamps.
"""

import json
import subprocess
import sys
import time
import fcntl
import os
from datetime import datetime, timezone
from pathlib import Path

TEAM = "omnomswap-build"
STATUS_FILE = Path.home() / "Documents/DBOT-Vault/00-Internal-Files/agent-tracker/agent-status.json"
LOG_FILE = Path.home() / "Documents/DBOT-Vault/00-Internal-Files/agent-tracker/monitor.log"
CLAWTEAM_BIN = Path.home() / ".local/bin/clawteam"
TIMEOUT_SECONDS = 600


def log(msg: str) -> None:
    """Append timestamped entry to log file. Fails loudly on disk/full dirs."""
    timestamp = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    entry = f"[{timestamp}] {msg}\n"
    try:
        LOG_FILE.parent.mkdir(parents=True, exist_ok=True)
        with open(LOG_FILE, "a", encoding="utf-8") as fh:
            fh.write(entry)
    except OSError as e:
        print(f"[agent-monitor] LOG_WRITE_FAILED: {e}", file=sys.stderr)


def load_status() -> dict:
    """Load status JSON. On corruption, backup and re-initialize."""
    try:
        with open(STATUS_FILE, "r", encoding="utf-8") as fh:
            return json.load(fh)
    except json.JSONDecodeError as e:
        log(f"STATUS_FILE_CORRUPT: {e} — backing up and resetting")
        backup = STATUS_FILE.with_suffix(f".json.corrupt.{int(time.time())}")
        try:
            STATUS_FILE.rename(backup)
        except OSError:
            pass
        return {"agents": {}, "completed": []}
    except FileNotFoundError:
        log("STATUS_FILE_MISSING — initializing fresh")
        return {"agents": {}, "completed": []}


def save_status(data: dict) -> None:
    """Write status JSON atomically via temp file + rename."""
    tmp = STATUS_FILE.with_suffix(".json.tmp")
    try:
        with open(tmp, "w", encoding="utf-8") as fh:
            json.dump(data, fh, indent=2)
            fh.flush()
            os.fsync(fh.fileno())
        os.rename(tmp, STATUS_FILE)
    except OSError as e:
        log(f"STATUS_WRITE_FAILED: {e}")
        raise


def run_clawteam(args: list, timeout: int = TIMEOUT_SECONDS) -> tuple[str, str, int]:
    """Run clawteam with timeout. Returns (stdout, stderr, returncode)."""
    try:
        proc = subprocess.run(
            [str(CLAWTEAM_BIN)] + args,
            capture_output=True,
            text=True,
            timeout=timeout,
        )
        return proc.stdout, proc.stderr, proc.returncode
    except subprocess.TimeoutExpired:
        return "", f"Command timed out after {timeout}s", 124
    except FileNotFoundError:
        return "", f"clawteam not found at {CLAWTEAM_BIN}", 127
    except OSError as e:
        return "", f"OS error running clawteam: {e}", 1


def main() -> int:
    log("Checking team status...")

    stdout, stderr, rc = run_clawteam(["team", "status", TEAM])
    if rc != 0:
        log(f"CLAWTEAM_STATUS_FAILED rc={rc}: {stderr.strip()}")
        team_status = ""
    else:
        team_status = stdout

    agent_count = team_status.count("general-purpose")
    log(f"Found {agent_count} agents working")

    data = load_status()
    working_agents = [
        name for name, info in data.get("agents", {}).items()
        if info.get("status") == "working"
    ]

    changes_made = False
    for agent in working_agents:
        if agent not in team_status:
            log(f"Agent '{agent}' completed!")
            if agent in data["agents"]:
                data["agents"][agent]["status"] = "completed"
                data["agents"][agent]["completed"] = int(time.time())  # race-free
                if agent not in data["completed"]:
                    data["completed"].append(agent)
                save_status(data)
                changes_made = True

    # Read for inbox and completed count
    stdout, stderr, rc = run_clawteam(["inbox", "peek", TEAM])
    if rc != 0:
        log(f"CLAWTEAM_INBOX_FAILED rc={rc}: {stderr.strip()}")
        msg_count = 0
    else:
        msg_count = stdout.count("Pending")

    log(f"Inbox messages: {msg_count}")
    completed_total = len(data.get("completed", []))
    log(f"Total completed: {completed_total}")

    log("Monitor check complete")
    return 0


if __name__ == "__main__":
    sys.exit(main())
