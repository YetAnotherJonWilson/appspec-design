# Example #11 — Multi-page personal site (chrome navigation)

**Status: `complete`** — completion run 2026-06-23, after **DQ-37 was ratified** (`decisions.md` 2026-06-23
— chrome nav config is a per-subtype discriminated `bindings.nav` shape on the nav component). The first run
(same day) built the Green dataless `show`/`contentNodes[]` prefix (#4's machinery × three pages) and
**blocked** at the `c-nav` realization, queuing the chrome nav config shape as **DQ-37** (the deferred
chrome-config slot under P4). With DQ-37 ratified, this run realizes `c-nav` on the **menu** branch
(`navControlType:"menu"`, three `items`, `landingViewId:"v-home"`), emits the self-contained
`11-personal-site.appspec.json`, and closes the slate's **last open display axis** — chrome
`view:multi-nav` (the menu branch). No Red branch remains. The fixed-menu chrome contrasts with the
data-determined **drill-down** `view:multi-nav` already covered by #1/#3/#6/#7/#9.

## Definition (co-spec draft)

A personal website with **three fixed pages** — **Home**, **About**, and **Links** — joined by a **fixed
top-nav menu** present on every page. A visitor clicks **Home / About / Links** in the menu to move between
the pages; the destinations are **fixed and authored**, not chosen from any data (there is no list to pick a
record from). Each page is **static authored content** the owner types once:

- **Home** — a heading and a short intro paragraph ("Hi, I'm …").
- **About** — a heading and a few paragraphs of bio.
- **Links** — a heading and an authored set of links (the owner's other profiles / projects), each link
  rendered from the existing content set as caption/paragraph text + URL.

**Dataless, like #4** — no records, no data types, no topology. Every element is static content; the reader
only reads and clicks the menu. (Swap the domain freely — a band's site, a project's docs landing — the point
is "several fixed pages + one chrome menu, no data.")

## Target coverage

#11's one job is the single axis-value nothing else in the slate covers:

- **`view:multi-nav` — chrome** — three views (`v-home`, `v-about`, `v-links`) joined by a **fixed nav
  component** (the menu), with movement by clicking fixed menu destinations, **not** by selecting a data
  record. This exercises nav-as-view-structure (DQ-6) **and** the chrome realization layer (DQ-7) — the latter
  being precisely the deferred config the run is meant to force.

**Cleanest isolation on the ladder.** #11 is **#4 (static info page) + exactly one new factor**: multiple
views joined by a chrome menu. It is deliberately **dataless** so chrome nav is the *only* thing under test —
the display-side mirror of #4 extended from one page to several. It reuses #4's `contentNodes[]` machinery
verbatim per page; the **only** genuinely new construct is the nav component and its config.

**Not #11's job (already covered; fine if they fall out, do not contrive):** `req:show` (#4),
`arch:know-led` (#4), `data:dataless` / `card:zero-datatype` (#4), `card:component-reuse` (the nav component
appears in all three views — #7/#10 already cover reuse), `origin:first-party` (we author the content),
`view:single` is **not** exercised (this app is multi-view by construction).

**The honesty guardrail (the chrome vs. drill-down line, DQ-6).** Chrome is **fixed destinations**; drill-down
is **data-determined** (selecting a record opens its detail). #11 stays honestly chrome by construction: there
is **no data**, so there is nothing to select — the menu's three destinations are fixed and authored. If
during the run the model finds itself wanting a `parameterizes` edge or a collection-to-detail selection, that
is a signal the framing has drifted toward drill-down — stop and reconsider; #11's whole value is the *fixed*
menu. Keep the Links page **authored static content**, not a data-bound list of link records (that would add a
data type and a drill-down and destroy the isolation — see the secondary note below).

## Provisional model sketch — pre-interview, NOT decided

- **Archetype:** `know-led` (dataless content app, like #4).
- **No data types, no topology** — omitted, dataless (DQ-4).
- **Answers:**
  - `a1` — intent: "a personal site with three pages — Home, About, Links."
  - The **menu itself is not its own answer/requirement** — per DQ-6 a navigation answer decomposes into its
    destination requirements (each page's content), and the nav structure is *implied* over the resulting
    views. If the co-spec phrasing surfaces the menu as a movement wish, it resolves to the three pages, not a
    `navigate` requirement (which no longer exists).
- **Requirements:** three `show` requirements (purpose-level break-down — three distinct pages = three
  purposes; the faithful read, vs. #4's single-purpose keep-as-one):
  - `r1` `show` — "show the home page" (from a1).
  - `r2` `show` — "show the about page" (from a1).
  - `r3` `show` — "show the links page" (from a1).
- **Components:**
  - `c-home`, `c-about`, `c-links` — first-party content components, each carrying its page's
    `contentNodes[]` (closed inherited kind set: `heading` / `paragraph` / `infoBox` / …, exactly #4's
    machinery). Each binds its `show` requirement, no data.
  - `c-nav` — **the chrome nav component**: `componentType: "menu"`, `bindings: { viewIds: [v-home, v-about,
    v-links] }`. **This is the node that forces the deferred chrome-config Red.** It carries no data and no
    content — only view references.
- **Views (the chrome `view:multi-nav` set):**
  - `v-home` — `componentIds: [c-home, c-nav]`.
  - `v-about` — `componentIds: [c-about, c-nav]`.
  - `v-links` — `componentIds: [c-links, c-nav]`.
  - `c-nav` appears in all three (incidental `card:component-reuse`, not #11's point). One of the three is the
    **landing view** — *which one, and how that is declared, is part of the deferred chrome config Red.*

## Where a run will block (anticipated Red — the point of the example)

- **Chrome nav config shape — how does `c-nav` declare its menu? — EXPECTED RED (→ DQ-37).** The schema fixes
  *that* chrome is a nav component binding `bindings.viewIds` (DQ-6/P4) but explicitly **defers the detailed
  config** (`schema/v0.md:370`, `:486`, `:524`). The run will reach the nav-component realization step (T11 /
  T12) and need to settle:
  - **`navControlType`** — is this a **menu** (all destinations always visible), **forward-back** (sequential
    `pageOrder`), or **tabs / direct links**? The inherited `navType` set is `direct` / `menu` / `forward-back`
    (DQ-6 repurposed it as the chrome subtype, closed-top); confirm it carries over unchanged and which value
    #11 uses (menu).
  - **`menuItems` / labels** — does each destination carry an explicit label distinct from the view name
    ("Home" vs `v-home`), or is the label derived from the view? Where do labels live?
  - **`pageOrder`** — needed for forward-back; is it always present (menu order) or only for the sequential
    subtype?
  - **Landing / default view** — how does the spec say which of the three views is shown first? A field on the
    nav component, a flag on the view, or app-level?
  - **Where the config lives** — all on `c-nav` (a `bindings`/config sub-object on the nav component), or
    partly app-shell-level (DQ-6 called nav an "app-shell singleton — max one menu")?

  Maps to: the deferred chrome-config slot under **P4** (DQ-6 resolved *where* nav lives; the *config detail*
  was parked for this example). This is a **framework-vocabulary** decision (the closed `navType`/config set) →
  Red. The interviewer should **queue it with options, not pick a lean.**

- **Secondary, lower-likelihood: Links-page content kind.** If the Links page wants a dedicated `link` /
  `linkList` **contentNode kind** (the closed set is `heading`/`paragraph`/`caption`/`infoBox`/`banner`/
  `image` — no `link`), that is a *second* Red (a new closed-set member). **The co-spec deliberately avoids
  forcing it**: render link entries with existing kinds (caption/paragraph carrying the link text + URL) so
  chrome nav stays the *sole* factor under test. Note a `link` contentNode kind as a **separate, unforced
  future question** — do not extend the set in this run unless the user rules otherwise.

## Notes for running the interview

- **Expect exactly one Red: the chrome-config shape (DQ-37).** Everything up to the nav component is #4's
  settled dataless `show` machinery and should run **Green** (archetype `know-led`, three `show` requirements,
  three `contentNodes[]` components, no data/topology). Build that Green prefix, then **stop** at `c-nav`'s
  realization and queue the config Red. Do **not** invent menuItems/navControlType/landing-view shapes — that
  is the user's ratification.
- **Hold the chrome line (honesty guardrail).** The destinations are **fixed and authored**, not selected from
  data. Do **not** introduce a data type, a collection, or a `parameterizes` edge to "model" the menu — if that
  temptation appears, the framing has drifted to drill-down (already covered) and #11 has failed its one job.
- **Keep the Links page authored content** (existing contentNode kinds), per the secondary note — so the run
  blocks on **one** factor, not two.
- This is the last coverage-debt app: when DQ-37 is ratified and the completion run finishes #11 Green, the
  slate's display axis is fully covered and `notes/coverage-matrix.md` has no open axis-value.

## Established (run output)

Completion run 2026-06-23, after **DQ-37 ratified**. The Green prefix (built in the first run) is #4's
dataless `show` machinery applied three times (one per page), plus the three views and the implied nav
component. This run realizes `c-nav` on the menu branch and emits the self-contained AppSpec. **No open Red
branch.**

**Node counts:** 1 answer (`a1`) · 3 requirements (`r1`/`r2`/`r3`, all `show`) · 0 data types (dataless) ·
4 components (`c-home`/`c-about`/`c-links` content + `c-nav` menu) · 3 views (`v-home`/`v-about`/`v-links`).
The chain that resolved: `a1 → (r1/r2/r3 show) → (c-home/c-about/c-links contentNodes[]) → (v-home/v-about/
v-links)`, with `c-nav` realizing chrome over the view graph (`bindings.viewIds` + `bindings.nav` menu).

**T1 — archetype.** `know-led` (dataless content app; the reader reads and clicks the menu — co-spec
"Dataless, like #4").

**T2 — Answer nodes** (verbatim co-spec intent):

- `a1` — "A personal website with three fixed pages — Home, About, and Links — joined by a fixed top-nav
  menu present on every page." (The menu itself is **not** its own answer/requirement — per DQ-6 a movement
  wish decomposes into its destination requirements; the nav structure is *implied* over the resulting
  views, authored later by T10. No `navigate` requirement exists.)

**T3 — classify a1.** Substrate Q "Does this involve data stored in the PDS?" → **no** (co-spec: "no
records, no data types"). Actor Q "Does the app present this, or does the user do it?" → **app** (the
reader reads). → cell **`show`** (Display UI). Dataless, like #4. No data attach (T6 skipped).

**T3.5 — granularity: break-down.** Three distinct fixed pages = three purposes (the faithful read, vs.
#4's single-purpose keep-as-one). a1 fans out to three `show` requirements:

- `r1` `show` — "show the home page" (a heading + a short intro paragraph).
- `r2` `show` — "show the about page" (a heading + a few bio paragraphs).
- `r3` `show` — "show the links page" (a heading + an authored set of links).

**T5 → T15 → T12 — content components** (one component per `show` requirement; T15 default one-per-req;
T12 realizes each as `contentNodes[]`, the #4 / DQ-5 path — closed kind set, render derived):

- `c-home` — binds `r1`. `contentNodes`: `heading` ("Hi, I'm …") + `paragraph` (short intro). No data,
  derived `origin: first-party` (componentType-style content realization).
- `c-about` — binds `r2`. `contentNodes`: `heading` + several `paragraph`s (bio).
- `c-links` — binds `r3`. `contentNodes`: `heading` + authored link entries rendered with **existing**
  closed kinds (`caption`/`paragraph` carrying the link's label text + URL). **Honesty guardrail held:**
  the Links page is authored *static content*, NOT a data-bound list of link records — no data type, no
  collection, no `parameterizes` edge (that would be drill-down, already covered, and would defeat #11's
  one job). See the *separate, unforced* `link`/`linkList` contentNode-kind note in DQ-37-adjacent
  discussion (the secondary note below) — NOT extended in this run.

**Views (the chrome `view:multi-nav` set)** — three views, each pairing its page's content component with
the (blocked) nav component:

- `v-home` — `componentIds: [c-home, c-nav]`.
- `v-about` — `componentIds: [c-about, c-nav]`.
- `v-links` — `componentIds: [c-links, c-nav]`.

`c-nav` appears in all three (incidental `card:component-reuse`, not #11's point — already covered by
#7/#10).

**T10 — navigation sub-flow fires** (≥2 views ⇒ chrome nav queued; not declinable away here because the
co-spec authors a fixed menu present on every page). Proposes a **menu** linking all three views. The Green
view-graph edge (DQ-6/P4-settled part): a **nav component** `c-nav` whose `bindings.viewIds` target the
view graph — `[v-home, v-about, v-links]`. Carries no data and no content — only view references.

**T12 — `c-nav` realization (menu branch, DQ-37 ratified).** With DQ-37 settled, the nav config is the
per-subtype discriminated `bindings.nav` object on the nav component. The co-spec authors an always-visible
top menu, so the **menu** subtype applies (`navControlType:"menu"` — the inherited `navType` value, carried
over unchanged, closed-top). The realized `c-nav`:

- `c-nav` — `componentType: "menu"`, `origin: "first-party"` (derived from the `componentType` realization,
  DQ-7), `bindings`:
  - `requirementIds: []`, `dataTypeIds: []` — chrome carries no requirement and no data.
  - `viewIds: [v-home, v-about, v-links]` — the canonical view-graph edge (the Green part).
  - `nav`:
    - `navControlType: "menu"`.
    - `landingViewId: "v-home"` — Home is the landing view (co-spec lists Home first; the menu's first
      destination).
    - `items: [{viewId:"v-home", label:"Home"}, {viewId:"v-about", label:"About"}, {viewId:"v-links",
      label:"Links"}]` — array order = render order; explicit labels supplied verbatim from the co-spec page
      names. (Labels could be omitted and derived from each view's `name`; the co-spec names the menu
      entries Home/About/Links, so they are re-supplied explicitly.)
    - `menuVisibleOn` — **omitted** ⇒ the menu shows on **all** views (the co-spec default: "present on
      every page").

  **Validation held:** every view named in `items` and `landingViewId` is drawn from `viewIds`.

**Honesty guardrail held.** The three destinations are **fixed and authored** (`bindings.nav.items`), not
data-selected: no data type, no collection, no `parameterizes` edge (DQ-37 issue 1 keeps `direct` links /
the chrome menu distinct from the data-determined `parameterizes` drill-down). The Links page stays
authored static content (`caption`/`paragraph` carrying each link's label + URL, existing closed kinds) —
the unforced `link`/`linkList` contentNode kind is **not** introduced.

### Resume here

**Complete — no open Red branch.** The full chain is built and Green: archetype `know-led`; 1 answer
(`a1`); 3 `show` requirements (`r1`/`r2`/`r3`); 3 content components (`c-home`/`c-about`/`c-links`, each
`contentNodes[]`, `origin: first-party`); the realized nav component `c-nav` (`componentType:"menu"`,
`bindings.viewIds` + `bindings.nav` menu config, `landingViewId:"v-home"`); 3 views
(`v-home`/`v-about`/`v-links`). No data types, no topology (dataless, DQ-4). The self-contained
`11-personal-site.appspec.json` is emitted alongside this file. Coverage entered: chrome `view:multi-nav`
(the menu branch — the slate's last open display axis). The **forward-back** and **direct** subtypes are
authored-ahead (ratified in `schema/v0.md` + T10) but **not** exercised by #11 — they await a future
forcing example. Secondary, **unforced**: a dedicated `link`/`linkList` contentNode kind (noted in DQ-37,
not opened — the Links page uses existing kinds).
