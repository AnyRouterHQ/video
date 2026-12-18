#!/usr/bin/env python3
"""Claude Code PreToolUse hook (Edit|Write|MultiEdit): block writes to the generated teaser files.

videos/teaser/AGENTS.md: index.html and compositions/ are generated and wiped on the next
release/generate.mjs run. Edit release/generate.mjs, theme.mjs or facts.mjs instead.
Exit 2 with a message on stderr blocks the call.
"""
import json
import os
import re
import sys

data = json.load(sys.stdin)
path = (data.get("tool_input") or {}).get("file_path") or ""
root = os.environ.get("CLAUDE_PROJECT_DIR") or data.get("cwd") or os.getcwd()
rel = os.path.relpath(os.path.realpath(path if os.path.isabs(path) else os.path.join(root, path)), os.path.realpath(root))
if re.fullmatch(r"videos/teaser/(index\.html|compositions(/.*)?)", rel):
    print(f"Blocked: {rel} is generated and wiped on build (videos/teaser/AGENTS.md). "
          "Edit videos/teaser/release/generate.mjs, theme.mjs or facts.mjs.", file=sys.stderr)
    sys.exit(2)
