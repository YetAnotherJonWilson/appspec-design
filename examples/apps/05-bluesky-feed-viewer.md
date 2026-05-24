# Example #5 — Bluesky feed viewer

**Status: pre-spec** — 2026-05-24. My proposed app (was slate "D"); concrete framing is a
**co-spec draft**. Isolates **read-appview** — consuming existing external ATProto data,
displayed, with no owned data. Prerequisite for the #9 capstone.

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
