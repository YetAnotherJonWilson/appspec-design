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

### DQ-57 — The merge event: how does a session unify two already-realized, already-placed components into one?

- **Raised by:** example #21 (feed viewer built as two components, then merged) — 2026-08-15
- **Status:** queued
- **Maps to:** **OQ-flow-4, the merge sliver** (`notes/wizard-flow.md` — "merging two
  components (forcing example #21 queued 2026-08-14)", explicitly stubbed by the DQ-53
  session). The example's pre-identified BLOCK item ("the merge event itself"), with the
  pre-identified survivor-identity and edge-dissolution items folded in (assessed not
  genuinely separable — each is meaningless without the event).
- **What the run hit:** Phase 1 built the #5 feed viewer the other legitimate way, all
  Green: `c-handle-picker` (open-terminal `do-ui` input, the DQ-20 shape) and `c-feed`
  (`list` over `dt-post`, carrying the DQ-19 projection), wired by
  `c-handle-picker.parameterizes = "c-feed"` (T11 species B, first wizard-flow exercise),
  both placed on `v-feed`. Then the co-spec's late intent — *the input and the feed should
  be one integrated piece* (the same judgment the consumer-cardinality criterion reaches) —
  had no next step. T15's DQ-53 **join** arm needs a *new, ungrouped* requirement landing on
  an existing component; here both requirements are already bound to already-realized,
  already-placed components, so T15 never triggers. The DQ-52 revisit event re-enters a
  type's field loop only. No template or user event in `notes/wizard-flow.md` merges two
  components. The run stopped **before** capturing the intent as an Answer node, because
  even the intake vehicle is part of the open ground (see options).
- **Open ground the ruling must cover** (from the co-spec's phase-2 sketch, confirmed by
  the run):
  1. **What the event is and where it lives** — template arm vs. out-of-loop user event,
     and its intake vehicle (answer-borne or pointing).
  2. **Survivor identity/naming** — which component id/name the merged piece carries, or
     whether a fresh id is minted. NB the #5 fixture's `c-feed-viewer` matches *neither*
     natural phase-1 id, and structural comparison (DQ-51) pairs nodes **by id** — so
     "the merged document equals the committed #5 fixture" is literally satisfiable only
     if the event lets the id/name land on `c-feed-viewer` (fresh mint from a user-supplied
     name, a rename step, or the equality claim is loosened).
  3. **Binding union** — `requirementIds` and dataType/method edges union into the
     survivor (the DQ-53 formation-copy rule extended to a whole component's bindings).
  4. **Parameterizes-edge dissolution** — the edge's two ends become one component.
     Silent removal (an edge from a node to itself is an illegal state removed by
     construction) vs. a confirming step (the no-silent-default posture, DQ-8 — though
     that posture has so far governed *authored* slots, not cleanup of a state the user's
     own merge choice made meaningless). Folded here, not separate: the question cannot
     arise without the event.
  5. **Whether the intent leaves an `answers[]` trace** — couples to (1): an answer-borne
     event adds a third answer node the #5 fixture does not have (its `answers[]` is
     a1/a2 only); a pointing user event leaves the document's answers untouched. Decides
     whether fixture equality can include `answers[]`.
- **Likely resolvable by precedent once the event exists (NOTE, not part of the fork):**
  the merged component's **realization** — DQ-53's clear-and-re-ask rule (realization
  cleared, T12's standing trigger re-fires; the honest answer for the input-atop-list
  compound is `open` + re-authored `openDescription` + block-or-accept). The **DQ-56
  composition check comes out clean**: `dt-post`'s projection and cardinality were already
  snapshotted by phase 1's `list` realization (write-once union), so the merged re-ask has
  nothing left to author type-side. **Placement**: T20's rules nearly cover it — DQ-53
  says "placement stands", but here *two* slots in `v-feed.componentIds` collapse to one
  (the donor's slot must vacate), a small clause DQ-53's single-component wording does not
  literally state. Both are flagged so the ruling can absorb them in a sentence each, not
  options requiring their own forks.
- **User constraint (2026-08-15, recorded during review — governs whichever option wins):**
  the merge must **not** discard the children's concrete renderings. As built, `c-feed` is
  `list`-realized (first-party, render derived from the data) and `c-handle-picker` is
  `open` with its own accepted description; fusing both into one fresh `open` component —
  the natural end state of (a)–(d), and the #5 fixture's literal shape — re-authors the
  whole render as prose and loses the list's derived rendering (exactly the T12
  render-cost guidance's trap). The ruling should preserve the children.
- **Options** (laid out, none recommended):
  - **(a) Extend T15 with a merge arm** (generalize DQ-53's join): a user event re-enters
    T15 pointing at two existing components; the survivor absorbs the other's
    `requirementIds` + data/method edges, the donor is deleted, realization cleared per
    DQ-53. *Trade-offs:* keeps all grouping judgment in one template and reuses the join
    machinery; but T15's trigger is graph-state-driven (ungrouped requirements) and this
    needs a user-initiated entry anyway, so the "arm" is really a new event wearing T15's
    name — and the join arm's asymmetric survivor (the named existing component) may not
    generalize cleanly to a symmetric two-component pick.
  - **(b) A new out-of-loop user event** ("merge two components"), the DQ-52 precedent:
    user points at two components; the engine unions bindings into the survivor, deletes
    the donor, dissolves a parameterizes edge whose ends coincide, clears the realization
    (T12 re-fires), collapses the placement slots. *Trade-offs:* symmetric with the
    ratified revisit-fields event and decides nothing about T3/T15; but mints a new user
    event from one example (the DQ-52 session accepted exactly that for its sliver), and
    the un-join/split counterpart stays parked — a later split ruling might have wanted a
    shared shape.
  - **(c) Answer-driven through T2 → T3:** honors "evolution uses the same machinery"
    (decisions.md 2026-05-18) most literally. *Trade-offs:* no T3 cell holds a
    structure-revision intent — the four-cell set is scoped to in-session on-screen
    capabilities (DQ-44), so this either grows the closed classification surface (heavy —
    touches the closed-top vocabulary) or lands answer-zero + a separate mechanism (the
    answer records honestly as an inert node, and some event from (a)/(b) still has to
    exist — so (c) reduces to (a)/(b) plus an extra answer node the #5 fixture lacks).
    Finding 18's precedent cuts the other way: a framework-shaped intent may enter by a
    closed choice rather than free text.
  - **(d) Decompose into existing vocabulary — remove both, re-form:** un-place and
    remove both components, returning r1/r2 to ungrouped, so T15's standing trigger
    re-fires and the *ratified one-integrated arm* rebuilds the compound (fresh id —
    which would incidentally explain a neither-phase-1-id fixture like `c-feed-viewer`).
    *Trade-offs:* no new merge construct at all; but a component-removal user event is
    *also* unspecified (a second hole in place of the first), the session loses
    continuity (ledger outcomes, acceptedAsTerminal sign-offs re-asked), and "merge"
    becomes an indirect two-step no user would recognize as one action.
  - **(e) (added 2026-08-15 at user direction) Merge as composition — wrap, don't fuse:**
    the merge event (vehicle per (a)/(b) — the user's current lean is (b)'s pointing
    user event) creates a **container** holding both existing components as children,
    reusing the **DQ-49 composite bookkeeping wholesale**: children stay first-class in
    `components[]` with all their own bindings and realizations, leave `v-feed`'s
    top-level `componentIds` (the container alone sits there — the two-slots-collapse
    question answers itself), and slot placement counts as placed at T19. The
    parameterizes edge **survives intact** — its ends remain distinct components — so
    edge-dissolution (open-ground item 4) evaporates rather than needing a rule. No
    realization clear/re-ask on the children. *Open sub-forks this option carries:*
    (i) the container's source — a DQ-49 composite needs a *published* definition with
    a slot contract, and no generic stack/container definition exists today (it would
    be hypothetical); the alternative is a **first-party curated container** (a closed
    `componentType` using `bindings.slots`, the pathway DQ-49 §2 explicitly anticipated)
    — which must answer DQ-46's rejection of semantics-free grouping (here the wrapper
    arguably *carries* semantics: the internal parameter tie). (ii) **Requirement
    linkage** — DQ-49 §5 has the composite bind its own requirement; this wrapper has
    none (r1/r2 stay with the children), so a requirement-less container is new ground.
    (iii) **The example's target end state changes**: the merged document can never
    equal the #5 fixture (one open component); the co-spec's "Target end state" would
    be amended to "a second, different-but-legitimate realization of the same app" —
    a co-spec change only the user can make. *Trade-offs:* honors the render-cost
    guidance and keeps every trace line; but it redefines "merge" (the two pieces are
    grouped, not unified — arguably what the builder's "one integrated piece" intent
    actually wants), and it opens the curated-container question (a) – (d) avoid.
- **At stake:** the shape of component-layer evolution. Choosing an event that can't
  state survivor identity deterministically breaks replay/conformance against committed
  fixtures (DQ-51 pairs by id); choosing (c)'s classification growth touches the
  closed-top requirement surface for a non-requirement need; choosing (d) trades one
  missing event for another. The reverse sliver (split/un-join) is still parked — the
  ruling here sets the pattern it will likely mirror.
- **What would resolve it:** a ratified merge event — its home (template arm vs. user
  event), intake vehicle + answers[] trace, survivor-id/name rule, binding-union rule,
  edge-dissolution behavior, and one-sentence confirmations of the realization-re-ask and
  placement-collapse precedents — promoted into `notes/wizard-flow.md` (and
  `decisions.md`/OQ-flow-4). Then #21's phase 2 can run to the fixture-equal end state.
- **Blocks:** #21 phase 2 (the merge, the example's whole purpose — status `blocked`).
  Phase 1's graph stands and blocks nothing else; no other example depends on this.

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
