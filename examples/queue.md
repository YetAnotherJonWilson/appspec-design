# Example Queue

The live run-state for the nine-app slate. `notes/decisions.md` (2026-05-24) holds the
*ratified rationale* for the slate and its sequencing; this file is the *operational*
layer — what runs next, what blocks it, and where surfaced decisions go. The slate is
sequenced by an **isolation ladder** so a wall is attributable to one factor.

The harness runs **semi-autonomously under block-on-Red**: each app is co-specified first
(its `examples/apps/NN-*.md` file is the agreed intent), then the `wizard-interviewer`
subagent runs the `notes/wizard-flow.md` templates over it, making only Green (local,
reversible) edits and **stopping at any Red** — depositing it in `notes/decisions-queue.md`
rather than guessing. _Updated 2026-05-28._

## Status legend

| Status | Meaning |
|---|---|
| `pre-spec` | Definition co-specified; interview not yet run. |
| `in-progress` | Interview underway; a partial graph exists. |
| `blocked` | A run hit a Red wall; waiting on a `decisions-queue` item to be ratified. |
| `complete` | Self-contained true-document AppSpec exists **and** matrix coverage is entered. |

A run only reaches `complete` when no Red branch is open and the graph is a self-contained
true-document (`decisions.md` 2026-05-16). Otherwise a run that surfaced Reds ends `blocked`
— a valid, valuable outcome, not a failure.

## Slate

`prereq` = must be `complete` before this can run. `gated by` = a pending decision that must
be ratified first. "Expected Red walls" is pulled from each file's *Where a run will block*
section — known stop points; a run may surface others.

| # | App | File | Status | Prereq | Gated by | Expected Red walls |
|---|---|---|---|---|---|---|
| 1 | Grocery list (single user) | `apps/01-grocery-list-single-user.md` | `complete` | — | — | (all ratified) DQ-6/DQ-7 cleared and A4 green-lit; self-contained true-document emitted, coverage entered |
| 2 | Grocery list (shared) | `apps/02-grocery-list-shared.md` | `blocked` | #1 | DQ-10, DQ-11 | tombstone modeling (DQ-10), merge rule (DQ-11). **Resolved 2026-05-28:** DQ-8 + DQ-12 (topology per-data-type, T13); DQ-9 (mergeIdentity per-data-type, T14 — dt-list = sharedKey "name", dt-item = per-record) |
| 3 | Meditation timer | `apps/03-meditation-timer-single-user.md` | `pre-spec` | — | — | OQ3/P5 (timer = `do`?), P6 (intervals embed vs. ref), OQ4 (external video); file/blob field (note) |
| 4 | Static info page | `apps/04-static-info-page.md` | `complete` | — | — | (all ratified) DQ-2/DQ-3/DQ-4/DQ-5 cleared; self-contained true-document emitted, coverage entered |
| 5 | Bluesky feed viewer | `apps/05-bluesky-feed-viewer.md` | `pre-spec` | — | — | existing-lexicon binding shape; OQ2 read-on-`do` datapoint (may not block) |
| 6 | Public reviews board | `apps/06-reviews-board.md` | `pre-spec` | — | — | appview aggregation marker, place identity, method threading (P7) |
| 7 | Habit tracker (community-template) | `apps/07-habit-tracker.md` | `pre-spec` | — | **overload split** (DQ-1) | A3 template-def vs. resolved-instance+provenance; computed streak (OQ5, note) |
| 8 | IRL-interests calendar | `apps/08-interests-calendar.md` | `pre-spec` | — | — | OQ6/A8 data-origin facet, union display; enum field type (note), OQ7 (out of scope here) |
| 9 | Media ratings + recommendations | `apps/09-media-ratings.md` | `pre-spec` | #5, #6 | — | OQ5/P7 computed threading, media identity, seed-vs-live (OQ6), read-appview+appview compose |

## Next up

Any example whose prereqs are `complete` and which is not gated is **runnable**; a run that
blocks is still useful.

- **#4 — DONE (2026-05-25).** First `complete` example; coverage entered. Validated the full loop
  including the complete + coverage path.
- **#1 — DONE (2026-05-27).** Second `complete` example; coverage entered. Self-contained
  `.appspec.json` true-document emitted at `examples/apps/01-grocery-list-single-user.appspec.json`.
  Confirms DQ-6 (drill-down as view-level structure) and DQ-7 (`componentType` realization with
  render derived) on a data app, and ticks the committed combo **`data:new-lexicon`, hand-authored**
  — the true-document test on a data app. Unblocks #2 (its prereq).
- **#2 — BLOCKED (2026-05-27, partly unblocked 2026-05-28).** First interview pass surfaced five
  Reds; **DQ-8 + DQ-12 + DQ-9 ratified 2026-05-28** — topology per data type (T13); cross-repo
  identity per data type as a `mergeIdentity` slot (T14: `per-record` | `{ sharedKey: field }`).
  For #2: `dt-list` = `{ sharedKey: "name" }`; `dt-item` = `per-record`. **DQ-10 / DQ-11**
  (tombstone modeling, merge rule) remain blocking. After those ratify, the completion run emits
  #2's `.appspec.json` with the full multi-writer-merge layer applied.
- **#3, #5 — isolation runs (now the next runnable choices).** Each isolates one hard factor
  (widget / blob / nesting; read-appview). Expect a few Reds each. **Either is a legal next
  run** — neither depends on #2's resolution.
- **#6 → #9.** #9 needs #5 **and** #6 complete. #7 is gated on the overload split (DQ-1), itself
  gated on #9's cardinality coverage.

This is a recommendation, not a constraint: per block-on-Red, any runnable example is a legal
next run.

## Run protocol (block-on-Red)

1. **Pick** the next runnable example (prereqs `complete`, not gated). See *Next up*.
2. **Read, then delegate.** First read that example's `apps/NN-*.md` yourself — its status
   header and the agreed co-spec (including any agreed co-spec extensions) — so the brief is
   grounded and you can sanity-check the run against intent. Then **delegate** to the
   `wizard-interviewer` subagent (`.claude/agents/wizard-interviewer.md`), passing that example's
   file. The intent is already agreed — the subagent runs the flow over it, it does not invent
   new intent (co-spec rule, `decisions.md`/autonomy plan).
3. The subagent applies `wizard-flow.md` templates, makes **only Green** graph edits and logs
   them, and **queues every Red** to `notes/decisions-queue.md` with full context — never a
   chosen lean. It updates this file's status row for the example.
4. **If any Red was queued** → status becomes `blocked`; stop on that example. The **user**
   reviews `notes/decisions-queue.md`, decides, and promotes the conclusion into
   `notes/decisions.md` + updates `notes/open-questions.md`. Ratifying one P/OQ can unblock
   branches across several examples at once.
5. **If no Red remains** and the graph is a self-contained true-document → status `complete`;
   the subagent enters the example's axis tags in `notes/coverage-matrix.md` (ledger + boxes).
6. **Repeat.** The slate may grow if a run leaves a matrix axis uncovered (`coverage-matrix.md`:
   "find an uncovered value").

## Leaving a session (exit checklist)

A session can end at any time, so the **last act before stopping** is to leave the standing
resume surfaces current — so the *next* session resumes from `README.md` (resume path) + this
file's *Next up* **alone**, with no bespoke handoff note. Needing such a note is the symptom of
this checklist being skipped. Invoke it with **`/wrap-up`** (`.claude/commands/wrap-up.md` drives
these steps).

**Owner:** the running session — the main Claude instance and the user, together. The
`wizard-interviewer` subagent never edits `notes/decisions.md`, `notes/open-questions.md`,
`notes/wizard-flow.md`, or `schema/v0.md`; keeping them current is the session's job and the user
is the ratifier.

1. **Promote the decided Reds.** For each `notes/decisions-queue.md` item the user ruled on this
   session: promote the conclusion into `notes/decisions.md`, update `notes/open-questions.md` (a
   resolved OQ keeps its line for history), and mark the queue entry `promoted`/`dropped`.
2. **Propagate into the schema/flow pair.** Reflect every newly-ratified decision in **both**
   `schema/v0.md` and `notes/wizard-flow.md`, then confirm `decisions.md` ⇄ schema ⇄ flow are in
   sync — the flow must not lag the decisions (that gap is what forced a hand-listed
   `wizard-flow.md` into a prior handoff note).
3. **Update the pointers.** Set *Next up* and the Slate status rows to the real next action, with
   whatever blocks it named.
4. **Refresh the README.** If its Current-status prose changed, update it and re-date the stamp.
5. **Final gate.** Confirm the README resume path + *Next up* alone reconstruct what a handoff
   note would say. If they don't, a step above is unfinished — complete it, or record the gap
   knowingly, before stopping.

## Coverage debt (what the slate must still demonstrate)

Tracked in full in `notes/coverage-matrix.md`; mirrored here as the queue's finish line. The
slate completes when every axis-value has ≥1 `complete` example behind it and each committed
combo (community-template+req-fanin; navigate+multi-nav; know-led+dataless+zero-datatype;
hand-authored new-lexicon) has one. Until the first example reaches `complete`, every box is
still open.
