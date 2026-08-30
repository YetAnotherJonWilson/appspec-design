# DQ-71 trial — option 2: link-following stays prose

Trialist report, 2026-08-30. Worktree `../appspec-wizard-trials/dq71-opt2`, branch
`trial/dq71-opt2`, commit `55b8fb1` (based on main `84ed98a`, which carries the ratified
DQ-68 records-themselves scope). App re-driven: example #24, the "Demand" board.

**The story in one paragraph.** On the Demand board, people post *requests* and others *join*
them to show demand. Two similar requests can be merged: the smaller request's owner sets a
link (`mergedInto`) pointing at the surviving one, and the surviving request's page is then
supposed to count the merged request's supporters too — demand doesn't vanish when duplicates
consolidate. The query behind that count has to gather Support records for the request on the
page *plus* for any request whose merge link points at it — it follows one reference link
outward from the query's parameter. The wizard's method question has no vocabulary for
"follow a link from the selected record", and the previous run stopped there (a declared
wall — that wall is DQ-71). This trial tried option 2: don't grow the vocabulary. The
follow-the-link rule is written into the method's free-text *description*, the query is
declared as an ordinary gather-from-everyone aggregation taking the request as its parameter,
and the run proceeds. It did proceed — all the way to the app's first-ever emission.

## 1. Option tried

The entry, verbatim (`notes/decisions-queue.md`, DQ-71, option 2):

> **Link-following stays prose.** The merge-follow lives in the method's `description`;
> the query is an ordinary unscoped `appview` aggregation with `input: dt-request`. No
> engine change; the run proceeds. Costs: the map understates the query (DQ-44's
> "honest plumbing, dishonest map"); a generator cannot build the join from the
> document. Unlike #22's follows lens and #24's asks read, this lens is a *count on a
> page*, not the product's only way to see a record class — whether that difference
> licenses prose is the user's call.

**The literal reading taken.**

- A **new** method is authored (option 3 is the bind-existing variant, so option 2's "the
  query" is a fresh `methods[]` node): `served:"appview"`, no `scope`, `input:
  {dataTypeId: dt-request}`, `returns: {dataTypeId: dt-support, list: true}`, and the
  defining rule — keep supports whose request is the given request, **or** is a request
  whose `mergedInto` points at the given request — stated only in `description`.
- "No engine change" was read as **no behavioral change**: no slot, no typing, no refusal,
  no answer shape. The payload above was already legal on main. I did make one
  *presentation* change (below): a sentence in T16's guidance licensing the prose home, so
  the option exists at the screen and not only in the trialist's head — without it, an
  honest driver re-reading the question would wall again for exactly the original reason
  ("no presented option expresses it; writing it into the description carries the defining
  lens outside the vocabulary").

**Alternatives not tried** (within the option as written): the strictly-zero-diff variant
(change nothing, treat the ruling itself as the license — viable, since the engine accepts
the payload as-is; the difference is only whether a builder at the screen is told);
revising `getSupporters`'s description instead of authoring a new method (no door exists —
T16's fill arm sets `input` only); putting the merge rule in the *requirement's*
description alone and binding `getSupporters` (that is option 3).

## 2. Change made

`git diff --stat` on the branch (excluding the session artifacts and this trial's helper):

```
docs/proposed-flow-DQ-71-option-2.md |  67 +   (the propagation draft, § 7)
sessions/drive-trial-opt2.sh         |  16 +   (floor-check helper, drive.sh's discipline)
sessions/trial-24.appspec.json       | 690 +   (the emitted document)
sessions/trial-24.json               | 6110 +  (the trial session)
src/templates/t16-method.ts          |  3 ±    (the whole engine footprint)
```

**Mechanism, plain English.** The only source change is wording in the method question's
template: one sentence appended to T16's `guidance` — *"A corpus rule relative to the
parameter itself — e.g. the collection also follows a reference link from the selected
record (supporters of this request, plus of any request merged into it) — has no slot:
state it in the method's description; the description is the query's contract for whoever
builds the engine."* — plus one TRIAL entry in the template's `notes[]` recording the
policy. Nothing in the engine's typing, refusals, dispatch, or emission changed; the
option-2 answer was already accepted by the code on main.

**Ripple list: empty.** No other rule, template, type, or test had to be touched. (This is
itself the finding: option 2's implementation cost is one sentence. Its costs live in the
emitted document, § 4/5.)

## 3. Typecheck / tests

- `npm run typecheck` — clean, before and after the change.
- `npm test` — **172/172 passed**, before and after. **No failing replays**: the change is
  presentation prose no replay asserts, so no replay encodes the old rule and nothing
  unrelated broke.

## 4. Re-drive

**Outcome: `emitted`** — example #24's first emission. Session file (in the worktree):
`sessions/trial-24.json` (160 transcript entries: 156 questions, 4 events, 0 rejected
payloads); emitted document `sessions/trial-24.appspec.json`.

- **Steps 1–129** replayed from the canonical `sessions/24-demand-sites.json` via the
  generic floor-check harness (`sessions/replay-from-transcript.ts`) — floor matched at
  every step, every answer accepted, stopping before the original wall entry.
- **Step 130 (T16 / r12 — the DQ-71 wall spot):** the option-2 answer accepted in one
  try — `getSupportersAcrossMerges`, `kind:"query"`, `served:"appview"`, `input:
  dt-request`, `returns: dt-support` list, no scope, and the description: *"The Support
  records across everyone's repos for the given request AND for any request merged into
  it: keep supports whose request is the given request, or is a request whose mergedInto
  points at the given request (one reference hop, per DQ-71 option 2 this corpus rule
  lives here in prose). Existing records collected as they are — nothing is derived; the
  page shows the combined count and list."*
- **Steps 131–139 (round 3's remainder, never before reached):** T2 exit → T15 targeting
  r10, answered with two new groups (`c-ask-form` on the request page, `c-asks` — asks
  aimed at my requests — on the my-requests page) and two **joins**: r11 (mark my request
  merged) into `c-my-requests`, r12 (the crossing count) into `c-supporters`. The joins
  re-opened both components' T12s (re-confirmed `list`), the two new components took
  `form`/`list`, `c-asks`'s drill-down was declined, and the round's last T20 placed the
  ask form on the request page and the asks list on my-requests.
- **Steps 140–159 (round 4, never before reached):** `new-line-of-thought` → a4 = *"The
  app remembers which kind I want to see first."* → one do-data requirement r14 → new
  singleton `Settings` type with `defaultKind:enum(performer|app|product)!` (single-writer,
  manual) → T15 with the **wire arm** (`wire:{inputComponentId:"c-settings-form"}`) → T12
  `form` → the species-B T11 answered `{species:"input-to-read",
  readComponentId:"c-board"}` → **accepted**, writing `c-settings-form.parameterizes =
  "c-board"` → T20 minted the `settings` view → the T10 re-offer proposed the current menu
  with settings appended; `keep-default` taken.
  **DQ-70 noted, not resolved:** the wire's input end here is a `do-data` form, which the
  flow prose (DQ-62) says should be a `do-ui` input; the engine **on main accepts it and
  writes the edge**, reproducing exactly the engine-vs-prose mismatch DQ-70 records. I
  followed the engine as it stands, per the brief.
- **Step 160:** `request-generation` — the gate surfaced **zero items** (clean graph) —
  then `finish` → emitted.

**No new wall.** Nothing to quote; the original wall's `need` is in the canonical session
and the co-spec's run record.

**Pressure points reached vs not:** pressure point 1 (the merge-crossing count) — cleared
under this option, as prose; pressure point 3's second half (the default-kind
`parameterizes` edge) — reached and drawn, via the wire arm (with the DQ-70 caveat);
pressure point 6 (session two, the value-list edit) — **not attempted** (a separate
session with its own expected wall, orthogonal to DQ-71; the emitted appspec now makes it
runnable). Everything else was already settled in the replayed stretch.

**Emitted document, the counts:** 4 answers, 14 requirements, 6 data types, **5 methods**,
12 components, 4 views, a 3-item menu, one `parameterizes` edge.

**What the document looks like at the option's spot — the trial's stated value.**
`c-supporters` (the request page's supporters list) now carries **two methods of identical
declared signature**: `m-get-supporters` (r4's, "the Support records pointing at the given
request") and `m-get-supporters-across-merges` (r12's) — both `appview` queries, both
`input: dt-request`, both returning a `dt-support` list, distinguishable **only by their
descriptions**. The narrow one's description is now false at the product level (the page's
real count is the crossing one), and no door exists to revise or retire it — T16's fill
arm is input-only, and there is no method-removal event. A reader of the document cannot
tell which of the two the list actually calls; a generator diffing the two maps sees no
difference at all. Also observed: the new method's `input` produced **no fresh T11** — the
request-page parameter still rides the board's drill-down implicitly, so the crossing
method's wiring is exactly as visible (and as invisible) as `getSupporters`'s.

**Co-spec gaps / interpretive readings (recorded, not invented):**

1. **Where "mark my request merged" (r11) lives** — joined into the `c-my-requests` list,
   by the parallel of the first run's interpretive reading 4 (mark-fulfilled lives there);
   the co-spec names no page for the merge control.
2. **The crossing count is the same component as the supporters list** — read from
   decisions 4 + 6 ("the request page shows the count and the list"; "counts its
   supporters toward the absorbing request"): one list, one count, so r12 joins
   `c-supporters` rather than forming a second supporters block. The alternative (its own
   component) was not tried; it would have avoided the two-method redundancy above at the
   price of a duplicate list on the page.
3. **The asks list does not drill down** — the co-spec says the owner "acts by hand"
   (by marking merged / granting, via existing controls); declined.
4. **The menu lists settings** — the co-spec's decision 8 names the settings view but not
   its menu entry; the wizard's re-offer proposal (current menu + settings appended) was
   taken as `keep-default`.
5. **a4 is one do-data requirement** — "the app remembers which kind I want to see first"
   became *set my default kind* (do-data, singleton), with the board-opens-on-it half
   carried by the `parameterizes` wire, not a second requirement; this follows the
   co-spec's own provisional sketch ("set default kind (do-data, singleton)").
6. **Method name and description prose** are driver-supplied (driving.md: ids and wording
   are the driver's), the description built from the co-spec's decision 6 and the wall's
   own statement of the rule.

## 5. What a real builder would see

**At the screen: almost nothing changes.** No question re-fires, moves, or gains a
choice. The one visible difference is a sentence in the method question's guidance saying
that a follow-the-link corpus rule goes in the description box. A builder who knew nothing
of the flow would very likely have done that anyway — free text is the path of least
resistance; the wall existed only because the driving discipline refuses to carry a
query's defining lens in prose without a license. Option 2 makes the license explicit, so
the screen and the discipline now agree.

**The illegibility lands downstream, not at the screen.** The builder finishes happy; the
person who inherits the cost is whoever reads the emitted document — a generator, an
engine implementer, or the builder themselves later: two same-shaped supporter queries on
one component, told apart only by prose; the join buildable only by a human reading
English; the superseded method's stale description permanent. One further screen-level
cost surfaces later in the *same session*: every subsequent method question's
bind-existing list offers both `getSupporters` and `getSupportersAcrossMerges` forever —
a standing trap for a future read that innocently binds the narrow one.

**Small positive legibility notes from the fresh stretch:** the T10 re-offer's prompt and
proposal (current menu with the new page appended) were exactly right and answerable
without any consultation; the T15 wire arm plus the species-B T11 expressed the
remembered-default wire in two natural answers. One dispatch-order surprise recurred
(T13 fires between a new type's first field and its enum values — the field loop
interruption the first run reported as finding 3); the floor-check discipline caught it.

## 6. Consultations

Free and unlogged per `driving.md`: `driving.md` itself, the answer-shape catalog
(`replay-authoring.md` § Answer shapes), the session files and transcripts, the co-spec
(including its two run records), and `drive.sh` / the generic replay harness.

Logged (all pre-driving grounding the brief itself mandates for a trialist — each is
still a spot a real builder would not have had):

1. **`src/templates/t16-method.ts`** — read to implement the option (locate the guidance
   string) and to confirm the option-2 payload is already legal (no refusal path touches
   an unscoped appview method with input). A real builder gets neither; but the accepting
   behavior is also externally observable, so nothing driving-critical came only from
   source.
2. **`src/engine/worklist.ts` header** — the DQ-50 dispatch policy, read per the brief;
   explained the T13-before-enum interleaving rather than my guessing at it.
3. **`src/templates/t15-group.ts`** — read while grounding; the joins/wire arms it
   documents are also in the free catalog, but the source's comment (a join clears
   realization so T12 re-fires) is why the re-confirmation T12s at steps 133–134 were
   expected rather than alarming.
4. **`notes/wizard-flow.md` § T16** and the **DQ-70/DQ-71 queue entries** — design-repo
   notes beyond the co-spec, read per the brief (the propagation draft and the DQ-70
   caveat depend on them).

No fixture and no other engine source was consulted; every driving answer past step 129
came from the co-spec, the question as presented, and the free material.

## 7. Propagation drafted

`docs/proposed-flow-DQ-71-option-2.md` in the worktree — ready-to-paste replacement prose
for `notes/wizard-flow.md` § T16 only (three touches: the heading's grounding
parenthetical; the `description` bullet, which becomes the declared home of
parameter-relative corpus rules; the scope bullet's closing "What the scope does **not**
say" sentence, which currently ends "queued as DQ-71" and would state the ruling and
quote the new guidance). No other template section changes.

Also needed outside wizard-flow.md, per the draft: a `notes/decisions.md` ruling entry
that speaks to **DQ-44** (this option accepts a *bounded* "honest plumbing, understated
map" reading for parameter-relative joins — the reading DQ-67 declined for
caller-relative scopes — and the boundary, a count on a page vs. the only way to see a
record class, should be stated or explicitly left per-case); **no `schema/v0.md` change**
(`methods[].description?` already exists); and somewhere to record the follow-on cost
that a crossing read joining a component with an existing narrow method leaves two
same-signature methods and a stale description with no revision door.

## 8. Honest assessment of this trial's limits

- **"A generator cannot build the join" is asserted, not demonstrated** — no generator
  exists to run against the emitted document; the claim rests on the document's shape
  (two identical maps, the difference only in English).
- **One app, and the friendly case for prose.** #24's crossing count is a number on a
  page with the plain list beside it; an app where the link-following read is the
  product's *only* door to a record class (the option text's own distinction) was not
  tried, and that is where this option's cost would bite hardest.
- **The grouping choice shaped the headline cost.** Joining r12 into `c-supporters` is
  what produced the two-methods-one-component redundancy; the untried alternative (r12 as
  its own component) trades it for a duplicated list. Either way the stale
  `getSupporters` description exists — but its *visibility* in the document depends on a
  choice the co-spec does not quite settle.
- **The driver knew the payload would be accepted** and knew the wall's own text; nothing
  here tests whether a builder would think to put the rule in the description without the
  new guidance sentence — the one-sentence implementation is untested as legibility.
- **Session two (the value-list edit) was not attempted**, so #24's full deliverable is
  still open; the emitted appspec makes it runnable now, and its expected wall is
  orthogonal to DQ-71.
- **Round 4 rode DQ-70's engine-side behavior** (a do-data form accepted as the
  `parameterizes` input end). If DQ-70 resolves the other way (prose right, engine
  refuses), this trial's round 4 — and its emission — would need re-driving through
  whatever mechanism replaces the wire.
- **No comparison is offered here**: options 1 and 3 were not run by this trialist, and
  the entry's option 4 (change the product) is the user's alone.
