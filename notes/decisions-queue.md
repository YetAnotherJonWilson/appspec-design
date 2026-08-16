# Decisions Queue

The **inbox for Red items** surfaced during block-on-Red example runs. This is a staging
area, **not** a ratified record: entries here are decisions *awaiting the user's judgment*,
laid out with context but not made. The agent's value is exhaustively *surfacing* decisions,
not picking leans (autonomy plan, `decisions.md` 2026-05-24).

**The flow.** A run hits a Red → the `wizard-interviewer` deposits an entry here (full
context, options, links — never a recommendation) → **the user decides** → the conclusion is
promoted into `notes/decisions.md` (the ratified log) and `notes/open-questions.md` is
updated. The queue entry is then marked `promoted` or `dropped` and moved verbatim to
`archive/decisions-queue-resolved.md`, leaving its line in the index below — so this file
holds only what is open.

Nothing leaves this queue except by the user. The subagent writes *to* it and never edits
`decisions.md` or `open-questions.md`.

## What is Red (the triage bar)

A choice is **Red** — stop and queue it — if any of these holds:

- It **resolves or creates an open question** — OQ1–OQ7 or OQ-flow-1..4 in
  `open-questions.md`, or a genuinely new one.
- It **fills a parked schema slot** — P1–P7 in `schema/v0.md`.
- It **touches framework philosophy or the closed-top vocabulary** — the requirement-type
  set, the linkage chain's shape, the closed-top/open-bottom line, the no-AI / first-class-AppSpec
  commitments.
- It is a **modeling fork with downstream consequences** — e.g. embedded vs. referenced
  sub-records, app-level vs. per-type topology, a new field type.
- **You are not sure which it is.** When in doubt, it is Red.

A choice is **Green** — make it and log it — only when it is fully determined by the co-spec
or an already-ratified `decisions.md` entry, is local and reversible, and touches no P-slot or
OQ. (Creating an Answer node from a co-spec sentence; naming a data type the co-spec names;
adding a field the co-spec lists with an unambiguous closed-set type.)

Never pick a tentative lean and build past it — not even one the notes already record as a
"lean." Surface it with the lean cited as *not decided*.

## Entry format

```
### DQ-N — <one-line decision/question>

- **Raised by:** example #NN (or: slate co-spec) — <date>
- **Status:** queued | under-review | promoted → decisions.md <date> | dropped
- **Maps to:** OQ_ / P_ / a new question (and the example's pre-identified block item)
- **What the run hit:** the concrete spot in the flow where the choice arose.
- **Options:** each candidate with its trade-off / what it costs downstream. Lay them out;
  do not recommend one. Cite any existing tentative lean as *lean, not decided*.
- **At stake:** what choosing wrong would lose, and what else the choice ripples into.
- **What would resolve it / what the run needs to proceed.**
- **Blocks:** which example branches are parked until this is ratified.
```

Keep entries self-contained — the user should be able to decide from the entry plus the
linked OQ/P, without replaying the run.

---

## Queue

### DQ-58 — Fixture #21 is unreachable by any forward engine session: (a) a second intent cannot be captured before the first intent's grouping step fires, and (b) the "input feeds a read" edge can never be written on the input component

- **Raised by:** replay #21 (feed viewer component merge) — 2026-08-15
- **Status:** queued
- **Maps to:** facet (a) — the DQ-50 worklist-ordering ground (the "one line of thought
  drains before the next begins" rule) and T15's dispatch invariants; facet (b) — the
  T11 species-B (component-target `parameterizes`) contract from DQ-24, first committed
  in fixture #21 and also needed by #6's search inputs.
- **What the run hit:** The #21 co-spec narrates a session where the builder gives both
  intents up front ("the user picks a handle"; "the app reads … and displays them"), and
  only then does the wizard ask how to group the first intent's requirement into
  components — one T15 ask, answered "two linked components", naming both
  `c-handle-picker` and `c-feed`. The engine cannot re-enact that shape, and even when the
  shape is forced, the parameter edge cannot be written:
  1. *Intake.* After the first intent (a1) is answered, its chain — classify (T3),
     granularity (T3.5), confirm (T4), then group (T15) — runs to completion before a
     second intent question can dispatch. The "new line of thought" event fired while an
     intent question is already pending is absorbed (afterwards the pending queue is
     empty); fired after a1 is answered, its T2 waits behind the whole chain. The run's
     concrete block: at step 8 the script expected the second T2 and got
     `the engine asks T15:r1 — pending: [T2:]`. At that point `r2` does not exist, so the
     T15 answer cannot honestly name `c-feed` (the formation copy of `dt-post` onto the
     feed's bindings needs `r2.dataTypeIds`, written later by T6), and the species-B queue
     condition — one T15 answer holding a pure `do-ui` group *and* a read group — can
     never be satisfied in any session where the input and the read come from different
     answers.
  2. *The edge.* A probe run deferred the early T15 with an empty answer (`groups: []` —
     accepted by the engine; the requirement stays unbound and the later T15:r2 then
     forms both components correctly and queues T11). Even so, the engine's only T11
     invocation targets the *list*: at the probe's step 18 the script expected
     `T11:c-handle-picker` and got `the engine asks T11:c-feed — pending:
     [T20:c-handle-picker, T20:c-feed]`, and after answering it (species A, "nothing") no
     input-targeted T11 ever dispatched. T11's trigger computes only species-A targets
     (collection-bound lists); the item T15 queues resolves to that same target; and T11's
     mutate writes `parameterizes` on its target. So the fixture's committed
     `c-handle-picker.parameterizes = "c-feed"` — the species-B edge on the input,
     pointing at its consumer, which is also the template's own documented semantics —
     cannot be produced by any legal answer. (Answering the c-feed-targeted ask with the
     species-B shape would write a self-edge on the feed.) The empty-`groups` defer
     itself matches no option on T15's menu and no narrated builder turn, so scripting it
     would invent interview content — it is a probe, not a path.
- **Options:**
  - *Facet (a) — how a forward session reaches the one-T15-forms-both shape:*
    - **a1. Intake-first dispatch.** Let `new-line-of-thought` during intake queue a
      second T2 that dispatches before the first answer's chain (the co-spec's "T2 ×2
      intake"). Cost: pierces the ratified DQ-50 rule that a chain drains before the next
      T2; needs a carve-out (e.g. consecutive T2s legal only before any chain item has
      been asked) and every existing replay's ordering re-checked against it.
    - **a2. T15 waits while any T2 is pending.** A new worklist invariant mirroring the
      existing "T15 waits while any T6 is pending": the builder defers grouping simply by
      opening the next line of thought before the chain reaches T15. Cost: an engine
      change; the co-spec's narrated reason ("the sibling read's T6 is pending") is
      replaced by a pending-T2 reason, and single-intent sessions are unchanged.
    - **a3. An explicit defer choice on T15's menu** ("wait — more intents coming"),
      making a defer-then-answer session the canonical narrative; the probe shows the
      engine already tolerates the equivalent empty answer. Cost: a menu surface that
      exists only for session sequencing; the co-spec's run-output (one T15) would need
      amending, and the empty-answer tolerance is promoted from accident to contract.
    - **a4. Doc-aware species-B queueing.** Keep two natural T15 firings (r1 forms the
      input alone; r2 forms the feed alone) and change T15's queue condition to consult
      the document (a separate all-`do-ui` component exists alongside this answer's read
      group) instead of requiring both groups in one answer. Cost: no dispatch change,
      but the co-spec's single-T15 narration (the builder overrides the pre-answer once)
      would need re-narration as two answers, and the consumer-cardinality guidance shows
      twice.
  - *Facet (b) — how the edge lands on the input (needed under every (a) option):*
    - **b1. Target the queued item.** When T15's two-linked answer queues T11, give that
      queued item the `do-ui` input component as its target (the trigger keeps computing
      species A only). Cost: the worklist must carry per-item targets derived from the
      queuing answer's content (today T15 queues plain template ids).
    - **b2. A species-B trigger arm.** Extend T11's trigger to also target a
      `do-ui`-only component with no `parameterizes` while a read component exists.
      Cost: doc-computed, so it can fire in sessions where no wire is wanted, and needs
      an asked-ledger "nothing" convention like species A's.
    - **b3. Re-point the answer.** Keep the ask targeted at the read component and have
      the species-B answer name the input (`inputComponentId`), with mutate writing the
      edge on the named input. Cost: the asked component and the mutated component
      diverge — unlike every other template — and the prompt's "this input" phrasing no
      longer matches the target.
- **At stake:** whether the committed #21 fixture and its DQ-57-ratified run narrative
  are reachable at all — the replay suite's honesty claim that every fixture is a
  re-enactable session; the shape of multi-intent intake for every future example; and
  the species-B edge itself, which #6 (the species' committed coverage owner — its search
  inputs) will hit again at replay time. Choosing wrong on (b) either strands species B
  or bends the target-equals-mutated-node convention.
- **What would resolve it:** a ratified ruling per facet, promoted to
  `notes/decisions.md`, with the engine/worklist/template edits made outside the replay
  author's remit — or, if instead the co-spec/fixture is amended (e.g. a two-T15
  narration under a4), the replay follows the amended narrative.
- **Blocks:** replay #21 (draft parked at `../appspec-wizard/src/engine/replay-21.test.ts`,
  skipped, blocked step marked); the species-B leg of the eventual #6 replay.

### DQ-59 — How does a later answer attach to an already-materialized requirement? (fixture #6's `r2.answerIds: ["a2","a3"]`)

- **Raised by:** replay #6 (public reviews board) — 2026-08-15
- **Status:** queued
- **Maps to:** OQ-flow-4 (evolution events) — the third sliver in the DQ-52 (a later
  answer adds a *field* to an existing type) / DQ-53 (a later answer's requirement lands
  on an existing *component*) series, one layer up: a later answer standing behind an
  existing *requirement*.
- **What the run hit:** In the fixture, the reviews-read requirement r2 traces to two
  answers — a2 ("the app shows all reviews of a given place, aggregated across
  everyone") *and* a3 (the co-spec extension's sentence, whose detail-view half re-states
  the same reviews read). In a forward session, a2's keep-as-one T3.5 creates r2 with
  `answerIds: ["a2"]`, and when a3 arrives nothing can add a3 to it: T3.5 only *creates*
  requirements (each new node gets `answerIds: [the current answer]`), and no other
  template or user event writes an existing requirement's `answerIds`. DQ-55 already
  reads `answerIds` as a set, noting "no example yet turns on it" — #6 is the example
  that turns on it, and the set has no reachable second member. The draft replay runs the
  whole interview to quiescence and its emission differs from the fixture exactly here
  (among the DQ-58(b)/DQ-60 spots).
- **Options:**
  - **(a) A T3.5 attach arm** — a break-down piece may name an *existing* requirement id,
    meaning "this part of my answer is that requirement", adding the answer to its
    `answerIds` instead of creating a node. Cost: the keep-as-one/break-down menu gains a
    third choice to ratify, and T3.5's mutation stops being create-only.
  - **(b) An out-of-loop user event** (the DQ-52/DQ-53 mechanism): "this answer is
    already covered by requirement X" — the provenance edge drawn without touching
    T3.5's closed menu. Cost: a new user event; the edge lands outside any template's
    prompt, so the flow doc's answer-driven story needs a line for it.
  - **(c) Read the fixture's `["a2","a3"]` as hand-authored provenance and drop a3
    from it** — a fixture edit; breaks fixtures-as-frozen-snapshots (the DQ-54 line).
  - Note: fixture #9 carries the same shape (a requirement with `answerIds:
    ["a2","a3"]`), so the choice repeats at the capstone.
- **At stake:** whether answer→requirement provenance can accrete after materialization
  or is frozen at the moment T3.5 runs — i.e. whether "which answers does this
  requirement trace to" stays honest when a later answer re-states earlier intent.
- **What would resolve it:** a ratified arm/event (or the fixture ruling); replay #6
  then scripts the step.
- **Blocks:** replay #6 (draft parked at `../appspec-wizard/src/engine/replay-06.test.ts`,
  skipped, blocked steps marked); replay #9 when it comes.

### DQ-60 — Can T16 author fixture #6's methods layer? Three gaps: no bind-existing arm (method reuse), a one-sided `methodIds` edge under T15-before-T16 dispatch, and no `description` slot

- **Raised by:** replay #6 (public reviews board) — 2026-08-15
- **Status:** queued
- **Maps to:** P7 / DQ-21 / DQ-23 (the methods layer) and finding 13 (T6's read-serving
  follow-up routing) — their first forward-session exercise; #6 is the methods layer's
  isolating example.
- **What the run hit** (three concrete spots, all confirmed by the draft replay's
  emission diff — every other part of the methods layer replayed cleanly, including
  T6's aggregated routing, the T16 asks themselves, and both `served:"appview"` nodes):
  1. **Reuse.** Two reads are served by the same aggregation: r3 (browse the place list)
     and r6 (the in-place search results) both bind `m-get-places`. T6's "gathered
     across everyone" follow-up queues T16 for each read, and T16's mutation *always
     creates* a `methods[]` node — answering the r6 ask emits a duplicate
     `m-get-places`. There is no "bind the existing method" arm (T6 has one for data
     types; T16 does not).
  2. **The dual edge.** The fixture puts each method on *both* the requirement
     (`r2/r3/r6.methodIds`) and the consuming component (`bindings.methodIds`) — the
     DQ-23/P7 shape. But the engine dispatches T15 (component formation, which copies
     the requirement's edges onto the new component) *before* the same T6's queued T16
     (the engine's declared order), and T16 then writes exactly one side — the named
     component's bindings XOR the target requirement's `methodIds`. No session order
     produces both edges: all three method-bound components (c-place-detail,
     c-place-list, c-place-results) emit without `bindings.methodIds`. (A mechanical
     workaround exists but is unratified and partial: re-listing an already-bound
     requirement in a later T15 join re-merges its edges — and no later join touches
     c-place-list or c-place-results at all.)
  3. **Description.** Both fixture methods carry prose `description`; T16's answer shape
     has no such field, so it is unauthorable.
  - Honesty caveat (accepted by the engine, no emission diff):
    `getReviewsForPlace.input = {dataTypeId: dt-place}` is answered at a2, one chain
    before dt-place exists — a forward reference T16's select-from-prior could not
    actually offer (the methods-layer analog of DQ-52's late-reference problem; no
    revisit event exists for methods).
- **Options:**
  - *Gap 1 (reuse):* **(1a)** a T16 bind-existing arm — select a prior method, write
    only the edge (mirrors T6's `existing`); **(1b)** answer the second read's serving
    as `direct` and accept it carries no method edge (a fixture edit — r6 and
    c-place-results lose `methodIds`, and the "also the source for the search results"
    tie goes undeclared); **(1c)** dedup by `methodId` inside the mutation (silent;
    hides genuine id collisions).
  - *Gap 2 (dual edge):* **(2a)** T16 outranks T15 in dispatch — the method is authored
    before formation, and the existing copy rule then lands both edges; **(2b)** T16
    writes both edges (the requirement's *and*, when formed, the consuming component's);
    **(2c)** the fixture drops one side (edit — against the DQ-54 line, and the schema
    prose treats the two edges as deliberate symmetry).
  - *Gap 3 (description):* **(3a)** add `description?` to T16's answer (re-supplied
    prose, like T4/T5 descriptions); **(3b)** treat method descriptions as annotation
    the compare strips (they are not `"//"`-prefixed today, so this widens the DQ-51
    stripping rule); **(3c)** drop them from the fixture (edit).
  - *Caveat:* fold into the ruling whether a query's `input` may forward-reference a
    not-yet-modeled type, or whether methods need a DQ-52-style revisit event.
- **At stake:** the entire methods layer's forward authorability — #6 isolates it, #9's
  capstone (computed / `servedBy` / `derivesFrom`) builds directly on it, and the
  `topology:appview` coverage axis ticks on exactly these nodes.
- **What would resolve it:** a ruling per gap (any mix of template arms, dispatch rank,
  compare rule, or fixture edits — the user's call, made outside the replay author's
  remit); replay #6 then re-scripts its T16 steps.
- **Blocks:** replay #6 (draft parked at `../appspec-wizard/src/engine/replay-06.test.ts`,
  skipped, blocked steps marked); replay #9. Note replay #6's fifth divergence — the
  species-B `parameterizes` edge on c-place-search — is DQ-58's facet (b), already
  queued by replay #21; #6 confirms it on a second fixture.

## Resolved (index)

Full entries — the options considered, what was at stake, what each blocked — live verbatim
in `archive/decisions-queue-resolved.md`. The rulings live in `notes/decisions.md`. DQ-45–48
were audit-session rulings recorded directly in `decisions.md`; they never passed through the
queue.

- DQ-1 — Split example #7 (community-template) into two apps, or keep it as one?
- DQ-2 — How is an `answer-zero` (an Answer that yields no requirement) represented in the document?
- DQ-3 — Content granularity: one `know` requirement per content block, or one `know` carrying multiple content nodes?
- DQ-4 — What `topology` does a dataless app carry? (a `topology` "none"/optional, or omit the field)
- DQ-5 — Where does a component's content structure live: explicit framework `contentNodes[]`, or only inside the Inlay `render`?
- DQ-6 — Is the open-a-list / return-to-picker movement a `navigate` requirement, or view-level structure?
- DQ-7 — How is a data-bound component's render encoded in the AppSpec?
- DQ-8 — How does the sharing/topology layer enter the answer-driven flow (A′)?
- DQ-9 — Shared-list identity across repos: how do two writers agree on "the same list"?
- DQ-10 — Tombstone modeling: separate record type vs. field/state on the item
- DQ-11 — Merge rule: declared intent in the spec, or out-of-scope logic?
- DQ-12 — Topology placement: app-level singleton vs. per-data-type
- DQ-13 — Composite sharedKey identity: should `mergeIdentity.sharedKey` admit more than one field?
- DQ-14 — Is a non-data UI interaction (the timer) a `do`, its own requirement type, or non-requirement structure?
- DQ-15 — Nested/ordered sub-records: how does a Preset model its intervals?
- DQ-16 — file/blob field type: extend the closed field-type set for audio (and binary media) fields?
- DQ-17 — External media embedding: how does an in-app video player enter the spec?
- DQ-18 — Where does the a7 external-video `src` come from: a fixed baked-in URL, runtime user input, or saved data?
- DQ-19 — Existing-lexicon binding shape: how does a `source: "existing-lexicon"` data type carry its field set (and version) and stay a self-contained AppSpec?
- DQ-20 — Realization of a non-data-bound `do-ui` input (the handle-picker): `form`-with-no-data, `open`-as-terminal, or an Inlay ref?
- DQ-21 — Appview aggregation: how is `topology: "appview"` marked, and where (app-level vs. per-data-type vs. per-query)?
- DQ-22 — Place identity across repos: own `Place` records, or a canonical/external place ID, so two users review the same place?
- DQ-23 — Method threading (P7): how does `getReviewsForPlace`'s output feed the place-detail component, and how is the query's input (the place) declared?
- DQ-24 — The first genuine `parameterizes` exercise: how is "a given place" selected and threaded to the reviews read — drill-down (view target) or do-ui input → read (component target)?
- DQ-25 — Media identity across repos: owned `Media` records (cross-repo ref, the #6 `Place` cousin), an external-catalog id, or system-id — so two users rate "the same movie"?
- DQ-26 — Computed-recommendation method: engine location (first-party vs. community computed component) and the `served` marker for a *computed* (vs. aggregation) query
- DQ-27 — Follow list: seed-from-external into an editable owned list, or live read of the Bluesky appview?
- DQ-28 — Multi-input computed method: `getRecommendations` consumes the follow list AND aggregated ratings, but `methods[].input?` is single-valued
- DQ-29 — Media-selection affordance for the ratings read: the co-spec under-specifies *how* a user picks the media to view ratings for (the #6 DQ-24 cousin)
- DQ-30 — Data origin / ingestion (OQ6 / A8): per-data-type `source` facet vs. per-ingestion mechanism, and how "manual" (and the external-sync/seed/community spectrum) is declared
- DQ-31 — Heterogeneous / union calendar display: four dated-item types + a union-display component, or one `DatedItem` type with a `kind` discriminator?
- DQ-32 — Customizable calendar UI: does per-user view customization force a model construct, or is it out of declarative scope?
- DQ-33 — Community-template on a *display* component: does the spec capture the template's *definition*, or only the resolved instance + provenance? (and where does the streak derivation live?)
- DQ-34 — Is `view:multi` (multiple views, no navigation modeled between them) a legal *terminal* spec state?
- DQ-35 — What distinguishes `origin:inlay` from `origin:community-template`? (collapse the component origin axis)
- DQ-36 — How does the spec express a view's *audience* (owner-view vs visitor-view)?
- DQ-37 — Chrome nav config shape: how does a nav component declare its menu (navControlType / labels / pageOrder / landing view / config location)?
- DQ-38 — A8 open bottom: how are `origin:generated` and `origin:community` modeled?
- DQ-39 — Front-of-flow fit framing: should the Wizard set scope expectations before T1?
- DQ-40 — Corpus-on-origin: how does a non-manual (generated/seeded/community) origin declare that its records are produced from one or more owned data types?
- DQ-41 — Per-record provenance / fork attribution: how does the spec declare *which individual upstream record* a forked/seeded/generated copy came from (AT-URI + author), distinct from the type-level `origin`?
- DQ-42 — Re-syncing origin: how does a non-manual origin declare that it **re-pulls over time** — a recurrence marker, a dedup key (= #17 per-record provenance), and an edit-precedence rule — *without* specifying the sync logic?
- DQ-43 — Conflict-review construct: a `record-snapshot` field type + a reconcile-`form` resolver (the #18 Layer-2 "ask-user" downstream)
- DQ-44 — Subscriptions / notifications: how does the spec declare a **standing background watch** (fires on a source change, over time, with no user action) and an **out-of-UI notification output** — decomposed onto existing constructs, or new construct(s), possibly opening the **closed-top requirement set** itself?
- DQ-49 — Composite components / slot contract: how does the spec record that a component is a **composite** — a selected definition declaring a **slot contract** — and how does it bind the builder's **fills** (existing components for component-shaped slots, supplied plain values for value-shaped slots)?
- DQ-50 — What ordering rule governs the worklist?
- DQ-51 — Does the order of items inside an AppSpec's top-level arrays mean anything? (replay compare vs hand-ordered fixtures)
- DQ-52 — How does a later answer add a field to an already-modeled data type? (the OQ-flow-4 evolution sliver, forced by #1's own data model)
- DQ-53 — How does a later answer's requirement land on an already-formed component? (the component-layer evolution sliver, forced by replay #2)
- DQ-54 — Where does the framework-supplied `id` field sit in `fields[]`? (fixture #2's id-first order vs the append convention)
- DQ-55 — Does the order of a component's `bindings.requirementIds` (and sibling id-reference arrays) mean anything? (fixture #3's hand-arranged c-timer bindings vs any reachable session order)
- DQ-56 — Where does the DQ-19 projection (and cardinality snapshot) live when the only component binding an existing-lexicon type is `open`-realized? (replay #5's integrated open compound)
- DQ-57 — The merge event: how does a session unify two already-realized, already-placed components into one?
