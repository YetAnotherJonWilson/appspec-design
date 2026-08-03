# Transcription notes — findings from the audit-by-implementation passes

_Started 2026-07-08. The running log of seams the audit-by-implementation pass surfaces.
`schema/v0.md` and `notes/wizard-flow.md` stay canonical; nothing here changes them — each
finding awaits the user's call (fix the doc, fix the emitted docs, or rule the transcription
wrong). Code paths (`src/...`) are paths in the sibling `../appspec-wizard` repo.
**All eight step-1 findings are resolved as of 2026-07-17, all ten step-2 findings
(9–18) as of 2026-07-30, and step-3 findings 19 (2026-08-01) and 20 (2026-08-02); the
worklist-ordering decision was ratified as DQ-50 (2026-07-31, addenda 2026-08-01). No
finding is open.**_

## From step 1 (types) — 2026-07-08

1. **`bindings.dataTypeIds` optionality is inconsistent across the three sources.** The schema
   block writes it unmarked (reads as required); the schema's **own inline Example #1** omits it
   on the content component c4; emitted #11 instead emits `"dataTypeIds": []` (and
   `"requirementIds": []` on the nav component). Transcribed as **optional**. Wants one ruling:
   mark it `?` in the schema block, and pick one emission convention for empty binding arrays
   (omit vs. `[]`) — the stated absent-=-empty convention covers only top-level
   `methods`/`widgets`.
   **RESOLVED 2026-07-11** (`decisions.md`): both binding arrays optional; emitters omit empty
   arrays, loaders treat `[]` as absent. Six documents normalized (the finding under-counted —
   #6/#9/#12/#13/#20 also carried empties, not just #11). Types updated (`requirementIds?`).
2. **Top-level `dataTypes` is omitted by dataless emitted docs** (#11 has no `dataTypes` key),
   but the ratified absent-=-empty convention (2026-07-03) names only `methods` and `widgets`.
   Transcribed as optional. Mechanical fix: have the convention name `dataTypes` too (or emit
   `[]` there — but the docs already chose omission).
   **RESOLVED 2026-07-11**: `dataTypes` joins the convention; stated document-wide in the new
   Document-conventions preamble in `schema/v0.md`.
3. **Emitted docs carry `"//"`-prefixed annotation keys** (`"//topology"`, `"//origin"`, a
   top-level `"//"`, …) — rationale comments. Nothing in `schema/v0.md` mentions the
   convention. Consequences: (a) loaders must strip `//`-keys before validation; (b) the replay
   harness cannot target byte-equality — hand-authored rationale is not reproducible by an
   engine; compare **structurally, after stripping annotations** (and key order must not
   matter). The impl README's plan reflects this.
   **RESOLVED 2026-07-11**: the convention is now documented in `schema/v0.md` (non-normative
   annotations; strip before validation; comparison structural, key order insignificant).
4. **The procedure branch is transcribed on faith** (the known open door — no example has ever
   authored one). Encoded per prose: `input` required ("procedures (always)"), `output`
   optional. Marked in the types; a forcing example will pressure-test it.
   **RESOLVED 2026-07-17**: deferred to that future forcing example — already tracked in
   `examples/queue.md` (*Next up*: procedure `output`). No action now.
5. **Sub-object field kinds (object-list) are under-specified.** DQ-15's prose allows "scalar /
   reference / enum / blob" in a sub-object — written before `external-id` / `provenance` /
   `record-snapshot` / `id` existed. Transcribed **permissively** (any field kind except a
   nested object-list). Wants a ruling: does the one-level cap exclude just object-list, or
   also the later kinds?
   **RESOLVED 2026-07-12** (`decisions.md`): defined by reference to T9's menu minus
   `a list of …` — external-id joins; id/provenance/record-snapshot excluded (record-level
   machinery, never T9-selectable). The permissive transcription was narrowed (`SubField`
   now also excludes the three reserved/derived kinds); typecheck clean.
6. **Per-branch nav requiredness is an interpretation.** The schema block flattens the three
   chrome branches, so `items` / `pageOrder` / `links` are each written `?`; the types make
   each **required within its branch** (a menu without items is nothing). Believed faithful to
   DQ-37's intent; noting it since the block doesn't literally say it.
   **RESOLVED 2026-07-17** (`decisions.md`): interpretation ratified — the `?` marks are
   branch-scoped, not omittable within the chosen branch; now stated in the schema's nav block.
7. **Content-node requiredness is an interpretation.** `text` required on the five text kinds,
   `src` required on image / external-media, `mediaKind` required on external-media — the block
   writes these as annotated-optional because the shape is flattened. Same category as (6).
   **RESOLVED 2026-07-17** (`decisions.md`): same ratification — kind-scoped, required within
   the kinds that use them; now stated in the schema's contentNodes block.
8. **Constraints the type system can't carry** are enumerated in the header of
   `src/types/appspec.ts` (exactly-one realization, mergeIdentity-iff-topology, DQ-45
   must-match, DQ-37 view-membership, DQ-31 renderBy, tombstone-in-values, reserved-field
   auto-adds, DQ-47/48/49 gate clauses). They become the **step-3 validator's checklist** —
   none is lost, just deferred to runtime checks.
   **RESOLVED 2026-07-17**: closed as noted — the checklist lives in the types-file header and
   feeds the step-3 validator; nothing to change.

## From step 2 (template catalog from `notes/wizard-flow.md`) — 2026-07-18

_The catalog: `src/templates/` — one module per template (26: T0–T20 incl. T3.5 and the four
T9 sub-templates), each carrying the flow doc's six declared parts (trigger as a computable
predicate, prompt, response mode, option set, mutation, queues), plus shared infrastructure
in `src/templates/support.ts`. Step 2's done-when is met: `npm run typecheck` clean, and
`npm test` evaluates every trigger against the 17 emitted AppSpecs (copied to `fixtures/` as
frozen snapshots — pulled forward from step 3, since the done-when needs them) with the
gate-clean invariants holding on all of them. The transcription forced two shared notions the
docs imply but the schema doesn't carry — a `WorkingAppSpec` (the in-progress document, with
late-filled slots optional) and a `SessionState` (interview state with no document slot) —
and surfaced findings 9–18 below. The one construct-level item, worklist ordering, is queued
as **DQ-50**; the rest await triage like the step-1 batch._

9. **The requirement→dataType attachment has no document slot before components exist.**
   The schema's own template-mutation ledger lands T6's binding on
   `components[].bindings.dataTypeIds` — but components are only formed later, at T15. The
   transcription holds the edge in session state (`dataAttachments`; likewise
   `methodAttachments` for T16's step-2 binding when the consuming read component isn't
   formed yet) and T15 materializes it into the formed component's bindings. No schema
   change implied; the flow could state where the attachment lives between T6 and T15.
   **RESOLVED 2026-07-22** (`decisions.md`): the requirement carries the edge permanently —
   `requirements[].dataTypeIds?`/`methodIds?` (methods symmetric), written at T6/T8/T16,
   copied by T15 onto the formed component's bindings; the session maps dissolved. Restores
   the inherited wizard's primary edge; schema + flow + catalog + all 17 fixtures updated.
10. **Several triggers need an asked/answered ledger the document cannot carry.** Some
    outcomes leave no document trace, so "not yet asked" vs "asked — declined / took the
    default" is not computable from the document: T3 (an answer-zero answer vs one merely
    unclassified), T4/T5 (description confirmed — T3.5 already pre-filled it), T10 (the
    declined default menu — the legal DQ-34 `view:multi` outcome), T11 species A
    ("nothing"), T17 (the manual default). T2's "new line of thought" firing is likewise a
    user event, not graph state. Transcribed as `SessionState.asked`; the step-3 engine owns
    its lifecycle.
    **RESOLVED 2026-07-23** (`decisions.md`): Option A — the ledger is session state by
    design, never a document slot (working or emitted); the step-3 engine persists
    `SessionState` alongside the working document. A document loaded without its session
    re-asks the declined questions — accepted graceful degradation. The transcription's
    shape stands unchanged; flow two-layers section + `support.ts` comments state the rule.
    Finding 11 (accepted-open — completion judgment depends on it) stays a separate triage.
11. **An open realization's accepted-as-terminal state (and its description) have no
    document slot.** T12's block-or-accept confirm decides whether `componentType:"open"`
    blocks completion or is accepted terminal (the #3 `c-timer` case) — but the emitted
    document looks identical either way, so the completion predicate cannot be evaluated
    from a loaded doc. The user's description of the uncovered kind also has no slot
    (emitted docs fold it into the component's `name`). Transcribed as session state
    (`acceptedOpen`); wants a ruling — record acceptance in the document, or accept that
    completion is session-relative.
    **RESOLVED 2026-07-25** (`decisions.md`): both halves are document slots on the
    component — `acceptedAsTerminal?: true` (absent = blocking hole; completion permits an
    open component iff marked — the component-layer twin of DQ-47's
    `realization:"implicit"`) and `openDescription` (required with `componentType:"open"`;
    `name` returns to a short label). The DQ-47 precedent governs, not finding 10's:
    blocking-by-default + sign-off-unblocks ⇒ document mark. `SessionState.acceptedOpen`
    dissolved; schema + flow + catalog + the 13 open components across 9 fixtures updated
    in both repos.
12. **T4/T5's prose queues bypass T15.** Both say the non-data branch queues "T12
    (component-realization) directly", but T15 (component formation, added 2026-06-07,
    postdating that prose) must run first, and the onboarding diagram routes do-ui/show
    through T15. Transcribed per the diagram; the two queue lines in the flow doc want
    updating.
    **RESOLVED 2026-07-26**: transcription ratified — the two Queues lines (T4 `do-ui`, T5
    `show`) now route through T15 (component formation) before T12, matching the onboarding
    diagram. Doc-only fix; catalog and diagram already agreed.
13. **T16 is unreachable — no step elicits its routing.** Its trigger defers to T6
    ("reached from T6 when the read's source is an aggregation across many writers or a
    derivation"), but T6's option set (existing / new / already-on-network / skip) has no
    such branch. Transcribed `queuedOnly` (explicit driver routing); the DQ-48 category — a
    producing-template gap, likely a T6 option or follow-up.
    **RESOLVED 2026-07-26** (`decisions.md`): a **read-serving follow-up** on T6, asked for
    every read after the type question — direct / gathered across everyone (→ T16 appview) /
    worked out by the app (→ T16 computed). Composes with the type question (`dataTypeIds`
    from T6 + `methodIds` from T16, the #6/#9 fixture shape); #5-style external reads answer
    direct. A fifth menu option rejected (serving is orthogonal to which thing). Flow +
    catalog updated; T16 stays trigger-empty (`queuedOnly`) with a real route in.
14. **T17's trigger is co-spec-driven, which a product doesn't have.** The flow fires T17
    only "when the co-spec says this owned type's records come from a non-manual source"
    ("the common case never reaches T17") — yet its own option set carries the manual
    default "I add them myself". Without a co-spec the engine must either ask every owned
    type (transcribed — the manual default answers it away, one extra question for the
    common case) or have no path to non-manual origins. Wants a ruling on which is intended.
    **RESOLVED 2026-07-27** (`decisions.md`): ask every owned type — T13 queues T17 for each
    `source:"new"` type; the manual default answers it away in one step (the posture finding 13
    reused; a gating heuristic would be barred inference). Ratifies the transcription as-is;
    doc-only fix to T13's Queues line and T17's trigger.
15. **Existing-lexicon types' `cardinality` has no eliciting step.** T6's
    already-on-network branch skips the whole data-modeling sub-flow (T7–T9), yet emitted #5
    carries `cardinality:"collection"` — nothing asks it. (Topology is fine: T13 still fires
    and `read-appview` is the expected answer.) Transcribed with `cardinality` left unset on
    the working type — visible as a hole rather than silently defaulted.
    **RESOLVED 2026-07-27** (`decisions.md`): T12 snapshots it from the consulted lexicon,
    alongside the DQ-19 field projection — the record-key scheme decides (`literal:self` ⇒
    singleton, else collection), write-once on the first binding. Never asked: the published
    lexicon owns the shape (the reason T9 is skipped), so the wizard reads the fact rather
    than asking the user to state someone else's. Schema comment + flow T6/T12 + catalog
    (`LexiconFieldPick.cardinality`, T12 mutation) updated; no shape or fixture change
    (#5/#9 already carry `collection`).
16. **T3's two-question elicitation understates two of its own exits.** (a) Answer-zero: an
    answer may classify to nothing, but neither structural question offers that exit —
    transcribed as an explicit variant. (b) Fan-out: a read+UI intent classifies into TWO
    cells, but T3.5's mutation says "type from T3" (singular) — transcribed as per-piece
    types defaulting to the classification cells in order. Both want doc wording.
    **RESOLVED 2026-07-28** (`decisions.md`): both exits become stated escape choices offered
    alongside the two questions — "neither — record it and move on" (answer-zero) and "both —
    this reads data and has me act on it" (fan-out, classifying into read then do-ui, in that
    order). T3.5's mutation line now reads per-requirement types defaulting to the
    classification cells in order. Flow T3/T3.5 + update log; the catalog already accepted
    both answer variants, so only the both choice joined its offered list — no behavior change.
17. **T9 never elicits a field's `required` flag.** The interaction principles name
    optionality as structural guidance, and every emitted field carries `required` — but
    T9's steps elicit only name → type. Carried in the answer shape pending a ruling on
    where it is asked.
    **RESOLVED 2026-07-21** (`decisions.md`): a third elicitation beat in T9 — name → type →
    required-or-optional (`closed-choice`, per field). Flow T9 + the catalog prompt updated;
    the answer shape already carried the flag, so no shape change. Applies inside T9-object's
    recursion by construction (the finding-5 by-reference ruling).
18. **T18's inbox/resolver components bind requirements nobody authors.** Fixture #18 binds
    them to ordinary requirements (r4/r5), but T18's mutation list creates the type and the
    two components without saying whether those requirements are auto-derived or authored
    through T2/T3. Transcribed as driver-supplied requirement ids; wants the flow to say.
    **RESOLVED 2026-07-30** (`decisions.md`): T18 creates the two requirement nodes itself,
    pre-filled and user-confirmed — the construct's shape is the framework's (DQ-43); only
    the wording is the user's (attributive type-name templates, no guessed plurals). Their
    answerIds point at the answers behind the re-syncing type (the ask-user choice at T17 is
    the intent declaration); dataTypeIds at the proposed-update type. Flow T18 + update log;
    catalog mutation now pushes the nodes (ids + confirmed descriptions in the answer shape);
    fixture #18's r4/r5 re-narrated as T18-derived — no fixture-data or schema change.

## From step 3 (engine shell) — 2026-08-01

_The engine shell (`src/engine/engine.ts`, milestone 2): the ask/answer loop over the
catalog, with the worklist kept in sync after every mutation — the answered template's
declared queue list first (in declared order), then a full trigger sweep, with a stale-item
removal pass and the DQ-50 provenance tags assigned by transitive descent. Building that
sync surfaced one finding, confirmed by the engine's own tests before any fixture replay._

19. **The ratified within-chain order lets early-queued questions interrupt the
    data-modeling sub-flow.** Plain story first: when the user says an intent involves a
    *new* kind of data, the wizard walks a short fixed sequence — "do you keep several?"
    (T7), "what's it called?" (T8), then its fields (T9) and who-writes-it (T13) — and the
    flow doc itself calls this sub-flow "sequential enough to draw as a flowchart." But the
    worklist queues every implied question the moment the graph implies it, so questions
    about *sibling* requirements get queued (and seated) **earlier** than the sub-flow's own
    steps — and the DQ-50 addendum's within-chain rule ("first queued, first asked") then
    dispatches those older items at the sub-flow's seams. Three faces, all reproduced by the
    engine tests (`src/engine/engine.test.ts`, the "literal ratified order" test):
    (a) after one requirement's T6 answer opens the new-type draft, the interview jumps to a
    sibling requirement's older T6 (attach-data) question before asking the draft's T7 —
    and if that sibling also answered "new", it would overwrite the one-at-a-time draft slot;
    (b) ordering invariant 4 ("a pending T6 defers T15 component formation") stops holding
    the moment the last T6 is *dispatched*, so T15 forms the requirement's component while
    the draft type is still unnamed — invariant 4's letter covers pending T6 items, not the
    open draft window it was meant to protect (its own gloss says "T15 after its
    requirements' T6 **attachments**", and the attachment isn't written until T8);
    (c) a formed component's realization question (T12, queued at T15 time) dispatches
    before the type's own field/topology questions (queued later, at T8 time).
    None of this deadlocks and the emitted document may even come out right — but the
    *order* contradicts every hand-simulated run's narrated flow, so replay (milestone 4)
    is expected to fail on it at the first data-modeling fixture. Per the standing honesty
    line the engine implements the ratified letter and the tests pin the literal behavior,
    with this finding as the marker — nothing was silently reordered. Wants a ruling — the
    shape of the candidates: extend invariant 4 to the whole data-modeling window (defer
    T15 *and* sibling T6s while a draft type or its unfinished T9/T13 work is live), or a
    general "an open sub-flow holds the floor" dispatch rule (the sub-flow's queued items
    dispatch before older non-sub-flow items in the same chain), or accept the literal
    order and re-narrate. The choice is DQ-50-addendum territory (an engine/flow rule, no
    schema construct).
    **RESOLVED 2026-08-01** (`decisions.md`, DQ-50 addendum 2): a **fifth ordering
    invariant** — the data-modeling sub-flow holds the floor within its chain: while any
    family invocation (T7, T8, T9 + its four sub-templates, T13, T14, T17, T18) is pending
    in a chain, that chain's non-family invocations defer; the family's interior keeps
    queued order under invariants 2 and 3 (topology inside the field loop stays
    sanctioned). Fixes all three faces and makes the draft-slot overwrite structurally
    impossible. Rejected: within-chain recursive depth-first (reorders beyond the evidence
    — sibling definitions no longer back-to-back, topology pushed after the whole field
    loop, invariant 3 dead letter — and buys no future-proofing: the plausible analogs,
    composite slot-filling and object-list sub-fields, are single-invocation today) and
    accept-and-re-narrate (the overwrite is an illegal state). Flow *Two layers* + update
    log; `worklist.ts` implements the floor (family set + one deferral clause) with four
    new unit tests; the engine's full-chain test re-asserted over the ruled order;
    typecheck + all 87 tests clean.

## From step 3 (replay harness, milestone 4 — fixture #1) — 2026-08-02

_Milestone 4 reconstructs the grocery-list session as an answer script
(`src/engine/replay-01.test.ts`) and replays it through the real engine. The script runs
start-to-finish and every node it produces matches its fixture twin; full structural
equality is blocked on two queued decisions (DQ-51, DQ-52 — see `notes/decisions-queue.md`),
not on any engine defect. One mechanical seam surfaced and was fixed in place:_

20. **The asked ledger's key under-identifies the new-type draft questions (T7/T8) —
    the second new data type's cardinality question never fires.** Plain story: when the
    user's first intent needs a new kind of data, the wizard asks "is this a thing you keep
    several of?" (T7) and "what should we call it?" (T8). Those two questions are asked
    about the *prospective* type — the type node doesn't exist yet — so their trigger hits
    carried no target, and the once-asked ledger recorded them as bare `T7:` / `T8:`. When a
    *later* intent needs a second new type (the grocery list's `List`, right after `grocery-item`),
    the trigger sweep finds `T7:` already in the ledger and filters the hit — the draft sits
    forever unfinished and the interview walks on without it. The ledger exists to stop
    *declined* questions from re-firing; here it swallowed a *different* question that
    happened to share a key. **Fixed in the catalog (same day):** T7/T8 trigger hits now
    carry the routing requirement's id as their target (the draft's `forRequirementId` —
    the only stable id the draft has), so each draft's questions get their own ledger
    identity. No schema or flow-doc change — the flow never speaks of invocation identity;
    this is the transcription's own bookkeeping. Engine full-chain test updated to the
    targeted form; typecheck + all 100 tests clean.
