# Example #4 — Static info page

**Status: complete** — 2026-05-25; re-classified 2026-05-31 under the four-category refactor
(decisions 2026-05-31): the single content requirement r1 is now `type: "show"` (app displays
non-data UI), superseding the old `know` value. The full A′ chain is built and the
self-contained `.appspec.json` true-document is emitted. DQ-5 is ratified (`decisions.md`
2026-05-25, option 1): content lives in an explicit framework `contentNodes[]` on the component
(closed kind set `heading`/`paragraph`/`caption`/`infoBox`/`banner`/`image`); the Inlay
`render` is **derived, not stored**. With DQ-2/DQ-3/DQ-4 also ratified, no Red branch remains.
The instantiation below is a **co-spec draft** — swap the domain if you prefer. A single-page,
**dataless** app driven by `show` content: the static-content baseline.

## Definition (co-spec draft)

A one-page info site for a one-off event (a workshop/meetup): a heading, a description
paragraph, a schedule, a location, an info box ("bring a laptop"). **No records, no data
types** — every element is static content the author types once; the reader only reads.
(Interchangeable with a link-in-bio / about page — the point is "all content, no data.")

## Target coverage

**Drives the committed combo** `arch:know-led + data:dataless + card:zero-datatype` — the
static-content know-led app. Also `req:show`, `view:single`, `card:answer-zero` (an answer that
yields no requirement — "make it look nice"), `origin:first-party` (we author the content). It
is the simplest end of the know-led/dataless region — a **baseline**, the display-side mirror of #1.
**Does NOT cover** any data, topology, or computation.

## Where a run blocked (all now ratified)

The first run (2026-05-25) surfaced **DQ-2** (answer-zero), **DQ-3** (content granularity), and
**DQ-4** (dataless topology); the re-run surfaced **DQ-5** (content encoding). All four are now
**ratified** (`decisions.md` 2026-05-25):

- **DQ-3 → the A′ decision.** A requirement is the *plan*; the chain is uniform
  `Answer → Requirement(s) → Component → View`; granularity is user-chosen/revisable (T3.5,
  keep-as-one pre-filled); **content lives on the component, not the requirement.**
- **DQ-2.** A zero-yield answer is kept as a recorded node in `answers[]`.
- **DQ-4.** `topology` is data-gated — omitted for a fully dataless app.
- **DQ-5 (option 1).** A component's static content lives in an explicit framework
  `contentNodes[]` (closed kind set `heading`/`paragraph`/`caption`/`infoBox`/`banner`/`image`);
  the Inlay `render` is **derived, not stored**.

With all four ratified there is no open Red. The chain is encoded to its last leaf and the
self-contained `.appspec.json` true-document is emitted below.

## Established (run output)

Completion run of the block-on-Red harness — 2026-05-25, applying the ratified A′ / DQ-2 / DQ-4
/ DQ-5 decisions. The **Answer layer was re-modeled** (the first run's content-block answers
predate A′). The full `Answer → Requirement → Component → View` chain is built and **Green**, the
last leaf (c1's content as `contentNodes[]`) is encoded, and the self-contained `.appspec.json`
true-document is emitted. **No open Red branch.**

**Node counts:** 2 answers (1 intent + 1 recorded zero-node) · 1 requirement · 1 component ·
1 view.

### Archetype (T1) — Green

- **`archetype: know-led`.** Directly named by the co-spec ("dataless, know-led app"). Sets the
  know-led entry path (T2 asks "what should a user be able to *learn or look up*?").
- **`topology` — omitted (DQ-4, ratified).** `topology` is data-gated and required iff
  `dataTypes` is non-empty; this app has no data types, so the field is omitted. Setting any
  value would invent a distribution claim.

### Answer nodes (T2) — Green; re-modeled under A′

Under A′, Answers are **intent** — what the user said they want — not the page's content blocks.
The first run captured the five content elements (heading, paragraph, schedule, location, info
box) as *separate* Answer nodes; that predates A′ and is superseded. The content blocks are not
intent — they are ordered content that lives on the component. The re-modeled Answer layer:

- **a1** — "A one-page info site for the workshop: a heading, a description paragraph, a
  schedule, a location, an info box (bring a laptop)." The user's intent — **show everything
  about the workshop**. (Verbatim re-supply of the co-spec Definition; the wizard derives no
  structure from it.)
- **a2** — "Make it look nice." A **recorded zero-node** (DQ-2, ratified): kept in `answers[]`
  with **no** requirement edge. It is an aesthetic wish — design lives in components, not in the
  requirement graph (decisions 2026-05-31) — and T3 yields nothing for it. (`card:answer-zero`.)

### Classification (T3) — Green

T3 (post-2026-05-31) asks two structural questions: **Q1 substrate** ("Does this involve data?")
and **Q2 actor** ("Is this something you do, or something the app does on its own?"). The
co-spec answers Q1 globally — *"No records, no data types — every element is static content the
author types once."*

- **a1 → `show`.** Q1 substrate = no (co-spec). Q2 actor = app (the app displays the content;
  the user doesn't interact with it). Cell: (no data, app) ⇒ **`show`**. Requirement-bearing ⇒
  queues T3.5.
- **a2 → zero requirements** (`card:answer-zero`); recorded zero-node per DQ-2. No T3.5.

### Granularity (T3.5) → Requirement (T5) — Green

T3.5 offers keep-as-one (pre-filled) vs. purpose-level break-down, revisable. Decomposing a1 to
one-requirement-per-content-block is the **requirement-per-UI-element trap the A′ decision warns
against** — the five elements are content, not five plans. The right setting here is
**keep-as-one** (the identity default): one `show` requirement whose plan is the page's
informational intent. (A small purpose-level break-down — e.g. "the practical details" vs. "the
pitch" — would be equally legal and is revisable later; the co-spec gives one purpose, so
keep-as-one is the faithful read.)

- **r1** — `type: show`, `answerIds: [a1]`, **`description` (the plan): "show everything about
  the workshop"** — pre-filled verbatim-derived from a1, the user's confirm/edit. Dataless: no
  data binding. The rendered content does **not** live here (A′ / DQ-3) — it composes on the
  component.

### Component — Green; content encoded as `contentNodes[]` (DQ-5, ratified)

One first-party content component fulfilling r1, carrying the page's content as the explicit,
framework-owned, ordered `contentNodes[]` (DQ-5 option 1). The five co-spec elements live here
as ordered, typed content nodes, **not** as requirements:

- **c1** — `name: "workshop info"`, `origin: first-party`,
  `bindings: { requirementIds: [r1], dataTypeIds: [] }`. **`contentNodes[]`** (ordered; closed
  kind set):
  1. `heading` — "Intro to React Workshop"
  2. `paragraph` — the description
  3. `paragraph` — the schedule
  4. `paragraph` — the location
  5. `infoBox` — "Bring a laptop."

  Illustrative text is consistent with the co-spec (which is generic). The Inlay **`render` is
  derived from `contentNodes[]` and not stored** (DQ-5 option 1): the wizard compiles it live for
  preview, the generator emits it at build. Each kind is drawn from the closed inherited set
  `heading`/`paragraph`/`caption`/`infoBox`/`banner`/`image`; the co-spec uses only `heading`,
  `paragraph`, `infoBox`.

### View — Green

- **v1** — `name: "workshop page"`, `componentIds: [c1]`. One view holds all the content
  (`view:single`), co-spec-determined; its component is settled (c1), so the view node is final
  at the descriptive level.

### Data types / widgets / methods — none (Green)

`data:dataless`, `card:zero-datatype`: the co-spec names no records, no widgets, no computed
methods. Nothing to model.

### Self-contained true-document — emitted

The complete, hand-authorable `.appspec.json` instance (`decisions.md` 2026-05-16). It is
**self-contained**: no `topology` (DQ-4, dataless), no `dataTypes`/`widgets`/`methods`, the
zero-node `a2` carries no requirement edge (DQ-2), content lives in c1's `contentNodes[]` and no
`render` is stored (DQ-5). It would load without the wizard — every field is present in the JSON,
defaults are schema-defined, and the Inlay render is derived at build, not read from the doc.

```json
{
  "appspec": "0",
  "app": {
    "name": "Intro to React Workshop",
    "description": "A one-page info site for the workshop."
  },
  "archetype": "know-led",
  "answers": [
    {
      "id": "a1",
      "text": "A one-page info site for the workshop: a heading, a description paragraph, a schedule, a location, an info box (bring a laptop)."
    },
    {
      "id": "a2",
      "text": "Make it look nice."
    }
  ],
  "requirements": [
    {
      "id": "r1",
      "type": "show",
      "answerIds": ["a1"],
      "description": "show everything about the workshop"
    }
  ],
  "components": [
    {
      "id": "c1",
      "name": "workshop info",
      "origin": "first-party",
      "bindings": {
        "requirementIds": ["r1"],
        "dataTypeIds": []
      },
      "contentNodes": [
        { "type": "heading", "text": "Intro to React Workshop" },
        { "type": "paragraph", "text": "A hands-on introduction to building with React. No prior React experience needed." },
        { "type": "paragraph", "text": "Schedule: Saturday, 10:00 AM to 4:00 PM, with a one-hour lunch break." },
        { "type": "paragraph", "text": "Location: Community Center, Room 2B, 123 Main Street." },
        { "type": "infoBox", "text": "Bring a laptop." }
      ]
    }
  ],
  "views": [
    {
      "id": "v1",
      "name": "workshop page",
      "componentIds": ["c1"]
    }
  ]
}
```

Notes on self-containedness:

- **No `topology`** — the app has no data types (DQ-4: `topology` present iff `dataTypes` is
  non-empty). Omission is correct, not an absence smuggled into the axis.
- **`a2` is an orphan answer** — a recorded zero-node with no requirement edge (DQ-2). The
  completion predicate permits this; an answer need not yield a requirement.
- **No `render` on c1** — derived from `contentNodes[]` (DQ-5 option 1), so it is absent from the
  stored document by design. A consumer with an Inlay renderer compiles it from the nodes.
- **No `dataTypes`, `widgets`, or `methods`** — fully dataless (`data:dataless`,
  `card:zero-datatype`); these arrays are simply absent.

## Interview — complete

The full A′ chain is built and Green and the last leaf is encoded: `a1 (intent) → r1 (show,
plan) → c1 (content component, contentNodes[]) → v1 (single view)`, with `a2` a recorded
zero-node and `topology` omitted. The self-contained `.appspec.json` true-document is emitted
above. **No open Red branch** — DQ-2/DQ-3/DQ-4/DQ-5 are all ratified.

Axis tags entered in `notes/coverage-matrix.md` on completion: `req:show`, `arch:know-led`,
`origin:first-party`, `data:dataless`, `view:single`, `card:zero-datatype`, `card:answer-zero`,
and `card:one-to-one` (r1 → c1 → v1, the baseline one-to-one chain). This also ticks the
committed combo `arch:know-led + data:dataless + card:zero-datatype` — the static-content
know-led app.

### Flow gap surfaced

The **component-building / content-composition templates** — how a `show` requirement's content
blocks (heading / paragraph / infoBox / …) are composed onto its fulfilling component — are a
flow gap this example surfaced. The T12 component-realization step (added 2026-05-27 / DQ-7,
extended 2026-05-31 to recognize open realizations) now fills it. Noted for history.

## Notes for running the interview

- Good to run early: a baseline that stresses few OQs.
- Tests the "first question commits to a paradigm" tension (the know-led entry path).
