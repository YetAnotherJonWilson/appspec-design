# Example #7 — Habit tracker (community-template component)

**Status: `complete`** — co-spec agreed 2026-05-24; **DQ-1 ratified 2026-06-16 → NARROW** and
**DQ-33 ratified 2026-06-16** (`decisions.md` 2026-06-16). #7 isolates **community-template
provenance on a DISPLAY component** (the streak calendar) — the A3 display-half, now closed by
DQ-33 (NSID-thin resolved-instance + provenance, definition not inlined; local streak derivation
component-internal) — plus the newly-covered **`card:component-reuse`** axis. (`view:multi` was the
third intended axis but the per-habit view re-modeled as a **drill-down** 2026-06-16 — coherence
requires the habit be selected — so #7 exercises `view:multi-nav` drill-down instead and `view:multi`
stays debt.) See *Established (run output)* below for the full graph.

## Definition (co-spec draft)

A personal habit tracker. The user defines habits, logs daily check-ins, and sees streaks. The
**streak calendar** is a **community-contributed template component** (someone published a
"streak-calendar"; this app instantiates it with params). Single-writer, own repo.

## Target coverage (NARROWED — DQ-1, 2026-06-16)

#7's job after the narrowing is **what nothing else in the slate covers**:

- **Community-template provenance on a *display component*.** The streak-calendar is instantiated
  from a community template, carrying `component.provenance` (template NSID + version + params).
  This is distinct from #9's provenance, which sits on a *method/engine* (DQ-26) — #7 exercises the
  **display-component** location. This forces the **A3 question** (below).
- **`card:component-reuse`** — still uncovered slate-wide (the matrix is explicit that #9 *considered
  but does not* exercise it). A header/nav component reused across the two views.
- **`view:multi`** — still uncovered (distinct from the drill-down `view:multi-nav` #1/#3/#6 cover).

**No longer #7's job (covered elsewhere — do NOT manufacture):** `card:req-fanin` (#2/#3/#5/#6/#8/#9),
`card:req-fanout` (#8), and the committed combo `origin:community-template + card:req-fanin` (#9). If
these fall out of the app naturally, fine — but they are not the reason #7 runs and must not be
contrived to hit them.

**Does NOT cover:** topology beyond single-writer, show/dataless, read-appview, computation.

## Overload flag — RESOLVED (DQ-1, 2026-06-16: NARROW)

The original draft stacked four cardinality values + provenance — the contrived-cramming the matrix
warns against. With #8/#9 now `complete`, the criterion ("confirm #9's cardinality coverage first")
is met: req-fanin + req-fanout + the committed combo are covered elsewhere, so **narrow** was chosen
over keep-as-one (cramming) and split (overkill — a tenth app for now-covered cardinalities). See
`decisions.md` 2026-06-16. The A3 modeling question is **not** resolved by this — it stays a BLOCK
the run is expected to surface.

## Provisional model sketch — pre-interview, NOT decided

- **Data types:** `Habit { name: text }`, `CheckIn { habit: → Habit, date: date }`. new-lexicon.
- **Components:** the **streak-calendar** (community-template, with provenance) — the fan-in
  component; a habit list; an add-habit form (the fan-out pair).
- **Provenance (A3 open question):** does the spec capture the template *definition* or only the
  resolved instance + provenance (NSID + version + params)? **PARKED.**
- **Views:** a habits overview, a per-habit view (`view:multi`, component-reuse across them).

## Where a run will block

- **A3 — template definition vs. resolved instance + provenance.** The core community-template
  question, and now #7's primary job. Does the document capture the streak-calendar template's
  *definition*, or only the resolved instance + `provenance` (NSID + version + params)? **BLOCK** —
  the run is expected to queue this Red. (The *engine-location* half of A3 was settled by #9/DQ-26 —
  origin/provenance on a method; this is the *display-component template* half, still open.)
- **Overload split** — RESOLVED (DQ-1, narrow). Not a run block.
- **Computed streak?** — "streak" is a derived count over CheckIns; if the template computes it,
  that's an OQ5/method touch. OQ5 is now CLOSED (#9/DQ-26: `served:"computed"` + engine on the
  method), so this likely resolves Green rather than blocking — but flag it if the streak's
  derivation shape is non-obvious. NOTE.

## Notes for running the interview

- DQ-1 is settled (narrow). Run the flow over the **narrowed** target coverage above: drive the
  community-template display-component provenance + A3 question, `card:component-reuse`, and
  `view:multi`; do not contrive req-fanin/req-fanout.
- Expect to **block on A3** (template definition vs. resolved instance) — that is a valid, valuable
  outcome; queue it with full context, do not pick a lean.

## Established (run output) — interview run 2026-06-16, COMPLETED 2026-06-16 (DQ-33 ratified)

**Status: `complete`.** First run (2026-06-16) built the Green graph and blocked on **DQ-33**
(A3 — the streak-calendar display-component template question, with the streak-derivation shape
entangled). **DQ-33 ratified** (`decisions.md` 2026-06-16): the one blocked branch (a3 → r3 →
`c-streak-calendar`, and `v-per-habit`'s substantive content) is now laid to a leaf. The graph
below is the full self-contained true-document. No open Red.

### Answers (T1/T2) — verbatim intent from the narrowed co-spec

- **archetype** = `do-led` (T1). Primary value is the action — defining habits + logging daily
  check-ins (transactional). Green: co-spec-determined ("The user defines habits, logs daily
  check-ins").
- **a1** — "The user defines habits."
- **a2** — "The user logs daily check-ins."
- **a3** — "The user sees streaks." *(the streak calendar — a community-contributed template
  component.)* — **drives the A3 BLOCK (DQ-33).**
- **a4** — "A header is shown across the views." *(the header/nav reused across the habits
  overview and the per-habit view — the `card:component-reuse` driver.)*

### Requirements (T3 → T3.5 → T4/T5)

- **r1** — `do-data`, from a1 — "define habits." T3: data behind it? yes (Habit records, CRUD);
  actor? user → `do-data`. Green.
- **r2** — `do-data`, from a2 — "log daily check-ins." yes/user → `do-data`. Green.
- **r3** — `read`, from a3 — "see streaks." app displays data derived over check-ins → `read`.
  The **component** that fulfils r3 is the community-template streak-calendar (`c-streak-calendar`).
  Green (DQ-33 ratified): a `read` component binding `dt-checkin` (+ `dt-habit`), realized by an
  `inlayComponentRef` to a community streak-calendar template (`origin: community-template` +
  `provenance`); the streak count is derived component-internally (no method, `served` unset).
- **r4** — `show`, from a4 — "show a header across the views." dataless non-data content, app-
  displayed → `show`. Green. (This is the reused component.)
- **r5** — `read`, from a1 (fan-out at T3.5; the user sees the habits they define) — "see my
  habits." app reads/displays Habit collection → `read`. Green. *(Grounded: "defines habits"
  implies seeing them; kept minimal — `card:answer-fanout` on a1, not contrived.)*

### Data types (T6 → T7/T8/T9 → T13)

- **dt-habit** — name `Habit`, `cardinality: collection` (T7 — keep several), `source: new`
  (new-lexicon), `topology: single-writer` (T13 — co-spec "Single-writer, own repo").
  fields: `{ name: text, required: true }` (T9). Green.
- **dt-checkin** — name `CheckIn`, `cardinality: collection`, `source: new`, `topology:
  single-writer`. fields: `{ habit: reference → dt-habit, required: true }`, `{ date: date,
  required: true }` (T9). Green.

  *(No streak data type. A streak is a derived count over CheckIns, present in no source record —
  it is NOT modeled as a stored field, and (DQ-33) it is NOT a `methods[]` node either: it is
  derived **component-internally for display** by `c-streak-calendar` (a local single-user count
  over the user's own `dt-checkin`s, `served` unset — distinct from DQ-26's server-side
  `served:"computed"`).)*

### Components (T15 → T12)

- **c-habit-list** — realizes **r5**, `componentType: "list"` → `origin: first-party` (derived),
  binds `dt-habit`. Green.
- **c-header** — realizes **r4**, `contentNodes: [{ type: heading, text: <app header> }]` →
  `origin: first-party` (derived). The **reused** component — placed in BOTH views below
  (`card:component-reuse`). Green.
- **c-checkin-form** — realizes **r2**, `componentType: "form"` → `origin: first-party`, binds
  `dt-checkin`. Green.
- **c-streak-calendar** — realizes **r3**, the **community-template DISPLAY component** (DQ-33).
  A `read` component, **binds `dt-checkin`** (the check-ins the streak is computed over) **+
  `dt-habit`** (to label/scope per habit). Realized by an **`inlayComponentRef`** to the community
  streak-calendar template → derived **`origin: "community-template"`**. Stores the ref +
  **`provenance` and nothing more** (NSID-thin resolved-instance; the template *definition* is NOT
  inlined — resolves from the NSID at authoring, the DQ-19 parallel):

  ```
  c-streak-calendar:
    componentType: (none — open-bottom realization)
    inlayComponentRef: "at://did:plc:templatehub/community.appspec.template/streak-calendar"
    origin: "community-template"
    provenance:
      templateNsid: "community.streakcalendar.display"
      version: "1.2.0"
      params: { dateField: "date", groupBy: "habit", weekStart: "monday" }
    bindings:
      dataTypeIds: [dt-checkin, dt-habit]
    requirementIds: [r3]
  ```

  The **streak count is component-internal** (DQ-33): no streak data type, **no `methods[]`
  node**, **`served` unset** — the template derives the streak over its bound `dt-checkin`s
  internally for display (implementation, meta-pattern; DQ-26's `served:"computed"` is
  server-side / cross-repo only, not this local single-user count). Green.

### Views (`view:multi-nav` — drill-down from the habit list to the per-habit view)

**Re-modeled 2026-06-16 (user ratification).** The first completion run modeled `v-per-habit` with
*no navigation* and a static `scope:"single-habit"` template param — but that param never says *which*
habit, so the view was not a self-contained true-document. The coherent model: the per-habit view is a
**drill-down** — selecting a habit in `c-habit-list` opens `v-per-habit` parameterized by that habit.
This is **`view:multi-nav` (drill-down)**, not `view:multi`; `view:multi` is therefore **not** covered
by #7 (it returns to debt).

- **v-habits-overview** — `componentIds: [c-header, c-habit-list, c-streak-calendar]`. The
  all-habits overview: the header, the habit list, and the streak-calendar across all habits
  (`groupBy: "habit"`). `c-habit-list` carries a **`parameterizes` view-target edge → v-per-habit**
  (DQ-24 drill-down): selecting a habit opens its per-habit view, parameterized by the selected habit.
- **v-per-habit** — `componentIds: [c-header, c-streak-calendar-one]`. The per-habit view: the
  reused header + a streak-calendar instance for **the selected habit** (supplied by the
  `parameterizes` edge — this is *which* habit).

  - **c-streak-calendar-one** — a **second instance** of the same community streak-calendar
    template, showing one habit's streak. Same realization as `c-streak-calendar` (same
    `inlayComponentRef` / `templateNsid` / `version`, `origin: community-template`, binds
    `dt-checkin` + `dt-habit`, streak derived component-internally), differing in its
    `provenance.params` — `{ dateField: "date", weekStart: "monday" }` — and **parameterized by the
    selected habit via the drill-down edge** (no static `scope` param; the habit identity flows in
    through `parameterizes`, the #6 `c-place-detail` pattern). Also realizes **r3** (the "see streaks"
    requirement, per-habit framing). Green.

  *(Both streak-calendar instances bind `r3`. That is a natural fallout — the same "see streaks"
  requirement is shown all-habits and per-habit — NOT a contrived `card:req-fanout` (which #8
  carries); it is not counted toward #7's coverage.)*

  **`card:component-reuse`:** `c-header` appears in both views' `componentIds` — one component in
  multiple views. Green and exercised. *(NB: the two streak-calendar nodes are distinct instances
  of the same template, not one component reused — the reuse axis is carried by `c-header`.)*

  **`view:multi-nav` (drill-down):** `c-habit-list` → `v-per-habit` via the `parameterizes`
  view-target edge, parameterized by the selected habit (DQ-24, the #6 pattern). Already covered by
  #1/#3/#6; #7 re-exercises it. **`view:multi` (no-nav) is NOT exercised by #7** — it stays debt.

### Coverage entered (on `complete`, 2026-06-16)

`arch:do-led`; `req:do-data` (r1/r2), `req:read` (r3/r5), `req:show` (r4); `data:new-lexicon`;
`topology:single-writer`; `card:answer-fanout` (a1 → r1+r5), **`card:component-reuse`** (c-header in
both views — first exercise); **`origin:community-template` on a DISPLAY component** + `provenance`
(the DQ-33 job — distinct from #9's method-engine community-template; first exercise). Plus
`view:multi-nav` (drill-down, re-exercise) and the `parameterizes` view-target species (both already
covered). **`view:multi` is NOT covered by #7** (re-modeled as a drill-down 2026-06-16 — see Views) —
it stays debt. Entered in `coverage-matrix.md` (#7 ledger row + checklist boxes).

### Final state — DQ-33 RATIFIED 2026-06-16, completed

**DQ-33 ratified** (`decisions.md` 2026-06-16), both halves, one move — applied above:
- **c-streak-calendar / c-streak-calendar-one:** `inlayComponentRef` to the community streak-calendar
  template, `origin: community-template`, with `provenance: {templateNsid, version, params}` and
  nothing more — definition NOT inlined (NSID-thin, DQ-19 parallel). The per-habit instance scopes via
  template `params`, not a framework edge.
- **The streak count:** component-internal, not a method — `read` component binds `dt-checkin` +
  `dt-habit`, derives the streak internally for display, `served` unset (DQ-26's `served:"computed"`
  is server-side/cross-repo only).

**Full graph (self-contained true-document, no open Red):** 4 answers (a1–a4; a1 fans out to r1+r5)
· 5 requirements (r1/r2 `do-data`, r3/r5 `read`, r4 `show`) · 2 data types (`dt-habit`,
`dt-checkin`, both `collection`/`new`/`single-writer`) · 5 components (`c-habit-list`, `c-header`
reused, `c-checkin-form`, `c-streak-calendar`, `c-streak-calendar-one` — the last two
`community-template`) · 2 views (`v-habits-overview`, `v-per-habit`).
