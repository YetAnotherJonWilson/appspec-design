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
  species-B `parameterizes` edge on c-place-search — was DQ-58's facet (b), ratified
  2026-08-16 (T15 routes T11 at the input); #6's re-script picks it up for free.

### DQ-62 — Can the input-feeds-read wire (T11 species B) be authored after formation? The late-second-intent ordering makes the wired two-component shape unreachable

- **Raised by:** user review of replay #21's walkthrough (discussion, not a run) — 2026-08-17
- **Maps to:** T11 species B's trigger (queue-driven per DQ-58(b) — routed only by T15's
  two-linked answer); T15's join arm (DQ-53); the OQ-flow-4 evolution family (late
  structure on formed components).
- **Status:** queued
- **What the review hit:** if the second intent of an input/read pair arrives *after* the
  first intent's component has formed (the builder never fired, or late-fired, "new line of
  thought" — DQ-61), T15's one-vs-two ask cannot fire: its interesting case needs both
  requirements coexisting ungrouped, and species B is queued *only* by that ask's
  two-linked answer (DQ-58(b) — T11's own trigger computes species-A list targets only).
  Consequence: no forward path reaches the two-separate-components-plus-`parameterizes`
  shape (#21's phase-1 graph). The only in-wizard landing is the DQ-53 join arm → cleared
  realization → re-ask → the single open compound (#5's shape) — a legitimate realization
  of the app, but the *richer* one (derived list render + modeled wire) is lost with no
  in-wizard repair. The wire is the one genuinely unrecoverable piece; everything else
  about a missed grouping degrades gracefully.
- **Options:**
  - **(a) Doc-computed species-B trigger** — an input component realized separately, a
    read component it could drive, no edge between them → fire the "which read does this
    drive?" ask (with a "none" answer). Makes ordering not matter at all. Costs: must be
    reconciled with DQ-58(b)'s queue-driven rationale (that ruling solved *targeting*; a
    doc-computed trigger must decide where a "none" answer is recorded so the ask doesn't
    re-fire — session ledger vs. document state); risks asking about pairs that were
    deliberately left unwired.
  - **(b) A wire arm on the late-arrival T15 ask** — when a late requirement's formation
    ask offers the DQ-53 join, add "keep it separate, and wire it": form the new component
    and queue species B targeted at the input. Costs: covers only arrivals through T15
    (a pair *both* formed long ago stays unwireable); needs both orderings handled (input
    arriving second vs. read arriving second — species B's mutation writes on the input).
  - **(c) Status quo** — late arrivals reach only the compound shape; the wire is
    repairable only by the eventual direct-edit tools / fresh-session-over-existing-app
    machinery (OQ-flow-4). Costs: a modeled edge whose authorability depends on intent
    order within a session.
- **At stake:** ordering-robustness of a modeled structural edge; whether both legitimate
  realizations of an input/read app stay reachable regardless of when the builder voices
  which intent.
- **What would resolve it:** a ruling picking the trigger shape (doc-computed vs. a T15
  arm vs. deferred to editing tools), including where a declined wire is recorded.
- **Blocks:** nothing parked; DQ-61 (ratified 2026-08-17 — the wizard-led intake
  re-offer) shrinks how often this ordering occurs but does not eliminate it: a builder
  who answers "that's everything" and later voices the pair's second intent lands here.

### DQ-63 — Replay-authoring convention: must a replay declare its out-of-loop user-event dependencies (and their timing sensitivity)?

- **Raised by:** user review of replay #21's walkthrough (discussion, not a run) — 2026-08-17
- **Status:** queued
- **Maps to:** the replay-authoring how-to (`../appspec-wizard/docs/replay-authoring.md`);
  DQ-51 (scripted events are deterministic under pair-by-id compare — determinism is not
  the issue; *discoverability* is).
- **What the review hit:** replay #21 depends on two out-of-loop user events, of very
  different character, and nothing marks the difference: **combine-components** (the
  example's purpose; inherently user-initiated by DQ-57 ruling 1 — unproblematic) and
  **new-line-of-thought** (an accidental fragility: the target state is reachable only if
  the event fires before the first chain drains — DQ-61/DQ-62). The fragility surfaced
  only in post-hoc review of the walkthrough, not at authoring time. A replay that scripts
  an event is silently asserting "a real builder would do this, unprompted, at this exact
  moment" — an assertion worth making visible.
- **Options:**
  - **(a) Required declaration in the replay** — the how-to gains a rule: every replay's
    header comment lists the out-of-loop events it scripts, and flags any whose *timing*
    (not just occurrence) is what makes the fixture reachable; the replay-author agent
    checks it.
  - **(b) Declaration in the example doc instead/also** — the flag lives in the example
    `.md` (co-spec / coverage notes), where session-shape assumptions are already
    discussed, and the replay header just points there.
  - **(c) Status quo** — event dependencies stay implicit in the script's step list.
- **At stake:** whether UX fragilities of the kind DQ-61/DQ-62 name are surfaced when a
  replay is authored, instead of discovered in later review.
- **What would resolve it:** a ruling on where the declaration lives (replay header, example
  doc, or both) and whether it is required or advisory; then a one-time sweep of existing
  replays.
- **Blocks:** nothing parked; purely an authoring-process convention.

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
- DQ-59 — How does a later answer attach to an already-materialized requirement? (fixture #6's `r2.answerIds: ["a2","a3"]`)
- DQ-58 — Fixture #21 is unreachable by any forward engine session: (a) a second intent cannot be captured before the first intent's grouping step fires, and (b) the "input feeds a read" edge can never be written on the input component
- DQ-61 — Should intent intake be wizard-led? An "anything else?" ask at chain-drain vs. relying on the unprompted "new line of thought" event
