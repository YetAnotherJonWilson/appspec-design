# Example #2 — Grocery list (shared between two users)

**Status: blocked** — 2026-05-28. First interview pass run (the differential-over-#1) on 2026-05-27
surfaced five Reds; three are now ratified — **DQ-8 + DQ-12** (topology per data type) and **DQ-9**
(cross-repo identity is a per-data-type `mergeIdentity` slot: `per-record` or `{ sharedKey: field }`;
authored by the two-step T14 template). For #2: `dt-list` carries
`mergeIdentity: { sharedKey: "name" }` (same-named lists merge across users); `dt-item` carries
`"per-record"` (each add is distinct, matching typical shared-shopping UX). Two Reds remain blocking
— **DQ-10** (tombstone modeling), **DQ-11** (merge rule). Committed in `notes/decisions.md`
(2026-05-17). The single-user grocery list (#1), now shared between two known users. Isolates the
**sharing / multi-writer-merge** machinery: #2 minus #1 is exactly the sharing layer.

## Definition (co-spec)

Two people (e.g. a couple) share grocery lists and items. Each writes to their own ATProto
repo; "the list" is reconstructed by **merging both repos** client-side — no appview. A
removal is a **tombstone** record, not a delete (so a merge can't resurrect a removed item).
Fixed, known set of participants → client-side merge suffices (`topology:multi-writer-merge`).
Everything else is #1: add items, multiple named lists, the picker→list views.

## Target coverage

**Drives:** `topology:multi-writer-merge` (the one uncovered topology this example owns).
**Also exercises:** everything #1 does (do, new-lexicon, multi-nav, answer-fanout) — re-used,
not re-counted. **Does NOT cover:** appview (#6/#9), read-appview (#5/#9), know/dataless (#4).

## Where a run will block

Two Reds remain blocking after the 2026-05-28 ratifications:

- **Tombstone modeling (DQ-10).** Removal = a tombstone — separate record type vs. soft-delete
  field vs. event log vs. out-of-scope. BLOCK.
- **Merge rule (DQ-11).** Declared in the spec vs. out-of-scope implementation (meta-pattern).
  BLOCK.

**Resolved (no longer blocking):**

- **~~How the sharing layer enters A′ (DQ-8)~~** — resolved 2026-05-28: topology is a property of
  the data type, set by the closed T13 template; no new requirement type or implication kind
  needed; **no co-spec extension required for #2** (the T13 closed-choice template re-supplies
  the co-spec's sharing intent directly into the per-type value).
- **~~Topology placement (DQ-12)~~** — resolved 2026-05-28 in the same ratification: per-data-type
  wins. Top-level `topology` field dropped.
- **~~Shared-list identity (DQ-9)~~** — resolved 2026-05-28: per-data-type `mergeIdentity` slot
  (`"per-record"` or `{ sharedKey: "<fieldName>" }`), authored by the two-step T14 template (yes/no,
  then field pick). User nominates an existing field; no new field type, no new record type, no
  invite ceremony. DQ-10 and DQ-11 now become smaller decisions (tombstones reference the chosen
  identity; the merge rule operates on records grouped by it).

## Established (run output)

First interview pass — 2026-05-27 — over #1's baseline graph; DQ-8/DQ-12 + DQ-9 ratified 2026-05-28
unblock the topology and identity layers. **DQ-10/DQ-11 remain blocking.**

**Inherited baseline (from #1, complete 2026-05-27).** Re-used in full; not re-derived. The
baseline graph is `examples/apps/01-grocery-list-single-user.appspec.json` — 4 answers
(`a1`/`a2`/`a3`/`a4`), 4 requirements (`r1`/`r2`/`r3`/`r4`), 2 data types (`dt-item` /
`dt-list`), 3 components (`c1` list-picker, `c2` add-item form, `c3` items-on-this-list), 2
views (`v1` picker, `v2` single list), `archetype: do-led`. Under #2 the
answers/requirements/components/views are inherited unchanged; the data types acquire
multi-writer-merge topology and a per-type `mergeIdentity`.

**Sharing-layer differential — what is Green:**

- **`archetype: do-led`** — unchanged; co-spec is still transactional.
- **Per-type topology = `multi-writer-merge`** (DQ-8/DQ-12, 2026-05-28). Both `dt-item` and
  `dt-list` are overridden from `single-writer` to `multi-writer-merge` via T13 — value comes
  from re-supplying the co-spec's "shared between two known users / client-side merge."
- **Per-type `mergeIdentity`** (DQ-9, 2026-05-28). Authored by T14 (two-step).
  - **`dt-list.mergeIdentity = { sharedKey: "name" }`.** T14 step 1: matching field. Step 2:
    pick `name` (the only field). Two users' lists with the same `name` (e.g. both have a
    "Target" list) merge into one shared list. The user-coordination consequence (same-named
    unrelated lists collide) is surfaced as transparency, not gated.
  - **`dt-item.mergeIdentity = "per-record"`.** T14 step 1: never — each user's items stay
    separate. Two users both adding "milk" yields two items in the merged view, matching typical
    shared-shopping UX (you might want two cartons).

**Sharing-layer differential — what is blocked (queued as Reds):**

- **Tombstone records / removal semantics** — no `grocery-item` removal can be modeled until the
  tombstone shape is picked. With DQ-9 settled, DQ-10 narrows to: is a tombstone a marker on the
  identity (rkey for per-record; sharedKey value for sharedKey types) or a separate record kind?
- **Merge rule declaration** — the co-spec asserts "tombstones win" but the spec has no slot for
  it. DQ-11 narrows to: where in the schema does merge-rule intent live (per-type, app-level
  reference, prose, or out-of-scope)?

**Node counts (cumulative — baseline + differential):** 4 answers · 4 requirements · 2 data
types (`topology: multi-writer-merge` and `mergeIdentity` set on both; shapes may extend pending
DQ-10) · 3 components · 2 views.

## Resume here

DQ-8/DQ-12/DQ-9 are resolved. Two remaining Reds — **DQ-10** (tombstone modeling), **DQ-11**
(merge rule) — are the last walls before #2 can reach `complete`. They are coupled: DQ-10's
choice shapes what a tombstone *references* (a per-record rkey or a sharedKey value), and DQ-11's
merge rule operates on records grouped by the chosen identity. Ratify together if possible.

After the user ratifies DQ-10/DQ-11, the completion run will: add tombstone records or fields per
the chosen model, declare the merge rule per the chosen approach, and emit the self-contained
`.appspec.json` true-document (with `topology` and `mergeIdentity` already settled per data
type). #2 is then ready for `complete`.

In parallel, **#3 or #5** are runnable now — neither prereqs on #2.

## Notes for running the interview

- Build #1 to completion first — #2 is defined as the differential over it. **#1 is complete
  (2026-05-27)**; the baseline graph is in `examples/apps/01-grocery-list-single-user.appspec.json`.
- Same interview-helper caveat as #1 (Claude may parse here; the real wizard does not).
- The co-spec gives "two known users, both write to own repos, client-side merge, tombstone
  for removal" as agreed framework intent — it does **not** give any sharing-UX, identity
  handshake, or conflict-resolution UI. Do not invent those (no-invention rule).
