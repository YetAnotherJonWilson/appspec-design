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
- **Status:** under-review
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
- **Prepared for ruling (2026-08-27):**
  - *The story, from scratch:* App #22, "If you like…", is a shared catalog of six kinds of
    things (movies, songs, albums, musicians, books, authors) where people publish "if you like
    X, try Y" recommendations and read only the ones written by people they follow. The builder's
    first intent was "browse, filter and search the six catalogs." The wizard modeled six thing
    types, six reads, six methods and six list components, then asked the drill-down question
    (T11, "when someone selects an item in this list, what happens?") six times; "open a detail
    page" creates that page on the spot. The catalog pages themselves are made only by the
    placement pass (T20, "which page does each piece go on?"), and its six questions were queued
    but waiting. So the document briefly held six detail pages and nothing else, which tripped
    the navigation question (T10, "here's a menu linking all your views — keep, change, or
    remove?"), which fires once two or more pages exist. It took the floor at step 105, ahead of
    the six placements. **One correction to "What the run hit" above:** trigger order did not put
    T10 first. The worklist (the queue that picks the next question) follows the DQ-50 rule —
    finish one intent's questions before another's — and prefers items tagged with the intent in
    progress. Placement questions are global and carry no tag; the T10 queued by the drill-down
    answer carried intent a1's tag, so it beat six earlier-queued untagged placements.
    `Worklist.next()` on main confirms it (the in-chain pool is taken first). T10 is also asked
    once, ever: the asked-ledger (the session's memory of questions already put, kept so a
    declined default does not re-fire) blocks a second firing. The floor offered `menu (max 1) /
    forward-back (max 1) / direct (multiple)` over the six detail pages; the wall's `need` reads
    in part: keep or customize "can only reference the six detail views … decline permanently
    forfeits chrome nav leaving the six catalogs unreachable, and answering with not-yet-minted
    view ids … has no sanctioning idiom." The driver declared `no-legal-answer`. The run's own
    legibility note: nothing on screen says the question never returns, so a real builder would
    most likely decline and ship six catalogs with no way to reach them.
  - *Precedents:*
    - 2026-05-27 DQ-6 — navigation is page-level structure, gated behind two or more pages and
      auto-defaulted as the inherited wizard does. Every option keeps that trigger; option 1
      changes when it dispatches, option 2 how often it fires.
    - 2026-06-21 DQ-34 — two or more pages with no navigation is a legal finished app. Why a
      decline is legal, and why no gate reports an unreachable page (the silent outcome options
      1 and 3 leave for a page added late).
    - 2026-06-23 DQ-37 / 2026-07-03 DQ-45 — the menu's config shape and must-match component
      type. No option changes the shape; option 2 rewrites a config written whole, option 4 adds
      an emission-time check on the page ids it names.
    - 2026-07-03 DQ-48 — the placement pass is created (default: one page holding everything);
      the generation gate catches unplaced components, not unreachable pages. The late minting of
      pages is this ruling's design.
    - 2026-07-23 finding 10 — the asked-ledger is session state; "T10's declined default menu"
      is its named example. Option 2 carves T10 out; the others keep it.
    - 2026-07-31 DQ-50, its 2026-08-01 addenda, 2026-08-16 DQ-58(a) — depth-first per intent,
      queued order within a chain, six invariants added one at a time from forcing examples. The
      cause of the early firing; option 1 adds a seventh invariant in the same style, though
      DQ-50 also rejected "layer priority" as a policy, which placement-before-navigation
      resembles in miniature.
    - 2026-08-02 DQ-52 / 2026-08-19 DQ-60 — a reference to something not yet existing is handled
      by an explicit user event, never a forward promise; DQ-52 also rejected a wizard-led
      trigger extension. Supports option 3's shape; option 4 reverses it for navigation; option
      2's automatic re-ask is the wizard-led move DQ-52 declined (2026-08-17 DQ-61 later ruled an
      end-of-chain intake re-offer "not an interruption," which option 2 could cite or not).
    - 2026-08-03 DQ-53 — a join re-opens a realization via the `reopens` hook; a general
      "revisit a component" event was rejected as wider than its example. Option 2 is the first
      template to re-open itself; option 3's event is narrower than the rejected one.
    - 2026-08-17 DQ-63 — replays declare user events with motivation and timing, and a
      timing-sensitive event "is a UX fragility worth a DQ." Option 3's event is
      timing-sensitive. **Pulls against DQ-52/DQ-60**, which point to a user event.
    - 2026-08-16 DQ-58(b) — the item-level `routed` sweep exemption; option 3 leans on it.
  - *Per option:*
    1. **Placement first.** A seventh dispatch invariant: a queued T10 waits while any T20 is
       pending, across chains. Cost: a cross-chain rule where the six existing ones are
       within-chain or at intake; and it fixes only the "fires too early" half — a page added in
       a later round never joins the menu and nothing says so. Trial (`option-1.md`): 14 non-test
       lines, 158 tests, no replay moved; #22 got three rounds further; a probe emitted with the
       follows page unreachable and no gate item. Consistent with DQ-50's practice and finding
       10; leaves DQ-34's silent unreachable page. At the screen: place, then link — reads
       naturally; but the menu's contents depend on the order intents were voiced.
    2. **Re-offer when the page set grows.** T10 loses its once-ever key, fires whenever the
       page set differs from the last one it asked about; the latest answer replaces the menu (a
       decline removes it). Cost: the revision machinery the flow deliberately lacks — about
       twenty lines of replace/remove logic, a persisted session field, a template re-opening
       itself. Trial (`option-2.md`): 156 tests, none new, the new paths covered by no fixture;
       T10 fired three times; the third firing picked up the follows page unprompted; the revised
       menu lands on a new page only if the builder named it at that page's placement. Carves
       T10 out of finding 10 and DQ-61's examples; sits beside DQ-52's posture. At the screen:
       the same prompt three times; the first still asks the builder to decline without being
       told it returns, and a later "keep" silently overwrites a customized menu with the default.
    3. **A "revisit navigation" door.** A sixth user event re-queues T10 when two pages exist and
       no menu does; refused otherwise. Cost: one more affordance to know about; and once a menu
       exists the door is shut, so a top-level page added after it is stranded. Trial
       (`option-3.md`): 31 non-test lines, 160 tests; the only main session that emitted (13
       pages, a seven-item menu) — though that rests on its driver answering the later method
       question the other three walled on. Matches DQ-52/DQ-60 and DQ-58(b); strained by DQ-63's
       timing signal. At the screen: the first question is unchanged; "remove it, come back
       later" is invisible without a guidance sentence; the timing burden is the builder's.
    4. **Forward references.** T10 says a menu may name pages not yet created; the promise is
       checked only at emission. Cost: reverses DQ-52/DQ-60 for navigation alone; a broken
       promise ends in a dead end at finish with nothing left to answer. Trial (`option-4.md`):
       157 tests; seven promised pages, all kept; a side session emitted; a second that stopped
       early walled `incomplete-document` with no door. Also required surfacing `guidance` for
       every template, which the engine never did. At the screen: the permission is on the
       question, the obligation is not on the placement question; a typo in a page id surfaces
       only at finish.
  - *What the evidence settles / does not settle:*
    - Settles: each mechanism carries #22 past the wall and moves none of the 19 replays; the
      early firing is the DQ-50 chain preference; only option 1 stops it, the others make it
      survivable; a page added after the menu exists is picked up only under option 2 (or under 4
      if promised); the gate is silent about an unreachable page under every option; no fixture
      reaches the drill-down-plus-chrome state, so the new paths rest on one driven session and a
      few unit tests.
    - Does not settle: whether the first question should ever be asked over detail pages;
      whether replacing a whole menu is "revision"; whether "decline now, return later" is fair
      to ask; what a broken promise should do; whether the default menu should list detail pages
      at all (every trial trimmed a twelve- or thirteen-item default — adjacent, not this
      question). Separately: all four trials reached the same wall or near-wall at the round-4
      method question (T16, "recommendations from people I follow" — no slot for a reader-relative
      filter on an aggregation). That is the co-spec's anticipated pressure point 1, independent
      of DQ-66, and needs its own queue entry.
  - *The questions only the user can answer:*
    1. Should the wizard ever propose a menu before the pages a menu would link exist, or should
       the navigation question always wait until placement has run?
    2. When a later intent adds a top-level page after a menu exists, should the menu be revised
       automatically, only on the builder's request, or not at all?
    3. Does replacing an already-created menu whole count as the revision machinery the flow
       deliberately lacks, or is a page-set-driven re-ask an ordinary forward step?
    4. Is a promise to a page that does not exist yet acceptable in a navigation answer, given
       DQ-52 and DQ-60 chose explicit doors over promises — and if so, what happens when it is
       broken?
    5. Is "decline now, come back later" a fair thing to ask of a builder if the prompt says so,
       or must the honest first answer always be final?
    6. Is a page nobody can reach a defect the generation gate should report, or a legal outcome
       under DQ-34?
  - *Propagation, per option* (each trial drafted the flow prose on its branch; none touches
    `open-questions.md`, whose flow slivers live in `wizard-flow.md` OQ-flow-4; every option
    re-drives #22 from step 105 and meets the T16 wall next):
    1. `decisions.md` ruling, noting T10 stays asked-once. `wizard-flow.md`: *Two layers*
       invariant list, T10 *Trigger*, one T20 *Interplay* sentence, one T11 clause — branch
       `trial/dq66-opt1`, `docs/proposed-flow-DQ-66-option-1.md`. `schema/v0.md`: nothing.
       Engine: `src/engine/worklist.ts` + tests, `docs/replay-authoring.md`. Replays: none move.
    2. `decisions.md` ruling plus carve-outs of finding 10's and DQ-61's "declined T10" examples.
       `wizard-flow.md`: T10 *Trigger*, *Mutation*, a "last firing binds" bullet, the ledger
       paragraph of *Two layers*, one T20 and one T11 clause — `trial/dq66-opt2`,
       `docs/proposed-flow-DQ-66-option-2.md`. `schema/v0.md`: nothing. Engine:
       `src/templates/t10-nav.ts`, `src/templates/support.ts`, `src/engine/engine.ts`,
       `docs/replay-authoring.md`; the re-fire/replace/remove paths need tests. Replays: none move.
    3. `decisions.md` ruling with the DQ-63 honesty story and what the event refuses.
       `wizard-flow.md`: T10 *Trigger* plus a "sixth user event" bullet, one T20 and one T11
       sentence, the event enumeration, an OQ-flow-4 paragraph — `trial/dq66-opt3`,
       `docs/proposed-flow-DQ-66-option-3.md`. `schema/v0.md`: nothing. Engine:
       `src/engine/engine.ts`, `src/engine/replay.ts`, `src/driver/driver.ts`, `docs/driving.md`,
       `docs/replay-authoring.md`. Replays: none move; a future #22 replay declares
       `revisit-nav ×1` with a precondition.
    4. `decisions.md` ruling recording the DQ-52/DQ-60 reversal for navigation and the broken-
       promise behaviour. `wizard-flow.md`: T10 *Response mode*, *Mutation*, a *Forward
       references* bullet, T20 *Interplay*, a T19 note — `trial/dq66-opt4`,
       `docs/proposed-flow-DQ-66-option-4.md`. `schema/v0.md`: no shape change; a note that
       `viewIds ⊆ views` is checked at emission. Engine: `src/templates/t10-nav.ts`,
       `src/engine/engine.ts` (`holes()`, `present()` surfaces `guidance`),
       `docs/replay-authoring.md`, `docs/driving.md`. Replays: none move.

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
