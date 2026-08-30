# DQ-68 trial — option 3: keep `scope.in` field-only, put the lens in the method's description

Trialist: option-trialist agent, 2026-08-29. Worktree `../appspec-wizard-trials/dq68-opt3`, branch
`trial/dq68-opt3`, commit `6554891`. No recommendation and no ranking here — this reports what
happened when one option was tried.

**The story in one paragraph.** The Demand board lets people post a request ("comedian X should
come to Minneapolis") and lets others ask its owner to merge a similar request into it or to hand
over ownership. Each ask is a small record in the asker's own repo pointing at the request. The
owner's only way to see those asks is a read that says "gather every Ask from everyone, keep the
ones pointing at a request *I* posted". The original run walled at the question where the builder
describes that read's server-side query, because the engine's "scope" feature can only say "keep
records whose author or field is one of the *values of a field* in a collection I own", and a
request record has no field holding its own identity. Option 3 says: leave the scope out entirely,
declare the query as a plain gather-from-everyone aggregation that returns Ask, and write the
"only the ones aimed at my requests" rule as a sentence in the query's description. This trial did
that, with no change to the engine, and drove the app the rest of the way to an emitted document.

## 1. Option tried

Quoted from `notes/decisions-queue.md` § DQ-68, option 3:

> **Keep `in` field-only; the lens goes into the method's description prose** ("returns the asks
> aimed at the caller's own requests"), served `appview`, unscoped. No engine change; the run would
> likely reach emission. Costs: the read's defining lens lives outside the vocabulary — the reading
> DQ-67 declined for #22's follows lens (DQ-44's "honest plumbing, dishonest map"). Whether *this*
> lens is the app's identity the way #22's was (co-spec decision 6 makes it the owner's only way to
> see asks) is the user's call. Ripple: a generator cannot build the read from the document.

**Literal reading taken.** At the walled method question (T16 for r13) I answered the `new` arm
with `served:"appview"`, `returns:{dataTypeId:"dt-ask", list:true}`, **no `scope`**, **no
`input`** (the subject is whoever is asking — the DQ-23 "ambient current user" case, like #9's
`getRecommendations`), and a `description` that states the lens in full:

> Returns the asks aimed at the caller's own requests: Ask records gathered from everyone's repos,
> kept only where the Ask's request field points at a Request record the caller posted (one of the
> caller's own Request records). Both merge asks and ownership asks; the owner reads them here and
> acts by hand (sets mergedInto, or writes an OwnershipGrant). No caller parameter — the subject
> is whoever is asking.

**Alternatives not tried** (each is a different reading of "unscoped appview with the lens in
prose", none of them the option as written):
- giving the method an `input:{dataTypeId:"dt-request"}` and letting the app call it once per
  owned request (a per-request "asks on this request" query) — a different method shape;
- binding the read to no method at all and marking it `already-covered` at the generation gate;
- writing the lens into the *requirement's* description only and leaving the method's description
  empty.

## 2. Change made

`git diff --stat` on `trial/dq68-opt3` against its base (`0ca910a`):

```
 docs/proposed-flow-DQ-68-option-3.md |   69 +
 sessions/24-demand-sites.json        | 4378 +   (the original walled transcript, copied in)
 sessions/ans-trial-3.sh              |   18 +   (floor-checked single-answer helper)
 sessions/replay-trial-3.sh           |   30 +   (floor-checked transcript replayer)
 sessions/trial-24.appspec.json       |  682 +   (the emitted document)
 sessions/trial-24.json               | 6042 +   (the trial session, 159 steps)
 6 files changed, 11219 insertions(+)
```

**Mechanism.** Nothing in `src/` changed. The option is entirely an *answering* choice: the
T16 template already accepts an appview method with no scope and no input, and already stores a
free-text description. The lens went into that description and nowhere else.

**Ripple list** (rules or templates touched beyond the one the option names): **none in source.**
The propagation draft (section 7) touches only the T16 prose, plus comment-level notes for the
schema and the decisions log.

## 3. Typecheck / tests

- `npm run typecheck`: clean.
- `npm test`: **24 files passed, 171 tests passed, 0 failed.** Identical to the branch's base,
  as expected for a no-source-change option. No replay encodes the old rule, because no rule
  changed.

## 4. Re-drive

**Outcome: `emitted`.** Session `../appspec-wizard-trials/dq68-opt3/sessions/trial-24.json`
(159 transcript entries: 155 questions, 4 user events, **0 rejected payloads**, no wall);
emitted document `.../sessions/trial-24.appspec.json`.

**Replay of the original.** Steps 1–128 of `sessions/24-demand-sites.json` were replayed into a
fresh session by `sessions/replay-trial-3.sh`, which checks the floor (template id and target)
before every answer and aborts on any mismatch or refusal. All 128 matched and were accepted. The
floor at step 129 was the original wall's question, presented identically:

> **Author an appview/computed query method and bind it to its read** (T16, target `r13`)
> Is this an existing query of this app, or a new one? If new: name it, its kind, how it is
> served (an aggregation across everyone, or a derivation), what it returns, and its caller
> parameter if any. If it is an aggregation: does it gather from everyone, or only from records
> whose author (or one of their fields) is in one of YOUR OWN collections — and if so, which
> collection and which field of it holds the allowed values? Default engine: the app's own — or
> pick a published engine by DID.
> Groups: *Your own collections*: `dt-ownership-grant.request`, `dt-ownership-grant.grantee`;
> *Shared collections*: every field of `dt-request`, `dt-support`, `dt-update`, `dt-ask`.

**Past the wall — the rest of round 3 (steps 129–139).**
- **129, T16 r13** — the option's answer (section 1). Accepted; no refusal, no follow-up.
- **130, T16 r12 — pressure point 1, the supporter count following `mergedInto`.** It reached
  its method question immediately behind r13, as the run record predicted. The floor was the same
  T16 screen with `getAsksOnMyRequests` now among the bind-existing choices. Its read is
  parameter-relative (supporters of *this* request, plus of any request whose `mergedInto` points
  at it), so the caller-relative `scope` slot never applied to it under *any* DQ-68 option. It is
  existing Support records, more of them, following a link — collecting, not deriving — so I
  authored a new `served:"appview"` query `getSupportersIncludingMerged`, `returns` Support,
  `input` Request, with the link-following rule in the description. **It did not wall**, but it
  fared exactly like r13: its defining rule (join on `mergedInto`) has no slot in the vocabulary
  and lives in prose. Reading not taken: binding the existing `getSupporters` and leaving the
  merged-in union to the app — rejected because that method's own description says it returns the
  supports "pointing at the given request", which excludes the merged-in ones, and the app cannot
  get them from it without a second query.
- **131, T2** — `{done:true}` (the round's exit).
- **132, T15 r10** — one grouping answer for all four round-3 requirements: two new components
  (`c-ask-form` for r10, `c-asks` for r13) and two joins (r11 "mark as merged" joined the
  my-requests list `c-my-requests`; r12 joined the supporters list `c-supporters`). See co-spec
  gaps below for both joins.
- **133–136, T12 × 4** — the two joins re-opened `c-supporters` and `c-my-requests` (re-confirmed
  `list`, the DQ-53 cost), then `c-ask-form` (`form`) and `c-asks` (`list`). The T12 for `c-asks`
  — the component bound to the option-3 method — asked nothing different from any other list.
- **137, T11 c-asks** — drill-down declined (the co-spec has no page for an ask).
- **138–139, T20 × 2** — ask form on the request page; asks list on the my-requests page.
  Quiescent; no T10 re-offer (no new top-level view).

**Round 4 (steps 140–158) — the remembered default kind.** `new-line-of-thought`; a4 verbatim;
T3 `data`/`user` → do-data; T3.5 keep-as-one as r14 "set my default kind…"; T6 new → T7
`several:false` (singleton) → T8 `dt-settings` Settings → T9 `defaultKind` enum required → T13
single-writer → T17 manual → T9-enum `performer|app|product` → T9 done → T6 nothing-else → T2
done → T15 `c-settings-form` → T12 `form` → T20 minted `v-settings` → **T10 re-offer fired**
(DQ-66 growth: "A page was added (settings), so the menu is offered again…" with the proposal
`[Board, My requests, v-settings]`) → customize with label "Settings"; the engine placed the menu
on the settings page itself. Quiescent, `readyToFinish: true`, `holes: []`.

**Gate and emission (step 159).** `request-generation` surfaced **no items** (no unbound
requirement, no unplaced component, no unreachable view). `finish` emitted: **4 answers, 14
requirements, 6 data types, 5 methods, 12 components, 4 views**.

**What the emitted document says about the two prose-carried reads:**

```json
{"id":"m-get-board","served":"appview","kind":"query","returns":{"dataTypeId":"dt-request","list":true}, "description":"…"}
{"id":"m-get-asks-on-my-requests","served":"appview","kind":"query","returns":{"dataTypeId":"dt-ask","list":true}, "description":"Returns the asks aimed at the caller's own requests: …"}
```

Stripped of descriptions, `getAsksOnMyRequests` is shape-identical to `getBoard`: an everyone's
aggregation returning a type, no scope, no input. A reader of the shape alone would take it for
the everyone's-asks page the co-spec says does not exist.

**Pressure points reached versus not.** 1 (merge count): reached, answered, prose-carried (above).
2 (asks on my requests): the option itself. 3 (board filter by kind): unchanged from the original
run — prose in `getBoard`. 4 (conditional fields): nothing asked, as before. 5 (co-ownership by
reference): unchanged. 6 (session two, the value-list edit): not started — an emitted document now
exists for it. **Round 4's DQ-32 `parameterizes` edge — not drawn:** no question offered it. T11
species B is queued only for a *do-ui* input grouped beside a read; the settings form is do-data,
so the flow has no door from `c-settings-form` to `c-board`. The drive lives only in `getBoard`'s
description ("starting from their remembered default"). #8's fixture left the same edge to
app-level wiring, so this is a standing flow finding, not a wall and not caused by option 3.

**Co-spec gaps hit** (choices the co-spec does not settle; I proceeded by the run record's own
precedents rather than stopping, and a stricter reading would have paused round 3 at T15):
- **Where "mark as merged" (r11) lives.** Joined the my-requests list, by analogy with the run
  record's interpretive reading 4 (mark-fulfilled lives on that list). Alternative: its own form.
- **Whether r12 is a new method or the existing `getSupporters` widened.** New method (reasoning
  above). Consequence in the document: `c-supporters` now binds **two** methods
  (`m-get-supporters`, `m-get-supporters-including-merged`), both returning Support, and nothing
  asked which one the list renders. The co-spec's "the app … counts its supporters toward the
  absorbing request" (decision 6) does not say whether that counting is server- or app-side.
- **No page for an ask** — the drill-down decline is a reading, not a gap; noted for completeness.

## 5. What a real builder would see

At the screen, **nothing changes under this option.** The walled question is presented exactly as
before — same prompt, same "which collection and which field" clause, same two header groups with
`dt-request` still sorted under *Shared*. The builder's move is to pick nothing from the scope
list ("leave it out to gather from everyone") and type a sentence into the description box. That
is an easy move: a builder who knew nothing of the flow would find "gather from everyone" the
obvious answer and would naturally write "the ones aimed at my requests" in the description, since
it is the only free-text box on the screen.

What that builder would **not** see is that the sentence is now the only place the app's rule
lives. Nothing downstream reacts: the asks list's realization question (T12) is the ordinary
list question, the placement question is ordinary, the generation gate says the graph is clean,
and the emitted method sits beside `getBoard` with the same shape. The screen gives no signal
that "from everyone" plus a description is weaker than a scope — the guidance text presents the
scope as "a declaration, not a filter you build", and by symmetry a builder would reasonably
assume the description is also honored. So the option is **legible at the moment of answering and
illegible in its consequence**: the builder cannot tell from the interview that a generator would
build an everyone's-asks feed.

The same is true one question later for the merged-in supporter count: the builder answers the
same screen the same way, and the document ends up with one list bound to two queries with no
question about it.

## 6. Consultations

Free and unlogged: `docs/driving.md`, the answer-shape catalog, the session files, and
`sessions/drive.sh`. Logged (all before or beside the driving, as the trial method's grounding
step requires; each is a place a real builder would have had only the screen):

1. **Grounding, before driving:** the DQ-68 entry; the #24 co-spec and run record; `wizard-flow.md`
   § T16; `src/engine/worklist.ts` header; `src/templates/t16-method.ts` (confirmed that an
   unscoped, inputless appview method is accepted with no refusal path — needed to know the
   option needs no source change); `schema/v0.md` lines 540–600 (the `scope`/`derivesFrom`/
   `input` entries, for section 7).
2. **At T16 r13, before answering** — no consultation; the answer was the option as written.
3. **Before round 4** — `wizard-flow.md` § T11 (both species) and the DQ-32 settings paragraph
   (§ T12, lines 1044–1054), to learn whether any question would draw the settings→board
   `parameterizes` edge the co-spec expects. Legibility finding: the screen never mentions the
   edge; only the flow prose says it exists, and even that says it "carries" the drive without
   naming a question that asks for it.
4. **Same moment** — `examples/apps/08-interests-calendar.appspec.json` (the `defaultView`
   precedent): #8's Settings drives nothing in its document either ("left to app-level wiring"),
   so no fixture shows the edge being drawn. A grep of `src/engine/replay-08.test.ts` for
   `parameterizes`/`input-to-read` found nothing.

## 7. Propagation drafted

`../appspec-wizard-trials/dq68-opt3/docs/proposed-flow-DQ-68-option-3.md`. It replaces, in
`notes/wizard-flow.md` § T16: the heading's grounding parenthetical (append DQ-68); the last two
sentences of the intro paragraph; a paragraph appended to the step-1 `scope` bullet after
"Leaving the scope unset means 'from everyone'"; one sentence appended to the "Engine is
implementation" bullet. No other template section changes.

Also needed if ratified: `schema/v0.md`'s `scope` comment gains "`in` is field-only; a
record-identity lens is `description` prose" and the converse of its "generators must honor it"
line (a description-carried lens is one a generator will *not* honor); `notes/decisions.md` gains
the DQ-68 ruling, stated as a bounded exception to DQ-67's "the defining lens must be in the
vocabulary" point; `docs/replay-authoring.md`'s T16 line gains one clause. No test, fixture,
template or engine change.

## 8. Honest assessment of this trial's limits

- **"A generator cannot build the read" is asserted, not demonstrated.** No generator exists to
  run against `trial-24.appspec.json`; the evidence is only that the method's shape is identical
  to `getBoard`'s. Whether a description-reading generator (or a human developer) would get it
  right is untested.
- **One driver, one reading.** The description text is mine; a real builder might write less
  ("asks on my requests") and the document would be correspondingly weaker. The trial did not
  test how little prose still counts as "the lens".
- **Round 3's grouping used precedents the co-spec does not state** (the two joins). A different
  driver could have stopped at T15 or formed a separate "mark as merged" form; the two-methods-
  on-one-list finding depends on my r12 reading.
- **Pressure point 1 was answered, not settled.** I judged the merge-following read to be an
  aggregation (existing records, more of them); the co-spec left that "for the engine to say", and
  the engine's screen cannot say it — it accepts either `appview` or `computed`. Another driver
  could honestly have walled there or chosen `computed`.
- **Session two (the value-list edit, pressure point 6) was not run**, though the emitted
  document now makes it possible.
- **The option was not stress-tested against a sibling read.** An app that also has an
  everyone's-asks feed would emit two shape-identical methods distinguished only by prose; #24 has
  no such read, so the collision the option risks was not observed.
- **Nothing was learned about options 1, 2 or 4** — the trial ran one option only, as briefed.
