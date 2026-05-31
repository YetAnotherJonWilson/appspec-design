# Example #3 — Meditation timer (single-user)

**Status: blocked** — interview run 2026-05-30 (first pass); follow-on run 2026-05-31 (post
DQ-14 ratification, four-category refactor) laid down the timer-side requirements + Timer
component (open realization) + the timer view. **Three Reds remain blocking** (DQ-15
intervals shape, DQ-16 file/blob field, DQ-17 external-video binding shape — DQ-17's
classification side closed alongside DQ-14, but the binding shape is still queued); each
parks a distinct branch. **Complete is also blocked on the open `componentType` for Timer**
(blocks `complete` until the closed set grows to include `timer` via the community→closed-top
promotion path, per `decisions.md` 2026-05-31). T1 + T2 + T3 (full classification) + T3.5/T4/T5
(for a2/a3/a4/a6) + T6 (partial for `r-set-preset`, `r-add-sound`) + T7/T8/T9/T13 (partial
for Preset/Sound) + T12 (Timer open realization) are Green. This file is the agreed app
definition + the partial worked graph + the resume point.

A single-user meditation app centered on an interactive timer, with saved presets, custom
interval sounds, and (bonus) embedded external video. Chosen as an *addition* to the C–F
slate, not a replacement — it forces dimensions nothing else does (see below).

## Source intent (user-supplied)

Preserved as given — per the no-AI model, the user's own framing is the substrate; the run
re-supplies every domain word into structured slots rather than parsing this prose.

> 1. A meditation app that shows me a timer that I can interact with.
>    1. I want to be able to:
>       1. set a preset,
>       2. start a preset,
>       3. just set and start the timer from scratch.
>    2. All presets and impromptu timer settings should allow:
>       1. intervals,
>          1. with custom sounds.
>    3. I should be able to add sounds.
>    4. Bonus: play external videos in-app.

## Why this example earns a slot

Its value is not matrix checkmarks — on the existing axes it mostly re-treads Example #1's
ground (`arch:do-led`, `data:new-lexicon`, `topology:single-writer`). Its value is forcing
four dimensions neither the slate nor v0 handled:

- **Widget / NonDataElement** — the timer (`schema/v0.md` `widgets[]`; OQ3, P5).
- **file/blob field** — custom sounds are audio files (OQ-flow-2; v0 field set is provisional).
- **Nested/ordered sub-records** — a preset's ordered intervals, each with a sound (P6).
- **Embedding external media** — the video bonus (OQ4).

## Target coverage

**Drives (the real reason it's here):** the widget path, blob fields, nested/ordered
sub-records, external-media embedding. Each maps to a parked item below.

**Also exercises (existing matrix values, mostly redundant with #1):** `arch:do-led`,
`data:new-lexicon`, `topology:single-writer`, `req:do-data` (manage presets, add sounds),
`req:do-ui` (timer interactions — newly classifiable after the 2026-05-31 four-category
refactor), `req:read` (use a saved preset — via the read+do-ui fan-out for a3), and likely
`card:multi-datatype` (running a preset touches Preset + Interval + Sound). View structure is
TBD by the run (`view:single` vs `view:multi`).

**Does NOT cover** (so keep C–F): `show`/`know-led`/`mixed`, `existing-lexicon`,
`dataless`-static, `appview`/`read-appview`, `community-template`, the fan-in/fan-out/reuse
cardinalities (though `card:answer-fanout` is newly exercised by a3 → read + do-ui).

## Provisional model sketch — pre-interview, NOT decided

A rough decomposition to orient the run. Every Red spot is flagged; the run resolves them
under block-on-Red, it does not inherit them from here.

Data types (all `source: new`, `single-writer`):

- **Preset** `{ name: text, intervals: <ordered Intervals> }` — a saved timer config.
  Collection. The shape of `intervals` is **P6** (embedded object-array vs. referenced
  `Interval` collection + ordering) — not decided.
- **Interval** `{ duration: number, sound: → Sound }` — a segment. Existence as its own type
  vs. an embedded sub-object is the **P6** fork.
- **Sound** `{ name: text, audio: file/blob }` — user-added. Collection. `audio` needs the
  **file/blob** field type (pending OQ-flow-2 extension).

Widget:

- **Timer** (`NonDataElement`) — the interactive countdown. "Set and start from scratch" is
  the Timer used with no saved Preset.

Likely requirement decomposition (post-2026-05-31 four-category refactor):

- *set a preset* — user-driven data write (create/edit Preset) → `do-data`.
- *add sounds* — user-driven data write (manage Sound collection, blob field) → `do-data`.
- *start a preset* — fans out into `read` (the chosen Preset record) + `do-ui` (the Timer
  interaction with the read preset).
- *set and start from scratch* — pure Timer-widget interaction, no data → `do-ui`.
- *play external videos* — classification: `read` (external media) + `do-ui` (playback
  controls). Binding shape still queued under DQ-17.

## Where a run will block (parked decisions)

The insurance payload — a run (mine or the agent's) stops at each of these rather than guessing:

- **OQ3 / P5** — Is the timer interaction a `do`? **RESOLVED 2026-05-31** by the four-category
  refactor: it's `do-ui` (user interacts with non-data UI state), its own first-class
  requirement type. No longer a block.
- **P6** — Intervals: embedded object-array vs. referenced `Interval` collection, plus
  ordering. Modeling fork. BLOCK.
- **file/blob field** (sounds) — provisional OQ-flow-2 extension; not a fork, but the field
  type isn't yet formalized in v0. NOTE.
- **OQ4** — External video embedding (widget/component vs. external-content node vs.
  stretch). **Classification side resolved 2026-05-31** (read + do-ui); **binding shape side
  still BLOCKED / defer** (DQ-17).
- **Archetype nuance** — `arch:do-led` covers widget-led too after the four-category refactor:
  do-led apps are heavy in user actions (do-data + do-ui), regardless of whether those actions
  are data-bound. No longer a NOTE.
- **OQ1 echo** — "all presets… should allow intervals" is a data-shape statement (like #1's
  A2 "multiple lists"); under A′-strict it decomposes into requirements that imply the data
  model — still the right read. NOTE (informational, not a block).

## Established (run output) — first pass 2026-05-30; reclassification + follow-on 2026-05-31

What the interview produced under block-on-Red. Green nodes are recorded; Red branches are
marked and refer to the queued `DQ-N` entry that parks them.

### T1 — archetype

- **`archetype: do-led`** — set from the co-spec ("a meditation app that *shows me a timer
  I can interact with*"; transactional app, primary value is an action). Pre-spec named it.
  See the *archetype nuance* NOTE below — whether `do-led` covers widget-led is parked under
  DQ-14, but the value itself is Green for the co-spec.

### T2 — answers

Verbatim from the co-spec, one Answer node per intent sentence. All Green.

- `a1` — "A meditation app that shows me a timer that I can interact with."
- `a2` — "I want to be able to set a preset."
- `a3` — "I want to be able to start a preset."
- `a4` — "I want to be able to just set and start the timer from scratch."
- `a5` — "All presets and impromptu timer settings should allow intervals, with custom sounds."
- `a6` — "I should be able to add sounds."
- `a7` — "Bonus: play external videos in-app." (deferred via DQ-17.)

### T3 — classification (post-2026-05-31 four-category refactor)

T3 asks two structural questions (substrate, then actor) and produces one of `show` /
`do-ui` / `do-data` / `read`. All seven answers classify Green; the requirement nodes for
a1/a3/a4 were authored in the 2026-05-31 follow-on run (see T3.5/T4/T5 below).

- **`a1` — Green: answer-zero.** Q1 substrate = no (a Timer is not a PDS record). Q2 actor
  ambiguous — the sentence both "shows" (app) and "interacts with" (user). The user's
  framing: a1 is the app's premise ("I want a Timer in this app"); a3 and a4 carry the
  specifics; a1 itself is recorded for provenance with **no requirement edge**. (Could
  equally fan out into `show` + `do-ui`; both readings are legal under the framework. The
  follow-on run picked answer-zero as the simpler reading because a3/a4 already cover the
  Timer's modes — no information is lost by leaving a1 as a recorded zero-node.)
- **`a2` — Green: `do-data`** (re-typed from `do`). Setting a preset is a user-driven write
  on a `Preset` record.
- **`a3` — Green: fan-out into `read` + `do-ui`.** Per the 2026-05-31 fan-out rule: an answer
  combining a data read with a UI interaction fans out into a `read` (the chosen Preset
  record — Q1 yes, Q2 app) and a `do-ui` (the Timer interaction — Q1 no, Q2 user). Two
  requirement nodes authored: `r-start-preset-read` + `r-start-preset-control` (see T3.5).
- **`a4` — Green: `do-ui`.** No data; pure user interaction with the Timer (Q1 no, Q2 user).
  Requirement node `r-from-scratch` authored.
- **`a5` — Green: data-shape decomposition.** A data-shape answer; under A′-strict it
  decomposes into requirements that imply the data model. Downstream data modeling still
  hits DQ-15 (intervals shape) and DQ-16 (sounds blob). Specifics not yet authored.
- **`a6` — Green: `do-data`** (re-typed from `do`). Adding a sound is a user-driven write on
  the Sound collection.
- **`a7` — Green classification (`read` + `do-ui`); requirement-authoring side still BLOCKED
  on DQ-17** (binding shape — how the video's source enters the spec).

### T3.5 / T4 / T5 — granularity + define requirements

For each Answer that classified Green and is requirement-bearing, T3.5 keep-as-one (identity
default; description pre-filled verbatim, editable) — except a3, which fans out at T3.5 per
the 2026-05-31 read+UI fan-out rule.

- `r-set-preset` — type `do-data` (re-typed 2026-05-31 from `do`), from `a2`, description
  "set a preset". (T4 — user-action requirement; T6 queued: attach Preset.)
- `r-add-sound` — type `do-data` (re-typed 2026-05-31 from `do`), from `a6`, description
  "add sounds". (T4 — user-action requirement; T6 queued: attach Sound.)
- `r-start-preset-read` — type `read`, from `a3`, description "start a preset (the chosen
  Preset record)". (T5 — passive/display read; T6 queued: attach Preset → `dt-preset`.)
- `r-start-preset-control` — type `do-ui`, from `a3`, description "start a preset (the
  Timer interaction driven by the read preset)". (T4 — user-action requirement, dataless;
  T12 queued: component realization.)
- `r-from-scratch` — type `do-ui`, from `a4`, description "just set and start the timer
  from scratch". (T4 — user-action requirement, dataless; T12 queued: component
  realization.)

a3 fan-out rationale (decisions 2026-05-31): the answer combines reading data (the saved
Preset) with a UI interaction (driving the Timer), so it fans out into a `read` and a
`do-ui` rather than collapsing into one `do-data` (no CUD on owned data on the start side).
Both requirements link to the same Answer `a3` via `answerIds`. Fan-in note (`card:req-fanin`):
both `r-start-preset-control` and `r-from-scratch` realize via the **same** Timer component
— two requirements, one component (see T12 below).

**Not yet authored:**
- For `a7`: pending DQ-17 binding shape (classification = `read` + `do-ui` is settled, but
  the encoding of the video source / video-player component realization is still queued).

For `a5` (data-shape decomposition): T3.5 could break it down ("configure intervals on a
preset", "attach a sound to an interval"), but every resulting requirement would bind to
data types whose shape is parked on DQ-15 / DQ-16. **BLOCKED at the binding step on
DQ-15 / DQ-16.** No requirement nodes laid down for a5 yet; revisit once those clear.

### T6 — attach a data type to a data-bound requirement (`do-data` or `read`)

- **`r-set-preset` (`do-data`) → new data type `Preset`.** Entered the data-modeling sub-flow.
  Partial results below.
- **`r-add-sound` (`do-data`) → new data type `Sound`.** Entered the data-modeling sub-flow.
  Partial results below.
- **`r-start-preset-read` (`read`) → existing data type `Preset` (`dt-preset`).** Re-uses the
  Preset data type authored for `r-set-preset` — `card:multi-datatype` is not the right tag
  for this re-use (it is one data type bound by two requirements); a small `card:req-fanin`-
  shaped read/write co-use on the same data type. Note the data type itself is still
  partial (intervals field blocked on DQ-15) — the binding edge is Green but the data type's
  completeness is not, so a `read` component realizing this requirement can't render the full
  Preset until DQ-15 ratifies. The `name` field alone is enough for a list/picker realization.
- **`r-start-preset-control` (`do-ui`) — no T6.** `do-ui` is dataless at the requirement
  layer; the data flow lives on its peer `r-start-preset-read`. T12 (component realization)
  is queued directly.
- **`r-from-scratch` (`do-ui`) — no T6.** Dataless; T12 queued directly.

### T7 / T13 / T8 — Preset data type (partial)

Inside the data-modeling sub-flow for `Preset`:

- **T7 cardinality — Green: `collection`.** "A thing you keep several of?" → yes (co-spec
  says "saved presets").
- **T13 topology — Green: `single-writer`.** "Who writes this data?" → just this user;
  the app is explicitly single-user (file title and co-spec).
- **T8 name — Green: `Preset`.** Co-spec word, re-supplied verbatim.

Data type so far: `dt-preset = { name: "Preset", cardinality: "collection", source: "new",
topology: "single-writer", fields: [...partial...] }`.

### T9 — Preset fields (where it ran)

- **`name: text, required: true` — Green.** Co-spec implies a named preset (the user picks
  one to "start").
- **`intervals: <?>` — BLOCKED on DQ-15 (P6).** An ordered list of intervals, each with a
  duration and a sound, has no expression in the v0 closed field-type set
  (`text`/`number`/`yes-no`/`date`/`reference`/`enum`/`id`). The intervals field is
  unauthorable until DQ-15 is ratified.

Consequences: **`Interval` data type** is not laid down (its very existence depends on the
DQ-15 ruling — option 1 makes intervals sub-objects on Preset; option 2 makes Interval its
own data type referenced from Preset; option 3 a list-of-reference; option 4 deferred).

### T7 / T13 / T8 — Sound data type (partial)

Inside the data-modeling sub-flow for `Sound`:

- **T7 cardinality — Green: `collection`.** "A thing you keep several of?" → yes (co-spec:
  "I should be able to add sounds" — a managed collection).
- **T13 topology — Green: `single-writer`.** Single-user app.
- **T8 name — Green: `Sound`.** Co-spec word.

Data type so far: `dt-sound = { name: "Sound", cardinality: "collection", source: "new",
topology: "single-writer", fields: [...partial...] }`.

### T9 — Sound fields (where it ran)

- **`name: text, required: true` — Green.** Co-spec implies a named sound (the user picks
  one when configuring an interval).
- **`audio: <?>` — BLOCKED on DQ-16 (OQ-flow-2 file/blob).** Audio files have no field-type
  value in the v0 closed set. The audio field is unauthorable until DQ-16 is ratified.

### T12 — component realizations (Timer + parked components)

**`c-timer` — Timer component, OPEN realization (decisions 2026-05-31).** The Timer is the
component that fulfills both `r-start-preset-control` and `r-from-scratch` — and also
co-realizes the data side of a3 (the read of the chosen Preset feeds the Timer's
configuration). The closed `componentType` set
(`list`/`detail`/`form`/`table`/`card`/`menu`/`text`/`checklist`) does **not** contain
`timer`; under T12's open option, the realization is recorded as **open**:

```jsonc
{
  "id": "c-timer",
  "name": "timer",
  "componentType": "open",                  // open-component-declaration affordance
                                            // (decisions 2026-05-31); exact schema-shape detail
                                            // TBD on first occurrence — the description is the
                                            // load-bearing part; treat as Red-adjacent surface
                                            // that does not block the rest of the graph.
  "openDescription": "an interactive countdown timer the user can start, pause, and reset; \
optionally configured from a saved Preset (the read peer)",
  "bindings": {
    "requirementIds": ["r-start-preset-control", "r-from-scratch", "r-start-preset-read"],
    "dataTypeIds": ["dt-preset"]            // bound via the r-start-preset-read peer; the Timer
                                            // reads Preset.name + (eventually) intervals; the
                                            // intervals field stays partial under DQ-15 so the
                                            // realization is incomplete on the data side too.
  }
  // origin: not derived for an open realization (decisions 2026-05-31 / T12);
  // populated when the realization resolves (componentType promoted into closed set OR
  // an Inlay component is picked).
}
```

Notes on this realization:
- **Fan-in (`card:req-fanin`):** three requirements (two `do-ui` + one `read`) share `c-timer`.
  This is the right read of the co-spec — there's one Timer in the app; a3 and a4 are its
  two operating modes; the read peer feeds its configuration when a preset is chosen.
- **Open marker:** `componentType: "open"` (with a free-text `openDescription`) is the
  recorded form; the exact schema field name (`componentType: "open"` vs. a sibling
  `openRealization` block vs. something else) is TBD per the 2026-05-31 decision. The
  intent — "this realization is open; record the description, don't pick a placeholder" —
  is what's load-bearing here. Spec **blocks `complete`** on this branch until either the
  closed `componentType` set grows to include `timer` (community→closed-top promotion
  path, DQ-7) or the user picks a different realization.
- **No NonDataElement laid down.** The 2026-05-31 four-category refactor reroutes
  timer-classification through `do-ui` at the requirement layer + open-componentType at the
  component layer; the inherited `widgets[]`/NonDataElement path is no longer the carrier
  for this case. (`widgets[]` survives in v0 for any case where a reusable non-data element
  is bound across components, but #3 doesn't exercise that path under the new model.)

**Components still parked:**
- For `r-set-preset`: a preset-form component bound to `dt-preset`. Blocked on DQ-15 (the
  `intervals` field is part of authoring a preset).
- For `r-add-sound`: an add-sound form component bound to `dt-sound`. Blocked on DQ-16.
- For `a7` (external video): component realization queued on DQ-17 binding shape.

### Views

**`v-timer` — the timer view.** A single view containing `c-timer`. The co-spec doesn't
explicitly name views, but under "shows me a timer" + a3 ("start a preset" — reads a Preset
into the timer) + a4 ("set and start from scratch") a single view containing the Timer is
the conservative read consistent with the co-spec's framing of one app premise. If preset
management lands later (preset list, preset form), additional views may be needed and a
chrome-nav consideration would follow at T10 (≥2 views) — but those branches are blocked on
DQ-15.

```jsonc
{
  "id": "v-timer",
  "name": "timer",
  "componentIds": ["c-timer"]
}
```

No T10 (chrome navigation) sub-flow fires — only one view exists, so the ≥2-views trigger
is not met. No T11 (drill-down) — `c-timer` is not a collection component.

### Summary update — what's done vs. blocked (as of 2026-05-31 follow-on)

- **Green graph (extended):** archetype, 7 Answers (all classified), **5 Requirements**
  (`r-set-preset` `do-data`, `r-add-sound` `do-data`, `r-start-preset-read` `read`,
  `r-start-preset-control` `do-ui`, `r-from-scratch` `do-ui`), **1 Component** (`c-timer`,
  open realization, fan-in over three requirements + one data binding to `dt-preset`),
  **1 View** (`v-timer`), 2 partial DataTypes (`dt-preset.name`, `dt-sound.name`, plus
  cardinality + topology on each).
- **New Green this run:** 3 new requirements (a3 fan-out × 2, a4 × 1), 1 new Component (open
  realization), 1 new View, 1 new binding edge (`r-start-preset-read` ↔ `dt-preset`).
- **Blocked branches still queued:** Preset intervals + Interval data type + a5
  decomposition + preset-form component (DQ-15); Sound audio + add-sound form component
  (DQ-16); a7 external-video component realization (DQ-17 binding side); the open
  `componentType: "timer"` itself blocks `complete` until the closed set grows.
- **Reds queued:** DQ-15, DQ-16, DQ-17 (binding side). (DQ-14 promoted 2026-05-31; DQ-17
  classification side resolved alongside.)

## Resume here (next session)

The 2026-05-31 follow-on run extended the graph (a1 zero-node Green; a3 fan-out into
`r-start-preset-read` + `r-start-preset-control`; a4 → `r-from-scratch`; `c-timer` laid
down with open realization, fan-in over three requirements + binding to `dt-preset`;
`v-timer` placed). The remaining Reds and their resolutions:

- **DQ-15 ratified** → author Preset.intervals, lay down (or fold in) the Interval data
  type, build the preset-form component, decompose a5 into requirements that bind cleanly.
  Also unblocks `c-timer`'s data side (`dt-preset` becomes fully realized; the Timer can
  render its intervals on a started preset).
- **DQ-16 ratified** → author Sound.audio, build the add-sound form component.
- **DQ-17 binding-shape ratified** → encode a7's component realization (or accept the
  explicit defer); build (or don't) a video-embedding component. (Classification side
  already resolved by the four-category refactor.)
- **Open `componentType: timer` resolution** → either the closed `componentType` set grows
  to include `timer` (community→closed-top promotion path, DQ-7) or the user picks a
  different realization (an Inlay ref) for `c-timer`. Until then, `c-timer`'s open
  realization blocks `complete` even if DQ-15/DQ-16/DQ-17 ratify.

If any of DQ-15 / DQ-16 / DQ-17 ratifies independently, its branch unblocks; the others
remain parked. Everything Green above persists. `complete` requires *all* of: DQ-15, DQ-16,
DQ-17 (binding), and the open Timer `componentType` resolution.

## Notes for running the interview later

- Intent is captured above; the run applies the `wizard-flow.md` templates over it and stops
  at the parked items.
- Interview-helper caveat (same as #1): Claude may "parse" this prose while hashing out the
  example; the *real wizard* does no AI parsing (decisions 2026-05-18). The example's content
  is valid regardless of how it was produced.
- Matrix coverage is entered in `notes/coverage-matrix.md` only when the example completes —
  not from this pre-spec.
