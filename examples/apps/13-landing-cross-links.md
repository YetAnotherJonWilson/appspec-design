# Example #13 — Product landing microsite (direct cross-links)

**Status: `complete`** — completion run 2026-06-24, **fully Green — no Red** (the #10 / #11 / #12 posture over
the authored-ahead DQ-37 vocabulary). The direct chrome vocabulary (`navControlType:"direct"`, `links[]` of
`{fromViewId, toViewId, label?}`, `landingViewId`) was **ratified authored-ahead by DQ-37** (`decisions.md`
2026-06-23; issue 1 explicitly kept `direct` **distinct from `parameterizes`** — chrome / fixed / no-parameter
vs. drill-down / data-determined). This run *exercises* that branch on a dataless product landing microsite —
building the full Green chain (archetype `know-led`; `a1`; three `show` reqs; three `contentNodes[]`
components; three views; `c-nav` realized on the **direct** branch with the asymmetric `links[]`) and emitting
the self-contained `13-landing-cross-links.appspec.json`. It ticks chrome `view:multi-nav` on the **`direct`**
subtype — the third sibling of #11's **menu** and #12's **forward-back**. After #13 the whole nav family
(menu / forward-back / direct) is exercised and the display axis is exhaustively covered down to every
sub-axis; no nav subtype remains un-exercised.

The direct vocabulary (`navControlType:"direct"`, `links[]` of `{fromViewId, toViewId, label?}`,
`landingViewId`) was **ratified authored-ahead by DQ-37** (`decisions.md` 2026-06-23) when #11 forced the
chrome-config shape on the **menu** branch — DQ-37 issue 1 explicitly kept a `direct` link **distinct from
`parameterizes`** (chrome / fixed / no-parameter vs. drill-down / data-determined). So #13 is expected to run
**fully Green** (no new Red), *exercising* the already-authored branch — the same posture as #10 / #12 (Green
over pre-cleared framework questions). If a genuinely new framework question surfaces (see *Where a run will
block*), the run **stops and queues it**; it does not invent the shape.

## Definition (co-spec draft)

A small **product (or service / event) landing microsite** — a handful of **fixed pages** joined not by a
persistent menu bar and not by a linear sequence, but by **specific contextual links** embedded in each
page: a call-to-action on one page that points at one particular other page, plus "back" links. The link
graph is **asymmetric and authored** — *this* button on *this* page goes to *that* page; not every page links
to every other. Concretely, three pages:

- **Home (landing)** — a heading, a short pitch paragraph, and **two call-to-action links**: "See features"
  (→ Features) and "View pricing" (→ Pricing).
- **Features** — a heading + a few paragraphs, plus a **"See pricing"** link (→ Pricing) and a **"Back to
  home"** link (→ Home).
- **Pricing** — a heading + pricing paragraphs, plus a **"Back to home"** link (→ Home).

The reader lands on **Home** and moves by clicking these **specific authored links**. The destinations are a
**fixed authored graph**, not chosen from any data (there is no list to pick a record from). **Dataless, like
#4 / #11 / #12** — no records, no data types, no topology; every element is static authored content. (Swap the
domain freely — a conference microsite [Home → Schedule / Venue, each → Home], a small docs landing — the
point is "several fixed pages joined by *specific contextual cross-links*, asymmetric, no menu bar, no
sequence, no data.")

**The defining contrast — why this is `direct`, not `menu`.** A **menu** (#11) is one uniform list present
across views: every listed destination reachable from anywhere the bar shows (symmetric). **Direct** links
are **per-edge** (`{fromViewId, toViewId}`): each link lives in a **specific** source view and points at a
**specific** target — the graph is **asymmetric and contextual** (Home links out to two pages; Pricing only
links back to Home; Features is reachable from Home but not from Pricing). #13 is built asymmetric *on
purpose* so `direct` is the honest model. If the link set were uniform-across-all-views, it would be a menu
(#11) and #13 would fail its one job.

## Target coverage

#13's one job is the single axis-value the slate's display family still leaves un-exercised:

- **`view:multi-nav` — chrome, `direct` subtype** — three views (`v-home`, `v-features`, `v-pricing`) joined
  by a **fixed nav component** realized as a set of **specific links**: `navControlType:"direct"`,
  `links:[{home→features}, {home→pricing}, {features→pricing}, {features→home}, {pricing→home}]`, movement by
  **clicking a specific authored link**, **not** by selecting a data record and **not** a uniform menu. This
  exercises nav-as-view-structure (DQ-6) on the `direct` realization (DQ-7 / DQ-37) — the branch #11
  authored-ahead but did not run, and the only nav subtype #11/#12 left un-exercised.

**Cleanest isolation on the ladder.** #13 is **#4 (dataless `show`) + multi-view joined by a direct-link
nav** — the third point of the #11 (menu) / #12 (forward-back) / #13 (direct) trio, each isolating exactly
one nav subtype over the same dataless `show` base. It reuses #4's `contentNodes[]` machinery verbatim per
page and #11/#12's view-graph + nav-component machinery verbatim; the **only** genuinely new construct
exercised is the `direct` value of `bindings.nav.navControlType` and its `links[]`. Deliberately **dataless**
so the nav subtype is the *only* thing under test.

**Not #13's job (already covered; fine if they fall out, do not contrive):** `req:show` (#4),
`arch:know-led` (#4), `data:dataless` / `card:zero-datatype` (#4), `card:component-reuse` (the nav component
appears in every view — #7/#10/#11/#12 cover reuse), `origin:first-party` (we author the content),
`card:answer-fanout` (a1 fanning to three `show` reqs is the #11/#12 fan-out pattern, already covered — not
the point), `view:multi-nav` *menu* (#11) / *forward-back* (#12) / *drill-down* (#1/#3/#6/#7/#9).
`view:single` is **not** exercised (multi-view by construction).

**The honesty guardrails — TWO lines to hold for #13:**

1. **Chrome vs. drill-down (DQ-6 / DQ-37 issue 1).** A direct link is **fixed and authored**
   (`{fromViewId, toViewId}`, no parameter); drill-down is **data-determined** (selecting a record opens its
   detail, a `parameterizes` view-target carrying the selected item). #13 stays honestly chrome by
   construction: there is **no data**, so there is nothing to select — every link is a fixed authored
   view→view edge. If the model wants a `parameterizes` edge, a collection, or a data type to "model" the
   links, the framing has drifted toward drill-down — stop and reconsider.
2. **Direct vs. menu (the #13-specific line).** The links must stay **asymmetric / contextual**
   (per-`fromViewId`), not collapse into a uniform list present on every view. If during the run the links
   look identical across all views, the honest model is **menu** (#11, already covered) and #13 has failed
   its one job. Hold the asymmetric graph (Home→{Features,Pricing}, Features→{Pricing,Home}, Pricing→{Home}).

## Provisional model sketch — pre-interview, NOT decided

- **Archetype:** `know-led` (dataless content app, like #4 / #11 / #12).
- **No data types, no topology** — omitted, dataless (DQ-4).
- **Answers:**
  - `a1` — intent: "a product landing microsite — three pages joined by specific call-to-action / back
    links."
  - The **links/nav are not their own answer/requirement** — per DQ-6 a movement wish decomposes into its
    destination requirements (each page's content), and the nav structure is *implied* over the resulting
    views (authored by T10). No `navigate` requirement exists.
- **Requirements:** three `show` requirements (purpose-level break-down — three distinct pages = three
  purposes, the #11/#12 fan-out pattern):
  - `r1` `show` — "show the home / landing page".
  - `r2` `show` — "show the features page".
  - `r3` `show` — "show the pricing page".
- **Components:**
  - `c-home`, `c-features`, `c-pricing` — first-party content components, each carrying its page's
    `contentNodes[]` (closed inherited kind set: `heading` / `paragraph` / `image` / …, #4's machinery). Each
    binds its `show` requirement, no data.
  - `c-nav` — **the chrome nav component**: `componentType` realized for the direct-link set,
    `bindings: { viewIds: [v-home, v-features, v-pricing] }` + the `bindings.nav` **direct** config (the
    `links[]`). Carries no data and no content — only view references + the link graph.
- **Views (the chrome `view:multi-nav` set):**
  - `v-home`, `v-features`, `v-pricing` — each `componentIds: [c-<page>, c-nav]`.
  - `c-nav` appears in all three (incidental `card:component-reuse`, not #13's point). `v-home` is the
    landing view (`landingViewId`). Per view, `c-nav` renders only the links whose `fromViewId` matches that
    view (the `fromViewId` discriminator already in the schema — no new field needed).
- **Anticipated `c-nav` realization (the authored-ahead `direct` branch — expected Green):**
  - `componentType: "direct"` (parallel to #11's `componentType:"menu"` and #12's `"forward-back"` — the
    inherited `navType` value, carried over unchanged, closed-top; confirm the spelling against #11/#12).
  - `bindings.viewIds: [v-home, v-features, v-pricing]` — the canonical view-graph edge (Green).
  - `bindings.nav`:
    - `navControlType: "direct"`.
    - `landingViewId: "v-home"` — the reader lands on Home.
    - `links: [` (the fixed authored graph; array order = render order within each source view)
      - `{fromViewId:"v-home", toViewId:"v-features", label:"See features"}`,
      - `{fromViewId:"v-home", toViewId:"v-pricing", label:"View pricing"}`,
      - `{fromViewId:"v-features", toViewId:"v-pricing", label:"See pricing"}`,
      - `{fromViewId:"v-features", toViewId:"v-home", label:"Back to home"}`,
      - `{fromViewId:"v-pricing", toViewId:"v-home", label:"Back to home"}`
    - `]` — labels supplied explicitly (CTA text differs from view names); could be omitted and derived from
      each target view's `name`.
  - **Validation:** every `fromViewId` and `toViewId` in `links`, and `landingViewId`, is drawn from
    `viewIds`.

## Where a run will block (anticipated — expected NONE; latent micro-Reds to watch)

**Primary expectation: fully Green.** The direct vocabulary is authored-ahead (DQ-37; `schema/v0.md` the
`direct` branch `links[]` of `{fromViewId, toViewId, label?}`, `:391`–`:396`, T10/T12). Everything else is
#4's settled dataless `show` machinery + #11/#12's settled view-graph/nav-component machinery. The run should
build the whole chain Green and emit the AppSpec, the #10 / #12 posture. **Do not manufacture a Red.**

Three **latent micro-Reds** the co-spec deliberately steers clear of — flag-and-queue **only if the model
genuinely cannot proceed**, otherwise leave them as separate unforced future questions:

- **Direct-vs-menu collapse (the main honesty risk, not a framework Red).** If the model normalizes the link
  set into a uniform "present everywhere" list, it has silently re-modeled #13 as a **menu**. This is a
  *modeling-honesty* hold, not a vocabulary gap — keep the per-`fromViewId` asymmetric graph. No queue entry;
  just hold the line.
- **Where a direct link renders.** A direct link is a contextual affordance in its **source** view; the
  schema's `fromViewId` already places it (per view, `c-nav` shows only its outgoing links). If the model
  thinks it needs a *new field* to express "render this link inside the page's content flow vs. in a nav
  strip", that is realization (look-and-feel), **not** a new closed-set member — do not open it; placement is
  a builder concern, the spec only fixes the from→to edge + label.
- **A dedicated `link` / `linkList` contentNode kind.** Same secondary unforced note as #11. The direct nav
  links are **nav** (`bindings.nav.links`), not page content — so this should not arise. If a page wants
  *in-content* links beyond the nav affordances, render them with existing kinds (`caption`/`paragraph` +
  URL); a dedicated `link` contentNode kind stays a **separate, unforced future question** — do not open it.

## Notes for running the interview

- **Expect fully Green — the #10 / #12 posture.** The direct branch is authored-ahead (DQ-37). Build the
  Green chain (archetype `know-led`; three `show` requirements; three `contentNodes[]` components; three
  views; the nav component realized on `direct` with the asymmetric `links[]`) and **emit the self-contained
  AppSpec**. No Red is anticipated. The closest precedents are #11 (`examples/apps/11-personal-site.md`,
  menu) and #12 (`examples/apps/12-guided-walkthrough.md`, forward-back) — mirror their *Established (run
  output)* structure, swapping the nav config to `direct`. Emit `13-landing-cross-links.appspec.json`
  following the JSON shape of `12-guided-walkthrough.appspec.json` exactly, swapping `nav` to the direct
  `links[]`.
- **Hold BOTH honesty lines.** (1) The links are **fixed authored** view→view edges, not data-selected — no
  data type / collection / `parameterizes`. (2) The links are **asymmetric / contextual** (per `fromViewId`),
  not a uniform menu bar — if they collapse to uniform, the honest model is menu (#11) and #13 has failed.
- **Hold the `show` classification.** Landing-page content is presented; the reader reads and clicks fixed
  links → `show`.
- **Keep nav config minimal and the pages authored content** (existing contentNode kinds) — steer clear of
  the three latent micro-Reds per *Where a run will block*; queue one only if genuinely blocked, never invent
  its shape.
- **Confirm the `componentType` spelling** against #11 (`menu`) / #12 (`forward-back`): the direct parallel
  is `componentType:"direct"`. A tiny vocabulary confirmation, not a design Red.
- After the run: tick **`view:multi-nav` — chrome `direct`** in `notes/coverage-matrix.md` (menu = #11,
  forward-back = #12, this is the third sibling), and note that **all three** authored-ahead nav subtypes
  are now exercised — the nav family is complete and no nav subtype remains un-exercised.

## Established (run output)

Completion run 2026-06-24. The Green chain is #4's dataless `show`/`contentNodes[]` machinery applied three
times (one per page), plus three views and the implied nav component realized on the **direct** branch
(DQ-37, authored-ahead). **No open Red branch — fully Green** (the #10 / #11 / #12 posture: Green over
pre-cleared framework questions). The direct vocabulary was settled when #11 forced the chrome-config shape
(DQ-37, issue 1 keeping `direct` distinct from `parameterizes`), so #13 *exercises* it without blocking.

**Node counts:** 1 answer (`a1`) · 3 requirements (`r1`/`r2`/`r3`, all `show`) · 0 data types (dataless) ·
4 components (`c-home`/`c-features`/`c-pricing` content + `c-nav` direct) · 3 views
(`v-home`/`v-features`/`v-pricing`). The chain that resolved: `a1 → (r1/r2/r3 show) → (c-home/c-features/
c-pricing contentNodes[]) → (v-home/v-features/v-pricing)`, with `c-nav` realizing chrome over the view graph
(`bindings.viewIds` + `bindings.nav` direct `links[]`).

**T1 — archetype.** `know-led` (dataless content app; the reader reads each page and clicks a specific
authored cross-link — co-spec "Dataless, like #4 / #11 / #12").

**T2 — Answer nodes** (verbatim co-spec intent):

- `a1` — "A product landing microsite — three pages (Home, Features, Pricing) joined by specific
  call-to-action / back links; the reader lands on Home and moves by clicking these specific authored
  links." (The **links/nav are not their own answer/requirement** — per DQ-6 a movement wish decomposes into
  its destination requirements (each page's content); the nav structure is *implied* over the resulting
  views, authored later by T10. No `navigate` requirement exists.)

**T3 — classify a1.** Substrate Q "Does this involve data stored in the PDS?" → **no** (co-spec: "no records,
no data types"). Actor Q "Does the app present this, or does the user do it?" → **app presents** (the reader
reads the landing content and clicks fixed links). → cell **`show`** (Display UI). Dataless, like #4 / #11 /
#12. No data attach (T6 skipped).

**T3.5 — granularity: break-down.** Three distinct fixed pages = three purposes (the faithful read, the
#11/#12 fan-out pattern, vs. #4's single-purpose keep-as-one). a1 fans out to three `show` requirements:

- `r1` `show` — "show the home / landing page" (a heading + a short pitch paragraph; the two CTA links to
  Features and Pricing are nav, authored by T10 — not page content).
- `r2` `show` — "show the features page" (a heading + a few paragraphs; the "See pricing" / "Back to home"
  links are nav).
- `r3` `show` — "show the pricing page" (a heading + pricing paragraphs; the "Back to home" link is nav).

**T5 → T15 → T12 — content components** (one component per `show` requirement; T15 default one-per-req; T12
realizes each as `contentNodes[]`, the #4 / DQ-5 path — closed kind set, render derived):

- `c-home` — binds `r1`. `contentNodes`: `heading` + `paragraph` (pitch). No data, derived
  `origin: first-party`.
- `c-features` — binds `r2`. `contentNodes`: `heading` + `paragraph`(s) (existing closed kinds — #4's
  machinery).
- `c-pricing` — binds `r3`. `contentNodes`: `heading` + `paragraph`(s).

**Honesty guardrail (1) — chrome vs. drill-down — held.** The three pages are **authored static content**
(`contentNodes[]`), NOT records: no data type, no collection, no `parameterizes` edge. There is **no list to
pick from** — the destinations are a fixed authored view→view graph, so the links stay honestly chrome
(`bindings.nav.links`), not a data-determined drill-down. DQ-37 issue 1 keeps the `direct` link distinct from
a `parameterizes` view-target.

**Views (the chrome `view:multi-nav` set)** — three views, each pairing its page's content component with the
nav component:

- `v-home` — `componentIds: [c-home, c-nav]` (the landing view).
- `v-features` — `componentIds: [c-features, c-nav]`.
- `v-pricing` — `componentIds: [c-pricing, c-nav]`.

`c-nav` appears in all three (incidental `card:component-reuse`, not #13's point — already covered by
#7/#10/#11/#12). Per view, `c-nav` renders only the links whose `fromViewId` matches that view (the
`fromViewId` discriminator already in the schema — no new field needed): Home shows two outgoing CTAs,
Features shows two, Pricing shows one.

**T10 — navigation sub-flow fires** (≥2 views ⇒ chrome nav queued; not declinable away here because the
co-spec authors specific contextual cross-links between the pages). Over the closed `navControlType` set
(`menu`/`forward-back`/`direct`), the co-spec authors an **asymmetric set of fixed, per-source view→view
links** (this button on this page goes to that page) — not a uniform always-visible bar (that is **menu**,
#11) and not a linear sequence (that is **forward-back**, #12). So the **direct** subtype applies. The Green
view-graph edge (DQ-6/P4-settled part): a **nav component** `c-nav` whose `bindings.viewIds` target the view
graph — `[v-home, v-features, v-pricing]`. Carries no data and no content — only view references + the link
graph.

**T12 — `c-nav` realization (direct branch, DQ-37 authored-ahead).** With DQ-37 settled, the nav config is
the per-subtype discriminated `bindings.nav` object on the nav component. The co-spec authors a set of fixed
contextual links, so the **direct** subtype applies (`navControlType:"direct"` — the inherited `navType`
value, carried over unchanged, closed-top). The `componentType` parallels #11's `componentType:"menu"` and
#12's `componentType:"forward-back"` precedents → **`componentType:"direct"`** (spelling confirmed against the
schema's `navControlType` discriminator and #11/#12; the parallel is exact). The realized `c-nav`:

- `c-nav` — `componentType: "direct"`, `origin: "first-party"` (derived from the `componentType` realization,
  DQ-7), `bindings`:
  - `requirementIds: []`, `dataTypeIds: []` — chrome carries no requirement and no data.
  - `viewIds: [v-home, v-features, v-pricing]` — the canonical view-graph edge (the Green part).
  - `nav`:
    - `navControlType: "direct"`.
    - `landingViewId: "v-home"` — the reader lands on Home (co-spec: "the reader lands on Home").
    - `links` (the fixed authored graph; array order = render order within each source view) —
      - `{fromViewId:"v-home", toViewId:"v-features", label:"See features"}`,
      - `{fromViewId:"v-home", toViewId:"v-pricing", label:"View pricing"}`,
      - `{fromViewId:"v-features", toViewId:"v-pricing", label:"See pricing"}`,
      - `{fromViewId:"v-features", toViewId:"v-home", label:"Back to home"}`,
      - `{fromViewId:"v-pricing", toViewId:"v-home", label:"Back to home"}`.
    - Labels supplied explicitly (CTA text differs from view names: "See features" vs `v-features`); they
      could be omitted and derived from each target view's `name`, but the co-spec names the CTAs, so they
      are re-supplied verbatim.

  **Validation held:** every `fromViewId` / `toViewId` in `links` and `landingViewId` is drawn from
  `viewIds`.

**Honesty guardrail (2) — direct vs. menu — held.** The link graph is **asymmetric / contextual**, kept
per-`fromViewId`: Home → {Features, Pricing} (two outgoing CTAs), Features → {Pricing, Home}, Pricing →
{Home} only. It is **not** a uniform "present on every view" destination list — Features is reachable from
Home but not from Pricing; Pricing only links back to Home. If it collapsed to a uniform bar, the honest
model would be **menu** (#11, already covered) and #13 would have failed its one job. The asymmetric graph
makes `direct` the honest model.

**Latent micro-Reds — NOT forced, NOT queued.** Three questions the co-spec deliberately steers clear of did
**not** block the run; each stays a separate, unforced future question (no shape invented):

- **Direct-vs-menu collapse.** The model held the per-`fromViewId` asymmetric graph; no normalization to a
  uniform list. A modeling-honesty hold, not a vocabulary gap — no queue entry.
- **Where a direct link renders.** A direct link is a contextual affordance in its **source** view; the
  schema's `fromViewId` already places it (per view, `c-nav` shows only its outgoing links). No **new field**
  was needed to express in-content vs. nav-strip placement — that is realization (look-and-feel), a builder
  concern, not a closed-set member. Not opened.
- **A dedicated `link` / `linkList` contentNode kind.** The direct nav links are **nav**
  (`bindings.nav.links`), not page content, so this did not arise. The pages use existing `heading` /
  `paragraph` kinds. A dedicated `link` contentNode kind stays a separate, unforced future question.

### Resume here

**Complete — no open Red branch.** The full chain is built and Green: archetype `know-led`; 1 answer (`a1`);
3 `show` requirements (`r1`/`r2`/`r3`); 3 content components (`c-home`/`c-features`/`c-pricing`, each
`contentNodes[]`, `origin: first-party`); the realized nav component `c-nav` (`componentType:"direct"`,
`bindings.viewIds` + `bindings.nav` direct config, `links[]` of five asymmetric edges,
`landingViewId:"v-home"`, labels supplied); 3 views (`v-home`/`v-features`/`v-pricing`). No data types, no
topology (dataless, DQ-4). The self-contained `13-landing-cross-links.appspec.json` is emitted alongside this
file. Coverage entered: chrome `view:multi-nav` — the **direct** branch (the third sibling of #11's menu and
#12's forward-back). **All three** authored-ahead nav subtypes (menu / forward-back / direct) are now
exercised — the nav family is complete and **no nav subtype remains un-exercised**. Both honesty guardrails
held — (1) fixed authored view→view edges, no data type / no `parameterizes`; (2) asymmetric/contextual link
graph, not a uniform menu bar; `show` classification held (the app presents landing content the reader reads
and clicks).
