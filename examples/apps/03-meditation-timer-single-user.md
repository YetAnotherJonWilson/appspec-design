# Example #3 — Meditation timer (single-user)

**Status: pre-spec** — intent captured 2026-05-24; the wizard-flow interview has **not**
been run yet. This file is the agreed app definition (what the user wants + which axes it's
chosen to exercise + where a run will block), not a worked AppSpec. Number is provisional
pending the finalized slate (the grocery pair holds #1/#2).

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
`data:new-lexicon`, `topology:single-writer`, `req:do` (the data interactions — manage
presets, add sounds), and likely `card:multi-datatype` (running a preset touches Preset +
Interval + Sound). View structure is TBD by the run (`view:single` vs `view:multi`).

**Does NOT cover** (so keep C–F): `know`, `know-led`/`mixed`, `existing-lexicon`,
`dataless`-static, `appview`/`read-appview`, `community-template`, the fan-in/fan-out/reuse
cardinalities.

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

Likely requirement decomposition (each "do?" marks an OQ3 dependency):

- *set a preset* — data interaction (create/edit Preset) → `req:do` (data-backed).
- *add sounds* — data interaction (manage Sound collection, blob field) → `req:do`.
- *start a preset* — Timer widget configured from Preset data (the inherited "uses data
  from" shape). Classification depends on **OQ3**.
- *set and start from scratch* — pure Timer-widget interaction, no saved data. The **OQ3**
  test case; under the split lean this is *not* a `do`.
- *play external videos* — **OQ4**.

## Where a run will block (parked decisions)

The insurance payload — a run (mine or the agent's) stops at each of these rather than guessing:

- **OQ3 / P5** — Is the timer interaction a `do`? Especially set-and-start-from-scratch.
  Redesign leans "no" (non-data UI interaction is its own category); diverges from inherited
  ground truth. BLOCK.
- **P6** — Intervals: embedded object-array vs. referenced `Interval` collection, plus
  ordering. Modeling fork. BLOCK.
- **file/blob field** (sounds) — provisional OQ-flow-2 extension; not a fork, but the field
  type isn't yet formalized in v0. NOTE.
- **OQ4** — External video embedding (widget/component vs. external-content node vs.
  stretch). Deferred but officially tracked. BLOCK / defer.
- **Archetype nuance** — `arch:do-led` presumes the "action" is a data `do`; here the
  headline action is a *widget* interaction. Whether do-led encompasses widget-led is a
  minor open thread tied to OQ3. NOTE.
- **OQ1 echo** — "all presets… should allow intervals" is a data-shape statement (like #1's
  A2 "multiple lists"); whether such an answer edges straight to the data column is OQ1. NOTE.

## Notes for running the interview later

- Intent is captured above; the run applies the `wizard-flow.md` templates over it and stops
  at the parked items.
- Interview-helper caveat (same as #1): Claude may "parse" this prose while hashing out the
  example; the *real wizard* does no AI parsing (decisions 2026-05-18). The example's content
  is valid regardless of how it was produced.
- Matrix coverage is entered in `notes/coverage-matrix.md` only when the example completes —
  not from this pre-spec.
