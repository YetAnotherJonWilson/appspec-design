# Example #7 — Habit tracker (Inlay streak-calendar component)

**Status: `complete`** — co-spec agreed 2026-05-24; ran + completed 2026-06-16; **reframed 2026-06-21
by the DQ-35 origin collapse** (`decisions.md` 2026-06-21). #7's genuine new coverage is **`origin:inlay`
on a DISPLAY component** (the streak calendar) + the **`card:component-reuse`** axis. (`view:multi` was the
third intended axis but the per-habit view re-modeled as a **drill-down** 2026-06-16 — coherence requires
the habit be selected — so #7 exercises `view:multi-nav` drill-down instead; `view:multi` stays debt,
forced by #10.) See *Established (run output)* below for the full graph.

> **Reframing note (DQ-35, 2026-06-21).** This app was originally written around a "community-template"
> component origin with a `provenance{templateNsid, version, params}` slot (the since-retracted DQ-33).
> That distinction was a phantom: a community template *is* an Inlay component referenced by
> `inlayComponentRef`, so `community-template` collapsed into `origin:inlay` and component `provenance`
> was removed. The streak-calendars are now plain `origin:inlay` display components. DQ-33's **other**
> half — a local streak count is component-internal (no method, `served` unset) — **survives** and still
> holds below.

## Definition (co-spec)

A personal habit tracker. The user defines habits, logs daily check-ins, and sees streaks. The **streak
calendar** is an **Inlay component** (someone published a streak-calendar Inlay component in the open
community register; this app references it by AT-URI). Single-writer, own repo.

## Target coverage

#7's job is **what nothing else in the slate covers**:

- **`origin:inlay` on a *display component*.** The streak-calendar is referenced from the open community
  Inlay register (`inlayComponentRef`). This is the slate's first `origin:inlay` exercise. (Distinct from
  #9, whose computed recommendation **method** carries the separate, now-DEFERRED method-engine origin —
  DQ-26.)
- **`card:component-reuse`** — uncovered slate-wide (#9 *considered but does not* exercise it). A
  header/nav component reused across the two views.

**No longer #7's job (covered elsewhere — do NOT manufacture):** `card:req-fanin` (#2/#3/#5/#6/#8/#9),
`card:req-fanout` (#8). If they fall out naturally, fine — but they are not the reason #7 runs.

**Does NOT cover:** `view:multi` (re-modeled to a drill-down — see Views), topology beyond single-writer,
read-appview, server-side computation.

## Established (run output) — interview run 2026-06-16, COMPLETED 2026-06-16; reframed 2026-06-21

**Status: `complete`.** The run built the Green graph; the one historically-blocked branch (the streak
calendar) is laid to a leaf. The graph below is the full self-contained AppSpec, current after the DQ-35
reframe. No open Red.

### Answers (T1/T2) — verbatim intent from the co-spec

- **archetype** = `do-led` (T1). Primary value is the action — defining habits + logging daily check-ins
  (transactional). Green: co-spec-determined.
- **a1** — "The user defines habits."
- **a2** — "The user logs daily check-ins."
- **a3** — "The user sees streaks." *(the streak calendar — an Inlay component.)*
- **a4** — "A header is shown across the views." *(the header/nav reused across the habits overview and
  the per-habit view — the `card:component-reuse` driver.)*

### Requirements (T3 → T3.5 → T4/T5)

- **r1** — `do-data`, from a1 — "define habits." data behind it? yes (Habit records, CRUD); actor? user
  → `do-data`. Green.
- **r2** — `do-data`, from a2 — "log daily check-ins." yes/user → `do-data`. Green.
- **r3** — `read`, from a3 — "see streaks." app displays data derived over check-ins → `read`. The
  **component** that fulfils r3 is the Inlay streak-calendar (`c-streak-calendar`). Green: a `read`
  component binding `dt-checkin` (+ `dt-habit`), realized by an `inlayComponentRef` to a community
  streak-calendar Inlay component (`origin: inlay`, derived); the streak count is derived
  component-internally (no method, `served` unset).
- **r4** — `show`, from a4 — "show a header across the views." dataless non-data content, app-displayed
  → `show`. Green. (This is the reused component.)
- **r5** — `read`, from a1 (fan-out at T3.5; the user sees the habits they define) — "see my habits."
  app reads/displays Habit collection → `read`. Green. *(Grounded: "defines habits" implies seeing them;
  kept minimal — `card:answer-fanout` on a1, not contrived.)*

### Data types (T6 → T7/T8/T9 → T13)

- **dt-habit** — name `Habit`, `cardinality: collection` (T7), `source: new` (new-lexicon), `topology:
  single-writer` (T13 — co-spec "Single-writer, own repo"). fields: `{ name: text, required: true }`
  (T9). Green.
- **dt-checkin** — name `CheckIn`, `cardinality: collection`, `source: new`, `topology: single-writer`.
  fields: `{ habit: reference → dt-habit, required: true }`, `{ date: date, required: true }` (T9). Green.

  *(No streak data type. A streak is a derived count over CheckIns, present in no source record — it is
  NOT a stored field, and (DQ-33's surviving half) NOT a `methods[]` node either: it is derived
  **component-internally for display** by `c-streak-calendar` (a local single-user count over the user's
  own `dt-checkin`s, `served` unset — distinct from DQ-26's server-side `served:"computed"`).)*

### Components (T15 → T12)

- **c-habit-list** — realizes **r5**, `componentType: "list"` → `origin: first-party` (derived), binds
  `dt-habit`. Green.
- **c-header** — realizes **r4**, `contentNodes: [{ type: heading, text: <app header> }]` → `origin:
  first-party` (derived). The **reused** component — placed in BOTH views below
  (`card:component-reuse`). Green.
- **c-checkin-form** — realizes **r2**, `componentType: "form"` → `origin: first-party`, binds
  `dt-checkin`. Green.
- **c-streak-calendar** — realizes **r3**, the **Inlay DISPLAY component**. A `read` component, **binds
  `dt-checkin`** (the check-ins the streak is computed over) **+ `dt-habit`** (to label/scope per habit).
  Realized by an **`inlayComponentRef`** to a community streak-calendar Inlay component → derived
  **`origin: "inlay"`**. The ref is opaque, render not derived (DQ-7); nothing else is stored:

  ```
  c-streak-calendar:
    componentType: (none — open-bottom realization)
    inlayComponentRef: "at://did:plc:templatehub/community.appspec.inlay/streak-calendar"
    origin: "inlay"
    bindings:
      dataTypeIds: [dt-checkin, dt-habit]
    requirementIds: [r3]
  ```

  The **streak count is component-internal** (DQ-33's surviving half): no streak data type, **no
  `methods[]` node**, **`served` unset** — the Inlay component derives the streak over its bound
  `dt-checkin`s internally for display (implementation, meta-pattern; DQ-26's `served:"computed"` is
  server-side / cross-repo only, not this local single-user count). Green.

### Views (`view:multi-nav` — drill-down from the habit list to the per-habit view)

**Re-modeled 2026-06-16 (user ratification).** The first run modeled `v-per-habit` with *no navigation*
and a static `scope:"single-habit"` config — but that never says *which* habit, so the view was not a
self-contained AppSpec. The coherent model: the per-habit view is a **drill-down** — selecting a habit in
`c-habit-list` opens `v-per-habit` parameterized by that habit. This is **`view:multi-nav` (drill-down)**,
not `view:multi`; `view:multi` is therefore **not** covered by #7 (it returns to debt, forced by #10).

- **v-habits-overview** — `componentIds: [c-header, c-habit-list, c-streak-calendar]`. The all-habits
  overview: the header, the habit list, and the streak-calendar across all habits. `c-habit-list` carries
  a **`parameterizes` view-target edge → v-per-habit** (DQ-24 drill-down): selecting a habit opens its
  per-habit view, parameterized by the selected habit.
- **v-per-habit** — `componentIds: [c-header, c-streak-calendar-one]`. The per-habit view: the reused
  header + a streak-calendar instance for **the selected habit** (supplied by the `parameterizes` edge —
  this is *which* habit).

  - **c-streak-calendar-one** — a **second instance** of the same streak-calendar Inlay component, showing
    one habit's streak. Same realization as `c-streak-calendar` (same `inlayComponentRef`, `origin: inlay`,
    binds `dt-checkin` + `dt-habit`, streak derived component-internally), **parameterized by the selected
    habit via the drill-down edge** (no static `scope` config; the habit identity flows in through
    `parameterizes`, the #6 `c-place-detail` pattern). Also realizes **r3** (the "see streaks"
    requirement, per-habit framing). Green.

  *(Both streak-calendar instances bind `r3`. That is a natural fallout — the same "see streaks"
  requirement is shown all-habits and per-habit — NOT a contrived `card:req-fanout` (which #8 carries);
  not counted toward #7's coverage.)*

  **`card:component-reuse`:** `c-header` appears in both views' `componentIds` — one component in multiple
  views. Green and exercised. *(NB: the two streak-calendar nodes are distinct instances of the same Inlay
  component, not one component reused — the reuse axis is carried by `c-header`.)*

  **`view:multi-nav` (drill-down):** `c-habit-list` → `v-per-habit` via the `parameterizes` view-target
  edge, parameterized by the selected habit (DQ-24, the #6 pattern). Already covered by #1/#3/#6; #7
  re-exercises it. **`view:multi` (no-nav) is NOT exercised by #7** — it stays debt.

### Coverage entered (on `complete`, 2026-06-16; reframed 2026-06-21)

`arch:do-led`; `req:do-data` (r1/r2), `req:read` (r3/r5), `req:show` (r4); `data:new-lexicon`;
`topology:single-writer`; `card:answer-fanout` (a1 → r1+r5), **`card:component-reuse`** (c-header in both
views — first exercise); **`origin:inlay` on a DISPLAY component** (the DQ-35-reframed job — first
`origin:inlay` exercise). Plus `view:multi-nav` (drill-down, re-exercise) and the `parameterizes`
view-target species (both already covered). **`view:multi` is NOT covered by #7** (re-modeled as a
drill-down 2026-06-16) — it stays debt, forced by #10. Entered in `coverage-matrix.md` (#7 ledger row +
checklist boxes).

**Full graph (self-contained AppSpec, no open Red):** 4 answers (a1–a4; a1 fans out to r1+r5) · 5
requirements (r1/r2 `do-data`, r3/r5 `read`, r4 `show`) · 2 data types (`dt-habit`, `dt-checkin`, both
`collection`/`new`/`single-writer`) · 5 components (`c-habit-list`, `c-header` reused, `c-checkin-form`,
`c-streak-calendar`, `c-streak-calendar-one` — the last two `origin:inlay`) · 2 views (`v-habits-overview`,
`v-per-habit`).
