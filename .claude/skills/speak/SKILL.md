---
name: speak
description: Toggle speaking Claude's responses aloud in full via the macOS `say` command. `/speak` or `/speak on` turns spoken mode on for the rest of the session; `/speak off` turns it off.
---

# Spoken mode

Toggle for having Claude speak its responses aloud through the Mac's `say` command.

## Invocation

- `/speak` or `/speak on` — spoken mode ON for the rest of the session.
- `/speak off` — spoken mode OFF; stop speaking, no farewell utterance needed.

## Behavior while ON

At the end of every response — as the last tool call before the final text message —
run `say` (via Bash) with the **entire response**, adapted for speech. It is a full
reading, not a summary: everything the written response says, the voice says.

Rules for the spoken text:

1. **Speak the whole response.** Same content and order as the written message —
   do not condense, skip sections, or reorder. The only changes are the
   speech adaptations below.
2. **Strip markdown, keep the words.** Drop `#`/`**`/backticks/link syntax; turn
   headers into spoken lead-ins ("The problem:"); read list items as sentences.
3. **Make identifiers pronounceable.** "D Q 50", "T 9", "app spec". File paths and
   code identifiers get read as natural words ("the transcription notes file",
   "the required flag") when the exact spelling doesn't matter aloud.
4. **No double quotes in the text passed to `say`** — rephrase or use single quotes.
5. For a long response, pass a generous Bash `timeout` (300000+) — `say` blocks
   until the speech finishes.
6. **Trivial turns still get spoken** ("Done." / "Ready when you are.") so the user
   knows the turn ended without watching the terminal.
