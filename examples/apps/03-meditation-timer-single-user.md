# Example #3 — Meditation timer (single-user)

**Status: complete — round-2 completion run 2026-06-01 (later) authored the a7 Video branch; no open Red; coverage entered.**
Interview run 2026-05-30 (first pass); follow-on run 2026-05-31 (post DQ-14 ratification,
four-category refactor) laid down the timer-side requirements + Timer component (open realization) +
the timer view. The **four remaining blockers were ratified 2026-06-01** (`decisions.md` 2026-06-01)
and the **completion run (2026-06-01)** authored the now-Green branches: `Preset.intervals`
(`object-list`), `Sound.audio` (`blob`), the preset-form + add-sound components, the a5 decomposition,
and finalized `c-timer` as `componentType: "open"`; it emitted
`examples/apps/03-meditation-timer-single-user.appspec.json` for that Green graph. That run surfaced
**DQ-18** (a7's video `src` provenance) and blocked a7. **DQ-18 was resolved** (`decisions.md`
2026-06-01 later) by an **agreed co-spec extension**: a7 is a **saved video library** (see the
Source-intent extension above) — a `Video` data type `{ title: text, url: text }`, classified
`do-data` (save) + `read` (list/pick + display), the selected embed shown by a **data-bound player
component** realized by `componentType:"open"` (the `c-timer` pattern). It does **not** use DQ-17's
`external-media` content-node (that is the static-embed carrier). The **round-2 completion run
(2026-06-01 later)** authored the a7 branch — `dt-video`, `r-save-video`/`r-list-videos`/`r-play-video`,
`c-video-form`/`c-video-list`/`c-video-player`, and a `v-video` drill-down player view — re-emitted the
`.appspec.json`, set **`complete`**, and entered coverage. **No new Red surfaced.** The four 2026-06-01
rulings were:
- **DQ-15** — `Preset.intervals` is an embedded **`object-list`** field (`{ duration: number,
  sound: reference→Sound }`), positional order, authored by the **T9-object** one-level recursion.
- **DQ-16** — media is a **`blob`** field (optional `accept`/`maxSize`) **or** an external-URL
  `text` field, routed by the **T9-media** chooser. `Sound.audio` uses **blob** with `accept:
  ["audio/*"]` (the co-spec answers "upload," not "link").
- **DQ-17** — the a7 video bonus is a **`show` + `do-ui`** pair realized by an **`external-media`**
  content-node (`src` URL + `mediaKind: "video"`); closes OQ4. (Classification refined from the
  2026-05-31 `read` to `show` — external media is not PDS data.) **The bonus is now modeled.**
- **Open `componentType`** — `c-timer` is finalized as **`componentType: "open"` accepted as
  terminal** (no `timer` primitive minted on first sighting; no Inlay ref forced). The completion
  predicate permits an open-realization component.

**No open Red.** Both completion runs are done: the 2026-06-01 run cleared DQ-15/16/17 and the
2026-06-01 (later) round-2 run authored the a7 Video branch on the resolved DQ-18 ruling. The full
chain is Green: T1 + T2 + T3 + T3.5/T4/T5 (a2/a3/a4/a5/a6/a7) + T6 + T7/T8/T9/T13 (Preset + Sound +
Video) + T11 (video-list drill-down) + T12 (Timer open + three forms + video-list + open player).
This file is the agreed app definition + the worked graph; the example is `complete`.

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

**Agreed co-spec extension (2026-06-01) — a7 clarified.** "Play external videos in-app" means a
**saved video library**: the user can *enter* a video embed URL, *save* it, *give it a title*,
*list* the saved videos, and *pick* one; once selected, the embed *displays/plays* the video
in-app. So a7 is owned PDS data (a `Video` collection with a title + an embed-URL field), not a
fixed baked-in embed — structurally #1's save → list → drill-down → display pattern, with the
detail view rendering the saved URL as an embed. (Resolves DQ-18; revises DQ-17's carrier — see
the parked-decisions section.)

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
- `a7` — "Bonus: play external videos in-app." (now a saved video library — DQ-18.)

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
- **`a7` — Green: fan-out into `do-data` + `read` (×2).** Reclassified by the DQ-18 ruling: a7
  is a **saved video library** (agreed co-spec extension), so it is owned PDS data, not a fixed
  external embed. It fans out into a `do-data` (save a video: title + url), a `read` (list/pick the
  saved videos), and a `read` (display the selected video — the app reads the saved `url` and
  renders the embed). Q1 substrate = yes (a `Video` record is PDS data); the save side is Q2 user,
  the list/display sides are Q2 app. Supersedes the earlier `read` + `do-ui` reading (which assumed
  a fixed literal embed). Three requirement nodes authored (see T3.5/T4/T5 below).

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

For `a7` (saved video library) — **authored by the round-2 completion run (DQ-18 resolved):**
T3.5 break-down (the answer is a compound save→list→play need, the same fan-out as #1's read/write
split) → three requirements:
- `r-save-video` — type `do-data`, from `a7`, description "enter and save a video (a title and an
  embed URL)". (T4 — user-action requirement; T6 binds `dt-video`.)
- `r-list-videos` — type `read`, from `a7`, description "list and pick from the saved videos".
  (T5 — passive/display read; T6 binds `dt-video`.)
- `r-play-video` — type `read`, from `a7`, description "display the selected video (read its saved
  URL and render the embed)". (T5 — passive/display read; T6 binds `dt-video`.) `card:answer-fanout`
  (one answer → three requirements).

For `a5` (data-shape decomposition) — **authored by the completion run (DQ-15/DQ-16 cleared):**
T3.5 keep-as-one → one `do-data` requirement `r-configure-intervals` ("configure intervals,
each with a custom sound, on a preset"), from `a5`. Under A′-strict this is the data-shape
answer's requirement that *implies* the data model (the `Preset.intervals` `object-list` whose
sub-object references `Sound`) — the same shape as #1's a2 ("multiple lists") → "keep multiple
named lists". T6 binds it to `dt-preset`; it co-realizes via the preset-form component (with
`r-set-preset`).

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
- **`r-save-video` (`do-data`) → new data type `Video`.** Entered the data-modeling sub-flow
  (see below).
- **`r-list-videos` (`read`) → existing data type `Video` (`dt-video`).** Re-uses the type
  authored for `r-save-video` (read/write co-use on one data type — same `card:req-fanin`-shaped
  re-use as `dt-preset` across `r-set-preset`/`r-start-preset-read`; not `card:multi-datatype`).
- **`r-play-video` (`read`) → existing data type `Video` (`dt-video`).** The app reads the
  selected record's `url` and renders the embed.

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
- **`intervals: object-list, required: true` — Green (DQ-15 ratified).** An embedded ordered
  array of sub-objects, authored via the T9-object one-level recursion: each interval is
  `{ duration: number (required), sound: reference→dt-sound (optional) }`. Positional ordering
  (array order); no `order` field (DQ-15). No separate `Interval` data type is laid down — the
  DQ-15 rule embeds interior, co-edited sub-data (intervals are the *shape of a preset*, not
  independent-lifecycle records like #1's grocery-items). The sub-object's `sound` reference
  points at the `Sound` collection (`dt-sound`).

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
- **`audio: blob, accept: ["audio/*"], required: true` — Green (DQ-16 ratified).** Routed by
  the T9-media chooser: the co-spec answers "upload" (custom sounds are user-uploaded audio
  files), so the field is `blob` (framework-owned binary content) with an `accept` MIME-glob
  constraint of `audio/*`. No `maxSize` set (the co-spec doesn't author one). Not the external-
  URL/`text` path (which would be for *linked* media).

### T7 / T13 / T8 / T9 — Video data type (authored by the round-2 completion run, DQ-18)

Inside the data-modeling sub-flow for `Video` (entered from `r-save-video`'s T6):

- **T7 cardinality — Green: `collection`.** "A thing you keep several of?" → yes (the co-spec
  extension says "list the saved videos" — a managed library).
- **T13 topology — Green: `single-writer`.** Single-user app; the video library is owned PDS data.
- **T8 name — Green: `Video`.** Co-spec-extension word, re-supplied verbatim.
- **`title: text, required: true` — Green.** The user "gives it a title"; the title is what the
  list shows for picking.
- **`url: text, required: true` — Green.** The embed URL. Routed by the T9-media chooser to the
  **external-URL / `text`** path (DQ-16): the video lives on its third-party host — only the link
  is owned — so it is a plain `text` URL field, **not** a `blob` (no upload of the video itself).
  No structural media mark is stored (the accepted DQ-16 tradeoff).

Data type: `dt-video = { name: "Video", cardinality: "collection", source: "new",
topology: "single-writer", fields: [ {title: text, required}, {url: text, required} ] }`.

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

**`c-timer` finalized (open accepted as terminal, 2026-06-01).** `componentType: "open"` is now
the **terminal** realization (DQ-15/16/17 session ruling): no `timer` primitive minted on first
sighting, no Inlay ref forced. The completion predicate permits an open-realization component, so
`c-timer` no longer blocks `complete`. The recorded component `name` carries the desired-kind
description ("interactive countdown timer the user can start, pause, and reset; optionally
configured from a saved Preset"). `origin` is **not** set (open realizations don't derive one).
Fan-in over `r-start-preset-control` + `r-from-scratch` + `r-start-preset-read`, bound to `dt-preset`.

**Components authored by the completion run (DQ-15/DQ-16 cleared):**
- **`c-preset-form`** — `componentType: "form"`, `origin: "first-party"`, binds
  `r-set-preset` + `r-configure-intervals` to `dt-preset`. The form authors a Preset's `name`
  and its `intervals` `object-list` (each interval's `duration` + `sound` reference). `card:req-fanin`
  (two requirements, one component).
- **`c-add-sound`** — `componentType: "form"`, `origin: "first-party"`, binds `r-add-sound`
  to `dt-sound`. Authors a Sound's `name` + `audio` blob upload.

**a7 video components authored by the round-2 completion run (DQ-18 resolved):**
- **`c-video-form`** — `componentType: "form"`, `origin: "first-party"`, binds `r-save-video`
  to `dt-video`. Authors a Video's `title` + `url`.
- **`c-video-list`** — `componentType: "list"`, `origin: "first-party"`, binds `r-list-videos`
  to `dt-video`; shows the saved videos' titles. Carries a **drill-down `parameterizes: "v-video"`**
  (T11): selecting a video opens the player detail view — exactly #1's `c1` list-picker→detail
  shape over a new data type.
- **`c-video-player`** — **`componentType: "open"` (terminal)**, binds `r-play-video` to
  `dt-video`. The data-bound player that reads the selected record's `url` and renders/plays the
  embed. No `timer`/`video-player` primitive exists in the closed set, so this takes the same
  open-realization disposition as `c-timer` (DQ-7 / open-as-terminal, 2026-06-01): the desired
  kind is recorded in the component `name`; `origin` is **not** set; the embed's playback controls
  are the open-bottom player's, not framework surface. An Inlay ref or a promoted closed
  `video-player` primitive (on demonstrated reuse) are the resolvable-waypoint alternatives — no
  schema change, no re-spec. **NB:** this is the DQ-18 data-bound path; a7 does **not** use the
  `external-media` content-node (the static-embed carrier, kept but un-exercised by #3).

### Views

**`v-timer` — the primary view (`view:multi-nav`, drill-down).** Holds the timer-side
components `c-timer`, `c-preset-form`, `c-add-sound`, **plus** the video-library components
`c-video-form` and `c-video-list`. The co-spec is timer-centric ("shows me a timer") and names
no screens or chrome navigation; preset-setting, sound-adding, and video-saving/listing are all
supporting actions on the one main surface. The conservative, no-invention read kept from the
prior run extends to a7: the video form + list sit in `v-timer` alongside the timer and its
forms, rather than being split into a separate video-library view that would force a
timer↔video **chrome-nav** structure the co-spec does not describe (and which #3 is scoped *not*
to cover). #1's precedent governs the only navigation that *is* present — the data-determined
**drill-down** from the video list to a player detail view.

```jsonc
{
  "id": "v-timer",
  "name": "timer",
  "componentIds": ["c-timer", "c-preset-form", "c-add-sound", "c-video-form", "c-video-list"]
}
```

**`v-video` — the drill-down player detail view.** Holds `c-video-player`. Reached only via
`c-video-list`'s `parameterizes` edge (selecting a saved video) — exactly #1's picker→single-list
shape (`c1.parameterizes → v2`), over the Video data type instead of List/grocery-item.

```jsonc
{
  "id": "v-video",
  "name": "video player",
  "componentIds": ["c-video-player"]
}
```

**T11 (drill-down) fires** on `c-video-list` (a `list` collection component bound to a collection
data type): item-selection opens the `v-video` detail view (`parameterizes: "v-video"`).
**No T10 (chrome navigation) sub-flow fires:** although the graph now has ≥2 views, the only
view-to-view link the co-spec describes is the video drill-down; folding the video library into
`v-timer` keeps the timer and video sections on one surface, so no chrome menu/forward-back is
manufactured (matching #1, which also has two views and uses drill-down only — no chrome). The
chrome `view:multi-nav` variant remains uncovered by the slate, as scoped.

### Summary update — what's done (as of the 2026-06-01-later round-2 completion run)

- **Green graph (final, emitted to `03-*.appspec.json`):** archetype `do-led`; **7 Answers**
  (a1 zero-node; a2–a7, a7 now a full fan-out); **9 Requirements** (`r-set-preset` `do-data`,
  `r-start-preset-read` `read`, `r-start-preset-control` `do-ui`, `r-from-scratch` `do-ui`,
  `r-configure-intervals` `do-data` [a5], `r-add-sound` `do-data`, `r-save-video` `do-data` [a7],
  `r-list-videos` `read` [a7], `r-play-video` `read` [a7]); **3 DataTypes** — `dt-preset`
  (`name: text`; `intervals: object-list` of `{ duration: number, sound: reference→dt-sound }`),
  `dt-sound` (`name: text`; `audio: blob, accept: ["audio/*"]`), and `dt-video`
  (`title: text`; `url: text` — external-URL/`text` path), all `collection` / `single-writer`;
  **6 Components** — `c-timer` (`open`, terminal; fan-in over three requirements + binding
  `dt-preset`), `c-preset-form` (`form`, binds `r-set-preset` + `r-configure-intervals` →
  `dt-preset`), `c-add-sound` (`form`, binds `r-add-sound` → `dt-sound`), `c-video-form`
  (`form`, binds `r-save-video` → `dt-video`), `c-video-list` (`list`, binds `r-list-videos` →
  `dt-video`, `parameterizes: "v-video"`), `c-video-player` (`open`, terminal; binds `r-play-video`
  → `dt-video`); **2 Views** — `v-timer` (timer + 3 forms + video list; primary surface) and
  `v-video` (drill-down player detail).
- **New Green this round-2 run (a7 branch):** `dt-video`; the three a7 requirements; the three
  video components; the video-list→player drill-down (`parameterizes`); the `v-video` detail view;
  `c-video-list` placed in `v-timer`. a7 reclassified `do-data` + `read` (×2) per DQ-18.
- **Reds queued this run:** none. (DQ-18 resolved before the run; DQ-15/DQ-16/DQ-17 +
  open-componentType promoted 2026-06-01.)
- **Status:** `complete`. Coverage entered.

## Resume here

`complete` — both completion runs are done and the self-contained true-document is emitted at
`examples/apps/03-meditation-timer-single-user.appspec.json` (3 data types, 9 requirements, 6
components, 2 views; two open-realization terminal components, `c-timer` and `c-video-player`).
No open Red. Coverage entered in `notes/coverage-matrix.md`.

Coverage tags entered: `arch:do-led`; `req:do-ui` (timer interactions — first exercise),
`req:do-data` (set preset / configure intervals / add sound / save video),
`req:read` (start-preset read / list videos / play video); `origin:first-party`;
`data:new-lexicon`; `view:multi-nav` (drill-down — video list → player); `topology:single-writer`;
`card:answer-fanout` (a3 → 2 reqs; a7 → 3 reqs), `card:answer-zero` (a1), `card:req-fanin`
(c-timer over 3 requirements).

NB on un-exercised values: `card:multi-datatype` is **not** exercised (intervals embed — no
`Interval` data type; `sound`/`video` bindings are each one data type per requirement). The
**`external-media` content-node** (DQ-17) is also **not** exercised — a7's player exercises
`componentType:"open"` **data-bound** instead (the DQ-18 data-bound path); `external-media`
remains the static/fixed-embed carrier, awaiting a future fixed-embed example. Chrome
`view:multi-nav` likewise stays uncovered (#3 uses drill-down only).

## Notes for running the interview later

- Intent is captured above; the run applies the `wizard-flow.md` templates over it and stops
  at the parked items.
- Interview-helper caveat (same as #1): Claude may "parse" this prose while hashing out the
  example; the *real wizard* does no AI parsing (decisions 2026-05-18). The example's content
  is valid regardless of how it was produced.
- Matrix coverage is entered in `notes/coverage-matrix.md` only when the example completes —
  not from this pre-spec.
