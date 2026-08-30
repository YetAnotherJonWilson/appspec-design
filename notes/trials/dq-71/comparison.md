# DQ-71 — comparison of the option trials (2026-08-30)

Evidence: `notes/trials/dq-71/option-1.md`, `option-2.md`, `option-3.md`; the DQ-71 entry in
`notes/decisions-queue.md`; #24's co-spec and run records; the trial sessions and emitted
documents in `../appspec-wizard-trials/dq71-opt{1,2,3}/sessions/`; each worktree's git diff
against base `84ed98a` (main with the ratified DQ-68 scope); and a fresh `npm run typecheck` +
`npm test` in each worktree. Every number below was re-checked against the files, not copied
from the reports. No recommendation is made here; the ruling is the user's.

## 1. What was compared

**The decision.** "Can an aggregation follow a reference link from its input parameter?"
(`DQ-71`). In plain terms: on the Demand board, a smaller request can be *merged* into a
surviving one by pointing a `mergedInto` link at it, and the surviving request's page is then
supposed to count the merged request's supporters too. The query behind that count takes the
page's request as its one parameter and must also gather supports of any request whose merge
link points at it — it follows a link *from the selected record*, not from the caller, so the
caller-relative scope slot (including DQ-68's new form) cannot say it, and the wizard's method
question (T16) offered nothing that could. The prior session declared a wall there rather than
pick a misleading answer.

**The app driven.** Example #24, the "Demand" board: people post requests ("comedian X should
come to Minneapolis"), others join them to show demand, similar requests get merged. The
canonical session walled at step 130 on the merge-crossing supporter count (r12). Every trial
replayed the original 129 accepted answers with the floor checked at each step, then answered
from step 130 onward. **All three trials reached emission — the first emissions #24 has ever
produced** — completing rounds 3 and 4, which no prior session had reached.

**The options tried.**
- **Option 1 — a parameter-relative slot:** new declared vocabulary, an optional `inputFollows`
  slot on a method naming one type + reference field, meaning "records whose named field points
  at the selected input record count with it" — one link, one backward hop, engine-typed with
  refusals. Engine change.
- **Option 2 — link-following stays prose:** a fresh appview query with `input: dt-request`,
  no scope, the follow-the-link rule stated only in the method's free-text description; one
  guidance sentence added so the license is visible at the screen. Presentation change only.
- **Option 3 — bind the existing `getSupporters` as-is:** one click on the bind-existing arm;
  the count silently means more than the method's description says. No change at all.
- **Option 4 — the count does not cross merges (co-spec change):** not trialed; the user's alone.

## 2. The table

| option | change made | typecheck / tests | how far #24 got | new walls hit | other rules touched | propagation drafted? | size of change |
|---|---|---|---|---|---|---|---|
| **1** parameter-relative slot (`inputFollows`) | New optional `inputFollows: {dataTypeId, field}` slot beside `scope` on methods; T16 validates it (appview-only, `input` required, field must be a reference pointing at the input's type — six refusal paths, each exercised by a checked script against the real document) and writes it as a declared fact; T16's prompt gains one sentence, guidance one, and the choice list a third header listing every reference link as `input follows: <type>.<field>` (verified on the step-130 floor: six entries, all typing-legal for `dt-request`, only one the product's truth — the standing over-inclusive menu posture on a third group). One backward hop, not transitive, authoring arm only | typecheck clean; **172 / 172 pass** (verified), identical to baseline — no replay asserts T16's wording, so silence is weak evidence for the new presentation | **Emitted, step 160** (verified). Step 130 accepted `getSupportersAcrossMerges` with `input: dt-request` + `inputFollows: dt-request.mergedInto`; rounds 3 and 4 completed; gate surfaced zero items. Document: 4 answers, 14 requirements, 6 types, **5 methods**, 12 components, 4 views (verified). Pressure point 1 expressed *in vocabulary* — a generator or verifying client could read the join from the two slots, asserted from the document's shape (no generator ran). Session two (the add-a-fourth-kind edit) not attempted, now unblocked | **None.** DQ-70 reproduced at round 4 (a do-data settings form accepted as the wire's input end; `parameterizes` edge to the board written — verified), as in all three trials — a known open mismatch, not a wall | Ripple list empty — no engine rule, worklist, emission, or DQ-68 logic touched; the slot slid in beside `scope`. Untested coexistences: `scope`+`inputFollows` together; the slot on a procedure. Leftover in the document (verified): the supporters list binds **both** `getSupporters` and `getSupportersAcrossMerges`; the plain one is arguably dead weight and no door retires or revises a method | **Yes** — `docs/proposed-flow-DQ-71-option-1.md` (101 lines): T16 heading, intro, a new `inputFollows` bullet, the scope bullet's closing, the Queues and declared-facts bullets; names the `schema/v0.md` and `decisions.md` edits | Source + docs: 3 files, 87 lines (`t16-method.ts` 62, `appspec.ts` 13, catalog doc 12); plus the 101-line draft and a refusal-check script |
| **2** link-following stays prose | One sentence appended to T16's guidance — a parameter-relative corpus rule "has no slot: state it in the method's description; the description is the query's contract" — plus a TRIAL note. No behavior changed; the payload was already legal on main | typecheck clean; **172 / 172 pass** (verified), before and after | **Emitted, step 160** (verified). Step 130 accepted `getSupportersAcrossMerges`, appview, `input: dt-request`, no scope, the merge rule only in the description; same rounds, gate, and counts as option 1 — 4 / 14 / 6 / **5 methods** / 12 / 4 (verified). Session two not attempted, now unblocked | **None.** DQ-70 reproduced identically (edge verified: `c-settings-form.parameterizes = c-board`) | Ripple list empty. In the document (verified): the supporters list binds two methods of **identical declared signature** — both appview, both `input: dt-request`, both returning a Support list — told apart only by prose; the narrow one's description is now false at the product level, with no revision door; every later bind-existing list offers both forever. The new method's input produced no fresh T11 (rides the board drill-down implicitly, like `getSupporters`) | **Yes** — `docs/proposed-flow-DQ-71-option-2.md` (67 lines): T16 heading, `description` bullet as the declared home of parameter-relative rules, the scope bullet's closing; says the `decisions.md` ruling must speak to DQ-44's boundary; no `schema/v0.md` change | Source: 1 file, `t16-method.ts`, 3 lines. Plus the 67-line draft and one helper script |
| **3** bind existing `getSupporters` as-is | Nothing in `src/` — verified: the branch's only non-session files are the propagation draft and a drive helper. Step 130 answered `{arm:"existing", methodId:"m-get-supporters"}`; the engine wrote the edge with no check that the description matches the requirement | typecheck clean; **172 / 172 pass** (verified), identical to base | **Emitted, step 163** (verified; the 3 extra steps are answer-packing — this driver gave the round-3 grouping as three separate answers where options 1 and 2 packed one; not the option's doing). Same rounds, gate, and counts except **4 methods** (verified). Session two not attempted, now unblocked | **None.** DQ-70 reproduced identically (edge verified) | Ripple list empty — "option 3 is a description of what the system already permits"; the wall existed only because the driving discipline refused the misleading click. In the document (verified): r12 ("the count includes supporters of any request merged into it") is bound to a method whose description says "the Support records **pointing at the given request**" — a quiet contradiction nothing links or flags; the merge-crossing's only structural traces are r12's text and the component's `dt-request` binding. The choice list showed the method's *name* only, never the sentence being contradicted | **Yes** — `docs/proposed-flow-DQ-71-option-3.md` (75 lines): T16 intro naming the lens and ruling it onto the bind-existing arm, a rewritten bind-existing paragraph stating the trade; `decisions.md` would cite DQ-44 as knowingly traded; no schema change | Source: 0 files, 0 lines. Plus the 75-line draft and one helper script |
| **4** count does not cross merges | **Not trialed** (needs the user's co-spec edit first). The query becomes the plain `getSupporters`; a merged request's supporters stay on its own page | n/a | n/a | n/a | Per the entry: no schema change; the co-spec chose the crossing count knowing it was a pressure point | no | Co-spec text only |

## 3. What the evidence settles, and what it does not

**Settled by the trials.**
- All three engine-side options take #24 from the DQ-71 wall to its first emission: rounds 3
  and 4 complete, the generation gate clean, no new wall anywhere. The wall is a discipline
  artifact, not an engine stop — under options 2 and 3 the engine accepts the answer today;
  option 1 makes the answer sayable in vocabulary.
- Option 1 is buildable at 87 source-and-doc lines with an empty ripple list: no other rule
  moved, no test broke, and the six refusal paths behave as designed. Its cost is a third
  over-inclusive choice group on the method question.
- The three emitted documents are near-identical — same requirements, types, components, views,
  menu, and `parameterizes` edge — differing only at the option's spot: a declared join
  (option 1), a prose-only join on a shape-identical twin method (option 2), or no new method
  and a description that contradicts its bound requirement (option 3).
- Joining r12 into the existing supporters list leaves a residue under *every* option: two
  same-purpose methods on one component with no question asking which one the list calls
  (options 1 and 2, verified in both documents), or a false description (option 3). No door
  exists to revise or retire a method; T16's fill arm sets `input` only.
- DQ-70's engine-vs-prose mismatch (a do-data form accepted as a `parameterizes` wire's input
  end) reproduced identically in all three round-4 stretches — independent of DQ-71, but all
  three emissions embed the engine's side of that open decision.
- Two small shared wrinkles, none blocking: the re-offered menu's settings item was emitted
  without a `label` in all three documents (verified), and the T13-between-field-questions
  dispatch interleaving recurred.

**Not settled — the user's to rule.**
- Does "follow a reference link from the selected record" deserve first-class vocabulary — the
  second growth of the method grammar in two days, under DQ-67 property 6's per-forcing-example
  clause — or does prose suffice?
- If prose can suffice: does the entry's own distinction hold — a *count on a page* (this case)
  may live in prose while a record class's *only* door may not — or is that boundary itself the
  reading DQ-67 declined? No trial drove the unfriendly case (a link-following read that is the
  product's only way to see a record class).
- Is a bound method whose description contradicts its requirement (option 3) an honesty failure
  or a description-revision gap — i.e., is the missing piece a ruling on this read shape, or a
  door to revise and retire methods (a separate decision no option provides)?
- Option 1's grammar was fixed by fiat of the minimal reading: one link, backward, one hop.
  Whether the shape survives the entry's other candidates (reply counts including quote-replies,
  attendance including sub-events, likes including reposts' likes), or a *chain* of merges
  (transitive follow — itself a co-spec question first: the co-spec nowhere says whether merge
  chains count), was not tested.
- Should r12 join the existing supporters list (one list, twin methods) or form its own
  component (duplicate list, no twin)? The co-spec does not quite settle it, and the choice
  shaped each option's visible cost.
- Nothing here says what a generator would build from any of the three documents; "the map now
  states the crossing" (option 1) and "a generator cannot build the join" (options 2 and 3) are
  both claims about document shape — no generator ran.
- Option 4 (the count stops at the merge boundary) is a product change only the user can make.

## 4. Disagreements between reports and transcripts

- **None material.** Every headline claim was confirmed against the sessions, documents, diffs,
  and fresh test runs: entry counts (160 / 160 / 163), each step-130 answer verbatim, emission
  status, the emitted counts and method lists (5 / 5 / 4), the twin methods on the supporters
  component under options 1 and 2 and the contradiction under option 3, the `inputFollows`
  choice group's six entries on option 1's step-130 floor, the `parameterizes` edge in all
  three, the diff-stats, and 172 / 172 passing in all three worktrees.
- **"0 rejected payloads"** (options 2 and 3 report it; option 1 reports none rejected in
  prose) cannot be confirmed from the session files: the transcript records accepted answers
  only — the same caveat every prior comparison has raised.
- **Option 3's 163 steps vs the others' 160** is answer-packing, not a behavioral difference:
  option 2's driver gave round 3's grouping as one T15 answer (two groups plus two joins);
  option 3's gave three separate T15 answers. Verified against both transcripts; no report
  misstates this, but no report explains it either.
- **The unlabeled settings menu item** is reported by options 1 and 3 and omitted by option 2's
  report; it is present in all three emitted documents (verified). An omission, not a
  contradiction.
- Option 1's report gives its diff as "3 files, 84 insertions" — that figure excludes the
  101-line propagation draft, which the same commit contains; the full commit is 4 files,
  185 insertions. Consistent, once the exclusion is noticed.
