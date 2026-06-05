# Example #5 — Bluesky feed viewer

**Status: blocked** — interview run 2026-06-03 (first run). Isolates **read-appview** —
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
  - `fields[]` — **BLOCKED (DQ-19).** For an *existing published lexicon*, the field set is
    defined externally (by the published `app.bsky.feed.post` lexicon), not authored by the user
    via T9. The schema never resolved how an `existing-lexicon` data type carries (or omits, or
    inlines, or versions) its fields and still stays a self-contained true-document. The inherited
    wizard (`wizard.ts` `RecordType`) copied the full external schema in via `adoptedSchema` +
    `adoptedNsid`; v0 trimmed that to `lexicon: { nsid }` and never decided the field story. This
    is the pre-identified "existing-lexicon binding shape = BLOCK."

### Blocked branches (parked on the Reds)

- **`dt-post.fields[]`** — blocked on **DQ-19** (existing-lexicon field/binding shape).
- **Read component (`c-feed`)** — a feed/list display bound to `dt-post`. Its **realization**
  (the co-spec leans `origin:inlay`; alternatives: `componentType:"list"`, or `"open"`-terminal)
  can't be derived because `componentType` render derives from *the bound data type's fields* —
  which are unresolved (DQ-19). Blocked on DQ-19; a secondary realization fork is noted there.
- **Handle-picker component (`c-handle-picker`)** — realizes `r1` (`do-ui`, no data binding).
  No closed `componentType` cleanly covers a non-data-bound free-text/handle input: `form`
  presumes a bound data type to derive its fields; the alternatives are `"open"`-as-terminal
  (the ratified #3 `c-timer` pattern) or an Inlay search/picker ref. Choosing among
  {`form`-no-data, `open`-terminal, `inlay`} is a user realization call → **DQ-20**.
- **Views** — `v-feed` (the feed display) and the picker placement depend on both components
  above; parked.

### Resume here

Both Reds must be ratified before #5 can extend past the data-type attributes:

1. **DQ-19** (load-bearing) — existing-lexicon field/binding shape. Unblocks `dt-post.fields[]`,
   the `c-feed` realization, and the view. Generalizes to #6 and #9 (every existing-lexicon /
   read-appview consumer) and any app adopting a published lexicon.
2. **DQ-20** (secondary, lower-stakes) — realization of a non-data-bound `do-ui` input
   (the handle-picker). Analogous to #3's resolved open-as-terminal (`c-timer`), but the
   accept-as-terminal call is the user's per component, and `inlay`/`form`-no-data are live
   alternatives.

Once DQ-19 ratifies, the completion run authors `dt-post.fields[]` per the ruling, finalizes
`c-feed` + `c-handle-picker` realizations (DQ-20), lays down `v-feed`, and emits the
self-contained `.appspec.json`.

### Confirmations (evidence points, no Red)

- **OQ2 / read-vs-write (co-spec "evidence point, may not block")** — **confirmed resolved.**
  Under the four-category refactor a pure external-read display of records is **`read`**, with its
  own data binding; no information is lost forcing it onto `do`, because there is no longer a `do`
  to force it onto. #5 is a clean positive datapoint for the refactor on the feed-viewer case.
- **read-appview placement (co-spec NOTE / OQ6)** — `topology: "read-appview"` is a **ratified
  closed topology value** (DQ-8/DQ-12), set Green here. The standing OQ6 question (is read-appview
  better modeled as an A8 data-origin facet than a topology value?) is *not* re-opened by this run
  — it remains the user's standing OQ; setting the ratified topology value introduces no new Red.
