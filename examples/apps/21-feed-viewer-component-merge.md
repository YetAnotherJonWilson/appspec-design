# Example #21 — Feed viewer, built as two components, then merged

**Status: blocked** — interview run 2026-08-15. Phase 1 (the two-component authoring)
built Green end to end on ratified ground; phase 2 (unify the two components) hit the
expected wall — no flow construct merges two already-realized, already-placed components
— and is queued as **DQ-57** (the merge sliver of OQ-flow-4). The expected outcome: the
example's purpose was to force exactly this Red. A
**session-shape forcing example**: same app as #5 (the Bluesky feed viewer), but
the session builds it the *other* legitimate way — two separate components wired by a
parameter edge — and then a late answer asks to unify them. Forces the **merge sliver of
OQ-flow-4** ("merging two components"), explicitly stubbed since the DQ-53 session,
awaiting exactly this example.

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

**Target end state:** the merged document equals the committed
`05-bluesky-feed-viewer.appspec.json` — one integrated component (open, accepted as
terminal, binding both requirements and the post type, its parameter tie internal, no
parameterizes edge), one view. The ratified #5 document is the known-good answer key.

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
its first step: the merge event does not exist in `notes/wizard-flow.md`, queued as
**DQ-57**. Component ids below reuse the #5 file's superseded 2026-06-04 two-component
authoring's names (`c-handle-picker` + `c-feed`) — the established naming for exactly this
shape; the co-spec names no ids.

### Phase-1 session (Green, in dispatch order)

- **T0** — fit framing; advisory, no mutation (session ledger). The app is pure PDS-data
  display — core fit.
- **T1** — `archetype = "know-led"` (the #5 ratified value; the co-spec says the app is #5
  unchanged). App metadata (DQ-48): `app.name = "Bluesky Feed Viewer"`,
  `app.description = "Shows posts from a chosen Bluesky handle/feed, read from the public
  Bluesky appview. Owns no data."` (the #5 app, verbatim from its committed document).
- **T2 ×2 (intake)** — Answers verbatim from the co-spec/#5 Definition:
  - `a1` — "The user picks a handle."
  - `a2` — "The app reads that account's posts from the public Bluesky appview and
    displays them."
- **a1's chain:** T3 (substrate: no stored data — the handle is a transient parameter;
  actor: the user) → **`do-ui`**; T3.5 keep-as-one → `r1` — *"pick a handle/feed to
  view"* (`answerIds: ["a1"]`); T4 confirms. T15 queued, **deferred** (invariant 4 — the
  sibling `read`'s T6 is pending).
- **a2's chain:** T3 (substrate: yes — posts are records; actor: the app) → **`read`**;
  T3.5 keep-as-one → `r2` — *"see the posts from the chosen account"*
  (`answerIds: ["a2"]`); T5 confirms. **T6** → *already out on the network*: creates
  `dt-post` (`source: "existing-lexicon"`, `lexicon.nsid: "app.bsky.feed.post"`, empty
  `fields[]`), writes `r2.dataTypeIds = ["dt-post"]` (finding 9); T7–T9 skipped (DQ-19).
  Read-serving follow-up (finding 13): **direct** — the external publisher's own
  aggregation is its business, no T16. **T13** → `topology: "read-appview"` (re-supplying
  the co-spec's "read from the public Bluesky appview"). T17 not queued (not an owned
  type).
- **T15** — the one-vs-two ask, guidance shown (the consumer-cardinality criterion voices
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
- **T11 species B** — trigger live (a `do-ui` input component and the read it drives are
  separate): `c-handle-picker.parameterizes = "c-feed"` — the component-target species'
  first wizard-flow exercise (#6 remains its committed coverage owner).
- **T20** — default one view holding everything, authoring order = co-spec order (input
  above list): `v-feed` — "feed viewer" — `componentIds: ["c-handle-picker", "c-feed"]`.
- **T11 species A** — trigger live (`c-feed` is a `list` over a collection type): "when
  someone selects an item, what happens?" → **nothing** (the target end state has one
  view, no drill-down; session ledger, no mutation).
- T10 not triggered (<2 views); T19 not reached (generation not requested — phase 2
  arrives first).

### Phase-1 graph (standing)

- **Answers:** `a1`, `a2` (above).
- **Requirements:** `r1` (`do-ui`, ← a1) · `r2` (`read`, ← a2, `dataTypeIds:
  ["dt-post"]`).
- **DataType:** `dt-post` — post · `collection` · `existing-lexicon`
  (`app.bsky.feed.post`, NSID-only) · `read-appview` · fields `text` + `createdAt` (the
  DQ-19 projection, accreted by `c-feed`'s binding).
- **Components:**
  - `c-handle-picker` — "handle picker" · binds `r1` · `componentType: "open"` ·
    `openDescription: "a handle/feed input"` · `acceptedAsTerminal: true` ·
    `parameterizes: "c-feed"`.
  - `c-feed` — "feed" · binds `r2` + `dt-post` · `componentType: "list"` ·
    `origin: "first-party"`.
- **View:** `v-feed` — "feed viewer" · `["c-handle-picker", "c-feed"]`.

### Phase 2 — BLOCKED (DQ-57)

The co-spec's late intent — *the input and the feed should be one integrated piece* —
has no honest next step:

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

**Resume here:** when DQ-57 is ratified, re-enter at the phase-2 intent — fire the
ratified merge event over `c-handle-picker` + `c-feed`, carry the merged component to the
open realization (re-ask per the ratified rule; expected end state: one open-terminal
component binding `r1`+`r2`+`dt-post`, tie internal, no `parameterizes` edge, one view)
and check the merged document against
`../appspec-wizard/fixtures/05-bluesky-feed-viewer.appspec.json` (structural comparison —
note the survivor-id question decides whether `c-feed-viewer` can literally match). Then
enter coverage.
