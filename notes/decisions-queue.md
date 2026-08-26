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

### DQ-66 — The navigation question fires before the views it should link exist (and it never re-fires)

- **Raised by:** example #22 ("If you like…"), the first **driven** run — 2026-08-24
- **Status:** queued
- **Maps to:** a new question — worklist ordering territory (the same family as the queued
  DQ-50 "T0-before-T1 is worklist ordering" note); touches the flow's re-offer/ledger
  rules, not the schema.
- **What the run hit (the story, from scratch):** The app has six catalogs (movies, songs,
  albums, musicians, books, authors). Each catalog is a list component; clicking an item
  opens that thing's own detail page. In the flow, saying "clicking opens a detail page"
  (the drill-down answer, template T11) **creates the detail page's view immediately**. The
  catalog pages themselves, though, don't exist yet at that point: under the standing
  defer-placement idiom, the top-level pages are only created at the very end, in the
  placement pass (template T20). So mid-session the document briefly holds *only* the six
  detail views. That count tripped the navigation question (template T10 — "here's a menu
  linking all your views — keep, change, or remove?"), which triggers on "two or more views
  exist." It jumped ahead of the six pending placement questions. At that moment the only
  views a menu could reference were the six detail pages — and a menu between detail pages
  is meaningless; the menu the app actually needs links the six *catalog* pages (plus a
  follows page from a later round). T10 is also asked **once, ever** (an asked-ledger in
  its trigger), so "answer it later" is not an option the flow offers.
- **The wall as declared:** `no-legal-answer` at T10. The session file
  (`../appspec-wizard/sessions/22-if-you-like.json`) holds the full transcript and the
  wall's `need` verbatim; the question as presented offered `menu / forward-back / direct`
  plus keep/change/remove over the six detail views only.
- **Why no fixture ever hit this:** every replay that has chrome navigation (#11 menu,
  #12 forward-back, #13 direct) built its views through the final placement pass with no
  drill-downs, so T10 fired *after* all views existed; every replay with drill-down detail
  views (#3, #6, #9) declined navigation. The combination "drill-down-created views + chrome
  navigation" had never been exercised — the driven run's first genuinely new state.
- **Options (laid out, not recommended):**
  1. **Order the worklist so placement precedes navigation:** let the pending T20
     (placement) items drain before a triggered T10 takes the floor. Cost: a global
     worklist-priority rule where today floor-taking is trigger-order; may ripple into
     other trigger-vs-queue races (the DQ-50 family).
  2. **Drop T10's asked-ledger — re-offer navigation when the view set grows:** T10
     becomes re-offerable (like T6's attach loop), each firing proposing a menu over the
     *current* views; the last firing is the binding one. Cost: re-answer/supersede
     semantics for a component that was already created whole (the nav component's
     config would need revision machinery the flow deliberately lacks).
  3. **Add an explicit late door — a `revisit-nav` user event** (the DQ-52 `revisit-fields`
     / DQ-60 `revisit-method` pattern): T10 declined mid-session stays declinable, and the
     builder re-opens navigation deliberately once the real views exist. Cost: one more
     out-of-loop event; the honesty rule (DQ-63) needs a story for when firing it is
     plausible.
  4. **Sanction forward references in nav answers:** allow the menu to name view ids the
     defer-placement pass will mint later (validated at emission, not at answer time).
     Cost: breaks the "every domain value is a VIEW REFERENCE, never free text" invariant
     mid-session; the late-reference precedents (DQ-52/DQ-60) chose explicit doors over
     forward promises, so this would reverse that stance.
- **At stake:** whether chrome navigation is usable at all in any app whose lists drill
  into detail views — under current rules those apps can only ever decline navigation.
  That is most catalog-shaped apps, so the gap is broad, not a #22 quirk.
- **What would resolve it:** a ruling picking one mechanism (or a different cut), promoted
  into `decisions.md`, propagated into `notes/wizard-flow.md` (T10's trigger/ledger prose)
  and the engine, plus — for options 2/3 — the re-offer/event semantics spelled out.
- **Blocks:** example #22 entirely (the driven session stopped at the wall; rounds still
  unexpressed: create-missing-thing, follows + Bluesky import, the follows-filtered
  recommendation lens — including anticipated pressure points 1 and 2, which the run never
  reached).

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
- DQ-62 — Can the input-feeds-read wire (T11 species B) be authored after formation? The late-second-intent ordering makes the wired two-component shape unreachable
- DQ-63 — Replay-authoring convention: must a replay declare its out-of-loop user-event dependencies (and their timing sensitivity)?
- DQ-60 — Can T16 author fixture #6's methods layer? Three gaps: no bind-existing arm (method reuse), a one-sided `methodIds` edge under T15-before-T16 dispatch, and no `description` slot
- DQ-64 — Fixture #8's `card:req-fanout` is unreachable: one requirement can never bind several data types, and T15 can never fan it out into per-type components
- DQ-65 — The DQ-64 attach loop cannot create a SECOND new data type on the same requirement: T7/T8's per-requirement ledger keys block the repeat modeling sub-flow
