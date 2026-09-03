# Decisions Queue

The **inbox for Red items** surfaced during block-on-Red example runs. This is a staging
area, **not** a ratified record: entries here are decisions *awaiting the user's judgment*,
laid out with context but not made. The agent's value is exhaustively *surfacing* decisions,
not picking leans (autonomy plan, `decisions.md` 2026-05-24).

**The flow.** A run hits a Red → the `wizard-interviewer` deposits an entry here (full
context, options, links — never a recommendation) → **the user decides** → the conclusion is
promoted into `notes/decisions.md` (the ratified log) and `notes/open-questions.md` is
updated. The queue entry is then marked `promoted` or `dropped` and moved verbatim to
`archive/decisions-queue-resolved.md`, leaving its line in the index below — so this file
holds only what is open.

Nothing leaves this queue except by the user. The subagent writes *to* it and never edits
`decisions.md` or `open-questions.md`.

## What is Red (the triage bar)

A choice is **Red** — stop and queue it — if any of these holds:

- It **resolves or creates an open question** — OQ1–OQ7 or OQ-flow-1..4 in
  `open-questions.md`, or a genuinely new one.
- It **fills a parked schema slot** — P1–P7 in `schema/v0.md`.
- It **touches framework philosophy or the closed-top vocabulary** — the requirement-type
  set, the linkage chain's shape, the closed-top/open-bottom line, the no-AI / first-class-AppSpec
  commitments.
- It is a **modeling fork with downstream consequences** — e.g. embedded vs. referenced
  sub-records, app-level vs. per-type topology, a new field type.
- **You are not sure which it is.** When in doubt, it is Red.

A choice is **Green** — make it and log it — only when it is fully determined by the co-spec
or an already-ratified `decisions.md` entry, is local and reversible, and touches no P-slot or
OQ. (Creating an Answer node from a co-spec sentence; naming a data type the co-spec names;
adding a field the co-spec lists with an unambiguous closed-set type.)

Never pick a tentative lean and build past it — not even one the notes already record as a
"lean." Surface it with the lean cited as *not decided*.

## Entry format

```
### DQ-N — <one-line decision/question>

- **Raised by:** example #NN (or: slate co-spec) — <date>
- **Status:** queued | under-review | promoted → decisions.md <date> | dropped
- **Maps to:** OQ_ / P_ / a new question (and the example's pre-identified block item)
- **What the run hit:** the concrete spot in the flow where the choice arose.
- **Options:** each candidate with its trade-off / what it costs downstream. Lay them out;
  do not recommend one. Cite any existing tentative lean as *lean, not decided*.
- **At stake:** what choosing wrong would lose, and what else the choice ripples into.
- **What would resolve it / what the run needs to proceed.**
- **Blocks:** which example branches are parked until this is ratified.
```

Keep entries self-contained — the user should be able to decide from the entry plus the
linked OQ/P, without replaying the run.

---

## Queue

### DQ-69 — An aggregation returns exactly one record type: a page that lists two types in one stream, with a per-row count, filtered by a field value, has no method vocabulary

- **Raised by:** example #25 (the mental-health community, the second idea-list app) — 2026-08-29,
  its first driven session. Session: `../appspec-wizard/sessions/25-mental-health-community.json`
  (step 47, `no-legal-answer`). The co-spec named pressure points 2 and 4 in advance; both landed
  on this one floor. Run record and the floor verbatim: `examples/apps/25-mental-health-community.md`
  § *Run record — driven session 2026-08-29*.
- **Status:** under-review
- **Maps to:** a new question (no open OQ; no parked P-slot). Touches DQ-21/DQ-26 (aggregation
  collects, computation derives), DQ-23 (`input` = the one caller parameter, a record type), DQ-28
  (`derivesFrom`), **DQ-31** (the component-side `union` render — one list over several member
  types — which the schema restricts to the reader's own single-writer collections), DQ-46/47 (one
  realizing component per read), and #24's finding that a filter by field value has no slot.
- **What the run hit — the story from scratch.** The mental-health community is a public board
  divided into **divisions** (anxiety, grief, …). Its main page is one division's feed: **resources**
  (a book, an article, a therapist — with a link and why it helped) and **ideas** (a thought, a
  question) **interleaved newest first**, and beside each post **how many people marked it "this
  helped me" and who they were**. Every post and every mark is a record in its author's own repo, so
  the page is gathered across everyone — an appview query, which the flow models as a *method*.

  The interview modeled the three record types (Resource, Idea, Helped — the mark, with two optional
  references, one to each post type) exactly as agreed, then reached the **method question** (T16)
  for the feed — the step where the builder describes the server-side query behind a read that
  gathers from everyone: name, kind, how it is served, **what it returns**, and its one caller
  parameter. Three things the page needs have no slot there: **(a)** the return names *one* record
  type (`returns: {dataTypeId, list}`), and this page returns two — naming either misdescribes half
  the rows; **(b)** the count beside each post is a value no record holds ("how many Helped records
  point at this post"), and nothing says "each returned row also carries this"; **(c)** the page's
  parameter — *which division* — is a value of a field, and `input` takes a record type (the same gap
  #24's board reported). The flow's existing "one list over several types" idea (DQ-31's union
  render) is, by the schema's own words, a display-time union over the reader's *own* records, not a
  cross-repo gather. One method question fires per read, so "one method per type" was not reachable
  from that floor either. The driver declared the wall rather than leave the return blank (legal, but
  it carries the page's defining shape into free text).

  Nothing after round 1 was reached: no components, views, the my-posts page, or the default
  division (Settings singleton, the DQ-32 edge). Document at the wall: 1 answer, 4 requirements, 3
  types, 0 methods/components/views; 46 questions, 0 rejected payloads.
- **Options** (laid out, not recommended):
  1. **Extend the method vocabulary to say what the page is** — three small additions, the
     server-side counterparts of things the flow already has: **(a)** a union return
     (`returns: {dataTypeIds: [...], list: true}` — the server-side twin of DQ-31's client-side
     union); **(b)** a per-row aggregate facet (each returned row carries a count and/or the authors
     of a second type's records pointing at it — a derived facet on a collect, not a second read);
     **(c)** a field-value parameter (`input` may name a field of the returned type, not only a
     record type). Costs: three schema entries, T16 wording and choices, engine typing + refusal
     tests, the DQ-31 union's component render extended to an aggregated source (or a second union
     species). Ripple: (b) blurs DQ-21/DQ-26's collect-vs-derive line on one method (a collect whose
     rows carry a derived value); (c) also settles #24's board filter finding.
  2. **Rule that a mixed feed is one read per type, and a count is its own read** — no grammar
     change on the return. Round 1 re-entered with the alternative granularity: "resources in a
     division" and "ideas in a division" as two reads (two methods, two list components side by side
     on the division page), and "how many marked this helped" as a third read served `computed`
     over Helped. Costs: the co-spec's *one stream* is given up (the page shows two lists, not one
     interleaved feed); (c) the field-value parameter is still missing, so the division filter goes
     to prose or needs (c) alone; the count's `returns` is a value, not a type — whether a
     returns-less computed method binds to a per-row spot is itself unknown. Ripple: a ruling that
     "one stream over two types" is out of the vocabulary's scope for aggregated reads; every
     mixed-type feed (a timeline of posts and reposts, a notifications list) is two lists.
  3. **Keep single-type returns; move the mixing to the component** — two methods (one per type),
     and DQ-31's `union` render widened to accept aggregated members (a union component bound to
     two appview methods, interleaved by the render's `renderBy`). The count as in option 2 (its own
     computed read), the filter needing (c) or prose. Costs: the schema's restriction of `union` to
     single-writer own collections is lifted (that restriction was DQ-31's explicit choice); the
     engine's T12/T15 grouping must allow one component over two methods; one read per type as in
     option 2 (the co-spec's *one read* becomes two, but the page still shows one stream). Ripple:
     DQ-46/47 (one realizing component per read) — two reads, one component.
  4. **Change the product: one `Post` type with `kind: resource | idea`** (the #24 shape the user
     declined in decision 2), making the return single-typed; the count (b) and the filter (c)
     remain. Not an engine option — a co-spec edit, the user's alone; it also loses the deliberate
     "two types vs one type with a kind" comparison between #24 and #25.
- **At stake.** Whether the vocabulary can describe a page that shows more than one kind of thing
  in one list, gathered from everyone — the most ordinary shape on the network (a timeline, a
  notifications feed, a search result). Options 2 and 3 say "two reads, and the stream is a display
  matter"; option 1 says the server-side query itself is polymorphic. Separately, whether a collect
  may carry a per-row derived value (b) — every "N likes" beside a post is this.
- **What would resolve it.** A ruling on 1–4; for 1, the shapes of (a), (b), (c); for 2/3, where
  the count lives and whether the division filter gets (c) now. Trials of 1–3 are runnable
  (`option-trialist`; re-drive from `sessions/25-mental-health-community.json`, steps 1–46).
- **Blocks:** all of #25 (its main page is the wall); #24's board filter (c) shares the gap but is
  not blocked by it (expressed as prose there). #27's technology page (sites using it, with a
  count) will meet (b) and #26's community feed will meet (a).
- **Prepared for ruling (2026-08-29):**
  - *The story, from scratch:* App #25 is a public mental-health community board split into
    **divisions** (anxiety, grief, and so on). In a division people post **resources** (a book, an
    article, a therapist — with a link and a line on why it helped) and **ideas** (a thought, a
    question). Anyone can mark a post "this helped me"; each mark is a small `Helped` record pointing
    at one resource or one idea. Every post and every mark lives in its author's own data store (their
    "repo"), so the division page — one list mixing resources and ideas newest first, with "N people
    found this helpful, and who" beside each post — must be gathered across everyone's repos. The
    flow's word for such a gathered read is a **method**: a server-side query the builder describes at
    the **method question** (T16) by name, how it is served (an **aggregation**, which collects
    existing records, or a **derivation**, which works out new values), **what it returns** (one record
    type), and its one **caller parameter** (`input`, a record type). The interview modeled Resource,
    Idea and Helped exactly as agreed, then reached the method question for the division page and
    found three things it could not say: the return names one type and the page returns two; nothing
    says "each returned row also carries a count of the marks pointing at it and their authors"; and
    the page's parameter, which division, is one value of a field, not a record. The flow's existing
    "one list over several kinds" idea — the **union render** the calendar app uses (DQ-31), where one
    component merges several of the reader's *own* collections ordered by a shared field
    (`renderBy`) — is, by the schema's words, not for gathered data. The driver declared the wall rather
    than leave the return blank (legal, but it puts the page's whole shape into free text). Nothing
    after that question was reached: no components, no pages, no my-posts page, no default-division
    setting. Three trials (`notes/trials/dq-69/`) then re-drove the app from the saved session:
    option 1 emitted; option 2 walled one screen later, at the **placement question** (T20, the step
    that puts each component on a page); option 3 emitted with one refused probe. Both emitted runs
    also reproduced the finding queued as **DQ-70** (the engine accepted a stored-settings form as the
    input end of the wire that drives the feed) — referenced here, not prepared.
  - *Precedents:*
    - Inherited wizard (`../atproto-app-builder/src/types/wizard.ts`, `QueryMethod`) — a query has
      exactly one `returnsRecordType`; the single-type return is inherited, not a v0 invention.
      Option 1(a) departs from the inherited shape; options 2–4 keep it.
    - 2026-06-08 DQ-21 — the aggregation marker lives per query on the method; the A7 axis ticks
      on an appview-served method. Every option keeps the feed on that axis; options 2 and 3 add a
      `computed` count method beside it.
    - 2026-06-08 DQ-23 — the component binds the method and "the render derives from `returns`";
      `input` is the one per-call caller parameter, a record type. Option 1(a) makes `returns`
      plural; 1(c) widens `input` to a field value; options 2/3 leave a returns-less count whose
      render derives from nothing.
    - 2026-06-13 DQ-26 — "aggregation collects/merges, computation derives"; `computed` is for
      values present in no record. Option 1(b) puts a derived value on a collect (the entry's own
      ripple note); options 2/3 keep the line by making the count its own `computed` method.
    - 2026-06-13 DQ-28 — `derivesFrom` was added rather than broadening `input`, because one slot
      may not mean two things and a dependency should be visible. Cuts against 1(c) (`input` as a
      record *or* a field); supports naming the count's dependence on Helped somewhere visible.
    - 2026-06-14 DQ-31 — the union render is a display-time merge of the reader's own single-writer
      collections, "NOT a served:appview aggregation"; `renderBy` must exist on every member; one
      `DatedItem`-with-a-kind was rejected because the kinds' fields diverge, kept only "as the
      fallback if kinds prove structurally uniform". Option 3 reverses the own-collections clause;
      1(a) adds a server-side twin and leaves DQ-31 intact; option 4 is DQ-31's rejected (b). The
      option-3 trial found the engine had never enforced either DQ-31 clause.
    - 2026-06-14 DQ-32 — a stored setting that drives a read uses the existing `parameterizes`
      wire. Under option 2 that wire (a single string) can reach only one of two lists; under 1/3 it
      reaches the one feed. DQ-70 sits on top of this.
    - 2026-06-16 DQ-33 — a value derived over a component's *own bound data* (a streak) is
      component-internal rendering: no method, `served` unset; `computed` is for cross-repo
      derivations. A count over everyone's marks is cross-repo, so this does not plainly cover (b) —
      but it is the nearest ruling on "a number beside a display", and no trial used it.
    - 2026-07-03 DQ-44 — "honest plumbing, dishonest map": the app's defining intent must map to
      the graph, not prose; also the client-realizable-floor test. Bears on leaving the feed's
      shape, the count, or the filter in description text (every option leaves "newest first"
      there; options 2/3 also leave the filter there).
    - 2026-07-03 DQ-46 / DQ-47 — one realizing component per requirement; every requirement bound
      or disposed before generation. Option 3's one component over three reads is the reverse
      direction, already legal; option 2's separate count component has nowhere to land.
    - 2026-08-19 DQ-60 — no forward references; the revisit fill sets `input` only. Option 1's new
      slots have no late-fill door (the gap DQ-67 accepted for `scope`).
    - 2026-08-20 DQ-64 — one requirement may span several types, and "one component over all of
      them" is "exactly what a union read wants". Supports the original one-read-over-three-types
      break-down; options 2/3 instead split the read per kind at the break-down question (T3.5).
    - 2026-08-28 DQ-67 — which records the reader is served is declared shape; the `scope` slot
      entered at minimal grammar, grown "per forcing example"; its `by:{field}` check reads the
      returned type. Supports (c) as shape rather than prose, and names #24/#25 as the forcing
      examples a filter grammar was waiting for. Under 1(a) that check and the OQ9(b) header sort
      must read every returned type (the trial did so).
    - OQ9 (open) — where the scope grammar stops; the lean that an over-inclusive choice list beats
      one that might exclude the right entry. Bears on option 1's 27-entry screen.
    - #24 finding 7 (2026-08-29, not a ruling) — a filter on a plain field value has no slot. Need
      (c) is that finding's second sighting.
    Pulls: DQ-67 (declare what shapes the read) against DQ-23/DQ-28 (one slot, one meaning; `input`
    is a record). DQ-31 (a union is own-data, display-time) against DQ-64's "one component over all
    of them" applied to a gathered read.
  - *Per option:*
    1. **Extend the method vocabulary** — `returns` may list several types; a `rowFacet` says each
       row carries a count and/or the authors of a second type's records pointing at it; `input`
       may name a field. *Cost:* three schema entries and T16 wording; the collect-vs-derive line
       blurred on one method; `input` with two meanings (DQ-28's objection); a generator that must
       render a union return and a per-row facet with no `renderBy`. *Trial* (`option-1.md`):
       +367/−26 in 5 files, 172 tests, **emitted**, all three rounds expressed, no new wall; each
       addition holds a fact nothing else in the document holds; the DQ-67 field check and OQ9(b)
       sort went plural; procedures refuse a field input. *Consistent with* DQ-21, DQ-67, DQ-31
       untouched; *strains* DQ-23, DQ-26, DQ-28. *At the screen:* the same question with two more
       sentences and three more choice headers; the facet entry reads naturally ("Helped pointing at
       Resource / Idea (count / authors)"); the union return needs the builder to know a JSON key; the
       field-parameter list is long, unsorted by fitness, and includes fields that make no sense as a
       parameter (`dt-helped.resource`); the choice list grew from 13 to 27 entries.
    2. **No vocabulary change; one read per type, the count its own read** — the page becomes two
       side-by-side lists. *Cost:* the co-spec's "one stream" is given up (a co-spec edit); the
       division filter stays prose (or needs (c) alone); the settings wire drives one list of two.
       *Trial* (`option-2.md`): two guidance sentences only, 171 tests unchanged, **walled at the
       placement question, step 69**: the count was authorable (a `computed` method with no `returns`
       and no `input`, accepted without warning), bindable, realized only as `open` ("beside each
       post" in free text), then had **no place to land** — a page's component list is flat, nothing
       puts a component inside another list's rows, a composite takes whole components, and placing
       it as a sibling block describes a different product. *Consistent with* DQ-23, DQ-26, DQ-28,
       DQ-31 as ratified; *strains* DQ-44 (shape, filter and per-row spot all in prose) and DQ-32
       (one wire, two consumers). *At the screen:* the rule appears as guidance at the break-down
       question; the method question fires three times and is answerable each time; the `scope in:
       dt-resource.division` choice is a trap (it means "divisions I have posted in"); the cost shows
       only at placement — legibly, but with no warning before.
    3. **Single-type returns; mix at the component** — two methods, one feed component binding both
       (and the count method), the DQ-31 union widened so a member may be the type an appview method
       returns. *Cost:* DQ-31's own-collections clause reversed and its `renderBy` rule enforced for
       the first time; the count sits on the feed with nothing in the document saying it attaches to
       rows (option 2's wall, silent here); the filter in prose; two `parameterizes` edges land on a
       feed whose methods declare no `input`. *Trial* (`option-3.md`): a T12 validator, +284/−4 in 4
       files, 177 tests, **emitted**, one refused probe (`renderBy:"createdAt"` — no such field);
       the union's ordering field was `division`, identical on every row of a one-division page, so
       the interleaving was never really exercised. *Consistent with* DQ-23, DQ-26, DQ-46/47;
       *strains* DQ-31 and DQ-44. *At the screen:* nothing new is asked — the knowledge moves to the
       break-down question, which gives no hint; the union and its facet are invisible on the
       realization screen until a refusal names a field the types lack; a builder who breaks the
       intent down as the original driver did walls exactly as before.
    4. **Change the product: one `Post` type with `kind: resource | idea`** — reverses co-spec
       decision 2; the return becomes single-typed. Not trialed. *Cost:* Resource's fields (title,
       type, link, why) become optional-on-all — DQ-31's reason for rejecting this shape; (b) and
       (c) remain exactly as they are; the deliberate #24-versus-#25 comparison is lost. *Consistent
       with* DQ-23 and DQ-31's fallback clause. *At the screen:* "returns Post" is answerable; the
       count and the filter still have no slot.
  - *What the evidence settles / does not settle:*
    - Settles: option 1 clears the wall in one answer and emits with no new wall. Option 2 needs no
      engine change and its first half works, but its second half meets a gap the flow has nowhere:
      **no per-row spot exists** — not at realization (no building block), not at placement (flat
      list), not in a composite (whole components only). Option 3 carries the same gap silently.
      Every option leaves "newest first" in prose. The engine never enforced DQ-31's own-collections
      clause or its `renderBy` rule. DQ-70 reproduced in both emitted runs; under option 2 the
      settings wire can reach only one list (read from source, not driven). Option 1's screen grows
      from 13 to 27 choices.
    - Does not settle: whether a server-side query may return several kinds, or one stream is a
      display matter; whether a collect may carry a per-row derived value, and if not where "N people
      found this helpful" lives; whether a field-value parameter enters now (for #25 and #24's board)
      or stays prose; whether any generator could render the emitted shapes (none exists — a union
      return without `renderBy`, a facet, or two methods under one union are all untested renders);
      whether the co-spec gaps below are the user's to fill before any re-drive.
    - Co-spec gaps every trial met (recorded, not invented): (i) none of the three sentences stated
      to the wizard introduces "pick a division", though decision 7 names a Divisions page — option 3
      added a `do-ui` picker requirement, option 1 did not, so the two emitted documents differ;
      (ii) Resource and Idea share no time field, so "newest first" has no field to name (the union
      render needs one); (iii) the mark button sits "beside each post" but the mark-helped form is
      its own placed component — the count's per-row gap, one notch milder. Whether these are co-spec
      edits made before re-driving (a picker sentence; a `createdAt` on both post types; a decision
      on the button) or flow findings left standing is the user's call.
  - *The questions only the user can answer:*
    1. May the server-side query itself say "I return resources and ideas as one list", or is one
       stream over two kinds a display matter that two single-kind queries feed?
    2. Is "N people marked this, and who" part of the feed query's declared shape (a value each row
       carries), or its own read — and if its own read, does the flow need a way to say "render this
       inside another list's rows", or is that placement implementation?
    3. Should a query's parameter be allowed to be one value of a field (which division, which kind)
       now, for #25 and #24's board, or does that filter stay in description text until another
       example forces it?
    4. Is #25's "one stream" a requirement of the app, or may the division page be two lists?
    5. Do you want a `createdAt` on Resource and Idea so "newest first" has a field, or should the
       flow gain an implicit creation-order facet, or does ordering stay prose?
    6. Does #25 have a "pick a division" requirement? If so the co-spec needs the sentence; if not,
       the feed's only parameter supplier is the remembered default.
    7. Is a 27-entry choice list at the method question (nine of them field-value parameters, some
       nonsensical) acceptable as is, or must a field-value parameter come with a narrower offer —
       and does OQ9(b)'s "over-inclusive beats exclusive" lean extend to it?
    8. Is option 4 — one Post type with a kind — worth losing the #24-versus-#25 comparison and
       making Resource's fields optional-on-all?
  - *Propagation, per option:*
    - **Option 1:** `decisions.md` entry (the three shapes; DQ-21/26 restated as drawn at the row;
      DQ-23's `input` widened; DQ-31 confirmed with its server-side twin; #24 finding 7 closed by
      (c)); `open-questions.md` OQ9 or a new OQ for the field-parameter list size;
      `wizard-flow.md` § T16 (returns, input, new rowFacet bullet, Mutation / Queues /
      engine-is-implementation clauses) and § T12's union bullet, one sentence — drafted at
      `../appspec-wizard-trials/dq69-opt1/docs/proposed-flow-DQ-69-option-1.md` (branch
      `trial/dq69-opt1`, commit `3c65964`); `schema/v0.md` `methods[].returns`, `.input`, new
      `.rowFacet`, a sentence on `bindings.union`; engine `src/types/appspec.ts`,
      `src/templates/t16-method.ts`, `src/engine/engine.test.ts`, `docs/replay-authoring.md` (lift
      from the branch); all 18 fixture replays pass; re-drive #25 (the trial's `trial-25.json` is the
      expected path); #24's board filter may be re-expressed with (c).
    - **Option 2:** `decisions.md` entry (one read per kind; the count its own read; the per-row
      placement gap ruled or left open); `open-questions.md` new OQ for the per-row spot if open;
      `wizard-flow.md` § T3.5, T16, T6, T15, T12, T20 — drafted at
      `../appspec-wizard-trials/dq69-opt2/docs/proposed-flow-DQ-69-option-2.md` (branch
      `trial/dq69-opt2`, `e3f9b17`) with bracketed variants for the per-row ruling; `schema/v0.md`
      comments only; engine: two guidance sentences (`t16-method.ts`, `t3-5-granularity.ts`) plus
      whatever the per-row ruling adds (undrafted); co-spec edit to #25 decision 7 (two lists), and
      the same modeling for #26/#27; #25 cannot emit until the per-row question is answered.
    - **Option 3:** `decisions.md` entry (union membership widened; DQ-31's clause noted as never
      enforced; the count's home; (c) left open; edges onto input-less methods; the DQ-70 side
      taken); `open-questions.md` new OQs for the field-value parameter and the per-row spot;
      `wizard-flow.md` § T12 union bullet, new § T15 bullet, § T16 paragraph — drafted at
      `../appspec-wizard-trials/dq69-opt3/docs/proposed-flow-DQ-69-option-3.md` (branch
      `trial/dq69-opt3`, `8d94d9f`); `schema/v0.md` `bindings.union` comment replaces "NOT a
      served:appview aggregation"; engine `src/templates/t12-realization.ts` (`validateUnion`),
      `src/templates/t12-union.test.ts`, `src/types/appspec.ts`; fixture #8 passes; coverage
      `display:union` gains an aggregated-members sub-value; a co-spec ruling on a shared ordering
      field before re-drive.
    - **Option 4:** no engine or flow change; `examples/apps/25-mental-health-community.md`
      decision 2 and the data sketch rewritten around `Post`; `decisions.md` a note that (b) and
      (c) stay open (or a DQ each); re-drive #25 from step 1 (the type modeling changes), expecting
      (b) and (c) at the method question.
    - **All options:** DQ-70 needs its own ruling before #25's round 3 is re-driven; #26's
      community feed will meet (a) and #27's technology page (b), as the entry notes.

### DQ-70 — The engine accepts a `do-data` form as the input end of a `parameterizes` wire; the flow prose (DQ-62, T11 species B) says the input end is a `do-ui` input

- **Raised by:** the DQ-68 option-2 trial (`notes/trials/dq-68/option-2.md`) — 2026-08-29, while
  re-driving #24's round 4 (the remembered default kind). Incidental to DQ-68; queued on its own so
  it is not lost.
- **Status:** queued
- **Maps to:** DQ-32 (a setting that drives a read uses the `parameterizes` edge), DQ-62 / T11
  species B (the wire's input end is a `do-ui` input). No open OQ.
- **What the run hit — the story from scratch.** The Demand board remembers which *kind* of request
  you want to see first, in a one-record-per-person `Settings` record, and the board opens on that
  kind. The flow's name for "a value the reader supplies drives what a page shows" is the
  `parameterizes` wire, and the prose says the value comes from a `do-ui` input — a control the
  reader operates that stores nothing (a picker, a search box). Here the value comes from a
  **stored setting** written through a `do-data` form. The option-2 trial's driver offered the
  settings form as the wire's input end at the grouping step and the engine **accepted it and wrote
  the edge**; the option-3 trial's driver, reading the prose, found no door and did not draw it. Same
  flow, two documents. #8's `defaultView` (the DQ-32 example) is the same shape — how it was drawn
  there is the precedent to check.
- **Options:** (1) the engine is right — a stored setting is a legitimate wire input, and DQ-62's
  prose widens to say so (the wire's input end is a `do-ui` input *or* a `do-data` singleton form);
  (2) the prose is right — the engine refuses `do-data` at the wire, and a setting drives a page some
  other way (a read of the setting feeding the view; the DQ-32 mechanism restated); (3) both stay,
  and the discrepancy is documented as a known gap. No trials needed; a reading of #8's fixture and
  `src/templates/t15-group.ts` / `src/engine/engine.ts` settles what each side currently does.
- **At stake.** Every "the app opens where I left it / on my preferred X" app (#8, #24, #25's
  default division) draws this wire; two drivers took two paths.
- **What would resolve it.** A ruling on 1–3 and the one-line propagation (prose or engine).
- **Blocks:** nothing directly; #24's and #25's round-4 equivalents will hit it when re-driven.

### DQ-71 — An aggregation cannot follow a reference link from its input parameter: "supporters of this request, plus of any request merged into it" is parameter-relative, and the scope slot is caller-relative by definition

- **Raised by:** example #24 (the "Demand" board) — 2026-08-30, the post-DQ-68 re-drive.
  Session: `../appspec-wizard/sessions/24-demand-sites.json` (step 130, `no-legal-answer`;
  the DQ-68 scope answer was accepted at step 129, one step earlier in the same session).
  Anticipated as the co-spec's pressure point 1; first seen in every DQ-68 option trial
  (each reached this question next), named in the DQ-68 prepared block as "the second
  wall", and ruled there (point 3) to be queued on its own rather than folded in.
- **Status:** under-review — **partially ruled 2026-08-30, then paused for a co-spec amendment.**
  The user answered prepared question 1: the rule belongs in a form a machine can read, when
  that is what lets a generator build a working app unaided (a general principle, to be stated
  in the `decisions.md` entry when the full ruling lands). The user then amended the co-spec
  (decision 6): merges are now recorded in **both** records — the absorbed request's
  `mergedInto` plus a `mergedFrom` list on the absorbing request — so the count can follow the
  absorbing record's **own** links forward instead of searching everyone's records for claims
  pointing at it. That supersedes the shape all three trials built against (option 1's slot
  follows links backward); **a re-trial of the slot in forward form is the next step**, after
  the co-spec's two open points (chains; whether the count requires both sides to agree) are
  settled. The trial reports and comparison in `notes/trials/dq-71/` predate the amendment —
  their surviving findings (the two-supporter-methods problem, the missing
  revise-or-retire-a-method door, the DQ-70 reproduction, the screen-legibility readings) carry
  over; their built shapes do not. The dq71 trial worktrees/branches are removed (2026-08-30).
  Prepared questions 2, 4, 5, 6 remain open; question 3 is now the co-spec's open point (a).
  **2026-09-01: stays queued through the reads refactor** (ratified that day — `decisions.md`
  § 2026-09-01, `notes/reads-refactor.md`): the refactor's set grammar is required to support
  corpus expressions that start at the `input` record and follow declared fields — the shape
  option 1 needs — so the construct's future home moves, but nothing here is ruled; the user
  explicitly declined to resolve this entry as a side effect.
  **2026-09-02: the co-spec's two open points are settled and the slot direction ratified.**
  Co-spec decision 6 now reads: the count follows `mergedFrom` **through chains**; a link counts
  only when **both sides recorded it** (the handshake — each chain link is a mutual, signed,
  record-verifiable attestation); supporters **dedupe by identity**; computed **at read time**
  (a fold-at-merge snapshot was considered and rejected — not recomputable from live records,
  and it would need a new compute-and-write-on-action construct). The user also ratified the
  direction on questions 1–2: the counting rule gets a **machine-readable slot** (a generic
  construct in the schema; the app's own nouns — Support, Request, `mergedFrom` — stay in its
  AppSpec), because every fact the rule needs is already declared, so the slot is exactly what
  lets a generator build the working count unaided; prose behind a reference remains the honest
  form for reads an external service answers (roadmap G notes XRPC lexicon queries as the
  eventual reference machinery). Question 3 is settled (chains follow through) and question 6 is
  thereby moot (the count does not stop at the merge boundary). **Next: the forward-form
  re-trial** — the slot in forward, chained, handshake-checked, dedup-at-read form — with
  questions 4 (crossing count joins the list vs its own component; the revise-or-retire-a-method
  door) and 5 (the choice-group floor) to be ruled on its evidence.
  **2026-09-03: the forward-form re-trial reported (`notes/trials/dq-71/forward-form.md`, digest
  `forward-form-digest.md`; worktree `../appspec-wizard-trials/dq71-forward`, branch
  `trial/dq71-forward`, commit `48c7546`): the slot built as `inputFollows: { field, transitive,
  reciprocal?, dedupeBy? }`, 173/173 tests, #24 emitted (`sessions/trial-24-dq71-forward.json`).**
  One ruling from it: the field menu offers no list-of-reference kind, so the trial authored
  `mergedFrom` as an object-list with one reference sub-field and the slot's `field` took a
  `list.sub` path to reach it. **The user ruled the wrapper a reading, not the shape: a
  `list-of-reference` field kind is the honest fix** (the closed field-kind set grows, DQ-16's
  precedent), which also lets the slot's `field` name `mergedFrom` directly and lets the T9 menu
  offer a self-reference while a type is being edited. To propagate with the full ruling: `schema/v0.md`
  (field kinds), `wizard-flow.md` § T9 (the field menu), the engine's field catalog and T9, and a
  re-drive of #24 with the literal field before its emission is canonical. Questions 4 (two supporter
  methods on one list; the revise-or-retire door) and 5 (the two-entry choice group, which cannot say
  which entry is the followed link and which the back-pointer) stay open for discussion.
- **Maps to:** OQ9(a)'s boundary — this is *not* a scope widening: a scope is caller-relative
  ("one of YOUR OWN collections") and this lens is **parameter-relative** (relative to the
  record the query's `input` selected). Touches DQ-67 (points 1 and 2 — declared shape vs
  prose; fewer-or-more existing records is still an aggregation), DQ-23 (`input` is the one
  per-call parameter), DQ-60 (bind-existing writes edges only), DQ-44 (the honest-map test).
- **What the run hit — the story from scratch.** On the Demand board, similar requests can
  be **merged**: the smaller request's owner sets its `mergedInto` reference to point at the
  surviving request. The co-spec (pressure point 1) says a request's page then shows
  "supporters of this request, plus of any request merged into it" — demand does not vanish
  when duplicates consolidate. The query behind that count takes the page's request as its
  `input` and must gather Support records whose `request` is the given request OR is a
  request whose `mergedInto` points at the given request — existing records, collected as
  they are, MORE of them, found by following one reference link backwards from the
  parameter. The method question (T16) offers nothing that says this. Binding the existing
  `getSupporters` mis-declares (its description says "pointing at the given request", and
  the bind-existing arm writes edges only, so the merge-following would live nowhere). A new
  appview method is the same map as `getSupporters` with the difference living only in
  description prose. `computed` declares a derivation where nothing is derived. And the
  scope slot — including DQ-68's ratified records-themselves form — cannot say it: every
  `scope in:` entry would declare a false match, because the merged-in requests belong to
  *other people*, not the caller. The wall was declared rather than pick a lie; the verbatim
  need is in the session file and the run record.
- **Options** (laid out, not recommended):
  1. **A parameter-relative slot.** New vocabulary for "the corpus follows a reference link
     from the `input` parameter" (e.g. supports of X plus supports of any Request whose
     `mergedInto` is X). Nobody has designed the shape; it would need its own grammar
     (which link, which direction, how many hops), engine typing + refusals, T16 wording,
     and trials. The second growth of the method grammar in two days; DQ-67 property 6's
     per-forcing-example clause would apply, as would the DQ-44 client-floor test (a client
     that fetched the records can verify the join).
  2. **Link-following stays prose.** The merge-follow lives in the method's `description`;
     the query is an ordinary unscoped `appview` aggregation with `input: dt-request`. No
     engine change; the run proceeds. Costs: the map understates the query (DQ-44's
     "honest plumbing, dishonest map"); a generator cannot build the join from the
     document. Unlike #22's follows lens and #24's asks read, this lens is a *count on a
     page*, not the product's only way to see a record class — whether that difference
     licenses prose is the user's call.
  3. **Bind the existing `getSupporters` as-is.** No new method; the count silently means
     more than the method's description says. The quietest and the most misleading — a
     stale description with no door to revise it (T16's fill is `input`-only).
  4. **Change the product:** the count does not cross merges (a merged request's supporters
     stay on its own page, reachable through the merged-into link). A co-spec edit, the
     user's alone; the co-spec chose the crossing count knowing it was a pressure point.
- **At stake.** Whether the method vocabulary can say "follow a link from the selected
  record" — the read shape of any app where a page's number aggregates across a
  relationship: reply counts including quote-replies, an event's attendance including
  sub-events, a post's likes including reposts' likes. Option 2/3 leaves every such count
  prose-only or stale; option 1 grows the grammar again immediately after DQ-68.
- **What would resolve it.** A ruling on 1–4. For 1: the slot's shape first (trials can
  build candidates). Trials of 1–3 are runnable now (`option-trialist`, worktrees of
  `../appspec-wizard`; re-drive from `sessions/24-demand-sites.json`); 4 needs the co-spec
  edit first.
- **Blocks:** the rest of #24: round 3's remainder (the merge link and this count), round 4
  (the remembered default kind), and session two (the value-list edit). Nothing else queued
  depends on it. (#25's DQ-69 per-row helped-count is a *different* shape — a count on each
  row of a feed, not a link-following join from a parameter — but a DQ-69 ruling may want
  to know this entry exists.)
- **Prepared for ruling (2026-08-30):**
  - *The story, from scratch:* App #24 is a **demand board**: people post requests ("comedian X
    should come to Minneapolis"; "someone should build this app"), and others **join** a request to
    show demand — each join is a small Support record in the joiner's own data store, pointing at
    the request. Two similar requests can be **merged**: the smaller request's owner points a
    `mergedInto` link on their own record at the surviving one. The co-spec says the surviving
    request's page then counts the merged request's supporters too — demand does not vanish when
    duplicates consolidate. Because every record lives in its author's own repo, that count comes
    from a server-side query gathered across everyone, which the flow calls a **method** and asks
    about at the **method question** (T16): its name, how it is served, what it returns, its one
    caller parameter (`input` — here the request whose page is open), and, since DQ-67/68, an
    optional **scope** — a restriction relative to the *caller's own records* ("only from people I
    follow"; "only asks pointing at my own requests"). The merge-crossing count is relative to
    something else: the **parameter** — supports of the selected request, plus of any request whose
    merge link points at *that request*, whoever wrote it. No slot says "follow a reference link
    from the selected record"; binding the existing `getSupporters` contradicts that method's own
    description ("pointing at the given request"); a new method would carry the rule only in free
    text; and `computed` would declare a derivation where existing records are merely collected.
    The driven session — one step after the ratified DQ-68 answer cleared the asks read — declared
    a wall here (step 130) rather than pick a misleading answer. Three trials then re-drove the app
    from the saved session, one per engine-side option; **all three emitted — the first emissions
    #24 has ever produced** — completing the last two rounds (the ask and merge components; the
    remembered default kind) with no new wall anywhere.
  - *Precedents:*
    - 2026-06-08 DQ-21 — the aggregation marker lives per query on the method; collecting existing
      records is the aggregation axis. Every option keeps this count an aggregation; option 1's
      framing ("following is still collecting — more of them") leans on it.
    - 2026-06-08 DQ-23 — `input` is the one per-call caller parameter. Option 1 hangs its new slot
      off `input` (refused without one); under options 2 and 3 the `input` is the only structural
      hint that the query is about the page's request.
    - 2026-06-13 DQ-26 with 2026-08-28 DQ-67 point 2 — aggregation collects, computation derives;
      returning existing records unchanged (fewer *or more* of them) is never `computed`. All four
      options respect this; it is why the wall could not take the computed path.
    - 2026-06-13 DQ-28 — a new dependency got its own slot (`derivesFrom`) rather than overloading
      an existing one, because one slot may not mean two things and a dependency should be visible
      in the document. Supports option 1's separate slot (and its refusal to fold the follow into
      `scope`); cuts against leaving a defining dependency in prose (options 2 and 3).
    - 2026-07-03 DQ-44 — the client-realizable-floor test, and the "honest plumbing, dishonest map"
      rejection of intent that lives outside the graph. Option 1 passes the floor test (a client
      that fetched the records can verify the join); option 2 understates the map; option 3 makes
      the map *misstate* it. Whether a count on a page is inside the honest-map rule's reach is the
      open boundary.
    - 2026-08-19 DQ-60 — T16's bind-existing arm writes edges only, and the revisit door fills an
      empty `input` only. This is why option 3's stale description cannot be fixed and why no
      option can retire the superseded method — the residue every trial found traces here.
    - 2026-08-28 DQ-67 point 1 — which records the reader is served is declared shape, not
      implementation; prose was rejected for the caller-relative lens. Cuts against options 2 and
      3, *unless* the entry's own distinction (a count beside a plain list, versus the product's
      only door to a record class) draws a boundary DQ-67 never had to draw.
    - 2026-08-28 DQ-67 property 6 — the method grammar is minimal, grown per forcing example under
      the DQ-44 floor test. Supports option 1 as that mechanism working as designed; it is also the
      source of the "second growth in two days" hesitation the entry names.
    - 2026-08-30 DQ-68 — the scope grammar's first widening (the records-themselves form, absence
      as the marker, the reference-typing refusal); its point 3 deliberately queued this entry
      rather than fold it in, precisely because parameter-relative is *not* a scope. Option 1's
      typing rules copy DQ-68's model; DQ-68's rejection of prose for the asks read repeats DQ-67
      point 1's pull against options 2 and 3.
    - OQ9 (open) — anything parameter-relative is explicitly outside the scope grammar, so no
      option reverses OQ9; its part (b) lean — an over-inclusive choice list beats one that might
      hide the right entry — is what option 1's third choice group extends (six link entries
      offered, one true).
    - DQ-69 and DQ-70 (open queue items, not rulings) — DQ-69's helped-count is a different shape:
      a derived number on *each row* of a feed, following no link from a single selected record;
      this count is one number for the one record the page is about, made of ordinary existing
      Support records. DQ-70 (the engine accepts a stored-settings form as a `parameterizes` wire's
      input end, against DQ-62's prose) reproduced in all three trials' round 4; every emitted
      document embeds the engine's side of it.
    Pulls in different directions: DQ-67 point 1 and DQ-68 (defining lenses go in the vocabulary;
    prose rejected twice) against the entry's count-versus-only-door distinction and the pace
    caution in DQ-67 property 6. The precedents do not settle where the prose boundary sits — that
    is the heart of this ruling.
  - *Per option:*
    1. **A parameter-relative slot (`inputFollows`).** A method may declare one extra fact: records
       of a named type whose named reference field points at the selected `input` record count with
       it — one link, backward, one hop, appview-only, `input` required, six typed refusals (the
       DQ-68 model). *Cost:* the second grammar growth in two days; the shape was fixed by fiat of
       the minimal reading (direction, hop count, one link) with only this example behind it; a
       third over-inclusive choice group at the method question; no late-fill door. *Trial*
       (`notes/trials/dq-71/option-1.md`): 87 source-and-doc lines in 3 files, 172/172 tests, the
       wall cleared in one answer, **emitted** at step 160, ripple list empty; all six refusals
       exercised against the real document; `scope` and `inputFollows` together untested.
       *Consistent with* DQ-21/23/26, DQ-28's separate-slot pattern, DQ-44's floor test, DQ-67
       property 6, DQ-68's typing model; *strains* nothing ratified — the hesitation is pace, not
       precedent. *At the screen:* one added prompt sentence and a choice header worded in product
       terms ("records pointing at the selected one count with it"); a builder could plausibly pick
       `input follows: dt-request.mergedInto` from the wording alone, though all six offered links
       typecheck and only one is the product's truth; afterwards the supporters list still binds
       both supporter methods with no door to retire the plain one.
    2. **Link-following stays prose.** A fresh appview method with `input: dt-request` and no
       scope; the follow-the-link rule lives only in its `description`; one guidance sentence makes
       the license visible at the screen. *Cost:* the map understates the query — a generator could
       build the join only by reading English; the narrow `getSupporters`'s description becomes
       false at the product level with no revision door; every later bind-existing list offers two
       same-signature supporter methods forever. *Trial* (`notes/trials/dq-71/option-2.md`): 3
       lines in one file, 172/172, **emitted** at step 160; the two methods are of identical
       declared signature — appview, `input: dt-request`, returning a Support list — told apart
       only by prose (verified in the document). *Consistent with* keeping the grammar minimal and
       with DQ-21/23/26; *strains* DQ-44's honest-map rejection and the twice-repeated refusal of
       prose in DQ-67 point 1 and DQ-68 — unless the count-versus-only-door distinction is ruled to
       hold. *At the screen:* almost nothing changes; the builder finishes happy; the whole cost
       lands on whoever later reads or implements the document.
    3. **Bind the existing `getSupporters` as-is.** One click on the bind-existing arm; no new
       method; the count silently means more than the description says. *Cost:* the emitted
       document contains a method whose description ("pointing at the given request") contradicts
       its bound requirement ("include supporters of any request merged into it"), with nothing
       linking or flagging the tension; a generator building from the description would satisfy the
       requirement with nothing, silently. *Trial* (`notes/trials/dq-71/option-3.md`): zero source
       changes, 172/172, **emitted** at step 163 (the three extra steps are answer-packing, not
       behavior); the choice list shows method *names* only, so the sentence being contradicted is
       invisible at the moment of contradiction — the misleading answer is also the easiest one on
       the screen. *Consistent with* the engine exactly as it stands (the trial's finding: option 3
       is a description of what the system already permits — the wall was the driving discipline,
       not an engine stop); *strains* DQ-44 in its purest form. *At the screen:* one click, zero
       friction, no warning; the person best placed to catch the problem is shown nothing.
    4. **Change the product: the count does not cross merges.** A merged request's supporters stay
       on its own page, reachable through the merge link; the query becomes the plain
       `getSupporters`, whose description is then true. Not trialed (it needs the co-spec edit
       first); the co-spec chose the crossing count knowing it was pressure point 1, and this
       option gives up the "demand does not vanish" behavior. *Consistent with* every ratified
       rule (nothing new is said); the loss is entirely product-side.
  - *What the evidence settles / does not settle:*
    - Settles: all three engine-side options carry #24 from the wall to its first emission —
      rounds 3 and 4 complete, the generation gate clean, no new wall. The wall is a discipline
      artifact, not an engine stop: the engine accepts options 2 and 3 today. Option 1 is buildable
      small (87 lines, empty ripple, six working refusals). The three emitted documents are
      near-identical except at the option's spot: a declared join, a prose-only join on a
      shape-identical twin method, or a description contradicting its requirement. Joining the
      crossing count into the existing supporters list leaves a residue under *every* option —
      twin methods with nothing saying which one the list calls (options 1 and 2), or a false
      description (option 3) — and no door exists to revise or retire a method. DQ-70 reproduced
      identically in all three round-4 stretches. The co-spec nowhere says whether merge *chains*
      count (A merged into B, B merged into C).
    - Does not settle: whether the follow deserves vocabulary or prose (the product judgment);
      whether the count-versus-only-door boundary is real; whether option 3's failure is an
      honesty failure or a missing revision door (a separate decision no option provides); whether
      one-backward-hop survives the entry's other candidates (quote-replies, sub-events, reposts'
      likes) or transitive chains; whether the crossing count should join the supporters list or be
      its own component (the co-spec does not quite settle it, and the choice shaped each option's
      visible cost); what any generator would actually build (none ran).
  - *The questions only the user can answer:*
    1. Should the document be able to state, in a slot a machine can read, "this count also
       includes records that point at the selected one through a named link" — or may that rule
       live as a sentence in the method's description?
    2. Twice now (the follows lens, the asks read) prose was rejected because a read's defining
       lens must be in the vocabulary. This count sits beside a plain supporters list; it is not
       the product's only way to see supports. Does that difference license prose here, or does
       the no-prose rule cover every corpus rule?
    3. A product question before any grammar question: when request A was merged into B and B into
       C, should C's page count A's supporters (chains follow through), or only B's (one hop)? The
       co-spec does not say; option 1's slot as built says one hop.
    4. Under options 1 and 2 the supporters list ends up bound to both the plain method and the
       crossing one, with nothing saying which the list calls and no way to retire or reword the
       superseded one. Should the crossing count have joined the existing list at all (or be its
       own component) — and does the flow need a revise-or-retire-a-method door as its own queued
       decision?
    5. If the slot enters: is a third all-links choice group at the method question (six entries
       here, all type-legal, one true) acceptable under the standing over-inclusive lean?
    6. Or is option 4 right — the count stops at the merge boundary, and a merged request's
       supporters stay on its own page?
  - *Propagation, per option:*
    - **Option 1:** `decisions.md` entry (the slot's shape — one link, backward, one hop — named
      as fixed by this forcing example under DQ-67 property 6); `open-questions.md` — extend OQ9's
      note or open a new question for the follow grammar's stopping point (forward follows,
      several links, chains); `wizard-flow.md` § T16 (heading line, the "following is still
      collecting" intro, a new `inputFollows` bullet after scope, the scope bullet's closing, the
      Queues and declared-facts bullets) — drafted at
      `../appspec-wizard-trials/dq71-opt1/docs/proposed-flow-DQ-71-option-1.md` (branch
      `trial/dq71-opt1`, commits `c2d3dc8` + `22d2517`); `schema/v0.md` — `methods[].inputFollows`
      beside `scope`, with the typing rules; engine — lift `src/types/appspec.ts`,
      `src/templates/t16-method.ts`, and the `docs/replay-authoring.md` paragraph (de-TRIAL-ed)
      from the branch; re-drive #24 to emission (the trial session `trial-24-dq71-opt1.json` is
      the expected path), after which session two (the add-a-kind wall) becomes runnable.
    - **Option 2:** `decisions.md` entry that must state DQ-44's boundary (a count on a page
      versus a record class's only door — stated, or explicitly left per-case); no `schema/v0.md`
      change; `wizard-flow.md` § T16 (the `description` bullet as the declared home of
      parameter-relative rules; the scope bullet's closing) — drafted at
      `../appspec-wizard-trials/dq71-opt2/docs/proposed-flow-DQ-71-option-2.md` (branch
      `trial/dq71-opt2`, commit `55b8fb1`); engine — the one guidance sentence in
      `src/templates/t16-method.ts`; somewhere to record the twin-method and stale-description
      residue (a new open question or queued decision for the revision door); re-drive #24 (the
      trial's `trial-24.json` is the expected path).
    - **Option 3:** `decisions.md` entry citing DQ-44 as knowingly traded away for this whole read
      class; no schema or engine change (one optional catalog sentence in the wizard repo);
      `wizard-flow.md` § T16 (an intro naming the lens onto the bind-existing arm; the rewritten
      bind-existing paragraph) — drafted at
      `../appspec-wizard-trials/dq71-opt3/docs/proposed-flow-DQ-71-option-3.md` (branch
      `trial/dq71-opt3`, commit `da9a8b2`); re-drive #24 (`trial-24-opt3.json` is the expected
      path).
    - **Option 4:** no engine, flow, or schema change; `examples/apps/24-demand-sites.md` —
      decision 6's counting clause and pressure point 1 rewritten; re-drive from step 130 binding
      the plain `getSupporters` (its description then true); the merge link and the merged-marking
      control stay as they are.
    - **All options:** DQ-70 needs its own ruling before #24's round 4 is canonical (every emitted
      document embeds the engine's side of it); the transitive-chains question wants a co-spec
      sentence whichever way it goes; the unlabeled settings menu item is a small T10 wrinkle to
      file with the run findings; a DQ-69 ruling may want to see this one's outcome — the shapes
      differ, but both decide whether T16's vocabulary grows.

## Resolved (index)

Full entries — the options considered, what was at stake, what each blocked — live verbatim
in `archive/decisions-queue-resolved.md`. The rulings live in `notes/decisions.md`. DQ-45–48
were audit-session rulings recorded directly in `decisions.md`; they never passed through the
queue.

- DQ-1 — Split example #7 (community-template) into two apps, or keep it as one?
- DQ-2 — How is an `answer-zero` (an Answer that yields no requirement) represented in the document?
- DQ-3 — Content granularity: one `know` requirement per content block, or one `know` carrying multiple content nodes?
- DQ-4 — What `topology` does a dataless app carry? (a `topology` "none"/optional, or omit the field)
- DQ-5 — Where does a component's content structure live: explicit framework `contentNodes[]`, or only inside the Inlay `render`?
- DQ-6 — Is the open-a-list / return-to-picker movement a `navigate` requirement, or view-level structure?
- DQ-7 — How is a data-bound component's render encoded in the AppSpec?
- DQ-8 — How does the sharing/topology layer enter the answer-driven flow (A′)?
- DQ-9 — Shared-list identity across repos: how do two writers agree on "the same list"?
- DQ-10 — Tombstone modeling: separate record type vs. field/state on the item
- DQ-11 — Merge rule: declared intent in the spec, or out-of-scope logic?
- DQ-12 — Topology placement: app-level singleton vs. per-data-type
- DQ-13 — Composite sharedKey identity: should `mergeIdentity.sharedKey` admit more than one field?
- DQ-14 — Is a non-data UI interaction (the timer) a `do`, its own requirement type, or non-requirement structure?
- DQ-15 — Nested/ordered sub-records: how does a Preset model its intervals?
- DQ-16 — file/blob field type: extend the closed field-type set for audio (and binary media) fields?
- DQ-17 — External media embedding: how does an in-app video player enter the spec?
- DQ-18 — Where does the a7 external-video `src` come from: a fixed baked-in URL, runtime user input, or saved data?
- DQ-19 — Existing-lexicon binding shape: how does a `source: "existing-lexicon"` data type carry its field set (and version) and stay a self-contained AppSpec?
- DQ-20 — Realization of a non-data-bound `do-ui` input (the handle-picker): `form`-with-no-data, `open`-as-terminal, or an Inlay ref?
- DQ-21 — Appview aggregation: how is `topology: "appview"` marked, and where (app-level vs. per-data-type vs. per-query)?
- DQ-22 — Place identity across repos: own `Place` records, or a canonical/external place ID, so two users review the same place?
- DQ-23 — Method threading (P7): how does `getReviewsForPlace`'s output feed the place-detail component, and how is the query's input (the place) declared?
- DQ-24 — The first genuine `parameterizes` exercise: how is "a given place" selected and threaded to the reviews read — drill-down (view target) or do-ui input → read (component target)?
- DQ-25 — Media identity across repos: owned `Media` records (cross-repo ref, the #6 `Place` cousin), an external-catalog id, or system-id — so two users rate "the same movie"?
- DQ-26 — Computed-recommendation method: engine location (first-party vs. community computed component) and the `served` marker for a *computed* (vs. aggregation) query
- DQ-27 — Follow list: seed-from-external into an editable owned list, or live read of the Bluesky appview?
- DQ-28 — Multi-input computed method: `getRecommendations` consumes the follow list AND aggregated ratings, but `methods[].input?` is single-valued
- DQ-29 — Media-selection affordance for the ratings read: the co-spec under-specifies *how* a user picks the media to view ratings for (the #6 DQ-24 cousin)
- DQ-30 — Data origin / ingestion (OQ6 / A8): per-data-type `source` facet vs. per-ingestion mechanism, and how "manual" (and the external-sync/seed/community spectrum) is declared
- DQ-31 — Heterogeneous / union calendar display: four dated-item types + a union-display component, or one `DatedItem` type with a `kind` discriminator?
- DQ-32 — Customizable calendar UI: does per-user view customization force a model construct, or is it out of declarative scope?
- DQ-33 — Community-template on a *display* component: does the spec capture the template's *definition*, or only the resolved instance + provenance? (and where does the streak derivation live?)
- DQ-34 — Is `view:multi` (multiple views, no navigation modeled between them) a legal *terminal* spec state?
- DQ-35 — What distinguishes `origin:inlay` from `origin:community-template`? (collapse the component origin axis)
- DQ-36 — How does the spec express a view's *audience* (owner-view vs visitor-view)?
- DQ-37 — Chrome nav config shape: how does a nav component declare its menu (navControlType / labels / pageOrder / landing view / config location)?
- DQ-38 — A8 open bottom: how are `origin:generated` and `origin:community` modeled?
- DQ-39 — Front-of-flow fit framing: should the Wizard set scope expectations before T1?
- DQ-40 — Corpus-on-origin: how does a non-manual (generated/seeded/community) origin declare that its records are produced from one or more owned data types?
- DQ-41 — Per-record provenance / fork attribution: how does the spec declare *which individual upstream record* a forked/seeded/generated copy came from (AT-URI + author), distinct from the type-level `origin`?
- DQ-42 — Re-syncing origin: how does a non-manual origin declare that it **re-pulls over time** — a recurrence marker, a dedup key (= #17 per-record provenance), and an edit-precedence rule — *without* specifying the sync logic?
- DQ-43 — Conflict-review construct: a `record-snapshot` field type + a reconcile-`form` resolver (the #18 Layer-2 "ask-user" downstream)
- DQ-44 — Subscriptions / notifications: how does the spec declare a **standing background watch** (fires on a source change, over time, with no user action) and an **out-of-UI notification output** — decomposed onto existing constructs, or new construct(s), possibly opening the **closed-top requirement set** itself?
- DQ-49 — Composite components / slot contract: how does the spec record that a component is a **composite** — a selected definition declaring a **slot contract** — and how does it bind the builder's **fills** (existing components for component-shaped slots, supplied plain values for value-shaped slots)?
- DQ-50 — What ordering rule governs the worklist?
- DQ-51 — Does the order of items inside an AppSpec's top-level arrays mean anything? (replay compare vs hand-ordered fixtures)
- DQ-52 — How does a later answer add a field to an already-modeled data type? (the OQ-flow-4 evolution sliver, forced by #1's own data model)
- DQ-53 — How does a later answer's requirement land on an already-formed component? (the component-layer evolution sliver, forced by replay #2)
- DQ-54 — Where does the framework-supplied `id` field sit in `fields[]`? (fixture #2's id-first order vs the append convention)
- DQ-55 — Does the order of a component's `bindings.requirementIds` (and sibling id-reference arrays) mean anything? (fixture #3's hand-arranged c-timer bindings vs any reachable session order)
- DQ-56 — Where does the DQ-19 projection (and cardinality snapshot) live when the only component binding an existing-lexicon type is `open`-realized? (replay #5's integrated open compound)
- DQ-57 — The merge event: how does a session unify two already-realized, already-placed components into one?
- DQ-59 — How does a later answer attach to an already-materialized requirement? (fixture #6's `r2.answerIds: ["a2","a3"]`)
- DQ-58 — Fixture #21 is unreachable by any forward engine session: (a) a second intent cannot be captured before the first intent's grouping step fires, and (b) the "input feeds a read" edge can never be written on the input component
- DQ-61 — Should intent intake be wizard-led? An "anything else?" ask at chain-drain vs. relying on the unprompted "new line of thought" event
- DQ-62 — Can the input-feeds-read wire (T11 species B) be authored after formation? The late-second-intent ordering makes the wired two-component shape unreachable
- DQ-63 — Replay-authoring convention: must a replay declare its out-of-loop user-event dependencies (and their timing sensitivity)?
- DQ-60 — Can T16 author fixture #6's methods layer? Three gaps: no bind-existing arm (method reuse), a one-sided `methodIds` edge under T15-before-T16 dispatch, and no `description` slot
- DQ-64 — Fixture #8's `card:req-fanout` is unreachable: one requirement can never bind several data types, and T15 can never fan it out into per-type components
- DQ-65 — The DQ-64 attach loop cannot create a SECOND new data type on the same requirement: T7/T8's per-requirement ledger keys block the repeat modeling sub-flow
- DQ-66 — The navigation question fires before the views it should link exist (and it never re-fires)
- DQ-67 — An aggregation query cannot be scoped to the caller's own records: "recommendations from people I follow" has no method vocabulary
- DQ-68 — An aggregation's caller-relative scope can only match a *field's values*; "the asks aimed at my requests" needs to match the caller's own *records themselves*
