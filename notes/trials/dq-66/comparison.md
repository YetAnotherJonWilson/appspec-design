# DQ-66 — comparison of the four option trials

Evidence for a ruling, not a ruling. Every claim below was checked against the trial's
session transcript, its `git diff main`, and a fresh `npm run typecheck` / `npm test` in its
worktree (baseline `appspec-wizard` main, commit `bf7ffe5`: 156 tests, verified passing).

## 1. What was compared

**The decision** — "the navigation question fires before the pages it should link exist, and
it never re-fires" (`DQ-66`). The wizard proposes a menu (template T10) as soon as an app has
two pages. In app #22 the first pages to exist were six *detail* pages (created the moment
the builder said "clicking a catalog item opens its page"), while the six *catalog* pages a
menu actually needs are only created at the end of the round, in the placement pass
(template T20). The question is asked once, ever, so the original run could only decline it
or answer it wrongly; it declared a wall at step 105.

**The app driven** — #22 "If you like…" (`examples/apps/22-if-you-like.md`): six shared
catalogs (movies, songs, albums, musicians, books, authors), create-a-missing-thing, follows
with a one-time Bluesky import, and recommendations on a thing's page seen only from people
the reader follows. Each trial replayed the original 104 answers verbatim to the wall's floor
and drove on from the co-spec.

**The options tried** (each on its own branch off `bf7ffe5`, worktree
`../appspec-wizard-trials/dq66-optN`, session `sessions/trial-22.json`):

1. **Placement precedes navigation** — the worklist holds the menu question back while any
   placement question is pending.
2. **Re-offer navigation whenever the page set grows** — the menu question loses its
   once-ever ledger; each firing proposes a menu over the pages that exist now; the latest
   answer replaces or removes the earlier menu.
3. **A "revisit navigation" door** — a new user event that re-opens the declined menu
   question deliberately, once the real pages exist.
4. **Forward references in the menu answer** — the builder may name page ids that do not
   exist yet; the promise is checked only at emission.

## 2. The table

| option | change made | typecheck / tests | how far #22 got | new walls hit | other rules touched | propagation drafted? | size of change |
|---|---|---|---|---|---|---|---|
| **1** placement first | A seventh dispatch invariant in the worklist: a queued T10 is ineligible while any T20 is pending. T10's template, trigger and ledger untouched. | clean / **158 pass** (156 + 2 new worklist unit tests), 0 fail | Rounds 1–3 complete (browse; create; follows + import). Round 4 (recommendations) data-modeled, then **wall at the first method question** (T16, `r-movie-recs`, step 270). T10 fired once, at step 111, over 12 pages, after the six placements; six-item menu. The follows page (round 3) never joins the menu and no question re-offers it. A labeled probe session past the wall emitted with the follows page unreachable and no gate item. | `no-legal-answer` at T16 (co-spec pressure point 1). | None: no template, engine sync step or route changed. The rule sits above the DQ-50 chain preference and is deadlock-free because T20 is never deferred. | Yes — `docs/proposed-flow-DQ-66-option-1.md` (69 lines): a seventh bullet in the flow's invariant list, T10 trigger, one T20 and one T11 sentence. | src: 2 files, +36 / −2 (14 non-test lines). |
| **2** re-offer on growth | T10 trigger becomes "two or more pages and the page set differs from the one I last asked about" (new session field `navViewSet`, persisted); T10 re-opens itself through the existing DQ-53 `reopens` hook; a keep/customize at a re-offer replaces the existing menu (in place if the same id), a decline removes it. | clean / **156 pass** (no new tests), 0 fail | Rounds 1–4 complete; the driver split round 4 into two intents (add a recommendation, a4; the follows lens, a5). **Wall at the first method question** (T16, `r-recs-movie`, step 303). T10 fired **three times**: step 105 over six detail pages — declined; step 112 over twelve — six-item menu; step 185 over thirteen — seven-item menu including the follows page, replacing the first in place. Did not re-fire in rounds 2 or 4 (page set unchanged). Emission never reached. | `no-legal-answer` at T16 (pressure point 1). | Trigger also drops the "no menu exists yet" clause; first use of `reopens` on the answering template itself; ~20 lines of replace/remove logic in T10's mutate (the "revision machinery" the entry's cost line names); `SessionState` and the serialized session gain a field. Worklist, T11, T19, T20 untouched. | Yes — `docs/proposed-flow-DQ-66-option-2.md` (103 lines): T10 trigger, a new "last firing binds" bullet, the ledger paragraph of *Two layers*, one T20 and one T11 clause. | src: 3 files, +62 / −12. |
| **3** revisit door | New engine method `revisitNav()` and user event `revisit-nav`: refused if a menu already exists or fewer than two pages exist; otherwise queues T10 directly (bypassing the ledger), marked `routed` so the stale sweep leaves it alone. Driver and replay harness learn the event. T10 untouched. | clean / **160 pass** (156 + 4 new engine unit tests), 0 fail | **All four rounds complete; emitted.** T10 at step 105 over six detail pages — declined; placement minted the catalogs. Rounds 2–4 expressed (one rejected answer at step 173, a T15 grouping refused by the DQ-64 no-overlap rule, recovered). `revisit-nav` at step 304 (quiescent, 13 pages); T10 back at 305, chainless, seven-item menu; nav placement at 306; `request-generation` at 307 surfaced nothing; emitted: 27 requirements, 13 types, 12 methods, 28 components, 13 views, menu on all 13. | **None declared.** The same T16 floor the other three walled on was answered `served: appview` with the follows filter in the description prose only, and flagged for review (see §3). | Leans on the existing item-level `routed` sweep exemption (DQ-58(b)); event plumbing in `driver.ts` and `replay.ts`; `docs/driving.md` and `docs/replay-authoring.md` lines. No worklist, trigger or ledger change. | Yes — `docs/proposed-flow-DQ-66-option-3.md` (78 lines): T10 trigger plus a "sixth user event" bullet, one T20 and one T11 sentence, the event enumeration, an OQ-flow-4 paragraph. | src: 4 files, +180 / −2 (149 are tests; 31 non-test). Docs: 3 files, +88 / −1. |
| **4** forward references | T10 gains a `guidance` hint ("your menu may name pages that don't exist yet…") and lists the pages that exist now plus a forward-reference line; `Engine.holes()` gains "every menu page id must name a page" at emission; `Engine.present()` now surfaces `guidance` for every template (it never had). | clean / **157 pass** (156 + 1 new holes test), 0 fail | Rounds 1–3 complete; round 4 data-modeled, then **wall at the first method question** (T16, `r-recs-movie`, step 275). T10 answered once, at step 105, with a seven-item menu naming **seven pages that did not exist** (six catalogs + follows); the six catalog pages were minted by the nav's own placement question at step 112, the follows page at step 186 — every promise kept. A side session replayed to step 186 emitted (gate empty); a second side session replayed to step 112 and finished early walled `incomplete-document` naming the unkept `v-follows` promise, with no question or event left to re-open the menu. | `no-legal-answer` at T16 (pressure point 1). Side session: `incomplete-document` at finish — a dead end, not in the main session. | Emission-time validation (new code; no nav validator existed before); `guidance` presentation for all templates (T12's and T15's hints become visible — checked only by the suite passing); T10's options go from static to computed. Worklist, T11, T19, T20 untouched. | Yes — `docs/proposed-flow-DQ-66-option-4.md` (70 lines): T10 response mode, mutation, a new *Forward references* bullet, T20 interplay, a note that T19 is unchanged. | src: 3 files, +57 / −2. Plus two harness scripts (94 lines) in `sessions/`. |

## 3. What the evidence settles and what it doesn't

**The one floor where the four sessions diverged.** All four reached the same round-4 method
question (T16, "is this an existing query or a new one — name it, its kind, how it is served,
what it returns, its caller parameter") for the first "recommendations from people I follow"
read, with the identical prompt and identical choices (`getMovies … getAuthors, new, query,
procedure, served: appview / computed / unset`). **Options 1, 2 and 4 declared
`no-legal-answer` there; option 3 answered it** (`served: appview`, input the thing on the
page, returns the recommendation list, the follows filter stated only in the description
text) and flagged the prose-only dependency for the user. No option touches T16, the
serving question (T6), or the methods schema, so **this difference is the driver's judgment,
not the option's**: the three wall declarations reason that a filter carried only in free
text is not a declaration; the option-3 driver reasons that a method declares its
input/output shape and the filter is implementation. One session-level difference of the
same kind: the option-2 driver attached the Follow type to each read at the attach loop
(T6, steps 291–296) before walling; the other three attached only the recommendation type.
Had the option-3 driver walled, its outcome would read "wall at T16 before the revisit was
ever fired", and only its four unit tests would speak for the door.

**Settled by the trials:**

- Every one of the four mechanisms carries #22 past the navigation wall; none disturbs any
  of the 19 existing replays; typecheck is clean on all four branches.
- **Why T10 jumped ahead:** the placement items are chainless (T20 is a global template) while
  the drill-down-queued T10 carried the intent's chain tag `a1`; the DQ-50 dispatch rule
  prefers items of the chain in progress (`Worklist.next()` on main: the in-chain pool is
  taken first), so the tagged T10 beat six earlier-queued placements. The queue entry's
  phrase "trigger-order" is imprecise. Options 1 and 3 state this; options 2 and 4 are
  silent on it and nothing in their diffs or transcripts contradicts it.
- **The import fits `seeded`, one-time:** all four sessions answered T17 for the Follow type
  `kind: seeded` with no refresh, no provenance, no conflict rule (option 1 without a
  `sourceRef`; the others `app.bsky.graph.follow`); none walled; all four flag the reading
  for the user because the co-spec's gloss of `seeded` ("subscribe to a stream") is narrower
  than the template's own "or is it a one-time import?" arm. All four agree.
- The next wall for #22 is the co-spec's anticipated pressure point 1 at T16, and it is
  independent of DQ-66 (three of four hit it; the fourth reached the same floor).
- Only option 1 stops the early firing itself; options 2, 3 and 4 still put the menu question
  over six detail pages first, and each needs the builder to know what to do there (decline
  and wait, or promise) with no sentence on the screen saying so.
- The "never re-fires" half of DQ-66, seen as a state: under option 1 the round-3 follows
  page sits outside the menu with no door and the probe emitted silently; under option 2 the
  third firing picked it up unprompted; under option 3 the door works only if fired after the
  last top-level page and cannot fire again once a menu exists; under option 4 only because
  the builder promised the page in advance.
- Emission after the fix was reached in option 3's main session, option 1's labeled probe,
  and option 4's side session; never in option 2.
- The suite is blind to all four: no fixture reaches the drill-down-plus-chrome-navigation
  state. The only coverage of the new paths is the driven session plus the new unit tests
  (two in option 1, four in option 3, one in option 4, none in option 2).

**Not settled — product judgment, yours to rule:**

- Should the wizard ever ask about navigation before the pages a menu would link exist, or
  is deferring the question until placement has run the right shape for every app?
- When a later round adds a top-level page, should the menu be revised automatically, on
  request, or not at all? Does replacing a whole-created menu count as the revision machinery
  the flow deliberately lacks?
- Is a forward promise to a page that does not exist yet acceptable, given that DQ-52 and
  DQ-60 chose explicit doors over promises, and what should happen when a promise is broken
  (option 4 as written ends in a dead end at finish)?
- Is "decline now, come back later" legible to a builder without a prompt sentence saying it?
  (Options 2 and 3 both depend on the builder knowing this.)
- Should the default menu proposal include drill-down detail pages at all? All four sessions
  saw a 12- or 13-item default and trimmed to six or seven; separate from DQ-66 but hit by
  every option.
- At the method question: is the follows filter carried in prose an honest expression of the
  app's only lens, or a wall needing its own queue entry (a filter / caller-relative corpus
  slot for aggregations)?
- Is `seeded` with no refresh an honest origin for a one-time selective copy?
- One catalog page per kind (what all four drivers chose) or one page holding six catalogs
  (what the placement question's default proposes)?

## 4. Disagreements between reports and transcripts

None material. Checked and confirmed for every trial: transcript length and composition
(270 / 303 / 307 / 275 entries; events 3 / 4 / 5 / 3; rejections 0 / 0 / 1 / 0), every T10
firing's step and answer, the T17 Follow-origin answers, the wall's floor and `need`, the
document counts at the end, the test counts, and the propagation drafts' existence. Small
notes:

- Option 1's report says the pending queue was empty when T10 fired at step 111. The
  presented question carries no pending list, so this comes from the session snapshot, not
  the transcript; nothing was asked between the sixth placement and T10, which is consistent.
- Option 2's report gives the engine change as "74 lines across three files"; the numstat is
  +62 / −12 across three files (74 changed lines counted both ways).
- Option 3's transcript records no explicit `finish` entry; its `emitted` status and the
  `trial-22.appspec.json` file confirm emission after the `request-generation` event at
  step 307.
- Option 4's document has 28 requirements where the others have 27: its driver modeled
  "unfollow" as a separate requirement. A co-spec reading, not a report error.
- The queue entry itself attributes the early firing to trigger order; all four transcripts
  show the chain preference (above). That is a disagreement between the entry and the
  evidence, not between a report and its transcript.
