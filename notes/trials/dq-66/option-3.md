# DQ-66 trial — option 3: a "revisit navigation" user event

Trial run 2026-08-26/27 in the throwaway worktree `../appspec-wizard-trials/dq66-opt3`
(branch `trial/dq66-opt3`, commit "trial: DQ-66 option 3"). Evidence for the ruling, not a
ruling; no comparison with the other options (not run here).

**The story from scratch.** The wizard asks about navigation ("here's a menu linking all
your pages — keep, change, or remove?") as soon as the app has two pages. In example #22
("If you like…", the six-catalog recommendation app) that moment arrived too early: saying
"clicking a catalog item opens that thing's own page" created six *detail* pages at once,
while the six *catalog* pages — the ones a menu actually needs to link — are only created
at the very end, in the placement pass. So the menu question fired over six detail pages
and nothing else, and because the wizard asks it once, ever, the original run could only
decline it or answer it wrongly. It declared a wall. Option 3 says: keep everything as it
is, but give the builder a door back — a deliberate "revisit navigation" action that
re-opens the same menu question later, once the real pages exist.

## 1. Option tried

Quoted from `notes/decisions-queue.md` (DQ-66, option 3):

> **Add an explicit late door — a `revisit-nav` user event** (the DQ-52 `revisit-fields`
> / DQ-60 `revisit-method` pattern): T10 declined mid-session stays declinable, and the
> builder re-opens navigation deliberately once the real views exist. Cost: one more
> out-of-loop event; the honesty rule (DQ-63) needs a story for when firing it is plausible.

**Literal reading taken.** A sixth out-of-loop user event, `revisit-nav`, with no payload.
Firing it puts the standard navigation question (template T10) back on the queue — the same
prompt, the same three kinds (menu / forward-back / direct), the same keep / customize /
decline arms, the same mutation — over whatever views exist at that moment. It is
*decline-then-revisit only*: the event is refused when a navigation component already exists
(revising an already-created menu would be revision machinery the flow deliberately lacks —
the cost the entry attributes to option 2, not to this one) and when fewer than two views
exist (the question would have nothing to link). Like every user event it is chainless
(belongs to no answer's chain) and takes no cuts: questions already queued are asked first.

**Alternatives not tried** (each a different reading of "re-opens navigation"):
- letting the event **replace** an existing navigation component (delete-and-re-ask) — the
  literal text says "declined … stays declinable", so the trial refuses that case;
- a **payloaded** event naming the views to link (a forward-reference-free shortcut) — the
  DQ-52/DQ-60 events carry only a target id, and T10 has none, so no payload;
- a **wizard-led nudge** at the end of the placement pass ("you declined navigation earlier
  — revisit it now?") — the DQ-52 posture is no wizard-led interruption, and the entry
  calls it a *user* event;
- exempting T10 wholesale from the engine's stale-removal sweep (the `ROUTE_JUSTIFIED`
  list, where T9/T16 sit) instead of marking the one event-queued item — same behaviour
  for this trial; the item-level mark is the narrower change.

## 2. Change made

`git diff --stat` on the trial commit (session files excluded from the list; they are the
re-drive's output):

```
docs/driving.md                      |   3 +-   (event list gains revisit-nav)
docs/proposed-flow-DQ-66-option-3.md |  78 +    (the propagation draft, §7)
docs/replay-authoring.md             |   8 +    (idiom: "late navigation rides revisit-nav")
src/driver/driver.ts                 |   4 +-   (DriverEvent shape + dispatch)
src/engine/engine.test.ts            | 149 +    (four unit tests)
src/engine/engine.ts                 |  24 +    (revisitNav() + one import)
src/engine/replay.ts                 |   5 +-   (ReplayStep shape + dispatch)
sessions/trial-22.json, sessions/trial-22.appspec.json   (the re-drive, §4)
```

**Mechanism, in plain English.** The engine gains one method, `revisitNav()`, sitting
beside the existing `revisitFields()` and `revisitMethod()`. It checks that two or more
views exist and that no navigation component exists, then queues the navigation question
directly. Queuing directly (rather than through the normal trigger sweep) is what bypasses
the "asked once" ledger — the same trick the two earlier revisit events rely on: an event
the builder chose to fire always asks. One subtlety: after a decline, T10's own trigger
no longer fires (the ledger blocks it), and the engine's sweep normally *removes* a queued
question whose trigger has gone quiet. The queued item is therefore marked with the
existing item-level `routed` flag ("this item is justified by an explicit action, not by
the graph") so the sweep leaves it alone until it is asked. The replay harness and the
driver each learn the new event name so scripts and the CLI can fire it. The navigation
template itself is untouched.

**Ripple list — rules or templates touched beyond the one the option names:** none.
- Template T10 (`src/templates/t10-nav.ts`): unchanged — trigger, ledger, prompt, mutation.
- Worklist / dispatch (`src/engine/worklist.ts`): unchanged — no new invariant, no
  priority rule.
- Engine sweep: no rule change; the event's item uses the *existing* `routed` exemption
  (the one DQ-58(b) introduced for the species-B T11). Without that mark the option does
  not work — the first sync after firing the event would drop the item. That is the one
  place the option leans on machinery beyond "add an event".
- Plumbing every event needs: `replay.ts` and `driver.ts` shapes. The CLI needed nothing.
- Emission, the T19 gate, T20 placement: unchanged — the new nav component lands
  realized-but-unplaced exactly as a first-firing T10 component does, and T20 re-fires
  for it as documented.

## 3. Typecheck / tests

- `npm run typecheck`: clean.
- `npm test`: **160 passed, 0 failed** (baseline 156 + 4 new engine unit tests). Every
  replay (#1–#21) passes unchanged — expected, since no existing rule moved. The four new
  tests cover: the full decline → place → revisit → menu → nav-placement → emit path on a
  reduced two-catalog copy of #22's wall state; decline-again-and-revisit-again; the
  event's item surviving the sweep while placement questions are still pending (and taking
  no cuts); the two refusals (nav already exists; fewer than two views).

## 4. Re-drive

**Outcome: `emitted`.** Session: `../appspec-wizard-trials/dq66-opt3/sessions/trial-22.json`
(307 transcript steps: 301 questions answered, 5 events, 1 rejected answer); document:
`sessions/trial-22.appspec.json` — 4 answers, 27 requirements, 13 data types, 12 methods,
28 components (one of them the menu), 13 views. Every answer was floor-checked before it
was given (the `drive.sh` discipline, in a small Python wrapper); no answer was given to a
floor that had not been read.

**Round 1 (replayed verbatim).** The original transcript's 104 answers were replayed
unchanged and reached exactly the original wall's floor: T10 over the six detail views,
with the six placement questions pending behind it. Under option 3 the honest answer there
is **decline** (a menu between parameterized detail pages is meaningless, and declining is
no longer final). The placement pass then minted the six catalog views. — While here, the
transcript explains *why* T10 jumped ahead of placement, which the DQ entry attributes to
"trigger order": the six placement items are chainless (T20 is a global template, so its
items carry no answer tag), while T10 inherited the intent's chain tag `a1`; the DQ-50
dispatch rule prefers items of the chain in progress, so the tagged T10 beat the untagged
placements regardless of queue position. That is a fact about option 1's territory, noted
here because the trial surfaced it.

**Round 2 — create a missing thing** (never reached before): one intent broken down into
six do-data requirements, each attached to its existing thing type, six `form` components
placed beside their catalogs (see the co-spec gaps). Clean.

**Round 3 — follows + the Bluesky import** (never reached; *pressure point 2*): a Follow
type (`person: text`, single-writer collection), three requirements (add/remove a follow,
import from Bluesky, see my follows), three components — a list, a form, and an `open`
realization for the import picker ("browse my Bluesky follows, pick all or some, copy them
in"). At the origin question (T17) for the Follow type the co-spec's worry was that
neither `seeded` nor `community` fits a one-time selective copy. As presented, T17's own
prompt distinguishes "a one-time import" from re-pulling *inside* the seeded kind, and the
schema defines `seeded` as records "COPIED into an editable owned collection" — the
co-spec's "the import is a copy" verbatim. Answered `seeded`, source
`app.bsky.graph.follow`, no refresh (= once), no per-record provenance, no conflict rule.
**Not a wall**; the co-spec's gloss of seeded ("subscribe to a stream") was narrower than
the flow's. Selectivity ("all or a chosen subset") lives on the picker component, not the
origin. One rejection here: a single T15 answer forming the list and the form both over the
same requirement was refused by the DQ-64 no-overlap rule; the catalog's documented remedy
(form the components on separate T15 seats) worked and the session was restored exactly.

**Round 4 — the recommendations** (never reached; *pressure point 1*): twelve
requirements (per kind: see recommendations from people I follow; add one), six
recommendation types (`ifYouLike` / `youMightLike` references to the same kind, optional
`note`), six aggregation methods, twelve components placed on the six detail views. At the
method question (T16) the co-spec asked whether the vocabulary can say "filter by
authorship ∈ my Follow collection". As presented, T16 offers: name, kind, served
("an aggregation across everyone, or a derivation"), what it returns, its caller
parameter, and the engine — **no lens or filter slot**; the corpus slot (`derivesFrom`) is
computed-only per the flow. Answered `served: appview`, input = the thing, returns the
recommendation list, with the follows lens carried **in the description only**. Not
declared a wall — a legal answer expressing the operation at the spec's altitude exists
(the meta-pattern: a method declares its I/O shape; the merge and the follow-set match are
implementation) — but the finding for the user is that the **Follow-type dependency is
prose-only** on an aggregation. Whether that is acceptable, or its own DQ, is a ruling, not
a driving call. The alternative (calling it `computed` with `derivesFrom: [dt-follow, …]`,
#9's shape) was rejected as dishonest: a filter derives nothing, and it would drop the
cross-repo aggregation marker.

**The revisit (step 304).** With everything else expressed and the engine quiescent, the
event fired: `{"event":"revisit-nav"}` — accepted. T10 came back on the floor, chainless,
over all 13 views. As presented:

> **Navigation sub-flow: chrome navigation over the views** — "Here's a menu linking all
> your views — keep it, change it, or remove it? (Kinds: a menu, forward/back paging, or
> direct view-to-view links.)" — choices: `menu (max 1)`, `forward-back (max 1)`,
> `direct (multiple)`; pending: none.

Answered with the customize arm: a menu of the seven top-level pages (six catalogs +
follows), landing on movies. The nav component landed unplaced; T20 re-fired for it and
its answer placed the menu on every view. `request-generation` surfaced no gate items;
`finish` emitted. **No new wall.**

**Co-spec gaps hit** (nothing invented; each answered the least-committal way and flagged):
1. *Where the create form sits.* The co-spec says "search/browse first, create only when
   missing" but names no page; placed beside each catalog. An interpretation, not a gap
   that blocked.
2. *The thing's own info on its detail page.* The co-spec's requirement list has no "see
   this thing's details" read; the detail views hold only the recommendations list and
   the add form. If a display component is wanted there, it is a missing requirement.
3. *Clicking a recommendation.* Does "you might also like Y" navigate to Y's page? Not
   settled; answered "nothing" at the drill-down question for the six recommendation lists.
4. *Menu placement and landing page.* The menu config's default is visible-on-every-view,
   so the component was placed on all 13 views; landing = movies (the co-spec's kind
   order). Neither is settled by the co-spec.
5. *`person` as plain text.* The data sketch says `<identity — handle/DID>`; the field
   menu has no identity kind. Fixture #9 models the followed DID as `text`; followed that.
6. *The follows lens in prose* (pressure point 1, above).

## 5. What a real builder would see

- **At the first navigation question** (mid-session, six detail pages only): the same
  screen as before — "here's a menu linking all your views", listing six detail pages.
  Under option 3 the *right* move is "remove it", and the difference from today is
  invisible at that screen: nothing says "you can come back to this". The legibility gap
  moves from the flow into the prompt — the question would need a line like "remove it for
  now — you can revisit navigation once your pages exist", or the builder decides they have
  lost navigation for good (the original run's finding 4: silent breakage).
- **A new affordance** the builder must know to use: "revisit navigation", alongside "new
  line of thought", "revisit a type's fields", "revisit a method", "combine components".
  The wizard never nudges toward it. A builder who declined a menu of six detail pages has a
  plausible reason to come back ("now that the catalog pages exist, let me add the menu") —
  the DQ-63 honesty story holds — but only if the affordance is visible when the thought
  occurs.
- **At the re-fired question:** the default "a menu linking all your views" now proposes
  *thirteen* items, six of them parameterized detail pages that cannot sit in a menu. The
  builder must customize down to seven. The early firing is made harmless, but the default's
  shape in a drill-down app is still wrong (a separate matter from this option).
- **Then a placement question for the menu** re-supplies every page's full component list
  — thirteen pages' worth in one answer under the defer-placement idiom. Heavy, and not new
  to this option (#11 shows the same re-supply), but at #22's scale it is the longest single
  answer in the session.
- **The timing burden is the builder's.** The event must fire *after* the last top-level
  page exists, or the menu misses pages — and under the literal reading it cannot be fired
  again once a menu exists. In #22 that was fine (round 4 added only detail pages), but an
  app that adds a new top-level page in a later round would be left with a stale menu and
  **no door at all** — the exact situation this option was meant to end, one round later.
  A builder who knows nothing of the flow would not anticipate this.

## 6. Consultations

Beyond `driving.md` and the answer-shape catalog (free), per the allowed-but-logged rule.
Round 1 was replayed verbatim, so its consultations are the original run's (see #22's log).

1. **Before driving (implementation, not floor-driven):** T10's source, the engine's
   sync/sweep and event methods, the worklist dispatcher, the two existing revisit events'
   tests — needed to implement the option, and they also produced the chain-tag finding in
   §4.
2. **At T9 for the Follow type** (`person`) — T9's source for the field-type list, then
   fixture #9's `Follow.subject` (a DID as `text`). The prompt lists the types but says
   nothing about identities; a real builder would guess `text` or stall.
3. **At T17 for the Follow type** (pressure point 2) — T17's source ("manual additions
   remain allowed — mixed origin") and `schema/v0.md`'s origin block ("seeded = records
   COPIED into an editable owned collection"). Decisive for choosing `seeded` over
   `manual`; the T17 prompt's "one-time import" sub-choice would probably have sufficed on
   its own, but the co-spec's own gloss of seeded pointed the other way.
4. **Before T16 for the recommendation reads** (pressure point 1; floor was still round
   4's data modeling) — `notes/wizard-flow.md` T16 prose (`derivesFrom` is computed-only)
   and fixture #9's `getRecommendations` (computed over `[dt-follow, dt-rating]`). Decisive
   for *not* misusing `derivesFrom` on an aggregation; the T16 prompt as presented does not
   mention a corpus at all, so a real builder would never have reached the question.
5. **At the T15 rejection** (round 3) — the answer-shape catalog's DQ-64 paragraph (free)
   sufficed; no source read.
6. **At the re-fired T10 and the nav placement** — none beyond the catalog's T10/T20
   entries (free; #11's nav-reuse placement precedent is quoted there).

## 7. Propagation drafted

`../appspec-wizard-trials/dq66-opt3/docs/proposed-flow-DQ-66-option-3.md` — replacement
prose for `notes/wizard-flow.md`: T10's **Trigger** bullet and a new "Revisit navigation —
the sixth user event" bullet; one sentence each in T20's **Interplay** and T11's species-A
**Mutation**; the user-event enumeration; an OQ-flow-4 update paragraph; the update-log
entry. Also needed if ruled: a `notes/decisions.md` entry (the ruling + the DQ-63 honesty
story + what the event refuses); **no `schema/v0.md` change** (the nav component and its
config are untouched — the event creates the same node T10 always did); the engine's
`docs/replay-authoring.md` / `docs/driving.md` lines (drafted in the worktree); and, once
#22's document is a fixture, its replay's DQ-63 block would declare `revisit-nav ×1 —
precondition: after the last placement pass has minted every top-level view`.

## 8. Honest assessment of this trial's limits

- **One app, one path.** The event was exercised exactly once in a driven session (plus
  unit tests). Replays #11–#13 (the apps with navigation) never need it, so "does it
  disturb existing nav apps" is answered only by their unchanged passes, not by firing it
  there.
- **The refused case is untested against a real need.** "Nav already exists" is refused by
  the literal reading; §5's last point argues a later top-level page would strand the
  builder. This trial did not build such an app, so that is an argument, not evidence.
- **Round 1 was replayed, not re-driven.** Its answers were taken verbatim (so the trial
  starts from the same wall floor); the interpretive calls of the original run (external-id
  fields, aggregated reads) were inherited, not re-examined.
- **Pressure point 1 is a judgment call the user may overturn.** Reading T16 as answerable
  (prose lens) rather than a wall is what let the session reach the revisit at all; if the
  user reads it as `no-legal-answer`, the re-drive's outcome becomes "wall at T16, before
  navigation", and only the unit tests speak for the option.
- **Legibility is inferred, not observed.** No real builder saw these screens; §5 reasons
  from the prompts as presented.
- **The default's shape is out of scope.** The re-fired question still proposes a menu over
  every view including parameterized ones; this trial customized past it and did not test
  whether the default should exclude detail views (a different change).
- **Scale effects were driven by script.** Prepared payloads answered whichever floor
  appeared (every answer floor-verified); boredom at 301 questions is not measured, and a
  hand-driven builder might well exit before round 4.
