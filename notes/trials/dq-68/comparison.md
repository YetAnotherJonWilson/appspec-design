# DQ-68 — comparison of the option trials (2026-08-29)

Evidence: `notes/trials/dq-68/option-1.md`, `option-2.md`, `option-3.md`; the DQ-68 entry in
`notes/decisions-queue.md`; the original run's digest `notes/trials/24-demand-sites/digest.md`;
the trial sessions `../appspec-wizard-trials/dq68-opt{1,2,3}/sessions/trial-24.json` (options 2
and 3 also `trial-24.appspec.json`); each worktree's git diff against base `0ca910a`; and a fresh
`npm run typecheck` + `npm test` in each worktree. Every number below was re-checked against the
files, not copied from the reports. No recommendation is made here; the ruling is the user's.

## 1. What was compared

**The decision.** "Can an aggregation's caller-relative scope name the caller's own records
themselves?" (`DQ-68`). In plain terms: the wizard's method question (T16, where the builder
describes a server-side query) has a *scope* slot that can narrow a gather-from-everyone query to
"records whose author, or one field, is one of the values of a field in a collection I own". The
Demand board needs a read that keeps every Ask record pointing at *one of my own Request records*
— a match against records, not against a field's values — and the slot could not say it.

**The app driven.** Example #24, the "Demand" board: people post a request ("comedian X should
come to Minneapolis"), others join it to show demand, and anyone can *ask* a request's owner to
merge a similar request into theirs or to hand over ownership. The original session walled at
step 129 on the read "see the asks aimed at my requests" (r13). Every trial replayed the original's
128 accepted answers unchanged (floor-checked), then answered from step 129 onward.

**The options tried.**
- **Option 1 — widen the scope grammar:** let the scope name a collection with no field, meaning
  "the records themselves", with an engine rule that the matching field must be a reference to
  that collection. Engine change.
- **Option 2 — call the read a derivation:** keep the grammar as is; serve the read as `computed`
  over Ask and Request (`derivesFrom`) with the rule written in the description. Guidance-text
  change only.
- **Option 3 — put the rule in prose:** keep the grammar as is; serve the read as an unscoped
  gather-from-everyone `appview` query with the rule written in the description. No change at all.
- **Option 4 — drop the Ask record (co-spec change):** not trialed; the read disappears because
  people ask out of band and the owner just sets the link.

## 2. The table

| option | change made | typecheck / tests | how far #24 got | new walls hit | other rules touched | propagation drafted? | size of change |
|---|---|---|---|---|---|---|---|
| **1** widen scope: "the records themselves" | `in.field` made optional in the scope type; a refusal rule that when the field is absent, the matching side must be a reference field pointing at that same collection (author-match refused); one "(the records themselves)" choice added per collection in the pick-list, before that collection's fields; prompt and guidance reworded | typecheck clean; **172 / 172 pass** (verified). Report: first run after the change 169 / 171, the 2 failures being OQ9(b) header-sort tests whose exact-equality expectations encoded the old choice list; both updated, 1 new test added | **Wall at step 130.** Step 129 (r13, the DQ-68 question) answered with `scope: {by:{field:"request"}, in:{dataTypeId:"dt-request"}}` and **accepted** — the DQ-68 wall clears in one answer. Round 3 components, round 4, the generation gate and emission never reached: 2 of 4 rounds fully expressed, round 3 data-bound only | **Yes, one:** `no-legal-answer` at the very next question, the method question (T16) for r12 — pressure point 1, the supporter count that must include supporters of any request merged into it. The driver declared the read *parameter*-relative (which request is on the page), so the caller-relative scope, including the new widening, cannot express it; the co-spec's "if no honest slot exists: wall" was followed. Verified: the wall record's floor lists the 19 scope entries including the new records-themselves ones | The OQ9(b) header sort (two tests' expectations, logic untouched); the answer-shape catalog `docs/replay-authoring.md`. Reported unchanged: worklist, T6 routing, T15, T19, emission, the fill-empty-only revisit rule. Ripple predicted by the entry confirmed: Request's records-themselves entry sits under *Shared collections*, not *Your own* | **Yes** — `docs/proposed-flow-DQ-68-option-1.md` (94 lines): replacement T16 heading tag, intro sentences, whole scope bullet; names the schema, decisions, and catalog edits | Source: 3 files, `t16-method.ts` 36, `appspec.ts` 11, `engine.test.ts` 51 lines; plus 7 lines in the catalog doc. Roughly 105 lines of source and doc, plus the 94-line draft and replay helpers |
| **2** `computed` + `derivesFrom` | One sentence appended to T16's guidance and one template note, telling the builder that a match on the caller's own records themselves is served as a derivation with the rule in the description. No engine behaviour changed — the payload was always legal | typecheck clean; **171 / 171 pass** (verified); no test added | **Emitted, step 160.** r13 answered `served:"computed"`, `derivesFrom:["dt-ask","dt-request"]`, no scope, no input; accepted. Round 3 completed (ask form, asks list, "mark as merged" joined into the my-requests list, merged-supporters joined into the supporters list); round 4 completed (Settings singleton with one enum field, settings form, settings page, menu re-offered and accepted). Gate surfaced nothing. Document: 4 answers, 14 requirements, 6 types, **4 methods**, 12 components, 4 views (verified) | **None.** Pressure point 1 (r12) reached at step 130 and answered by driver judgment: **bound the existing `getSupporters`** (`{arm:"existing"}`), so the merge-following lives only in r12's requirement text; the method's description still says "pointing at the given request" and no door revises a description | (a) **Header re-sort:** at step 130 Ask's four fields moved from *Shared collections* to *Your own collections* (verified in the transcript's groups), because the OQ9(b) sort counts a type as communal only when an appview method returns it; a `computed` one does not. A mislabel, not a block. (b) `derivesFrom` is unvalidated (any strings accepted; the DQ-60 rule is not applied there). (c) The read does not tick the A7 appview axis. (d) **Incidental, independent of DQ-68:** at the round-4 grouping question the driver took the *wire* arm with the settings form as the input end (step 155) and the drill question wrote `c-settings.parameterizes = c-board` (step 157; verified in the document). The flow prose reserves that edge for a do-ui input; the settings form is do-data, and the engine did not refuse | **Yes** — `docs/proposed-flow-DQ-68-option-2.md` (103 lines, committed): T16 heading, intro, `served`, `derivesFrom`, `scope` and engine bullets; says DQ-67's ruling point 2 must be reopened | Source: 1 file, `t16-method.ts`, 2 lines added, 1 changed. Plus the 103-line draft and six helper scripts |
| **3** unscoped `appview`, rule in prose | Nothing in `src/`. r13 answered as a new appview query returning Ask, no scope, no input, with the rule in the description | typecheck clean; **171 / 171 pass** (verified); identical to base | **Emitted, step 159.** Same rounds as option 2: round 3 completed with the same two joins; round 4 completed with the same Settings singleton and menu. Gate surfaced nothing. Document: 4 answers, 14 requirements, 6 types, **5 methods**, 12 components, 4 views (verified) | **None.** Pressure point 1 (r12) reached at step 130 and answered by driver judgment: **authored a new appview query** `getSupportersIncludingMerged` (input Request, returns Support) with the link-following in its description. Consequence (verified): the supporters list component now binds **two** methods, both returning Support, and no question asked which one it renders | None in source. Two findings in the emitted document: (a) stripped of descriptions, `getAsksOnMyRequests` is **shape-identical to `getBoard`** — appview, query, returns a list, no scope, no input (verified) — so the shape alone reads as an everyone's-asks feed the co-spec says does not exist; (b) the DQ-32 settings-drives-board edge was **not** drawn — the driver took the plain grouping arm at step 155, no question offered the edge, and `c-settings-form` has no `parameterizes` (verified). Note the contrast with option 2: same flow, different driver reading of the same grouping question | **Yes** — `docs/proposed-flow-DQ-68-option-3.md` (69 lines): T16 heading, intro, a paragraph on the scope bullet, one sentence on the engine bullet; names schema comment and decisions edits | Source: 0 files, 0 lines. Plus the 69-line draft and two helper scripts |
| **4** drop the Ask record | **Not trialed** (needs the user's co-spec edit first). Per the entry: not an engine option; the read disappears | n/a | n/a — the entry says pressure point 1 (the merged-supporters count) becomes the next method question on the floor, which options 1–3 have now shown is itself either a wall or a prose-carried read | n/a | Per the entry: none in the schema; #24's co-spec changes; the merge/ownership *asking* feature is lost, and the user chose the Ask record knowing this was the fallback | no | Co-spec text only |

## 3. What the evidence settles, and what it does not

**Settled by the trials.**
- Option 1's widening is buildable at small size (about 105 source and doc lines, one new test,
  two old-expectation tests updated), typechecks, and clears the DQ-68 wall in one accepted answer
  that reads exactly as the entry's example. Emission under option 1 was never observed.
- Options 2 and 3 each take #24 to an emitted document with no new wall, no refusal, and a clean
  generation gate; option 2 needs a three-line guidance edit for the route to be visible on screen,
  option 3 needs nothing.
- Pressure point 1 (supporters across a merge) is parameter-relative, so no DQ-68 option reaches
  it: under all three the screen offers nothing that says "follow the `mergedInto` link". Whether
  it walls or not was purely a driver reading (option 1 walled; options 2 and 3 answered in prose,
  two different ways).
- Under option 2 the OQ9(b) header sort re-files Ask under *Your own collections* the moment the
  read is declared `computed`; under option 1 Request's records-themselves entry sits under
  *Shared collections*. Both are sorts, not filters; neither blocked anything.
- Under option 3 the asks query and the board query are indistinguishable in shape; only the
  description differs.
- Incidental, not about DQ-68: the engine accepts a do-data form (the settings form) as the input
  end of a wire, and writes a `parameterizes` edge from it; the flow prose describes that edge for
  do-ui inputs only. Option 3's driver did not take that door, so the same flow produced two
  different documents at that point.

**Not settled — the user's to rule.**
- Is "the records the caller owns" a first-class thing a scope may name, or does the scope grammar
  stay at its DQ-67 minimum on its first forcing example?
- Is "the asks aimed at my requests" the app's identity the way #22's follows lens was, so that
  carrying it in description prose is the reading DQ-67 declined — or a bounded exception?
- Is a query that returns existing records unchanged, fewer of them, acceptable as a `computed`
  derivation here, given DQ-67's ruling said the opposite for #22?
- For pressure point 1: does following a reference link from the input parameter need a slot of
  its own (a parameter-relative join), or does link-following stay in prose? And is binding the
  existing `getSupporters` with a stale description an honesty gap or a description-revision gap?
- May a do-data form be the input end of a `parameterizes` wire (DQ-32's setting-drives-a-read
  case), or should the engine refuse it?
- Is the loss of the asking feature (option 4) a product change the user wants?
- Nothing here says what a generator would build from any of the three documents; no generator
  was run.

## 4. Disagreements between reports and transcripts

- **None material.** Every headline claim was confirmed: step numbers, entry counts (130 / 160 /
  159), the wall's location and kind under option 1, the two answers at steps 129 and 130 under
  each option, the emitted counts, the `parameterizes` edge present under option 2 and absent
  under option 3, the two-method supporters list under option 3, the header groups at step 130,
  and the test and typecheck results.
- **"0 rejected payloads"** (all three reports) cannot be confirmed from the session files: the
  transcript records accepted answers only, so the count is each driver's claim — the same caveat
  the original digest raised.
- **Option 1's "169 passed / 2 failed" first run** is as reported; only the final 172 / 172 was
  re-run here.
- Option 2's report lists its diff-stat as one source file only and mentions the draft and helper
  scripts in prose; the commit does contain the 103-line draft (`docs/proposed-flow-DQ-68-option-2.md`).
  Consistent, just spread across two sentences.
