# Example #8 — IRL-interests calendar

**Status: pre-spec** — 2026-05-24. From the user's example (their "3)"). Headline: the **data
origin / ingestion** dimension (candidate axis A8, OQ6). Scoped so ingestion is the focus; the
notification / AI / community / background-behavior variations are parked.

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

## Established (run output) — 2026-06-13, status: blocked

First interview pass under block-on-Red. The **interest** branch is built Green; the **dated-item /
calendar** branch is blocked at the union-display fork (DQ-31), the data-origin facet (DQ-30), and
the customizable-UI question (DQ-32).

**T1 — archetype:** `do-led` (co-spec: "single-writer, do-led", "mostly redundant with #1"). GREEN.

**T2 — Answer nodes** (verbatim from Source intent, scoped to manual + calendar; the parked
"or uses ai / subscribes / community" clause is NOT captured — co-spec parks it as OQ6/OQ7):

- `a1` — "A user puts in their interests"
- `a2` — "organizes them"
- `a3` — "updates the upcoming events manually"
- `a4` — "The UI displays a calendar that can be customized and updated not just with event dates,
  but deadlines, ticket releases, early bird deadlines, research todos etc."

**Interest branch — GREEN (built):**

- `r1` — type `do-data`, answerIds `[a1]`, description "put in their interests" (T3: data=yes,
  actor=user → do-data; T3.5 keep-as-one).
- `r2` — type `do-data`, answerIds `[a2]`, description "organize interests" (organizing = the
  `category` taxonomy on Interest; co-spec models taxonomy as an enum `category`, parks user-tags).
- `dt-interest` — `Interest`, cardinality `collection` (T7: several interests), source `new`,
  topology `single-writer` (T13; co-spec single-writer). Fields:
  - `name` — `text`, required (T9). GREEN.
  - `category` — `enum`, required, values `["ballet","opera","concerts","plays-and-musicals",
    "conferences","other"]` (T9-enum; enum is a ratified field type, DQ-10/11; values co-spec-named).
    Single-writer + per-record ⇒ no `tombstoneValue` (T9-enum step 2 skipped). GREEN.
- `c-interest-form` — binds `[r1]` + `dt-interest`; realization `componentType: "form"` (T15
  one-per-requirement default; T12). GREEN.
- `c-interest-organize` — folds `r2` (the `category` enum is authored on dt-interest; organizing is
  realized as the same form's category field). Provisionally folded into `c-interest-form` — no
  separate read answer in the co-spec. GREEN (descriptive).

**Dated-item / calendar branch — BLOCKED (not built):**

- `r3` — type `do-data`, answerIds `[a3]`, description "update upcoming events manually". Classification
  is GREEN (data=yes, actor=user → do-data). **BLOCKED** on **DQ-30** — the word "manually" is the
  data-origin facet (OQ6/A8); v0 has no `origin`/source-of-records slot (its `dataTypes[].source` is
  *lexicon* provenance — new/existing-lexicon — not data origin). Cannot mark the item's origin without
  resolving OQ6. (DQ-27's deferred seed-into-owned facet lands here: in-scope origin is *manual*, but the
  facet must also accommodate the external-sync/seed/community spectrum the co-spec parks.)
- `a4` dated-item data types — `Event` / `Deadline` / `TicketRelease` / `Todo` (early-bird = a Deadline
  variant; research todos = `Todo`), each `{ date, → Interest }`. **BLOCKED** on **DQ-31** — the calendar
  must render these as ONE heterogeneous list unified by a shared `date`. Whether the right model is
  (a) four separate data types + a union-display calendar component, or (b) one `DatedItem` type with a
  `kind` enum discriminator (calendar = plain single-type list) is the union-display modeling fork. v0
  has no heterogeneous-union render semantics (`bindings.dataTypeIds` is plural but carries no shared-facet
  render). Authoring the four types presumes horn (a). Cannot author the dated types or the calendar
  component without resolving DQ-31. The `date` field (not `datetime`) is the co-spec-grounded choice and
  would be GREEN once the type-shape fork resolves; the `→ Interest` reference is GREEN likewise.
- `a4` "a calendar that can be **customized**" — **BLOCKED/NOTE** on **DQ-32** — per-user view
  customization. Whether this forces a model construct (a saved per-user layout/preference type, a view
  variant) or is out of declarative scope (app-level UI affordance, meta-pattern) is unresolved.

**Parked (co-spec scope, not run):** OQ7 notification/subscription update mechanisms; AI-populated and
community-contributed origins (the non-manual ends of the OQ6 spectrum). Not specced here by co-spec.

## Resume here

**DQ-31 ratified 2026-06-14** (`decisions.md`): the dated-item types are modeled distinctly and the
calendar is a **component-level union render** (`bindings.union: { memberTypeIds, renderBy:"date" }` —
closed member set + shared facet + a generic catch-all `Note` member). **DQ-30 ratified 2026-06-14**:
data origin is a per-type **`origin` sub-object** (`{ kind:"seeded", source:{ name, ref? } }`, absent ⇒
manual default); the co-spec is extended so `Event` is seeded from one external source alongside manual
entry (see *Agreed co-spec extension*); declared via new flow step **T17**.

**DQ-32 ratified 2026-06-14** (`decisions.md`): **no settings/customization construct** — "customizable"
(persisted reading) = an ordinary single-writer **singleton** `Settings` type via the normal flow;
ephemeral view-state is out of declarative scope (meta-pattern). #8 takes the persisted reading and
authors a small `Settings` singleton (e.g. `{ defaultView: enum, visibleInterests: … }`) — the slate's
**first `cardinality:"singleton"` exercise**.

**All three Reds (DQ-30/31/32) are ratified — #8 has no open Red and is ready to resume.** The Interest
branch is complete and Green. Resume the interview to `complete`:
1. `r3` + dated-item sub-flow — author `Event` / `Deadline` / `TicketRelease` / `Todo` (each `{ date, →
   Interest }`) + a generic catch-all `Note`; `Event` gets `origin:{kind:"seeded", source:…}` via **T17**
   (the rest manual, no `origin`); all single-writer (T13).
2. Calendar component — a **union render** (T12): `bindings.union: { memberTypeIds:[…all dated types…],
   renderBy:"date" }`.
3. `Settings` singleton (T7 `singleton` + T13 `single-writer` + a `form`) for the persisted "customizable"
   reading.
4. T15/T12 component grouping + realization; T10/T11 if ≥2 views.
