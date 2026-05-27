# Example Queue

The live run-state for the nine-app slate. `notes/decisions.md` (2026-05-24) holds the
*ratified rationale* for the slate and its sequencing; this file is the *operational*
layer — what runs next, what blocks it, and where surfaced decisions go. The slate is
sequenced by an **isolation ladder** so a wall is attributable to one factor.

The harness runs **semi-autonomously under block-on-Red**: each app is co-specified first
(its `examples/apps/NN-*.md` file is the agreed intent), then the `wizard-interviewer`
subagent runs the `notes/wizard-flow.md` templates over it, making only Green (local,
reversible) edits and **stopping at any Red** — depositing it in `notes/decisions-queue.md`
rather than guessing. _Updated 2026-05-24._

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
| 1 | Grocery list (single user) | `apps/01-grocery-list-single-user.md` | `in-progress` | — | — | DQ-6 + DQ-7 **ratified** 2026-05-27 (navigation = view-level structure; realization = `componentType` \| `inlayComponentRef`, render derived). Unblocked; co-spec extension (v2 item read = **A4**) green-lit 2026-05-27; ready for the completion run (emit true-document, enter coverage) |
| 2 | Grocery list (shared) | `apps/02-grocery-list-shared.md` | `pre-spec` | #1 | — | shared-list identity, tombstone modeling, merge rule (meta-pattern); topology app- vs per-type (note) |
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
- **#1 — Grocery list — RUN 2026-05-25 (blocked) → DQ-6 + DQ-7 RATIFIED 2026-05-27.** Now
  **unblocked**: navigation is view-level structure (the picker→list movement is **drill-down**, not
  a navigate requirement) and a component's realization is `componentType` | `inlayComponentRef`
  (render derived). The **co-spec extension** (v2 item read, recorded as **A4**) is **green-lit (2026-05-27)**. The
  immediate next action is the **completion run** — emit the self-contained `.appspec.json`, set
  `complete`, and enter coverage.
- **#3, #5 — isolation runs.** Each isolates one hard factor (widget / blob / nesting; read-
  appview). Expect a few Reds each.
- **#6 → #9, #2.** #9 needs #5 **and** #6 complete. #2 needs #1 complete (the differential over
  #1). #7 is gated on the overload split (DQ-1), itself gated on #9's cardinality coverage.

This is a recommendation, not a constraint: per block-on-Red, any runnable example is a legal
next run.

## Run protocol (block-on-Red)

1. **Pick** the next runnable example (prereqs `complete`, not gated). See *Next up*.
2. **Delegate** to the `wizard-interviewer` subagent (`.claude/agents/wizard-interviewer.md`),
   passing that example's file. The intent is already agreed — the subagent runs the flow over
   it, it does not invent new intent (co-spec rule, `decisions.md`/autonomy plan).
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

## Coverage debt (what the slate must still demonstrate)

Tracked in full in `notes/coverage-matrix.md`; mirrored here as the queue's finish line. The
slate completes when every axis-value has ≥1 `complete` example behind it and each committed
combo (community-template+req-fanin; navigate+multi-nav; know-led+dataless+zero-datatype;
hand-authored new-lexicon) has one. Until the first example reaches `complete`, every box is
still open.
