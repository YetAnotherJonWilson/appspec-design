# Example Queue

The live run-state for the nine-app slate. `notes/decisions.md` (2026-05-24) holds the
*ratified rationale* for the slate and its sequencing; this file is the *operational*
layer — what runs next, what blocks it, and where surfaced decisions go. The slate is
sequenced by an **isolation ladder** so a wall is attributable to one factor.

The harness runs **semi-autonomously under block-on-Red**: each app is co-specified first
(its `examples/apps/NN-*.md` file is the agreed intent), then the `wizard-interviewer`
subagent runs the `notes/wizard-flow.md` templates over it, making only Green (local,
reversible) edits and **stopping at any Red** — depositing it in `notes/decisions-queue.md`
rather than guessing. _Updated 2026-08-28._

## Status legend

| Status | Meaning |
|---|---|
| `pre-spec` | Definition co-specified; interview not yet run. |
| `in-progress` | Interview underway; a partial graph exists. |
| `blocked` | A run hit a Red wall; waiting on a `decisions-queue` item to be ratified. |
| `complete` | Self-contained AppSpec exists **and** matrix coverage is entered. |
| `out-of-scope` | Terminal: a ratified boundary ruling put the example's forcing need outside the framework's declarative scope — no completion run, no AppSpec, no coverage axis. The example is kept as boundary evidence. |

A run only reaches `complete` when no Red branch is open and the graph is a self-contained
AppSpec (`decisions.md` 2026-05-16). Otherwise a run that surfaced Reds ends `blocked`
— a valid, valuable outcome, not a failure.

## Slate

The frozen slate (#1–#20) finished 2026-07-04 (#20's completion); its full per-example
history rows (what blocked, which rulings cleared it, what each completion run authored
and ticked) are in `archive/slate-history.md` — a finished example's row retires there,
later per-example notes (replay greens) included; each example's own `apps/NN-*.md` file
holds its co-spec and worked graph. **#21** (added 2026-08-14) is a post-slate forcing
example for the merge sliver of OQ-flow-4.

| # | App | File | Status |
|---|---|---|---|
| 1 | Grocery list (single user) | `apps/01-grocery-list-single-user.md` | `complete` |
| 2 | Grocery list (shared) | `apps/02-grocery-list-shared.md` | `complete` |
| 3 | Meditation timer | `apps/03-meditation-timer-single-user.md` | `complete` |
| 4 | Static info page | `apps/04-static-info-page.md` | `complete` |
| 5 | Bluesky feed viewer | `apps/05-bluesky-feed-viewer.md` | `complete` |
| 6 | Public reviews board | `apps/06-reviews-board.md` | `complete` |
| 7 | Habit tracker (Inlay streak-calendar) | `apps/07-habit-tracker.md` | `complete` |
| 8 | IRL-interests calendar | `apps/08-interests-calendar.md` | `complete` |
| 9 | Media ratings + recommendations | `apps/09-media-ratings.md` | `complete` |
| 10 | Audience-split profile | `apps/10-audience-split-profile.md` | `complete` |
| 11 | Multi-page personal site | `apps/11-personal-site.md` | `complete` |
| 12 | Guided walkthrough / slideshow | `apps/12-guided-walkthrough.md` | `complete` |
| 13 | Product landing microsite (direct cross-links) | `apps/13-landing-cross-links.md` | `complete` |
| 14 | AI flashcard deck (generated origin) | `apps/14-ai-flashcard-deck.md` | `complete` |
| 15 | Community cookbook (community origin) | `apps/15-community-cookbook.md` | `complete` |
| 16 | Notes-to-flashcards (origin corpus) | `apps/16-notes-to-flashcards.md` | `complete` |
| 17 | Forked recipe with attribution (per-record provenance) | `apps/17-recipe-fork-attribution.md` | `complete` |
| 18 | Re-syncing seeded calendar + conflict review | `apps/18-calendar-resync.md` | `complete` |
| 19 | Event watch with notifications | `apps/19-event-watch-notify.md` | `out-of-scope` (DQ-44) |
| 20 | Tabbed home hub (composite / slot contract) | `apps/20-tabbed-home-hub.md` | `complete` |
| 21 | Feed viewer built as two components, then merged (OQ-flow-4 merge sliver) | `apps/21-feed-viewer-component-merge.md` | `complete` |
| 22 | "If you like…" social recommendation catalog (first **driven** app — C4 step 4 done-gate) | `apps/22-if-you-like.md` | `complete` (emitted 2026-08-28 on the post-DQ-67 engine; coverage entered) |
| 24 | "Demand" board — the first idea-list app (roadmap B); two driven sessions, the second expected to wall on a value-list edit | `apps/24-demand-sites.md` (idea: `ideas/24-demand-sites.md`) | `blocked` (DQ-68 ruled 2026-08-30; re-driven, walled at step 130 on the merge count → **DQ-71**) |
| 25 | Mental-health community — public, divisions by concern, resources + ideas + "this helped me", default division (roadmap B; from the split of one raw note with #26) | `apps/25-mental-health-community.md` (idea: `ideas/25-mental-health-community.md`) | `blocked` (agreed and driven 2026-08-29; walled at step 47 on the two-type feed → **DQ-69**) |

## Next up

Any example whose prereqs are `complete` and which is not gated is **runnable**; a run that
blocks is still useful.

**DQ-68 is ruled and propagated; one prepared Red awaits ruling, plus two smaller queued
items.** **DQ-68** (#24's "asks aimed at my requests") was ruled 2026-08-30, option 1: a scope's
`in` may name a collection with **no field**, meaning the caller's *records themselves* (absence
is the marker), with the reference-typing refusal on `by`. Propagated in full: `decisions.md`
entry; OQ9(a)'s first widening + OQ9(b)'s lean confirmed; T16 flow prose + update-log entry;
`schema/v0.md`; the four engine files copied from `trial/dq68-opt1` (`129f93b`; typecheck clean,
172/172 — uncommitted in `../appspec-wizard`, awaiting the user's commit); queue entry archived.
#24 re-drove the same day (old session → `sessions/archive/…dq68-wall.json`; 128 answers
replayed, floor-checked): the ratified scope answer accepted at step 129, then **walled at step
130 on the merge count** ("supporters of this request, plus of any request merged into it" —
parameter-relative, which no caller-relative scope can say) → **DQ-71**, queued per the ruling's
point 3. **Next action: the user rules DQ-69** (#25's division feed: an aggregation returns one
record type; this page needs two interleaved, a per-row count, and a field-value parameter) —
`under-review`: three options trialed (1 and 3 emitted; 2 walled at placement on the per-row
count), compared, and prepared with eight user-only questions (`notes/trials/dq-69/`) — then
DQ-70 (the `do-data` wire input; small, no trials) and DQ-71 (fresh; option trials wait until
the copied engine change is committed, since any #24 re-drive replays the ratified step-129 scope
answer — the dq68 trial worktrees also retire after that commit). Both apps stay `blocked`.
**Intake:** #26 (`apps/26-private-micro-communities.md`,
the first *group* Spaces app — now also carrying invites, moved out of #25; sequenced behind #23 or
in its place) and #27 (`apps/27-tech-to-sites.md`) are `draft proposal`, awaiting the one-guess-at-a-time
walkthrough that settled #25; #23 still awaits reaction. Shared surfaces are written only at
`/wrap-up`, gated by `scripts/check-queue-status.sh`. Roadmap D stays on the table.

A further example runs only if the user (re)opens an axis or poses a new forcing question —
e.g. a second composite (an accordion would run Green over the DQ-49 vocabulary), the dormant
`widgets[]` question, procedure `output`, or the DQ-7 curated-promotion pathway. Larger
unstarted directions are tracked in `notes/roadmap.md`. Run history lives in
`archive/slate-history.md`, `archive/status-log.md`, and `archive/queue-history.md`.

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
5. **If no Red remains** and the graph is a self-contained AppSpec → status `complete`;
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
   session: promote the conclusion into `notes/decisions.md` (adding its line to the index at the
   top), update `notes/open-questions.md`, and mark the queue entry `promoted`/`dropped`. Then
   move the resolved bodies to the archive — the queue entry verbatim to
   `archive/decisions-queue-resolved.md` and a resolved OQ's body to
   `archive/open-questions-resolved.md` — leaving each a one-line entry in its file's resolved
   index.
2. **Propagate into the schema/flow pair.** Reflect every newly-ratified decision in **both**
   `schema/v0.md` and `notes/wizard-flow.md`, then confirm `decisions.md` ⇄ schema ⇄ flow are in
   sync — the flow must not lag the decisions (that gap is what forced a hand-listed
   `wizard-flow.md` into a prior handoff note).
3. **Update the pointers.** Rewrite *Next up*'s current-action paragraph in place — the real next
   action, whatever blocks it named, kept short — and update any affected Slate index rows.
   *Next up* never accretes progress notes: run history belongs in `archive/status-log.md`
   (the frozen per-example rows are in `archive/slate-history.md`).
4. **Refresh the README.** Rewrite the Current-status section in place — current state and next
   action only, about a page, re-dated — and append this session's dated entry to the top of
   `archive/status-log.md`'s Session entries. The README never accretes dated entries; the status
   log is the history.
5. **Final gate.** Run `scripts/check-accretion.sh` — a FAIL means history is re-accreting on a
   resume surface; move the flagged content to `archive/` per its message before stopping. Run
   `scripts/check-queue-status.sh` — a DRIFT means a working session advanced an app whose Slate
   row is stale; fix the row (this step is the shared surfaces' only writer, `ideas/README.md`).
   Then confirm the README resume path + *Next up* alone reconstruct what a handoff note would say.
   If either fails, a step above is unfinished — complete it, or record the gap knowingly,
   before stopping.

## Coverage debt (what the slate must still demonstrate)

Tracked in full in `notes/coverage-matrix.md`; mirrored here as the queue's finish line. The
slate completes when every axis-value has ≥1 `complete` example behind it and each committed
combo (referenced computed engine `servedBy`+req-fanin — #9, DQ-26; navigate+multi-nav; know-led+dataless+zero-datatype;
hand-authored new-lexicon) has one. With #10 `complete` (`view:multi` ticked 2026-06-23) and #11 `complete`
(chrome `view:multi-nav` ticked 2026-06-23, menu branch), **every display axis box is covered.** DQ-37
ratified a three-subtype chrome vocabulary (`menu` / `forward-back` / `direct`); all three sub-axes are now
exercised — **menu (#11), forward-back (#12), direct (#13)** — so no authored-ahead nav subtype remains
unexercised; the nav family is complete down to every sub-axis. **No residual remains: A8 data-origin is
closed.** DQ-38 (2026-06-26) opened `origin.kind` to `seeded | generated | community` (schema-resolved); both
**`origin:generated`** (#14) and **`origin:community`** (#15) ran Green 2026-06-26 and entered coverage. A8 is
now closed-bottom (`manual`/`seeded`/`generated`/`community` all exercised) and there is **no residual coverage
debt** — every axis value and every committed combo has a `complete` example behind it. The two 2026-07
additions closed themselves out: the **`composite:slot-contract`** axis (opened by DQ-49, resolving OQ8) and the
`req:realization-implicit` gate mark (authored-ahead by DQ-47) were both ticked by **#20**'s completion run
(2026-07-04) — **the matrix stands at zero open debt.**
