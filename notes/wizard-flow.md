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
**parameter-edge step (T11)** (drill-down on collection components, generalized 2026-06-07 to also wire a
do-ui input to a separate read). The #4 component-building gap is now filled by a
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

**Update 2026-05-30 (DQ-10 / DQ-11 + OQ-flow-2 partial):** incorporated. (a) **T9 extended** —
`enum` joins the closed field-type set, with a sub-flow that authors the `values: [string]`
list, plus a follow-up `tombstoneValue` prompt on `multi-writer-merge` types. The enum field
with `tombstoneValue` is the framework's tombstone primitive (DQ-10); the merge rule under
tombstoning is implicit (records grouped by identity; the tombstoneValue-bearing record wins —
DQ-11). (b) **No new template for merge rule** — DQ-11 is implicit from the enum field's
shape; no separate `mergeRule` slot.

**Update 2026-05-30 (subtractive identity, supersedes DQ-13):** incorporated. `mergeIdentity`
collapses to `"per-record" | "system-id"` (the composite sharedKey shape from DQ-13's
earlier-same-day promotion is subtracted). **T14 collapses to one closed-choice step** — no
step 2, no live consequence rendering, no field multi-select. T14 picking `system-id`
auto-adds a framework-supplied `{ name: "id", type: "id", required: true }` field to the
type's `fields[]`; the user sees it appear, does not author its values. `id` joins the closed
field-type set additively (not a T9 option — auto-added only via T14). App-level UX handles
duplicate detection; the framework no longer merges by content fields.

**Update 2026-05-31 (four-category refactor, supersedes `know`/`do`):** incorporated. The
closed-top requirement-type set is replaced with the four-way factoring of actor × substrate:
`show` (app displays non-data UI), `do-ui` (user interacts with non-data UI state), `do-data`
(user CRUDs data), `read` (app reads/displays data). **T3 rewrites** from a single binary
"is there data behind this?" to two structural questions in sequence (substrate, then actor),
producing the four-cell classification. **T4 and T5 generalize**: T4 covers user-action
requirements (`do-ui` and `do-data`); T5 covers passive/display requirements (`show` and
`read`). **T6 fires for both `do-data` and `read`** (the two data-bound types). The
open-component-declaration affordance becomes a recognized option in T12 — when no closed
`componentType` covers the user's desired realization, the component is recorded with an open
realization and the spec stays incomplete until it resolves. Closes OQ2 (read-vs-write split),
OQ3 (widget-as-`do`), the canonical-doc A1 question. Promotes DQ-14 (timer classification);
DQ-17's classification side closes here (external video = `read` + `do-ui`) with its
binding-shape side still queued.

**Update 2026-06-04 (DQ-19 / DQ-20):** incorporated. (a) For a `source: "existing-lexicon"` data
type, **T9 field-authoring is deferred** — the user owns none of the external shape. The published
lexicon is consulted **live at authoring only**, as a field-picker source. **T12 grows the type's
`fields[]`**: when a component binds an existing-lexicon type, the user picks which fields it shows
from that consulted lexicon, and each picked field is snapshotted into `fields[]` as a v0
closed-set type (a *declared projection* — only the bound subset is persisted, the binding NSID-only,
drift bounded by the NSID's compatible-only-evolution contract, so the doc stays
self-contained). (b) A **no-data `do-ui` input** (the handle-picker) is
realized as `componentType: "open"`, **accepted as terminal** (the #3 `c-timer` instance) — `form`
presumes a bound data type, an Inlay ref would be invented. (c) How that input's value **reaches
the read it parameterizes** stays **app-level wiring** (meta-pattern) — **no new schema edge**.
*(Clause (c) was revised 2026-06-07 — see below.)*

**Update 2026-06-07 (component grouping + parameter edge):** revisits #5's r1/r2 relationship and
revises DQ-20(b). (1) New step **T15** forms components from requirements (was an unwritten default of
one-per-requirement). For a `do-ui` input feeding a `read`, T15 surfaces a **one-vs-two** choice on the
**consumer-cardinality criterion**: a single-consumer input with no purpose of its own folds into its
consumer as **one integrated component** (default); else they are separate. (2) **T11 is generalized**
from drill-down into the **parameter edge** (`opensView` renamed to **`parameterizes`**): drill-down is
its view-target species, and a do-ui input feeding a separate read is its new component-target species.
(3) This **supersedes clause (c)** above — when the input and read are separate components, the tie is a
modeled `parameterizes` edge, **not** app-level wiring. (4) **#5 re-authored to one integrated
component** under the default (its picker has a single consumer); the parameter edge ships
documented-but-unexercised, awaiting #6.

**Update 2026-06-08 (#6 appview cluster, DQ-21..24):** incorporated. (1) **T13 drops the `appview`
option** — owned appview aggregation is no longer a per-data-type topology value; it moves to a
per-query marker. T13 now offers `single-writer`/`multi-writer-merge`/`read-appview` (DQ-21).
(2) New step **T16** authors an appview query method — its `served:"appview"` marker, its `input`
(now legal on queries, not just procedures), and its `returns` — then binds it to the read component
via `bindings.methodIds` (DQ-21/DQ-23; P7 resolved: a read **binds the method**, render derived from
`returns`). (3) **Both `parameterizes` species are first genuinely exercised by #6** (DQ-24): the
read path is a place-list→place-detail **drill-down** (view-target), the write path a place-search
**input→in-place results** (component-target, the #5 debt) — both authored under a co-spec extension
naming the place-selection affordance. (4) T14's "appview identity deferred" note is retired —
appview identity is owned `Place` data referenced cross-repo (DQ-22), no merge identity.

**Update 2026-06-26 (DQ-38 / DQ-39):** incorporated. (1) **T17 generalized** from the seed-only origin to
the full non-manual origin choice — `manual` (default) / `seeded` / `generated` / `community` — with the
`generated` (engine-as-source, `source.ref` = engine DID; absent ⇒ first-party generator) and `community`
(forked-into-owned from the open peer network, `source.ref` = the lexicon NSID peers publish) mutation
branches + three honesty lines keeping each origin distinct from its read-side sibling (DQ-38; closes A8's
open bottom at the schema level). (2) New front-of-flow framing step **T0 — Fit framing & scope-setting**
(DQ-39): a non-blocking, no-mutation preamble before T1 that states what the Wizard builds (the PDS-data
layer — *what* data + *how* it's viewed/interacted), names the honesty boundary (apps whose core is far from
PDS data, or where PDS is a small slice, are poorly served — the rest is the developer's), and frames the
interview around the data. The app-level statement of the meta-pattern.

**Update 2026-06-26 (DQ-40):** incorporated. **T17 gains a corpus follow-up** — after the origin
`kind`/`source` choice, any non-manual origin may declare **`origin.derivesFrom = [dataTypeId, …]`**, the owned
data types its ingestion reads to produce records (the write-side analog of `methods[].derivesFrom`, DQ-28). A
static, type-level corpus declaration with no `parameterizes` edge — distinct from the runtime prompt/`input`
(out of scope) and from per-record provenance (OQ7). Surfaced by #16 (notes-to-flashcards: `dt-card` generated
**from** `dt-note`).

**Update 2026-06-27 (DQ-41):** incorporated. **T17 gains a provenance follow-up** — after the origin
`kind`/`source`/`derivesFrom` choices, any non-manual origin may set **`origin.provenance = "per-record"`**,
which auto-adds a **reserved `provenance`-kind field** (a framework composite `{ sourceUri: <at-uri>, author:
<did> }`; not T9-selectable, the `id`/system-id parallel) recording *which individual upstream record* each copy
came from — the **write-side identity analog of mergeIdentity:"system-id"** (#2): a reserved reconciliation
identity (attribution now, the #18 re-sync dedup key later). `required:false` (mixed origin), a stored snapshot
(not a live read), attributional (distinct from DQ-22's functional `reference`). Surfaced by #17 (forked recipe
with attribution: `dt-recipe.origin.provenance = "per-record"`). Resolves the per-record-provenance sliver of
OQ7; refresh/re-sync (#18) and subscriptions/notifications (#19) stay deferred.

**Update 2026-06-28 (DQ-43 — conflict-review construct, authored-ahead):** incorporated. #18's re-scope folded in
a field-level **conflict-review** flow, ratified in **co-spec review** (not run-surfaced). Two general constructs:
(a) a **`record-snapshot`** field type — an embedded derived partial of another owned type (a subset of its
editable fields, each optional), holding *"the incoming version of another record"*; (b) a **reconcile-`form`**
realization — a `form` with `componentConfig:{ mode:"reconcile", snapshotField }` that binds a proposed-update
record, edits the record it *references*, and renders each field as a two-candidate (yours/theirs) choice. New
step **T18** (conflict-review flow) sets up the proposed-update type + an inbox read + the resolver; **T12** gains
the reconcile-`form` realization. T18's trigger is `origin.onConflict:"ask-user"`, the re-sync core **DQ-42**,
**ratified 2026-06-28** — so the trigger is now live and #18's completion run reaches these constructs. #19's
prospective DQ renumbers to DQ-44.

**Update 2026-07-03 (DQ-44 — boundary ruling, no flow construct):** incorporated. Subscriptions/notifications
(#19) resolved **out of declarative scope** under the **client-realizable-floor test** — a construct is in scope
only if some honest realization works with nothing but the generated (static, client-side) app open in a browser;
a standing watch is *spontaneous* (nothing calls it — no floor), unlike appview/computed methods (*called* by an
open client — floor exists). **No new template, no T-step change**: the requirement set stays closed at four
(T3's actor × substrate table is complete *for in-session, on-screen needs* — the scope now stated), and the only
flow surface touched is **T0**, whose fit framing gains the client-floor discriminator and #19 as its second
canonical example. Open-tab alerting explicitly parked out; the in-scope maximum of the underlying need is the
on-open check (plain `read` freshness / `origin.refresh` — vocabulary that already exists).

**Update 2026-07-03 (DQ-45 / DQ-46 / DQ-47 — audit-surfaced, ratified in-session):** three rulings from the
first full end-to-end consistency audit. **DQ-45** — `componentType` gains **`forward-back`** and **`direct`**
(the chrome nav siblings of `menu`; #12/#13 emitted them ahead of the enum), with a must-match validation: a
chrome nav component's `componentType` equals its `bindings.nav.navControlType` (accepted redundancy — the
config keeps its own discriminator; DQ-37 shape intact). T10/T12 updated. **DQ-46** — the exactly-one
realization rule is AFFIRMED: a data component carries no decorative `contentNodes`; a label/heading is its own
small `show` content component whose requirement fans from the same answer (#1/#2's c1 re-authored; the
`componentConfig.title` alternative and the relax-the-rule alternative both rejected). T12 gains the guardrail.
**DQ-47** — the generation gate: an unbound requirement is legal *authoring* state, but generation requires
every requirement **bound / removed / explicitly marked** `realization:"implicit"` (new schema slot,
authored-ahead, un-exercised). New step **T19**; #1/#2's unbound r2 fixed by binding (a new add-list form), not
by the mark — nothing wrote a `List`, so the mark would have been false.

**Update 2026-07-03 (DQ-48 — flow-completion batch; audit-surfaced, ratified in-session):** the audit's three
"schema construct with no producing template" gaps closed in one batch, all **flow-only** (no schema shape
change). **T20 (new)** — view formation, the view-layer parallel of T15, grounded in the inherited ViewsPanel
("+ New View" + name input + component chips + the "Unassigned Components — N remaining" tracker); default
one-view-holding-everything, elective split, cross-view reuse allowed. **T6** gains the **already-on-network**
branch — elicits `source:"existing-lexicon"` + `lexicon.nsid`, skips the T7–T9 data-modeling sub-flow; the
field projection still accretes at T12 (DQ-19). **T1** gains **app metadata** — `app.name` (required) +
`app.description?`; `app.author` derived from the signed-in identity. **T19 extended** (user-ratified — one
gate, not two): the generation gate also catches **unplaced components** — place it / remove it; deliberately
no implicit option (an unplaced component never renders). `widgets[]` and procedure `output` stay open,
awaiting forcing examples.

**Update 2026-07-04 (DQ-49 — composite slot contract; run-surfaced by #20, resolves OQ8):** incorporated. A
**composite** — a component whose chosen Inlay definition declares a **slot contract** (named holes the builder
must fill) — realizes via the existing `inlayComponentRef` (which gains a parameter surface; no third
realization kind) and records the builder's fills in a new **`bindings.slots`** object: component-shaped fills
are ordered ids from `components[]`, value-shaped fills are supplied plain values (**contract fills**, distinct
from DQ-46's freestanding content — test: could the text stand alone and still make sense?). The **definition
decides** each slot's arity (exactly one vs. an ordered list) and optional fill constraints; enforcement runs
the three-rung ladder (direct in-document check on declared facts / the fetched definition's self-declared
shape / the builder confirms). Slotted children **stay first-class in `components[]`**, **leave the view's
`componentIds`** (now the page's top level only), and **count as placed** at T19's gate. The composite binds
**only its own requirement**. **T12** gains the slot-filling sub-flow; **T15 / T19 / T20** gain the matching
clauses. Thin-reference resolution (DQ-19/DQ-33) confirmed; in-wizard authoring of composite definitions stays
out of scope (Inlay tools); the dormant `widgets[]` question stays unopened.

**Update 2026-07-12 (C4 transcription finding 5 — sub-object field kinds; ratified in conversation):**
incorporated. **T9-object's recursion is now defined by reference to T9's menu** — the sub-object's
field-set is authored over **whatever T9 offers minus `a list of …`** (one-level nesting cap), superseding
DQ-15's frozen "scalar / reference / enum / blob" snapshot (written before `external-id` existed, which now
joins). The reserved/derived kinds (`id` / `provenance` / `record-snapshot`) are excluded by construction —
never T9-selectable, they are record-level machinery, and a sub-object has no record identity by the embed
rule itself. Self-maintaining: a future user-selectable field kind joins the recursion automatically.

**Update 2026-07-21 (C4 transcription finding 17 — the required flag; ratified in conversation):**
incorporated. **T9 gains a third elicitation beat** — field name → field type → **required or
optional** (`closed-choice`, per field). The flag was on every emitted field and named by the
interaction principles as structural guidance, but no step asked it. Rejected: folding it into the
type step; defaulting (the flag would encode no judgment, and replay could not reproduce the
fixtures); inference (barred by no-AI-parsing). Applies inside T9-object's recursion by construction
(the finding-5 by-reference ruling).

**Update 2026-07-22 (C4 transcription finding 9 — the requirement's own data/method edge; ratified in
conversation):** incorporated. A data-bound requirement records **what serves it** on itself —
`requirements[].dataTypeIds` / `methodIds`, written by **T6/T8/T16** at the moment of attachment and
**copied by T15** onto the formed component's bindings (the realized landing spot). Restores the
inherited wizard's primary edge (`Requirement.dataTypeIds` in atproto-app-builder, where components
carried no data reference at all) and makes the canonical linkage chain (Requirement → Data)
document-explicit; the mid-interview attachment no longer lives only in session state. Methods ruled
**symmetrically** (the T16 pre-component tie rides `methodIds`). Rejected: session-state-only (a
working document alone could not resume — the T6 answer re-asked on reload); a temporary slot consumed
at T15 (a lifecycle rule on the schema); early stub-component formation (T15 would become a regrouping
step). A T6 `skip for now` stays in the session ledger (finding 10); an implicit-marked requirement may
stay bare (#20's r6). Validator: a bound requirement's edges must be carried by ≥1 of its realizing
components.

**Update 2026-07-23 (C4 transcription finding 10 — the asked/answered ledger; ratified in
conversation):** incorporated. Outcomes that legally change nothing in the document (T10's declined
default, T4/T5's confirmation, T11's "nothing", T17's manual default, T3's answer-zero; T2's
new-line-of-thought firing) live in a **session-owned asked/answered ledger** — never a document
slot, working or emitted. The step-3 engine owns the ledger's lifecycle and persists the session
state alongside the working document; a document loaded without its session re-asks those questions
(graceful degradation, not loss). Rejected: a working-document ledger stripped at emission (the two
document shapes diverge); per-outcome document marks (fights the ratified absent-as-default
conventions). The two-layers section states the rule; finding 11 (accepted-open) stays a separate
triage — its state bears on completion judgment.

**Update 2026-07-25 (C4 transcription finding 11 — the open realization's document slots; ratified in
conversation):** incorporated. An open realization records **both its halves in the document**:
`components[].openDescription` (the user's free-text description of the uncovered kind — required with
`componentType:"open"`, the realization's entire **render** content (caveat DQ-56, 2026-08-14: an open
component binding an existing-lexicon type also carries the DQ-19 field-pick payload — type-side
authoring, not render); no longer folded into `name`, which returns
to a short label) and `components[].acceptedAsTerminal?: true` (the block-or-accept sign-off; **absent
= still a blocking hole**). Completion becomes document-computable: the predicate permits an open
component **iff marked** — the component-layer twin of DQ-47's `realization:"implicit"`, and the
opposite resolution from finding 10 for the grid reason (blocking-by-default + sign-off-unblocks ⇒
document mark; no completion consequence ⇒ session ledger). `SessionState.acceptedOpen` dissolves.
Rejected: session-side completion (the emitted artifact could not say whether its holes were signed
off); an `"open-accepted"` type value (a state in the realization vocabulary); a general
`description` field (promote-on-evidence — closed realizations derive their render).

**Update 2026-07-26 (C4 transcription finding 12 — stale T4/T5 queue lines; ratified in
conversation):** incorporated. T4's `do-ui` branch and T5's `show` branch queue **T15 (component
formation) before T12**, as the onboarding diagram already showed — the two prose Queues lines
predated T15 (2026-06-07) and were never updated. Doc-only fix; the catalog transcribed the diagram's
routing from the start.

**Update 2026-07-26 (C4 transcription finding 13 — T16's elicited routing; ratified in
conversation):** incorporated. T6 gains a **read-serving follow-up**, asked for **every** `read`
after the type question: **direct** (proceed as usual) / **gathered across everyone** (→ T16,
appview species) / **worked out by the app** (→ T16, computed species). T16's trigger now names
this route — previously it deferred to T6 while T6's option set had no such branch, leaving T16
unreachable except by driver routing (the DQ-48 category: a producing-template gap). A fifth T6
menu option was rejected — serving is orthogonal to *which thing* (#6's aggregated read binds
`dt-review`, an existing-in-spec type, so one single-choice menu cannot carry both answers). The
follow-up composes with the type question (`dataTypeIds` from T6, `methodIds` from T16 — the
#6/#9 fixture shape); an external publisher's own aggregation (#5) answers **direct**.

**Update 2026-07-27 (C4 transcription finding 14 — T17 asked for every owned type; ratified in
conversation):** incorporated. T17's trigger was co-spec-driven ("when the co-spec says this owned
type's records come from a non-manual source") — a signal a product run doesn't have, leaving no
path to non-manual origins. Ratified: T13 queues **T17 for every owned type**; the manual default
"I add them myself" answers it away in one step, so the common case costs one extra question — the
posture finding 13's ruling already named ("the accepted T17-manual-default posture"), and a gating
heuristic would be inference, barred by the no-AI-parsing principle. The catalog queued it this way
from transcription, and the session ledger already carried the manual default as an asked outcome
(finding 10). Doc-only fix — T13's Queues line and T17's trigger.

**Update 2026-07-27 (C4 transcription finding 15 — existing-lexicon cardinality; ratified in
conversation):** incorporated. T6's already-on-network branch skips T7–T9, so nothing elicited the
type's `cardinality` — yet the schema requires it, #5/#9 emit it, and T11's parameterizes trigger
consumes it. Ratified: **T12 snapshots it from the consulted lexicon**, alongside the DQ-19 field
projection — the record-key scheme decides (`literal:self` ⇒ singleton, else collection), written
once on the first binding. Never asked: the published lexicon owns the shape (the very reason T9
is skipped), so the wizard reads the fact rather than asking the user to state someone else's —
the finding-14 ask-everyone posture applied where the answer was the user's call; this one isn't.
A silent `collection` default was rejected (no-silent-default, DQ-8's posture), as was making the
slot optional for these types (both fixtures carry it; T11 consumes it regardless of source). No
schema shape or fixture change.

**Update 2026-07-28 (C4 transcription finding 16 — T3's stated escapes; ratified in conversation):**
incorporated. T3's two closed questions can only ever land in one of the four cells, yet the flow
described two outcomes they can't produce: answer-zero (classifies to nothing) and fan-out (a
read+UI intent classifying into `read` *and* `do-ui` — cells differing on both axes). Ratified:
both become **stated escape choices** offered alongside the questions — "neither — record it and
move on" and "both — this reads data *and* has me act on it" — the user picks, nothing is inferred
(no-silent-default, no-AI-parsing). T3.5's mutation line reworded: per-requirement types defaulting
to T3's classification cells in order. The catalog already accepted both answer variants; only the
both choice joins its offered list. No schema, fixture, or behavior change.

**Update 2026-07-30 (C4 transcription finding 18 — T18's derived requirements; ratified in
conversation):** incorporated. T18's inbox and resolver components bind requirements nobody
authors in a product run — fixture #18's were ordinary T3.5 break-down products only because its
scripted answer contained the review sentence; a real user declares the intent by picking
**ask-user from T17's closed menu**. Ratified: **T18 creates the two requirement nodes itself**,
pre-filled and user-confirmed (a `read` "see the source changes waiting on [type] records you've
edited"; a `do-data` "resolve a proposed update to a [type] record: keep your value or take the
source's, field by field") — the construct's shape is the framework's (DQ-43); only the wording is
the user's. `answerIds` point at the answers behind the re-syncing type; `dataTypeIds` at the
proposed-update type. Rejected: ordinary authoring through T2/T3/T3.5 (re-opens the hole,
free-text busywork for a forced construct), requirement-less components (the intent invisible to
the generation gate), and a new framework-derived provenance marker (vocabulary minted on one
example). No schema or fixture-data change; the producing step moves from T3.5 to T18.

**Update 2026-08-01 (DQ-50 addendum — the within-chain order; ratified in conversation):**
incorporated. DQ-50 fixed the between-answers policy (depth-first per answer) and four
invariants, but left unstated what orders the rest of a chain when one answer queues several
follow-ups at once. Ratified: **within a chain, invocations dispatch in the order they were
queued** — first queued, first asked — with the four invariants as overrides of that order,
not instances of it. Also ratified for the step-3 replay harness: each script step asserts
the **expected question** (template + target) alongside its answer, so a dispatch divergence
fails at the exact step it appears rather than as a diff of the final document. Any fixture
replay that disagrees with its hand-simulated session's order is a finding for the user,
never something the engine reorders silently.

**Update 2026-08-01 (DQ-50 addendum 2 — the data-modeling floor; C4 engine-shell finding 19,
ratified in conversation):** incorporated. The engine shell showed that first-queued-first-asked
lets sibling requirements' earlier-queued questions interrupt the data-modeling sub-flow (a
sibling T6 could even overwrite the one-at-a-time draft slot), because invariant 4's letter
protects T15 only while a T6 is *pending*, not while the routed-into draft/type work is live.
Ratified: a **fifth ordering invariant** — while any data-modeling-family invocation (T7, T8,
T9 + sub-templates, T13, T14, T17, T18) is pending in a chain, every non-family invocation of
that chain defers; the family's interior keeps queued order under invariants 2 and 3. Rejected:
within-chain recursive depth-first (reorders beyond the evidence; makes invariant 3 dead
letter) and accept-and-re-narrate (the draft overwrite is an illegal state). The replay honesty
line carries over unchanged.

**Update 2026-08-02 (DQ-52 — the revisit event; C4 replay milestone 4, ratified in
conversation):** incorporated. Replaying #1 through the real engine made OQ-flow-4's own
example concrete: dt-item's `list` reference field points at dt-list, which does not exist
yet when dt-item's field loop runs (a1's chain precedes a2's) — the reference option is not
offerable there, and nothing re-opened a finished type's field loop. Ratified: a third
out-of-loop **user event** — **revisit a type's fields** — alongside "new line of thought"
and "generate": the user points at an existing data type and re-enters its normal T9 field
loop (same menu, same sub-flows, same ledger; append-only by construction — T9 only adds).
This settles the **field-addition sliver of OQ-flow-4 only**: user-initiated, no wizard-led
relation prompting (a possible later layer that would fire the same event), no field
editing or removal — those stay open. Rejected: a trigger extension interrogating existing
types whenever a new type is created (decides wizard-led interruption behavior from one
example); a script-only forward-reference stand-in (the conformance suite would certify a
session no user could have); re-authoring the worked example to fit the tool.

**Update 2026-08-03 (DQ-53 — the T15 join arm; C4 replay milestone 5, ratified in
conversation):** incorporated. Reconstructing #2 forward-only made T15's unspecified
"Revisable" ground concrete: the lifecycle answers (check-off, remove) arrive after the
items display is formed and realized as `list`, yet the committed document folds r5/r6 into
it and upgrades it to `checklist` with `componentConfig` naming the late-arriving `status`
field. Ratified: T15's answer may **join** a requirement to an existing component instead of
forming a new one — the requirement enters that component's `bindings.requirementIds`, its
dataType/method edges union in (the formation copy rule), and the component's chosen
realization is **cleared**, so T12's standing trigger re-fires and the user re-chooses the
enlarged component's render. Placement is unaffected (T20 triggers only for unplaced
components). Settles the **join sliver of OQ-flow-4 only**; the split/un-join counterpart is
explicitly stubbed there. Rejected: a general revisit-a-component user event (wider than the
forcing example; its extra ground is the parked split sliver); a join that keeps the
realization (fails to unblock #2 alone).

**Update 2026-08-14 (DQ-56 — the projection rides any data-binding realization; C4 replay
milestone 5, ratified in conversation):** incorporated. Replay #5 exposed a collision:
DQ-19 puts an existing-lexicon type's field projection (+ finding 15's cardinality
snapshot) on the binding component's T12 answer, but #5's only binding component — the
integrated input-atop-a-list compound — realizes **open**, whose finding-11 content is
`openDescription` + `acceptedAsTerminal` alone, so nothing could ever set `dt-post`'s
fields or cardinality and the document was unemittable. Ratified: the **field-pick payload
rides any realization that binds a data type** — componentType, inlay, and now open
(contentNodes never binds one). Finding 11 is caveated, not overturned: `openDescription`
stays the open realization's entire *render* content; the pick payload is type-side
authoring. Rejected: moving the snapshot to T6 (relocates DQ-19's accreted-by-binding
locus; no component exists yet to bind); amending the fixture (un-ratifies the 2026-06-07
consumer-cardinality re-authoring, or guts DQ-19's self-containedness).

**Update 2026-08-14 (structural guidance part; ratified in conversation):** incorporated.
The template structure gains an optional **Guidance** part — a short structural hint shown
with the prompt, stating a framework rule of thumb or an honest cost, never a
domain-specific suggestion (the no-AI line). Motivated by the #5/DQ-56 discussion: the
one-vs-two grouping fork and the open realization's render cost are both places a builder
decides without feedback, and both have ratified structural answers the wizard can simply
say. First occupants: **T15** voices the consumer-cardinality criterion at the one-vs-two
ask; **T12** states the open realization's derived-render cost at the open option.
Guidance accretes from examples — one hint per demonstrated builder trap, no speculative
enumeration. Final phrasing stays polishable under OQ-flow-3 (content ratified, wording
adjustable at mockup time).

**Update 2026-08-15 (DQ-57 — the merge event: combine composes, never fuses; ratified in
conversation):** incorporated. Example #21 (the #5 feed viewer built as two components,
then asked to unify) hit the merge sliver of OQ-flow-4: nothing merges two already-formed
components — T15's join arm needs a new ungrouped requirement, the revisit event re-enters
a field loop only. Ratified: a **fourth out-of-loop user event — "combine components"** —
the user points at two placed components and the engine wraps them in a first-party
**`group`** component (`componentType:"group"`, a framework-defined single ordered
`children` slot on the DQ-49 `bindings.slots` surface). Children stay first-class with
their realizations, bindings, and traces; an internal `parameterizes` edge survives; the
group takes the earlier child's view position and **binds no requirement** (a pure display
grouping has no behavior to trace — the principled exception). No realization clears, T12
never re-fires, and merge **never** produces an `open` compound — that shape stays a
formation-time choice only (T15's one-integrated arm, #5's path). `group` is event-minted
only, never on T12's menu. User-facing name: "component group". Rejected: the four fusion
options (T15 merge arm; fuse-into-survivor; answer-driven via T2→T3; remove-and-re-form) —
all destroy earned renderings or trade one missing event for another.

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

**Dispatch rule (DQ-50, decisions.md 2026-07-31): depth-first per answer.** Every queued
invocation carries a provenance tag naming the answer it descends from (transitively — a
T9 queued by a T8 queued by a T4 belongs to that T4's answer). The engine finishes one
answer's chain — classify, break down, define, attach, model data — before dispatching
another answer's pending items, so the user's train of thought is followed, not
interleaved. Four ordering invariants bind dispatch *within* a chain (and at intake),
whatever else is pending:

- **T0 before T1** — both trigger on the empty document; T0 fires first.
- **T7 then T8, sequential** — the draft type's cardinality precedes node creation.
- **T13 before T9-enum's second beat** — the tombstoneValue question is gated on
  `topology:"multi-writer-merge"`, so topology must be set before an enum field's values
  are finished.
- **T15 after its requirements' T6 attachments** — component formation materializes the
  requirement→dataType edges into `bindings` (finding 9); a sibling requirement's pending
  T6 defers T15.
- **The data-modeling sub-flow holds the floor within its chain** (addendum 2, decisions.md
  2026-08-01 — finding 19): while any invocation from the data-modeling family — T7, T8,
  T9 (+ its four sub-templates), T13, T14, T17, T18 — is pending in a chain, every
  non-family invocation of that same chain defers. The family's interior keeps queued
  order (with invariants 2 and 3 as its overrides — topology landing inside the field loop
  stays sanctioned); chainless items and other chains are untouched. This is the
  "sequential enough to draw as a flowchart" line below made into dispatch law, and it
  makes a sibling T6 unable to overwrite the one-at-a-time draft slot.

Otherwise, within a chain, invocations dispatch **in the order they were queued** — first
queued, first asked; the invariants above are overrides of that order, not instances of it
(DQ-50 addendum, decisions.md 2026-08-01).

The worklist makes the iterative core non-linear: there is no global flowchart of the
session, because the path depends on what the spec graph looks like at each step.
Only certain *sub-flows* (the onboarding fork; the data-modeling sub-flow once
entered) are sequential enough to draw as flowcharts.

Not all interview state is document state (finding 10, decisions.md 2026-07-23).
Outcomes that legally change nothing in the document — a declined default (T10), a
confirmed pre-fill (T4/T5), an "anything else?" answered *nothing* (T11), the manual
origin default (T17), an answer classified to no requirement (T3) — live in a
session-owned **asked/answered ledger**, keyed by template invocation, that keeps
their triggers from re-firing. The engine owns the ledger's lifecycle and **persists
it alongside the working document**; it is never a slot in the document, working or
emitted. A document loaded without its session re-asks those questions — a graceful
degradation, not data loss. (The accepted-as-terminal open realization is the
deliberate contrast: there the completion judgment depends on the state, so it is a
**document** mark — `acceptedAsTerminal`, finding 11, 2026-07-25.)

## Template structure

Each template specifies:

- **Trigger** — what state of the spec graph causes this question to be queued.
- **Prompt** — the question text shown to the user. Plain language, no
  domain-specific content.
- **Guidance** *(optional; added 2026-08-14)* — a short structural hint shown with the
  prompt, helping the user pick well **without feedback on their content** (the no-AI
  line: guidance states a framework rule of thumb or an honest cost, never a
  domain-specific suggestion). Guidance accretes from examples like everything else —
  one hint per demonstrated builder trap, no speculative enumeration. First occupants:
  T15's one-vs-two hint (consumer-cardinality) and T12's open-cost note.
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

Numbered for reference, not for order. Order is determined by the worklist's
depth-first-per-answer dispatch rule (*Two layers* above; DQ-50, decisions.md 2026-07-31).

### T0 — Fit framing & scope-setting  *(grounded — decisions.md 2026-06-26 / DQ-39; the app-level statement of the meta-pattern)*

- **Trigger:** new empty spec — fires **before T1**, the first thing a session shows. Queued once, at intake.
- **Purpose:** set expectations and let a creator self-select *before* the interview invests in modeling.
  Frames the whole session: the Wizard builds the **PDS-data layer** of an app — *what* data the app needs,
  and *how* that data is viewed and interacted with (including appview / other public PDS data). It does
  **not** build the non-data bulk of an app (rendering engines, game loops, real-time, client business
  logic) — that is the developer's, the same boundary the **meta-pattern** draws per-feature ("the
  sync/generate logic is implementation"), stated here once for the whole app.
- **Prompt (framing, then a soft self-check):** "This builder helps you design the part of your app that
  works with data in AT Protocol repos — what data it needs, and how people view and act on it. The closer
  that is to the heart of your app, the more this builder does for you. **Is working with PDS data the core
  of your app, or a smaller side feature?**" *(phrasing TBD)*
- **Response mode:** `free-text` (or a light `closed-choice`: *core* / *one of several parts* / *a small
  feature*) — **advisory only**. Not recorded in the spec.
- **Mutation:** **none.** T0 produces no node and sets no field — it is pure framing/onboarding, never a
  schema construct (so it imposes nothing on `schema/v0.md`). This is deliberate: the fit judgment is the
  user's, the Wizard only informs it.
- **Soft gate, not a hard one.** The Wizard cannot measure "what fraction of the app is PDS interaction," and
  a hard reject would be brittle and presumptuous. T0 **informs and lets the user decide** — it never blocks
  entry. Two failure modes it guards against, both by framing: (i) **wrong tool** — the app's value is not
  PDS data at all (e.g. a graphics-heavy game that uses a PDS only to store high scores: the Wizard would
  build the leaderboard lexicon and *nothing of the game*); (ii) **right tool, manage expectations** — the
  app *is* PDS-data-centric but has substantial non-data parts; the Wizard builds the data spine, the
  developer builds the rest.
- **The discriminator it hands the creator — spine vs. side-organ.** A good fit is one where the PDS data is
  the app's **spine** (the do-led / know-led / mixed archetypes all assume this); a poor fit is one where
  data is a **side-organ** bolted onto a non-PDS product. *Origin does not change which side you are on* — an
  AI-`generated` or `community`-forked collection is a good fit exactly when that collection is the spine
  (e.g. #14's flashcard deck — own / edit / study a card collection, generation merely one ingestion path
  into it), and a poor fit when the generation/ingestion *is* the product and the PDS write is incidental.
- **The second discriminator — the client-realizable floor (DQ-44, 2026-07-03).** The generated app is a
  static client-side app: it exists only while open in a browser tab. So a need is buildable only if some
  honest realization works **with nothing but the open app** — *work that can happen on-open is in scope; work
  that must happen while no tab is open is not.* Canonical example: **#19's event watcher** — the watch
  criteria and alert history are ordinary owned data (perfect fit), but "notify me when the app is closed"
  needs standing compute + a push channel, which no generated artifact has. Subtler than the game example:
  there the data is a side-organ; here the data fits and the app's *reason for existing* has no floor. The
  in-scope reframe to offer such a creator: "show me what's new when I open the app" (plain `read` freshness /
  `origin.refresh`).
- **Queues:** T1 (pick an archetype) — unconditionally; T0 only frames, it never diverts the flow.

### T1 — Onboarding: pick an archetype  *(directly grounded — `arch:*` axis)*

- **Trigger:** new empty spec, **after T0's framing.**
- **Prompt:** "What kind of app is this — one where users mainly *do something*, one
  where users mainly *learn or look something up*, or one where both matter?"
  *(phrasing TBD)*
- **Response mode:** `closed-choice`.
- **Options:** `do-led` / `know-led` / `mixed`.
- **Mutation:** sets the spec's top-level `archetype` field.
- **App metadata (DQ-48, 2026-07-03):** T1 also collects the app's **name** (`free-text`, required —
  the inherited wizard asks it up front) and an optional one-line description, setting `app.name` /
  `app.description?`; `app.author` is derived from the signed-in identity, never asked. Closes the
  audit gap (no step authored the `app{}` object).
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

### T3 — Classify the answer, by structural questions (never by naming the type)  *(grounded — decisions.md 2026-05-21, four-category refactor 2026-05-31)*

- **Trigger:** an unclassified Answer node exists.
- **Elicitation:** the user is never asked to pick the type by name; the type is *derived* from
  two closed-choice questions in sequence (decisions 2026-05-31, the four-category refactor):
  - **Q1 — Substrate: "Does this involve data — something stored in the user's PDS that can be
    created, read, updated, or deleted?"** → yes / no.
  - **Q2 — Actor: "Is this something *you* do in the app, or something *the app* does on its
    own (display, present)?"** → user / app.
  - The combination produces one of four cells (user-facing labels in parentheses):

    | | no (non-data) | yes (data) |
    |---|---|---|
    | **app** | `show` (Display UI) | `read` (Get Data) |
    | **user** | `do-ui` (Interact with UI) | `do-data` (Interact with Data) |

  - Two **stated escapes** are offered alongside the questions (finding 16, 2026-07-28), for the
    intents the four cells can't hold: **"neither — record it and move on"** (the answer-zero
    exit) and **"both — this reads data *and* has me act on it"** (the fan-out — the answer
    classifies into the `read` and `do-ui` cells, in that order). The user picks; nothing is
    inferred from the answer text.
  - There is **no** "movement" option: `navigate` is not a requirement type (DQ-6, 2026-05-27) —
    movement is view-level structure, authored later by the navigation sub-flow (T10/T11). A
    movement-shaped answer ("a menu between sections") decomposes into its *destination*
    requirements (each of the four cells); the nav structure is implied over those views.
- **Fan-out for read + UI intents (decisions 2026-05-31):** an answer that combines reading data
  with a UI interaction (Example #3's a3 "start a preset" — read the Preset, drive the Timer)
  fans out via T3.5 into **two** requirements — a `read` and a `do-ui` — rather than collapsing
  into one `do-data`. Reached by the stated **both** escape (finding 16): the two cells differ on
  both axes, so no single answer to one question produces them. The fan-out path is the right
  path; users may omit the `do-ui` half, and the `read` requirement's component realization will
  incidentally capture the interaction (graceful failure).
- **Answer-zero:** an answer may classify to *nothing* (#4's "make it look nice"). Reached by the
  stated **neither** escape (finding 16); the answer stays a
  recorded node in `answers[]` with no requirement edge (decisions 2026-05-25 / 2026-05-17). The
  four-category refactor shrinks this class — most intents that previously felt like answer-zero
  candidates now fit a cell — so answer-zero is reserved for genuinely orphan / aesthetic
  intents.
- **Open component-declaration (decisions 2026-05-31):** an answer that names a desired
  component the framework's closed `componentType` set does not yet cover (Example #3's a1 "show
  me a timer") may be left **open** at T12 (component-realization) rather than forced to a
  resolved leaf. The Answer and its Requirement(s) are recorded; the component's realization
  carries an `open` marker; the spec stays incomplete (blocks `complete`) until either the
  closed set grows (via the community→closed-top promotion pathway, DQ-7) or the user picks a
  different realization.
- **Mutation / queues:** a requirement-bearing classification queues **T3.5** (set granularity) —
  *not* T4/T5 directly. OQ1 resolved strict: a data-shape answer decomposes into requirements
  via T3.5 (which imply the data model); a movement answer decomposes into destination
  requirements (which imply the nav structure). No answer edges to the data, component, or view
  columns directly.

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
- **Mutation:** creates one or more Requirement nodes, each linked to the Answer; each takes its
  own type, defaulting to T3's classification cells in order — one cell for a single
  classification, `read` then `do-ui` for a fan-out (finding 16, 2026-07-28).
- **Queues:** per requirement — T4 (if `do-ui`/`do-data`) or T5 (if `show`/`read`).

### T4 — Define a user-action requirement (verb/object) and attach data if data-bound  *(generalized 2026-05-31; covers `do-ui` and `do-data`)*

- **Trigger:** a `do-ui` or `do-data` Requirement created by T3.5 needs its specifics confirmed
  (and data attached if `do-data`).
- **Prompt:** "What's the verb — what action is the user performing? And what's the
  object — what thing is the action on?" *(phrasing TBD)* — pre-filled from the answer if T3.5
  was keep-as-one.
- **Response mode:** `select-from-prior-text` preferred (highlight words from the
  Answer); `free-text` fallback if the words aren't already there.
- **Mutation:** sets the requirement's `description` (verb/object), linked to the Answer.
- **Queues:** if `do-data`, **T6** (attach a data type — the requirement is data-backed by
  definition of the cell). If `do-ui`, **T15** (component formation), then T12 — no data attach
  step; any accompanying data flow rides a peer `read` requirement fanned out at T3.5.

### T5 — Define a passive/display requirement (its plan) and attach data if data-bound  *(generalized 2026-05-31; covers `show` and `read`)*

- **Trigger:** a `show` or `read` Requirement created by T3.5 needs its plan `description` set.
- **Prompt:** "What's the thing the reader needs to see / know here?" *(phrasing TBD)* — pre-filled
  from the answer if T3.5 was keep-as-one. *(This elicits the **plan**, not the rendered text or
  data binding — actual content is composed on the component; data binding is the next step for
  `read`.)*
- **Response mode:** `free-text` / `select-from-prior-text`.
- **Mutation:** sets the requirement's `description` (the plan). Dataless for `show`; data
  binding lives on the component for `read`.
- **Queues:** if `read`, **T6** (attach a data type — the requirement is data-backed). If `show`,
  **T15** (component formation), then the component-realization step (T12) — composing content
  blocks (heading / paragraph / infoBox / …) as `contentNodes` on the fulfilling component
  (DQ-5 / DQ-7). Under A′, content lives on the component, **not** on this requirement.

### T6 — Attach a data type to a data-bound requirement (`do-data` or `read`)  *(extrapolated; generalized 2026-05-31)*

- **Trigger:** a `do-data` or `read` Requirement exists with no data type bound.
- **Prompt:** "What thing in the app does this involve? An existing one, or
  something new?"
- **Response mode:** `closed-choice`.
- **Options:** *(existing data types in this spec — enumerated)* / `new` / **`already out on the
  network`** (DQ-48, 2026-07-03) / `skip for now`.
- **Mutation:** if existing-in-spec, writes the requirement's **own edge** —
  `requirements[].dataTypeIds` (finding 9, 2026-07-22: the attachment's document home from the
  moment it is made; T15 later copies it onto the formed component's bindings). If `new`, routes
  into the data-modeling sub-flow (T7+); T8 writes the edge on return. If **already-on-network**
  (the #5 situation — audit gap: T9/T12 *consumed* `source:"existing-lexicon"` but nothing
  elicited it): capture/pick the published lexicon's **NSID**, create the type node with
  `source:"existing-lexicon"` + `lexicon.nsid` and **empty `fields[]`**, and write the same
  requirement edge — the data-modeling sub-flow (T7/T8/T9) does **not** run; the field projection
  accretes at T12 (DQ-19), `cardinality` is likewise **not asked** — T12 snapshots it from the
  consulted lexicon's record-key scheme (finding 15, 2026-07-27) — and topology follows the read
  (`read-appview` for the typical live external read, T13). A `skip for now` writes nothing
  (session ledger).
- **Read-serving follow-up (finding 13, 2026-07-26 — asked for every `read`):** after the type
  question is answered (any attaching branch; a `skip for now` defers this too), a `read`
  requirement gets one more `closed-choice` question: is this read **direct** (read straight from
  the records — the common case; proceed as usual), **gathered across everyone** (the app must
  assemble it cross-repo → queue **T16**, appview species), or **worked out by the app** (the app
  derives values present in no source record → queue **T16**, computed species)? *(phrasing TBD)*
  This is T16's elicited routing — its trigger deferred to T6, but no option expressed it, so T16
  was unreachable except by driver routing. The follow-up composes with (never replaces) the type
  question: the method-served read keeps its `dataTypeIds` edge, and T16 adds the `methodIds` edge
  (the #6/#9 shape — both fixtures carry both). NB a read served by an external publisher's own
  infrastructure (#5's Bluesky feed) is **direct** here — T16 authors *this app's* method; the
  external service's aggregation is its business (topology `read-appview` via T13, no `methods[]`
  node).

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
- **Mutation:** sets the type's name. Creates the DataType node and writes the routing
  requirement's `dataTypeIds` edge (finding 9, 2026-07-22).
- **Queues:** T9.

### T9 — Add a field  *(extrapolated for the slot; field-type list and the reference framing are grounded — verbatim in decisions.md; enum branch grounded — decisions.md 2026-05-30 / DQ-10)*

- **Trigger:** a DataType node exists but has no fields, or the user opts to add
  another, or the user **revisits an existing type's fields** (the DQ-52 evolution
  event, 2026-08-02 — a user event, like "new line of thought").
- **Prompt:** "What's something you'd record about a *<type name>*?" → field name →
  field type → required or optional.
- **Response mode:**
  - Field name: `select-from-prior-text` or `free-text`.
  - Required flag: `closed-choice` — "Must every *<type name>* have this, or is it
    optional?" (the third beat, per field; finding 17, 2026-07-21).
  - Field type: `closed-choice` over `text` / `number` / `yes-no` / `date` / `enum` /
    **`file / media`** (a *router*, DQ-16) / **`a list of …`** (the `object-list` router, DQ-15) /
    **`a reference to an external catalog`** (the `external-id` router, DQ-25),
    plus `reference to <existing type>` for **each existing DataType in the spec** —
    these reference options only appear when ≥1 other type exists. (See OQ-flow-2
    for the field-type list.) The decisions.md prompt "does it relate to something
    you already have?" is shown as in-line help / section header above the
    reference options, not as a separate question.
- **Mutation:** adds a field to the type. If a reference option is chosen, adds a
  typed edge to that DataType. If `enum` is chosen, sub-flows into T9-enum; if
  `file / media`, into **T9-media**; if `a list of …`, into **T9-object**; if
  `a reference to an external catalog`, into **T9-external-id**.
- **Queues:** T9 again (offer another field), T9-enum / T9-media / T9-object / T9-external-id
  (per the chosen branch), or exit sub-flow.
- **Existing-lexicon (DQ-19, 2026-06-04):** T9 is **skipped/deferred** when the data type's
  `source: "existing-lexicon"` — the user authors no fields, because the shape is owned by the
  published lexicon. The field set is instead **accreted at T12**: each component that binds this
  type picks its fields from the live-consulted lexicon, and those picks are snapshotted into
  `fields[]` (a *declared projection*; only the bound subset persists, the binding NSID-only, drift
  bounded by the NSID contract, so the doc stays self-contained). See T12.

#### T9-enum — Author an enum field's values and (when applicable) its tombstoneValue  *(grounded — decisions.md 2026-05-30 / DQ-10 + DQ-11)*

- **Trigger:** an enum field was just added by T9 and its `values: [string]` is empty.
- **Step 1 — values (`free-text`, repeated):**
  - **Prompt:** "What are the possible states? Add as many as you need."
  - **Response mode:** `free-text`, one entry at a time; user can keep adding until done.
  - **Mutation:** appends each entry to `fields[].values[]`.
- **Step 2 — tombstoneValue (`closed-choice`, only when the type's `topology = "multi-writer-merge"`):**
  - **Prompt:** "Does one of these values mean 'this record is removed' under merge? Removing in
    a shared app needs to survive merge so it can't be silently un-removed by another user."
  - **Options:** each value from step 1 + "none."
  - **Mutation:** if a value is picked, sets `fields[].tombstoneValue: <value>`. If "none," the
    field stays a non-tombstoning enum. Only one tombstoneValue per field; a type may have
    multiple enum fields but typically only one (the lifecycle) carries a tombstoneValue.
- **Transparency note:** when a tombstoneValue is set, the wizard surfaces the merge consequence
  ("a record with `<fieldName> = <tombstoneValue>` will win over any other write in its identity
  group across users — by design"). Disclosure, not gated.
- **Skipped on `single-writer` and `per-record` types** for now — `per-record` could carry a
  tombstoneValue but the merge is trivial (each repo owns its rkey); deferred until an example
  demands a uniform lifecycle treatment across topologies.

#### T9-media — Choose how a media/file field is stored: upload (blob) or external link (URL)  *(grounded — decisions.md 2026-06-01 / DQ-16)*

- **Trigger:** the user picked `file / media` as the field type in T9.
- **Prompt:** "How is this <file/media> stored — uploaded into the app, or linked from somewhere
  else by URL?" *(phrasing TBD — OQ-flow-3)*
- **Response mode:** `closed-choice` over two options:
  - **Upload into the app** → the field becomes type **`blob`**. Optional follow-ups:
    *what kinds of file?* → `accept` (a MIME-glob list, e.g. `audio/*`; offered, skippable);
    *a size limit?* → `maxSize` (optional, user-settable).
  - **Link externally (URL)** → the field becomes a plain **`text`** field holding the URL. No
    structural media mark is stored (accepted tradeoff, DQ-16) — the routing is authoring-time only.
- **Mutation:** sets `type: "blob"` (+ optional `accept`/`maxSize`) or `type: "text"` accordingly.
- **Queues:** back to T9 (offer another field) or exit sub-flow.

#### T9-object — Author an embedded ordered sub-record (`object-list`)  *(grounded — decisions.md 2026-06-01 / DQ-15)*

- **Trigger:** the user picked `a list of …` (the object-list router) as the field type in T9.
- **Framing:** use this for sub-data that is **interior** to this type and edited *with* it (no
  independent identity, ordering intrinsic) — e.g. a preset's intervals. For sub-data with its
  own lifecycle (added/removed on its own), use a `reference` to a separate collection instead
  (the #1 grocery-item rule); the prompt names both so the user routes correctly.
- **Prompt:** "Each <field name> is a small repeating thing with its own details. What do you
  record about each one?" → then author the sub-object's fields by a **one-level T9 recursion**.
- **Response mode:** the sub-object's field-set is authored by re-entering T9 (field name → field
  type) over **T9's own menu minus `a list of …`** (2026-07-12 ruling): text / number / yes-no /
  date / `enum` / `file / media` / `reference to <type>` / `a reference to an external catalog` —
  the recursion offers whatever T9 offers, so a future user-selectable kind joins automatically.
  **`a list of …` is NOT offered inside the recursion** — v0 caps nesting at one level. (The
  reserved/derived kinds — `id` / `provenance` / `record-snapshot` — are not T9-selectable
  anywhere, so they are excluded here by construction; they are record-level machinery.)
- **Mutation:** sets `type: "object-list"` with a nested `fields[]`. Ordering is **positional**
  (array order) — no `order` field is added.
- **Queues:** back to T9 (offer another field on the parent) or exit sub-flow.

#### T9-external-id — Author a canonical external-catalog reference (`external-id`)  *(grounded — decisions.md 2026-06-13 / DQ-25)*

- **Trigger:** the user picked `a reference to an external catalog` (the external-id router) as the
  field type in T9.
- **Framing:** use this when records must agree on the identity of a **shared external entity** so two
  users referring to "the same thing" converge — a movie, a book, an album — by citing a canonical id
  from an existing catalog. This is the **convergence key** an appview groups by (the
  canonical-aggregator-moat key); unlike a plain `text` id it is *structurally* marked as a canonical
  external reference. (For an internal entity you own, use a `reference to <type>` instead; for a bare
  link with no identity role, a plain `text`/URL field.)
- **Prompt:** "Which external catalogs can identify this? Name each authority (e.g. `tmdb`, `isbn`,
  `musicbrainz`)." → optional authority list.
- **Response mode:** `free-text`, repeated (one authority namespace at a time); may be left empty
  ("any authority").
- **Mutation:** sets `type: "external-id"`; if any authorities were named, sets
  `fields[].authorities: [string]` (open-bottom, domain-supplied — the framework names none,
  authority-agnostic, DQ-25(b)). The stored value is an `{authority, value}` pair; convergence is by
  equal pairs. Which authority is valid for a given record (e.g. movie→tmdb, routed by a sibling enum)
  is **app-level validation** (meta-pattern), not authored here; the catalog **lookup mechanism** is
  implementation.
- **Queues:** back to T9 (offer another field) or exit sub-flow.

### T13 — Set the data type's topology  *(grounded — decisions.md 2026-05-28 / DQ-8 + DQ-12)*

- **Trigger:** a new DataType node exists; topology not yet set. Fires inside the data-modeling
  sub-flow as a peer of T7 (cardinality) — both are closed structural attributes of the type.
  Required & explicit; no silent default.
- **Prompt:** "Who writes this data?" *(phrasing TBD — OQ-flow-3)*
- **Response mode:** `closed-choice`.
- **Options:** `single-writer` ("just me / just this user, in my own repo") / `multi-writer-merge`
  ("a known set of people, each in their own repo — merged client-side") / `read-appview` ("read
  from someone else's appview"). *(Label phrasing TBD.)*
- **NB (DQ-21, 2026-06-08):** owned **appview aggregation is NOT a topology option here** — an appview
  is read-side infra, orthogonal to write ownership. Records aggregated by an owned appview (e.g. #6's
  `Review`) are `single-writer`; the aggregation is authored as a query method in **T16**
  (`methods[].served:"appview"`). `read-appview` (reading someone *else's* appview, #5) stays — it is
  external-read provenance, a different thing.
- **Mutation:** sets `dataTypes[].topology` on the type.
- **Queues:** T9 (add fields) if not yet entered; **T17 (record origin)** for every owned type —
  the manual default answers it away in one step (finding 14). Mixed-topology apps (e.g. shared lists +
  per-user settings) are the normal case — each type's topology is set independently.

### T14 — Set the data type's merge identity (only for multi-writer-merge)  *(grounded — decisions.md 2026-05-28 / DQ-9; collapsed to one step per the subtractive identity ratification, 2026-05-30, which supersedes DQ-13)*

- **Trigger:** a DataType node exists with `topology: "multi-writer-merge"` set (queued by T13).
  Not queued for any other topology — `single-writer` doesn't merge; `read-appview` reads external
  data; owned appview identity is a cross-repo `Place`-style reference (DQ-22), not a merge.
- **One-step closed template** (no step 2, no live consequence rendering, no field selection —
  the subtractive identity ratification eliminated the content-keyed shape).

  **Prompt:** "If two users each have a *<Type Name>*, should they be able to **collaborate on
  the same** *<Type Name>* — see each other's via merge, update each other's, mark each
  other's done/removed?"

  **Response mode:** `closed-choice` (yes/no shape).

  **Options:**
  - **"Yes — they can each see and update each other's via merge"** → sets
    `mergeIdentity: "system-id"`; **side-effect:** the framework auto-adds the field
    `{ name: "id", type: "id", required: true }` to this type's `fields[]` if not already
    present. The user sees the new field appear; values are framework-supplied (the writer's
    rkey on creation; copied forward by collaborators).
  - **"No — each user's *<Type Name>* stays separate"** → sets `mergeIdentity: "per-record"`;
    no field auto-added.

- **Transparency note (wizard helper, system-id case):** the wizard surfaces the collaboration
  semantic plainly ("two users can update the same *<Type Name>* — when one marks it done or
  removes it, that's what both see"). Plus a note about same-name distinctness ("two users
  independently creating a *<Type Name>* with the same name will produce two *<Type Name>*s —
  the app surfaces existing matches when adding"). Disclosure, not gated.
- **Why no composite shape:** the framework no longer offers content-keyed merging
  (`{ sharedKey: [field, ...] }` from the now-superseded DQ-13). The "same-name = same thing"
  semantic is moved to app-level UX (component behavior — first-party or community Inlay), per the
  meta-pattern — framework provides identity + lifecycle, app provides duplicate-detection UX.
- **Appview identity (DQ-22, 2026-06-08 — was "Future"):** #6 surfaced it and it needed **no** new
  merge mechanism — an aggregated entity is owned data (a `Place` type, `single-writer`) referenced
  **cross-repo** by AT-URI; the appview groups reviews by that reference. No `mergeIdentity` on
  appview types. If #9 surfaces a genuinely new identity need, extend additively as before.

### T17 — Declare a data type's record origin (non-manual: seeded / generated / community) + its corpus + per-record provenance  *(grounded — decisions.md 2026-06-14 / DQ-30 + 2026-06-26 / DQ-38 + 2026-06-26 / DQ-40 + 2026-06-27 / DQ-41; resolves OQ6, discharges DQ-27)*

- **Trigger:** an **owned** DataType node (`source:"new"`). Queued by T13 for **every** owned type
  (finding 14, 2026-07-27 — the trigger was previously co-spec-driven, a signal a product run doesn't
  have); a peer of T13/T14 in the data-modeling sub-flow. The common case (groceries, reviews, ratings)
  answers the manual default **"I add them myself"** and moves on — one question, no `origin` written,
  the outcome held in the session ledger (finding 10). A non-manual answer means the records are
  **materialized into this editable collection** from somewhere. **Not fired for live-external reads** —
  those are `topology:"read-appview"` (T13), read-only and not materialized, a different thing.
- **Prompt:** "Where do this type's records come from?" → default **"I add them myself"** (manual; leave
  `origin` absent) vs three non-manual origins (DQ-38):
  - **"seeded from an external source"** — one external feed/source streams records in (#8). (DQ-30)
  - **"generated by an engine"** — an AI/generating engine produces records into the collection (#14). (DQ-38a)
  - **"forked from the community"** — the user browses peers' public records and forks chosen ones in (#15).
    (DQ-38b)
- **Response mode:** `closed-choice` (manual / seeded / generated / community), then `free-text` for the
  source label + (kind-dependent) reference.
- **Mutation (non-manual cases):** sets `dataTypes[].origin = { kind, source:{ name, ref? } }`. The type
  stays `source:"new"` + its T13 topology (single-writer) — records are **owned and editable**; the origin
  only *populates* them, and manual additions remain allowed (mixed origin needs no per-record mark). `name` =
  the human label; **`ref` is read per kind** (DQ-38):
  - `seeded` → `ref` = a feed/URI/NSID (opaque pointer; may be absent if the co-spec names no concrete
    service, as #8).
  - `generated` → `ref` = the generating engine's **DID** (the `servedBy` callable-service addressing of
    DQ-26); **absent ⇒ a first-party built-in generator** (DQ-26's runnable default — the foregrounded no-code
    path). The engine **is** the source.
  - `community` → `ref` = the **lexicon NSID** peers publish (browsed and forked).
- **Corpus follow-up (any non-manual kind — DQ-40, 2026-06-26):** then ask **"does this ingestion read any of
  the app's own data types to produce its records?"** If yes, set **`origin.derivesFrom = [dataTypeId, …]`**
  (the owned dataType ids the ingestion reads). #16's `dt-card.origin.derivesFrom = ["dt-note"]` — flashcards
  generated **from** the user's own notes. This is the **write-side analog of `methods[].derivesFrom`** (DQ-28):
  a **static corpus** declaration, **not** a per-call `input`, with **no `parameterizes` edge** (the engine
  reads the corpus server-side; access is implementation). It is **type-level** (the collection derives from
  the collection), **not** a per-record back-link. Default **absent** (most origins read no app data — #14's
  generator took only a runtime topic, #8's feed seeds from outside). General to all non-manual kinds, though
  only `generated` has exercised it (#16).
- **Provenance follow-up (any non-manual kind — DQ-41, 2026-06-27):** then ask **"should each record record
  *which individual upstream record* it came from (an author credit / attribution)?"** If yes, set
  **`origin.provenance = "per-record"`** — which **auto-adds a reserved `provenance`-kind field** to the type's
  `fields[]` (a framework composite `{ sourceUri: <at-uri>, author: <did> }`; **not** authored at T9, the
  `id`/system-id parallel). #17's `dt-recipe.origin.provenance = "per-record"` — each forked recipe credits the
  peer recipe + author it was forked from. This is the **write-side identity analog of mergeIdentity:"system-id"**
  (#2): a reserved reconciliation identity the runtime reads (render **attribution** now; the **#18 re-sync dedup
  key** later — DQ-42 reuses it). The reserved field is **`required:false`** (MIXED ORIGIN — present on
  forked/seeded/generated records, absent on manually-added ones in the same collection; DQ-30's "no per-record
  mark for the origin *kind*" still holds — attribution is the different thing that needs the mark). It is a
  **stored snapshot** (captured at fork/seed/generate; may dangle if the source changes while the owned copy
  stands — #15 ownership), **attributional** (where the copy came from), **distinct from DQ-22's functional
  `reference`** (the pointer a record *is about*). Type-level facet, per-record field. General to all non-manual
  kinds (seeded = which upstream record, generated = which engine run, community = which peer record); #17
  exercises `community`. Default **absent** (#8/#14/#15/#16 carried no per-record attribution).
- **Re-sync follow-up (any non-manual kind — DQ-42, 2026-06-28, #18):** then ask **"does this source re-check
  over time — re-pulling to add new records and refresh existing ones — or is it a one-time import?"** If
  recurring, set **`origin.refresh = "recurring"`** (default/absent ⇒ `"once"`, the one-time import — #8/#14/#15/
  #16/#17 unaffected). A recurring origin **dedups implicitly** on the reserved `_source` provenance field (set
  `provenance:"per-record"` alongside — DQ-41): match ⇒ update/skip, no match ⇒ insert. **No separate `syncKey`
  slot** (DQ-42 ruling — recurring + provenance ⇒ dedup on it). Then ask the **three-way edit-precedence
  question**: **"when the source changes a record you've edited by hand, what should happen — keep yours, take
  the source's, or ask you each time?"** → set **`origin.onConflict`** to `"keep-user-edit"` (default),
  `"prefer-source"`, or **`"ask-user"`** (which **fires T18**, the conflict-review flow). Precedence is
  **enforced per-record** (DQ-42 ruling — per-record over per-origin): it **auto-adds a reserved `_userEdited`
  `yes-no` field** (framework-owned, not T9-selectable, `required:false` — the id/_source pattern) so only
  records the user has edited are protected; untouched records take source updates silently. **Honesty lines
  hold:** the **cadence** (interval/schedule/fetch) is never asked (implementation, line 1); the type stays
  **single-writer** — the "other writer" is the source over time, not a concurrent peer, so **not**
  multi-writer-merge (line 2); the **which-fields-differ** diff is implementation (line 3). General to all
  non-manual kinds; #18 exercises `seeded`. Default **absent/`once`** (every prior origin was one-time).
- **Scope (guardrail):** T17 declares the **origin** (kind, source, the static `derivesFrom` corpus — DQ-40,
  and the `provenance` facet — DQ-41) **only**. The fetch/parse/match/**generate** logic is **implementation**
  (meta-pattern); the generation **input** (a topic/prompt) and the community **browse** surface are runtime (a
  prompt is a runtime parameter, **distinct from the `derivesFrom` corpus** — the prompt is a runtime string,
  the corpus is a structural edge between declared nodes; the browse is the fork picker, consulted at adoption
  time — *not* a standing `read-appview` requirement). **Refresh / re-sync / dedup-on-edit is now resolved
  (DQ-42, #18)** — set `origin.refresh`/`onConflict` per the re-sync follow-up above; **per-record provenance /
  attribution is resolved (DQ-41)** — set `origin.provenance` when attribution is wanted. **Subscriptions /
  notifications are resolved OUT OF DECLARATIVE SCOPE (DQ-44, 2026-07-03** — the client-realizable-floor
  boundary; no origin facet, no construct; see T0). Do **not** add a schema field for the prompt, the
  model, the engine params, a per-record corpus back-link (the corpus is type-level `derivesFrom`, not a
  per-record `reference`), the **sync cadence** (interval/schedule/fetch — implementation), or the **field-diff**
  computation (implementation).
- **Honesty lines (keep each origin distinct from its read-side sibling — DQ-38):**
  - `generated` ≠ `served:"computed"` — generated records are **owned/editable, materialized**; a computed
    method **derives on read** and stores nothing the user edits. Test: *after it lands, is the record
    owned-and-editable or recomputed-on-read?* No `methods[]` node for a generated origin.
  - `community` ≠ `served:"appview"` — forked records are **owned editable copies in the user's repo**; an
    appview **live-aggregates** peers' records, owning nothing. No `served:"appview"` for a community origin.
  - `community` ≠ `seeded` — `community` is **selective per-record fork from many peers**; `seeded` is a
    **stream from one source**. Distinct `kind`, not a `seeded` flavor.
- **Relationship:** each non-manual origin is the **materialized-into-owned sibling** of a read-side
  construct — `seeded`:`read-appview`, `generated`:`served:"computed"`, `community`:`served:"appview"` (the
  last being the data analog of the `inlay` open-community component register, DQ-7). Discharges **DQ-27**
  (#9's deferred seed-into-owned); #9 stays `complete` on its live branch and may optionally adopt `seeded`.
  With #14/#15 run, A8's open bottom is **closed** (DQ-38 closed it at the schema level).

### T18 — Conflict-review flow: set up the proposed-update inbox + per-field resolver  *(authored-ahead — decisions.md 2026-06-28 / DQ-43; trigger `origin.onConflict:"ask-user"` is gated on the re-sync core DQ-42)*

- **Trigger:** an owned data type's `origin.onConflict` is set to **`"ask-user"`** — the three-valued
  edit-precedence value where, on a recurring re-pull, a source change to a *user-edited* record is **set aside
  for review** rather than silently kept (`keep-user-edit`) or overwritten (`prefer-source`). **Now live:**
  `origin.refresh`/`onConflict` (the re-sync core, **DQ-42**) were ratified 2026-06-28, so this trigger fires
  when T17 sets `onConflict:"ask-user"`. The constructs were authored-ahead (the #11/#12/#13 pattern); #18's
  completion run is the first to reach them.
- **Purpose:** model the **machine-proposes / user-reviews** loop as **data + UI + action** — never the field-diff
  computation (implementation, meta-pattern, like the merge engine and the sync cadence).
- **Derives three things:**
  1. **A proposed-update data type** — ordinary owned **single-writer collection** (the #8 settings precedent:
     persisted app state is ordinary data). Fields: a **`reference`** to the edited target record + a
     **`record-snapshot`** field (`snapshotOf` = the target type) holding the source's incoming differing values.
     The user confirms/names it (or it is framework-derived, like #2's auto-added `id`). A single re-pull can
     surface many conflicts, resolved one at a time, so they persist as records between the re-pull and resolution.
  2. **An inbox read component** — a `list` over the pending proposed-updates (binds a `read` requirement). An
     inbox→resolver drill-down re-uses the **`parameterizes`** edge (view-target species, T11) — already covered;
     folding the resolver inline is an acceptable alternative.
  3. **The resolver component** — realized at **T12** as a **reconcile-`form`** (see T12): binds the
     proposed-update only, edits the referenced target via the proposal's `reference`, renders each field as a
     two-candidate (current vs. incoming) choice.
- **The two requirements are T18-derived, user-confirmed (finding 18, 2026-07-30):** nothing upstream authors
  them — a product run's user declares the review intent by picking **ask-user from T17's closed menu**, not by
  an answer sentence T3.5 could break down (fixture #18's scripted answer happened to contain one; a real run's
  won't). T18 presents both pre-filled and editable: a `read` — "see the source changes waiting on **[type]
  records** you've edited" — and a `do-data` — "resolve a proposed update to a **[type] record**: keep your value
  or take the source's, field by field." The attributive type-name pattern avoids guessed plurals; every domain
  word in the pre-fill is the user's own type name re-displayed (no-AI-parsing; the keep-as-one confirm-or-edit
  posture). Their `answerIds` point at the answers behind the re-syncing type (#18: a1) — the ask-user choice is
  the intent declaration — and their `dataTypeIds` at the proposed-update type (the finding-9 edge).
- **Response mode:** `closed-choice`/`free-text` to confirm/name the proposed-update type and to confirm/edit the
  two pre-filled requirement descriptions; the inbox and resolver are realized by T12.
- **Mutation:** adds the proposed-update `dataTypes[]` entry (with its `reference` + `record-snapshot` fields), the
  two derived requirements, the inbox `read` component, and the resolver component (realized by T12).
- **Scope (guardrail):** T18 declares the **record + screen + choice** only. It does **not** model *how* the app
  detected which fields differ, *how* the chosen values are applied to the target, or *how* the proposal is cleared
  on submit (all implementation, meta-pattern). The incoming values are a **stored snapshot** captured at re-pull
  time — **never a live re-fetch** (the #17 line). Resolution is **manual per-field**, distinct from
  multi-writer-merge's automatic tombstone rule (#2 — single-writer here; the "other writer" is the *source over
  time*, temporal, not a concurrent peer).

### T20 — Form views: name views and place components on them  *(grounded — decisions.md 2026-07-03 / DQ-48; the inherited ViewsPanel: "+ New View" + name input + component chips + the unassigned tracker)*

The step that **forms view nodes from realized components** — the view-layer parallel of T15 (which
forms components from requirements). Previously implicit: every example's `views[]` was authored
silently (the audit gap — T10 *requires* ≥2 views but nothing created them; T11 creates only
drill-down detail views, as a side effect).

- **Trigger:** realized components exist that are placed on no view. The inherited "Unassigned
  Components — *N* remaining" tracker is the worklist form of this trigger.
- **Default (wizard leads):** **one view holding all components**, in authoring order — the
  `view:single` outcome, the slate's commonest shape. The user keeps it, renames it, or splits.
- **Elective split:** create a view (`free-text` name — "Home", "Settings", …), place components on
  it (`select-from-prior` over components; array order = render order), repeat. A component may sit
  on **several** views (`card:component-reuse` — #7's `c-header`, #10's `c-profile-display`).
- **Response mode:** `closed-choice` (keep the one-view default / split) → `free-text` (view name) +
  `select-from-prior` (placement).
- **Mutation:** creates/updates `views[]` (`id`, `name`, ordered `componentIds`).
- **Interplay:** T11 (species A) may still create a detail view directly — it lands in `views[]` and
  is renameable here. T10 (chrome nav) unlocks at ≥2 views. T19's gate (the DQ-48 clause) catches any
  component left unplaced at generation — place it / remove it. **Composites (DQ-49, 2026-07-04):** a
  view's `componentIds` is the page's **top level** only — when T12's slot-filling puts a component
  into a composite's slot, it leaves this list (the composite represents it) while staying first-class
  in `components[]`; a slotted child needs no placement here. The same holds for a `group`'s children
  (DQ-57, 2026-08-15): the combine event swaps the group into the earlier child's position and both
  children leave the list.
- **Revisable:** re-enterable to move components between views, rename, merge, or split (an
  evolution event).

### T10 — Navigation sub-flow: chrome navigation over the views  *(grounded — decisions.md 2026-05-27 / DQ-6; inherited navigation-subtypes)*

- **Trigger:** the spec graph has **≥2 views** (matches the inherited gating — nav forms are
  disabled until views exist). Worklist-queued, not user-initiated.
- **Auto-default (wizard leads):** a **menu** linking all views is proposed by default (inherited:
  "every view gets a navigation menu linking to all other views"). The user keeps, customizes, or
  deletes it — they do not author it from scratch. **Declinable (DQ-34, 2026-06-21):** nav is an
  *optional overlay* — ≥2 views with no nav is a legal terminal state (`view:multi`). Deleting the
  default menu is a valid, complete outcome; do not treat the auto-default as mandatory.
- **NB — view audience is NOT elicited here (DQ-36, 2026-06-22):** an **audience-split** `view:multi`
  (an owner-view vs a visitor-view of the same data, e.g. #10's profile) is **not** chrome nav and needs
  **no** audience/visibility field. Which view a viewer gets is **implied** by topology + requirement-actor
  (a view holding an owner-only `do-data` write affordance over single-writer data is the owner-view; a
  read-only view is public) and routed by the runtime (meta-pattern). Do **not** queue a Red asking how to
  mark a view's audience — there is no such construct, by ruling. (Owner-only *readable* private fields are
  a separate, still-open question, unforced by the slate.)
- **Prompt / options:** `closed-choice` over the chrome kinds — the `navControlType` set (the repurposed
  `navType`, closed-top): pick **menu**, **forward-back**, or **direct**, then that kind's sub-choices
  (DQ-37, 2026-06-23 — the config is *discriminated by navControlType*, so the walk-through branches):
  - **menu** (max 1) — ordered `nav.items: [{viewId, label?}]` (label optional → derived from the view's
    `name`) · `landingViewId?` (default first item) · `menuVisibleOn?` (which views show it; default all).
  - **forward-back** (max 1) — `nav.pageOrder: [viewId, …]` (the sequence) · `prevLabel?`/`nextLabel?` ·
    landing = `pageOrder[0]` unless `landingViewId`.
  - **direct** (multiple) — `nav.links: [{fromViewId, toViewId, label?}]` — fixed view→view links. NB
    distinct from the T11 `parameterizes` edge: a direct link carries **no** parameter (chrome / fixed); a
    `parameterizes` view-target edge carries a selected item (drill-down / data-determined). Do **not** model
    a direct link as a no-parameter `parameterizes` edge (DQ-37 issue 1, option ii — boundary kept crisp).
- **Response mode:** `closed-choice` (kind) + view references (`select-from-prior` over existing
  views). Every domain value is a *view reference*, never free text.
- **Mutation:** creates/updates a **nav component** whose bindings target the **view graph**
  (`bindings.viewIds`, the canonical edge) plus the per-subtype **`bindings.nav`** config (DQ-37); realized
  by the **matching** framework `componentType` (`menu`/`forward-back`/`direct`) via T12 — must-match rule
  (DQ-45, 2026-07-03): the nav component's `componentType` equals its `navControlType`. Validation: views in
  items/pageOrder/links ⊆ `viewIds`. Navigation is **view-level structure**, not a requirement.
- **Status (DQ-37 ratified 2026-06-23; enum completed by DQ-45, 2026-07-03):** the chrome-config shape is
  **settled** — the per-subtype `bindings.nav` object above (`navControlType` discriminator +
  menu/forward-back/direct field sets), on the nav component. All three branches are exercised: **#11** menu,
  **#12** forward-back, **#13** direct.
- **Future (caveat, DQ-6):** "control the look and feel of a nav component" = pointing its T12
  realization at an authored component — a future UI feature, **no schema change**.

### T11 — Parameter edge: a component's output parameterizes a read  *(grounded — decisions.md 2026-05-27 / DQ-6; GENERALIZED 2026-06-07 from drill-down to the parameter edge)*

Draws the **`parameterizes`** edge — a component's output supplies a parameter to a read. It has
**two species**, by two triggers; drill-down is the first, the do-ui-input-to-read the second.

- **Species A — drill-down (collection item selection → detail view).**
  - **Trigger:** a **collection component** exists (`componentType: "list"`, bound to a collection
    data type) in some view.
  - **Prompt:** "When someone selects an item in *<this list>*, what happens?" *(phrasing TBD)*
  - **Response mode:** `closed-choice` — **open a detail view** / **nothing**.
  - **Mutation:** if "open a detail view," sets the collection component's **`parameterizes`** to the
    **`detail` view** of that data type (linking to it, or creating it) — the view-target species.
    Data-determined; the master-detail edge, **view-level structure** on the component.
- **Species B — do-ui input → read component (in-place).**
  - **Trigger:** a `do-ui` input component and the **read it drives** were realized as **separate**
    components (T15 chose two, not one integrated component — the consumer-cardinality criterion).
  - **Prompt:** "When someone supplies a value in *<this input>*, which read does it drive?"
    *(phrasing TBD)*
  - **Response mode:** `select-from-prior` — pick the consuming read component.
  - **Mutation:** sets the input component's **`parameterizes`** to the **read component** it feeds —
    the component-target species. The consumer stays on screen; nothing navigates.
- **Both species:** the target id resolves by namespace (a view vs. a component), and that determines
  whether the edge navigates — not stored separately. The edge is **not a requirement, not chrome**.
  Species B replaces the former "app-level wiring, no schema edge" disposition (DQ-20b), now superseded
  (`decisions.md` 2026-06-07): the input-to-read tie that crosses a component boundary is modeled
  structure, not implementation.

### T15 — Group requirements into components  *(grounded — decisions.md 2026-06-07; fills the long-missing component-formation step)*

The step that **forms component nodes from requirements** — previously implicit (the flow silently
defaulted to one component per requirement, which is what gave #5 two components without ever asking).
It runs after a view's requirements are defined and before T12 realizes each component.

- **Trigger:** a view's requirements exist with no components formed yet (or a `do-ui` input requirement
  and a `read` requirement coexist and have not been grouped).
- **Default:** **one component per requirement.** Most requirements map to their own component; T15 is
  silent and just creates them.
- **The interesting case — a `do-ui` input that feeds a `read`:** T15 surfaces the **one-vs-two**
  choice, with a default set by the **consumer-cardinality criterion**:
  - **One integrated component (the default when** the input's value has a **single consumer** and the
    input has **no independent purpose**): the input is the parameter-entry affordance of its consumer.
    One component binds **both** requirements (`requirementIds: [input, read]`). The input-to-read tie is
    **internal** to that component — no edge (the timer-countdown analogy genuinely holds here).
  - **Two separate components (the default when** the value feeds **several** consumers, or the input has
    an **independent purpose**, or the user wants to **reuse** the input): one component per requirement,
    and T11 (species B) draws the **`parameterizes`** edge from input to read.
- **Prompt (the interesting case):** "Is *<this input>* part of *<the thing it drives>*, or its own
  reusable piece used elsewhere?" *(phrasing TBD)* — pre-answered by the criterion; the user confirms or
  overrides.
- **Guidance (ratified 2026-08-14; final phrasing polishable under OQ-flow-3):** shown with the
  one-vs-two ask — *"If this input exists only to drive this one display, they usually work best as a
  single piece. If it might drive other things, stands on its own, or you'd reuse it elsewhere, keep
  them separate — separate pieces can use the framework's ready-made displays and can be rewired
  later."* The consumer-cardinality criterion said to the builder, structurally — no domain content,
  so the no-AI line holds.
- **Response mode:** `closed-choice` — **one integrated component** / **two linked components**.
- **Mutation:** creates the component node(s) and their `bindings.requirementIds`, copying the grouped
  requirements' own `dataTypeIds`/`methodIds` edges (T6/T8/T16, finding 9) onto the component's
  `bindings` — the realized landing spot. If two, queues T11 (species B). Either way, queues T12 to
  realize each component.
- **Composite formation (DQ-49, 2026-07-04):** a composite component (#20's tabbed unit) binds **only its own
  requirement** in `bindings.requirementIds` (r7, the tab-switching `do-ui`); the components that will fill
  its slots keep their own requirement bindings and are **not** merged into it — containment is recorded by
  T12's `bindings.slots`, not by requirement grouping. Every requirement keeps exactly one realizing
  component (the DQ-46/DQ-47 honesty).
- **Join (DQ-53, 2026-08-03):** instead of forming a new component, the answer may name an **existing**
  one — the requirement joins its `bindings.requirementIds`, the requirement's dataType/method edges
  union into the bindings (the formation copy rule), and the component's chosen realization is
  **cleared** (every T12-authored slot), so T12's standing trigger re-fires and the user re-chooses how
  the enlarged component renders. Placement stands (T20 triggers only for unplaced components). Whether
  the existing realization can absorb the new job is the user's judgment at the re-ask — the full T12
  menu is open, with `open` as the honest bottom if nothing fits.
- **Revisable:** joining a later requirement is ratified (DQ-53, above). **Merging two formed
  components is NOT a T15 move** — it is the "combine components" user event (DQ-57, 2026-08-15),
  which wraps them in a `group` component without touching their realizations; T15's trigger cannot
  fire on two already-grouped requirements. Splitting/un-joining — pulling a requirement back out
  into its own component — stays an unspecified evolution event (OQ-flow-4).

### T12 — Choose a component's realization  *(grounded — decisions.md 2026-05-27 / DQ-7; fills the #4 component-content gap; open option added 2026-05-31; union render added 2026-06-14 / DQ-31)*

- **Trigger:** a component exists with bindings but no realization.
- **Elicitation:** the realization is **chosen**, not authored as raw markup — exactly one of
  (**exactly-one AFFIRMED 2026-07-03, DQ-46:** a data component carries no decorative `contentNodes`;
  a label/heading over a data component is its own small `show` content component, its requirement
  fanning from the same answer — do not mix realizations):
  - a framework **`componentType`** (closed-top set `list`/`detail`/`form`/`table`/`card`/`menu`/
    `text`/`checklist`/`forward-back`/`direct` — the last two added by DQ-45, 2026-07-03, the chrome
    nav siblings of `menu`, must-match `navControlType`) — render **derived** from the type + the
    bound data type's fields; some primitives need a small field→role config (`componentConfig`,
    e.g. label/checkbox fields). NB **`group`** (DQ-57, 2026-08-15) is in the closed set but
    **event-minted only** — created by the "combine components" user event, never offered on this
    menu;
  - an **`inlayComponentRef`** (open-bottom AT-URI of a chosen/authored Inlay component) — when the
    referenced definition declares a **slot contract**, the component is a **composite** and T12 continues
    into the slot-filling sub-flow (DQ-49, below);
  - **`contentNodes`** (for a `show` component) — the ordered content blocks (heading / paragraph /
    infoBox / `external-media` / …), composed here, not on the requirement (DQ-5 / A′). The
    **`external-media`** block (DQ-17, 2026-06-01) embeds a **static / fixed-literal** third-party
    video/audio: it carries a literal `src` URL + `mediaKind` (`video`/`audio`); the player's
    playback controls are the open-bottom embed's, not framework surface (a static external embed is
    a `show` realization + an optional `do-ui` peer, not a `read`). **Saved / data-bound external
    media** (e.g. a user's video library, #3's a7) is *not* this block — it is a normal data-bound
    component (T6 attaches the data type whose `text` url field holds the link; T12 picks the
    realization, `componentType:"open"` for a player not yet in the closed set), classified
    `do-data` + `read` (DQ-18, 2026-06-01);
  - **open** (decisions 2026-05-31; refined 2026-06-01; document slots finding 11, 2026-07-25) — the
    user describes a kind of component the framework's closed `componentType` set does not yet cover.
    The wizard records the description in **`openDescription`** (required with `componentType:"open"`
    — the realization's entire *render* content; `name` stays a short label; when the component binds
    an existing-lexicon type the answer also carries the DQ-19 field-pick payload — see the projection
    bullet below, DQ-56). By default this is a **blocking
    hole** — the spec is incomplete until the closed set grows (community→closed-top pathway, DQ-7) or
    another realization is chosen. **But the user may explicitly accept the open realization as
    TERMINAL** (DQ-15/16/17 session, 2026-06-01), recorded as **`acceptedAsTerminal: true`** on the
    component (absent = still blocking): the completion predicate then permits the open-realization
    component (the realization-layer parallel to DQ-2 orphan answers / DQ-47 implicit requirements),
    at the cost of a not-fully-derivable render — and the judgment is computable from the document
    alone. Common case: a `do-ui` requirement whose realization is a widget kind
    (timer, calculator, video-player) not yet in the closed set — e.g. #3's `c-timer`, accepted open.
  - a **reconcile-`form`** (DQ-43, 2026-06-28 — the #18 conflict resolver) — `componentType:"form"` with
    `componentConfig:{ mode:"reconcile", snapshotField:"<the record-snapshot field>" }`. Binds the
    **proposed-update record only**; reaches the **edit target** through that record's `reference`; renders **each
    field as a two-candidate choice** (the target's current value vs. the `record-snapshot`'s incoming value), the
    user picking per field. The one new capability over a plain `form` is editing the record the bound type
    **references** (not the bound type directly) — the same under any realization, so extending `form` is chosen
    over a new `review` componentType (DQ-7 promote-on-evidence; the pathway stays open if a second reconciliation
    example justifies a primitive later). Submit-apply/clear + the field-diff are implementation (meta-pattern).
    **Authored-ahead; DQ-42 ratified 2026-06-28** — exercised by #18 via its `onConflict:"ask-user"` trigger (T18).
- **Response mode:** `closed-choice` (componentType) / `select-from-prior` (Inlay component) /
  content-block authoring (contentNodes, incl. external-media) / free-text + open marker, then a
  *block-or-accept* confirm for the open case (open).
- **Guidance (ratified 2026-08-14; final phrasing polishable under OQ-flow-3):** shown when the
  builder heads toward the open option — *"Picking 'something not covered yet' means describing the
  component in your words — the framework then can't derive its display the way it can for a
  building block. That's a fair trade for a custom shape; accept it to finish with it, or choose a
  building block if one fits."* The honest cost the #5 re-authoring accepted knowingly, stated to
  every builder; structural only, so the no-AI line holds.
- **Mutation:** sets the chosen realization; **`origin` is derived** for resolved realizations
  (componentType ⇒ first-party; inlayComponentRef ⇒ inlay). The render is not stored. An open
  realization sets `componentType: "open"` + **`openDescription`** (the user's description) and, on
  an accept at the block-or-accept confirm, **`acceptedAsTerminal: true`** (finding 11, 2026-07-25);
  it does not set `origin`. Whatever the realization, if the component binds an existing-lexicon
  type the same answer applies the DQ-19 projection + cardinality snapshot (DQ-56, 2026-08-14).
- **Two component registers (DQ-7); origin is `{first-party, inlay}` (DQ-35, 2026-06-21).** Community
  members create/use components through exactly two registers, both surfaced here: (1) the **open
  community register** — author an Inlay component, select it by `inlayComponentRef` (permissionless,
  immediately usable; derived `origin: "inlay"`); (2) the **curated framework register** — a closed-top
  `componentType` (derived `origin: "first-party"`), which a broadly-useful community Inlay component can
  graduate into (promotion pathway). There is **no third "community-template" realization or origin** and
  **no component `provenance`** — the 2026-06-21 collapse removed both as phantom (a community template
  *is* an Inlay component; the open register is just an AT-URI). T12 records only the chosen realization.
- **Composite slot contract (DQ-49, 2026-07-04 — resolves OQ8; surfaced by #20's tabbed unit):** when the
  chosen Inlay definition declares a **slot contract**, T12 runs the **slot-filling sub-flow**: the wizard
  consults the definition live (thin-reference, DQ-19/DQ-33 — the contract drives the dialog; the definition
  is never inlined) and walks the declared slots. For a **component-shaped** slot the builder picks from
  `components[]` (`select-from-prior`); the **definition decides arity** — exactly one component or an ordered
  list (the same flat ordering views use; no wrapper components — a do-nothing grouping wrapper is exactly
  what DQ-46 extruded) — and may **constrain** what fills the slot. For a **value-shaped** slot the builder
  supplies a typed plain value (`free-text`). Fills land in **`bindings.slots`**. **Enforcement ladder:** a
  constraint ranges over **declared facts** (component kind, data bindings) — never rendered output (design
  stays extruded); (a) a closed-`componentType` fill is checked directly in-document; (b) an inlay fill is
  checked against its fetched definition's **self-declared shape** when present (the author's word); (c) with
  no declaration (or an `open` fill) the wizard surfaces the slot's stated requirement and the **builder
  confirms the fit**. Value-shaped fills are always rung (a); constraints are optional and often rightly
  absent (a tab panel takes anything — that is its purpose). **Bookkeeping:** a newly slotted child leaves its
  view's `componentIds` (the composite represents it — T20 note) but stays first-class in `components[]`;
  sitting in a slot counts as placement for T19's gate. **Linkage:** the composite binds only its own
  requirement (T15 note). A supplied slot value is a **contract fill** — distinct in kind from DQ-46's
  freestanding content; the dormant `widgets[]` question stays unopened (adjacency noted only).
- **NB — a local display derivation needs no method (DQ-33's surviving half):** a `read`
  component that derives a value over its **own bound data** (e.g. a streak-calendar deriving a streak count
  over the user's `CheckIn`s) computes it **internally for display** — no data type, no `methods[]` node,
  **`served` unset** (component-internal rendering = implementation, meta-pattern 2026-05-24). This is the
  display-side complement of T16's `served:"computed"` (DQ-26), which is reserved for **server-side /
  cross-repo** derivations: *aggregation collects across repos, computation derives server-side and is
  declared; a local read deriving from its own bound data is just rendering.*
- **Existing-lexicon field projection (DQ-19, 2026-06-04):** when the component binds a data type
  whose `source: "existing-lexicon"`, T12 **also populates that type's `fields[]`**. The wizard
  consults the published lexicon (`lexicon.nsid`) live and offers its fields as
  a `select-from-prior`-style picker; the user picks which fields this component shows; each pick is
  snapshotted to the type's `fields[]` as a v0 closed-set field type (the union over all binding
  components). The pick payload rides **any data-binding realization** — componentType, inlay, or
  open (DQ-56, 2026-08-14: the projection is a fact about the bound type, not the render, so an
  open-realized compound over external data still authors it; contentNodes never binds a type). The same consultation **snapshots the type's `cardinality`** (finding 15,
  2026-07-27): the lexicon's record-key scheme decides — `literal:self` ⇒ singleton, else
  collection — written once, on the first binding (T7 never runs for these types; the published
  lexicon owns the shape, so the wizard reads the fact rather than asking the user to state it).
  Only the projection persists — the lexicon is neither embedded nor re-resolved
  downstream. A picked field whose lexicon construct the closed field-type set cannot express
  (union/facet/blob-embed) is what would force a field-type extension — deferred until a real
  binding needs it.
- **No-data `do-ui` input (DQ-20, 2026-06-04; wiring revised 2026-06-07):** a component realizing a
  `do-ui` that binds **no** data type (the handle-picker) has no projection step. When realized as its
  own component it takes **`componentType: "open"`, accepted as terminal** (`acceptedAsTerminal:
  true` + `openDescription`, finding 11 — the `c-timer` instance);
  `form` is rejected (no bound type to derive fields from), `inlay` is rejected (no co-spec-named
  component to reference). **But whether it is its own component at all is now T15's call** (the
  consumer-cardinality criterion): a single-consumer input with no purpose of its own folds into the
  read it drives as **one integrated component** (no separate picker, no edge — the tie is internal).
  Only when T15 keeps them **separate** does the input's value reach the read via the **`parameterizes`
  edge** (T11 species B) — superseding the former "app-level wiring, no schema edge" (DQ-20b), now
  revised (`decisions.md` 2026-06-07).
- **Heterogeneous-union render (DQ-31, 2026-06-14):** when a single `read` component surfaces SEVERAL
  owned data types as one shared-facet surface (a calendar over Event / Deadline / TicketRelease / Todo /
  …), T6 attaches the member types and T12 realizes it as a **union render** — setting
  `bindings.union: { memberTypeIds, renderBy }`: the **closed member set** (the enumerated types merged)
  and the **shared facet** every member exposes (e.g. `date`) that the merged list is ordered/keyed on
  (validation: `renderBy` must be present on every member). T12 also offers a **generic catch-all member**
  (a `Note`/`CustomItem` with only the shared fields) as the open-ended relief valve — closure is the
  price of typed per-kind fields, so open-endedness lives in the tag taxonomy + the catch-all, not in
  unbounded typed kinds. The render is a **display-time** merge of the user's own collections — distinct
  from T16's `served:"appview"` aggregation and `served:"computed"` derivation. The field-level `union`
  type (wizard.ts) stays parked; a reusable top-level `unions[]` is deferred (block-on-Red).
- **Settings / customizable UI (DQ-32, 2026-06-14):** a "customizable" or preferences requirement needs
  **no special construct.** Two readings: *ephemeral* view state (collapse/expand, week-vs-month that
  resets) is **out of declarative scope** — app-level UI behavior (meta-pattern), nothing authored;
  *persisted* preferences (a remembered default view, which interests to show) are **ordinary
  single-writer SINGLETON data** authored through the normal flow (T7 `cardinality:"singleton"` + T13
  `single-writer` + a `form` realization here). A setting that *configures* another component is
  meta-pattern (behavior-by-reference); where it *drives* a read, the existing **`parameterizes`** edge
  (T11) carries it. #8's `Settings` is the slate's first `singleton`.

### T19 — Generation gate: resolve unbound requirements + unplaced components  *(grounded — decisions.md 2026-07-03 / DQ-47; extended same day / DQ-48)*

The completeness check that runs when the user asks to **generate the app** (or marks the spec done).
Authoring order is free — requirements routinely precede their components — so an unbound requirement
is legal *working* state and this gate never interrupts mid-flow. Only generation demands the ledger
be clean: otherwise a user ships an app silently missing something they asked for (#1/#2's r2 was
exactly this — "keep multiple named lists" bound by nothing, no component wrote a `List`, so the
generated picker could never show one).

- **Trigger:** generation requested and ≥1 requirement is named in no component's
  `bindings.requirementIds`, **or** ≥1 component is named in no view's `componentIds` **and in no
  composite's or group's `bindings.slots`** (the DQ-48 clause, below; slot placement per DQ-49,
  extended to `group` by DQ-57 — sitting in a slot counts as placed).
- **Prompt (per unbound requirement):** "Nothing in the app is built yet to *<description>*. What
  should happen?" *(phrasing TBD)*
- **Response mode:** `closed-choice` —
  - **build it** — queues T15/T12 over the requirement (form a component, realize it);
  - **remove it** — deletes the requirement (its answer stays; answer-zero is legal, DQ-2);
  - **it's already covered** — the app as a whole meets it without a dedicated component; sets
    `realization: "implicit"` (the recorded sign-off).
- **Mutation:** per choice; only the third writes the `requirements[].realization` slot.
- **Guardrail:** the mark is a *deliberate claim*, not an escape hatch — if the intent names a
  capability nothing realizes (r2's create-a-list), the honest choice is **build it**. The mark is
  for genuinely emergent coverage (e.g. a "see X" requirement fully subsumed by a broader view).
- **Unplaced components (DQ-48, 2026-07-03 — the matching clause, one gate not two):** the same gate
  also checks for a component named in **no view's `componentIds` and no composite's or group's
  `bindings.slots`** (DQ-49/DQ-57 — a slotted child is placed; its parent represents it in the
  view). Per unplaced component:
  **place it** (queues T20) / **remove it**. Deliberately **no implicit option** — an unplaced
  component simply never renders, so there is no honest "already covered" claim; the asymmetry with
  requirements is the point.
- **Status:** authored-ahead 2026-07-03; the `realization:"implicit"` slot is **un-exercised** by any
  example (small coverage debt until a forcing example legitimately claims it).

### T16 — Author an appview-aggregation or computed-derivation query method and bind it to its read  *(grounded — decisions.md 2026-06-08 / DQ-21 + DQ-23; extended 2026-06-13 / DQ-26 + DQ-28 for the computed case)*

Fires when a `read` is served by a **server-side method** rather than a direct read of an
owned/external type — two species: an **appview aggregation** (#6: "all reviews of a given place,
aggregated across everyone" — collect/merge existing records) and a **computed derivation** (#9: "match
my interests with similar users" — derive values present in no source record). The first template to
author a `methods[]` node.

- **Trigger:** a `read` requirement whose data arrives via a server-side method, reached from **T6's
  read-serving follow-up** (finding 13, 2026-07-26): *gathered across everyone* routes here as the
  appview species, *worked out by the app* as the computed species. A **direct** read of a
  single-writer / external type does **not** fire T16 — it binds the data type as usual.
- **Step 1 — declare the method:**
  - **name** (`free-text`, re-supplied — `getReviewsForPlace` / `getRecommendations`) + **kind**
    (`closed-choice` `query`/`procedure`; both species here are `query`).
  - **served** (`closed-choice` — `appview` / `computed` / unset): `served:"appview"` when answered by
    a server-side cross-repo **aggregation** (owned-appview infra, DQ-21); `served:"computed"` when the
    query **derives** values present in no source record (DQ-26 — recommendations, rankings, digests).
    The line: *aggregation collects/merges, computation derives.* **Only `appview` ticks the
    `topology:appview` axis** — `computed` does not. A purely local computed field leaves it unset.
  - **returns** (`select-from-prior` over data types + a list yes/no): e.g.
    `{ dataTypeId: dt-review, list: true }` / `{ dataTypeId: dt-media, list: true }`.
  - **input** (`select-from-prior`, optional — DQ-23): the per-call **caller parameter**, e.g.
    `getReviewsForPlace` → `{ dataTypeId: dt-place }`. The *static signature*; runtime value wired by
    `parameterizes` (T11). May be **absent** (e.g. `getRecommendations` — subject is the ambient
    current user, not a selected parameter).
  - **derivesFrom** (`select-from-prior`, multi, **only when `served:"computed"`** — DQ-28): the
    dataType ids the derivation reads **over** (its corpus) — distinct from `input`. E.g.
    `getRecommendations.derivesFrom = [dt-follow, dt-rating]`. A **pure static declaration** — the
    corpus is read server-side by the engine (access is implementation), so it needs **no**
    `parameterizes` edge. Keeps the read-appview + appview → computed data-flow visible.
  - **engine location** (`select-from-prior`/`closed-choice` — DQ-26, **re-resolved 2026-06-22**): a
    computed engine is a **callable service**, not a fetched template. Default = the app's **own
    appview/engine** — leave `servedBy` **unset** (`first-party`; the algorithm is implementation,
    meta-pattern). Or **pick a published engine** — set **`servedBy: <DID>`** (an external ATProto
    service; the app resolves the DID → endpoint and calls `{endpoint}/xrpc/{method-nsid}`). The
    foregrounded path is the **pick**: choosing an existing engine by DID is a no-code selection, like
    picking an Inlay component (T12). **`servedBy` is DID-only** — a bare URL endpoint/microservice
    (yours, or a third-party SaaS) is **deploy config behind a `first-party` engine** (leave `servedBy`
    unset; wire the URL at deploy), because a DID is portable/verifiable/lexicon-typed and a URL is not.
    Supersedes the old `origin`/`provenance` model (the Inlay fetch-and-run analogy was wrong; the right
    one is the appview/feed-generator — a service you CALL). **Runnable-default guarantee:** the engine
    gets a runnable default (framework engine or marked stub) so the app always works post-generation; a
    custom engine is a scaffolded stub + one config value (only the algorithm is the builder's). The
    **algorithm itself is implementation**.
- **Step 2 — bind it to the read component:** the read component surfacing the method sets
  `bindings.methodIds: [<method>]` (DQ-23 / P7 — the component binds the **method**, render derived
  from `returns`), rather than binding the raw output data type (reachable via `returns.dataTypeId`).
  If the consuming component is not yet formed, the read requirement's **own `methodIds` edge**
  carries the tie (finding 9, 2026-07-22) and T15 copies it over.
- **Mutation:** creates the `methods[]` node; sets `bindings.methodIds` on the consuming read
  component (or the requirement's `methodIds` edge pre-component).
- **Queues:** T11 (parameter edge) when the query's `input` value comes from a selection affordance
  (a drill-down detail, or a search input — DQ-24). **Not** queued for `derivesFrom` corpora (no edge).
- **Engine is implementation (OQ5 CLOSED 2026-06-13; engine-location re-closed 2026-06-22):** T16 declares
  the I/O **shape**, the **corpus** (`derivesFrom`), and the **engine location** (`servedBy` — own appview
  by default, or a DID-referenced external service) — but the aggregation-merge or derivation **algorithm**
  stays out of declarative scope (meta-pattern).

## Onboarding sub-flow (sequential — Mermaid)

The archetype fork and first-intent capture are genuinely sequential and worth a
diagram. Everything after T3 returns to worklist-driven dispatch.

```mermaid
flowchart TD
  Start([new spec]) --> T0["T0: fit framing (no node, advisory)"]
  T0 --> T1[T1: pick archetype]
  T1 -->|do-led| T2d[T2: ask for a do-intent]
  T1 -->|know-led| T2k[T2: ask for a know-intent]
  T1 -->|mixed| T2m[T2: ask for either]
  T2d --> T3[T3: classify — substrate, then actor]
  T2k --> T3
  T2m --> T3
  T3 -->|"show / do-ui / do-data / read"| G["T3.5: set granularity — keep-as-one / break down (fan-out for read+do-ui)"]
  T3 -->|nothing| Z((answer-zero: recorded node))
  G -->|do-ui or do-data| T4[T4: define user-action requirement]
  G -->|show or read| T5["T5: define passive/display requirement"]
  T4 -->|do-data| T6[T6: attach a data type]
  T4 -->|do-ui| T15
  T5 -->|read| T6
  T5 -->|show| T15
  T6 -->|new| Sub[data-modeling sub-flow]
  T6 --> T15["T15: group requirements into components"]
  T15 --> R["T12: choose component realization"]
  R -->|"closed componentType / Inlay / contentNodes"| Worklist((back to worklist))
  R -->|open| OpenC((open realization — blocks complete unless marked acceptedAsTerminal))
  Sub --> Worklist
  Worklist -. ≥2 views .-> T10["T10: navigation sub-flow (chrome)"]
  Worklist -. list component .-> T11["T11: parameter edge — drill-down / input→read"]
  Worklist -. input + separate read .-> T11
  T6 -.->|"read follow-up: gathered / worked out"| T16["T16: author appview query method + bind"]
  T10 --> Worklist
  T11 --> Worklist
  T16 --> Worklist
```

Navigation and parameter wiring (T10/T11) are worklist-driven off graph state (≥2 views; a
collection component; a `do-ui` input realized separately from the read it drives) — not part of the
answer→requirement onboarding path, since they are view-level / cross-component structure. Method
authoring (T16) is queued from **T6's read-serving follow-up** (finding 13, 2026-07-26) — its
routing is an elicited answer, not graph state.

## Open questions specific to the flow

These supplement (do not replace) the broader OQs in `open-questions.md`.

### OQ-flow-1 — What is T3's full option set?  *(RESOLVED 2026-05-27, re-resolved 2026-05-31)*

OQ1 resolved strict (2026-05-25): no data-organization or view-structure route bypasses
requirements. DQ-6 (2026-05-27) then dropped `navigate` as a requirement type. The original
binary `do`/`know` resolution was superseded on 2026-05-31 by the four-category refactor:
**T3 = `show` / `do-ui` / `do-data` / `read`**, derived from two structural questions (substrate,
then actor). Movement is still view-level structure (T10/T11), not a T3 option. This flow-OQ
remains closed.

### OQ-flow-2 — What's the full list of field types?

`decisions.md` quotes "text / number / yes-no / date." T9 also needs *reference-to-
another-type* (to express the `list → List` edge in Example #1). Other plausible
additions: enum (closed set), file/blob, datetime-vs-date. Defer until examples
demand them.

**Update 2026-05-30 (DQ-10 / DQ-11 ratification):** `enum` added — the closed field-type
set is now `text` / `number` / `yes-no` / `date` / `reference` / `enum`. Enum fields carry a
user-supplied `values: [string]` (closed-top kind, open-bottom values), and may carry a
`tombstoneValue` on `multi-writer-merge` data types (the value that wins the merge for the
identity group — DQ-10 / DQ-11). `file/blob` and `datetime` still deferred; the
accrete-from-examples rule holds.

**Update 2026-05-30 (subtractive identity, supersedes DQ-13):** `id` added — the closed
field-type set is now `text` / `number` / `yes-no` / `date` / `reference` / `enum` / `id`.
An `id` field is framework-supplied (value = the writer's rkey on the originating write;
copied forward by collaborators); it is **not** a T9 option (the wizard never offers it as a
user-pick), it is **only** auto-added by T14 when `mergeIdentity: "system-id"` is set. A
hand-author may write `{ type: "id" }` directly.

**Update 2026-06-01 (DQ-16 / DQ-15):** `blob` and `object-list` added — the closed field-type
set is now `text` / `number` / `yes-no` / `date` / `reference` / `enum` / `id` / `blob` /
`object-list`. `blob` is framework-owned binary content (optional `accept` MIME-glob + optional
`maxSize`), reached via the **T9-media** chooser (which also routes the *external-URL* case to a
plain `text` field — no blob). `object-list` is an embedded ordered sub-record array with a
one-level nested field-set, reached via **T9-object**. `datetime` is the remaining deferred
candidate; the accrete-from-examples rule holds.

**Update 2026-06-04 (DQ-19 — touched, not extended):** adopting an *existing* lexicon does **not**
grow this list. The existing-lexicon `fields[]` is a declared projection of only the fields a
component binds (T12), each mapped to a v0 closed-set type — so lexicon constructs beyond the set
(unions, facets, blob embeds) are never projected unless a component actually binds one. The
field-type set therefore stays as-is; a real binding of an un-expressible construct, in a future
example, is what would force a deliberate extension. The accrete-from-examples rule holds.

**Update 2026-06-28 (DQ-43):** `record-snapshot` added — the closed field-type set is now `text` / `number` /
`yes-no` / `date` / `reference` / `enum` / `id` / `blob` / `object-list` / `external-id` / `provenance` /
`record-snapshot`. It is a framework-owned **embedded derived partial** of another owned type (a subset of
`snapshotOf`'s editable fields, each optional), holding *"the incoming version of another record"* for the #18
conflict-review resolver. Introduced by **T18** (the proposed-update's incoming field), **not** a general T9
user-pick — a hand-author may use it directly. `datetime` stays the remaining deferred candidate; the
accrete-from-examples rule holds.

### OQ-flow-3 — Phrasing.

All prompts above (and the guidance texts, whose *content* is ratified — 2026-08-14) are
placeholders. Real phrasing should be co-designed with the column UI mockups, not
finalized here.

### OQ-flow-4 — How do evolution events fit?

`decisions.md` 2026-05-18 "The AppSpec is evolved, not authored once" says revision
uses the same machinery. Mechanically: a new free-text answer late in the session
that mutates the data model (e.g. "I need multiple lists") goes through the same T2
→ T3 → (sub-flow) path, but its mutations add fields to *existing* types instead of
creating new ones. The same templates fire; the worklist supplies different context.
Worth explicit examples once Example #1 reaches the point where A2's data-model
consequence is wizard-modeled (not just retroactively recorded).

**Update 2026-08-02 (DQ-52):** that point arrived — the C4 replay of #1. The
**field-addition sliver is ratified**: adding a field to an existing type is a user
event ("revisit a type's fields") that re-enters the normal T9 loop (see T9 and the
update log). Everything else here — splitting/merging requirements later, revising
views, editing or removing fields — remains open.

**Update 2026-08-03 (DQ-53):** the **join sliver is ratified** — a later answer's
requirement lands on an already-formed component through T15's join arm, which re-opens
the component's realization (see T15 and the update log). **Still open, each awaiting a
forcing example:** **splitting / un-joining** (pulling a requirement back out of a
component when no single realization serves the combined set — added explicitly by the
DQ-53 session), splitting/merging requirements later, revising views, editing or removing
fields.

**Update 2026-08-15 (DQ-57):** the **merge sliver is ratified** — combining two formed
components is the fourth user event ("combine components"), which wraps them in a
first-party `group` component; composition, never fusion — children keep their
realizations and traces (see the update log). The split/un-join counterpart stays open;
the wrap-don't-destroy shape here is the pattern a split ruling may mirror by unwrapping.
