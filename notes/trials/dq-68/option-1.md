# DQ-68 trial — option 1: let a scope name the caller's records themselves

Trialist report, 2026-08-29. Worktree `../appspec-wizard-trials/dq68-opt1`, branch
`trial/dq68-opt1`, commit `129f93b`. App re-driven: example #24, the "Demand" board.

**The story in one paragraph.** The Demand board is a public board where people post a
*request* ("comedian X should come to Minneapolis") and others join it. Someone can *ask* a
request's owner to merge a similar request into theirs, or to hand over ownership; an ask is a
small record in the asker's own repo pointing at the target request. The owner's only way to see
those asks is a read that means "all asks, kept only where the pointed-at request is one of
*mine*". The wizard's method question (the step where a builder describes a server-side query) has
a *scope* slot that can say "keep records whose author, or some field, is one of the values of a
field in one of my own collections" — but it could not say "…is one of my own records". The
original run stopped there (a wall). This trial widened the slot so a scope may name a
collection with no field, meaning "the records themselves", and re-drove the app.

## 1. Option tried

The entry, verbatim (`notes/decisions-queue.md`, DQ-68, option 1):

> **Let `in` name a collection with no field — "the records themselves."**
> `scope: { by: { field: "request" }, in: { dataTypeId: "dt-request" } }` (field absent) means:
> keep Ask records whose `request` reference points at one of the caller's own Request
> records — a match by record identity. A grammar widening of DQ-67's slot, exactly the kind
> OQ9(a) says waits for a forcing example. First exercise of `by:{field}` too. Costs: the
> schema entry (`in.field` becomes optional with a stated meaning), T16's clause and its choice
> list (a per-collection "the records themselves" entry under each caller-owned type), engine
> typing + refusal tests (the `by` side must then be a `reference` field to that same type — a
> DQ-60-style rule), the flow prose. Ripple: OQ9(b)'s header sort put `dt-request` under *Shared*
> because the board aggregates over it — the same type is both communal and caller-kept, the
> case OQ9(b)'s lean already accepted; the presentation stays over-inclusive and sorted.

**The literal reading taken.**

- "Field absent" means exactly that: `in.field` becomes optional in the type; an answer that
  leaves it out is the records-themselves form. No explicit marker (no `field: "*"`, no
  `records: true`).
- The typing rule the entry names is enforced as a refusal: when `in.field` is absent, `by` must
  be `{ field }`, and that field of the *returned* type must be a `reference` field whose
  `refTarget` is `in.dataTypeId`. `by: "author"` with no `in.field` is refused ("an author is a
  DID, never one of the caller's records"). A non-reference `by` field, or a reference to a
  different type, is refused.
- The choice list gains one entry per caller-owned collection, `scope in: <type> (the records
  themselves)`, placed *before* that collection's per-field entries, inside the same
  own/shared header sort. The prompt and guidance say the match may run "against the records
  themselves (a record that points at one of your own records)".

**Alternatives not tried.** An explicit marker instead of absence; letting `by: "author"` pair
with the records form (rejected as meaningless under the literal reading); relaxing the
reference-typing rule (accepting any `by` field and leaving the match to the engine); putting the
records-themselves entry *after* the field entries; a third header for types that are both
communal and caller-kept.

## 2. Change made

`git diff --stat` on the branch (source and docs only; the session files are listed in § 4):

```
 docs/proposed-flow-DQ-68-option-1.md | 94 +++
 docs/replay-authoring.md             |  7 +
 sessions/drive-trial-1.sh            | 17 +
 sessions/replay-trial-1.ts           | 42 +
 src/engine/engine.test.ts            | 51 +-
 src/templates/t16-method.ts          | 36 +-
 src/types/appspec.ts                 | 11 +-
```

- `src/types/appspec.ts` @299–316: `AggregationScope.in.field` is now `field?: string`, with the
  stated meaning in the doc comment.
- `src/templates/t16-method.ts` @25–36 (answer-type comment), @88–93 (the per-collection
  records-themselves choice entry), @107–115 (prompt + guidance wording), @143–172 (the refusal
  rules), @215–220 (a template note).
- `src/engine/engine.test.ts`: two existing expectations updated (see § 3), one new test added.
- `docs/replay-authoring.md` @198–204: the T16 answer-shape line gains the trial's form.

**Mechanism in plain English.** The scope's `in` half used to require both a collection and a
field; the engine checked the field existed and stored the scope. Now the field may be missing.
When it is, the engine reads the answer as "match the caller's own records of that collection by
identity", and insists the other half of the match (`by`) is a field of the returned type that
is a reference pointing at that same collection — otherwise there is nothing on the record side
that *could* be one of those records. The stored node is just the scope as answered, with no
`field` key. Nothing downstream changed: emission copies `methods[]` through verbatim
(`src/engine/engine.ts:545`), and no other engine code reads `scope`.

**Ripple list** — every rule or template touched beyond the one the option names:

1. *The OQ9(b) header-sort tests* (two, in `engine.test.ts`): they asserted the "Your own
   collections" group equals exactly `["scope in: dt-follow.person"]`; the new
   records-themselves entry now precedes it. The sort logic itself was untouched.
2. *The answer-shape catalog* (`docs/replay-authoring.md`, T16 line): documents the widened
   shape. Not a rule change, but a driver would be blind to the form without it.
3. *Nothing else.* No change to the worklist, T6's read-serving routing, T15's copy rule, the
   T19 gate, emission, or the revisit-method fill (a scope still cannot be added late — the
   fill-empty-only boundary is unchanged). The header sort still puts `dt-request` under
   *Shared* — exactly as the entry predicted — and that did not block the answer.

## 3. Typecheck / tests

- `npm run typecheck`: clean (before and after).
- `npm test`, first run after the change: **169 passed / 2 failed** of 171. Both failures:
  - *sorts the scope choices under 'your own' and 'shared' headers without dropping any* —
    expectation encodes the old choice list (exact-equality on `["scope in: dt-follow.person"]`,
    and a `startsWith("scope in: dt-review.")` check that the new entry, which has no dot,
    fails). Old-rule expectation, not a breakage.
  - *sorts a type under 'shared' as soon as its aggregated read's method question is pending* —
    same exact-equality on the "Your own" group. Old-rule expectation.
- After updating those two expectations and adding one test for the widening (accepts
  `{by:{field:"place"}, in:{dataTypeId:"dt-place"}}`; refuses `by:"author"` with no field, a
  non-reference `by` field, a reference to a different type; the field form still refuses a
  missing `in.field`): **172 passed / 0 failed**. All 18 fixture replays pass unchanged.

## 4. Re-drive

**Outcome: `wall: no-legal-answer` — a new wall, one step past the original one.** Session file:
`../appspec-wizard-trials/dq68-opt1/sessions/trial-24.json` (130 transcript entries: 127
questions, 2 events, 1 wall; 0 rejected payloads). Replay harness:
`sessions/replay-trial-1.ts` (floor-checks templateId and target before every answer, via the
CLI's own `runCli`); continuation helper `sessions/drive-trial-1.sh` (drive.sh with the trial's
session path).

**What was reached.**

- Steps 1–128: the original transcript's answers replayed exactly, every floor matched, nothing
  rejected. The document at step 128 is identical in shape to the original's (3 answers, 13
  requirements, 5 types, 3 methods, 9 components, 3 views).
- Step 129 — the original wall's floor, T16 for r13 ("see the asks aimed at my requests"). Under
  option 1 the screen offers `scope in: dt-request (the records themselves)` (under *Shared
  collections*). Answered:
  `{"methodId":"m-get-asks-for-my-requests","name":"getAsksForMyRequests","kind":"query",
  "served":"appview","returns":{"dataTypeId":"dt-ask","list":true},
  "scope":{"by":{"field":"request"},"in":{"dataTypeId":"dt-request"}},"description":…}` — no
  `input` (the subject is the ambient caller). **Accepted.** The node reads exactly as the DQ
  entry's example; r13 gained `methodIds: ["m-get-asks-for-my-requests"]`. **The DQ-68 wall is
  cleared by this option in one answer.**
- Step 130 — the next floor: T16 for r12, **pressure point 1** ("on a request's page, the
  supporter count and list include the supporters of any request merged into it"; bound to
  Support and Request; declared gathered-across-everyone). **Walled.** The need, as declared:

  > The read on the floor is 'on a request's page, the supporter count and list include the
  > supporters of any request merged into it' (r12): the Support records across everyone's repos
  > whose 'request' is the given request OR is a request whose 'mergedInto' points at the given
  > request — existing records collected as they are, MORE of them, by following one reference
  > link on Request. The lens is relative to the caller PARAMETER (the request on the page), not
  > to the caller's own records. No presented option expresses it. Binding the existing
  > getSupporters mis-declares: its description says 'pointing at the given request' and the
  > bind-existing arm writes edges only, so the merge-following would live nowhere. A new
  > served:appview method with input dt-request and returns dt-support is the same map as
  > getSupporters; the defining difference — follow mergedInto — would live only in the
  > free-text description (the 'honest plumbing, dishonest map' reading DQ-67 declined for #22).
  > served:computed + derivesFrom [dt-support, dt-request] declares a derivation, but nothing is
  > derived — the records come back unchanged (DQ-67: existing records, fewer or more of them, is
  > still an aggregation). The scope slot — including this trial's DQ-68 option-1 widening, 'the
  > records themselves' — is caller-relative by definition ('one of YOUR OWN collections'); every
  > 'scope in:' entry on the screen would declare a false match, because the merged-in requests
  > belong to other people, not the caller. The need: a way for an aggregation to say its corpus
  > follows a reference link from the input parameter (supports of X plus supports of any Request
  > whose mergedInto is X) — a parameter-relative join, not a caller-relative scope — or a ruling
  > that link-following stays in description prose. This is the co-spec's pressure point 1 ('if
  > no honest slot exists: wall'). It is untouched by DQ-68 option 1, which cleared the previous
  > wall (r13, the asks aimed at my requests) one step earlier in this same session.

  The floor as presented (step 130): the same T16 prompt and guidance as step 129 (quoted in § 5
  below), choices `getBoard, getSupporters, getUpdates, getAsksForMyRequests, new, query,
  procedure, served: appview / computed / unset`, then the 19 `scope in:` entries — under
  *Your own collections*: `dt-ownership-grant (the records themselves)`, `.request`, `.grantee`;
  under *Shared collections*: the records-themselves entry plus every field of `dt-request`,
  `dt-support`, `dt-update`, `dt-ask`.

**Not reached** (because the session ended in a wall): round 3's components (the ask form, the
merged marking, the asks list on my-requests), round 4 (the Settings singleton and the DQ-32
`parameterizes` edge), the generation gate, emission, session two.

**Why the r12 wall was declared rather than answered.** The co-spec's pressure point 1 says "if no
honest slot exists: wall", and every option on the screen either mis-declares (bind
`getSupporters`; `computed`) or carries the read's defining lens in prose (a new unscoped
appview), the reading DQ-67 declined. This is a driver judgment consistent with the original
#24 driver's, who treated the board's field-value filter (pressure point 3) as description
because the co-spec allowed either outcome there, and it explicitly did not for pressure
point 1. Whether the merge-follow is "the read's identity" the way #22's follows lens was is the
user's call; the alternative (answer with the lens in prose and continue) was not taken.

**Co-spec gaps hit:** none. The r13 answer's name, description, and absence of `input` follow
the co-spec's decision 6 and provisional sketch directly. The r12 wall is not a gap — the co-spec
settles what to do there.

## 5. What a real builder would see

At the method question for "see the asks aimed at my requests", the screen changes in three
places:

1. The prompt's last clause now reads "…which collection, and does the match run against one of
   its fields' values or against the records themselves (a record that points at one of your own
   records)?" instead of "…which collection and which field of it holds the allowed values?".
2. The guidance adds one parenthesis: "…or the collection alone — 'the records themselves' (keep
   records whose named field points at one of the asking person's own records in that
   collection; that field must be a reference to it)."
3. Each collection in the pick-list gains a first entry, `scope in: Request (the records
   themselves)`, ahead of `Request.title`, `Request.description`, ….

No question re-fires, moves, or is added; it is one more choice inside an existing question.
Would a builder who knew nothing of the flow understand it? The phrase "the records themselves"
next to "a record that points at one of your own records" is readable, and the Ask type has a
field literally called `request` that points at Request, so the pairing is guessable. Two things
still point the wrong way: the header still files Request under *Shared collections (everyone
contributes; gathered from everyone)* — true of the board, false of the sense wanted here — and
nothing on the screen says which *field of the Ask* does the pointing (the `by` half is not in
the choice list at all; it never was — it is free text a builder has to know to supply). The
refusal messages, if the builder picks a field that is not a reference, say why in one sentence
("must be a reference field — dt-ask.kind is enum").

One step later, at r12's method question, the same screen appears with one more existing-method
choice (`getAsksForMyRequests`). Nothing on it speaks of following a link from the request on
the page; a builder would most likely bind `getSupporters` or write "including merged requests"
into the description, and the document would not carry the merge either way.

## 6. Consultations

Free and unlogged: `docs/driving.md`, the answer-shape catalog (`docs/replay-authoring.md`),
the trial session file, the original transcript, `sessions/drive.sh`.

Logged (all before the drive, as trial grounding per the method — the drive's two answers were
taken from the screen and the co-spec alone):

1. `notes/decisions-queue.md` DQ-68; `examples/apps/24-demand-sites.md`; `notes/wizard-flow.md`
   § T16; `schema/v0.md` `methods[].scope` — the brief's grounding list.
2. `src/engine/worklist.ts` header, `src/templates/t16-method.ts`, `src/types/appspec.ts`
   (`AggregationScope`, `ReferenceField.refTarget`), `src/engine/engine.test.ts` (the DQ-67 and
   OQ9(b) tests) — to implement the option and its tests.
3. `src/driver/driver.ts` and `src/driver/cli.ts` (exports, `runCli`, session save/load) — to
   write the in-process replay harness.
4. `src/engine/engine.ts:545` (grep) — to confirm emission copies `methods[]` verbatim, for
   § 2's "nothing downstream changed" claim; not needed for any floor.
5. `sessions/trial-24.json` snapshot, `methods[].description` of `getSupporters` — read *at
   the r12 floor* to check whether binding the existing method would be honest. A real builder
   sees only the method's name in the choice list, not its description: a legibility gap (the
   bind-existing arm shows names only).

## 7. Propagation drafted

`../appspec-wizard-trials/dq68-opt1/docs/proposed-flow-DQ-68-option-1.md` — replacement prose
for `notes/wizard-flow.md` § T16: the heading's grounding tag, the intro paragraph's last two
sentences, and the whole **scope** bullet of Step 1; the "revisit a method" bullet is confirmed
unchanged. It also names what the option would need elsewhere:

- `schema/v0.md`, `methods[].scope`: `"in": { "dataTypeId": string, "field"?: string }`, with
  the absent-field meaning and the reference-typing rule in the comment.
- `notes/decisions.md`: the DQ-68 ruling line; OQ9(a)'s first recorded widening (#24 as the
  forcing example); OQ9(b)'s over-inclusive sort confirmed by a case where the *Shared* entry was
  the right answer.
- `docs/replay-authoring.md` T16 line — the worktree's edit is the proposed wording.

## 8. Honest assessment of this trial's limits

- **Emission was not tested.** The session walled one step after the option's answer, so
  whether a document carrying `scope.in` with no `field` passes the T19 gate and `finish`, and
  what the emitted `.appspec.json` looks like, is inferred from source (`methods[]` is copied
  verbatim), not observed. Round 4 (the Settings singleton, the DQ-32 edge) and round 3's
  components were likewise not reached — nothing here says whether option 1 "gets the app to
  emission"; it says option 1 clears *its* wall and the next question walls on something else.
- **The r12 wall is a driver judgment.** A driver willing to put the merge-follow in prose would
  have continued; this trial did not, per the co-spec. A sibling trial that answers r12
  differently would reach further and is not comparable on distance alone.
- **One exercise of `by:{field}`.** The reference-typing rule was tested against #24's shape and
  three refusals in a unit test; no fixture replay exercises the records form, so regressions
  in it would be invisible to `npm test` beyond that one test.
- **The `by` half stays invisible in the UI.** The choice list only ever showed `in` entries;
  this trial did not add `by` entries, so legibility of "which field of the returned type does
  the pointing" is untested and unchanged.
- **Presentation not re-examined.** The header sort's mislabeling of Request (finding 5 of the
  original run) is unchanged by design; whether a builder would find the records-themselves entry
  under *Shared* was not observed with a person.
- **No scope-forgotten-at-authoring path**: the fill-empty-only boundary still means a builder
  who leaves the scope out at r13 has no later door; untested here.
