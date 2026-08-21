# Example #10 — Audience-split profile (owner-view vs visitor-view)

**Status: `complete`** — interview run 2026-06-23, fully Green (no Red). Self-contained AppSpec emitted at
`10-audience-split-profile.appspec.json`; coverage entered. Ticks **`view:multi`** (first exercise — the
one display axis left after #7 closed `origin:inlay`). A targeted **coverage-debt app** whose single job
is to force **`view:multi`** (multiple views, no navigation modeled between them); the chrome
`view:multi-nav` debt remains a separate future app.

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

## Established (run output) — interview run 2026-06-23, all Green

Final graph: **2 answers · 2 requirements · 1 data type · 0 methods · 2 components · 2 views.**
The `view:multi` pair (`v-owner`, `v-public`) carries **no nav edge** between the views (DQ-34 terminal
state) and **no audience marker** (DQ-36 — audience implied by topology + requirement-actor). No Red.

**Archetype (T1):** `mixed` — a write affordance (edit profile = `do-data`) and a read display (show
profile = `read`) both carry real weight.

**Answers (T2):**
- `a1` — "Set up and edit my profile" (the owner authoring intent).
- `a2` — "Display the profile" (the read/display surface, shown to owner and visitor alike).

**Requirements (T3 substrate→actor · T3.5 keep-as-one · T4/T5):**
- `r1` — type `do-data`, from `a1` — "edit my profile". (data: yes; actor: user → `do-data`.) Queues T6.
- `r2` — type `read`, from `a2` — "display the profile". (data: yes; actor: app → `read`.) Queues T6.

**Data type (T6 → data-modeling sub-flow):**
- `dt-profile` "Profile" — **T7** cardinality `singleton` ("a thing you keep several of?" → no; the
  owner's own single profile); **T13** topology `single-writer` ("Who writes this?" → just me, own repo);
  **T17** record origin = manual (co-spec: the user authors their own profile) → `origin` absent;
  **T9** fields (source `new`, authored): `displayName` text (required), `bio` text (required),
  `location` text (optional). Bound by both r1 (write) and r2 (read).

**Components (T15 group · T12 realize):**
- `c-profile-display` — `componentType: "detail"` (origin derived `first-party`) — binds `r2` + `dt-profile`.
  The shared read surface; appears in both views (incidental `card:component-reuse`, #7's axis — not #10's
  point).
- `c-profile-edit` — `componentType: "form"` (origin derived `first-party`) — binds `r1` + `dt-profile`.
  The owner-only edit affordance (a `do-data` write over `single-writer` data is inherently owner-only).

**Views (the `view:multi` pair — no nav edge; T10 nav declined per DQ-34):**
- `v-owner` — `componentIds: [c-profile-display, c-profile-edit]` — holds the owner-only write affordance
  ⇒ **implied** owner-view (DQ-36; no declared audience marker).
- `v-public` — `componentIds: [c-profile-display]` — read-only ⇒ **implied** public/visitor view.

**Honesty guardrail (the #7 lesson) — passed.** Both views are about the **same one profile** (the
owner's own singleton); neither view identifies *which* entity, so there is **no `parameterizes`
selection edge** between them. The split is by *viewer identity*, routed by the runtime (meta-pattern) —
genuinely no-nav `view:multi`, not a drill-down. No framing drift.

**Coverage ticked:** `view:multi` (first), `arch:mixed`, `req:do-data`, `req:read`,
`topology:single-writer`, `data:new-lexicon`, `cardinality:singleton`, `card:component-reuse`
(`c-profile-display` in both views), `card:one-to-one`. `origin:manual` (unmarked default).

**Resume here:** none — #10 is `complete`. The only remaining display-axis debt is chrome
`view:multi-nav` (menu / forward-back across fixed views), which wants its own app.
