# Example #2 — Grocery list (shared between two users)

**Status: complete** — 2026-05-30; re-classified 2026-05-31 under the four-category refactor
(decisions 2026-05-31). r1/r2/r5/r6 (user-driven writes — add, keep, check-off, remove) are now
`do-data`; r3/r4 (app reads-and-displays) are now `read`. The `.appspec.json` is re-classified
in lockstep. All five Reds from the 2026-05-27 first interview pass are ratified; completion
run done, self-contained AppSpec emitted at
`examples/apps/02-grocery-list-shared.appspec.json`, coverage entered.
**2026-05-28:** **DQ-8 + DQ-12** (topology per data type) and **DQ-9** (cross-repo identity as a
per-data-type `mergeIdentity` slot). **2026-05-30:** **DQ-10 + DQ-11 + OQ-flow-2** (status enum
unifies lifecycle and tombstone — a field of new closed-top type `enum` with `values: [string]`
and optional `tombstoneValue`; the merge rule is implicit). **2026-05-30 (later same day —
subtractive identity, supersedes DQ-13):** `mergeIdentity` collapses to `"per-record" |
"system-id"`; the composite `{ sharedKey: [...] }` shape is dropped. System-id adds an explicit
`id` field on the data type (closed-top `type: "id"`, framework-supplied from the writer's
rkey). Both `dt-item` and `dt-list` are pegged to system-id; app-level UX handles duplicate
detection. **Co-spec extended 2026-05-30** to author the lifecycle intent (check-off, remove)
that the status field actually serves. Committed in `notes/decisions.md` (2026-05-17). The
single-user grocery list (#1), now shared between two known users. Isolates the **sharing /
multi-writer-merge** machinery: #2 minus #1 is exactly the sharing layer plus the lifecycle
states the shared UX needs.

## Definition (co-spec)

Two people (e.g. a couple) share grocery lists and items. Each writes to their own ATProto
repo; "the list" is reconstructed by **merging both repos** client-side — no appview. Fixed,
known set of participants → client-side merge suffices (`topology:multi-writer-merge`).
Everything #1 does — add items, multiple named lists, the picker→list views — and on top of
that, the lifecycle the shared UX needs:

- **Collaboration on the same item.** When user A adds "milk" to *Target*, user B sees that
  item in the merged view and can mark it done or remove it — they're operating on the *same*
  logical item. This is **system-id identity** (subtractive ratification, 2026-05-30): the
  framework assigns an opaque id (sourced from the writer's rkey) on every record's first
  write; subsequent collaborators copy that id forward when updating. Both `grocery-item` and
  `List` carry `mergeIdentity: "system-id"` and an explicit framework-supplied
  `{ name: "id", type: "id", required: true }` field.
- **Same-name distinctness, with app-level duplicate detection.** Because identity is the
  system-id and *not* a content tuple, two users independently typing "milk" produce **two
  distinct items**. The framework no longer silently merges by name. The **app-level UX**
  surfaces "an item named 'milk' already exists in this list — view it, or add another?"
  when a user is about to add a duplicate, and the user decides. Same for lists: two users
  independently creating "Target" yields two distinct lists; merge-view collaboration on
  shared lists works because users see each other's existing lists before authoring their
  own. (UX is open-bottom — supplied by an Inlay component or a community template, not by
  closed-top framework structure.)
- **Check items off.** As the user shops, they want to be able to mark items as done
  (rendered struck-through, still visible). Either user marking "milk" as done conveys
  "we got this" across both repos — the update record carries the same id, merge resolves to
  done.
- **Remove items.** When an item is no longer needed at all, either user can remove it. A
  removal is a **tombstone** — it must survive merge so a still-live record on the other
  repo can't silently resurrect it. (Modeled by a `status` field of type `enum` with
  `values: ["pending", "done", "removed"]` and `tombstoneValue: "removed"` — DQ-10/11,
  2026-05-30. Tombstones aren't a separate record kind: they're a value on the lifecycle
  field. The three states the UX needs — *unchecked*, *strikethrough*, *hidden* — map onto
  this one field.)

List removal is **not** in scope for #2's co-spec: lists are append-only / additive (you can
add a list and rename, but the co-spec doesn't author list removal). `dt-list` therefore has
no tombstoneValue and no `status` field. (It still carries the framework-supplied `id` field
because it is `mergeIdentity: "system-id"`.)

## Target coverage

**Drives:** `topology:multi-writer-merge` (the one uncovered topology this example owns); first
exercise of the **enum** field type with `tombstoneValue` (DQ-10/11, 2026-05-30); first
exercise of **`mergeIdentity: "system-id"`** + the framework-supplied **`id`** field type
(subtractive identity ratification, 2026-05-30).
**Also exercises:** everything #1 does (do-data, read, new-lexicon, multi-nav, answer-fanout) —
re-used, not re-counted. **Does NOT cover:** appview (#6/#9), read-appview (#5/#9), show/dataless (#4),
`mergeIdentity: "per-record"` (none of the slate's current co-specs require it under
`multi-writer-merge`; if no later example surfaces it, the slate grows per `decisions.md`
2026-05-24).

## Where a run will block

No Reds remain blocking. The completion run can proceed end-to-end.

**Resolved (history):**

- **~~How the sharing layer enters A′ (DQ-8)~~** — resolved 2026-05-28: topology is a property of
  the data type, set by the closed T13 template; no new requirement type or implication kind
  needed; **no co-spec extension required for the topology layer itself** (the T13 closed-choice
  template re-supplies the co-spec's sharing intent directly into the per-type value).
- **~~Topology placement (DQ-12)~~** — resolved 2026-05-28 in the same ratification: per-data-type
  wins. Top-level `topology` field dropped.
- **~~Shared-list identity (DQ-9)~~** — resolved 2026-05-28: per-data-type `mergeIdentity` slot.
  Original shape was per-record vs. single-field sharedKey, then composite per DQ-13 (briefly
  promoted same day 2026-05-30), then **collapsed to `"per-record" | "system-id"`** by the
  same-day subtractive identity ratification. Today's #2 uses `system-id` on both data types.
- **~~Tombstone modeling (DQ-10)~~** — resolved 2026-05-30: tombstones are not a separate record
  kind. A data type expresses lifecycle states via a field of new closed-top type `enum` with
  user-supplied `values: [string]`, and the field may carry a `tombstoneValue` — the value that
  wins the merge for its identity group on `multi-writer-merge` types. Subsumes the soft-delete
  Boolean as the 2-value enum case while also expressing the three states #2 needs.
- **~~Merge rule (DQ-11)~~** — resolved 2026-05-30 in the same ratification: implicit from the
  enum field's shape (records grouped by `mergeIdentity`; the tombstoneValue-bearing record wins).
  No separate `mergeRule` slot. Non-tombstone resolutions fall back to topology defaults under
  the meta-pattern (2026-05-24).
- **~~Composite sharedKey (DQ-13)~~** — **superseded** 2026-05-30 (later same day) by the
  subtractive identity ratification. Composite was traded for `mergeIdentity: "per-record" |
  "system-id"` with an explicit `id` field-type; T14 collapses to one closed-choice step;
  app-level UX handles duplicate detection. Composite is dropped from the schema.

## Established (run output)

First interview pass 2026-05-27 surfaced five Reds; DQ-8/DQ-12/DQ-9 ratified 2026-05-28
unblocked topology + identity; DQ-10/DQ-11 (plus the OQ-flow-2 enum extension) and the
subtractive identity ratification (supersedes DQ-13) — all ratified 2026-05-30 — unblocked the
lifecycle layer and finalized the identity shape. **Completion run done 2026-05-30**: no new
Reds surfaced; the self-contained AppSpec is at
`examples/apps/02-grocery-list-shared.appspec.json`.

**Inherited baseline (from #1, complete 2026-05-27).** Re-used in full; not re-derived. The
baseline graph is `examples/apps/01-grocery-list-single-user.appspec.json` — 4 answers
(`a1`/`a2`/`a3`/`a4`), 4 requirements (`r1`/`r2`/`r3`/`r4`), 2 data types (`dt-item` /
`dt-list`), 3 components (`c1` list-picker, `c2` add-item form, `c3` items-on-this-list), 2
views (`v1` picker, `v2` single list), `archetype: do-led`.

**Sharing-layer + lifecycle differential — what the completion run emitted:**

- **`archetype: do-led`** — unchanged; co-spec is still transactional.
- **Per-type topology = `multi-writer-merge`** (DQ-8/DQ-12, 2026-05-28). Both `dt-item` and
  `dt-list` are overridden from `single-writer` via T13 — value re-supplies the co-spec's
  "shared between two known users / client-side merge."
- **Per-type `mergeIdentity: "system-id"`** (subtractive identity ratification, 2026-05-30 —
  supersedes DQ-13's composite shape). Authored by T14 (one-step closed-choice).
  - **`dt-list.mergeIdentity = "system-id"`.** T14: yes, two users collaborate on the same
    list (one user adds items to the shared *Target* list created by the other). Framework
    auto-added `{ name: "id", type: "id", required: true }` to `dt-list.fields[]`. Two users
    independently creating same-named lists produce distinct lists (different ids); app-level
    UX surfaces "a list named 'Target' already exists — collaborate on it, or create your own?"
    as transparency.
  - **`dt-item.mergeIdentity = "system-id"`.** T14: yes, two users collaborate on the same
    item. Framework auto-added `{ name: "id", type: "id", required: true }` to
    `dt-item.fields[]`. The `list` reference field stays at #1's baseline value
    (`required: false`) — list membership is a data-model concern, not an identity-scoping one.
- **New `status` field on `dt-item`** (DQ-10 / DQ-11 / OQ-flow-2 enum, 2026-05-30). Authored by
  T9 with the `enum` sub-flow (T9-enum). `{ name: "status", type: "enum",
  values: ["pending", "done", "removed"], tombstoneValue: "removed", required: true }`. Drives
  the three lifecycle states the shared UX needs: unchecked (`pending`), struck-through (`done`),
  hidden (`removed`). Tombstone semantics are implicit: a `status: removed` record wins under
  merge for its identity group. No `status` field on `dt-list` — list removal isn't in the
  co-spec.
- **Two new answers + requirements** (co-spec extension, 2026-05-30). The completion run laid
  these on top of the inherited baseline:
  - **`a5`**: "As I shop, I want to be able to check items off the list, so I can see what's
    still to get."
  - **`r5`**: `do-data` (re-classified 2026-05-31; was `do`), "check off an item" (binds
    `dt-item`; fulfilled by setting `status` to `done`). T3 → Q1 yes (data) + Q2 user
    (user-driven write) ⇒ `do-data`. T3.5 → keep-as-one. T4 → verb/object from co-spec.
  - **`a6`**: "I want to be able to remove an item I no longer need."
  - **`r6`**: `do-data` (re-classified 2026-05-31; was `do`), "remove an item" (binds
    `dt-item`; fulfilled by setting `status` to `removed`). Same T3 → T3.5 → T4 path as `r5`.
  - **Components for r5/r6 — folded onto `c3`.** T6 binds both to existing `dt-item`. T12
    realizes `c3` as `componentType: "checklist"` (already in DQ-7's closed-top set — no new
    framework vocabulary) with `componentConfig: { labelField: "name", checkedField: "status", checkedValue: "done", uncheckedValue: "pending" }`.
    Both r5 (check off → toggle `status` between `pending`/`done`) and r6 (remove → set
    `status` to the tombstoneValue `removed`) operate on the same `status` field on the same
    `dt-item` records `c3` already shows — natural req-fanin onto one component. `c3.bindings.requirementIds`
    grows to `["r4", "r5", "r6"]`.

**Node counts (after completion run):** 6 answers · 6 requirements · 2 data types
(`topology: multi-writer-merge`, `mergeIdentity: "system-id"`, explicit `id` field on both,
status enum on `dt-item`) · 3 components (`c1` picker unchanged; `c2` add-form unchanged; `c3`
items-list extended to `checklist` with componentConfig and r5/r6 added to its bindings) · 2
views.

## Resume here

Done. Self-contained AppSpec emitted at
`examples/apps/02-grocery-list-shared.appspec.json`. Coverage entered in
`notes/coverage-matrix.md` (drives `topology:multi-writer-merge`; first exercises of
`type: enum` with `tombstoneValue` and `mergeIdentity: "system-id"` with the framework
`id` field; re-uses #1's `do-data`/`read`/`new-lexicon`/`multi-nav`/`answer-fanout` and now
exercises `card:req-fanin` via `c3` binding r4/r5/r6).

Next runnable: **#3 or #5** per `examples/queue.md`'s Slate — neither prereqs on #2.

## Notes for running the interview

- Build #1 to completion first — #2 is defined as the differential over it. **#1 is complete
  (2026-05-27)**; the baseline graph is in `examples/apps/01-grocery-list-single-user.appspec.json`.
- Same interview-helper caveat as #1 (Claude may parse here; the real wizard does not).
- The co-spec gives "two known users, both write to own repos, client-side merge, tombstone
  for removal" as agreed framework intent — it does **not** give any sharing-UX, identity
  handshake, or conflict-resolution UI. Do not invent those (no-invention rule).

## Re-authored 2026-07-03 (DQ-46 / DQ-47 — audit-surfaced)

Same two audit-surfaced defects as #1 (inherited from its base), same ratified fixes
(`decisions.md` 2026-07-03):

- **DQ-46:** c1's heading contentNode moved to its own `show` content component — **c4 "picker
  heading"**, requirement **r7** fanning from a3.
- **DQ-47:** the unbound r2 is bound by the new **c5 "add-list form"** (`form` over `dt-list` —
  here `multi-writer-merge`/`system-id`, so a created List carries the framework `id` field as
  ratified 2026-05-30).

v1 is now `[c4, c1, c5]`. Final graph: 6 answers · 7 requirements · 2 data types · 5 components ·
2 views. No coverage change.
