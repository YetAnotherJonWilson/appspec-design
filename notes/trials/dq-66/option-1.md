# DQ-66 — trial of option 1: placement precedes navigation

Trial branch `trial/dq66-opt1` in worktree `../appspec-wizard-trials/dq66-opt1` (commit
"trial: DQ-66 option 1"). Evidence for the ruling, not a ruling; no comparison with the
other options, which this trial did not run.

## 1. Option tried

The DQ-66 entry, option 1, verbatim:

> **Order the worklist so placement precedes navigation:** let the pending T20 (placement)
> items drain before a triggered T10 takes the floor. Cost: a global worklist-priority rule
> where today floor-taking is trigger-order; may ripple into other trigger-vs-queue races
> (the DQ-50 family).

**Literal reading taken.** A seventh dispatch invariant in the worklist, of the same shape
as the existing six: *while any T20 is pending, T10 is deferred*, whatever chain either item
belongs to. No template changes; T10 stays asked-once (its ledger untouched); T20 stays a
chainless global item.

**Alternatives not tried.** (a) Making T10 a chainless/global template so it competes with
the T20s in plain queued order — that would only reorder by enqueue sequence and would still
put T10 ahead of any T20 queued after it. (b) Moving the T10 trigger to "≥2 views *and* no
realized component unplaced" — a template-level rule rather than a dispatch rule; equivalent
in effect for #22 but it would make the trigger read graph state the flow doc assigns to
T20. (c) Any re-offer or late-door — those are options 2–4.

## 2. Change made

`git diff --stat` against the worktree base (engine code only; sessions and the draft
excluded):

```
src/engine/worklist.ts      | 16 ++++++++++++++--
src/engine/worklist.test.ts | 22 ++++++++++++++++++++++
```

**Mechanism, plainly.** The worklist decides which question is asked next. Today it prefers
questions that belong to the answer currently being worked through ("depth-first per
answer"). Placement questions (T20) belong to no answer — they are global — while the
navigation question (T10), when it is queued by a drill-down answer (T11), *does* carry the
answer's tag. So when the six drill-downs minted six detail views mid-chain, the tagged T10
beat the six untagged T20s even though every T20 had been queued earlier. That is the whole
mechanism of #22's wall: not trigger order, but the chain preference. The change adds one
deferral case: a T10 is ineligible while any T20 is pending. Deferrals are evaluated before
the chain preference, so the rule cuts across chains without touching them. T20 is never
deferred by anything, so no deadlock. (`src/engine/worklist.ts`, the `deferred()` switch,
plus the header's invariant list; two unit tests in `worklist.test.ts`.)

**Ripple list: none.** No other rule, template, engine sync step, or route needed touching.
Specifically not touched: `GLOBAL_TEMPLATES` (T20 stays global), T10's trigger and ledger,
T11's `queues`, T20's `queues: ["T10"]`, the stale-removal sweep. The "may ripple into other
trigger-vs-queue races" cost the entry names did not materialize in the suite (§3) — but
see §8 for what the suite cannot show.

## 3. Typecheck / tests

- `npm run typecheck`: clean.
- `npm test`: **158 passed / 0 failed** (baseline 156; the 2 new tests are the invariant-7
  unit tests). No replay changed its question order.
- Why no replay moved: in every drill-down fixture (#3, #6, #9) the *second* view only ever
  appeared at the final placement pass, so T10 was already behind the T20s; in every chrome-
  nav fixture (#11, #12, #13) T10 was queued by the last T20's own `queues` list with no T20
  left pending. The invariant only bites in the state #22 was the first to reach.

## 4. Re-drive

**Outcome: `wall: no-legal-answer` at T16 — a *new* wall (the co-spec's anticipated
pressure point 1), reached three rounds past the DQ-66 wall.** Session file:
`../appspec-wizard-trials/dq66-opt1/sessions/trial-22.json` (270 steps).

**The DQ-66 spot itself.** All 104 original answers replayed unchanged with the floor checked
before each. Where the original walled (step 105, T10 on the floor with six pending T20s
behind it), the floor was instead **T20 / c-movie-catalog**. The six placement questions were
answered one catalog page per kind (`v-movies` … `v-authors`); then T10 fired over **12 views**
(6 catalog + 6 detail), was answered `customize` with a six-item menu over the catalog pages
only; then the nav component's own placement question (`T20 / c-nav`) placed the menu on all
12 views. Round 1 went quiescent with `readyToFinish: true`. The pending queue at the moment
T10 fired was empty — nothing else was displaced or reordered.

**Rounds reached beyond the original run.**
- Round 2, create a missing thing (a2): do-data broken down per kind, six forms, each placed
  on its kind's catalog page. Quiescent, clean.
- Round 3, follows + Bluesky import (a3): fan-out (do-data + read) into three requirements
  (see who I follow / add or remove a follow / import from Bluesky); one new type `Follow`
  (`person: text!`, single-writer, origin `seeded` from "Bluesky follow list", one-time —
  no refresh, no provenance, no onConflict); list + form + an accepted-as-terminal `open`
  picker for the selective import; one follows page. **Pressure point 2 did not wall:** the
  T17 prompt's own "or is it a one-time import?" arm plus T17's source note that a seeded
  origin "only populates" and hand additions stay allowed made `seeded`-once an honest fit;
  selectivity lives in the open picker, not the origin. Quiescent, clean.
- Round 4, the follows-filtered recommendation lens (a4): fan-out into 12 requirements (six
  reads, six do-data), six `X recommendation` types (`ifYouLike: ref X!`, `youMightLike: ref
  X!`, `note: text?`, single-writer, manual), reads declared "gathered across everyone".
  **Walled at the first T16** (`r-movie-recs`).

**The wall's `need`, verbatim** (floor as presented: T16, target `r-movie-recs`, prompt "Is
this an existing query of this app, or a new one? If new: name it, its kind, how it is
served (an aggregation across everyone, or a derivation), what it returns, and its caller
parameter if any. Default engine: the app's own — or pick a published engine by DID.";
choices `getMovies … getAuthors, new, query, procedure, served: appview / computed / unset`):

> The read on the floor is 'on a movie's page, see the movie recommendations for it written
> by people I follow' — the co-spec's only recommendations lens (decision 3: there is no
> everyone's-recommendations view; the follows restriction is the reading lens itself).
> T16's vocabulary as presented offers: name, kind, served (an aggregation across everyone /
> a derivation), returns, and one caller parameter. The caller parameter can carry the thing
> on the page (input: dt-movie, the #6 DQ-23 shape). Nothing can carry 'authored by someone
> in the reader's own Follow records': under served:appview there is no slot naming
> dt-follow at all (the engine keeps derivesFrom only for served:computed), so an appview
> answer declares exactly the everyone's-recommendations read the co-spec says does not
> exist; under served:computed, derivesFrom:[dt-follow, dt-movie-recommendation] can name
> the corpora, but that species is defined as deriving values present in no source record,
> while this lens returns existing Recommendation records selected by author — a filter, not
> a derivation — and the T6 serving answer already given for these six reads is 'gathered
> across everyone' (aggregated), which routed the appview species. Free-text description is
> prose, not a declaration. No filter / authorship-in-collection construct exists in T16 or
> the methods schema. This is the co-spec's anticipated pressure point 1, reached only
> because the DQ-66 option-1 ordering carried the session past the navigation wall; it
> applies identically to all six per-kind recommendation reads.

This wall is **not** DQ-66 territory; it needs its own queue entry (the summarizer's or the
user's call — this trial did not write one).

**The DQ-66 "never re-fires" half, observed as a state.** After round 3 the document had 13
views and was quiescent with **no T10 pending and no door**: the follows page
(`v-follows`) is outside the six-item menu, and T10's asked-ledger stands. Option 1 resolves
the *fires-too-early* half of DQ-66 and leaves the *never re-fires* half exactly as it was.
Under this option a page added by a later intent can only join the menu if the builder
expressed that intent before the first placement pass drained.

**Probe (not the driven outcome).** To test option 1's own mechanics past the T16 wall, a
copy of the pre-wall session was driven on with the computed reading the wall rejected
(`sessions/trial-22-probe.json`, clearly labeled in its method descriptions; emitted
`sessions/trial-22-probe.appspec.json`). It reached quiescence at 312 steps — 27
requirements, 13 types, 12 methods, 28 components, 13 views — `request-generation` surfaced
**no gate items**, and `finish` **emitted**. Two things that shows: the 13-view / 6-item-menu
document is a legal emitted state, and the T19 gate says nothing about a view that no
navigation reaches.

**Co-spec gaps and readings taken** (none blocked a round; each is a driver reading, flagged):
- Six catalog *pages* (one per kind) rather than the T20 default of one page holding all six
  lists — read from decision 1 ("each its own catalog"); the co-spec's views sketch is
  marked orientation-only.
- Menu landing view: unsettled — omitted (defaults to the first item). Menu on every view
  (including detail pages): the inherited "every view gets the menu" default; the co-spec
  says only that catalogs are reached by menu.
- Create-a-thing forms placed on the catalog pages — read from decision 5's "search/browse
  first, create only when missing"; the co-spec never says where the affordance lives.
- `Follow.person` typed `text`: the field-type list offers no identity / handle / DID kind
  (text, number, yes-no, date, enum, file/media, list-of, external-catalog reference,
  reference-to-type). The co-spec's `<identity — handle/DID>` is a description, not a type.
  A vocabulary finding, not a wall: nothing the co-spec demands is lost.
- Clicking a recommendation in the recommendations list: co-spec silent; answered "nothing"
  (probe only).
- How the follows page is reached: the co-spec's sketch names it but not its access path; under
  option 1 it cannot join the menu regardless.

## 5. What a real builder would see

- **At the DQ-66 spot:** after the sixth drill-down answer, six placement questions arrive
  ("One page holds everything so far — keep it that way, rename it, or split…"), one per
  catalog list, *then* the navigation question. The order now reads naturally: place the
  pages, then link them. But the T20 prompt's "one page holds everything so far" proposes a
  single page with all six catalogs on it; a builder who wants six pages must say "split" six
  times, re-supplying view ids by hand.
- **At T10:** the proposed default is a **12-item menu** — the six catalogs plus six detail
  pages that hold nothing yet, with names like "movie detail — the movie's info and its
  recommendations from people I follow". The builder must recognize that detail pages do not
  belong in a menu and trim to six. Nothing in the prompt says which views are parameterized.
- **After T10:** one more placement question, for the menu itself, whose answer must
  re-supply every existing view's full component list (12 views) — the #11 nav-reuse idiom,
  heavy at this scale.
- **In a later round:** a new page (follows) appears and **no navigation question comes
  back**; the generation gate is silent; the document emits. A builder who knew nothing of
  the flow would not know that the *order in which they voiced their intents* decided the
  menu's contents, nor that the follows page is unreachable. This is the original run's
  legibility note ("silent breakage") surviving option 1 unchanged for late pages.
- **What improved:** a builder who states all page-bearing intents before the first
  placement pass (or who answers the intake re-offers with the next intent instead of
  exiting — the DQ-61 defer idiom) gets a correct menu with no special knowledge.

## 6. Consultations (allowed, but logged)

Beyond `driving.md` and the answer-shape catalog:

1. **Before implementing (method step 1, not floor-driven):** the DQ-66 entry; `worklist.ts`,
   `engine.ts` (sync/provenance), `t10-nav.ts`, `t20-views.ts`, `t11-parameterizes.ts`;
   `wizard-flow.md` *Two layers*, T10, T20; replay scripts #3/#6/#9/#11/#12/#13 (to explain
   why no replay moved).
2. **Round 3, at T3 (a3):** `t3-classify.ts` fan-out arm — same spot as the original run's
   consultation 1; the prompt's "(both — …)" choice does not say which two cells it yields.
3. **Round 3, at T9 for `dt-follow`:** replay #9 for a Follow-field precedent — found it was
   an `already-on-network` live read (DQ-27's other fork), so no precedent; chose `text`.
   Legibility finding: no identity kind is offered.
4. **Round 3, at T17 for `dt-follow`:** `t17-origin.ts` header ("origin only populates them,
   and manual additions remain allowed (mixed origin)") — decisive for judging `seeded`-once
   an honest fit for a copy that also admits hand-added follows. The prompt as presented
   does not say a seeded type may also be added to by hand.
5. **Round 4, at T16 (`r-movie-recs`):** `t16-method.ts` (derivesFrom kept only under
   `computed`; the aggregation-vs-derivation line), `schema/v0.md` methods `derivesFrom`,
   and #9's `m-get-recommendations` shape — decisive for declaring the wall rather than
   answering `computed`.

## 7. Propagation drafted

`../appspec-wizard-trials/dq66-opt1/docs/proposed-flow-DQ-66-option-1.md`. It replaces, in
`notes/wizard-flow.md`: the *Two layers* invariant list (six → seven, one new bullet), T10's
**Trigger** bullet, one sentence of T20's **Interplay** bullet, and one clause of T11's
trailing note. Also needed if ratified: a `decisions.md` entry that records T10 as still
asked-once (the second half of DQ-66 left open or split off), and a one-line note in
`docs/replay-authoring.md`'s T10 shape. `schema/v0.md`: nothing — the option changes
dispatch order, not document shape.

## 8. Honest assessment of this trial's limits

- **The suite has no fixture where the invariant bites**, so "no replay broke" is weak
  evidence: it shows the rule is inert on the 19 replays, not that it is right. The one
  driven app is the only exercise, and it is the app the rule was shaped on.
- **Other trigger-vs-queue races were not probed.** The entry's cost — "may ripple into other
  … races (the DQ-50 family)" — could only be checked by construction (a session where a
  chain-tagged item is starved behind a long run of global T20s from *another* intent). Not
  built. Note that under this rule a T10 can be deferred by T20s that belong to a later
  intent's components — a page added in round 5 would delay a T10 queued in round 4 — which
  is arguably the desired behaviour, but no session exercised it.
- **The re-drive's later rounds are one driver's readings** of an orientation-only co-spec
  (the six readings in §4); a different driver could reasonably form one page of six lists
  (T20's own default), which would change how many views T10 sees but not the ordering
  finding.
- **The probe is not evidence about the app**, only about the engine's mechanics past the
  wall; its six methods carry a reading the honest session refused.
- **Emission was reached only in the probe**, so the driven session tested option 1 through
  T10 and its placement aftershock, three quiescences, and one late-page state — not
  through the T19 gate. The probe covered the gate.
- The driver session count (270 steps, ~1 s each) says nothing about the option; the
  repetition cost is decision 1's, as the co-spec anticipated.
