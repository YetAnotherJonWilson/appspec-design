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

### DQ-51 — Does the order of items inside an AppSpec's top-level arrays mean anything? (replay compare vs hand-ordered fixtures)

- **Raised by:** builder step 3, milestone 4 — the replay of example #1 (grocery list) — 2026-08-02
- **Status:** queued
- **Maps to:** the schema's document-comparison convention (`schema/v0.md`, *Document conventions*: comparison is structural, annotations stripped, key order insignificant — it says nothing about array order); the milestone-3 harness rule "array order kept"
- **What the run hit:** The replay harness rebuilds a finished example's interview as a
  script of answers, runs it through the real engine, and requires the document that comes
  out to equal the committed example file. The interview replays perfectly and every piece
  of the document — every answer, requirement, data type, component, and view — comes out
  identical to its counterpart in the committed file. What differs is only the *position*
  of items inside three lists. The committed file's lists were hand-arranged for
  readability when the example was re-authored on 2026-07-03 (the picker heading and
  add-list form were added then, and the lists were laid out to read view-by-view). A real
  interview can only ever append items in the order they are created, and one case is
  provably unreachable: the committed file lists the "display the picker header"
  requirement (r5) *after* the "see the items on the opened list" requirement (r4), but r5
  is born in the same single wizard step as "see my lists" (r3) — the step that turns one
  classified answer into its requirement nodes materializes all of that answer's pieces at
  once — and r4 comes from a *later* answer. So no legal session can ever produce the
  committed order.
- **Options:**
  - **(a) Rule that top-level array order carries no meaning**, and have the replay
    comparison match the five node lists (answers excepted or included — answers do carry
    capture order) by id rather than by position. Cost: if emission order ever *should*
    matter (say, a UI that lists requirements in authoring order), a regression there
    would no longer be caught; and it quietly amends the schema's comparison convention,
    so the schema text should say it.
  - **(b) Re-order the committed example files to a session-producible order** (both the
    frozen copies in `appspec-wizard/fixtures/` and the canonical `examples/apps/*.appspec.json`
    here). Keeps the strict position-for-position comparison. Cost: hand-edits to ratified
    artifacts across up to 17 files — every re-authored or audit-touched example likely
    drifted the same way — and the hand-readability of the committed files (grouped
    view-by-view) is lost to creation order.
  - **(c) Treat the committed order as canonical and accept that #1 (and its like) cannot
    replay.** Cost: the 17-fixture conformance suite the plan counts on stops being
    reachable — this mostly defeats milestone 5.
- **At stake:** what the conformance suite actually certifies. Choosing (a) certifies
  content but not presentation order; choosing (b) certifies both but rewrites canon;
  choosing (c) gives up the suite's breadth.
- **What would resolve it:** one ruling on whether node-array order is part of an
  AppSpec's meaning, recorded in the schema's conventions section, plus the matching
  harness (or fixture) change.
- **Blocks:** milestone 4's final strict compare (pinned as an expected-failure test in
  `src/engine/replay-01.test.ts`), and milestone 5 (all 17 fixtures) behind it.

### DQ-52 — How does a later answer add a field to an already-modeled data type? (the OQ-flow-4 evolution sliver, forced by #1's own data model)

- **Raised by:** builder step 3, milestone 4 — the replay of example #1 (grocery list) — 2026-08-02
- **Status:** queued
- **Maps to:** OQ-flow-4 (how evolution events fit — `notes/wizard-flow.md`), which names exactly this example; the C4 plan's "v1 is forward-only with revision stubbed, but the stance should be explicit"
- **What the run hit:** In the grocery-list example, the user's first intent ("I want to
  be able to add an item") produces the `grocery-item` data type, and the wizard
  immediately asks for its fields. At that moment the user can give it a name field — but
  the committed example also gives `grocery-item` a second field: a *reference* pointing
  each item at the `List` it belongs to. `List` is born from the user's *second* intent
  ("I need multiple lists"), which hasn't been said yet. The wizard's field-type menu only
  offers "reference to X" for types that already exist, so at `grocery-item`'s field step
  the reference is not offerable; and once a type's field step is finished, nothing in the
  transcribed flow ever re-opens it — the field question's trigger only covers a type with
  no fields yet. The flow doc saw this coming: its open question OQ-flow-4 says a late
  answer like "I need multiple lists" should flow through the same templates but *add
  fields to existing types*, and adds "worth explicit examples once Example #1 reaches the
  point where A2's data-model consequence is wizard-modeled." The replay is that point.
- **Options:**
  - **(a) A revisit event.** Alongside the two existing out-of-loop user events (starting
    a new line of thought; asking to generate), add a third: "add a field to <existing
    type>", which re-queues that type's field-loop question. The loop machinery already
    handles everything after the re-entry. Cost: a new flow-level user event — a real
    piece of the OQ-flow-4 answer, decided now rather than as part of a full evolution
    design.
  - **(b) A trigger extension.** When a new data type is created, the wizard itself
    re-offers the field loop on existing types ("does grocery-item relate to List?").
    Cost: decides wizard-led evolution behavior (when to interrupt, for which types) —
    a bigger bite of OQ-flow-4 than (a), and it fires whether or not the user wanted it.
  - **(c) A v1 stand-in in the script only.** Keep the engine forward-only; have the
    replay script answer the reference field during `grocery-item`'s original field loop,
    before `List` exists (the engine accepts it — nothing validates a reference target's
    existence yet). Cost: the "reconstructed session" contains an answer the wizard could
    never have offered, so replay #1 certifies the engine against a session no user could
    have; the validator checklist would also eventually flag the forward reference.
  - **(d) Change the example** so the relation is authored differently (e.g. the reference
    lives on `List`, or the field is dropped). Cost: edits the schema's own worked
    instance — the canonical example — to fit the tool.
- **At stake:** whether v1's "forward-only, revision stubbed" stance survives contact with
  the very first fixture — and if it does (option c), whether the conformance suite is
  allowed to contain impossible answers; if it doesn't (a or b), how much of OQ-flow-4
  gets decided now.
- **What would resolve it:** a ruling picking one of the four (or a variant), plus — for
  (a)/(b) — the matching flow-doc note under OQ-flow-4.
- **Blocks:** milestone 4's final strict compare (the same pinned test as DQ-51), and any
  milestone-5 fixture whose data model carries a cross-type reference authored across
  intents (#2 shares #1's shape; others likely).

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
