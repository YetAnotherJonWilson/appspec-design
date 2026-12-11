# Wizard Flow — update log

The change history of `notes/wizard-flow.md`, moved here verbatim (2026-08-16) so the flow
doc carries only its live content. Each entry records one ratified change — what forced it,
what changed, what was rejected — in chronological order, oldest first. **New entries are
appended here**, not to the flow doc; the flow doc's live sections (templates, worklist,
open questions) are always edited to match, and the ratified record itself is
`notes/decisions.md`. Small inline "Update" notes under the flow doc's open questions stay
there — they are each question's current status, not history.

Verified at the move (2026-08-16): every entry's normative content is restated in a live
surface — the flow doc's template/worklist sections, `schema/v0.md` (finding 9's validator
clause), or `../appspec-wizard/docs/replay-authoring.md` (the DQ-50 addendum's
expected-question assertion rule).

## Entries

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

**Update 2026-08-16 (DQ-59 — the T3.5 attach arm; C4 replay milestone 5, ratified in
conversation):** incorporated. Authoring replay #6 forward-only made the provenance gap
concrete: fixture #6's r2 traces to `answerIds: ["a2","a3"]` — a2 created it, a3's
detail-view half re-states the same read — but T3.5 only creates requirements and nothing
else writes an existing requirement's `answerIds`, so the second member was unreachable
(DQ-55 had noted no example yet turned on the set). Ratified: a break-down piece may name
an **existing** requirement — "this part of my answer is that requirement" — adding the
answer to its `answerIds` (append-only, set semantics); no node is created and no chain is
queued for the attached piece. Settles the **provenance-attach sliver of OQ-flow-4 only**;
editing/removing provenance, splitting requirements, and the wholly-covered-answer case
stay open. Rejected: an out-of-loop user event (the edge surfaces naturally inside the
break-down already being asked); editing the fixture (freezes provenance at birth; #9
carries the same shape).

**Update 2026-08-16 (DQ-58 — deferred grouping + species-B targeting; C4 replay
milestone 5, ratified in conversation):** incorporated. Authoring replay #21 forward-only
showed the committed fixture unreachable on two counts. (a) Under depth-first dispatch,
a1's grouping ask (T15) fired before the second intent could be captured, so no session
could reach the co-spec's one-T15-forms-both shape. Ratified: a **sixth ordering
invariant** — T15 waits while any T2 is pending (the T6-invariant's mirror; the builder
defers grouping by opening the next line of thought) — plus the **answered-T2 chain
hand-off** (T2 is the chain source, per DQ-50's own definition), so the new intent's chain
holds the floor the moment its answer exists. (b) T11's trigger computes species-A (list)
targets only, so the species-B ask could never target the input and the
`parameterizes` edge could never land on it. Ratified: T15's two-linked answer queues T11
**targeted at the input component** (the answer's pure-`do-ui` group), and the routed item
outlives trigger sweeps on that answer's authority. Rejected on (a): intake-first
consecutive T2s (pierces DQ-50); an explicit defer choice on T15's menu (sequencing-only
menu surface); doc-aware species-B queueing with two T15 firings (re-narrates the
committed session, doubles the guidance). Rejected on (b): a doc-computed species-B
trigger arm (can fire where no wire is wanted); re-pointing the answer at the read while
mutating the named input (asked and mutated components diverge — no other template does).

**Update 2026-08-17 (DQ-61 — wizard-led intake: the T2 chain-drain re-offer; user review
of replay #21's walkthrough, ratified in conversation):** incorporated. The #21 target was
reachable only if the builder fired "new line of thought" *before* the first intent's
chain drained — an unprompted action whose timing silently decided whether T15's
one-vs-two ask could ever fire; the inherited builder's intake had been a standing visible
"+ Add Requirement" affordance. Ratified: after an answer's chain drains, **T2 re-offers
itself** ("Is there anything else this app should do?") with a **"that's everything"**
exit. The re-offer is queued at the answered T2's chain tail, so depth-first dispatch
drains the chain first and invariant 6 (T15 waits while any T2 is pending) holds grouping
back through it — no new machinery. Sub-rulings: intake, not interruption (the DQ-52
posture governs evolution-event offers only); the exit closes wizard-led intake — later
thoughts require the explicit event again, which survives as a mid-chain interrupt; the
exit is ledger-only (finding 10); an interrupt's pending T2 is that round's continuation
(no double-fire). Rejected: a visible-but-unprompted affordance (timing stays silent);
status quo (one-at-a-time builders silently lose the grouping ask). Engine + replay-script
follow-on pending, tracked in `examples/queue.md`.

**Update 2026-08-17 (DQ-62):** incorporated. T15's late-arrival question gains a **wire
arm** — "keep it separate, and wire it" — offered when the late requirement is one half of
an input/read pair whose other half is already a formed component: it forms the late
requirement's own component and queues T11 (species B) targeted at the input (the DQ-58(b)
route reused; the answer pins the input end, T11's answer picks the read; the counterpart
component is untouched — no realization churn). Fork guidance states the join's cost
(the combined piece lands on the `open` placeholder in practice) against the wire's payoff
(both halves stay framework primitives; the edge is modeled). Rejected: a doc-computed
standing species-B trigger (silent at the join fork — the actual exposure — and carries
the decline-recording convention DQ-58 already rejected) and the status quo (a modeled
edge whose authorability depended on intent order). Declined wires, and pairs formed with
no late-arrival T15 firing, stay OQ-flow-4 repairs.

**Update 2026-08-19 (DQ-60 — the methods layer made forward-authorable; replay #6's three
gaps, ratified in conversation):** incorporated. T16 gains a **bind-existing arm** (prior
methods enumerated alongside "new", mirroring T6 — picking one writes only the edges; forced
by r3/r6 both binding `m-get-places`) and a **`description?` slot** (re-supplied prose; the
schema slot already existed, it was simply unauthorable). Its mutation now writes **both
method edges itself** (2b): the requirement's `methodIds` always, the formed consuming
component's `bindings.methodIds` when present (derived from `bindings.requirementIds` —
`readComponentId` retired from the answer); pre-formation, T15's copy rule lands the
component side as before. Chosen for order-independence over the rejected dispatch fix
(completing invariant 4's blocker list — it repairs only today's ordering and re-breaks on
any late-authored method). And a method's `input` may **not** forward-reference an unmodeled
type (the DQ-52 mirror — the suite must never certify a session no user could have): the
**fifth user event, "revisit a method,"** re-enqueues T16 targeted at the method and fills
only the empty `input` slot (fill-empty-only stated as the boundary; T16 lacks T9's
append-only-by-construction safety). Rejected per gap: `direct`-serving the second read or
deleting descriptions (fixture edits), silent id dedup, compare-stripping descriptions
(DQ-51 widening), dropping one edge (against the DQ-54 line). Unparks replays #6 and #9.

**Update 2026-08-20 (DQ-64 — the attach loop + subset groups; fan-out is their
composition):** incorporated. Forced by replay #8 (the interests calendar): its committed
fixture has one requirement binding all five dated types and fanning out into five
per-kind add-forms — unreachable, since T6 fired only on an empty requirement (one type
per requirement, ever), types are created only through T6, and T15's copy rule gave every
group the union of its requirements' type edges. Two generic moves ratified: **T6
re-offers on the same requirement after every attaching arm** ("does this involve another
thing?", a leading `nothing else` decline ends the loop, ledger-only; every data-bound
requirement pays the one extra beat; the read-serving follow-up now fires once per read,
at the decline, not per attach) — and **a T15 group may narrow its copied `dataTypeIds`**
(subset-only, non-empty, validator-bounded: remove, never add). A requirement may appear
in several groups whose subsets **partition** its type set (cover all, no overlap —
overlap awaits a forcing example); at formation a multi-type requirement gets one
question: one component over all of them (default — the union read's shape) or one per
kind (the fan-out). Rejected: a first-class fan-out construct (the composition covers it;
no new expressive power) and refitting the fixture (its stated point is the fan-out, and
the union read still needs the multi-type attach).

**Update 2026-08-20 (DQ-65, the DQ-64 addendum — a repeat `new` re-runs the modeling
sub-flow):** incorporated. Replay #8's re-script showed the attach loop could accumulate
existing types but create only one NEW type per requirement, ever — the cardinality/naming
questions' per-requirement asked-ledger keys were never cleared, orphaning a second draft.
Ratified as an addendum (the multi-new case is DQ-64's headline — r3 creating its five
dated types): T6's `new` arm re-opens T7/T8 on its requirement (the DQ-53 reopens
mechanism), so each `new` runs the full sub-flow for a fresh type. T6's attach-loop clause
gained one sentence; the ledger mechanics live in the engine docs. Rejected: an explicit
T6→T7 route (needs T7→T8 too; widens the ledger-bypass exemption), per-draft ledger keys
(synthetic targets; loses finding 20's rule), amending DQ-64/the fixture.

**Update 2026-08-27 (DQ-66 — navigation waits for placement and re-asks on growth):**
incorporated. Forced by #22 ("If you like…"), the first driven session: six drill-down
answers (T11) minted six detail views on the spot while the catalog pages a menu needs were
still queued behind six placement questions (T20); the count tripped T10's two-or-more-views
trigger, the DQ-50 chain preference dispatched the chain-tagged T10 ahead of the chainless
placements, and a once-ever question could only be declined or answered over detail pages —
`no-legal-answer`. Ratified: a **seventh ordering invariant** (a queued T10 is ineligible
while any T20 is pending — the first invariant that reaches across the chain preference);
T10's trigger counts **top-level views only** (a view reached only by a `parameterizes` edge
is not top-level, and detail views are left out of the default proposal); T10 **loses its
once-ever ledger key** and re-fires whenever the top-level view set grows, proposing the
**current menu plus the new page** (never the default over all views); a re-answer
**supersedes the nav component whole under the same id**, a **decline leaves the menu
exactly as it is** (`remove` stays an explicit choice), and answers name only existing views;
T19 gains a **third gate item — the unreachable view** (no menu item, page-order entry,
direct link, or parameter edge reaches it, and it is neither landing nor sole view), whose
"link it" arm re-opens T10. The *Two layers* ledger paragraph now keys T10 by the view set it
last fired over; T20 and T11 each carry an interplay sentence; the onboarding diagram's edge
reads "≥2 top-level views, after placement"; OQ-flow-4 records the navigation-revision
sliver. Rejected: a separate "revisit navigation" user event (the re-ask plus the gate cover
every case), forward references in navigation answers (reverses DQ-52/DQ-60; a broken promise
dead-ends at finish), automatic change of the menu (the wizard proposes, the builder answers),
and "decline now, come back later" as the remedy (fair, but no longer needed).

## 2026-08-28 — T16 gains the caller-relative `scope` sub-question (DQ-67)

Forced by #22 ("If you like…"): its defining read — "on a movie's page, the recommendations
written by people I follow" — is an appview aggregation of existing records restricted by the
caller's own `Follow.person` values, and no T16 slot could express the restriction
(`no-legal-answer` at step 273 of the re-driven session; the co-spec's pressure point 1).
Ratified (decisions.md 2026-08-28, DQ-67, option 1 of five trialed): an aggregation may be
**scoped to the caller's own records** and remains an aggregation — the records come back as
their authors wrote them, just fewer of them — so the appview/computed line (DQ-21/DQ-26)
stands. T16's Step 1 gains a **scope** bullet (`select-from-prior`, optional, appview-only):
`{ by: "author" | { field }, in: { dataTypeId, field } }`, asked as the aggregation's one
extra sub-question, unset meaning "from everyone"; like `derivesFrom` it is a pure static
declaration — no `parameterizes` edge, distinct from `input`. Refusals: non-appview `served`;
a forward-referenced, non-caller-owned, or field-less `in`; a `by:{field}` naming no field of
the returned type. The Queues line, the engine-is-implementation line, the `served` bullet,
the intro, and the heading parenthetical were extended to match; the revisit-a-method
paragraph records that the fill stays `input`-only (a scope has no late door until a forcing
example widens it). Rejected: widening `derivesFrom` to appview methods (one slot, two
meanings by species — with or without a rename, the relation would live in prose), calling
the scoped read `computed` (contradicts DQ-26 and empties the A7 axis), prose-only (DQ-44's
dishonest-map rejection applies), and the client-side wire (breaks DQ-23, DQ-46/47, DQ-62,
and the co-spec's only-lens decision). Grammar widenings (negation, several scopes, time
windows) and the caller-kept-vs-communal collection distinction are OQ9.

## 2026-08-29 — T16's scope choices sort under two headers (OQ9(b) lean)

The `scope in: <type>.<field>` select-from-prior set is now offered under two headers —
*Your own collections* (lists each person keeps for themself) and *Shared collections* (an
appview method returns the type, or a read over it was declared aggregated and its method
question is on the floor or still pending — so the six catalogs of #22 sort as shared from
the first method question, not one by one as their methods land). A sort, never a filter: topology alone cannot tell Follow from
Movie (both single-writer), and a public-block-list app makes one type both, so every entry
stays offered — the OQ9(b) lean recorded the same day. Engine: `groups` on the presented
question beside the unchanged flat `choices`; computed option sets now also receive the
pending worklist; T16's `scopeChoiceGroups`; tests. #22 re-driven from its saved 317-step
transcript: floor matched throughout, document byte-identical.


## 2026-08-30 — T16's scope gains the records-themselves form (DQ-68)

The caller-relative `scope` (DQ-67) could only match a *field's values* in a caller-owned
collection; #24's "asks aimed at my requests" — keep Ask records whose `request` reference
points at one of the caller's own Request records — forced OQ9(a)'s first widening. `in` may
now name a collection with **no field**: `{ dataTypeId }` alone means the caller's **records
themselves**, matched by record identity; absence is the marker, no explicit token. Typing rule
(the DQ-60 mirror for references): `by` must then be `{ field }`, and that field of the returned
type must be a `reference` whose `refTarget` is `in.dataTypeId` — `by:"author"` and
non-reference fields are refused. First exercise of `by:{field}`. The choice list gains one
*the records themselves* entry per caller-owned collection, placed before that collection's
fields under the unchanged OQ9(b) two-header sort (confirmed over-inclusive by the same run:
#24's Request sorts under *Shared* — the board's communal pool — while being the right answer).
The heading tag, the intro's scoped-records sentence, and the whole scope bullet were reworded;
the revisit bullet is unchanged (a scope still has no late door). What a scope does **not** say
is now stated in the bullet: nothing relative to the `input` parameter — #24's
supporters-across-a-merge count is not a scope and queued as its own decision (DQ-71). Engine: the
four files copied from `trial/dq68-opt1` commit `129f93b` (`src/types/appspec.ts`,
`src/templates/t16-method.ts`, `src/engine/engine.test.ts`, `docs/replay-authoring.md`).

## 2026-09-04 — The reads refactor, DQ-71 and typed inputs (DQ-69 + DQ-70) propagated together

Three rulings that had deliberately waited for the engine to land all three are now in the
schema and the flow doc. **What forced them.** (1) The reads refactor (ratified 2026-09-01, GO
2026-09-03): a hypothetical Bluesky composer both writes posts into the user's own repo and reads
the timeline from Bluesky's own service — the per-type `topology` value could not say both, and
each workaround lied. (2) DQ-71 (2026-09-03): #24's "supporters of this request, plus of every
request merged into it" is relative to the read's parameter, not to the caller, so no scope could
say it. (3) DQ-69 + DQ-70 (2026-09-04): #25's division feed needed several kinds as one list, a
per-row count, and a *value* ("which division") as its parameter; #24's board accepted the
settings *form* as what drives it and declared no parameter for anything to fill. **What
changed.** Types carry shape and identity only — `topology` is gone. Every read beyond a plain
read of the user's own records is a `reads[]` node: `returns` (one type, or several as one list),
typed `inputs[]` (a record, one value of a fixed-value field, or a fixed list — each with an
optional starting source, `startsFrom`: a singleton's field or a constant), `rowFacet`, `orderBy`,
`from` (self / a set in three forms / the network), `answeredBy` (the client, a contract this spec
declares, or someone else's API), `derived` + `derivesFrom` with a `from` per entry, `scope`
(transplanted unchanged), and `inputFollows` (the parameter-relative follow). `methods[]` keeps
only the procedure door; `methodIds` became `readIds`. The `parameterizes` edge may be
`{ target, input }` — the live source of a typed input, from a do-ui piece only, now enforced;
components and views may declare their own `inputs[]`. The field kinds gain `list-of-reference`,
and T9 offers a reference to the type being edited. In the flow: T6's loop-end follow-up asks
whose records a read shows (self / a set / the network / derived), and silence means the whole
own collection, client-answered; T13 is the set question — a read question, no longer
data-modeling family (the T13-before-T9-enum invariant is retired; six remain, renumbered); T14's
trigger is structural (a written type read beyond self, external contracts exempt, derived returns
and facet types not counting) and emission enforces it; T16 is the read declaration, with four
typed headers, the scope's two and the follow's two role headers; T11 species B names the input it
fills; T15's wire arm refuses a form; T12 and T20 take inputs; the revisit-read door does four
set-when-absent things (add an input, set a starting source, set a follow, reword). Landing
readings propagated as facts: the single `input` slot removed rather than kept as a second
spelling; the object-form edge required wherever the target declares an input; `startsFrom`
singleton-only; the door may set a starting source; a facet's type does not trigger T14. The 18
fixture copies were re-copied from the engine (`../appspec-wizard` main `86886dd`); the
coverage matrix's A7 axis was renamed to the read vocabulary. **Rejected:** keeping `topology`
and splitting same-NSID types per read posture; modeling external APIs as owned methods;
prohibiting literal or deploy-configured member sets; link-following in prose, a twin read, the
backward one-hop form, a fold-at-merge snapshot, a single unlabeled header; a form as a live
source; leaving a default in prose; one read per type; display-side mixing of gathered reads; an
implicit creation-order facet; ordering in prose; the 27-entry candidate list as it was.

**Update 2026-09-24 (Browser UI item 18, deleting an item):** incorporated. **What forced it:**
the UI ruling that deleting an item removes only that item (a requirement also goes with its
last answer) leaves four kinds of dangling reference the gate did not catch. **What changed:**
T19 gains a fourth trigger and clause, *dangling items*: a data type nothing uses; a component
whose data type or requirement is gone; a composite or group whose slot fill is gone; a menu
item, page-order entry or landing pointer naming a gone view. Each offers a repair that re-opens
the authoring step for the missing edge, and remove, in that order. A view slot whose component
is gone is left out on purpose: an empty slot is legal working state with its own dashed note.
**Rejected:** a cascade that takes everything derived from the deleted item; a gate case for the
empty view slot. The choices at each case may be refined when the engine's side is designed
(Browser UI § 3 item 3); the cases are fixed. Record: `notes/decisions.md` 2026-09-24 (evening).

**Update 2026-11-24 (Browser UI § 3 item 8, the ids amendment):** incorporated. **What forced it:**
a person in the browser cannot supply an id, and the engine made none. **What changed:** one
paragraph under *Template structure*: an answer may leave a new item's id out and the engine
makes it; a supplied id is refused if it already appears as an id or a reference. The form is in
`schema/v0.md` § Validity, *Ids*. **Rejected:** the browser session making ids; a per-session
counter; UUIDs. Record: `notes/decisions.md` 2026-11-24 (second).

**Update 2026-11-24 (DQ-72):** incorporated. **What forced it:** an answer that gives a component
an input after a bare `parameterizes` edge already points at it left the edge short of the input
it must name, with no question to put it right. **What changed:** one bullet in T11: the answer
that adds the input is accepted, species B's question is asked again for the edge's source, and
the bare edge is a hole until it is answered. **Rejected:** refusing the answer that adds the
input, which blocks the person. Record: `notes/decisions.md` 2026-11-24 (fourth).

**Update 2026-11-24 (a list's edge to a page):** incorporated. **What forced it:** DQ-72's ruling
left open whether a list's edge to a page must name an input the page declares. **What changed:**
one sentence in T11's drill-down form: the edge to a view is always the bare id. **Rejected:**
letting the edge name a page's input. Record: `notes/decisions.md` 2026-11-24 (fifth).

**Update 2026-11-25 (the wizard's own field names; a multi-type return's component):** the
per-record source field and the edited-since-import flag are named `importedFrom` and
`userEdited` at T17, in place of `_source` and `_userEdited`. T9 gains a bullet: a field name
that agrees with `id`, `importedFrom` or `userEdited` under the name rule is refused. The two
sentences on the component of a read that returns several types now say it carries no
`union` and may be of any realization, in place of "a plain `list`". Record:
`notes/decisions.md`, 2026-11-25 and 2026-11-25 (second).

**Update 2026-11-25 (a checklist's setting):** incorporated. T12's `componentType` bullet now
says what a `checklist` asks for with its realization: `labelField`, `checkedField`, and for an
`enum` field `checkedValue` and `uncheckedValue`. Forced by the read of the flow for what a
skipped question leaves: the schema named no keys, and the examples' `lifecycleField` said
nothing of which value is checked. `lifecycleField` is renamed `checkedField`, the existing
builder's name. Record: `notes/decisions.md`, 2026-11-25 (eighth).

**Update 2026-11-25 (no skip on three questions):** incorporated. T13, T16 when reached from
the whose-records answer, and T11's input-to-read question offer no `skip for now`. Each is
asked only because of an answer the session ledger holds, so its skip would leave no trace in
the document. Record: `notes/decisions.md`, 2026-11-25 (ninth).

**Update 2026-11-26 (the first three questions' words):** incorporated. `## Template structure`
names the words a question on a card has, each given by its template: a title, the question,
an explanation, each choice's label and second line, a label for each part of an answer, and
the button's label when it is not Next. T0 and T1 carry the words of scenario F's two cards
(`mockups/ui-09-question-cards.html`), each choice label against the value it stores, and
lose their _(phrasing TBD)_ marks. T2 carries, for its first asking, a title, a question for
each of `do-led`, `know-led` and `mixed`, and an explanation, each marked _(draft)_ until the
user accepts or rewords it; the re-offer's words are unchanged. Rulings: `builder/ui-spec.md`
§ 1 item 15, § 3 item 2 and § 5 item 5 point 2 (2026-11-25).

**Update 2026-11-26 (the first and third questions, ruled):** incorporated. T0 is answered by
a choice only and has a fourth choice, `no-data`, "It keeps no data". T2's words for its first
asking lose their _(draft)_ marks; T2 gains words for a person starting a new line of thought
("Another thing") and, in place of the unsettled line, for a re-offer ("Anything else", the
exit's label "That's everything"), each with a question per kind of app. Record:
`notes/decisions.md`, 2026-11-26 (third to sixth).

**Update 2026-11-26 (a name in use, for components and reads):** incorporated. T15 and T16
each gain a **Name already in use** bullet with its sentence, "Another component is already
called “<name>”. Choose a different name." and the same for a read. Record:
`notes/decisions.md`, 2026-11-26 (seventh).

**Update 2026-11-26 (an exit's label):** incorporated. "A question's words" in § Template
structure gains the label of an exit, apart from the choices. Record: `notes/decisions.md`,
2026-11-26 (twelfth).

**Update 2026-11-26 (adding another thing):** incorporated. T2's Trigger says a new line of
thought is not offered while a re-offer is waiting, the browser UI withholding the control,
and is the way back in after the exit.
Record: `notes/decisions.md`, 2026-11-26 (thirteenth).

**Update 2026-11-26 (no kind of app set):** incorporated. T2's Prompt says the question takes
the wording for `mixed` when no kind is set. Record: `notes/decisions.md`, 2026-11-26
(fourteenth).

**Update 2026-11-26 (a piece naming no requirement):** incorporated. T3.5's Attach arm says a
piece that names a requirement that does not exist is refused. Record: `notes/decisions.md`,
2026-11-26 (sixteenth).

**Update 2026-11-27 (one list of choices):** incorporated. "A question's words" in § Template
structure says a choice's label is held in one list with its value, the piece of the answer
it settles. Record: `notes/decisions.md`, 2026-11-27 (first to third).

**Update 2026-12-11 (a bare edge to a component is complete):** incorporated. T11's mutation:
an answer that names no input leaves the bare edge, complete whatever inputs the target
declares, and a search box is never asked which input it fills. The bullet "Asked again when
the target gains an input" is gone. Record: `notes/decisions.md`, 2026-12-11.
