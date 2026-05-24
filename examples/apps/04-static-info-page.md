# Example #4 — Static info page

**Status: pre-spec** — 2026-05-24. My proposed app (was slate "C"); the instantiation below is
a **co-spec draft** — swap the domain if you prefer. A single-page, **dataless, know-led** app:
the static-content baseline.

## Definition (co-spec draft)

A one-page info site for a one-off event (a workshop/meetup): a heading, a description
paragraph, a schedule, a location, an info box ("bring a laptop"). **No records, no data
types** — every element is static content the author types once; the reader only reads.
(Interchangeable with a link-in-bio / about page — the point is "all content, no data.")

## Target coverage

**Drives the committed combo** `arch:know-led + data:dataless + card:zero-datatype` — the
static-content know-led app. Also `req:know`, `view:single`, `card:answer-zero` (an answer that
yields no requirement — "make it look nice"), `origin:first-party` (we author the content). It
is the simplest end of the know-led/dataless region — a **baseline**, the know-side mirror of #1.
**Does NOT cover** any data, topology, or computation.

## Provisional model sketch — pre-interview, NOT decided

- **Requirements:** several `know` requirements (heading, description, schedule, info box), each
  dataless (v0 `know.content`). Grounded in the wizard's content-node model
  (`heading`/`paragraph`/`infoBox`/`banner`).
- **Data types / widgets / methods:** none.
- **Components:** first-party text/content components rendering the `know` content.
- **Views:** one (`view:single`).

The likely-clean example — few Red walls — which is its value: it confirms the dataless/know
path end to end before harder apps lean on it.

## Where a run will block

- **`answer-zero` representation** — an answer that produces no requirement: dropped, or a
  recorded zero-node? NOTE.
- **Content granularity** — each block its own `know` requirement, or one `know` with multiple
  content nodes? Minor modeling fork. NOTE.
- Mostly expected to **complete cleanly** — a good early run.

## Notes for running the interview

- Good to run early: a baseline that stresses few OQs.
- Tests the "first question commits to a paradigm" tension (the know-led entry path).
