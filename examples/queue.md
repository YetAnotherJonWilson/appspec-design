# Example Queue

The live run-state for the nine-app slate. `notes/decisions.md` (2026-05-24) holds the
*ratified rationale* for the slate and its sequencing; this file is the *operational*
layer — what runs next, what blocks it, and where surfaced decisions go. The slate is
sequenced by an **isolation ladder** so a wall is attributable to one factor.

The harness runs **semi-autonomously under block-on-Red**: each app is co-specified first
(its `examples/apps/NN-*.md` file is the agreed intent), then the `wizard-interviewer`
subagent runs the `notes/wizard-flow.md` templates over it, making only Green (local,
reversible) edits and **stopping at any Red** — depositing it in `notes/decisions-queue.md`
rather than guessing. _Updated 2026-07-30._

## Status legend

| Status | Meaning |
|---|---|
| `pre-spec` | Definition co-specified; interview not yet run. |
| `in-progress` | Interview underway; a partial graph exists. |
| `blocked` | A run hit a Red wall; waiting on a `decisions-queue` item to be ratified. |
| `complete` | Self-contained AppSpec exists **and** matrix coverage is entered. |
| `out-of-scope` | Terminal: a ratified boundary ruling put the example's forcing need outside the framework's declarative scope — no completion run, no AppSpec, no coverage axis. The example is kept as boundary evidence. |

A run only reaches `complete` when no Red branch is open and the graph is a self-contained
AppSpec (`decisions.md` 2026-05-16). Otherwise a run that surfaced Reds ends `blocked`
— a valid, valuable outcome, not a failure.

## Slate

`prereq` = must be `complete` before this can run. `gated by` = a pending decision that must
be ratified first. "Expected Red walls" is pulled from each file's *Where a run will block*
section — known stop points; a run may surface others.

| # | App | File | Status | Prereq | Gated by | Expected Red walls |
|---|---|---|---|---|---|---|
| 1 | Grocery list (single user) | `apps/01-grocery-list-single-user.md` | `complete` | — | — | (all ratified) DQ-6/DQ-7 cleared and A4 green-lit; self-contained AppSpec emitted, coverage entered. **Re-classified 2026-05-31** under the four-category refactor — r1/r2 → `do-data`, r3/r4 → `read`. **Re-authored 2026-07-03** (DQ-46/DQ-47, audit-surfaced): c1's heading → its own `show` content component (c4 + r5, fanning from a3); the formerly-unbound r2 → bound by a new add-list form (c5, `form` over `dt-list`). |
| 2 | Grocery list (shared) | `apps/02-grocery-list-shared.md` | `complete` | #1 | — | (all ratified) DQ-8/DQ-12/DQ-9 (2026-05-28); DQ-10/DQ-11 + OQ-flow-2 enum extension + subtractive identity (2026-05-30); self-contained AppSpec emitted, coverage entered. **Re-classified 2026-05-31** under the four-category refactor — r1/r2/r5/r6 → `do-data`, r3/r4 → `read`. **Re-authored 2026-07-03** (DQ-46/DQ-47, audit-surfaced): c1's heading → its own `show` content component (c4 + r7); the formerly-unbound r2 → bound by a new add-list form (c5). |
| 3 | Meditation timer | `apps/03-meditation-timer-single-user.md` | `complete` | — | — | (all ratified) First-pass 2026-05-30 (4 Reds); **DQ-14 promoted 2026-05-31**; **DQ-15/DQ-16/DQ-17 + open-componentType ratified 2026-06-01**; **DQ-18 resolved 2026-06-01 (later)** — a7 is a saved video library (`Video {title, url}`, `do-data`+`read`, data-bound `componentType:"open"` player; not DQ-17's static `external-media` node). The **round-2 completion run 2026-06-01 (later)** authored the a7 Video branch, re-emitted the self-contained AppSpec at `03-*.appspec.json`, and entered coverage. No new Red. |
| 4 | Static info page | `apps/04-static-info-page.md` | `complete` | — | — | (all ratified) DQ-2/DQ-3/DQ-4/DQ-5 cleared; self-contained AppSpec emitted, coverage entered. **Re-classified 2026-05-31** under the four-category refactor — r1 → `show`. |
| 5 | Bluesky feed viewer | `apps/05-bluesky-feed-viewer.md` | `complete` | — | — | (all ratified) First run 2026-06-03 blocked on DQ-19/DQ-20; **both ratified 2026-06-04** — DQ-19 (existing-lexicon `fields[]` = declared projection accreted by component binding) + DQ-20 (no-data `do-ui` = `open`-terminal). Self-contained AppSpec emitted, coverage entered. Ticks **`data:existing-lexicon`** + **`topology:read-appview`** (both first exercise). OQ2 confirmed closed (external read → `read`). **Re-authored 2026-06-07** (decisions.md 2026-06-07): the r1/r2 relationship revisited — under the new **consumer-cardinality criterion** (flow T15) the picker+feed collapse to **one integrated component**; DQ-20(b)'s "app-level wiring" superseded by the generalized **`parameterizes`** edge (`opensView` renamed/generalized), which #5 no longer exercises (debt → #6). |
| 6 | Public reviews board | `apps/06-reviews-board.md` | `complete` | — | — | (all ratified) First run 2026-06-07 blocked on DQ-21..24; **all four ratified 2026-06-08** — **DQ-21** per-query appview marker (`methods[].served:"appview"`, `Review` single-writer), **DQ-22** owned `Place` referenced cross-repo (first cross-repo reference; no system-id), **DQ-23** read-binds-method + query `input` slot + `parameterizes` (**P7 resolved**), **DQ-24** co-spec extension (place-list drill-down + search-before-create; **both** `parameterizes` species). **Completion run 2026-06-08** authored the full graph (4 answers · 7 reqs · 2 data types · 2 appview methods · 5 components · 2 views), emitted `06-reviews-board.appspec.json`, entered coverage. Ticks **`topology:appview`** (first), `arch:mixed`, `card:multi-datatype`, `card:req-fanin`, both `parameterizes` species. No new Red. `view:multi`/`card:component-reuse` left as debt. |
| 7 | Habit tracker (Inlay streak-calendar) | `apps/07-habit-tracker.md` | `complete` | — | — | (all ratified) Ran + completed 2026-06-16; **reframed 2026-06-21 by the DQ-35 origin collapse**. The two streak-calendar DISPLAY components (`c-streak-calendar` + `c-streak-calendar-one`) are **`origin:inlay`** (`inlayComponentRef` to a community streak-calendar Inlay component; **no provenance** — removed by DQ-35; the streak count is derived **component-internal**, no method, `served` unset — DQ-33's surviving half). Full graph: 4 answers (a1 fans to r1+r5) · 5 reqs (`do-data`×2, `read`×2, `show`) · 2 data types (both single-writer/new) · 5 components (`c-header` reused; two `origin:inlay` streak instances) · 2 views. No new Red. Ticks **`origin:inlay` on a DISPLAY component** (first exercise) + **`card:component-reuse`** (c-header). **`view:multi` re-modeled to a drill-down 2026-06-16**: a per-habit view must identify *which* habit, so `c-habit-list` → `v-per-habit` is a `parameterizes` view-target = **`view:multi-nav`** (already covered), NOT `view:multi` — which stays debt (forced by #10). Coverage entered. |
| 8 | IRL-interests calendar | `apps/08-interests-calendar.md` | `complete` | — | — | (all ratified) First run 2026-06-13 blocked on three Reds; **all ratified 2026-06-14** — **DQ-31** component-level **union render** (`bindings.union: {memberTypeIds, renderBy}` — closed member set + shared facet + catch-all member), **DQ-30** per-type **`origin` sub-object** (`{kind:"seeded", source:{name,ref?}}`, absent ⇒ manual) + agreed **co-spec extension** (one source seeds editable `Event`s alongside manual; A8 axis, OQ6 advanced, **DQ-27 discharged**, flow step **T17**), **DQ-32** **no settings construct** — persisted "customizable" = an ordinary single-writer **singleton** `Settings`. **Completion run 2026-06-15** authored the full graph (4 answers · 5 reqs · 7 data types · 0 methods · 8 components · 1 view), emitted `08-interests-calendar.appspec.json`, entered coverage. **No new Red.** Ticks **`display:union`** (first heterogeneous render), **`origin:seeded`/A8** (first data-origin mark), **`cardinality:"singleton"`** (first singleton), **`card:req-fanout`** (first — r3 → five per-kind add-forms), plus `arch:do-led`, `single-writer`, `new-lexicon`, `req-fanin`, `answer-fanout`. OQ7 (re-sync) parked; chrome `view:multi-nav` not exercised (`view:single`). |
| 10 | Audience-split profile | `apps/10-audience-split-profile.md` | `complete` | — | — | (all ratified) Run 2026-06-23, **fully Green — no Red**. Coverage-debt app forcing **`view:multi`** (multiple views, no modeled nav): owner-view vs visitor-view of one profile, split by **viewer identity** (not an in-app edge → genuinely no-nav, not a drill-down). DQ-34 (`view:multi` legal terminal state) + DQ-36 (view audience implied by topology + requirement-actor, no declared construct) pre-cleared it. Final graph: 2 answers · 2 reqs (`do-data`+`read`) · 1 data type (`dt-profile` `singleton`/`single-writer`/`new`) · 0 methods · 3 components · 2 views (`v-owner` [display+edit], `v-public` [display], no nav edge). Self-contained AppSpec emitted, coverage entered. Ticks **`view:multi`** (first), `arch:mixed`, `card:component-reuse` (`c-profile-display` in both views). Honesty guardrail passed (split by viewer identity, no `parameterizes`). |
| 9 | Media ratings + recommendations | `apps/09-media-ratings.md` | `complete` | #5, #6 | — | (all ratified) First run 2026-06-13 blocked on DQ-25..29; **all five ratified 2026-06-13** — **DQ-25** hybrid kind-discriminated media identity (owned `Media {kind,title,externalId}` + the new `external-id` field kind, authority-agnostic), **DQ-26** `served:"computed"` marker + engine location on the method (OQ5 CLOSED; **re-resolved 2026-06-22** → `servedBy:<DID>`, a referenced callable service — see below), **DQ-27** LIVE read-appview follow list (OQ6 → #8), **DQ-28** `derivesFrom` multi-corpus slot (no edge), **DQ-29** media-selection affordances (rate-flow kind-picker→catalog; read-flow search→drill-down). **Completion run 2026-06-13** authored the full graph (3 answers · 7 reqs · 3 data types · 2 methods · 6 components · 2 views), emitted `09-media-ratings.appspec.json`, entered coverage. Ticks **`served:"computed"`** (first), the first **referenced computed engine** (`servedBy:<DID>` — DQ-26 re-resolved 2026-06-22; was `origin:community-template`), **`external-id`** field (first), `topology:appview`+`read-appview`+`single-writer` together, `data:existing-lexicon`+`new-lexicon`, `card:req-fanin`/`multi-datatype`/`zero-datatype`, both `parameterizes` species. Committed-combo **referenced engine (`servedBy`)+`card:req-fanin`** covered. No new Red. `card:component-reuse` + `view:multi-nav` chrome left as debt. **The capstone is complete.** |
| 11 | Multi-page personal site | `apps/11-personal-site.md` | `complete` | — | — | **Completion run 2026-06-23, after DQ-37 ratified.** Full Green chain, self-contained `11-personal-site.appspec.json` emitted. Dataless (`know-led`, no topology/dataTypes): `a1` → 3 `show` reqs (`r1`/`r2`/`r3`) → 3 `contentNodes[]` content components (`c-home`/`c-about`/`c-links`, `origin:first-party`) → 3 views (`v-home`/`v-about`/`v-links`). `c-nav` realized on the **menu** branch (DQ-37): `componentType:"menu"`, `bindings.viewIds:[v-home,v-about,v-links]` + `bindings.nav:{navControlType:"menu", landingViewId:"v-home", items:[Home/About/Links]}`, `menuVisibleOn` omitted (all views). Honesty guardrail held — fixed authored destinations, no data type / no `parameterizes`; Links page authored static content (existing kinds). **Ticks chrome `view:multi-nav`** (the menu branch — the slate's last open display axis), plus re-exercises `card:component-reuse` (`c-nav` in all three views), `req:show`/`arch:know-led`/`data:dataless`/`card:zero-datatype`/`origin:first-party` (already covered by #4). forward-back/direct subtypes are authored-ahead (schema + T10) but NOT exercised — await a future forcing example. |
| 12 | Guided walkthrough / slideshow | `apps/12-guided-walkthrough.md` | `complete` | — | — | **Completion run 2026-06-24, fully Green — no Red** (the #10 / #11 posture over the authored-ahead DQ-37 forward-back vocabulary). Self-contained `12-guided-walkthrough.appspec.json` emitted. Dataless (`know-led`, no topology/dataTypes): `a1` → 4 `show` reqs (`r1`..`r4`) → 4 `contentNodes[]` content components (`c-step1`..`c-step4`, `origin:first-party`) → 4 views (`v-step1`..`v-step4`); `c-nav` realized on the **forward-back** branch — `componentType:"forward-back"`, `bindings.viewIds:[v-step1..v-step4]` + `bindings.nav:{navControlType:"forward-back", pageOrder:[v-step1..v-step4], landingViewId:"v-step1"}`, `prevLabel`/`nextLabel` omitted ⇒ Back/Next defaults. Honesty guardrail held — fixed authored sequence, no data / no `parameterizes`; a how-to *describes* actions but the app *presents* them ⇒ `show` (held against the imperative step phrasing). Three latent micro-Reds (end wrap-around, progress indicator, jump-to) did **not** block — none forced, none invented. **Ticks chrome `view:multi-nav` — `forward-back`** (the sibling of #11's menu), plus re-exercises `card:component-reuse` (`c-nav` in all four views), `card:answer-fanout` (a1 → r1..r4), `req:show`/`arch:know-led`/`data:dataless`/`card:zero-datatype`/`origin:first-party` (already covered). Leaves **`direct`** the last authored-ahead nav subtype un-exercised. |
| 13 | Product landing microsite (direct cross-links) | `apps/13-landing-cross-links.md` | `complete` | — | — | **Completion run 2026-06-24, fully Green — no Red** (the #10 / #11 / #12 posture over the authored-ahead DQ-37 direct vocabulary). Self-contained `13-landing-cross-links.appspec.json` emitted. Dataless (`know-led`, no topology/dataTypes): `a1` → 3 `show` reqs (`r1`..`r3`) → 3 `contentNodes[]` content components (`c-home`/`c-features`/`c-pricing`, `origin:first-party`) → 3 views (`v-home`/`v-features`/`v-pricing`); `c-nav` realized on the **direct** branch — `componentType:"direct"`, `bindings.viewIds:[v-home,v-features,v-pricing]` + `bindings.nav:{navControlType:"direct", landingViewId:"v-home", links:[{home→features},{home→pricing},{features→pricing},{features→home},{pricing→home}]}` (labels supplied: "See features"/"View pricing"/"See pricing"/"Back to home"×2). Per view, `c-nav` renders only its outgoing `fromViewId` links (no new field). Both honesty guardrails held — (1) fixed authored view→view edges, no data / no `parameterizes`; (2) the link graph stays **asymmetric / contextual** (Home→{Features,Pricing}, Features→{Pricing,Home}, Pricing→{Home}), NOT a uniform menu bar (else it collapses to #11's menu). Three latent micro-Reds (direct-vs-menu collapse, link render placement, `link` contentNode kind) did **not** block — none forced, none invented. **Ticks chrome `view:multi-nav` — `direct`** (the third sibling of #11's menu and #12's forward-back), plus re-exercises `card:component-reuse` (`c-nav` in all three views), `card:answer-fanout` (a1 → r1/r2/r3), `req:show`/`arch:know-led`/`data:dataless`/`card:zero-datatype`/`origin:first-party` (already covered). **Completes the nav family** — all three authored-ahead nav subtypes (menu / forward-back / direct) are now exercised; no nav subtype remains un-exercised. |

| 14 | AI flashcard deck (generated origin) | `apps/14-ai-flashcard-deck.md` | `complete` | — | — | (all ratified — DQ-38) Run 2026-06-26 **fully Green, no Reds** (the #13 posture — Green over the authored-ahead DQ-38 origin). Authored the full graph (1 answer · 3 reqs · 1 data type · **0 methods** · 3 components · 1 view), emitted `14-ai-flashcard-deck.appspec.json`, entered coverage. Ticks A8 **`origin:generated`** — `dt-card.origin = {kind:"generated", source:{name:"AI flashcard generator"}}` via T17, `ref` absent ⇒ first-party built-in generator (engine-as-source). `c-generate` realized `componentType:"open"` (terminal — the #3 `c-timer` generate-trigger pattern, topic is runtime). **Both honesty lines held:** engine on `dt-card.origin.source` not a `methods[]` node (no `served:"computed"`/`derivesFrom`); topic/prompt is runtime + generate logic is implementation (no prompt/model/params field). A8 open bottom now **half-closed** (`community` = #15). |
| 15 | Community cookbook (community origin) | `apps/15-community-cookbook.md` | `complete` | — | — | (all ratified — DQ-38) Run 2026-06-26 **fully Green, no Reds** (the #13 / #14 posture — Green over the authored-ahead DQ-38 origin). Authored the full graph (1 answer · 3 reqs · 1 data type · **0 methods** · 3 components · 1 view), emitted `15-community-cookbook.appspec.json`, entered coverage. Ticks A8 **`origin:community`** — `dt-recipe.origin = {kind:"community", source:{name:"community recipes"}}` via T17, `ref` absent (co-spec names no concrete recipe-lexicon NSID; the kind value carries the distinctness, as #8/#14 left `ref` absent). `c-community-import` realized `componentType:"open"` (terminal — the #14 `c-generate` / #3 `c-timer` fork-picker pattern). **All THREE honesty lines held:** (1) community ≠ `appview` — forked recipes on `dt-recipe.origin`, single-writer, **no `methods[]`** / no `served:"appview"`; (2) community ≠ `seeded` — open peer network browsed-and-forked, distinct `kind:"community"`; (3) browse = fork picker, not a standing `read-appview`. With #14, **A8's open bottom is CLOSED** (`manual`/`seeded`/`generated`/`community` all exercised). |
| 16 | Notes-to-flashcards (generation reads owned data) | `apps/16-notes-to-flashcards.md` | `complete` | #14 | — | First run 2026-06-26 **blocked on DQ-40** at T17 (the #6/#8/#9 first-run posture, exactly as anticipated): the `origin` sub-object had no slot for a generation corpus. **DQ-40 ratified + propagated 2026-06-26** (Option A — `origin.derivesFrom?:[dataTypeId]`, the write-side analog of `methods[].derivesFrom` (DQ-28), general to all non-manual kinds, no `parameterizes` edge), and the **completion run** authored the corpus edge `dt-card.origin.derivesFrom = ["dt-note"]` and emitted `16-notes-to-flashcards.appspec.json`. Final graph: 1 answer · 4 reqs · 2 data types · 0 methods · 4 components · 1 view. **Ticks the new A8-corpus `origin-corpus:derivesFrom`** (first exercise — flashcards generated *from* the user's own notes), plus incidental `origin:generated` (the value, #14), `arch:do-led`, `req:do-data`/`read`, `data:new-lexicon`, `topology:single-writer`, `card:answer-fanout`, open-`componentType` terminal. All THREE honesty lines held: still a materialized/owned/editable generated origin (corpus on `origin`, no `served:"computed"` method); the owned `dt-note` corpus ≠ #14's runtime prompt; no per-record back-link (OQ7-deferred). Begins to close the `derivesFrom`-on-origin OQ7 sliver. |
| 17 | Forked recipe with attribution (per-record provenance) | `apps/17-recipe-fork-attribution.md` | `complete` | #15 | — | **OQ7 reopener (2026-06-27), 1 of 3 — DONE.** First run 2026-06-27 **blocked on DQ-41** at T9 (confirmed at T17), the #16 first-run posture exactly as anticipated; **DQ-41 ratified + propagated 2026-06-27** (Option A — per-record provenance facet `origin.provenance:"per-record"` auto-adds a reserved `provenance`-kind field `{sourceUri:<at-uri>, author:<did>}`, the system-id parallel, general to all non-manual kinds). **Completion run 2026-06-27** authored the unblocked slot over the #15 Green prefix and emitted `17-recipe-fork-attribution.appspec.json`. Final graph: 1 answer · 3 reqs · 1 data type (+1 reserved `_source` field) · 0 methods · 3 components · 1 view. `dt-recipe.origin = {kind:"community", source:{name:"community recipes"}, provenance:"per-record"}`; the reserved `{name:"_source", type:"provenance", required:false}` field is auto-added; `c-community-import` captures it at fork, `c-recipe-list` renders "forked from @author", a from-scratch recipe carries none (mixed origin). **Ticks the new `provenance:per-record` (per-record provenance / fork attribution) axis** (first exercise), plus incidental `arch:do-led`, `req:do-data`/`read`, `data:new-lexicon`, `topology:single-writer`, `origin:community` (the value, #15), `card:answer-fanout`, open-`componentType` terminal. All THREE honesty lines held — now satisfied, not deferred: per-record ≠ type-level `origin` (instance vs. class); `_source` is a stored snapshot, not a live read; attributional ≠ DQ-22's functional reference. **#18 is now unblocked** (its dedup key reuses this provenance identity). |
| 18 | Re-syncing seeded calendar + conflict review | `apps/18-calendar-resync.md` | `complete` | #8, **#17** | — | **OQ7 reopener (2026-06-27), 2 of 3 — DONE (`complete`, 2026-06-28).** First minimal run blocked on re-sync-core **DQ-42** at T17; a clarification (local edit + remote change to the same event ⇒ whole-record `keep-user-edit` silently drops the remote change) led the user to **enrich the requirement** with a field-level **review** flow and fold it into #18 — **two layers**: (1) re-sync core — recurrence + dedup-via-#17-provenance + a **three-valued** precedence (`keep-user-edit`/`prefer-source`/**`ask-user`**) = **DQ-42**; (2) **conflict-review** — a persisted *proposed-update* record + a per-field **resolver** screen — **ratified in co-spec review (DQ-43)**: a `record-snapshot` field type + a reconcile-`form` resolver. The enriched re-run (2026-06-28) built the full Green prefix incl. the authored-ahead Layer-2 constructs and **blocked once** at T17 on **DQ-42**. **DQ-42 ratified + propagated 2026-06-28** (Option: `origin.refresh:"recurring"`; dedup IMPLICIT on `_source` — no `syncKey`; `origin.onConflict:"keep-user-edit"|"prefer-source"|"ask-user"` enforced per-record, auto-adding the reserved `_userEdited` `yes-no` field). **Completion run 2026-06-28** authored the re-sync slots over the Green prefix and emitted `18-calendar-resync.appspec.json` — **no new Red**. Final graph: 1 answer · 5 reqs · 2 data types · 0 methods · 5 components · 2 views. `dt-event.origin = {kind:"seeded", source:{name:"external event source"}, provenance:"per-record", refresh:"recurring", onConflict:"ask-user"}` with two reserved auto-added fields (`_source` provenance, `_userEdited` yes-no). **Ticks the new `origin-resync:recurring` + `conflict-review` axes** (both first exercise), plus incidental `card:answer-fanout`, `card:multi-datatype`, `view:multi-nav` (drill-down), `origin:seeded` (value), `provenance:per-record` (reuse), `arch:do-led`, `req:do-data`/`read`, `data:new-lexicon`, `topology:single-writer`, open-`componentType` terminal. All FOUR honesty lines held. **Closes the refresh/re-sync sliver of OQ7**; only #19 (subscriptions/notifications) remains. |
| 20 | Tabbed home hub (composite / slot contract) | `apps/20-tabbed-home-hub.md` | `complete` | — | — | **OQ8 forcing example — co-specified 2026-07-03; DONE (`complete`, completion run 2026-07-04).** First run 2026-07-03 **blocked on DQ-49 at T15 (confirmed at T12)** — the #16/#17 first-run posture, exactly as anticipated: full Green prefix (1 answer · 7 reqs · 2 data types · 0 methods · 5 components · 1 view) incl. **`r6.realization:"implicit"`** at the T19 gate (the DQ-47 debt, Green); the composite slot contract queued as DQ-49, nothing proposed. **DQ-49 ratified + propagated 2026-07-04** (`decisions.md` — six rulings: `bindings.slots`; thin-reference via `inlayComponentRef`; definition-owned arity + three-rung enforcement ladder; slotted children first-class + out of the view's top level; composite binds only its own requirement; value fills ≠ DQ-46 content — **resolves OQ8**). **Completion run 2026-07-04** authored `c-tabs` (`inlayComponentRef` to a community tabs definition, `origin:inlay`; binds **only r7**; `bindings.slots` = two value-shaped labels "Chores"/"Groceries" + two component-shaped ordered-pair panels [checklist + add-form]; `bindings.dataTypeIds:[]`), moved the four slotted children out of `v-hub`'s `componentIds` (final top level `[c-heading, c-tabs]`; slot placement counts at T19), and emitted `20-tabbed-home-hub.appspec.json` — **no new Red**. Final graph: 1 answer · 7 reqs · 2 data types · 0 methods · **6 components** · 1 view. **Ticks the new `composite:slot-contract` axis** (first exercise) **+ `req:realization-implicit`** (r6 — first honest claim, **clearing the matrix's last open debt**), plus incidental `origin:inlay`, `arch:do-led`, `req:*` all four, `data:new-lexicon`, `topology:single-writer`, `card:answer-fanout`/`req-fanin`, `view:single`. All four honesty guardrails held through completion (composite ≠ layout; tabs ≠ #11 menu chrome; slotted children first-class; implicit mark on r6 only). An accordion sibling would be Green over the same vocabulary (the #12/#13 pattern) — not queued. |
| 19 | Event watch with notifications (subscriptions / notifications) | `apps/19-event-watch-notify.md` | `out-of-scope` | — | — | **OQ7 reopener (2026-06-27), 3 of 3 — RESOLVED BY BOUNDARY (DQ-44 ratified 2026-07-03).** First run 2026-07-01 built the full Green prefix (1 answer · 2 reqs · 2 data types · 0 methods · 2 components · 1 view) and blocked at requirement typing (T3) on the standing subscription + out-of-UI notification, exactly as designed. **DQ-44 ratified as a boundary ruling, not a construct** (`decisions.md` 2026-07-03): subscriptions/notifications fail the **client-realizable-floor test** (the generated artifact is a static client-side app; a standing watch is *spontaneous* — nothing calls it, no floor exists — unlike appview/computed methods, which are *called* by an open client). The requirement set stays closed at four (its in-session/on-screen scope now stated); open-tab alerting explicitly parked out; the on-open check is the in-scope maximum (no new vocabulary). **No completion run, no AppSpec, no coverage axis** — #19 retires as the T0 fit framing's second canonical example, its Green prefix kept as boundary evidence. The recorded door: a future `servedBy`-shaped watcher service by DID. **Closes OQ7 in full.** |

## Next up

Any example whose prereqs are `complete` and which is not gated is **runnable**; a run that
blocks is still useful.

**Immediate next action (2026-07-30): no example is runnable or blocked — the active work is roadmap C4,
building the new wizard (plan + findings in `builder/`; the code in the sibling `../appspec-wizard` repo,
private/local-only, as of 2026-07-11). Step 2 (the template catalog) is DONE — 26 modules in
`../appspec-wizard/src/templates/`, typecheck clean, every trigger evaluated over the 17 fixture AppSpecs
(`npm test`). The step-2 findings triage is COMPLETE — all ten resolved: finding 17 (2026-07-21, T9's
third elicitation beat — required or optional per field), finding 9 (2026-07-22, Option C — a
data-bound requirement records its own `dataTypeIds`/`methodIds` edge, methods symmetric; written at
T6/T8/T16, copied by T15 onto component bindings; the session holding pens dissolved), finding 10
(2026-07-23, Option A — the asked/answered ledger is session state by design, never a document slot;
the step-3 engine persists `SessionState` alongside the working document), finding 11 (2026-07-25 —
an open realization records both halves in the document: `components[].acceptedAsTerminal?: true`, the
block-or-accept sign-off, absent = blocking hole, making completion document-computable — the
component-layer twin of DQ-47's `realization:"implicit"` — plus the open-scoped required
`components[].openDescription`, `name` back to a short label; `SessionState.acceptedOpen` dissolved;
the 13 open components across 9 fixtures updated in both repos; typecheck + 55 tests clean), finding 12
(2026-07-26, doc-wording — T4 `do-ui` / T5 `show` queue **T15 then T12**; the stale "T12 directly"
prose predated T15), and finding 13 (2026-07-26 — T6 gains a **read-serving follow-up**, asked for
every read after the type question: direct / gathered across everyone → T16 appview / worked out by
the app → T16 computed — T16's elicited routing, making the only `methods[]`-authoring template
reachable; `dataTypeIds` from T6 + `methodIds` from T16, the #6/#9 fixture shape; #5-style external
reads answer direct), finding 14 (2026-07-27 — T13 queues **T17 for every owned type**; the
manual default "I add them myself" answers it away in one step, replacing the co-spec-driven trigger
a product run can't evaluate; ratifies the transcription as-is, doc-only), and finding 15
(2026-07-27 — an existing-lexicon type's `cardinality` is **snapshotted from the consulted lexicon
at T12**, alongside the DQ-19 field projection, never asked: the record-key scheme decides,
`literal:self` ⇒ singleton, else collection, write-once on the first binding; the lexicon owns the
shape, so the wizard reads the fact rather than asking the user to state someone else's;
`LexiconFieldPick.cardinality` + the T12 mutation in the catalog; no schema shape or fixture
change), finding 16 (2026-07-28 — T3's answer-zero and read+UI fan-out become **stated escape
choices** offered alongside the two classification questions: "neither — record it and move on"
and "both — this reads data and has me act on it" (the read + do-ui cells, in that order); T3.5's
mutation reworded to per-requirement types defaulting to the classification cells in order; the
catalog already accepted both answer variants, so only the both choice joined its offered list),
and finding 18 (2026-07-30 — **T18 derives its two requirements itself**, pre-filled from
attributive type-name templates and user-confirmed, replacing driver-supplied requirement ids
nobody authored in a product run; `answerIds` point at the answers behind the re-syncing type —
the ask-user choice at T17 is the intent declaration — and `dataTypeIds` at the proposed-update
type; catalog mutation now pushes the nodes; fixture #18's r4/r5 re-narrated as T18-derived, no
fixture-data or schema change). **Next: the user
ratifies DQ-50 (worklist ordering, `notes/decisions-queue.md` — the one open queue item, queued
2026-07-18 exactly as step 2 predicted); step 3 (the worklist engine + replay harness) is blocked on
DQ-50.** On the example side nothing is runnable or blocked: every example is `complete` (or `out-of-scope` by ratified
boundary, #19), no decisions-queue item is open, **OQ8 is resolved** (DQ-49, `decisions.md` 2026-07-04 — the
composite slot contract: `bindings.slots` on the composite's component entry; thin-reference via the existing
`inlayComponentRef`; definition-owned arity + the three-rung enforcement ladder; slotted children first-class
in `components[]` and out of the view's `componentIds`; the composite binds only its own requirement; a
supplied slot value is a contract fill, distinct from DQ-46 content), and **the matrix is at ZERO open debt**
— the **#20 completion run (2026-07-04)** authored `c-tabs` over the ratified vocabulary, emitted
`20-tabbed-home-hub.appspec.json` with no new Red, opened + ticked the **`composite:slot-contract`** axis, and
ticked **`req:realization-implicit`** (r6 — the DQ-47 mark's first honest claim, the last debt). Schema ⇄ flow
⇄ decisions are in sync as of 2026-07-30. A further example runs only if the user (re)opens an axis or poses a
new forcing question — e.g. a second composite (an accordion sibling would run Green over the DQ-49 vocabulary,
the #12/#13 pattern — only worth running if the tick is wanted), the dormant `widgets[]` question (awaits a
NonDataElement-only forcing example), procedure `output` (awaits block-on-Red), or the DQ-7 curated-composite
promotion pathway. Larger unstarted directions (the agent pipeline for runs, the app-list field-testing
phase, App Wizard product items) are tracked in **`notes/roadmap.md`**.

- **OQ7 REOPENED 2026-06-27 — three forcing examples co-specified (#17 → #18 → #19).** With the matrix
  otherwise at zero debt, the user chose to reopen **OQ7** (the data-origin / over-time tail), whose three
  deferred slivers each await a forcing example. All three are co-specified `pre-spec` and **will block on Red
  by design** (the #16 first-run posture — none of the constructs is authored-ahead; each is explicitly
  OQ7-deferred in `schema/v0.md`). **Sequence:**
  1. **#17 — per-record provenance / fork attribution** (prereq #15) — **DONE (`complete`, 2026-06-27).** First
     run blocked on **DQ-41**; DQ-41 ratified + propagated (Option A — `origin.provenance:"per-record"`
     auto-adds a reserved `provenance`-kind field, the system-id parallel); completion run authored the slot and
     emitted `17-recipe-fork-attribution.appspec.json`. Opened + ticked the **per-record provenance / fork
     attribution** axis. Unblocks #18.
  2. **#18 — refresh / re-sync + conflict review** (prereq #8 **and #17**) — **DONE (`complete`, 2026-06-28).**
     Re-scoped 2026-06-28 into two layers — re-sync core (recurrence + dedup-via-#17-provenance + a three-valued
     `keep-user-edit`/`prefer-source`/`ask-user` precedence = **DQ-42**) and a **conflict-review** flow
     **ratified in co-spec review (DQ-43)** (a `record-snapshot` field type + a reconcile-`form` resolver). The
     enriched re-run (2026-06-28) built the full Green prefix incl. the authored-ahead Layer-2 constructs and
     blocked once at T17 on DQ-42. **DQ-42 ratified + propagated 2026-06-28**; the **completion run** authored
     `origin.refresh:"recurring"` + `origin.onConflict:"ask-user"` (implicit `_source` dedup; auto-added reserved
     `_userEdited` `yes-no` field) over the Green prefix and emitted `18-calendar-resync.appspec.json` — no new
     Red. Opened + ticked **`origin-resync:recurring`** + **`conflict-review`**. Closes the refresh/re-sync sliver
     of OQ7.
  3. **#19 — subscriptions / notifications** (OQ7's original question; no example prereq) — **DONE
     (`out-of-scope`, DQ-44 ratified 2026-07-03).** Run 2026-07-01; blocked at requirement typing (T3) on the
     standing subscription + out-of-UI notification, as designed. **DQ-44 resolved as a boundary ruling**: the
     pair fails the client-realizable-floor test (no honest realization exists with only the generated
     client-side app open), so it is out of declarative scope — no construct, no completion run, no AppSpec, no
     coverage axis. #19 retires as the T0 fit framing's second canonical example. **Closes OQ7 in full.**
- **#16 — DONE (run 2026-06-26; `complete`).** First run **blocked on DQ-40** at T17 exactly as the co-spec
  anticipated (the #6/#8/#9 first-run posture): the `origin` sub-object had no slot for a generation corpus.
  **DQ-40 ratified + propagated 2026-06-26** (Option A — `origin.derivesFrom?:[dataTypeId]`, the write-side
  analog of `methods[].derivesFrom`, general to all non-manual kinds, no `parameterizes` edge); the **completion
  run** authored the corpus edge `dt-card.origin.derivesFrom = ["dt-note"]` and emitted
  `apps/16-notes-to-flashcards.appspec.json`. Final graph: 1 answer · 4 reqs · 2 data types · 0 methods · 4
  components · 1 view. Ticks the new **A8-corpus `origin-corpus:derivesFrom`** axis (first exercise). All three
  honesty lines held (corpus on `origin`, not a `served:"computed"` method; the owned `dt-note` corpus ≠ #14's
  runtime prompt; no per-record back-link — OQ7). Begins to close the `derivesFrom`-on-origin OQ7 sliver. See
  `apps/16-notes-to-flashcards.md` *Established (run output)* + *Resume here*.
- **The original slate + #10–#16 are all `complete`** — every axis value has ≥1 `complete` example, every
  committed combo is covered, **A8's open bottom is closed** (`manual`/`seeded`/`generated`/`community`), and the
  new **A8-corpus** axis (origin-corpus / write-side `derivesFrom`) is now exercised by #16. Beyond #16, the
  next example would run only if a further decision (re)opens an axis — e.g. lifting the rest of OQ7
  (per-record provenance / re-sync), or a new field-type / construct.
- **#15 — DONE (run 2026-06-26, fully Green — no Red).** Second (closing) half of A8's open bottom:
  **`origin:community`** (forked-into-owned from the open peer network, distinct `kind`). Authored 1 answer · 3
  reqs · 1 data type · **0 methods** · 3 components · 1 view; emitted
  `apps/15-community-cookbook.appspec.json`; ticked A8 `origin:community`.
  `dt-recipe.origin = {kind:"community", source:{name:"community recipes"}}` (`ref` absent — the kind carries
  the distinctness). `c-community-import` realized `componentType:"open"` (the #14 `c-generate` fork-picker
  pattern). All three honesty lines held (forked recipes owned/editable on `dt-recipe.origin`, no `methods[]`
  / no `served:"appview"`; distinct `kind:"community"`, not `seeded`; browse = fork picker, not a standing
  `read-appview`). **With #14, A8's open bottom is fully closed.**
- **#14 — DONE (run 2026-06-26, fully Green — no Red).** First half of A8's open bottom: **`origin:generated`**
  (engine-as-source, prompt-only). Authored 1 answer · 3 reqs · 1 data type · **0 methods** · 3 components · 1
  view; emitted `apps/14-ai-flashcard-deck.appspec.json`; ticked A8 `origin:generated`. `c-generate` realized
  `componentType:"open"` (the #3 `c-timer` generate-trigger pattern). Both honesty lines held (engine on
  `dt-card.origin.source`, no `methods[]`; topic is runtime). **A8 bottom now half-closed** (`community` = #15).
- **#13 — DONE (completion run 2026-06-24, fully Green — no Red).** Post-slate forcing example for the
  **last** parked nav subtype — chrome `view:multi-nav` on the **`direct`** branch (a set of fixed view→view
  links carrying no parameter), the third sibling of #11's menu and #12's forward-back. Dataless product
  landing microsite: `a1` → 3 `show` reqs → 3 `contentNodes[]` components (`c-home`/`c-features`/`c-pricing`)
  → 3 views (`v-home`/`v-features`/`v-pricing`); `c-nav` realized on the direct branch
  (`componentType:"direct"`, `navControlType:"direct"`, asymmetric `links[]`: Home→{Features,Pricing},
  Features→{Pricing,Home}, Pricing→{Home}, `landingViewId:"v-home"`, labels supplied). Self-contained
  `13-landing-cross-links.appspec.json` emitted; coverage entered (chrome `view:multi-nav` — direct branch).
  The direct vocabulary was authored-ahead by DQ-37 (2026-06-23; issue 1 kept `direct` distinct from
  `parameterizes`), so the run *exercised* the branch without blocking — the #10 / #11 / #12 posture. Three
  latent micro-Reds (direct-vs-menu collapse, link render placement, `link` contentNode kind) did NOT force a
  stop — none queued, none invented. Both honesty guardrails held (fixed authored edges, no data / no
  `parameterizes`; asymmetric/contextual graph, not a uniform menu bar; `show` held). **Completes the nav
  family** — all three nav subtypes (menu/forward-back/direct) are now exercised; no nav subtype remains
  un-exercised. See `examples/apps/13-landing-cross-links.md` *Established (run output)* + *Resume here*.
- **#12 — DONE (completion run 2026-06-24, fully Green — no Red).** Post-slate forcing example for the
  **`forward-back`** chrome nav subtype (a fixed view *sequence* with Next/Back), the sibling of #11's menu.
  Dataless guided walkthrough: `a1` → 4 `show` reqs → 4 `contentNodes[]` components (`c-step1`..`c-step4`) →
  4 views (`v-step1`..`v-step4`); `c-nav` realized on the forward-back branch (`componentType:"forward-back"`,
  `navControlType:"forward-back"`, `pageOrder:[v-step1..v-step4]`, `landingViewId:"v-step1"`,
  `prevLabel`/`nextLabel` omitted ⇒ Back/Next). Self-contained `12-guided-walkthrough.appspec.json` emitted;
  coverage entered (chrome `view:multi-nav` — forward-back branch). The forward-back vocabulary was
  authored-ahead by DQ-37 (2026-06-23), so the run *exercised* the branch without blocking — the #10 / #11
  posture. Three latent micro-Reds (end wrap-around, progress indicator, jump-to) did NOT force a stop — none
  queued, none invented. Honesty guardrail held (fixed authored sequence, no data / no `parameterizes`;
  `show` held against imperative step phrasing). Leaves **`direct`** the last authored-ahead nav subtype
  un-exercised. See `examples/apps/12-guided-walkthrough.md` *Established (run output)* + *Resume here*.
- **#11 — DONE (completion run 2026-06-23, after DQ-37 ratified).** The slate's last coverage-debt app
  (chrome `view:multi-nav`), now `complete`. The Green dataless prefix (#4's machinery × three pages —
  archetype `know-led`; `a1`; 3 `show` reqs; 3 `contentNodes[]` components; 3 views; `c-nav` with Green
  `bindings.viewIds`) was finished by realizing `c-nav` on the **menu** branch per DQ-37:
  `componentType:"menu"` + `bindings.nav:{navControlType:"menu", landingViewId:"v-home", items:[Home/About/
  Links]}`, `menuVisibleOn` omitted (all views). Self-contained `11-personal-site.appspec.json` emitted.
  **Ticks chrome `view:multi-nav`** (the menu branch) — the last open display axis is closed. The
  forward-back/direct subtypes are authored-ahead (schema + T10) but NOT exercised — they await a future
  forcing example. Honesty guardrail held (fixed authored destinations; no data type / no `parameterizes`;
  Links page authored static content). See `examples/apps/11-personal-site.md` *Established (run output)* +
  *Resume here*.
- **#4 — DONE (2026-05-25).** First `complete` example; coverage entered. Validated the full loop
  including the complete + coverage path.
- **#1 — DONE (2026-05-27).** Second `complete` example; coverage entered. Self-contained
  `.appspec.json` emitted at `examples/apps/01-grocery-list-single-user.appspec.json`.
  Confirms DQ-6 (drill-down as view-level structure) and DQ-7 (`componentType` realization with
  render derived) on a data app, and ticks the committed combo **`data:new-lexicon`, hand-authored**
  — the valid-AppSpec test on a data app. Unblocks #2 (its prereq).
- **#2 — DONE (2026-05-30).** Third `complete` example; coverage entered. Self-contained
  `.appspec.json` emitted at `examples/apps/02-grocery-list-shared.appspec.json`.
  Confirms the full multi-writer-merge stack on a shared data app: `topology:multi-writer-merge`
  per-data-type (DQ-8/DQ-12), `mergeIdentity:"system-id"` with explicit framework `id` field
  (subtractive identity ratification, supersedes DQ-13), status `enum` with `tombstoneValue`
  (DQ-10/DQ-11 + OQ-flow-2 partial), and a `card:req-fanin` realization on c3 (extended to
  `componentType:"checklist"` with `componentConfig` mapping `name`→label, `status`→lifecycle).
  No new Reds surfaced.
- **2026-05-31 — Four-category refactor ratified.** `decisions.md` 2026-05-31: the closed-top
  requirement-type set is `show` / `do-ui` / `do-data` / `read` (factored by actor × substrate);
  supersedes `know`/`do`. Resolves OQ2, OQ3, A1; promotes DQ-14; closes DQ-17's classification
  side (binding-shape side still queued). #1/#2/#4 re-classified in lockstep (mechanical). #3
  unblocked on DQ-14's branch — its DQ-14-cleared work (timer-side requirements + open-
  componentType realization) is the next subagent run's job; three Reds remain on it.
- **#3 — DONE (2026-06-01 later).** Fourth `complete` example; coverage entered. Self-contained
  `.appspec.json` emitted at `examples/apps/03-meditation-timer-single-user.appspec.json`.
  The 2026-06-01 completion run cleared DQ-15/16/17 + open-componentType (timer side); the **round-2
  completion run (2026-06-01 later)** authored the a7 **saved video library** on the resolved DQ-18
  ruling: a `Video {title, url}` data type (url = embed link via the DQ-16 external-URL `text` path),
  `do-data` (save) + `read` (list) + `read` (play), the `c-video-form` / `c-video-list` /
  `c-video-player` components, the video-list→player **drill-down**, and a `v-video` detail view —
  the player realized as a terminal `componentType:"open"` data-bound component (the `c-timer`
  pattern). Final graph: 7 answers, 9 requirements, 3 data types, 6 components, 2 views. Ticks
  **`req:do-ui`** (first exercise). No new Red. NB the `external-media` content-node (DQ-17 static
  carrier) stays un-exercised — a7 uses the data-bound `open` path; chrome `view:multi-nav` also
  stays uncovered (drill-down only). Both await future examples.
- **#5 — DONE (2026-06-04).** Fifth `complete` example; coverage entered. Self-contained
  `.appspec.json` emitted at `examples/apps/05-bluesky-feed-viewer.appspec.json`.
  First run (2026-06-03) blocked on DQ-19/DQ-20; **both ratified 2026-06-04** and the completion
  authored in-session. **DQ-19** (load-bearing) — an `existing-lexicon` data type's `fields[]` is a
  **declared projection accreted by component binding**: the published lexicon is consulted live
  *only at authoring* as a field-picker, the fields a component binds are snapshotted in, and only
  that projection persists (the binding is NSID-only; drift bounded by the NSID's compatible-only-
  evolution contract — ATProto has no content version, verified against `atproto.com/specs/lexicon`)
  — so the doc stays self-contained with no live NSID resolution downstream. Field-type-set growth for un-expressible lexicon constructs
  (unions/facets/embeds) is deferred by construction (only a real binding forces it). **DQ-20** —
  the no-data `do-ui` handle-picker is `componentType:"open"` accepted as terminal (the #3 `c-timer`
  pattern).
- **#5 re-authored (2026-06-07).** Revisiting r1/r2 surfaced that the flow had **no component-formation
  step** — #5's two components fell out of a silent one-per-requirement default. Two ratified fixes
  (`decisions.md` 2026-06-07): (1) new flow step **T15** decides component grouping by the
  **consumer-cardinality criterion** (single-consumer/no-independent-purpose input folds into its
  consumer); (2) drill-down's `opensView` is generalized into the **`parameterizes`** edge (view-target
  = drill-down; read-component-target = in-place input→read), **superseding DQ-20(b)**'s "app-level
  wiring" for the two-component case. Under the default **#5 collapses to one integrated component**
  (`c-feed-viewer`, `open`, binds r1+r2+dt-post). Revised final graph: 2 answers, 2 requirements, 1 data
  type, **1 component**, 1 view. The `parameterizes` component-target species is **unexercised** — debt
  for #6. Coverage axes unchanged (the lost `componentType:"list"` exercise stays covered by #1).
- **#6 — DONE (2026-06-08).** Sixth `complete` example; coverage entered. Self-contained
  `.appspec.json` emitted at `examples/apps/06-reviews-board.appspec.json`. The first
  run (2026-06-07) blocked on the four-Red appview cluster (DQ-21..24); **all four ratified 2026-06-08**
  and the **completion run (2026-06-08)** authored the full graph over them + the agreed co-spec
  extension. Confirms owned appview aggregation: `Review` is `single-writer`, the aggregation is
  per-query (`getReviewsForPlace`/`getPlaces`, both `served:"appview"`, DQ-21 — the first `methods[]`
  nodes in the slate); `Place` is owned data referenced **cross-repo** (DQ-22, first cross-repo
  reference; no system-id); the reads **bind the method** (`bindings.methodIds`, DQ-23/P7); and **both**
  `parameterizes` species are drawn (DQ-24): place-list→place-detail **drill-down (view-target)** and
  place-search→in-place-results **component-target** (the #5 debt, now exercised). Final graph: 4
  answers, 7 requirements, 2 data types, 2 methods, 5 components, 2 views. Ticks **`topology:appview`**
  (first), `arch:mixed`, `card:multi-datatype`, `card:req-fanin`, both `parameterizes` species. No new
  Red. The "my reviews" view + review-card reuse (`view:multi`, `card:component-reuse`) deliberately
  **not** built — separate coverage debt.
- **#9 — COMPLETE (2026-06-13).** The capstone. First run 2026-06-13 composed #5 (read-appview) + #6
  (owned appview aggregation) and blocked at five entangled Reds (DQ-25..29); **all five ratified
  2026-06-13**, and the **completion run (2026-06-13)** authored the full graph over them — **no new
  Red**. Final graph: 3 answers · 7 requirements · 3 data types · 2 methods · 6 components · 2 views,
  emitted at `examples/apps/09-media-ratings.appspec.json`. The genuinely-new third layer is now
  modeled: **DQ-25** hybrid kind-discriminated media identity (owned `Media {kind,title,externalId}`
  with the new `external-id` field kind, authority-agnostic `[tmdb,isbn,musicbrainz]`); **DQ-26**
  `m-get-recommendations` is `served:"computed"` (slate's first derivation marker — does NOT tick
  `topology:appview`) with the engine location on the **method** — **re-resolved 2026-06-22** to
  `servedBy:<DID>`, a referenced callable service (was `origin:"community-template"` + `provenance`);
  OQ5 CLOSED; **DQ-27** `dt-follow` is a LIVE `read-appview` read of
  `app.bsky.graph.follow` (OQ6 seed-into-owned deferred to #8); **DQ-28** `getRecommendations.derivesFrom
  = ["dt-follow","dt-rating"]` (multi-corpus, no `input`, no edge); **DQ-29** rate-flow = kind-picker→catalog
  (folded into `c-rate-media`), read-flow = search→drill-down. Ticks **`served:"computed"`**, the first
  **referenced computed engine** (`servedBy:<DID>`), **`external-id`** (all first), `topology:appview`+`read-appview`+`single-writer`
  together, `data:existing-lexicon`+`new-lexicon`, `card:req-fanin`/`multi-datatype`/`zero-datatype`,
  both `parameterizes` species; covers the committed combo **referenced engine (`servedBy`)+`card:req-fanin`**.
  **Debt:** `card:component-reuse` (the two drill-downs target one view via two edges,
  not a reused component) and `view:multi-nav` chrome remain uncovered. See
  `examples/apps/09-media-ratings.md` *Completion run*.

- **#10 — DONE (2026-06-23).** Coverage-debt app for `view:multi`; ran **fully Green, no Red**.
  Audience-split profile (owner-view vs visitor-view of one profile, selected by viewer identity — no
  in-app nav edge). Self-contained `.appspec.json` emitted at
  `examples/apps/10-audience-split-profile.appspec.json`; coverage entered. Final graph: 2 answers · 2
  requirements (`do-data` + `read`) · 1 data type (`dt-profile`, `singleton`/`single-writer`/`new`) · 0
  methods · 3 components (`c-profile-display` `detail` reused in both views, `c-profile-edit` `form`) · 2
  views (`v-owner` = display + edit; `v-public` = display; **no nav edge**). Ticks **`view:multi`**
  (first exercise — DQ-34 legal terminal state; DQ-36 audience implied by topology + requirement-actor,
  no declared marker), `arch:mixed`, `card:component-reuse`, `cardinality:singleton` (second).
  Honesty guardrail (the #7 lesson) passed: both views about the same one profile, split by *viewer
  identity*, no `parameterizes` edge.

- **#8 — DONE (2026-06-15).** Completion run over the three ratified rulings DQ-30/31/32 (+ the agreed
  co-spec extension) authored the full graph with **no new Red**; self-contained AppSpec emitted at
  `examples/apps/08-interests-calendar.appspec.json`, coverage entered. The data-origin /
  heterogeneous-display example. Final graph: 4 answers · 5 requirements · 7 data types · 0 methods ·
  8 components · 1 view. Lands four firsts: **`display:union`** (`c-calendar` merges the five dated-item
  types into one date-keyed surface via `bindings.union {memberTypeIds, renderBy:"date"}`, DQ-31 — a
  display-time merge, not appview/computed); **`origin:seeded`/A8** (`dt-event.origin {kind:"seeded",
  source:{name}}` via T17, DQ-30 — seeded alongside manual, the other four dated types manual/no-origin);
  **`cardinality:"singleton"`** (`dt-settings`, DQ-32 — persisted "customizable" as ordinary single-writer
  singleton data, no construct); **`card:req-fanout`** (r3 fans out to five per-kind add-forms — the
  divergent-kinds consequence of DQ-31). Plus `arch:do-led`, `single-writer`, `new-lexicon`, `req-fanin`
  (`c-interest-form` binds r1+r2), `answer-fanout` (a4 → r4+r5). Parked: OQ7 re-sync (one-time seed
  modeled); chrome `view:multi-nav` (this is `view:single`). DQ-27 discharged by DQ-30.

> **2026-06-21 — origin debt closed by the DQ-35 collapse.** `origin:inlay` was reframed onto **#7**
> (its streak-calendars; see the #7 note below). The former `origin:community-template` value was
> retracted on components (a phantom) and, on methods, remodeled by **DQ-26 (re-resolved 2026-06-22)** into
> the `servedBy:<DID>` callable-service model (#9's engine). So the display-axis debt dropped to `view:multi`
> (→ #10) + chrome `view:multi-nav` (→ #11) — **both now `complete`**; only the forward-back/direct chrome
> subtypes remain authored-ahead.

**#7 run 2026-06-16 — `complete`; reframed 2026-06-21 (DQ-35 collapse).** First pass built the Green
portion and blocked on the A3 question; the completion pass laid down the streak-calendar branch. Final
graph: archetype `do-led`; answers a1–a4 (a1 fans out to r1+r5); requirements r1/r2 (`do-data`), r3
(`read`, streak), r4 (`show`, reused header), r5 (`read`, habit list); data types `dt-habit`/`dt-checkin`
(both `single-writer`, `new-lexicon`); components `c-habit-list`/`c-header` (reused)/`c-checkin-form`
(`first-party`) + `c-streak-calendar`/`c-streak-calendar-one` (**`origin:inlay`** DISPLAY components —
`inlayComponentRef`; **no provenance** (removed by DQ-35); streak derived **component-internal**, no
method, `served` unset — DQ-33's surviving half); views `v-habits-overview` + `v-per-habit` with the
reused `c-header` in both (**`card:component-reuse`**) and a **drill-down** from `c-habit-list` to
`v-per-habit` (`parameterizes` view-target, parameterized by the selected habit). No surprise Reds.
**`view:multi-nav` (drill-down) re-modeled in 2026-06-16** — the per-habit view must identify *which*
habit, which only a selection edge supplies; the first pass's no-nav `view:multi` framing left the view
unparameterized, so it was corrected to a drill-down. #7 therefore ticks `card:component-reuse` +
**`origin:inlay`** (display) as its genuine new axes; `view:multi` is **not** covered by #7. Coverage
entered. See `examples/apps/07-habit-tracker.md` *Established (run output)*.

Remaining **matrix coverage debt: none — ZERO open debt as of 2026-07-04** (every axis value + committed combo
has a `complete` example). A8 data-origin is fully covered — `origin:manual` (default), `origin:seeded` (#8),
`origin:generated` (#14), `origin:community` (#15) all exercised, so A8 is closed-bottom. The display axis is
fully covered — all three DQ-37 chrome nav subtypes (menu = #11, forward-back = #12, direct = #13) are
exercised; the nav family is complete down to every sub-axis. The **`composite:slot-contract`** axis (DQ-49)
and **`req:realization-implicit`** (DQ-47 — the last debt) were both ticked by #20's completion run
(2026-07-04).

**OQ7 is fully resolved (2026-07-03).** The 2026-06-27 reopen ran all three slivers to ground. **Sliver 1
(per-record provenance):** #17 blocked on **DQ-41**, ratified + propagated, `complete` 2026-06-27 — opened +
ticked the **per-record provenance / fork attribution** axis. **Sliver 2 (refresh/re-sync + conflict review):**
#18 blocked on **DQ-42**, ratified + propagated, `complete` 2026-06-28 — opened + ticked
**`origin-resync:recurring`** + **`conflict-review`**. **Sliver 3 (subscriptions/notifications):** #19 blocked on
**DQ-44**, **ratified 2026-07-03 as a boundary ruling** — out of declarative scope (client-realizable-floor
test), #19 `out-of-scope`, **no axis opened**. OQ7 is closed end to end.

## Run protocol (block-on-Red)

1. **Pick** the next runnable example (prereqs `complete`, not gated). See *Next up*.
2. **Read, then delegate.** First read that example's `apps/NN-*.md` yourself — its status
   header and the agreed co-spec (including any agreed co-spec extensions) — so the brief is
   grounded and you can sanity-check the run against intent. Then **delegate** to the
   `wizard-interviewer` subagent (`.claude/agents/wizard-interviewer.md`), passing that example's
   file. The intent is already agreed — the subagent runs the flow over it, it does not invent
   new intent (co-spec rule, `decisions.md`/autonomy plan).
3. The subagent applies `wizard-flow.md` templates, makes **only Green** graph edits and logs
   them, and **queues every Red** to `notes/decisions-queue.md` with full context — never a
   chosen lean. It updates this file's status row for the example.
4. **If any Red was queued** → status becomes `blocked`; stop on that example. The **user**
   reviews `notes/decisions-queue.md`, decides, and promotes the conclusion into
   `notes/decisions.md` + updates `notes/open-questions.md`. Ratifying one P/OQ can unblock
   branches across several examples at once.
5. **If no Red remains** and the graph is a self-contained AppSpec → status `complete`;
   the subagent enters the example's axis tags in `notes/coverage-matrix.md` (ledger + boxes).
6. **Repeat.** The slate may grow if a run leaves a matrix axis uncovered (`coverage-matrix.md`:
   "find an uncovered value").

## Leaving a session (exit checklist)

A session can end at any time, so the **last act before stopping** is to leave the standing
resume surfaces current — so the *next* session resumes from `README.md` (resume path) + this
file's *Next up* **alone**, with no bespoke handoff note. Needing such a note is the symptom of
this checklist being skipped. Invoke it with **`/wrap-up`** (`.claude/commands/wrap-up.md` drives
these steps).

**Owner:** the running session — the main Claude instance and the user, together. The
`wizard-interviewer` subagent never edits `notes/decisions.md`, `notes/open-questions.md`,
`notes/wizard-flow.md`, or `schema/v0.md`; keeping them current is the session's job and the user
is the ratifier.

1. **Promote the decided Reds.** For each `notes/decisions-queue.md` item the user ruled on this
   session: promote the conclusion into `notes/decisions.md`, update `notes/open-questions.md` (a
   resolved OQ keeps its line for history), and mark the queue entry `promoted`/`dropped`.
2. **Propagate into the schema/flow pair.** Reflect every newly-ratified decision in **both**
   `schema/v0.md` and `notes/wizard-flow.md`, then confirm `decisions.md` ⇄ schema ⇄ flow are in
   sync — the flow must not lag the decisions (that gap is what forced a hand-listed
   `wizard-flow.md` into a prior handoff note).
3. **Update the pointers.** Set *Next up* and the Slate status rows to the real next action, with
   whatever blocks it named.
4. **Refresh the README.** If its Current-status prose changed, update it and re-date the stamp.
5. **Final gate.** Confirm the README resume path + *Next up* alone reconstruct what a handoff
   note would say. If they don't, a step above is unfinished — complete it, or record the gap
   knowingly, before stopping.

## Coverage debt (what the slate must still demonstrate)

Tracked in full in `notes/coverage-matrix.md`; mirrored here as the queue's finish line. The
slate completes when every axis-value has ≥1 `complete` example behind it and each committed
combo (referenced computed engine `servedBy`+req-fanin — #9, DQ-26; navigate+multi-nav; know-led+dataless+zero-datatype;
hand-authored new-lexicon) has one. With #10 `complete` (`view:multi` ticked 2026-06-23) and #11 `complete`
(chrome `view:multi-nav` ticked 2026-06-23, menu branch), **every display axis box is covered.** DQ-37
ratified a three-subtype chrome vocabulary (`menu` / `forward-back` / `direct`); all three sub-axes are now
exercised — **menu (#11), forward-back (#12), direct (#13)** — so no authored-ahead nav subtype remains
unexercised; the nav family is complete down to every sub-axis. **No residual remains: A8 data-origin is
closed.** DQ-38 (2026-06-26) opened `origin.kind` to `seeded | generated | community` (schema-resolved); both
**`origin:generated`** (#14) and **`origin:community`** (#15) ran Green 2026-06-26 and entered coverage. A8 is
now closed-bottom (`manual`/`seeded`/`generated`/`community` all exercised) and there is **no residual coverage
debt** — every axis value and every committed combo has a `complete` example behind it. The two 2026-07
additions closed themselves out: the **`composite:slot-contract`** axis (opened by DQ-49, resolving OQ8) and the
`req:realization-implicit` gate mark (authored-ahead by DQ-47) were both ticked by **#20**'s completion run
(2026-07-04) — **the matrix stands at zero open debt.**
