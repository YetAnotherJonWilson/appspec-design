# Example #9 — Media ratings + recommendations

**Status: COMPLETE** (completion run 2026-06-13). The self-contained AppSpec is
`examples/apps/09-media-ratings.appspec.json`. The capstone composes #5's read-appview (live
Bluesky follows) + #6's owned appview aggregation (ratings-per-media) and adds the genuinely-new
layer: a `served:"computed"` recommendation method (slate's first) served by a referenced external
engine service (`servedBy:<DID>` — DQ-26 re-resolved 2026-06-22; was "community computed component"),
and a hybrid kind-discriminated `external-id` media identity (slate's first). All five
Reds (DQ-25..29) were ratified 2026-06-13 and authored over; **no new Red surfaced**.

---

**Prior status (interview run 2026-06-13):** laid the Green core (composing #5
read-appview + #6 owned appview aggregation) and stopped at **five entangled Reds** (DQ-25..29).
**All five ratified 2026-06-13** (decisions.md): **DQ-25** hybrid kind-discriminated media identity
(owned `Media {kind, title, externalId}` + a new `external-id` field kind, authority-agnostic;
movie→TMDB / book→ISBN / music→MusicBrainz); **DQ-26** `served:"computed"` derivation marker +
engine location on the method (originally a "community computed component"; **re-resolved 2026-06-22** to
a referenced callable service via `servedBy:<DID>`; OQ5 CLOSED); **DQ-27** follow list
is a **live** `read-appview` read (OQ6 seed-into-owned deferred to #8); **DQ-28** new
`derivesFrom?:[dataTypeId]` corpus slot; **DQ-29** media-selection affordance resolved by the co-spec
extension. Schema ⇄ flow in sync. **No open Red — completion run is runnable.** From the user's
example (their "2)"). The **capstone**:
combines read-appview (#5) + appview aggregation (#6) + computed recommendations. Run **last** —
after #5 and #6 settle their isolated halves.

## Source intent (user-supplied)

> An app where I can record ratings of media (movies, music, books), and other people can do the
> same. Use a list of people I follow (pre-seeded from my Bluesky follows), check if they have
> ratings of media, and if so compile those records into recommendations. At first there won't be
> much data; when there's enough, an algorithm matches my interests with similar users among
> people I follow.

## Agreed co-spec extension (2026-06-13) — kind-discriminated, catalog-backed media identity

Co-specified by the user + session to ground **DQ-25** (and **DQ-29**) in product intent rather than
an abstract schema choice — following the **DQ-24 precedent** (#6 resolved its place-selection
affordance by an agreed co-spec extension, not subagent invention). The intent below is *agreed*, not
invented by a run.

**The rate-a-rating flow begins with a media-kind picker.** The user first picks the kind —
**movie / music / book** — and then looks up the specific work in **that kind's external catalog**:

- **movie → TMDB** (TMDB id)
- **book → ISBN** (ISBN-13)
- **music → MusicBrainz** (MBID)

The selected work yields `(kind, title, externalId)`. The app **creates-or-finds** an owned
`Media { kind, title, externalId }` record keyed by `externalId`, and `Rating.media` references that
record. Two users who rate the same work cite the same `externalId`, so the appview groups their
ratings under one media identity — the clean convergence recommendations require.

**Reading ratings by media** (r2): the user selects which media to view via a **search over owned
`Media`** records, drilling into a media-detail view showing that media's aggregated ratings (the
DQ-24 search-before-create / drill-down pattern, now over `Media`).

The external-catalog **lookup mechanism is implementation** (meta-pattern); only the resulting id
*shape* is data. Choosing TMDB / ISBN / MusicBrainz is a deliberate crossing of the
**canonical-aggregator moat** — identity is federated to existing authorities rather than a
first-party media registry.

**What this extension fixes (and what it leaves open):**

- **DQ-25 direction → hybrid.** Owned `Media` (display metadata: `kind`, `title`) **+** `externalId`
  as the convergence key, kind-discriminated. *Residual sub-questions for ratification:* (a) whether
  `externalId` is plain `text` (the DQ-16 tradeoff — no structural "canonical id" mark) or a new
  `external-id` closed-set field kind; (b) the explicit moat commitment to the three named authorities.
- **DQ-29 → resolved** (pending the residual DQ-25 field-type call): the rate-flow selection affordance
  is the **kind-picker → catalog search**; the read-flow selection is **search over owned `Media` →
  media-detail drill-down**.
- **DQ-28 (partial).** The recommendation method's **output type is now fixed** (`list of Media`,
  owned). The multi-input *signature* (consumes follows AND aggregated ratings) remains open.
- **Untouched:** **DQ-26** (recommendation engine location / `served` marker) and **DQ-27**
  (follow-list seed-vs-live).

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

---

## Established (run output) — interview run 2026-06-13

The run composes the two ratified prerequisite machineries — #5's **read-appview** existing-lexicon
binding (DQ-19/DQ-20) and #6's **owned appview aggregation** (DQ-21..24, P7 threading) — over the
agreed co-spec, then surfaces the genuinely-new capstone layer (computed recommendations + media
identity + follow-list provenance) as Reds. Every domain word is re-supplied from the co-spec
Source intent (no-AI); every framework question fired is a closed template (T1/T2/T3/T3.5/T4/T5/T6/
T7/T8/T9/T13/T16/T15/T12/T11). The Green graph below is one a no-AI wizard could produce from closed
Q&A.

**Composition check (#5 + #6 together): they DO compose at the layers reached.** The follow read uses
#5's `read-appview` + existing-lexicon-projection model; the ratings aggregation uses #6's
`single-writer` records + per-query `served:"appview"` marker; both feed reads that bind their method
(`bindings.methodIds`, DQ-23). No conflict surfaced between read-appview and owned-appview *as
topology/method markers* — they sit on different data types and different methods, exactly as #5/#6
predicted. **What does NOT cleanly compose is the new third layer** — the recommendation, which
*consumes both* (the follow list AND aggregated ratings) and *produces* a derived result. That is
where the Reds cluster (DQ-25..29), not in the #5⊕#6 seam itself.

### Archetype (T1) — `mixed`

The co-spec names both modes with weight: recording ratings (`do-data` — "I can record ratings of
media") and consuming others' ratings / recommendations (`read` — "compile those records into
recommendations"). `arch:mixed`, as the Target coverage states. **Green.**

### Answers (T2) — verbatim from Source intent

- `a1` — "An app where I can record ratings of media (movies, music, books), and other people can do
  the same."
- `a2` — "Use a list of people I follow (pre-seeded from my Bluesky follows), check if they have
  ratings of media, and if so compile those records into recommendations."
- `a3` — "At first there won't be much data; when there's enough, an algorithm matches my interests
  with similar users among people I follow."

### Requirements (T3 two structural questions → T3.5 → T4/T5)

| id | type | answers | description | Green? |
|---|---|---|---|---|
| r1 | `do-data` | a1 | record a rating of a piece of media (score + note) | **Green** |
| r2 | `read` | a1, a2 | see ratings of media (mine and other people's), aggregated across everyone | **Green** at node level; appview marker Green (DQ-21 composes); **media grouping key Red (DQ-25)** |
| r3 | `read` | a2 | read the list of people I follow (from my Bluesky follows) | **Green** node + `read-appview` topology (DQ-19 composes); **seed-vs-live disposition Red (DQ-27)** |
| r4 | `read` | a2, a3 | see recommendations — media compiled/matched from followed users' ratings | node **Green**; its **computed method + engine Red (DQ-26)**; **multi-input shape Red (DQ-28)** |

T3 derivations (re-supplied co-spec text, no naming of the type):
- `r1`: substrate = yes (a rating is a saved PDS record); actor = user → `do-data`. T4.
- `r2`: substrate = yes (ratings are records); actor = app (reads/displays, aggregated across
  everyone — the #6 open-membership pattern) → `read`. T6 → T16 (appview-served).
- `r3`: substrate = yes (the follow list is records — `app.bsky.graph.follow`); actor = app
  (reads/displays) → `read`. T6 → existing-lexicon, `read-appview` (#5 pattern).
- `r4`: substrate = yes (recommendations are *derived from* records); actor = app → `read`. T6 →
  T16 (a computed method). **The computed-method branch is where OQ5's open sliver lives.**

a3's "an algorithm matches my interests with similar users" decomposes (T3.5) **into r4's
recommendation read** — the algorithm itself is *implementation* (meta-pattern, decisions
2026-05-24), declared by reference as the method's logic, not a separate requirement. The "at first
there won't be much data; when there's enough" clause is a *runtime/operational* condition, not a
structural requirement — it produces **no** node (it would be the recommendation engine's internal
threshold, below the spec). Recorded here; not laid down (answer-zero-adjacent for that clause).

### Data types (T6 → T7/T8/T9/T13)

- **`dt-rating` (`Rating`)** — `collection`, `source: new`. Fields **Green** from co-spec: `score`
  (number, req — "ratings"), `note` (text, optional — the sketch's `note`). Topology **Green** by
  the #6 precedent: **`single-writer`** (each user owns their ratings in their own repo; the
  cross-everyone aggregation is per-query, DQ-21 — *not* a type topology). **No `mergeIdentity`**
  (single-writer, no co-edit). The **`media` reference field is BLOCKED (DQ-25)** — for two users to
  rate "the same movie" the Rating must reference a media identity every rater agrees on, and what
  that identity *is* (owned `Media` cross-repo ref à la #6's `Place`, vs. an external-catalog id, vs.
  system-id) is the parked media-identity fork. So `Rating.media` cannot be authored as Green.
- **`dt-media` (`Media`)** — **CONTINGENT on DQ-25.** The sketch posits `Media { kind, identity }`.
  Whether `Media` exists as an *owned* data type at all (the #6 `Place` analogue) vs. media being a
  bare external-catalog id carried on `Rating` is *the* DQ-25 fork. **Not authored.** (If DQ-25 picks
  owned `Media`: `kind` would be an `enum` over the co-spec's `["movie","music","book"]` — Green
  *once the type exists* — and `identity`/title fields follow the chosen identity model.)
- **`dt-follow` (the follow list)** — `source: existing-lexicon`, `lexicon.nsid =
  "app.bsky.graph.follow"` (T8 — co-spec names "Bluesky follows"), `cardinality: collection` (T7 —
  "a list of people"), `topology: read-appview` (T13 — read from the public Bluesky appview, the #5
  ratified value). **These four are Green** (compose directly with #5/DQ-19). `fields[]` is a
  declared projection accreted at component binding (DQ-19) — the projected field is `subject` (the
  followed account's DID, type `text`, required; the minimal faithful follow-list projection). **BUT**
  whether the app *reads this live* or *seeds it into an editable owned list* (a second, owned data
  type) is **Red (DQ-27)** — the topology/data-type shape differs by that answer, so the projection
  is provisional.

### Methods (T16) — the computed/aggregation layer

- **`m-get-ratings-for-media` (`getRatingsForMedia`)** — `kind: query`, `served: "appview"`,
  `returns: {dataTypeId: dt-rating, list: true}`. The **`input` is BLOCKED on DQ-25** (the input is a
  media identity, which DQ-25 has not fixed). The aggregation *engine* is implementation
  (meta-pattern). This composes with #6's `getReviewsForPlace` pattern *modulo the input shape* —
  Green in form, blocked on its input type. (Marked here, authored when DQ-25 lands.)
- **`m-get-recommendations` (`getRecommendations`)** — `kind: query`, `returns: {dataTypeId:
  dt-media, list: true}` (the sketch's "getRecommendations → list of Media"). **BLOCKED on three
  Reds at once:**
  - **DQ-26 — `served` value + engine location.** A recommendation is *not* a cross-repo aggregation
    (`served:"appview"` as ratified for #6 means "server-side cross-repo merge"). It is a *computed*
    derivation (collaborative filtering). OQ5's remaining open sliver — is the engine first-party,
    or a **community computed component** (`origin:community-template`)? — and what `served`/marker a
    *computed* (vs. aggregation) method carries (a new value? reuse `appview`? none?) is unresolved.
  - **DQ-28 — multi-input computed method shape.** `getRecommendations` consumes **two** inputs (my
    follow list AND the aggregated ratings of those followed users), and its output `dt-media`
    depends on DQ-25. v0's `methods[].input?` is a **single** `{dataTypeId}` (DQ-23 broadened it to
    queries, single-input). A recommendation's multi-input signature has no shape. New gap.
  - Output dataType `dt-media` depends on DQ-25 (media identity).
- **`m-get-follows`** — if r3 is a live read of the Bluesky appview, this is a `read-appview`-style
  consumption (no owned `served:"appview"` aggregation — it reads someone *else's* appview, #5). Its
  exact shape depends on DQ-27 (live-read vs. seed-into-owned-list). **Provisional.**

### Components (T15 / T12) and edges (T11) — BLOCKED downstream

Component formation and realization (T15/T12) and the `parameterizes`/method-binding edges (T11/DQ-23)
are reachable only once the data + method layer is Green. They are **all parked** behind DQ-25..28:

- `c-rate-media` (r1 · `dt-rating` · form) — blocked: the form's `media` field can't be authored
  (DQ-25).
- `c-ratings-for-media` (r2 · `dt-rating` · binds `m-get-ratings-for-media`) — blocked: method input
  (DQ-25) and the media-selection affordance (DQ-29 — the place-selection analogue, co-spec
  under-specifies *how* a user picks the media to view ratings for; #6 needed a co-spec extension for
  the equivalent, DQ-24).
- `c-recommendations` (r4 · `dt-media` · binds `m-get-recommendations`) — blocked on DQ-26/DQ-28/DQ-25.
- `c-follows` (r3 · `dt-follow` · list / `read-appview`) — blocked on DQ-27 (and the existing-lexicon
  projection is provisional until then).

**Views** (T10/chrome, ≥2 views) — not reached; all component placement is parked.

### Node tally (Green so far)

1 archetype (`mixed`) · 3 answers · 4 requirements (nodes Green; r2/r3/r4 have blocked attributes) ·
1 fully-Green data type (`dt-follow`, modulo DQ-27 disposition) · 1 partly-Green data type
(`dt-rating`: scalar fields + topology Green, `media` ref blocked) · 0 components · 0 views. The
chain resolved **as far as** `Answer → Requirement → (data-type scalar fields + topology)`; it
**stops** at the media-identity / computed-method / follow-provenance layer.

---

## Completion run (2026-06-13) — the self-contained AppSpec

All five Reds ratified (decisions.md, all 2026-06-13). Authored over the now-Green graph; **no new
Red**. Emitted `examples/apps/09-media-ratings.appspec.json`.

**Node tally:** 1 archetype (`mixed`) · 3 answers · 7 requirements · 3 data types · 2 methods ·
6 components · 2 views.

**The chain that resolved (capstone, composing #5 + #6 + the new computed/external-identity layer):**

- **Requirements.** The 4 interview-run nodes (r1 rate / r2 ratings-read / r3 follows-read /
  r4 recommendations-read) plus 3 from the co-spec extension's selection affordances: r5 (`do-ui` —
  kind-picker + catalog lookup, the rate-flow selection), r6 (`do-ui` — search owned Media), r7
  (`read` — media search results, drilling to detail).
- **Data types (3).** `dt-rating` (`single-writer`; `score`, `note`, cross-repo `media` ref →
  `dt-media`); `dt-media` (`single-writer`; `kind` enum, `title` text, **`externalId` `external-id`**
  with `authorities:["tmdb","isbn","musicbrainz"]` — DQ-25); `dt-follow` (`existing-lexicon`
  `app.bsky.graph.follow`, `read-appview`, projection `subject` — DQ-27 LIVE).
- **Methods (2).** `m-get-ratings-for-media` (`served:"appview"`, `input:{dt-media}`,
  `returns:{dt-rating,list}` — DQ-21/#6 aggregation precedent). `m-get-recommendations`
  (`served:"computed"` — DQ-26; `derivesFrom:["dt-follow","dt-rating"]`, no `input` — DQ-28;
  `returns:{dt-media,list}`; **`servedBy:<DID>`** — a referenced external engine service, DQ-26
  re-resolved 2026-06-22; was `origin:"community-template"` + `provenance`).
- **Components (6).** `c-rate-media` (r5+r1 folded, `open` — kind-picker→catalog→form, internal
  parameter, no edge); `c-media-search` (r6, `open`, **component-target** `parameterizes`
  → `c-media-results`); `c-media-results` (r7, `list`, **view-target** `parameterizes` →
  `v-media-detail` drill-down); `c-media-detail` (r2, `open`, binds Media+Rating + the appview
  method — `card:req-fanin` + `card:multi-datatype`); `c-follows` (r3, `list`, read-appview);
  `c-recommendations` (r4, `list`, binds the computed method; drills into `v-media-detail`).
- **Views (2).** `v-home` (rate + search + follows + recommendations) and `v-media-detail`
  (info + aggregated ratings, reached by drill-down from both results and recommendations).

**Coverage entered (matrix #9 row):** `req:do-data/do-ui/read`; `arch:mixed`;
`origin:first-party` (components) + the slate's first **referenced computed engine** (`served:"computed"`
+ `servedBy:<DID>` — DQ-26 re-resolved 2026-06-22; was `origin:community-template`);
`data:existing-lexicon` + `data:new-lexicon`; `view:multi-nav` (drill-down); `card:req-fanin`,
`card:multi-datatype`, `card:answer-fanout`, `card:zero-datatype` (c-media-search);
`topology:single-writer` + `topology:read-appview` + `topology:appview` (the ratings aggregation;
the recommendation's `served:"computed"` deliberately does NOT tick it). Plus the
`external-id` field kind (first) and both `parameterizes` species. **Committed-combo:**
**referenced computed engine (`servedBy`) + `card:req-fanin`** (the engine is externally-served and the
detail component fans in two requirements).

**Debt deliberately left:** `card:component-reuse` — the graph drills into one `v-media-detail`
view from two sources (search results and recommendations), which is two drill-down edges into one
view, **not** one component appearing in multiple views, so component-reuse is NOT exercised (the
Target-coverage "likely" did not materialize; stays open for a future example). OQ6
(seed-into-owned follow list) is deferred to #8, not exercised here (DQ-27 took the LIVE branch).
The `view:multi-nav` chrome variant remains uncovered (this is pure drill-down).

**The DQ rulings authored over:** DQ-25 (hybrid `external-id` media identity, authority-agnostic);
DQ-26 (`served:"computed"` + engine location on the method — **re-resolved 2026-06-22** to `servedBy:<DID>`,
a referenced callable service; OQ5 CLOSED);
DQ-27 (LIVE read-appview follow list); DQ-28 (`derivesFrom` multi-corpus, no edge); DQ-29 (rate-flow
kind-picker→catalog, read-flow search→drill-down). All five `promoted → 2026-06-13`.
