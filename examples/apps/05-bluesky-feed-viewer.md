# Example #5 — Bluesky feed viewer

**Status: complete** — interview run 2026-06-03 (first run) ended blocked on DQ-19 + DQ-20; both
**ratified 2026-06-04** (`decisions.md`) and the completion authored in-session, emitting the
self-contained `05-bluesky-feed-viewer.appspec.json` and entering coverage. Isolates **read-appview** —
consuming existing external ATProto data, displayed, with no owned data. Prerequisite for the
#9 capstone. Co-spec drafted 2026-05-24 (pre four-category refactor; re-classified mechanically
in the run — see below).

## Definition (co-spec draft)

An app that shows posts from a chosen Bluesky handle or feed. The user picks a handle; the app
reads that account's posts from the public Bluesky appview and displays them. The app **owns no
data** — it reads and renders someone else's.

## Target coverage

**Drives:** `topology:read-appview` (reading an existing public appview) and
`data:existing-lexicon` (`app.bsky.feed.post`). Likely `arch:know-led` or `mixed` (you mainly
look at things). A data-backed *read* → a second **OQ2** data point (does displaying external
records land on `do`?).

**Isolation:** read-appview *alone* — no aggregation, no computation, no owned writes.
**Does NOT cover:** appview aggregation (#6), owned data, know/dataless (#4).

## Provisional model sketch — pre-interview, NOT decided

- **Data types:** `app.bsky.feed.post` as an **existing-lexicon** binding (v0
  `dataType.source: existing-lexicon`, `lexicon.nsid`). No new lexicon.
- **Requirements:** a `do` that reads/displays the feed (an OQ2 datapoint).
- **Components:** a feed/list component bound to the post type (likely `origin:inlay`).
- **Views:** `view:single`, or a handle-picker → feed (`view:multi-nav`).
- **Origin (OQ6 echo):** posts read live from the appview — a read/external origin; here pure
  read, not ingest-into-own.

## Where a run will block

- **Existing-lexicon binding shape** — how the spec references an external published lexicon
  (NSID + version?) and whether it carries enough to stay a true-document. BLOCK.
- **Read-vs-write (OQ2)** — a pure external read on `do`: confirm it loses no information.
  Evidence point; may not block.
- **read-appview placement** — a topology vs. an A8 data-origin facet (OQ6). NOTE.

## Notes for running the interview

- Run before #6 and #9 — it isolates the read-appview half they both build on.

---

## Established (run output) — interview run 2026-06-03

The run was performed under the four-category refactor (`decisions.md` 2026-05-31), which
supersedes the co-spec's `know`/`do` sketch. Mechanical re-classification applied (T3's two
structural questions). **OQ2 is now closed** — a pure external read of records lands on `read`,
not on `do` (the read-vs-write evidence point resolved cleanly in #5's favor; see the
**confirmations** note at the bottom).

### Green graph (built)

- **archetype = `know-led`** (T1). Co-spec primary framing: "you mainly look at things"; the
  app is a pure display of posts with one small selection. (Reversible; tunes only T2 phrasing.
  Co-spec hedged "know-led or mixed"; `know-led` taken as the dominant mode.)

- **Answers (T2)** — verbatim from the co-spec Definition:
  - `a1` — "The user picks a handle."
  - `a2` — "The app reads that account's posts from the public Bluesky appview and displays them."

- **Requirements (T3 → two structural questions; then T3.5 keep-as-one):**
  - `r1` — type **`do-ui`**, from `a1`. *"pick a handle/feed to view."*
    - Substrate Q: no PDS data is created (the app owns no data; the handle is a transient input
      parameter, not a saved record). Actor Q: the **user** picks. → user/non-data = `do-ui`.
  - `r2` — type **`read`**, from `a2`. *"see the posts from the chosen account."*
    - Substrate Q: yes — posts are records (`app.bsky.feed.post`). Actor Q: the **app** reads and
      displays. → app/data = `read`. Fires **T6** (attach a data type).

- **Data type (T6→T7/T8/T13; T9 BLOCKED):** `dt-post`
  - `source = "existing-lexicon"`, `lexicon.nsid = "app.bsky.feed.post"` (T8 — co-spec names it).
  - `cardinality = "collection"` (T7 — "posts", a thing you keep several of). **Green.**
  - `topology = "read-appview"` (T13 — co-spec drives it; one of the four ratified closed
    topology values per DQ-8/DQ-12, set by re-supplying co-spec text "read from the public
    Bluesky appview"). **Green.**
  - `fields[]` — **RATIFIED (DQ-19, 2026-06-04).** For an existing-lexicon type, `fields[]` is a
    **declared projection accreted by component binding** (not authored at T9): the published
    lexicon is consulted live only at authoring as a field-picker, and the fields a component binds
    are snapshotted in. Only the projection persists (the binding is NSID-only; drift bounded by the
    NSID contract, not an invented pin — see below), so the doc stays self-contained. **Agreed
    feed-component projection** (the minimal faithful feed-display set from `app.bsky.feed.post`; bound by `c-feed-viewer` after the 2026-06-07 re-author): `text`
    (type `text`, required) and `createdAt` (type `date`, required). Author identity
    (handle/displayName) is **not** a post-record field — the `read-appview` surfaces it as ambient
    appview context, so it is not projected. `embed` (a lexicon union) is **not** projected: the
    minimal display doesn't bind it, and projecting a union would force a field-type extension the
    ruling defers until a real binding needs it. **No version field (verified against
    `atproto.com/specs/lexicon`, 2026-06-04):** ATProto lexicons have **no content version** — only
    `lexicon: 1`, the language version, identical across all lexicons and uninformative, so it is
    **not carried** (NSID-only binding). The NSID is the shape contract (compatible-only evolution;
    breaking change ⇒ new NSID), so the projected required fields can't break under this NSID. A
    content CID (integrity) is the future additive handle once lexicon-resolution (RFC #3074) ships.

### Completion run (authored 2026-06-04 — both Reds ratified)

DQ-19 + DQ-20 ratified (`decisions.md` 2026-06-04); the previously-parked branches authored as
Green and the self-contained `.appspec.json` emitted. The session authored the completion inline
(the discovery run on 2026-06-03 surfaced the Reds; post-ratification authoring is transcription
of the agreed graph).

- **`dt-post.fields[]`** — the agreed **declared projection** (DQ-19): `text` (type `text`,
  required) + `createdAt` (type `date`, required). The binding is **NSID-only** (`lexicon: { nsid }`)
  — ATProto has no content version and the language version (`lexicon: 1`) is uninformative; drift is
  bounded by the NSID contract. Author identity is appview-ambient (not projected); `embed` (a union)
  is not projected (would force a deferred field-type extension).
- **Integrated component `c-feed-viewer`** (re-authored 2026-06-07, `decisions.md` 2026-06-07) —
  `componentType: "open"` (accepted as **terminal**), binds **both** `r1` and `r2` plus `dt-post`. Under
  the **consumer-cardinality criterion** the handle input has a single consumer and no purpose of its
  own, so it is the **parameter-entry affordance of the feed read** — one integrated component, not two.
  The input's value parameterizes the read **internally** (no `parameterizes` edge — the tie is internal
  to one component, the timer-analogy case). An input-atop-a-list is a compound the closed `componentType`
  set has no primitive for, so the realization is `open`; the cost of integration is that the feed's
  derived `list` render is given up (a future `search-list` primitive could reclaim it — a coverage
  question, not an open decision). `dt-post.fields[]` is still the DQ-19 projection, now accreted by this
  component's binding.
  - *Supersedes the original 2026-06-04 two-component authoring* (`c-handle-picker` `open` + `c-feed`
    `list`, tied by DQ-20b "app-level wiring"). That disposition was revised: when input and read are
    *separate* components the tie is a modeled `parameterizes` edge (T11 species B) — but #5 under the
    default is **one** component, so neither the second component nor the edge appears here.
- **View `v-feed`** — a **single** view holding `[c-feed-viewer]`. One screen is the faithful minimal
  model. Ticks `view:single`, **not** `view:multi-nav` (that combo still awaits a chrome example).
- **Parameter edge unexercised.** Because #5 collapses to one component, the `parameterizes`
  component-target species (a `do-ui` input feeding a *separate* read) is **not** exercised by the slate
  — coverage debt tracked for **#6** (its search/filter inputs are the expected first genuine case).

### Coverage ticked

`arch:know-led`; **`data:existing-lexicon`** (first exercise — the projection-by-binding model);
**`topology:read-appview`** (first exercise); `req:read`; `req:do-ui` (re-exercise, first was #3);
`view:single`; `componentType:"open"` re-exercise (now the integrated input-atop-list compound). Final
graph (re-authored 2026-06-07): 2 answers, 2 requirements, 1 data type, **1 component** (integrated), 1
view. NB #5 no longer independently exercises `componentType:"list"` (that stays covered by #1); and the
`parameterizes` component-target species is **unexercised** (debt for #6).

### Confirmations (evidence points, no Red)

- **OQ2 / read-vs-write (co-spec "evidence point, may not block")** — **confirmed resolved.**
  Under the four-category refactor a pure external-read display of records is **`read`**, with its
  own data binding; no information is lost forcing it onto `do`, because there is no longer a `do`
  to force it onto. #5 is a clean positive datapoint for the refactor on the feed-viewer case.
- **read-appview placement (co-spec NOTE / OQ6)** — `topology: "read-appview"` is a **ratified
  closed topology value** (DQ-8/DQ-12), set Green here. The standing OQ6 question (is read-appview
  better modeled as an A8 data-origin facet than a topology value?) is *not* re-opened by this run
  — it remains the user's standing OQ; setting the ratified topology value introduces no new Red.
