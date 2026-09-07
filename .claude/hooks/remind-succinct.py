#!/usr/bin/env python3
"""UserPromptSubmit hook: add a one-line reminder to the context before each answer.

It never blocks or rejects anything. Set EVERY to N to remind only every Nth prompt.
"""
import json, os, sys

EVERY = 1
REMINDER = (
    "Before answering: make this as succinct as possible while conveying the necessary "
    "information. Lead with the answer, plain words, no repo jargon, no bold lead-ins. "
    "A ruling or finding may tell the full story."
)

def main():
    try:
        hook = json.load(sys.stdin)
    except Exception:
        hook = {}
    if EVERY > 1:
        state = os.path.join(os.path.dirname(hook.get("transcript_path", "") or "."), ".remind-count")
        n = 0
        try:
            n = int(open(state).read().strip())
        except Exception:
            pass
        n += 1
        try:
            open(state, "w").write(str(n))
        except Exception:
            pass
        if n % EVERY != 0:
            return
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "UserPromptSubmit", "additionalContext": REMINDER}}))

main()
