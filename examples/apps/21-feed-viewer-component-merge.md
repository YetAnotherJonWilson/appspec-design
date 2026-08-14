# Example #21 — Feed viewer, built as two components, then merged

**Status: pre-spec** — co-spec agreed 2026-08-14; interview not yet run. A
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
