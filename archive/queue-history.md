# Queue "Next up" history

The retired progress notes from `examples/queue.md`'s *Next up* section, moved here
verbatim. These accreted one entry per run and largely duplicate the Slate table's status
rows and `archive/status-log.md`; they are kept for the occasional nuance recorded nowhere
else. Newest first, as they stood.

**No example is queued: the next action is the user ruling on DQ-60** in
`notes/decisions-queue.md` — the last Red from the 2026-08-15 replay authorings: T16
cannot author fixture #6's methods layer (no bind-existing arm for method reuse; a
one-sided `methodIds` edge under T15-before-T16 dispatch; no `description` slot).
**DQ-58 and DQ-59 are both ratified and implemented** (2026-08-16): DQ-58 added worklist
invariant 6 (T15 waits while any T2 is pending, + the answered-T2 chain hand-off) and
routes T11 species B at the input component — **replay #21 is un-skipped and green**
(suite: 118 passed, 1 skipped). Replay #6 stays parked `it.skip` on DQ-60 alone — its
DQ-58(b) and DQ-59 divergences are now scriptable. After ruling: propagate, implement,
re-script #6's T16 steps, un-skip; #9's future replay reuses the DQ-59 arm.

**DQ-61 is ratified, propagated, and implemented (2026-08-17):** intent intake is
wizard-led — after each answer's chain drains, T2 re-offers itself ("Is there anything
else this app should do?") with a ledger-only "that's everything" exit; "new line of
thought" survives as a mid-chain interrupt and the post-exit door (decisions.md
2026-08-17, incl. the engine detail). Replays #1/#2/#3/#5 gained per-round exits, #21
dropped its event (the re-offer captures a2) — **suite: 120 passed, 1 skipped** (replay
#6 stays parked on DQ-60; its draft predates DQ-61 and the re-script folds the exits in).
**DQ-62 and DQ-63 are queued** from the same replay-#21 walkthrough review (the
after-formation wire ask; the replay event-dependency declaration convention).

**Immediate next action (2026-08-01): no example is runnable or blocked — the active work is roadmap C4,
building the new wizard (plan + findings in `builder/`; the code in the sibling `../appspec-wizard` repo,
private/local-only, as of 2026-07-11). Step 2 (the template catalog) is DONE — 26 modules in
`../appspec-wizard/src/templates/`, typecheck clean, every trigger evaluated over the 17 fixture AppSpecs
(`npm test`) — and the step-2 findings triage is COMPLETE, all ten resolved (the rulings live in
`notes/decisions.md`, 2026-07-21 through 2026-07-30). **DQ-50 is RATIFIED** (2026-07-31,
`decisions.md`): worklist dispatch is **depth-first per answer** — the engine finishes one answer's
chain of follow-ups before starting the next, via an answer-provenance tag on queued invocations —
plus four ordering invariants; the rule is stated in `notes/wizard-flow.md` *Two layers*, and the
**2026-08-01 addendum** pins the within-chain order (queued order, invariants as overrides) and the
harness script format (each step asserts the expected question). **Step 3 is IN PROGRESS —
milestones 1–2 done 2026-08-01**: the worklist + dispatcher (`../appspec-wizard/src/engine/worklist.ts`,
provenance tags, depth-first dispatch, the four invariant overrides, dedup; 16 synthetic-session tests)
and the engine shell (`../appspec-wizard/src/engine/engine.ts` — the ask/answer loop over the catalog,
worklist sync after every mutation, DQ-50 provenance by transitive descent, session save/load, emission;
12 synthetic-session tests) — typecheck + all 83 tests clean. Building the shell surfaced **finding 19**
(`builder/transcription-notes.md`) — the ratified first-queued-first-asked within-chain order let
sibling requirements' earlier-queued questions interrupt the data-modeling sub-flow — **resolved the
same day as DQ-50 addendum 2** (`decisions.md` 2026-08-01): a fifth ordering invariant, **the
data-modeling sub-flow holds the floor within its chain** (while any T7/T8/T9+subs/T13/T14/T17/T18
invocation is pending in a chain, that chain's non-family invocations defer), implemented in
`worklist.ts` and asserted by the engine's full-chain test — typecheck + all 87 tests clean. **The
decisions queue is EMPTY and no finding is open. Next: step-3 milestone 3 — the replay-harness
scaffolding** (answer scripts asserting the expected question at each step, id injection, structural
compare), then replay #1 (`builder/README.md` step 3). On the example side nothing is runnable or blocked: every example is `complete` (or `out-of-scope` by ratified
boundary, #19), no decisions-queue item is open, **OQ8 is resolved** (DQ-49, `decisions.md` 2026-07-04 — the
composite slot contract: `bindings.slots` on the composite's component entry; thin-reference via the existing
`inlayComponentRef`; definition-owned arity + the three-rung enforcement ladder; slotted children first-class
in `components[]` and out of the view's `componentIds`; the composite binds only its own requirement; a
supplied slot value is a contract fill, distinct from DQ-46 content), and **the matrix is at ZERO open debt**
— the **#20 completion run (2026-07-04)** authored `c-tabs` over the ratified vocabulary, emitted
`20-tabbed-home-hub.appspec.json` with no new Red, opened + ticked the **`composite:slot-contract`** axis, and
ticked **`req:realization-implicit`** (r6 — the DQ-47 mark's first honest claim, the last debt). Schema ⇄ flow
⇄ decisions are in sync as of 2026-08-01. A further example runs only if the user (re)opens an axis or poses a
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

**#22's two-wall arc closed (retired 2026-08-28).** DQ-66 (the navigation question firing
before its pages existed) was ruled 2026-08-27: placement before navigation (invariant 7),
re-ask on top-level growth, decline leaves the menu untouched, an unreachable-view gate item;
propagated to flow + engine, and #22 re-driven the same day — the menu re-offer behaved as
ruled, all four rounds opened, and the run walled at the round-4 method question (T16): the
follows-filtered lens, queued as DQ-67 (five options, all five trialed in
`../appspec-wizard-trials/dq67-opt1..5`, comparison + *Prepared for ruling* block written
2026-08-27). DQ-67 was ruled 2026-08-28 for option 1 — the caller-relative `scope` slot on
aggregation methods — promoted, propagated (schema, flow, engine lift of `trial/dq67-opt1`),
and #22 re-driven to **emission** by replaying the option-1 trial path (317 steps, floor
matched throughout, document identical to the trial's). #22 `complete`; C4 step 4's done-gate
closed; roadmap B ungated on its engine side.
