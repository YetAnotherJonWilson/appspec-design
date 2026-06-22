# Example #10 — Audience-split profile (owner-view vs visitor-view)

**Status: `pre-spec`** — co-spec drafted 2026-06-21. A targeted **coverage-debt app** whose single job
is to force **`view:multi`** (multiple views, no navigation modeled between them) — the one display axis
left uncovered after #7 closed `origin:inlay` (the chrome `view:multi-nav` debt is a separate app).

**Runs fully Green — both framework questions pre-cleared.** **DQ-34 (2026-06-21):** `view:multi` is a
**legal terminal spec state** — two-or-more views with no edge between them is a complete, self-contained
AppSpec; navigation is an optional overlay, not a completeness requirement. **DQ-36 (2026-06-22):** a
view's **audience** (owner-view vs visitor-view) is **implied** by topology + requirement-actor + the
meta-pattern, **not** a declared construct — so the audience split needs no new schema (see *Where a run
will block* below, now resolved). No Red is anticipated.

## Definition (co-spec)

A personal **profile page** that renders **differently depending on who is viewing it**: its **owner**
sees an editable owner-view; a **visitor** (anyone else) sees a read-only public-view. Single-writer,
own repo. The profile is the user's own data; the public-view is what other repos' users see.

The point: the two views are **selected by viewer identity** (am I the owner, or a visitor?), **not by
any in-app navigation action**. There is no menu, no drill-down, no forward/back between them — neither
view *selects* the other. That is precisely what makes this honest **`view:multi`** rather than a
drill-down or chrome `view:multi-nav`.

## Target coverage

#10's job is the one thing nothing else in the slate covers:

- **`view:multi`** — two views (`v-owner`, `v-public`) with **no modeled navigation** between them,
  selected by viewer identity. The honest no-nav multi-view case.

**Not #10's job (already covered; fine if they fall out, do not contrive):** `card:component-reuse`
(a shared profile-display component will naturally appear in both views — #7 already covers it),
`req:do-data`/`req:read`, `topology:single-writer`, `data:new-lexicon`, `cardinality:singleton`.

**The honesty guardrail (the #7 lesson, DQ-34).** A second view that must identify *which* entity it is
about is a parameterized **drill-down** (`view:multi-nav`), not no-nav. #10 sidesteps the trap by
construction: both views are about the **same one profile** (the owner's own singleton), and the split is
by *viewer role*, not by selecting an entity — so neither view needs a `parameterizes` edge from the
other. If during the run the model finds itself wanting a selection edge between the two views, that is a
signal the framing has drifted into drill-down — stop and reconsider, do not force it.

## Provisional model sketch — pre-interview, NOT decided

- **Data type:** `Profile { displayName: text, bio: text, location: text? }` — `cardinality: singleton`,
  `source: new` (new-lexicon), `topology: single-writer`. The owner's own profile record.
- **Requirements:**
  - r1 `do-data` — "set up / edit my profile" (owner authors the Profile).
  - r2 `read` — "display the profile" (the profile-display, shown in both views).
- **Components:**
  - `c-profile-display` (`componentType: detail` / first-party, binds `dt-profile`) — realizes r2; the
    shared read surface.
  - `c-profile-edit` (`componentType: form` / first-party, binds `dt-profile`) — realizes r1; the
    owner-only edit affordance.
- **Views (the `view:multi` pair, no nav edge between them):**
  - `v-owner` — `componentIds: [c-profile-display, c-profile-edit]` — the owner's editable view.
  - `v-public` — `componentIds: [c-profile-display]` — the read-only visitor view.

`c-profile-display` appearing in both is incidental component-reuse (covered by #7), not #10's point.

## Where a run could have blocked — RESOLVED (DQ-36, 2026-06-22)

- **Audience-gating mechanism — how does the AppSpec express that `v-owner` is for the owner and
  `v-public` is for everyone else? — RESOLVED, no new construct.** Audience is **derived, not declared**:
  `dt-profile` is `single-writer`, so the `do-data` write component (`c-profile-edit`) is inherently
  **owner-only** (a visitor cannot write another's repo). A view holding that write affordance *is* the
  owner-view; a read-only view is public. The runtime routing the right view to the right viewer is
  render/UX (meta-pattern). So the split needs **zero** new schema — no per-view `audience`/`visibility`
  field (rejected as redundant with topology). **#10 therefore reaches `complete` Green with no Red.**
  *(Scope: this holds because the two views differ only by write affordances over shared publicly-readable
  data. Owner-only* readable *private fields would be field-level read visibility — a separate, still-open
  question #10 does not touch.)*

## Notes for running the interview

- Both framework questions are pre-cleared: **DQ-34** (`view:multi` is a complete terminal state — do
  **not** invent a nav edge to "finish" the views) and **DQ-36** (view audience is implied by topology, not
  a declared field — do **not** queue a Red asking how to mark which view is owner-vs-public; there is no
  such construct, by ruling).
- Watch the honesty guardrail: if a view needs to identify *which* entity, it has become a drill-down
  (`view:multi-nav`, already covered) — that would mean #10 failed to exercise `view:multi`. #10 avoids
  this by splitting on *viewer identity*, not an in-app selection edge.
- Expect a **clean Green run**. If anything unexpected surfaces, queue it per block-on-Red — but none is
  anticipated.
