# Transcription notes — findings from step 1 (types from `schema/v0.md`)

_Started 2026-07-08. The running log of seams the audit-by-implementation pass surfaces.
`schema/v0.md` stays canonical; nothing here changes it — each finding awaits the user's call
(fix the schema, fix the emitted docs, or rule the transcription wrong). None looks like a
construct-level Red; most are mechanical-batch material (the 2026-07-03 audit's category).
Code paths (`src/...`) are paths in the sibling `../appspec-wizard` repo.
**All eight step-1 findings are resolved as of 2026-07-17.**_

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
