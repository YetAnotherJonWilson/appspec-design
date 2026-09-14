---
description: End-of-session exit check — make the standing resume surfaces current so the next session needs no handoff note.
---

You are wrapping up a working session in this repo. The goal: leave things so the **next**
session can pick up from `README.md` Current status **alone** (plus `examples/queue.md` *Next up*
when the action is an example run), with no bespoke handoff note. A handoff note being necessary means this wrap-up was skipped or
incomplete.

**Source of truth:** the *Leaving a session (exit checklist)* in `examples/queue.md`. Read it and
execute it — do not invent steps, and do not duplicate its text. The summary below is a checklist,
not a replacement.

**Ownership:** these files are edited by the running session — you and the user, together. The
`wizard-interviewer` subagent never touches `notes/decisions.md`, `notes/open-questions.md`,
`notes/wizard-flow.md`, or `schema/v0.md`. The user is the ratifier and can stop at any time, so
**draft and surface; do not assume** — propose each edit and let the user confirm.

Work through these, reporting what you find and what you change:

1. **Detect undecided vs. decided Reds.** Scan `notes/decisions-queue.md`. For each item still
   `queued`/`under-review`, the next session is *blocked* on it — say so, don't try to resolve it.
   For each item the user ruled on this session but isn't yet `promoted`/`dropped`, do step 2.
2. **Promote the decided Reds.** Draft the promotion into `notes/decisions.md` (entry + index
   line at the top), the `notes/open-questions.md` update, and the queue entry's
   `promoted`/`dropped` mark; then move the resolved bodies verbatim to
   `archive/decisions-queue-resolved.md` / `archive/open-questions-resolved.md`, leaving a
   one-line entry in each file's resolved index.
3. **Propagate into the schema/flow pair, and check sync.** For every newly-ratified decision,
   reflect it in **both** `schema/v0.md` and `notes/wizard-flow.md`. Then verify
   `decisions.md` ⇄ schema ⇄ flow agree — flag any decision dated more recently than the schema/flow
   that mentions it, since the flow lagging the decisions is the exact failure this command exists
   to catch.
4. **Update the pointers.** Rewrite `examples/queue.md` *Next up* in place — example-run state
   only: what is runnable, what awaits the user, whether a Red is queued — and update the affected
   Slate status rows (status token + at most a short current-state note). Neither *Next up* nor
   a Slate row accretes run history — it belongs in `archive/status-log.md` and the example's
   row in `archive/slate-history.md`.
5. **Refresh the README.** Rewrite the Current-status section in place — next action, what
   blocks it, what is uncommitted, one pointer per other thread in flight — re-dated, and append
   this session's dated entry to the top of `archive/status-log.md`'s Session entries. Detail
   about the work in progress goes in that work's own file, never the README; the README never
   holds dated entries. Both surfaces have word ceilings in `scripts/check-accretion.sh`.

**Final gate — report this explicitly, every run:** first run **`scripts/check-accretion.sh`**
and include its output — any FAIL is history re-accreting on a resume surface; fix it (move the
flagged content to `archive/` per the message) before continuing. Next run
**`scripts/check-queue-status.sh`** and include its output — any DRIFT is an app file whose status
moved in a working session while its Slate row did not; fix the row here (wrap-up is the shared
surfaces' only writer, per `examples/ideas/README.md`). Then: can a fresh session
reconstruct the immediate next action from `README.md` + `examples/queue.md` *Next up* with no
chat note? Walk it once and say yes/no. Then read the *Needs your eye* section at the top of
`tasks/README.md`: if it holds any line, quote the lines and make sure the README's next action
names the section first, so the next session returns to them — the session may still end with
them open; never clear a line yourself; only the user does. Do the same for any task whose index
row reads `walled`. List anything that fails any test as still-open so the user can fix it or stop
knowingly — never report "ready" while a gap remains.
