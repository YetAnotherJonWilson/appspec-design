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
*component*); OQ1 resolved strict, so T3 has no data-organization route.

**Update 2026-05-27 (DQ-6 / DQ-7):** incorporated. `navigate` is dropped as a requirement type, so
T3's option set is now just `know` / `do` (its movement branch is gone). Navigation is **view-level
structure**, authored by a new **navigation sub-flow (T10)** queued when ≥2 views exist, plus a
**drill-down step (T11)** on collection components. The #4 component-building gap is now filled by a
**component-realization step (T12)**: a component's render is *chosen* (a framework `componentType`
or an Inlay ref) or, for `know`, composed as `contentNodes` — render is derived, not authored as raw markup.

**Update 2026-05-28 (DQ-8 / DQ-12):** incorporated. Topology moved from app-level to per-data-type
(closed structural attribute on each `dataTypes[]` entry), set by a new **topology template (T13)**
that fires inside the data-modeling sub-flow alongside T7 (cardinality) — required & explicit, no
silent default. A′-symmetric without a new edge kind: topology rides the existing requirement →
data-type edge.

**Update 2026-05-28 (DQ-9):** incorporated. Cross-repo record identity for multi-writer-merge data
types lands as a per-data-type `mergeIdentity` slot, set by a new two-step **T14** template (queued
by T13 when multi-writer-merge is chosen): step 1 picks `per-record` vs. `field-match`; step 2 (only
when field-match) picks which existing field is the sharedKey. No new field type, no new record
type, no invite ceremony.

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
- **Elicitation:** the user is never asked to pick `know` / `do`; the type is *derived* from one
  concrete `closed-choice` question:
  - **Q1 — "Is there data behind this?"** → **yes** makes it a `do` (data-bound requirement);
    **no** makes it a `know` (dataless static content).
  - There is **no** "movement" option: `navigate` is not a requirement type (DQ-6, 2026-05-27) —
    movement is view-level structure, authored later by the navigation sub-flow (T10/T11), not
    classified here. A movement-shaped answer ("a menu between sections") decomposes into its
    *destination* requirements (each `know`/`do`); the nav structure is implied over those views.
- **Answer-zero:** an answer may classify to *nothing* (#4's "make it look nice"). It stays a
  recorded node in `answers[]` with no requirement edge (decisions 2026-05-25 / 2026-05-17).
- **Mutation / queues:** a requirement-bearing classification queues **T3.5** (set granularity) —
  *not* T4/T5 directly. OQ1 resolved strict: a data-shape answer decomposes into requirements via
  T3.5 (which imply the data model); a movement answer decomposes into destination requirements
  (which imply the nav structure). No answer edges to the data, component, or view columns directly.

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
- **Queues:** the **component-realization step (T12)** — for a `know`, composing its content blocks
  (heading / paragraph / infoBox / …) as `contentNodes` on the fulfilling component (DQ-5 / DQ-7).
  Under A′, content lives on the component, **not** on this requirement.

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

### T13 — Set the data type's topology  *(grounded — decisions.md 2026-05-28 / DQ-8 + DQ-12)*

- **Trigger:** a new DataType node exists; topology not yet set. Fires inside the data-modeling
  sub-flow as a peer of T7 (cardinality) — both are closed structural attributes of the type.
  Required & explicit; no silent default.
- **Prompt:** "Who writes this data?" *(phrasing TBD — OQ-flow-3)*
- **Response mode:** `closed-choice`.
- **Options:** `single-writer` ("just me / just this user, in my own repo") / `multi-writer-merge`
  ("a known set of people, each in their own repo — merged client-side") / `appview` ("aggregated
  across many users, server-side") / `read-appview` ("read from someone else's appview"). *(Label
  phrasing TBD.)*
- **Mutation:** sets `dataTypes[].topology` on the type.
- **Queues:** T9 (add fields) if not yet entered. Mixed-topology apps (e.g. shared lists +
  per-user settings) are the normal case — each type's topology is set independently.

### T14 — Set the data type's merge identity (only for multi-writer-merge)  *(grounded — decisions.md 2026-05-28 / DQ-9)*

- **Trigger:** a DataType node exists with `topology: "multi-writer-merge"` set (queued by T13).
  Not queued for any other topology — `single-writer` doesn't merge; `appview`/`read-appview`
  identity is deferred.
- **Two-step closed template** (no co-spec extension needed; structural choices throughout).

  **Step 1 — `closed-choice` (yes/no shape):**
  - **Prompt:** "If two users each have a *<Type Name>*, when should they count as the SAME
    *<Type Name>* across both of them?"
  - **Options:**
    - "When a field of theirs matches" → queues Step 2.
    - "Never — each user's *<Type Name>* stays separate" → sets `mergeIdentity: "per-record"`;
      Step 2 is skipped.

  **Step 2 — `closed-choice` over the type's existing fields:**
  - **Trigger:** Step 1 was "matching field."
  - **Prompt:** "Which field decides they're the same?"
  - **Options:** each name in this DataType's `fields[]` (enumerated at runtime).
  - **Mutation:** sets `mergeIdentity: { sharedKey: "<fieldName>" }`.

- **Transparency note (wizard helper):** when sharedKey is chosen, the wizard surfaces the
  user-coordination consequence ("two *<Type Name>*s with the same *<fieldName>* will merge
  across users — by design"). This is not a confirmation step — just disclosure.
- **Future:** if `appview`/`read-appview` examples surface identity needs (#6/#9), extend this
  template's trigger and the option set additively rather than inventing a parallel mechanism.

### T10 — Navigation sub-flow: chrome navigation over the views  *(grounded — decisions.md 2026-05-27 / DQ-6; inherited navigation-subtypes)*

- **Trigger:** the spec graph has **≥2 views** (matches the inherited gating — nav forms are
  disabled until views exist). Worklist-queued, not user-initiated.
- **Auto-default (wizard leads):** a **menu** linking all views is proposed by default (inherited:
  "every view gets a navigation menu linking to all other views"). The user keeps, customizes, or
  deletes it — they do not author it from scratch.
- **Prompt / options:** `closed-choice` over the chrome kinds (the repurposed `navType`):
  **menu** (max 1 — which views it includes / where it shows), **forward-back** (max 1 — an ordering
  over views + control style + button labels), **direct link** (multiple — from one view to another).
- **Response mode:** `closed-choice` (kind) + view references (`select-from-prior` over existing
  views). Every domain value is a *view reference*, never free text.
- **Mutation:** creates/updates a **nav component** whose bindings target the **view graph**
  (`bindings.viewIds`), realized by a framework `componentType` (`menu`/…) via T12. Navigation is
  **view-level structure**, not a requirement.
- **Status:** the detailed chrome-config fields (menuItems / menuVisibleOn / pageOrder /
  navControlType / button text) are **not yet pinned** — no current example exercises chrome nav
  (#1 is pure drill-down), so they accrete when a chrome-nav example runs.
- **Future (caveat, DQ-6):** "control the look and feel of a nav component" = pointing its T12
  realization at an authored component — a future UI feature, **no schema change**.

### T11 — Drill-down: a collection's item-selection opens a detail view  *(grounded — decisions.md 2026-05-27 / DQ-6)*

- **Trigger:** a **collection component** exists (`componentType: "list"`, bound to a collection
  data type) in some view.
- **Prompt:** "When someone selects an item in *<this list>*, what happens?" *(phrasing TBD)*
- **Response mode:** `closed-choice` — **open a detail view** / **nothing**.
- **Mutation:** if "open a detail view," sets the collection component's **`opensView`** to the
  `detail` view of that data type (linking to it, or creating it). Data-determined — the
  master-detail edge, **view-level structure** on the component; not a requirement, not chrome.

### T12 — Choose a component's realization  *(grounded — decisions.md 2026-05-27 / DQ-7; fills the #4 component-content gap)*

- **Trigger:** a component exists with bindings but no realization.
- **Elicitation:** the realization is **chosen**, not authored as raw markup — exactly one of:
  - a framework **`componentType`** (closed-top set `list`/`detail`/`form`/`table`/`card`/`menu`/
    `text`/`checklist`) — render **derived** from the type + the bound data type's fields; some
    primitives need a small field→role config (`componentConfig`, e.g. label/checkbox fields);
  - an **`inlayComponentRef`** (open-bottom AT-URI of a chosen/authored Inlay component);
  - **`contentNodes`** (for a `know` component) — the ordered content blocks (heading / paragraph /
    infoBox / …), composed here, not on the requirement (DQ-5 / A′).
- **Response mode:** `closed-choice` (componentType) / `select-from-prior` (Inlay component) /
  content-block authoring (contentNodes).
- **Mutation:** sets the chosen realization; **`origin` is derived** (componentType ⇒ first-party;
  inlayComponentRef ⇒ inlay / community-template). The render is not stored.

## Onboarding sub-flow (sequential — Mermaid)

The archetype fork and first-intent capture are genuinely sequential and worth a
diagram. Everything after T3 returns to worklist-driven dispatch.

```mermaid
flowchart TD
  Start([new spec]) --> T1[T1: pick archetype]
  T1 -->|do-led| T2d[T2: ask for a do-intent]
  T1 -->|know-led| T2k[T2: ask for a know-intent]
  T1 -->|mixed| T2m[T2: ask for either]
  T2d --> T3[T3: classify — data behind it?]
  T2k --> T3
  T2m --> T3
  T3 -->|yes ⇒ do / no ⇒ know| G["T3.5: set granularity — keep-as-one / break down"]
  T3 -->|nothing| Z((answer-zero: recorded node))
  G -->|do| T4[T4: define do requirement + data]
  G -->|know| T5["T5: define know requirement = plan"]
  T4 --> T6[T6: attach a data type]
  T6 -->|new| Sub[data-modeling sub-flow]
  T6 --> R["T12: choose component realization"]
  T5 --> R
  Sub --> Worklist
  R --> Worklist((back to worklist))
  Worklist -. ≥2 views .-> T10["T10: navigation sub-flow (chrome)"]
  Worklist -. list component .-> T11["T11: drill-down → detail view"]
  T10 --> Worklist
  T11 --> Worklist
```

Navigation (T10/T11) is worklist-driven off graph state (≥2 views; a collection component
exists) — not part of the answer→requirement onboarding path, since it is view-level structure.

## Open questions specific to the flow

These supplement (do not replace) the broader OQs in `open-questions.md`.

### OQ-flow-1 — What is T3's full option set?  *(RESOLVED 2026-05-27)*

OQ1 resolved strict (2026-05-25): no data-organization or view-structure route bypasses
requirements. DQ-6 (2026-05-27) then dropped `navigate` as a requirement type. So **T3 = `do` /
`know`** (is there data behind it? yes/no), full stop. Movement is view-level structure (T10/T11),
not a T3 option. This flow-OQ is closed.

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
