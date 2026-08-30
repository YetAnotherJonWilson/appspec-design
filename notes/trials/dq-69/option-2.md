# DQ-69 — trial of option 2: no change to the return grammar; a mixed feed is one read per type, and the count is its own read

Trialist worktree: `/Users/jonwilson/atprotospace/app-builder/appspec-wizard-trials/dq69-opt2`
(branch `trial/dq69-opt2`, commit `e3f9b17` "trial: DQ-69 option 2", on base `0ca910a`).
Date: 2026-08-29. No recommendation and no ranking against the other options — this file
reports what happened when option 2, and only option 2, was tried.

**The story from scratch.** The mental-health community (example #25) is a public board split
into *divisions* (anxiety, grief, …). Its main page is one division's feed: *resources* (a
book, a therapist — with a link and why it helped) and *ideas* (a thought, a question), mixed
together newest first, and beside every post *how many people marked it "this helped me" and
who they were*. Every post and every mark lives in its author's own repo, so the page is
gathered from everyone — what the wizard calls a *method* (a server-side query the builder
describes: name, what it returns, its one parameter). The first driven session walled at that
method question, because a method returns exactly **one** kind of record and this page returns
two, and because nothing in the method's vocabulary says "each row also carries a count", and
because the page's parameter (which division) is a value of a field, not a record. Option 2
says: leave the vocabulary alone and change how the page is broken up — *resources in a
division* and *ideas in a division* are two separate reads (two methods, two lists side by
side), and *how many marked this, and who* is a third read, worked out by the app over the
Helped marks; the "one stream" the co-spec asked for is given up, and the division filter goes
into prose.

## 1. Option tried

Quoted from `notes/decisions-queue.md`, DQ-69, option 2:

> **Rule that a mixed feed is one read per type, and a count is its own read** — no grammar
> change on the return. Round 1 re-entered with the alternative granularity: "resources in a
> division" and "ideas in a division" as two reads (two methods, two list components side by
> side on the division page), and "how many marked this helped" as a third read served
> `computed` over Helped. Costs: the co-spec's *one stream* is given up (the page shows two
> lists, not one interleaved feed); (c) the field-value parameter is still missing, so the
> division filter goes to prose or needs (c) alone; the count's `returns` is a value, not a
> type — whether a returns-less computed method binds to a per-row spot is itself unknown.
> Ripple: a ruling that "one stream over two types" is out of the vocabulary's scope for
> aggregated reads; every mixed-type feed (a timeline of posts and reposts, a notifications
> list) is two lists.

Plus the launching brief: "The division filter (need (c)) has no slot — put it in prose unless
the floor offers something honest, and say which."

**Literal reading taken.** At the break-down question (T3.5 — "keep this as one thing, or break
it into pieces?"), round 1 became **six** pieces instead of the original four: three reads —
r1 *browse a division's resources, newest first*; r2 *browse a division's ideas, newest first*;
r3 *see, beside each post in a division, how many people marked it "this helped me" and the
names of who marked it* — and the three do-data pieces exactly as before (post a resource, post
an idea, mark helped; renumbered r4–r6). Each read then got its own method: two appview
aggregations, one per type (`getDivisionResources` returns Resource, `getDivisionIdeas` returns
Idea), and one derivation for the count (`getHelpedMarks`, `served: "computed"`, `derivesFrom:
[dt-helped]`, **no `returns`** — "a value, not a type", read literally — and **no `input`**,
because the post it is about may be either of two types and the parameter slot names one). The
count read attached only the Helped type (the option says "over Helped"). The division filter
went into the two aggregation methods' `description` text; the floor offered a `scope in:
dt-resource.division` choice, which was judged not honest (below, § 4).

**Alternatives not tried.**
- *Two* count reads, one per post type (a helped-count for resources grouped with the resource
  list, another for ideas), each taking its post type as `input`. The option says "a third
  read", singular, so it was not tried; it is the shape a driver would reach for if the count
  had to sit with each list.
- The count as an *aggregation* returning Helped records (`returns: {dt-helped, list}`) with
  the counting left to the display (the DQ-33 "local display derivation" reading). The option
  says `computed`, so this was not tried.
- Attaching Resource and Idea to the count read as well (`derivesFrom: [dt-helped, dt-resource,
  dt-idea]`) — the option's "over Helped" was taken literally.
- A composite (an Inlay component with slots) wrapping the two lists and the marks — design
  fiction (no such published component exists) and closer to option 3's "mix at the component".
- Entering all three intents before any grouping (the DQ-61 deferred intake, #21's shape) to
  reach rounds 2–3 before the wall. The original run's planned round-by-round intake was kept
  so the transcript stays comparable; see § 8.

## 2. Change made

`git diff --stat 0ca910a HEAD`, engine source only (the rest is the session, its helper
scripts, and the proposed-flow draft):

```
src/templates/t16-method.ts       | 2 +-   (one sentence appended to the presented guidance)
src/templates/t3-5-granularity.ts | 3 +    (a new presented guidance line)
```

**Mechanism, in plain English.** No engine rule changed and no answer shape changed — the
option needs none. The only edits are two *guidance* sentences the wizard shows on screen: at
the break-down question, "a page that shows several kinds of thing gathered from everyone is
one read per kind … a number worked out over other records is its own read too"; at the method
question, "a method returns ONE kind of record … a count or a list of names worked out over
other records is its own read, served as a derivation, and returns no record type." Both are
marked TRIAL in the source. Everything else the option needs was already legal: a computed
query may omit `returns`; a read may attach one type and route to the computed species; T15's
copy rule binds the method to the formed component whatever its `returns`.

**Ripple list** (rules touched beyond the one the option names): **none in engine source.**
The rules the option *leans on* without changing them, each of which the re-drive exercised:
- T6's read-serving follow-up — answered *gathered across everyone* twice and *worked out by
  the app* once; three T16s fired, one per read.
- T16's optional `returns` — accepted absent on the computed method (no refusal, no warning).
- T15 — one grouping answer formed six components; the count read's component received
  `methodIds: [m-get-helped-marks]` and `dataTypeIds: [dt-helped]` by the copy rule.
- T12 — the count's component had to take the `open` realization (nothing in the closed set is
  "a badge inside another list's rows"); accepted as terminal.
- T20 — the wall (§ 4): a view's `componentIds` is a flat list and cannot place a component in
  another component's rows.

## 3. Typecheck / tests

- `npm run typecheck`: clean, before and after the edit.
- `npm test`: **171 passed / 0 failed** (24 files), before and after. No replay encodes the
  guidance text of T3.5 or the scope sentence of T16, so nothing had to change. No failing
  replays to explain.

## 4. Re-drive

**Outcome: `wall: no-legal-answer`** at the **placement question (T20)** for the count's
component, step 69. Session file: `sessions/trial-25.json` in the worktree — 69 transcript
entries: **68 questions, 0 user events, 0 rejected payloads, 1 wall.** No document emitted.
Document at the wall: **1 answer, 6 requirements, 3 data types (Resource, Idea, Helped), 3
methods, 6 components, 1 view** (the division page holding the two lists and the three forms).
The original session walled at step 47 with 0 methods, 0 components, 0 views.

**Method.** `sessions/drive-trial-2.py` (in the worktree) is a floor-checked driver in the
`drive.sh` discipline: every answer names the template and target it expects, the driver reads
the floor first and refuses a mismatch, and a rejected payload stops the run. Batches of answers
live in `sessions/seq-trial-2-{a..h}.json`. Steps 1–4 (fit, archetype and name, the round-1
intent, its classification) were replayed **verbatim** from the original transcript. **Divergence
at step 5** (T3.5, the break-down): six pieces instead of four, as read above. The three
do-data descriptions and the entire type modeling of Resource (original steps 11–22), Idea
(25–32) and Helped (34–40) were replayed **verbatim** against the new requirement targets (r1,
r2, r3 instead of r1, r3, r4); the field-loop interruptions the original run reported (topology
and origin asked after the first field) reproduced in the same order. Every attach of an
existing type (r4→Resource, r5→Idea, r6→Helped) and every loop-closing decline was answered
from the co-spec. From the method question on, nothing in the original transcript applied; every
answer came from the co-spec via the floor-checked helper.

**Rounds and pressure points reached** (numbering from the co-spec):

- **Round 1 — reached further than the original run, then walled.** The method question fired
  three times, once per read, and all three were answerable:
  - `getDivisionResources` — appview, returns Resource (list), no input, no scope. The
    division filter is a sentence in its description.
  - `getDivisionIdeas` — the same shape over Idea.
  - `getHelpedMarks` — computed, `derivesFrom: [dt-helped]`, no returns, no input; the
    description says what it yields per post and why both slots are empty.
  Then the round's exit, one grouping answer forming six components, six realization answers
  (two `list`, three `form`, one `open`), two drill-down questions (answered *nothing* — the
  co-spec has no post page), and five placement answers forming the division page. The sixth
  placement — the count's component — is the wall.
- **Pressure point 4 (two post types on one page, interleaved) — settled by the option, not
  by the engine.** Under option 2 the page is two lists. The engine took the two-list shape
  without a question: two reads, two methods, two `list` components, both placed on
  `v-division` side by side. Nothing asked "one stream or two?"; the choice was made at the
  break-down question, where the new guidance line now states the rule.
- **Pressure point 2 (count-and-list per row) — walled, one template later than the option
  predicted.** The DQ entry's open question was "whether a returns-less computed method binds to
  a per-row spot". Findings, in order: (i) the engine **accepts** a computed query with no
  `returns` and no `input` — no refusal, no warning; (ii) T15 **binds** it to a component by
  the copy rule exactly as it binds any method; (iii) T12 has **no building block** for "a
  count and names inside another list's rows" — the only honest answer was `open`, accepted as
  terminal, with the per-row intent in the free-text description; (iv) T20 has **no place** for
  it: the placement question offers a page and an order, and putting the component beside the
  lists as a sibling block describes a page the co-spec did not agree to (a standalone block of
  counts and names, not a mark beside each post). So the returns-less computed method binds
  fine; **the per-row spot does not exist anywhere in the flow**, and the wall lands at
  placement.
- **Need (c), the division filter — prose, and here is why the floor's one offer was not
  honest.** The method question offered `scope in: dt-resource.division` (and the same for
  Idea). That scope means "keep only records whose `division` is one of the values in the
  *caller's own* Resource records' `division` field" — i.e. only the divisions the reader has
  themself posted in. It is not "the division the reader is viewing", and it would also change
  the product (a reader who has never posted would see nothing). The `input` slot takes a
  record type; a division is an enum value. So the filter is a sentence in each aggregation
  method's description — the same outcome as #24's board. A `scope in: dt-settings.defaultDivision`
  would have been closer to "opens on the default", but Settings does not exist in round 1
  (the no-forward-reference rule) and it would still not express "the division the reader
  chose".
- **Pressure point 1 (a mark pointing at one of two types) — as in the original run:** two
  optional references, accepted without a question; the "exactly one" rule lives in r6's text.
- **Pressure point 3 (division page parameterized by a field value, opened on the default),
  rounds 2 and 3 (my posts; the Settings singleton and the DQ-32 edge, DQ-70) — not reached.**
  The wall came in round 1. One option-2-specific consequence for round 3 can be stated from
  the schema and engine source without driving it (logged, § 6): the `parameterizes` edge is a
  single string (`components[].parameterizes?: string`, schema line 784; `types/appspec.ts`
  line 395) and T11's species-B answer names one `readComponentId`. Under option 2 the default
  division must drive **two** read components (the resources list and the ideas list). A
  settings form can therefore be wired to at most one of them. Whichever DQ-70 reading the user
  takes (do-data wire allowed or refused), option 2 turns the DQ-32 edge into a one-of-two
  choice for every two-list page. This is a prediction, not an observation.

**The wall (verbatim).** Floor, as presented (transcript step 69; target `c-helped-marks`,
note `unassigned`):

> **Form views: name views and place components** (T20)
> One page holds everything so far — keep it that way, rename it, or split into more views and place each piece?
> Choices: keep the one-view default, split into views

`need`, as declared:

> The component on the floor is 'helped marks' (c-helped-marks): under DQ-69 option 2 the count beside each post is its own read (r3), served by its own computed method (getHelpedMarks, derivesFrom Helped, no 'returns' because a count and a name list are a value, not a record type), and so it became its own component. The engine accepted every step of that: the returns-less computed method, the read's binding to it, and an 'open' realization describing a per-row badge. What the app needs now is a PLACE for it: the co-spec says the count and who marked it show BESIDE EACH POST, in the rows of the division resources list and the division ideas list. This placement question offers a page and an order — keep the one view, or name views and list which components sit on each, top to bottom. Neither puts a component inside another component's rows, and no earlier question did either: a view's componentIds is a flat top-level list; T15 lets a requirement realize in exactly one component (so r3 cannot join both lists, and its one-type set cannot fan out); T12's union render is a merge of member TYPES, not a facet from a second method; the only containment the flow has is a composite's slot contract, which takes whole components as children, not a per-row facet. Placing c-helped-marks as a sibling block on the division page would describe a different product (a standalone block of counts and names, not a mark beside each post), and leaving it unplaced is refused at the gate. The need: a way to say that a read's output is rendered PER ROW of another list component — either a per-row facet on the list (DQ-69's need (b), on the component side instead of the method side), or a placement target that is a list component's row rather than a view. Option 2's premise held up to here: one read per type gave two honest appview methods and two side-by-side lists; the count as its own read is authorable and bindable but has no honest spot on the page.

**Co-spec gaps hit** (noted, not invented; none stopped a round before the wall did):
- **Nothing names "choose a division" as a requirement.** The co-spec's views list has a
  *divisions* page leading to the division page, but its requirements list has no do-ui
  "pick a division" piece, and the original run's break-down had none either. No picker was
  created; the division stayed in prose. Had the run reached placement of a *divisions* page,
  there would have been no component to put on it.
- **"Newest first" has no field.** Neither Resource nor Idea carries a date; the ordering
  lives in the method descriptions. (Would matter for a *my posts* union render's `renderBy`
  in round 2 — the only shared facet is `division`.)
- **The mark button.** The co-spec puts "the mark button" beside each post; the flow's
  realization for *mark helped* is a `form` over Helped (pick a resource or an idea, submit),
  placed on the division page as its own component — the same per-row problem as the count,
  one notch milder because a form is at least a legal standalone block. Recorded as a fit
  note, not a wall.

**Interpretive readings** (recorded, not invented): the three reads attach one type each
(Resource, Idea, Helped respectively); the count read is `computed` with corpus Helped only;
the archetype and all type modeling are the original run's; the count's component was listed
last in the grouping so every other placement could land before its question fired.

## 5. What a real builder would see

At the screen, under this option, three things change from the original run:

1. **The break-down question now carries a rule.** Right after stating the intent, the builder
   reads: "a page that shows several kinds of thing gathered from everyone is one read per kind
   … a number worked out over other records is its own read too." A builder who knows nothing
   of the flow can follow that instruction — it is stated in their words (posts and replies,
   how many marked this) — but they would not know *why*, and they would reasonably expect the
   count to end up beside the posts, because the guidance says "the list it sits beside".
2. **The method question fires three times instead of once**, each time for a read whose
   return is one kind — so the "what does it return?" prompt is answerable each time. The new
   guidance sentence also tells them a count "returns no record type", so leaving that slot
   empty feels sanctioned rather than like a dodge. The `scope in: dt-resource.division` choice
   is a trap for an ordinary builder: it reads like "filter by division" and is not.
3. **The count becomes a thing to realize and place on its own.** The realization question
   asks how "helped marks" should look; none of list / detail / form / table / card / text
   fits, and the builder lands on "something not covered yet" and writes "beside each post".
   Then the placement question asks which page it goes on. A builder who wrote "beside each
   post" a moment ago is now asked to put it on a page as a block. That is the moment the
   option's cost becomes visible on screen, and it is legible: nobody would be confused about
   *what* is wrong, only about what to do. Nothing before this moment warned them.

Also visible: the division page is two lists (resources, then ideas) — the builder who wanted
one feed sees the compromise at the grouping and placement steps, not as a question.

## 6. Consultations

Free and unlogged: `docs/driving.md`, the answer-shape catalog
(`docs/replay-authoring.md` § Answer shapes), the trial session file, the original
`sessions/25-mental-health-community.json`, `sessions/drive.sh`.

Read for grounding **before** driving (the brief's method step 1; listed so the legibility
reading is honest — a real builder sees none of these): the DQ-69 and DQ-70 queue entries; #25's
co-spec and run record; `notes/wizard-flow.md` sections T16, T12, T11, T15, T20, T10, T6;
`src/engine/worklist.ts` header; `src/templates/t16-method.ts`, `t12-realization.ts`,
`t11-parameterizes.ts`, `t15-group.ts`, `t3-5-granularity.ts`.

Logged consultations beyond that list:
1. **Before the method question, while planning the count read** — `schema/v0.md` methods
   block (`returns`, `input`, `derivesFrom`, `servedBy`) and `components[].bindings`, and
   `src/engine/engine.ts` `holes()` (what emission refuses: only missing app metadata,
   cardinality, topology — so a returns-less method is never a hole). Why the presentation
   wasn't enough: the prompt says "what it returns" without saying the slot may stay empty or
   what happens downstream if it does.
2. **Before the method question** — `fixtures/09-media-ratings.appspec.json` (the one
   `served:"computed"` method and its binding component) for the precedent of a computed
   method bound to a `list`; and #22's transcript (`sessions/22-if-you-like.json`) for the
   T15/T12/T11/T20/T10 payload shapes of a driven run. Why: the catalog gives shapes, not
   worked examples of a computed binding.
3. **Before the break-down question** — #24's co-spec and run record (how its board filter
   was expressed: prose) and `notes/trials/dq-68/option-2.md` (how round 4's Settings
   singleton and the DQ-32 wire were driven). Why: to answer the filter the same way the
   sibling app did, and to know DQ-70's shape in case round 3 was reached.
4. **For the § 4 prediction about round 3** — `schema/v0.md` line 784 and
   `src/types/appspec.ts` line 395 (`parameterizes` is one string). Not needed to answer any
   question on the floor; used only to state the two-consumer consequence without driving it.

## 7. Propagation drafted

`docs/proposed-flow-DQ-69-option-2.md` in the worktree. It offers replacement or added prose
for `notes/wizard-flow.md` sections **T3.5** (a guidance bullet), **T16** (the `returns` bullet
rewritten around "exactly one record type"; the `input` bullet extended with "a filter by a
field's value is not an input"; the presented guidance line), **T6** (one sentence on the
read-serving follow-up), **T15** (a one-read-per-kind bullet), **T12** (one sentence
reaffirming that the union render is not offered over an aggregated method), and **T20** (a
bullet stating the no-per-row-placement limit as found). Bracketed sentences mark what would
change if the user rules differently on the per-row question.

Also needed if ratified: `schema/v0.md` comment-level notes on `methods[].returns` (exactly one
type; may be absent on a value-yielding computed query) and on `bindings.union` (restriction
reaffirmed); a `notes/decisions.md` entry recording the ruling and the per-row finding; one
clause in the answer-shape catalog's T16 line; the user's own edit to #25's co-spec decision 7
(two lists, not one stream) — the option's stated cost — and the same modeling for #26 and #27
from the start.

## 8. Honest assessment of this trial's limits

- **Rounds 2 and 3 were not driven**, so the my-posts page (a direct read over the reader's own
  Resource and Idea records — the one place DQ-31's union render legitimately applies, and a
  useful contrast with the cross-repo feed), the Settings singleton, the DQ-32 edge and the
  DQ-70 fork, the menu (DQ-66), the generation gate and emission are all untested under this
  option. The two-consumer wire consequence in § 4 is read from source, not observed. A
  deferred-grouping intake (all three intents before the one grouping answer) would have
  reached the Settings modeling and the wire before the wall; it was not used because it would
  have made the wire a same-answer formation rather than DQ-62's late arrival, and the
  transcript harder to compare with the original.
- **The wall's floor is a judgment.** The realization question accepted `open` with "beside
  each post" in free text; a driver who treats that as a legal answer, and the placement as a
  sibling block, reaches emission under this option with the per-row intent carried entirely
  in `openDescription`. This trial walled instead, on the original run's own standard (a legal
  answer that carries the page's defining shape into free text is a wall). The user may rule
  the other way; the document at the wall shows exactly what such a run would emit for round 1.
- **The option's second half was only half tested.** "A count is its own read" was tested as
  one read for both post types; the per-type variant (two count reads, each grouped with its
  list) might place better — a list bound to two methods — and was not tried.
- **Guidance text is a source change**, if a small one. The trial shows what a builder reads
  with it; it does not show whether the rule is discoverable without it.
- **One driver, one pass.** No rejected payloads, so the engine's refusal messages under this
  option were never exercised.
