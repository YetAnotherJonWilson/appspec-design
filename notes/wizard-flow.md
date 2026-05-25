# Wizard Flow

The dialog-side counterpart to the AppSpec schema. The schema describes what an
AppSpec document *can be*; this doc describes how a user's dialog session *produces*
one. Every step here must correspond to a legal schema mutation, and every schema
construct must be reachable by some step (or composition of steps) — that mutual
constraint is the point.

**Status:** first cut, backfilled from existing decisions (chiefly `decisions.md`
2026-05-18 "Wizard interaction model" and the `arch:*` axis of `coverage-matrix.md`).
The templates below mix entries that are *directly grounded* in those decisions with
entries that are *reasonable extrapolations* required to make the flow runnable. Each
template marks which. (The "does it relate to something you already have?" phrasing
from `decisions.md` survives as in-line framing inside T9's field-type slot — see
T9 — rather than as its own template.)

**Update 2026-05-25 (the A′ decision):** incorporated. T3 now routes requirement-bearing
answers through the new **T3.5** granularity step (keep-as-one / break-down, revisable); T5 no
longer treats the `know` description as the rendered content (content composes on the
*component*); OQ1 resolved strict, so T3 has no data-organization route. The component-building
templates (where know content is actually composed) remain a gap, flagged in T5.

**Method:** templates accrete from worked examples. This file is the *flow* artifact
that grows alongside the schema as examples are built. When a new example introduces
a wizard step not yet captured, add or refine a template here.

## Principles (cross-reference, not restatement)

The interaction model lives in `decisions.md` 2026-05-18. The load-bearing parts for
this doc:

- **No AI parsing.** The wizard never reads free-text content; it only stores and
  redisplays it. Every domain word the wizard uses is re-supplied by the user.
- **User-driven classification.** The wizard provides closed structured choices and
  the user supplies the judgment.
- **Structural guidance only.** Domain-independent questions (cardinality, type,
  optionality) — never domain-specific suggestions.
- **Wizard always leads.** The map's implication structure keeps the next question
  queued; users may not know which answer is best but always know what question they
  are answering.
- **Iterative, not one-pass.** Evolution uses the same machinery as initial authoring
  (`decisions.md` 2026-05-18 "The AppSpec is evolved, not authored once").

## Two layers: templates and the worklist

The flow has two pieces:

1. **Question templates.** A finite, framework-owned catalog of question shapes
   (below). Each is reusable — one template can fire many times in one session.
2. **The worklist.** A queue of pending template invocations driven by the current
   state of the spec graph. When the user creates a node, edges *implied* by the
   schema but not yet filled in get queued as questions. The wizard always pulls the
   next item from the worklist; the user never picks "what to do next" from a menu.

The worklist makes the iterative core non-linear: there is no global flowchart of the
session, because the path depends on what the spec graph looks like at each step.
Only certain *sub-flows* (the onboarding fork; the data-modeling sub-flow once
entered) are sequential enough to draw as flowcharts.

## Template structure

Each template specifies:

- **Trigger** — what state of the spec graph causes this question to be queued.
- **Prompt** — the question text shown to the user. Plain language, no
  domain-specific content.
- **Response mode** — how the user answers. One of:
  - `closed-choice` — pick one (or more) from a framework-defined enum.
  - `free-text` — open user vocabulary, typed.
  - `select-from-prior-text` — user highlights words from their own earlier free
    text to populate a structured slot.
  - `sub-flow` — routes into another set of templates (e.g. data-modeling).
- **Option set** — for `closed-choice`, the enumerated choices.
- **Spec mutation** — what gets added/changed in the spec graph as a result.
- **What it queues next** — templates this invocation pushes onto the worklist.

## Templates

Numbered for reference, not for order. Order is determined by the worklist at runtime.

### T1 — Onboarding: pick an archetype  *(directly grounded — `arch:*` axis)*

- **Trigger:** new empty spec.
- **Prompt:** "What kind of app is this — one where users mainly *do something*, one
  where users mainly *learn or look something up*, or one where both matter?"
  *(phrasing TBD)*
- **Response mode:** `closed-choice`.
- **Options:** `do-led` / `know-led` / `mixed`.
- **Mutation:** sets the spec's top-level `archetype` field.
- **Queues:** T2 with archetype-tuned prompt phrasing.

### T2 — Capture a free-text intent  *(extrapolated; required to produce Answer nodes)*

- **Trigger:** spec needs a new Answer node (initial intake, or user explicitly
  starting a new line of thought).
- **Prompt:** archetype-tuned. For `do-led`: "In your own words — what's something a
  user should be able to *do* in this app?" For `know-led`: "…what should a user be
  able to *learn or look up*?" *(phrasing TBD)*
- **Response mode:** `free-text`.
- **Mutation:** creates an Answer node carrying the verbatim text.
- **Queues:** T3.

### T3 — Classify the answer, by concrete question (never by naming the type)  *(grounded — decisions.md 2026-05-21)*

- **Trigger:** an unclassified Answer node exists.
- **Elicitation:** the user is never asked to pick `know` / `do` / `navigate`; the type
  is *derived* from concrete `closed-choice` questions:
  - **Q1 — "Is there data behind this?"** → yes makes it a `do` (data-bound requirement).
  - **Q2 (only if no) — "Is it information to show, or a way to move around the app?"**
    → `know` (static content) / `navigate` (movement). Whether `navigate` survives as a
    requirement type is P3/A1 (OQ1 resolved strict 2026-05-25 only forecloses an Answer→View
    shortcut; it does not decide navigate's status).
- **Answer-zero:** an answer may classify to *nothing* (#4's "make it look nice"). It stays a
  recorded node in `answers[]` with no requirement edge (decisions 2026-05-25 / 2026-05-17).
- **Mutation / queues:** a requirement-bearing classification queues **T3.5** (set granularity)
  — *not* T4/T5 directly. OQ1 resolved strict: there is **no** "describes how your data is
  organized" route bypassing requirements; a data-shape answer decomposes into requirements via
  T3.5, which then imply the data model.

### T3.5 — Set requirement granularity: keep-as-one (pre-filled) or break down; revisable  *(grounded — decisions.md 2026-05-25, the A′ decision)*

- **Trigger:** an Answer has a requirement-bearing classification from T3 and no requirement
  node(s) yet.
- **Prompt:** "Want to keep this as one thing your app does, or break it into the specific
  pieces? You can always split it later." *(phrasing TBD — OQ-flow-3)*
- **Response mode:** `closed-choice` (keep-as-one / break-down), then a `free-text` /
  `select-from-prior-text` slot per resulting requirement for its plan `description`.
- **Keep-as-one (identity default):** creates **one** requirement, its `description` **pre-filled
  verbatim from the answer** and editable. The wizard derives no structure from the text — it
  echoes it as a default the user confirms/edits (consistent with blind-to-free-text, 2026-05-18).
- **Break-down:** the user names several specific, purpose-level requirements from the answer
  (each a `description`). This **is** `card:answer-fanout` made first-class and user-controlled.
- **Revisable:** a requirement can be split into more later — the same template re-entered on an
  existing answer (an evolution event, OQ-flow-4).
- **Mutation:** creates one or more Requirement nodes (type from T3), each linked to the Answer.
- **Queues:** per requirement — T4 (if `do`) or T5 (if `know`).

### T4 — Define a `do` requirement (verb/object) and attach data  *(grounded in OQ2 framing of `do`)*

- **Trigger:** a `do` Requirement created by T3.5 needs its specifics confirmed and data attached.
- **Prompt:** "What's the verb — what action is the user performing? And what's the
  object — what thing is the action on?" *(phrasing TBD)* — pre-filled from the answer if T3.5
  was keep-as-one.
- **Response mode:** `select-from-prior-text` preferred (highlight words from the
  Answer); `free-text` fallback if the words aren't already there.
- **Mutation:** sets the `do` Requirement's `description` (verb/object), linked to the Answer.
- **Queues:** T6 (attach a data type — `do` requirements are data-backed per OQ2).

### T5 — Define a `know` requirement (its plan)  *(updated — decisions.md 2026-05-25 supersedes the old "the description is the content" framing)*

- **Trigger:** a `know` Requirement created by T3.5 needs its plan `description` set.
- **Prompt:** "What's the thing the reader needs to know here?" *(phrasing TBD)* — pre-filled
  from the answer if T3.5 was keep-as-one. *(This elicits the **plan**, not the rendered text —
  the actual heading/paragraph/etc. is composed on the component; see Queues.)*
- **Response mode:** `free-text` / `select-from-prior-text`.
- **Mutation:** sets the `know` Requirement's `description` (the plan). Dataless — no data binding.
- **Queues:** a **component-content step** — composing the content blocks (heading / paragraph /
  infoBox / …) on the fulfilling component. **Not yet templated** (the component-building
  templates are a gap surfaced by #4; whether content is an explicit `contentNodes[]` or lives in
  the Inlay `render` is the open sub-fork). Under A′, content lives on the component, **not** on
  this requirement.

### T6 — Attach a data type to a `do` requirement  *(extrapolated)*

- **Trigger:** a `do` Requirement exists with no data type bound.
- **Prompt:** "What thing in the app does this involve? An existing one, or
  something new?"
- **Response mode:** `closed-choice`.
- **Options:** *(existing data types in this spec — enumerated)* / `new` / `skip
  for now`.
- **Mutation:** if existing, adds a binding edge. If `new`, routes into the
  data-modeling sub-flow (T7+); the resulting type is bound on return.

### T7 — Is this a thing you keep several of?  *(directly grounded — verbatim in decisions.md)*

- **Trigger:** entering the data-modeling sub-flow for a new type.
- **Prompt:** "Is this a thing you keep several of?"
- **Response mode:** `closed-choice`.
- **Options:** `yes` / `no`.
- **Mutation:** sets cardinality on the prospective type (collection vs. singleton).
- **Queues:** T8 (name) regardless.

### T8 — Does it have a name?  *(directly grounded — verbatim)*

- **Trigger:** a new data type is being defined.
- **Prompt:** "Does it have a name?" (followed, if yes, by "What should we call it?")
- **Response mode:** `closed-choice` (yes/no) → `select-from-prior-text` or
  `free-text` for the name itself.
- **Mutation:** sets the type's name. Creates the DataType node.
- **Queues:** T9.

### T9 — Add a field  *(extrapolated for the slot; field-type list and the reference framing are grounded — verbatim in decisions.md)*

- **Trigger:** a DataType node exists but has no fields, or the user opts to add
  another.
- **Prompt:** "What's something you'd record about a *<type name>*?" → field name →
  field type.
- **Response mode:**
  - Field name: `select-from-prior-text` or `free-text`.
  - Field type: `closed-choice` over `text` / `number` / `yes-no` / `date`, plus
    `reference to <existing type>` for **each existing DataType in the spec** —
    these reference options only appear when ≥1 other type exists. (See OQ-flow-2
    for the field-type list.) The decisions.md prompt "does it relate to something
    you already have?" is shown as in-line help / section header above the
    reference options, not as a separate question.
- **Mutation:** adds a field to the type. If a reference option is chosen, adds a
  typed edge to that DataType.
- **Queues:** T9 again (offer another field) or exit sub-flow.

## Onboarding sub-flow (sequential — Mermaid)

The archetype fork and first-intent capture are genuinely sequential and worth a
diagram. Everything after T3 returns to worklist-driven dispatch.

```mermaid
flowchart TD
  Start([new spec]) --> T1[T1: pick archetype]
  T1 -->|do-led| T2d[T2: ask for a do-intent]
  T1 -->|know-led| T2k[T2: ask for a know-intent]
  T1 -->|mixed| T2m[T2: ask for either]
  T2d --> T3[T3: classify the answer]
  T2k --> T3
  T2m --> T3
  T3 -->|requirement-bearing| G["T3.5: set granularity — keep-as-one / break down"]
  T3 -->|nothing| Z((answer-zero: recorded node))
  G -->|do| T4[T4: define do requirement + data]
  G -->|know| T5["T5: define know requirement = plan"]
  T4 --> T6[T6: attach a data type]
  T6 -->|new| Sub[data-modeling sub-flow]
  T6 -->|existing| Worklist((back to worklist))
  T5 --> CC["component-content step (not yet templated)"]
  CC --> Worklist
  Sub --> Worklist
```

## Open questions specific to the flow

These supplement (do not replace) the broader OQs in `open-questions.md`.

### OQ-flow-1 — What is T3's full option set?  *(largely resolved 2026-05-25)*

OQ1 (answer-column edge model) **resolved strict** (decisions 2026-05-25): T3 offers only
requirement types — no `data-organization` (data-column) route bypassing requirements, and no
direct view-structure option. So T3 = `do` / `know`, plus `navigate` **iff** it survives as a
requirement type (P3 / A1, still open). The only remaining open part of this flow-OQ is whether
`navigate` is in the set.

### OQ-flow-2 — What's the full list of field types?

`decisions.md` quotes "text / number / yes-no / date." T9 also needs *reference-to-
another-type* (to express the `list → List` edge in Example #1). Other plausible
additions: enum (closed set), file/blob, datetime-vs-date. Defer until examples
demand them.

### OQ-flow-3 — Phrasing.

All prompts above are placeholders. Real phrasing should be co-designed with the
column UI mockups, not finalized here.

### OQ-flow-4 — How do evolution events fit?

`decisions.md` 2026-05-18 "The AppSpec is evolved, not authored once" says revision
uses the same machinery. Mechanically: a new free-text answer late in the session
that mutates the data model (e.g. "I need multiple lists") goes through the same T2
→ T3 → (sub-flow) path, but its mutations add fields to *existing* types instead of
creating new ones. The same templates fire; the worklist supplies different context.
Worth explicit examples once Example #1 reaches the point where A2's data-model
consequence is wizard-modeled (not just retroactively recorded).
