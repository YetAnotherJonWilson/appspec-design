# Example #6 — Public reviews board

**Status: pre-spec** — 2026-05-24. My proposed app (was slate "E"); concrete framing is a
**co-spec draft**. Isolates **appview aggregation** of owned data over open membership.
Prerequisite for the #9 capstone.

## Definition (co-spec draft)

Anyone can review a place (a café, a venue): write a rating + comment to their own repo. The app
shows **all reviews of a given place**, aggregated across everyone — open membership, so an
**appview** merges the repos and answers "give me the reviews for place X." No external graphs,
no recommendation algorithm — just write-your-own + see-everyone's.

## Target coverage

**Drives:** `topology:appview` (open-membership server-side aggregation). Also `arch:mixed`
(write a review = do; browse = read), `card:multi-datatype` (a place view binds Place + Review),
`card:req-fanin` (one "place detail" component serves "see place" + "see its reviews"), likely
`card:component-reuse` (a review-card across "a place's reviews" and "my reviews").

**Isolation:** appview aggregation *alone* — contrast with #2 (client-side merge, fixed set) and
#5 (read-appview, external data). **Does NOT cover:** read-appview, computation, know/dataless.

## Provisional model sketch — pre-interview, NOT decided

- **Data types:** `Review { score: number, comment: text, place: → Place }`, `Place`. new-lexicon.
- **Methods (appview):** a query `getReviewsForPlace → list of Review` (v0 `methods[]`, `kind:
  query`). The aggregation *logic* is implementation (meta-pattern); the spec declares the shape.
- **Components:** a review-card; a place-detail (the fan-in component).
- **Views:** a place view; a "my reviews" view (`view:multi`).
- **Topology:** `appview`; whether the spec marks it app-level (v0) or per aggregated type/query
  is a fork.

## Where a run will block

- **Appview aggregation in the spec** — `topology: appview` app-level vs. per-query markers. BLOCK.
- **Place identity** — own `Place` records vs. a canonical/external ID (so two users review the
  same place). A smaller cousin of #9's media-identity question. BLOCK.
- **Method threading (P7)** — how `getReviewsForPlace`'s output feeds the place-detail. BLOCK.

## Notes for running the interview

- Run before #9 — it isolates the appview half the capstone builds on.
