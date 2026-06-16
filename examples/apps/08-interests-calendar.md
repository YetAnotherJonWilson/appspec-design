# Example #8 — IRL-interests calendar

**Status: complete** — completion run 2026-06-15 (first pass 2026-05-24; blocked 2026-06-13; three Reds
ratified 2026-06-14). From the user's example (their "3)"). Headline: the **data origin / ingestion**
dimension (axis A8, OQ6). Scoped so ingestion is the focus; the notification / AI / community /
background-behavior variations are parked. Self-contained true-document emitted at
`examples/apps/08-interests-calendar.appspec.json`; coverage entered.

## Source intent (user-supplied)

> My IRL interests upcoming calendar: ballet, opera, concerts, plays and musicals, conferences,
> any other events. A user puts in their interests, organizes them, updates the upcoming events
> manually (or uses ai or subscribes to updates, possibly via notifications, from the source, or
> *maybe* community). The UI displays a calendar that can be customized and updated not just with
> event dates, but deadlines, ticket releases, early bird deadlines, research todos etc.

## Scope (co-spec)

**Core (this example):** a single-writer calendar of interest-tagged events, populated
**manually**, with heterogeneous dated items. **Headline driver:** data origin (manual now;
external-sync / generated / community as the A8 spectrum). The non-manual update mechanisms are
flagged "or… *maybe*" by the user → parked, not specced here (some may earn their own example).

## Agreed co-spec extension (2026-06-14 / DQ-30 — seed-into-owned)

Ratified extension (the DQ-24/DQ-29 co-spec-extension precedent): the calendar adds **one non-manual
origin**. A user can **subscribe an interest to an external source** that **seeds upcoming events into
their owned `Event` collection as editable items**, sitting **alongside manually-added events** (mixed
origin, one collection) and editable/deletable like any owned record.

- **In scope:** declaring that `Event`'s records are *seeded from an external source* — the origin
  declaration (`dataTypes[].origin = { kind:"seeded", source:{ name, ref? } }`, DQ-30).
- **Out of scope:** the fetch/parse/match logic (implementation, meta-pattern); refresh / re-sync /
  dedup-on-edit / notifications (**OQ7**, modeled as a one-time seed); and the **AI-generated** and
  **community** origins (still parked — one new origin, not all).

This makes #8 genuinely exercise the **A8 data-origin** axis (`manual` default + `seeded`) and discharges
#9's deferred DQ-27. One source → one seeded owned type (`Event`); manual everywhere else — the
isolation-ladder's single new factor.

## Target coverage

**Drives:** **data origin / ingestion** (candidate axis **A8**, OQ6). Secondary stresses:
**heterogeneous/union display** (one calendar over Event + Deadline + TicketRelease + Todo,
unified by a date) and **taxonomy** (organizing interests → enum / tags + open-ended "other").
On existing axes it's mostly redundant with #1 (single-writer, do-led). **Does NOT cover:**
know/dataless, the appview topologies (its community/source variations are parked).

## Provisional model sketch — pre-interview, NOT decided

- **Data types:** `Interest { name, category }`; dated items — `Event`, `Deadline`,
  `TicketRelease`, `Todo`, each with a date and a link to an Interest. new-lexicon.
- **Taxonomy:** interest `category` as an **enum** (ballet/opera/…/other) — demands the enum
  field type (OQ-flow-2, now demanded). "Organizes them" may also be user tags. **PARKED.**
- **Calendar component:** binds a **union** of the dated types and renders them by their shared
  `date` facet (touches wizard.ts `union`). The union-display modeling fork. **PARKED.**
- **Origin (A8):** each item's `source` — manual / external-sync / generated / community. v0 has
  no origin facet. **PARKED (OQ6).**

## Where a run will block

- **OQ6 / A8 — data-origin facet.** Per data type or per ingestion mechanism. BLOCK.
- **Union display** — can a component bind a heterogeneous set and render by a shared field. BLOCK.
- **enum field type** — provisional OQ-flow-2 extension, now demanded. NOTE.
- **OQ7 — subscriptions/notifications** (the parked update mechanisms). Out of scope here; noted.
- **Customizable UI** — per-user view customization: spec-level or out of scope? NOTE.

## Notes for running the interview

- Keep the run scoped to manual ingestion + the calendar; do not chase the notification / AI /
  community variations (parked as OQ6 / OQ7).

## Established (run output) — COMPLETE, completion run 2026-06-15

First interview pass (2026-06-13) built the **interest** branch Green and blocked on three Reds
(DQ-30/31/32); all three were **ratified 2026-06-14**. The **completion run (2026-06-15)** authored the
remaining graph over those rulings + the agreed co-spec extension — **no new Red surfaced** — and emitted
the self-contained true-document at `examples/apps/08-interests-calendar.appspec.json`. #8 is `complete`.

**Final graph:** 4 answers · 5 requirements · 7 data types · 0 methods · 8 components · 1 view.

**T1 — archetype:** `do-led` (co-spec: "single-writer, do-led", "mostly redundant with #1"). GREEN.

**T2 — Answer nodes** (verbatim from Source intent, scoped to manual + calendar; the parked
"or uses ai / subscribes / community" clause is NOT captured — co-spec parks it as OQ6/OQ7):

- `a1` — "A user puts in their interests"
- `a2` — "organizes them"
- `a3` — "updates the upcoming events manually"
- `a4` — "The UI displays a calendar that can be customized and updated not just with event dates,
  but deadlines, ticket releases, early bird deadlines, research todos etc."

**Requirements:**

- `r1` — `do-data`, `[a1]`, "put in their interests". GREEN.
- `r2` — `do-data`, `[a2]`, "organize interests by category" (taxonomy = the `category` enum on
  Interest; folded onto the interest form). GREEN.
- `r3` — `do-data`, `[a3]`, "add and update upcoming dated items manually" (T3: data=yes, actor=user →
  do-data). Fans out to one add-form per divergent dated kind — `card:req-fanout` (first exercise). GREEN.
- `r4` — `read`, `[a4]`, "display a calendar merging all dated items, ordered by date" (T3.5 fan-out of
  a4, display half). The heterogeneous-union display. GREEN.
- `r5` — `do-data`, `[a4]`, "customize the calendar — default view + visible interests" (T3.5 fan-out of
  a4, "customized" half; DQ-32 persisted reading → singleton `Settings`). GREEN.

**Data types** (all `source:new`, `single-writer`):

- `dt-interest` — `Interest {name:text, category:enum[ballet/opera/concerts/plays-and-musicals/
  conferences/other]}`, `collection`. GREEN (carried from first pass).
- `dt-event` — `Event {title, date, venue?, → interest}`, `collection`. **`origin:{kind:"seeded",
  source:{name:"subscribed events source"}}`** via **T17** (DQ-30) — the slate's first origin mark
  (A8 = seeded); seeded alongside manual, mixed origin, no per-record mark; `ref` absent (co-spec names
  no concrete service). GREEN.
- `dt-deadline` — `Deadline {title, date, earlyBird?:yes-no, → interest}`. Manual (no `origin`).
  "early bird deadlines" = a Deadline. GREEN.
- `dt-ticket-release` — `TicketRelease {title, date, purchaseUrl?:text, → interest}`. Manual. GREEN.
- `dt-todo` — `Todo {title, date, done?:yes-no, → interest}`. Manual. "research todos". GREEN.
- `dt-note` — `Note {title, date, → interest}` — the **generic catch-all** union member (shared fields
  only; DQ-31 relief valve for "any other thing… etc."). Manual. GREEN.
- `dt-settings` — `Settings {defaultView?:enum[calendar/list], visibleInterests?:object-list of
  {interest: → dt-interest}}`, **`cardinality:"singleton"`** (DQ-32; slate's **first singleton**).
  `visibleInterests` = an `object-list` of single references (DQ-15 embed: interior, co-edited, no
  independent lifecycle → embed, not a reference collection). GREEN.

All dated-item `date` fields are `date` (co-spec-grounded), **not** `datetime` (OQ-flow-2 still defers
`datetime`; the closed set's `date` suffices for a calendar — no escalation).

**Methods:** none. The calendar is a **display-time** union of the user's own single-writer collections
(DQ-31) — neither `served:"appview"` (no cross-repo) nor `served:"computed"` (no new values). The seed
origin is a per-type facet, not a method.

**Components** (all `first-party`):

- `c-interest-form` — `form`, binds `[r1, r2]` + `dt-interest` (`card:req-fanin`). GREEN.
- `c-event-form` / `c-deadline-form` / `c-ticket-release-form` / `c-todo-form` / `c-note-form` —
  `form`, each binds `[r3]` + its type (`r3` → `card:req-fanout`, the divergent-kinds consequence of
  DQ-31). Seeded Events are editable via `c-event-form` (owned, editable records). GREEN.
- `c-calendar` — `list` with **`bindings.union: { memberTypeIds:[dt-event, dt-deadline,
  dt-ticket-release, dt-todo, dt-note], renderBy:"date" }`** (T12 union render, DQ-31). Binds `[r4]`.
  The slate's **first `display:union`**; validation holds (every member carries a required `date`). GREEN.
- `c-settings` — `form`, binds `[r5]` + `dt-settings` (the singleton edited by a form, DQ-32). GREEN.

**View:** `v-home` (`view:single`) holds all eight components. No view-to-view navigation is co-spec-
required and no union-detail drill-down is modeled (a heterogeneous union-detail view would be a separate
fork, out of co-spec scope) → no chrome (T10 not triggered), no `parameterizes` edge.

**Parked (co-spec scope, not run):** OQ7 notification/subscription update mechanisms + re-sync/refresh of
the seed (one-time seed modeled); AI-generated and community origins (the non-manual ends of OQ6 still
parked — one new origin only); ephemeral view-state customization (out of declarative scope, DQ-32).

## Resume here

**DONE — #8 is `complete`.** All three blocking Reds (DQ-30/31/32) ratified 2026-06-14; the completion run
(2026-06-15) authored the full graph over them with **no new Red**, emitted the self-contained true-
document `examples/apps/08-interests-calendar.appspec.json`, and entered coverage in
`notes/coverage-matrix.md`. Firsts landed: **`display:union`** (heterogeneous render), **`origin:seeded`/
A8** (data-origin axis), **`cardinality:"singleton"`** (first singleton), and **`card:req-fanout`**
(r3 → five per-kind add-forms). Nothing remains to run on #8.
