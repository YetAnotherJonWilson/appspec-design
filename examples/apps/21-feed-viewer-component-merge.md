# Example #21 — Feed viewer, built as two components, then merged

**Status: complete** — interview run 2026-08-15 in two phases plus a same-day completion
run. Phase 1 (the two-component authoring) built Green end to end on ratified ground;
phase 2 (unify the two components) hit the expected wall and queued **DQ-57**, **ratified
same day**: combining two components is a user event ("combine components") that wraps
them in a first-party `group` component — composition, never fusion. The completion run
fired the ratified event, emitted the self-contained
`21-feed-viewer-component-merge.appspec.json` — a **second legitimate realization** of the
#5 app, per the amended target — and entered coverage (the new `evolution:combine-group`
axis + incidentals). A **session-shape forcing example**: same app as #5 (the Bluesky feed
viewer), but the session builds it the *other* legitimate way — two separate components
wired by a parameter edge — and then a late answer asks to unify them. Forced (and
settled) the **merge sliver of OQ-flow-4** ("merging two components"), explicitly stubbed
since the DQ-53 session, awaiting exactly this example.

## Definition (co-spec draft)

The app is the #5 Bluesky feed viewer, unchanged: the user picks a handle; the app reads
that account's posts from the public Bluesky appview and displays them; the app owns no
data. What is new is the *session*, in two phases:

1. **Build it as two components.** The builder answers the same two intents as #5, but at
   the grouping step keeps the handle input and the feed display as **separate
   components**: an input component (no data, open-realized — the DQ-20 shape) and a feed
   list component (`list`-realized over the network post type, carrying the DQ-19 field
   projection). The input's value feeds the list via the modeled **parameterizes** edge
   (T11 species B — the "a `do-ui` input feeds a separate read" wire). Both are placed on
   the one view, input above list.
2. **Then ask to unify them.** A late answer expresses that the input and the feed should
   be **one integrated piece** (the builder wants the compound — the same judgment the
   consumer-cardinality criterion reaches: the input has one consumer and no purpose of
   its own). The wizard must now **merge two already-realized, already-placed components
   into one** — the event the flow does not yet have.

**Target end state (amended 2026-08-15 with the DQ-57 ruling — supersedes the original
fixture-equality target):** the combined document is a **second legitimate realization of
the same app**, NOT a copy of `05-bluesky-feed-viewer.appspec.json`. One `group` component
(binding no requirement) holds `c-handle-picker` and `c-feed` in its ordered `children`
slot; both children keep their realizations, bindings, and the internal `parameterizes`
edge; the group alone sits on the one view. Where #5's single open compound describes its
whole render in prose, this document keeps the list's derived rendering — the richer
document, by the ruling's design. The #5 document remains the *formation-time* authoring
of the same app, for contrast, not an answer key.

## Target coverage

**Drives:** the **merge sliver of OQ-flow-4** (the forcing purpose — a new evolution
event/template). Along the way phase 1 gives the **parameterizes component-target species
(T11 species B)** its first wizard-flow exercise (#6 remains that species' committed
coverage owner — its search inputs are the genuine standing case; this example does not
discharge that debt, it just walks the wire earlier).

**Isolation:** everything except the merge event is already-ratified ground (#5's own
axes, DQ-20, DQ-19/finding-15, DQ-56, DQ-53's re-ask machinery), so any wall is
attributable to the merge alone.

**Does NOT cover:** the split/un-join sliver (the reverse direction — still parked);
methods/aggregation (#6); any new data axis (none — the app owns no data).

## Provisional model sketch — pre-interview, NOT decided

Phase-1 graph (all ratified ground): answers `a1`/`a2` verbatim from #5; `r1` (`do-ui`,
pick a handle) → its own open-terminal input component; `r2` (`read`, see the posts) →
`dt-post` (`already-on-network`, NSID `app.bsky.feed.post`, `read-appview`) → a
`list`-realized feed component whose realization answer carries the DQ-19 picks (`text`,
`createdAt`, cardinality `collection`); a `parameterizes` edge input → read; one view
holding both, input first.

Phase-2 sketch (the undecided part — the run must surface it, not decide it): some user
event or template arm merges the two components. The open design ground includes at
least: what the event is and where it lives; which component id survives (or whether a
fresh id is minted — the #5 fixture's `c-feed-viewer` matches neither natural phase-1
id); how bindings union; whether the parameterizes edge dissolves silently once its two
ends are one component or needs a confirming step; whether the merged realization is
cleared and re-asked (the DQ-53 parallel — with the open realization as the honest
answer for the compound); and how two placement slots on the view collapse to one.
Interplay to watch: `dt-post`'s projection was already snapshotted by the phase-1 list
realization (write-once union), so the merged re-ask should have **nothing left to
author** on the type — a clean check that DQ-56's payload and the merge compose.

## Where a run will block

- **The merge event itself** — no template or user event in `notes/wizard-flow.md`
  merges two components; the run cannot proceed past the phase-2 intent without one.
  BLOCK (the example's purpose).
- **Survivor identity / naming** — which id and name the merged component carries.
  Expected to be part of the same Red, not a separate one.
- **Parameterizes-edge dissolution** — an edge whose two ends become one component.
  Expected inside the same Red; if the run finds it separable, queue it separately.
- **Realization + placement of the merged component** — likely resolvable by the DQ-53
  re-ask precedent and T20's placement rules once the merge event exists; NOTE, may not
  block on its own.

## Notes for running the interview

- Run only after the co-spec is agreed and the example is queued. One run, block-on-Red;
  the expected outcome is `blocked` with one well-framed DQ (the merge event), not
  `complete`.
- Phase 1 must stay strictly on ratified ground — if any phase-1 step surfaces a Red,
  that is a genuine finding (it would mean the two-component path itself has a hole),
  queue it separately from the merge Red.
- The #5 file (`05-bluesky-feed-viewer.md`) documents both authorings of this app; its
  "Completion run" section is the narrative source for phase 1's intended shape.

---

## Established (run output) — interview run 2026-08-15

Phase 1 ran entirely Green (all ratified ground — no phase-1 finding). Phase 2 stopped at
its first step: the merge event did not exist in `notes/wizard-flow.md`, queued as
**DQ-57** — ratified same day; the completion run below fired the ratified event and
finished the example. Component ids below reuse the #5 file's superseded 2026-06-04
two-component authoring's names (`c-handle-picker` + `c-feed`) — the established naming
for exactly this shape; the co-spec names no ids.

### Phase-1 session (Green, in dispatch order)

- **T0** — fit framing; advisory, no mutation (session ledger). The app is pure PDS-data
  display — core fit.
- **T1** — `archetype = "know-led"` (the #5 ratified value; the co-spec says the app is #5
  unchanged). App metadata (DQ-48): `app.name = "Bluesky Feed Viewer"`,
  `app.description = "Shows posts from a chosen Bluesky handle/feed, read from the public
  Bluesky appview. Owns no data."` (the #5 app, verbatim from its committed document).
- **T2 ×2** — Answers verbatim from the co-spec/#5 Definition; a1's answer queues the
  chain-drain re-offer (amended 2026-08-17, DQ-61 — originally narrated as the builder
  signaling a new line of thought), so a pending T2 sits through a1's chain and captures
  a2 the moment that chain reaches grouping:
  - `a1` — "The user picks a handle."
  - `a2` — "The app reads that account's posts from the public Bluesky appview and
    displays them."
- **a1's chain:** T3 (substrate: no stored data — the handle is a transient parameter;
  actor: the user) → **`do-ui`**; T3.5 keep-as-one → `r1` — *"pick a handle/feed to
  view"* (`answerIds: ["a1"]`); T4 confirms. T15 queued, **deferred** (invariant 6,
  DQ-58 — the second intent's T2 is pending; then invariant 4, once a2's T6 arrives).
- **a2's chain:** T3 (substrate: yes — posts are records; actor: the app) → **`read`**;
  T3.5 keep-as-one → `r2` — *"see the posts from the chosen account"*
  (`answerIds: ["a2"]`); T5 confirms. **T6** → *already out on the network*: creates
  `dt-post` (`source: "existing-lexicon"`, `lexicon.nsid: "app.bsky.feed.post"`, empty
  `fields[]`), writes `r2.dataTypeIds = ["dt-post"]` (finding 9); T7–T9 skipped (DQ-19).
  Read-serving follow-up (finding 13): **direct** — the external publisher's own
  aggregation is its business, no T16. **T13** → `topology: "read-appview"` (re-supplying
  the co-spec's "read from the public Bluesky appview"). T17 not queued (not an owned
  type).
- **T15** — the one-vs-two ask, dispatched on a2's chain once both intents' chains have
  drained and a2's re-offer is answered "that's everything" (DQ-58; DQ-61's exit is
  chain-transparent), guidance shown (the consumer-cardinality criterion voices
  the one-integrated default). **The builder overrides to two separate components** — the
  co-spec's phase-1 directive; overriding the pre-answer is T15's ratified surface.
  Forms:
  - `c-handle-picker` — binds `r1`; no data.
  - `c-feed` — binds `r2`; formation copies `r2`'s edge → `bindings.dataTypeIds:
    ["dt-post"]`.
  Queues T11 species B + T12 for each.
- **T12 (c-handle-picker)** — the DQ-20 shape for a no-data `do-ui` input realized
  separately: `componentType: "open"`, `openDescription: "a handle/feed input"`,
  block-or-accept → `acceptedAsTerminal: true`. No `origin` (open sets none). Guidance
  (open-cost note) shown.
- **T12 (c-feed)** — `componentType: "list"` (derived `origin: "first-party"`). The same
  answer carries the DQ-19 projection from the live-consulted lexicon —
  `dt-post.fields[]` = `text` (`text`, required) + `createdAt` (`date`, required); author
  identity is appview-ambient (not projected), `embed` (a union) not bound so not
  projected — and the finding-15 cardinality snapshot: record-key scheme not
  `literal:self` ⇒ `dt-post.cardinality: "collection"`. No `componentConfig` (a plain
  list derives its render; the #1 precedent).
- **T11 species B** — routed by T15's two-linked answer, targeted at the input (DQ-58):
  `c-handle-picker.parameterizes = "c-feed"` — the component-target species'
  first wizard-flow exercise (#6 remains its committed coverage owner).
- **T20** — default one view holding everything, authoring order = co-spec order (input
  above list): `v-feed` — "feed viewer" — `componentIds: ["c-handle-picker", "c-feed"]`.
- **T11 species A** — trigger live (`c-feed` is a `list` over a collection type): "when
  someone selects an item, what happens?" → **nothing** (the target end state has one
  view, no drill-down; session ledger, no mutation).
- T10 not triggered (<2 views); T19 not reached (generation not requested — phase 2
  arrives first).

### Final graph (standing — phase 1 plus the phase-2 combine event)

- **Answers:** `a1`, `a2` (above; the combine event is not answer-borne — no `a3`).
- **Requirements:** `r1` (`do-ui`, ← a1) · `r2` (`read`, ← a2, `dataTypeIds:
  ["dt-post"]`).
- **DataType:** `dt-post` — post · `collection` · `existing-lexicon`
  (`app.bsky.feed.post`, NSID-only) · `read-appview` · fields `text` + `createdAt` (the
  DQ-19 projection, accreted by `c-feed`'s binding).
- **Components:**
  - `c-handle-picker` — "handle picker" · binds `r1` · `componentType: "open"` ·
    `openDescription: "a handle/feed input"` · `acceptedAsTerminal: true` ·
    `parameterizes: "c-feed"` (after phase 2: the group's internal wiring, intact).
  - `c-feed` — "feed" · binds `r2` + `dt-post` · `componentType: "list"` ·
    `origin: "first-party"`.
  - `c-feed-viewer` — "feed viewer" · **`componentType: "group"`** (phase-2-minted by
    the DQ-57 combine event) · binds NO requirement · `bindings.slots.children =
    { componentIds: ["c-handle-picker", "c-feed"] }` (ordered — the prior view order,
    input first) · `origin: "first-party"` (derived).
- **View:** `v-feed` — "feed viewer" · `["c-feed-viewer"]` (the group took the earlier
  child's position; both children left the top level — slot placement counts as placed).

### Phase 2, first entry — blocked, queued DQ-57 (ratified same day)

The co-spec's late intent — *the input and the feed should be one integrated piece* —
had no honest next step at the time of the run:

- **No template or user event merges two components.** T15's DQ-53 join arm needs a
  *new, ungrouped* requirement to land on an existing component — here both `r1` and `r2`
  are already bound to already-realized, already-placed components, so T15 has no
  trigger. The DQ-52 revisit event re-enters a *type's field loop* only. Nothing else
  touches formed components.
- **Even the intake vehicle is open**, so the run stopped *before* capturing the intent
  as an Answer node: if the merge is answer-borne (T2 → T3), no T3 cell holds a
  structure-revision intent and answer-zero would falsely record it as inert; if it is a
  pointing user event (the DQ-52 shape), no answer node exists — which also decides
  whether the merged document's `answers[]` can equal the #5 fixture's two. Creating `a3`
  would have pre-decided part of the Red, so it was not created.
- Survivor identity/naming, binding union, and parameterizes-edge dissolution are folded
  into the same Red (not genuinely separable — each is meaningless without the event).
  Realization re-ask + placement are noted in the DQ as likely resolvable by the
  DQ-53/T20/DQ-56 precedents once the event exists — including the clean composition
  check: `dt-post`'s projection and cardinality are already snapshotted (write-once
  union), so a merged re-ask has nothing left to author type-side.

### Phase-2 completion run 2026-08-15 — DQ-57 ratified; the combine event fired; AppSpec emitted; coverage entered

Completion run over the ratified, propagated DQ-57 (`notes/decisions.md` 2026-08-15 —
seven rulings: the fourth out-of-loop user event; composition, never fusion; the
first-party `group` componentType; the group binds no requirement; no fusion variant;
placement intent honored; naming). Re-entered at the phase-2 intent; the whole session was
the one event plus the generation gate — **no template fired, no new Red**. Emitted at
`examples/apps/21-feed-viewer-component-merge.appspec.json`.

**Final counts:** 2 answers · 2 requirements · 1 data type · 0 methods · **3 components**
· 1 view.

**The combine event (ruling 1):** the builder points at the two placed components
`c-handle-picker` + `c-feed` in the trace map and invokes **combine** — the co-spec's late
"one integrated piece" intent, read as placement intent (ruling 6: "these are always
displayed together; place them as one"). **Not answer-borne:** `answers[]` stays
`a1`/`a2` — no `a3`. The event's one optional prompt (the group's name) answered
**"feed viewer"** — re-supplied from the co-spec's own naming of the surface (the app the
group now *is* on screen; an event-local free choice per ruling 1); the fresh id derives
deterministically: `c-feed-viewer`.

**Mutations (rulings 2/3/4):**

- Minted `c-feed-viewer` — `componentType: "group"` (the first-party curated container;
  `origin` derives to `first-party`), with the framework-defined single ordered
  `children` slot on the DQ-49 `bindings.slots` surface:
  `{ componentIds: ["c-handle-picker", "c-feed"] }` — the prior view order, input first.
  Binds **no requirement** (ruling 4 — a pure display grouping has no behavior to trace;
  the behaviors stay traced on the children).
- `v-feed.componentIds` → `["c-feed-viewer"]` — the group took the earlier child's
  position (index 0); both children left the top level.
- **Nothing else touched:** the children's realizations, bindings, and requirement traces
  are unchanged; the `parameterizes` edge survives intact as the group's internal wiring
  (its ends remain distinct components — the edge-dissolution question dissolved rather
  than needing a rule); **no T12 re-ask fired**, no realization cleared (ruling 5 —
  nothing about the children changed). The DQ-56 interplay check went moot in the best
  way: with no re-ask, there was nothing left to author type-side by construction.

**Generate → T19 (gate clean):** both requirements bound (`r1` → `c-handle-picker`,
`r2` → `c-feed`); every component placed — the group at `v-feed`'s top level, both
children **in the group's `children` slot** (slot placement counts as placed — the DQ-49
clause, extended to `group` by DQ-57); the one open realization (`c-handle-picker`)
carries its `acceptedAsTerminal: true` sign-off from phase 1. Emitted.

**Amended-target check (a second legitimate realization, not #5-fixture equality):**
where #5's single open compound describes its whole render in prose (`openDescription`),
this document keeps `c-feed`'s derived `list` rendering — the richer document, by the
ruling's design. Same app, same two answers, same `dt-post` projection; a different,
equally legitimate realization layer.

**Coverage entered:** opened + ticked the **`evolution:combine-group`** axis (first
exercise — the DQ-57 merge sliver of OQ-flow-4); noted the **T11 species B** walk on the
A5 species paragraph (#6 remains that species' committed coverage owner — this example
does not discharge that debt); ledger row with the incidentals (`arch:know-led`,
`req:do-ui`/`read`, `data:existing-lexicon`, `topology:read-appview`, `view:single`,
`card:one-to-one`/`zero-datatype`, `origin:first-party` + the no-origin `open` input).

## Resume here

**`complete` (completion run 2026-08-15).** No Red remains and the decisions queue is
empty; the self-contained `21-feed-viewer-component-merge.appspec.json` is emitted and
coverage is entered. The **merge sliver of OQ-flow-4 is settled** by DQ-57; the
split/un-join counterpart stays parked, awaiting its own forcing example (the
wrap-don't-destroy shape here is the pattern a split ruling may mirror by unwrapping).
The engine-side follow-on (the combine event + `group` componentType in
`../appspec-wizard`, before a #21 replay is authorable) is tracked in
`examples/queue.md`, not here. **Next action:** none queued from this example.
