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
    → `know` (static content) / `navigate` (movement). Q2's existence and the `navigate`
    option are governed by OQ1.
  - Whether a separate "describes how your data is organized" route exists (→
    data-modeling sub-flow, bypassing requirements) is the data-column half of OQ1.
- **Fan-out:** one answer can yield multiple classifications (a `do` + a data-shape
  statement, etc.) — per the 2026-05-17 "free-text answers are their own node" decision.
- **Mutation:**
  - `do` → queues T4.
  - `know` → queues T5.
  - `navigate` → no template yet (requirement vs. view-structure is OQ1).
  - data-organization (if it exists) → enters the data-modeling sub-flow (T7+).

### T4 — Define a `do` requirement  *(grounded in OQ2 framing of `do`)*

- **Trigger:** an Answer was classified `do`.
- **Prompt:** "What's the verb — what action is the user performing? And what's the
  object — what thing is the action on?" *(phrasing TBD)*
- **Response mode:** `select-from-prior-text` preferred (highlight words from the
  Answer); `free-text` fallback if the words aren't already there.
- **Mutation:** creates a `do` Requirement node, linked to the Answer.
- **Queues:** T6 (attach a data type — `do` requirements are data-backed per OQ2).

### T5 — Define a `know` requirement  *(grounded — 2026-04-04 `simplify-know-requirements` referenced in OQ2)*

- **Trigger:** an Answer was classified `know`.
- **Prompt:** "What's the information the user should see here? Write it as you'd
  want it to appear." *(phrasing TBD)*
- **Response mode:** `free-text` (the description string *is* the requirement's
  content; rendered later as static UI).
- **Mutation:** creates a `know` Requirement node, linked to the Answer. Dataless.
- **Queues:** nothing further by default. (Per current OQ2 stance, `know` is
  dataless. If OQ2 resolves the other way, T5 would also queue T6.)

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
  T3 -->|do| T4[T4: define do requirement]
  T3 -->|know| T5[T5: define know requirement]
  T3 -->|data-organization| Sub[data-modeling sub-flow]
  T4 --> T6[T6: attach a data type]
  T6 -->|new| Sub
  T6 -->|existing| Worklist((back to worklist))
  T5 --> Worklist
  Sub --> Worklist
```

## Open questions specific to the flow

These supplement (do not replace) the broader OQs in `open-questions.md`.

### OQ-flow-1 — What is T3's full option set?

OQ1 in `open-questions.md` (answer-column edge model) governs this. T3's options are the
flow-side incarnation of "which columns can an Answer edge into": `do` / `know`
(requirements) always; `data-organization` (data column) and a possible `navigate` /
`view-structure` option (view column) only under the permissive reading. Resolving OQ1
fixes T3's option set.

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
