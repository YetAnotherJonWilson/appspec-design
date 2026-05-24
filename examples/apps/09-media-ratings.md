# Example #9 — Media ratings + recommendations

**Status: pre-spec** — 2026-05-24. From the user's example (their "2)"). The **capstone**:
combines read-appview (#5) + appview aggregation (#6) + computed recommendations. Run **last** —
after #5 and #6 settle their isolated halves.

## Source intent (user-supplied)

> An app where I can record ratings of media (movies, music, books), and other people can do the
> same. Use a list of people I follow (pre-seeded from my Bluesky follows), check if they have
> ratings of media, and if so compile those records into recommendations. At first there won't be
> much data; when there's enough, an algorithm matches my interests with similar users among
> people I follow.

## Target coverage

**Drives (combined):** `topology:read-appview` (Bluesky follow graph) **+** `topology:appview`
(aggregate ratings across open membership) **+** computed recommendations (**OQ5**). Also
`arch:mixed`, `data:existing-lexicon` (`app.bsky.graph.follow`), `card:multi-datatype` (a
recommendation binds Rating + Media + Person), `card:req-fanin`, likely `card:component-reuse`.
Illustrates the **merge→appview continuum** (small follow list = client-merge; at scale = appview).

**Capstone logic:** #9 minus #5 minus #6 isolates the genuinely new — computed data + external
entity identity.

## Provisional model sketch — pre-interview, NOT decided

- **Data types:** `Rating { media: → Media, score, note }`, `Media { kind, identity }`, `Person`
  (followed users, seeded from Bluesky). new-lexicon for Rating; Media identity is a fork below.
- **External read (#5's machinery):** `app.bsky.graph.follow` as existing-lexicon; "people I
  follow" read from the appview, then **seeded into an editable own list** vs. read live —
  **PARKED (OQ6)**.
- **Aggregation (#6's machinery):** an appview query over followed users' Ratings.
- **Recommendation (new):** a computed `method` (v0 `methods[]`) declares the output shape
  ("getRecommendations → list of Media"); the **algorithm is implementation** (meta-pattern,
  decisions 2026-05-24). Whether the engine is first-party or a **community computed component**
  (`origin:community-template`) is **PARKED (OQ5)**.
- **Media identity (new):** for two users to rate "the same movie," Media needs a **canonical
  ID** — a community lexicon for "a movie" or an external-catalog reference (IMDb/ISBN/
  MusicBrainz). **PARKED** (ties to the canonical-aggregator moat).

## Where a run will block

- **OQ5 — computed-data threading (P7) and engine location.** BLOCK.
- **Media identity** — canonical/external reference. BLOCK.
- **Seed-from-external vs. live-read** (the follow list) — OQ6. BLOCK.
- **read-appview + appview together** — confirm #5's and #6's resolutions compose. BLOCK if not.

Expect a **deep example** that generates many parked decisions rather than closing cleanly —
that's its job.

## Notes for running the interview

- Strict prerequisite order: #5 (read-appview) and #6 (appview) first.
