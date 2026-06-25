# Example #12 — Guided walkthrough / slideshow (forward-back chrome nav)

**Status: `complete`** — completion run 2026-06-24. The forward-back chrome vocabulary
(`navControlType:"forward-back"`, `pageOrder`, `landingViewId`, `prevLabel`/`nextLabel`) was **ratified
authored-ahead by DQ-37** (`decisions.md` 2026-06-23) when #11 forced the chrome-config shape on the **menu**
branch. This run *exercises* that authored branch on a dataless guided walkthrough — building the full Green
chain (archetype `know-led`; `a1`; four `show` reqs; four `contentNodes[]` components; four views; `c-nav`
realized on the **forward-back** branch) and emitting the self-contained `12-guided-walkthrough.appspec.json`.
**Fully Green — no Red** (the #10 / #11 posture over pre-cleared framework questions). It ticks chrome
`view:multi-nav` on the **`forward-back`** subtype — the sibling of #11's **menu** branch — and leaves
**`direct`** the last authored-ahead nav subtype un-exercised. #12's one job was the single nav subtype
nothing else in the slate exercises: chrome `view:multi-nav` realized on the **`forward-back`** branch (a
fixed view *sequence* with Next/Back).

The forward-back vocabulary (`navControlType:"forward-back"`, `pageOrder`, `prevLabel`/`nextLabel`,
`landingViewId`) was **ratified authored-ahead by DQ-37** (`decisions.md` 2026-06-23) when #11 forced the
chrome-config shape — #11 exercised only `menu` and left `forward-back`/`direct` as parked debt. So #12 is
expected to run **fully Green** (no new Red), *exercising* the already-authored branch — the same posture as
#10 (Green over pre-cleared framework questions). If a genuinely new framework question surfaces (see *Where a
run will block* — wrap-around at the ends, a progress indicator, jump-to), the run **stops and queues it**;
it does not invent the shape.

## Definition (co-spec draft)

A **guided walkthrough** — a short sequence of **fixed pages (steps)** the reader moves through **one at a
time** with **Next / Back** buttons, starting at the first step. The destinations are a **fixed authored
sequence**, not chosen from any data (there is no list to pick a record from). Concretely, a four-step
how-to guide:

- **Step 1 — Welcome / overview** — a heading and a short paragraph framing what the guide covers.
- **Step 2 — first part of the how-to** — a heading, a paragraph or two, optionally an image (existing
  contentNode kinds).
- **Step 3 — second part of the how-to** — heading + paragraphs.
- **Step 4 — wrap-up** — heading + a closing paragraph.

The reader sees **one step at a time** and advances with **Next** (and returns with **Back**); they land on
**Step 1**. **Dataless, like #4 / #11** — no records, no data types, no topology; every element is static
authored content. (Swap the domain freely — a product tour, an onboarding explainer, a recipe walkthrough, a
slideshow — the point is "several fixed pages in a *sequence* + Next/Back, no data.")

**A subtlety that keeps this honestly `show`:** a how-to guide *describes* real-world actions ("pour the
water", "wait 30 seconds"), but the **app only presents** the instructions — the doing happens off-app, like
a recipe display. Actor question → **app presents** → `show`, not `do-ui`/`do-data`. Do not let the
imperative phrasing of the steps drift the classification toward `do`.

## Target coverage

#12's one job is the single axis-value the slate's display family still leaves un-exercised:

- **`view:multi-nav` — chrome, `forward-back` subtype** — four views (`v-step1`..`v-step4`) joined by a
  **fixed nav component** realized as a **sequence**: `navControlType:"forward-back"`,
  `pageOrder:[v-step1, v-step2, v-step3, v-step4]`, movement by **Next/Back over the fixed order**, **not**
  by selecting a data record. This exercises nav-as-view-structure (DQ-6) on the `forward-back` realization
  (DQ-7 / DQ-37) — the branch #11 authored-ahead but did not run.

**Cleanest isolation on the ladder.** #12 is **#11 (chrome `view:multi-nav`, menu) minus the menu plus the
sequence** — equivalently **#4 (dataless `show`) + multi-view joined by a forward-back nav**. It reuses #4's
`contentNodes[]` machinery verbatim per page and #11's view-graph + nav-component machinery verbatim; the
**only** genuinely new construct exercised is the `forward-back` value of `bindings.nav.navControlType` and
its `pageOrder`. Deliberately **dataless** so the nav subtype is the *only* thing under test.

**Not #12's job (already covered; fine if they fall out, do not contrive):** `req:show` (#4),
`arch:know-led` (#4), `data:dataless` / `card:zero-datatype` (#4), `card:component-reuse` (the nav component
appears in every view — #7/#10/#11 cover reuse), `origin:first-party` (we author the content),
`card:answer-fanout` / `card:req-fanout` (a1 fanning to four `show` reqs is the #11 fan-out pattern, already
covered — not the point), `view:multi-nav` *menu* (#11) and *drill-down* (#1/#3/#6/#7/#9). `view:single` is
**not** exercised (multi-view by construction).

**The honesty guardrail (the chrome vs. drill-down line, DQ-6/DQ-37 issue 1).** Forward-back chrome is a
**fixed authored sequence** (`pageOrder`); drill-down is **data-determined** (selecting a record opens its
detail). #12 stays honestly chrome by construction: there is **no data**, so there is nothing to select — the
step order is fixed and authored. If during the run the model finds itself wanting a `parameterizes` edge, a
collection, or a data type to "model" the sequence, the framing has drifted toward drill-down — stop and
reconsider; #12's whole value is the *fixed* sequence. The four steps are **authored content**, not records.

## Provisional model sketch — pre-interview, NOT decided

- **Archetype:** `know-led` (dataless content app, like #4 / #11).
- **No data types, no topology** — omitted, dataless (DQ-4).
- **Answers:**
  - `a1` — intent: "a guided walkthrough — four fixed steps the reader moves through with Next/Back."
  - The **sequence/nav itself is not its own answer/requirement** — per DQ-6 a movement wish decomposes into
    its destination requirements (each step's content), and the nav structure is *implied* over the resulting
    views (authored by T10). No `navigate` requirement exists.
- **Requirements:** four `show` requirements (purpose-level break-down — four distinct steps = four purposes,
  the faithful read, the #11 fan-out pattern):
  - `r1` `show` — "show step 1 (welcome/overview)".
  - `r2` `show` — "show step 2".
  - `r3` `show` — "show step 3".
  - `r4` `show` — "show step 4 (wrap-up)".
- **Components:**
  - `c-step1`..`c-step4` — first-party content components, each carrying its step's `contentNodes[]` (closed
    inherited kind set: `heading` / `paragraph` / `image` / …, #4's machinery). Each binds its `show`
    requirement, no data.
  - `c-nav` — **the chrome nav component**: `componentType` realized for the sequence,
    `bindings: { viewIds: [v-step1, v-step2, v-step3, v-step4] }` + the `bindings.nav` **forward-back**
    config. Carries no data and no content — only view references + sequence config.
- **Views (the chrome `view:multi-nav` set):**
  - `v-step1`..`v-step4` — each `componentIds: [c-stepN, c-nav]`.
  - `c-nav` appears in all four (incidental `card:component-reuse`, not #12's point). `v-step1` is the
    landing view (`pageOrder[0]` / `landingViewId`).
- **Anticipated `c-nav` realization (the authored-ahead `forward-back` branch — expected Green):**
  - `componentType` — the forward-back realization (the inherited `navType:"forward-back"`, carried over
    unchanged, closed-top — confirm the `componentType` spelling matches #11's menu precedent; #11 used
    `componentType:"menu"`, so the parallel is `componentType:"forward-back"` or the equivalent the schema
    fixes).
  - `bindings.viewIds: [v-step1, v-step2, v-step3, v-step4]` — the canonical view-graph edge (Green).
  - `bindings.nav`:
    - `navControlType: "forward-back"`.
    - `pageOrder: [v-step1, v-step2, v-step3, v-step4]` — the view **sequence**; landing = `pageOrder[0]`
      unless `landingViewId` says otherwise.
    - `landingViewId: "v-step1"` — explicit (matches `pageOrder[0]`; co-spec: "start at the first step").
    - `prevLabel` / `nextLabel` — **omit** ⇒ framework defaults (Back / Next), unless the co-spec wants
      custom button text (it does not).
  - **Validation:** every view in `pageOrder` and `landingViewId` is drawn from `viewIds`.

## Where a run will block (anticipated — expected NONE; latent micro-Reds to watch)

**Primary expectation: fully Green.** The forward-back vocabulary is authored-ahead (DQ-37; `schema/v0.md`
`:387` the forward-back branch, T10/T12). Everything else is #4's settled dataless `show` machinery + #11's
settled view-graph/nav-component machinery. The run should build the whole chain Green and emit the AppSpec,
the #10 posture (Green over pre-cleared decisions). **Do not manufacture a Red** to make the run feel
substantial.

Three **latent micro-Reds** the co-spec deliberately steers clear of — flag-and-queue **only if the model
genuinely cannot proceed without settling them**, otherwise leave them as separate unforced future questions:

- **End behavior (wrap-around vs. stop).** Does Next on the last step / Back on the first **stop** (buttons
  disabled at the ends) or **wrap** to the other end? The schema's `pageOrder` fixes the order but is silent
  on end behavior. **Co-spec intent: linear, stop at the ends** (a guide has a first and last step). If the
  model needs a field to express this, that is a real (small) Red — queue it; do **not** invent a `wrap`
  flag. Most likely end-stop is the unmarked default and no field is needed (Green).
- **Progress indicator ("Step 2 of 4").** A forward-back guide often shows position. Is that **nav config**,
  **content** (each component states its own "Step N"), or **omitted**? **Co-spec intent: omit** — keep the
  nav config minimal (just sequence + buttons). If a "step 2 of 4" affordance is wanted, render it as
  authored content inside each `c-stepN` (existing kinds), **not** a new nav-config field. A dedicated
  progress-indicator config field is a **separate, unforced future question** — do not open it here.
- **Jump-to (clicking a specific step).** Forward-back is **Next/Back only**. If the co-spec ever wants
  "jump straight to step 3", that is the **menu** subtype (or a menu+sequence hybrid), **not** forward-back —
  it would defeat the isolation. Keep movement strictly sequential.

## Notes for running the interview

- **Expect fully Green — the #10 posture.** The forward-back branch is authored-ahead (DQ-37). Build the
  Green chain (archetype `know-led`; four `show` requirements; four `contentNodes[]` components; four views;
  the nav component realized on `forward-back` with `pageOrder`) and **emit the self-contained AppSpec**. No
  Red is anticipated.
- **Hold the chrome line (honesty guardrail).** The steps are a **fixed authored sequence**, not selected
  from data. Do **not** introduce a data type, a collection, or a `parameterizes` edge to "model" the
  sequence — if that temptation appears, the framing has drifted to drill-down (already covered) and #12 has
  failed its one job.
- **Hold the `show` classification.** A how-to guide *describes* actions but the **app presents** them →
  `show`. Do not let imperative step phrasing ("pour the water") drift the actor question to `do`.
- **Keep nav config minimal.** Sequence (`pageOrder`) + landing + default Back/Next labels. Steer clear of
  the three latent micro-Reds (wrap-around, progress indicator, jump-to) per *Where a run will block* — queue
  one only if genuinely blocked, never invent its shape.
- **Confirm the `componentType` spelling against #11.** #11 realized the menu as `componentType:"menu"`;
  the forward-back parallel should match whatever the schema fixes for the inherited `navType` value
  (`forward-back`). If the spelling is ambiguous in the schema, that is a tiny vocabulary point to confirm,
  not a design Red.
- After the run: tick **`view:multi-nav` — chrome `forward-back`** in `notes/coverage-matrix.md` (the menu
  branch is #11; this is its sibling), and note in the matrix that **`direct`** remains the last
  authored-ahead nav subtype un-exercised (awaiting its own forcing example, or a #13).

## Established (run output)

Completion run 2026-06-24. The Green chain is #4's dataless `show`/`contentNodes[]` machinery applied four
times (one per step), plus four views and the implied nav component realized on the **forward-back** branch
(DQ-37, authored-ahead). **No open Red branch — fully Green** (the #10 / #11 posture: Green over pre-cleared
framework questions). The forward-back vocabulary was settled when #11 forced the chrome-config shape, so #12
*exercises* it without blocking.

**Node counts:** 1 answer (`a1`) · 4 requirements (`r1`/`r2`/`r3`/`r4`, all `show`) · 0 data types (dataless)
· 5 components (`c-step1`..`c-step4` content + `c-nav` forward-back) · 4 views (`v-step1`..`v-step4`). The
chain that resolved: `a1 → (r1/r2/r3/r4 show) → (c-step1..c-step4 contentNodes[]) → (v-step1..v-step4)`, with
`c-nav` realizing chrome over the view graph (`bindings.viewIds` + `bindings.nav` forward-back sequence).

**T1 — archetype.** `know-led` (dataless content app; the reader reads and clicks Next/Back — co-spec
"Dataless, like #4 / #11").

**T2 — Answer nodes** (verbatim co-spec intent):

- `a1` — "A guided walkthrough — a short sequence of fixed pages (steps) the reader moves through one at a
  time with Next / Back buttons, starting at the first step." (The **sequence/nav itself is not its own
  answer/requirement** — per DQ-6 a movement wish decomposes into its destination requirements (each step's
  content); the nav structure is *implied* over the resulting views, authored later by T10. No `navigate`
  requirement exists.)

**T3 — classify a1.** Substrate Q "Does this involve data stored in the PDS?" → **no** (co-spec: "no records,
no data types"). Actor Q "Does the app present this, or does the user do it?" → **app presents** (the reader
reads the steps; the how-to *describes* real-world actions but the **app only presents** them — the doing
happens off-app, like a recipe display). → cell **`show`** (Display UI). The imperative step phrasing ("pour
the water") does **not** drift the classification to `do` — `show` holds. Dataless, like #4 / #11. No data
attach (T6 skipped).

**T3.5 — granularity: break-down.** Four distinct fixed steps = four purposes (the faithful read, the #11
fan-out pattern, vs. #4's single-purpose keep-as-one). a1 fans out to four `show` requirements:

- `r1` `show` — "show step 1 (welcome / overview)" (a heading + a short framing paragraph).
- `r2` `show` — "show step 2 (first part of the how-to)" (a heading + a paragraph or two, optionally an
  image).
- `r3` `show` — "show step 3 (second part of the how-to)" (a heading + paragraphs).
- `r4` `show` — "show step 4 (wrap-up)" (a heading + a closing paragraph).

**T5 → T15 → T12 — content components** (one component per `show` requirement; T15 default one-per-req; T12
realizes each as `contentNodes[]`, the #4 / DQ-5 path — closed kind set, render derived):

- `c-step1` — binds `r1`. `contentNodes`: `heading` + `paragraph` (welcome / overview). No data, derived
  `origin: first-party`.
- `c-step2` — binds `r2`. `contentNodes`: `heading` + `paragraph`(s) + optional `image` (existing closed
  contentNode kinds — #4's machinery).
- `c-step3` — binds `r3`. `contentNodes`: `heading` + `paragraph`(s).
- `c-step4` — binds `r4`. `contentNodes`: `heading` + `paragraph` (closing).

**Honesty guardrail held.** The four steps are **authored static content** (`contentNodes[]`), NOT records:
no data type, no collection, no `parameterizes` edge. There is no list to pick from — the step order is
**fixed and authored**, so the sequence stays honestly chrome (`pageOrder`), not a data-determined drill-down.

**Views (the chrome `view:multi-nav` set)** — four views, each pairing its step's content component with the
nav component:

- `v-step1` — `componentIds: [c-step1, c-nav]`.
- `v-step2` — `componentIds: [c-step2, c-nav]`.
- `v-step3` — `componentIds: [c-step3, c-nav]`.
- `v-step4` — `componentIds: [c-step4, c-nav]`.

`c-nav` appears in all four (incidental `card:component-reuse`, not #12's point — already covered by
#7/#10/#11).

**T10 — navigation sub-flow fires** (≥2 views ⇒ chrome nav queued; not declinable away here because the
co-spec authors a fixed Next/Back sequence over all steps). Over the closed `navControlType` set
(`menu`/`forward-back`/`direct`), the co-spec authors a **fixed sequence** the reader moves through **one at a
time** with Next/Back — the **forward-back** subtype. The Green view-graph edge (DQ-6/P4-settled part): a
**nav component** `c-nav` whose `bindings.viewIds` target the view graph — `[v-step1, v-step2, v-step3,
v-step4]`. Carries no data and no content — only view references + sequence config.

**T12 — `c-nav` realization (forward-back branch, DQ-37 authored-ahead).** With DQ-37 settled, the nav config
is the per-subtype discriminated `bindings.nav` object on the nav component. The co-spec authors a fixed
sequential walkthrough, so the **forward-back** subtype applies (`navControlType:"forward-back"` — the
inherited `navType` value, carried over unchanged, closed-top). The `componentType` parallels #11's
`componentType:"menu"` precedent → **`componentType:"forward-back"`** (the schema fixes the discriminator
value; the parallel is exact). The realized `c-nav`:

- `c-nav` — `componentType: "forward-back"`, `origin: "first-party"` (derived from the `componentType`
  realization, DQ-7), `bindings`:
  - `requirementIds: []`, `dataTypeIds: []` — chrome carries no requirement and no data.
  - `viewIds: [v-step1, v-step2, v-step3, v-step4]` — the canonical view-graph edge (the Green part).
  - `nav`:
    - `navControlType: "forward-back"`.
    - `pageOrder: [v-step1, v-step2, v-step3, v-step4]` — the view **sequence**; movement is Next/Back over
      this fixed order, not by selecting a data record.
    - `landingViewId: "v-step1"` — explicit (matches `pageOrder[0]`; co-spec: "start at the first step").
    - `prevLabel` / `nextLabel` — **omitted** ⇒ framework defaults (Back / Next); the co-spec wants no custom
      button text.

  **Validation held:** every view named in `pageOrder` and `landingViewId` is drawn from `viewIds`.

**Latent micro-Reds — NOT forced, NOT queued.** Three questions the co-spec deliberately steers clear of did
**not** block the run; each stays a separate, unforced future question (no shape invented):

- **End behavior (wrap-around vs. stop).** The model proceeded with the co-spec's linear intent (stop at the
  ends — a guide has a first and last step). End-stop is the unmarked default; **no field was needed** and
  none was invented. A `wrap` flag remains a separate future question.
- **Progress indicator ("Step 2 of 4").** Omitted per co-spec — the nav config stays minimal (sequence +
  buttons). If wanted, it renders as authored content inside each `c-stepN` (existing kinds), not a new
  nav-config field. A dedicated progress-indicator config field is a separate, unforced future question.
- **Jump-to.** Forward-back is Next/Back only; movement stays strictly sequential. Jump-to would be the
  **menu** subtype (or a hybrid), not forward-back — out of scope, isolation preserved.

### Resume here

**Complete — no open Red branch.** The full chain is built and Green: archetype `know-led`; 1 answer (`a1`);
4 `show` requirements (`r1`/`r2`/`r3`/`r4`); 4 content components (`c-step1`..`c-step4`, each `contentNodes[]`,
`origin: first-party`); the realized nav component `c-nav` (`componentType:"forward-back"`,
`bindings.viewIds` + `bindings.nav` forward-back config, `pageOrder:[v-step1..v-step4]`,
`landingViewId:"v-step1"`, default Back/Next labels); 4 views (`v-step1`..`v-step4`). No data types, no
topology (dataless, DQ-4). The self-contained `12-guided-walkthrough.appspec.json` is emitted alongside this
file. Coverage entered: chrome `view:multi-nav` — the **forward-back** branch (the sibling of #11's menu).
The **direct** subtype is authored-ahead (ratified in `schema/v0.md` + T10) but **not** exercised by the
slate — it is the last authored-ahead nav subtype awaiting its own forcing example. Honesty guardrail held —
fixed authored sequence, no data type / no `parameterizes`; `show` classification held (the app presents the
how-to, the doing is off-app).
