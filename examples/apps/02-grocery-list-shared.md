# Example #2 — Grocery list (shared between two users)

**Status: pre-spec** — 2026-05-24. Committed in `notes/decisions.md` (2026-05-17). The
single-user grocery list (#1), now shared between two known users. Isolates the **sharing /
multi-writer-merge** machinery: #2 minus #1 is exactly the sharing layer.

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

## Provisional model sketch — pre-interview, NOT decided

Same data types as #1 (grocery-item, List), plus the sharing layer:

- **Shared-list identity** — both repos must agree on "the same list." A shared list ID, a
  mutual grant, or an invite record? Modeling fork. **PARKED.**
- **Tombstones** — removal = a tombstone. Field/state on the item vs. a separate record type.
  **PARKED.**
- **Merge rule** — last-writer-wins, or union with tombstones winning? **PARKED** (and the
  merge *logic* is implementation, the spec declares the merge intent — meta-pattern).

## Where a run will block

- **Shared-list identity across repos** — how two writers agree on the same list. BLOCK.
- **Tombstone modeling** — record vs. state. BLOCK.
- **Merge rule** — declared intent vs. out-of-scope logic (meta-pattern). BLOCK.
- **Topology placement** — app-level (v0 has it there) vs. per data type, since a shared app may
  mix single-writer + multi-writer data. NOTE.

## Notes for running the interview

- Build #1 to completion first — #2 is defined as the differential over it.
- Same interview-helper caveat as #1 (Claude may parse here; the real wizard does not).
