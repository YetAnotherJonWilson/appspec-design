# DQ-69 trial — option 3: keep single-type returns; the mixing moves to the component

Trialist: option-trialist agent, 2026-08-29. Worktree `../appspec-wizard-trials/dq69-opt3`,
branch `trial/dq69-opt3`, commit `8d94d9f` (base `0ca910a`). No recommendation and no ranking
here — this reports what happened when one option was tried.

**The story in one paragraph.** The mental-health community's main page is one division's feed:
resources and ideas in one list, newest first, with "N people marked this helped me, and who"
beside each post. Every post and every mark lives in its author's own repo, so the page is
gathered from everyone — a server-side query, which the flow calls a *method*. The original run
walled at the method question because a method's "what does it return" names exactly one record
type, and this page returns two. Option 3 says: leave the method's return single-typed, write
**two** methods (one returning resources, one returning ideas), and let **one component** bind
both and interleave their rows — using the "union render" the flow already has for merging a
reader's *own* collections into one list, widened so a member may come from an appview method.
The count beside each post becomes a third read of its own (served `computed` over the marks);
the "which division" filter has no slot and stays in prose. This trial did that — one validator
added to the realization step, no other source change — and drove the app to an **emitted
document**, with one probe refused along the way and one gap the co-spec must settle.

## 1. Option tried

Quoted from `notes/decisions-queue.md` § DQ-69, option 3:

> **Keep single-type returns; move the mixing to the component** — two methods (one per type),
> and DQ-31's `union` render widened to accept aggregated members (a union component bound to
> two appview methods, interleaved by the render's `renderBy`). The count as in option 2 (its own
> computed read), the filter needing (c) or prose. Costs: the schema's restriction of `union` to
> single-writer own collections is lifted (that restriction was DQ-31's explicit choice); the
> engine's T12/T15 grouping must allow one component over two methods; one read per type as in
> option 2 (the co-spec's *one read* becomes two, but the page still shows one stream). Ripple:
> DQ-46/47 (one realizing component per read) — two reads, one component.

**Literal reading taken.**

- *What is lifted from the schema's own-collections-only restriction on `union`.* The schema
  says a union is "a DISPLAY-time union over the user's own single-writer collections — NOT a
  served:appview aggregation". I read "widened to accept aggregated members" as: a member type
  may be **either** a single-writer type the component binds directly (DQ-31 as ratified)
  **or** the type returned, as a list, by an appview query bound on that same component — one
  method per such member. Nothing else about the union changes: still a closed member set,
  still ordered by one shared field (`renderBy`), still never a computed derivation, and the
  method's `returns` is still one type.
- *How T12/T15 let one component take two methods.* T15's grouping step already lets one group
  name several requirements, and its copy rule already unions their `methodIds` onto the formed
  component — so I read the option as needing **no new grouping question**: the builder puts
  the two (here three) reads into one group. T12 then accepts a `union` whose members are
  those methods' returned types. Every read still has exactly one realizing component
  (DQ-46/47 read in the direction it states); one component realizes several reads.
- *The count.* "As in option 2 (its own computed read)": a third `read` requirement, declared
  "worked out by the app" at the attach step, authored at T16 as `served:"computed"`,
  `derivesFrom:[dt-helped]`, **no `returns`** (the count is a value, not a record) and **no
  `input`** (the post it is about is one of two types — the single-type limit again, on the
  parameter side). I grouped it **onto the feed component**, because "beside each post" is a
  per-row spot and a separate component would be a page-level list.
- *The filter.* The floor allowed **prose only**: the method question's `input` takes a record
  type, and the division is an enum value of a field. Both feed methods carry the filter in
  their `description`. (c) was not implemented.

**Alternatives not tried** (each a different reading, none the option as written):
- restricting aggregated members to *any* bound list query (computed included) rather than
  appview only — I kept the option's word "appview";
- giving the count method `returns:{dataTypeId:"dt-helped", list:true}` (return the marks, let
  the component count them at display — DQ-33's local-derivation reading) or splitting it into
  two count methods, one per post type, mirroring the feed;
- realizing the count as its own component beside the feed;
- adding a shared time field to the two post types so the union has an honest ordering facet
  (a co-spec edit — see the gap in § 4);
- the DQ-70 fork's other side (not wiring the settings form; leaving the default division to
  prose).

## 2. Change made

`git diff --stat` on `trial/dq69-opt3` against its base (`0ca910a`):

```
 docs/proposed-flow-DQ-69-option-3.md     |  108 +
 sessions/25-mental-health-community.json | 1515 +   (the original walled transcript, copied in)
 sessions/ans-trial-3.sh                  |   16 +   (floor-checked single-answer helper)
 sessions/trial-25.appspec.json           |  483 +   (the emitted document)
 sessions/trial-25.json                   | 3914 +   (the trial session, 104 entries)
 src/templates/t12-realization.ts         |   72 +-
 src/templates/t12-union.test.ts          |   94 +
 src/types/appspec.ts                     |   14 +-
 8 files changed, 6212 insertions(+), 4 deletions(-)
```

**Mechanism.** The realization step (T12) gains a validator, `validateUnion`, run when an answer
carries a `union`. It checks: at least two members, each a modeled type; each member is either
bound directly by the component (and single-writer — DQ-31's own-collection case) **or** is the
type an appview list query in the component's `methodIds` returns (the widened case); and
`renderBy` names a field present on every member with one field type. A flag
`allowAggregatedMembers:false` gives the DQ-31 rule as ratified, so the unit test can show the
same feed union refused under the old rule and accepted under the new. The type file's comments
on `union` say the same. Six unit tests cover accept/refuse on both rules. T15 and T16 are
untouched.

**The first finding is about the change itself:** at `0ca910a` **the engine enforced nothing
about `union`** — not the own-collections clause, not the `renderBy`-on-every-member validation
DQ-31 ratified. Both lived in the schema comment, the type comment, and the T12 prose only. So
the option's payload (a union over two appview-served types) would have been *accepted by the
unmodified engine*; the code I added is the option's rule made real, which required also
making DQ-31's rule real for the first time. "Lifting the restriction" is, in code, *writing*
the restriction in its widened form.

**Ripple list** (rules or templates touched beyond the one the option names):
1. **DQ-31's `renderBy` validation, now enforced** (T12) — needed so a widened membership rule
   has teeth (an aggregated member must carry the facet too). Consequence: a payload a real
   builder would try first ("newest first" → a time facet) is now refused (§ 4).
2. **T15 — no code change, but a reading:** the grouping of several *reads* onto one component
   is already legal and unasked; the flow prose (`T15`) describes grouping only for the
   input-plus-read case and the one-requirement fan-out. The propagation adds a bullet.
3. **T16 — no code change, but a reading:** a computed method with neither `returns` nor
   `input` is legal today and was used for the count; nothing in the vocabulary says "per
   row". The propagation says so in T16's prose.
4. **DQ-46/47** — restated, not changed: one realizing component per requirement still holds;
   one component over three reads is the new shape.
5. **DQ-70** reproduced, not resolved: the settings `form` was accepted as the wire's input
   end (§ 4).

## 3. Typecheck / tests

- `npm run typecheck`: clean.
- `npm test`: **25 files passed, 177 tests passed, 0 failed** (base: 24 files / 171; the six
  new tests are `src/templates/t12-union.test.ts`). No replay failed: fixture #8's union (the
  only committed one) passes the new validator — all five members are bound directly, all
  single-writer, all carry `date`.

## 4. Re-drive

**Outcome: `emitted`.** Session `../appspec-wizard-trials/dq69-opt3/sessions/trial-25.json`
(104 transcript entries: **100 questions, 3 events, 1 rejected payload**); emitted document
`sessions/trial-25.appspec.json`. Document: 3 answers, 9 requirements, 4 data types (Resource,
Idea, Helped, Settings), 3 methods, 8 components (incl. the menu), 4 views. The generation gate
surfaced no items. Recovery snapshots were taken before each first-of-its-kind payload and
deleted unused.

**Where the replay diverged from the original transcript.** Steps 1–4 (fit, archetype, the
first intent, its classification) were replayed verbatim. Step 5 — the break-down — is the
divergence: the original's four requirements (one read over all three types + three writes)
became **seven**: `r1` browse a division's resources (read), `r2` browse its ideas (read, "shown
interleaved with the resources as one stream"), `r3` the per-post helped count and markers
(read), `r4`–`r6` the three writes (descriptions verbatim from the original's r2–r4), and `r7`
pick a division to browse (`do-ui` — see readings). From there every data-modeling answer was
the original's, re-targeted: Resource modeled through `r1` (as before), Idea through `r2` (was
`r3`), Helped through `r3` (was `r4`); the writes attached existing types; the declines said
"gathered from everyone" for `r1` and `r2` (as the original's r1 did) and "worked out by the
app" for `r3` (new). The original attached all three types to its one read; here each read
attaches one (the count read attaches Helped only).

**Rounds and pressure points reached.**
- Round 1 (the original walled here): **three method questions** answered, one per read; the
  grouping question (one component over `r1`+`r2`+`r3` and its three methods — accepted); the
  feed's realization as `list` + union over Resource and Idea (accepted after one refused
  probe, below); the picker wired to the feed (T11 species B); no post page (drill-down
  declined); placement deferred.
- Round 2 (my posts): one read over my own Resource and Idea records, realized as a union
  render over own collections — DQ-31 exactly as ratified, first exercise outside #8.
- Round 3 (the remembered default division): the Settings singleton (`defaultDivision`,
  enum), and the DQ-32 edge drawn through T15's wire arm + T11 species B —
  `c-settings-form.parameterizes = c-feed` — the same door the DQ-68 option-2 trial took;
  the engine accepted it (**DQ-70 reproduced**: the floor offered "keep it separate, and wire
  it" with no hint that a stored setting is not a `do-ui` input).
- Placement (four views), the menu (Divisions / My posts / Settings, landing on the Division
  page so the app opens on the default division), the gate, emission.

Pressure points: **1** (a mark pointing at one of two types) — passed as before, unasked;
**2** (count-and-list per row) — expressible as its own computed read, but nothing says "per
row" and the method has neither `returns` nor `input`; **3** (the division page parameterized
by a field value, opened on the default) — *two* `parameterizes` edges land on `c-feed` (the
picker's and the settings form's) while both feed methods declare **no `input`** — the edges
carry a value the signatures do not name; **4** (two types on one page, one stream) — the
union render carries it, with the facet caveat below.

**The refused probe (transcript step 57, the only rejection).** At the feed's realization I
first answered as a builder reading "newest first" would — `renderBy:"createdAt"` — and the new
validator refused it:

> union on c-feed: renderBy "createdAt" is not a field of [dt-resource, dt-idea] — the facet
> must be present on every member (DQ-31)

The floor as presented (T12, target `c-feed`): *"How should <this component> look and work —
one of the framework's building blocks, a community (Inlay) component, composed content, or
something the framework doesn't cover yet?"* Choices: list, detail, form, table, card, menu,
text, checklist, forward-back, direct, an Inlay component, composed content blocks, something
not covered yet. **Nothing on the screen mentions a union, a member set, or a shared facet.**

**Co-spec gap G1 — no shared ordering field.** Resource and Idea share exactly one field,
`division`; the co-spec's data sketch gives neither a creation time, and "newest first" has no
field to name. The union render *requires* a shared field. I did not add one (that is a product
decision — the user's). To keep the round, and every later round, testable I answered
`renderBy:"division"` — the only legal shared facet — and flag it plainly: **it is a
placeholder that does not mean "newest first"** (on a single-division page every row has the
same value, so the ordering is degenerate). The same placeholder was used for `c-my-posts`.
The choice is between the user adding `createdAt` to both post types (a co-spec edit) and the
flow gaining an implicit creation-order facet (a vocabulary change) — the trial cannot make
either. No wall was declared: a legal payload existed and the option's mechanism is what the
trial is for.

**No new wall.** No `no-legal-answer` was declared; the gate was clean.

**Interpretive readings (the co-spec does not settle these; recorded, not invented).**
1. The divisions page's content is a **`do-ui` requirement** (`r7`, "pick a division to
   browse"), realized `open`, accepted as terminal (DQ-20). The co-spec names the page and
   says the division page is "parameterized by the chosen division"; the flow's only name for
   that is a do-ui input wired to the read. Not taken: no picker requirement, the filter purely
   prose.
2. The count read attaches **Helped only**; the join to the posts is the feed component's.
3. The count read is **grouped onto the feed component**, not its own component.
4. `renderBy:"division"` — the placeholder above (G1).
5. The menu's landing view is the **Division page** ("so the app opens where they care
   about"), and Division is not a menu item (decision 7's chrome list).
6. The settings wire was drawn on the **engine's** side of DQ-70.
7. Not invented: no "exactly one of resource/idea" slot on Helped; no dedupe of marks; no
   time field.

## 5. What a real builder would see

- **The wall moves off the screen without a new question.** Under this option nothing new is
  *asked*: the builder answers the same method question three times (once per read), the same
  grouping question (naming three reads in one group), and the same realization question. The
  difference is entirely in how the builder breaks the intent down at the third question
  ("keep as one, or break it into pieces?") — into one read per kind plus a read for the
  count. A builder who did not already know that a two-kind feed must be split into per-kind
  reads would break it down as the original driver did, reach the method question with one
  read over two types, and wall exactly as before. **The option relocates the knowledge to the
  break-down step, and the break-down question gives no hint.**
- **The union is invisible on the realization screen.** The prompt lists building blocks; it
  never says "this list merges several kinds — which field orders them?" A builder cannot
  discover `union`/`renderBy` from the floor, and the first natural guess ("newest first" → a
  time) is refused with a message naming a field the types lack.
- **The count has no per-row place.** The builder says "worked out by the app", names a query,
  and is asked what it returns and what its parameter is — both honestly blank. Nothing on any
  screen lets them say "beside each post".
- **The division filter is a sentence.** Twice (once per feed method), in a description box.
- **Two arrows point at the feed.** The picker and the settings form both "drive" the feed,
  through the same "which read does it drive?" question — legible in itself; that the feed's
  queries declare no parameter is not visible anywhere.
- A builder who knew nothing of the flow would understand the three method screens and the
  wiring; would not understand why one read became three, and would have no way to find the
  union render or its facet.

## 6. Consultations

Free and unlogged: `driving.md`, the answer-shape catalog, this trial's session file, the
original transcript, #25's co-spec and run record, `drive.sh`.

Read **to implement the option** (unavoidable for a trialist; listed for the record):
`schema/v0.md` (methods, `bindings`, `union`), `notes/wizard-flow.md` (T11, T12, T15, T16,
T20), `notes/decisions.md` (DQ-31, DQ-32 rulings), `src/engine/worklist.ts` (header),
`src/engine/engine.ts` (routes, `holes`), `src/templates/{support,t3,t4,t6,t10,t11,t12,t15,
t16,t19,t20}.ts`, `src/types/appspec.ts`, fixtures #8 (the union) and #9 (a computed method),
and the sibling report `notes/trials/dq-68/option-3.md` (format).

Consulted **at a floor, beyond the presentation** (each a legibility finding):
1. **T12 for `c-feed`** — I knew the union's shape and its facet rule from the validator I
   had written and from the catalog's one-line `union?:{memberTypeIds, renderBy}`; the
   screen itself says nothing of either. A real builder would not know the field is required
   or what it must satisfy until refused.
2. **T15 for `r9` (the settings form)** — read `t15-group.ts`'s wire arm and the engine's
   `T15→T11` route to know that the wire's input end may be any component (DQ-70). The
   screen's four choices do not say whether a stored setting counts as "this input".
3. **T10** — read `reachableViewIds`/T19 to confirm a landing view counts as reached, so the
   Division page could be the landing without being a menu item. The prompt does not say
   what makes a page reachable.
4. **T3 for `a2`/`a3`** — read `t3-classify.ts`'s mapping (app×data = read; user×data =
   do-data) to pick the substrate/actor pair; the prompt asks the two questions without
   showing the resulting kind.

## 7. Propagation drafted

`../appspec-wizard-trials/dq69-opt3/docs/proposed-flow-DQ-69-option-3.md` — replacement prose
for `notes/wizard-flow.md` § T12 (the *Heterogeneous-union render* bullet, membership
widened, validation named, the per-row-value and no-shared-facet caveats), a new § T15 bullet
(one component over several reads), a new § T16 paragraph (a mixed feed is one method per
kind; the count's returns-less, input-less shape; the filter stays prose), and the
answer-shape catalog's T12 `union` line. It also lists what `schema/v0.md`'s `union` comment
must say instead of "NOT a served:appview aggregation", and what a `decisions.md` entry would
need: the widening, the fact that DQ-31's clause was never engine-enforced, the count's home,
the (c) question left open, whether `parameterizes` edges onto a read whose methods declare
no `input` are acceptable, and the DQ-70 side taken. Coverage: `display:union` would gain an
aggregated-members sub-value; #25's co-spec needs a ruling on a shared ordering field.

## 8. Honest assessment of this trial's limits

- **The interleaving was not really tested.** The union's facet is a placeholder (`division`);
  the option's central claim — "interleaved by `renderBy`" — was exercised only as a validator
  accepting a legal field, not as a list that would actually order two kinds newest-first.
  Whether a generator could render one stream from two methods plus a facet is untested (no
  generator exists).
- **The widened rule is my reading made concrete.** "Aggregated member" could reasonably
  include computed list queries, or require that *every* bound appview method serve a member;
  I chose the narrowest wording. Another trialist would write a different validator.
- **The count's per-row binding is unverified in any direction.** The document says three
  methods on one component; nothing in the document or engine says the computed value attaches
  to rows. A reviewer cannot tell from the emitted spec that it does.
- **No builder ran this.** The legibility reading is inference from the prompts; the
  break-down step's silence about per-kind reads is the point most in need of a real person.
- **The (c) gap was not probed** — no attempt to give `input` a field value; prose was taken
  as the floor allows.
- **Mixed unions (an own-collection member beside an aggregated one) ran only in the unit
  test**, not in a drive.
- **DQ-70 was walked through on one side.** The prose side (no wire; the setting as a read
  feeding the view) was not driven, so this trial cannot say the other reading emits.
- Options 1, 2 and 4 were not run; nothing here compares them.
