# Example #18 — Re-syncing seeded calendar with conflict review (refresh / re-sync / dedup / review-on-conflict)

**Status: `complete` (completion run 2026-06-28)** — DQ-42 ratified (`notes/decisions.md` 2026-06-28) and
propagated into `schema/v0.md` + `notes/wizard-flow.md`; the completion run authored the re-sync slots over the
Green prefix, emitted the self-contained `18-calendar-resync.appspec.json`, and opened + ticked the
**`origin-resync:recurring`** and **`conflict-review`** axes (see *Established → Completion run* below). The
conflict-resolution flow was **folded into #18** (user decision 2026-06-28), so the example carries **two
layers**: the re-sync core (recurrence + dedup + edit-precedence) **and** a user-facing **conflict-review flow**
(when the source changes an event the user edited, show a per-field "keep yours / take theirs" prompt). Post-slate
forcing example reopening **OQ7** (the data-origin / over-time tail); second of three (#17 provenance → **#18
re-sync + review** → #19 subscriptions).

**Prereq: #17 `complete`.** Re-sync's dedup, and the conflict-review's "which event is this a change to,"
both rest on the **per-record provenance** #17 ratified (DQ-41 — each pulled-in record carries a reserved
`importedFrom` stamp of where it came from). #18 **reuses** that, opening no parallel provenance question.

**WILL block on Red — by design (the #16 first-run posture), but only ONCE.** The re-scope's **conflict-review
construct** was **ratified in co-spec review (DQ-43, 2026-06-28)** — a `record-snapshot` field type + a
reconcile-`form` resolver — so Layer 2 is **settled design, not a Red**. The one unbuilt thing left is the
**re-sync construct** (recurrence + dedup-via-provenance + a now **three-valued** edit-precedence policy —
keep-mine / take-theirs / **ask-me**) — the re-scoped **DQ-42**, the single remaining Red. The run builds the
Green prefix (including the now-ratified Layer-2 constructs), stops at DQ-42, and invents nothing.

## Definition (co-spec draft)

A **re-syncing events calendar that asks before overwriting your edits.** The user's `Event`s are **seeded from
an external source** (#8 — a conference feed, a venue schedule), materialized into their owned editable calendar
alongside events they add by hand. The seed **keeps refreshing** — it re-pulls over time, adds newly-published
events, and never duplicates ones already imported. The new, richer behavior: **when a re-pull finds that the
source changed an event the user had edited by hand, the app does not silently keep the user's version or
silently overwrite it — it sets the change aside as a "proposed update" and shows the user a screen, field by
field: "you have this; the source now says that — keep yours or take theirs?"** The user resolves each proposed
update; their choices are applied to the event, and the proposal is cleared. Events the user hasn't touched take
source updates automatically (no prompt); hand-added events are never touched by the source.

**The defining property** — the calendar stays **owned and editable across refreshes**, and the user stays **in
control of every conflict**. A one-time seed (#8) is a snapshot; a re-syncing seed is a living reconciliation;
a re-syncing seed **with review** puts the user in the loop whenever the machine can't safely decide.

**Why the conflict becomes data (the key modeling move).** A single refresh can surface **many** conflicts at
once, and the user resolves them **one at a time** — so proposed changes **accumulate and must persist** between
the refresh that found them and the moment each is dealt with. Persisted app state is **ordinary owned data**
(the call we made for the settings record in #8). So a
conflict is **a small record** the app holds — *which event, and what the source now says* — that the review
screen reads and the user acts on. This reframes edit-precedence: instead of "keep or overwrite," the third
option is **"propose a change the user reviews."** Crucially, **what we model is the proposed-update record (the
data), the review screen (the component), and the user's choice (the interaction)** — *not* how the app computed
which fields differ (the field-by-field comparison stays implementation, the same line we drew for sync cadence
and for the merge engine).

## The forcing questions (two layers — what this example exists to surface)

**Layer 1 — the re-sync core (re-scoped DQ-42):**

> When a `seeded` (or `generated` / `community`) origin **re-pulls over time**, how does the spec declare (a)
> that it is **recurring** (vs. the one-time default), (b) the **dedup identity** that reconciles a re-pull
> against already-imported records, and (c) the **edit-precedence policy** — now **three-valued**: keep the
> user's edit, prefer the source, or **ask the user (review)** — all **without** specifying the sync logic
> (cadence/fetch/diff, which is implementation)?

Candidates (context, **not** pre-decided): `origin.refresh?: "once" | "recurring"` (default `once`, so #8 is
unaffected); dedup **implicit** from `provenance:"per-record"` (recurring ⇒ dedup on the reserved `importedFrom`
field — no separate `syncKey` slot); `origin.onConflict?: "keep-user-edit" | "prefer-source" | "ask-user"`
(per-origin policy; default `keep-user-edit`). The `"ask-user"` value is the bridge into Layer 2.

**Layer 2 — the conflict-review flow (RATIFIED in co-spec review — DQ-43, 2026-06-28):**

When edit-precedence is **"ask the user,"** the spec models the persisted **proposed-update** record and the
per-field **review screen** with two ratified general constructs (no run-time Red):

- **(a) The proposed-update data type** — an **ordinary owned single-writer collection** (the #8 settings
  precedent). It carries a **`reference`** to the edited event and a **`record-snapshot`** field
  (`snapshotOf:"dt-event"`) holding the source's incoming differing values. `record-snapshot` is the new field
  type DQ-43 adds: an **embedded derived partial** of another owned type — a subset of its editable fields, each
  optional — chosen over a stringly-typed change-set (off-graph) and a hand-mirrored copy (drifts).
- **(b) The resolver component** — a **reconcile-`form`**: `componentType:"form"` +
  `componentConfig:{ mode:"reconcile", snapshotField:"incoming" }`. It **binds the proposed-update only** (B1),
  reaches the event through that record's `reference`, and renders **each field as a two-candidate choice**
  (current vs. incoming) the user picks — the per-field choice is **declared on the graph** (B2), not hidden in an
  `open` component. Chosen as the lighter hook over a new `review` componentType (DQ-7 promote-on-evidence). The
  one new capability: a `form` that edits the record its bound type *references*.

Both are **authored-ahead** — they exist as framework vocabulary now and the run uses them Green; they are only
*reached* once Layer 1's `onConflict:"ask-user"` bridge (DQ-42) is ratified.

## Target coverage

- **`origin-resync:recurring` (recurring origin + dedup + 3-valued precedence) — first exercise** (Layer 1).
- **`conflict-review` (proposed-update record + per-field resolver UI) — first exercise** (Layer 2; new axis
  opened by **DQ-43**, 2026-06-28; tick pending #18 completion). The first time the spec models a
  **machine-proposes / user-reviews** loop over owned data.

**Reused, not #18's job (fine if they fall out, do not contrive):** `req:do-data`/`read`/`arch:do-led`/
`data:new-lexicon`/`topology:single-writer` (#1/#8); `origin:seeded` value (#8); `origin:manual` on hand-added
events; **per-record provenance** (#17 — reused as the dedup key + the proposed-update's event link, not
re-opened); `card:answer-fanout`; `card:multi-datatype` (#6 — two data types); and, if the inbox→resolver is a
drill-down, `view:multi-nav` (#7, already covered).

## The honesty guardrails — FOUR lines to hold for #18

1. **Declare the shape, never the sync logic (re-sync, the headline).** The spec declares *the origin refreshes,
   dedups on `importedFrom`, and on conflict asks the user* — never cadence, schedule, fetch, or the field-diff
   computation. No `pollEvery` / cron / fetch-config field. `c-event-sync` is an `open` trigger that *invokes*
   the recurring origin.
2. **Re-sync dedup ≠ multi-writer-merge (#2).** Single-writer; the "other writer" is the **source over time**
   (temporal), not a **concurrent peer** (cross-user). The dedup *shape* rhymes (a key field — here #17's
   `importedFrom`), but do **not** reuse `topology:multi-writer-merge`.
3. **The conflict is data + UI + action, not a merge engine (the new line for Layer 2).** Model the
   **proposed-update record**, the **review screen**, and the **per-field choice** — all visible app surface.
   Do **not** model *how* the app detected which fields differ (the comparison of the user's copy against the
   incoming version) — that stays implementation, exactly as the merge engine and the cadence do. The blueprint
   declares "the user reviews proposed changes," not the diff algorithm.
4. **The review screen is a real affordance, not a silent auto-merge.** "Ask the user" must surface an actual
   per-field choice the user makes — if the run quietly resolves conflicts without a component the user acts on,
   it has lost the requirement. The resolver is the **reconcile-`form`** (DQ-43) — the per-field choice declared
   on the graph (`componentConfig.mode:"reconcile"`), not hidden in an `open` component.

## Provisional model sketch — pre-interview, NOT decided

- **Archetype:** `do-led` (own and maintain a calendar; the recurring seed + review are ingestion/curation
  affordances).
- **Data types (two owned):**
  - `dt-event` — `Event { title:text, date:date, location?:text }`, `source:"new"`, `topology:"single-writer"`,
    `cardinality:"collection"`,
    `origin:{ kind:"seeded", source:{ name:"<external event source>" }, provenance:"per-record",
    refresh:"recurring", onConflict:"ask-user" }`. The `refresh` / `onConflict` slots are **Layer-1 Red**;
    `provenance:"per-record"` is **Green** (DQ-41) and auto-adds the reserved `importedFrom` field.
  - `dt-pending-update` — `ProposedUpdate { event: reference→dt-event, incoming: record-snapshot of dt-event }`,
    `source:"new"`, `topology:"single-writer"`, `cardinality:"collection"`. The `incoming` field is the new
    **`record-snapshot`** type (DQ-43 — `snapshotOf:"dt-event"`, an embedded partial of the event's editable
    fields). Created by a re-pull when the source changes a user-edited event; deleted when the user resolves it.
    **Ratified (DQ-43)** — ordinary owned data (#8 precedent); the `record-snapshot` typing is settled.
- **Answers:**
  - `a1` — "a calendar that re-syncs events from a source — adding new ones, never duplicating — and when the
    source changes an event I've edited, it asks me field by field whether to keep mine or take theirs;
    otherwise it updates untouched events automatically; plus I add my own events."
- **Requirements:**
  - `r1` `do-data` — "keep my calendar in sync with the source" (recurring seed — **Layer-1 Red**).
  - `r2` `do-data` — "add, edit, delete my own events; my edits aren't silently overwritten" (edit-survival).
  - `r3` `read` — "browse my calendar."
  - `r4` `read` — "see the source changes waiting on events I've edited" (the proposed-update inbox — **Layer 2**, ratified).
  - `r5` `do-data` — "resolve a proposed update: per field, keep mine or take theirs" (the resolver —
    **reconcile-`form`, DQ-43**: applies choices to the event, clears the proposal).
- **Components (all `first-party` unless noted):**
  - `c-event-sync` — `open` terminal, re-pull/refresh trigger (binds `r1`; no sync logic).
  - `c-event-form` — `form`, CRUD an event (binds `r2`).
  - `c-event-list` — `list`, browse (binds `r3`).
  - `c-pending-list` — `list`, the inbox of proposed updates (binds `r4`).
  - `c-conflict-resolver` — the per-field "your value / source value / pick one" screen (binds `r5`). **Realized
    as a reconcile-`form`** (DQ-43): `componentType:"form"` + `componentConfig:{mode:"reconcile",
    snapshotField:"incoming"}`, binds `dt-pending-update` only, edits `dt-event` via the proposal's `reference`.
- **Views:**
  - `v-calendar` (main) — `c-event-sync`, `c-event-form`, `c-event-list`, and the `c-pending-list` inbox (or a
    badge/section).
  - `v-resolve` (one proposed update) — `c-conflict-resolver`, reached from `c-pending-list` by a **drill-down**
    (`parameterizes` by the selected proposed-update — re-exercises `view:multi-nav`, already covered). The
    inbox→resolver drill-down is the natural shape; folding the resolver inline is an acceptable alternative the
    run may take.

## The App Wizard dialog steps (templates) that reach this state

This is the "how does the builder get here" side the user asked to work through. The new/changed templates:

- **T17 (origin) — edit-precedence becomes a three-way question.** After the builder picks "re-check over time"
  (recurrence) and the provenance stamp, ask: **"When the source changes an event you've already added, what
  should happen?"** → *keep my version* / *take the source's version* / **"ask me — show me each change to
  review."** Picking **"ask me"** sets `origin.onConflict = "ask-user"` and **triggers the review-flow template
  below**. (Cadence is never asked — implementation.)
- **T18 (conflict-review flow — ratified, DQ-43).** Fired when `onConflict:"ask-user"`. The wizard sets up the
  review surface: *"We'll keep a list of proposed changes for you to review. Each one shows your version and the
  source's, side by side, so you (or your app's users) can pick field by field."* This derives:
  - the **proposed-update data type** (`dt-pending-update`) — the builder confirms/names it (or it's
    framework-derived, like #2's auto-added `id`); its `incoming` field is the ratified **`record-snapshot`** type;
  - an **inbox** read component (`c-pending-list`) and a **resolver** component (`c-conflict-resolver`), the
    latter realized at T12 as a reconcile-`form`.
- **T12 (component realization) — ratified, DQ-43.** `c-conflict-resolver` realizes as a **reconcile-`form`**:
  `componentType:"form"` + `componentConfig:{ mode:"reconcile", snapshotField:"incoming" }` — binds
  `dt-pending-update` only, edits `dt-event` via the proposal's `reference`, renders each field as a two-candidate
  choice. No block (extend-`form` chosen over `open`-terminal and a new `review` kind in co-spec review).

## Where a run will block (anticipated)

**One Red — the re-sync core, at T17:**

1. **Layer-1 Red (re-scoped DQ-42) at T17** — the `origin` sub-object has no slot for `refresh` (recurrence) or
   `onConflict` (the now three-valued precedence, incl. `"ask-user"`); dedup wants to lean on `importedFrom` but its
   re-sync role is undeclarable. The one Red: the re-sync construct (recurrence + dedup-via-provenance +
   three-valued precedence).

**Layer 2 does NOT block** — the conflict-review constructs (the `record-snapshot` field type + the
reconcile-`form` resolver) were **ratified in co-spec review (DQ-43)**. The run builds them Green; it *reaches*
them only after DQ-42's `onConflict:"ask-user"` bridge is ratified (authored-ahead, the #11/#12/#13 pattern).

Latent micro-Reds to steer clear of (do **not** open unless genuinely, separately blocked): sync cadence as a
schema field (implementation, line 1); collapse to multi-writer-merge (#2, line 2); the field-diff algorithm
(implementation, line 3); re-deriving #17 provenance (reuse it). The drill-down inbox→resolver is **covered**
(`view:multi-nav`, #7) — not a Red.

## Notes for running the interview

- **Expect to BLOCK on ONE Red** (Layer 1 / DQ-42 at T17) — the #16 first-run posture. Build the full Green
  prefix — the calendar, `dt-event` as far as Green, the provenance facet, the `dt-pending-update` type with its
  ratified `record-snapshot` field, the inbox, and the resolver as the ratified reconcile-`form` — so the Red
  carries a concrete graph, then stop at DQ-42. **Layer 2 is ratified (DQ-43): build it Green, do not re-queue it.**
- **Hold ALL FOUR honesty lines** — especially line 3 (model the conflict *record + screen + choice*, never the
  field-diff computation) and line 4 (the resolver is a real per-field affordance, not a silent auto-merge).
- **Reuse #17, don't re-open it** — `provenance:"per-record"` is Green (the dedup key + the proposed-update's
  event link).
- **On DQ-42 ratification:** the completion run authors the re-sync slots (Layer 2 already built from the ratified
  DQ-43 constructs), emits `examples/apps/18-calendar-resync.appspec.json`, and opens + ticks
  **`origin-resync:recurring`** and **`conflict-review`** in `notes/coverage-matrix.md`. Closes the refresh/re-sync
  OQ7 sliver; #19 (subscriptions/notifications) remains.

## Established (run output)

### First run 2026-06-28 — minimal scope (re-sync core only), SUPERSEDED by the 2026-06-28 re-scope

The first run was delegated over the *minimal* co-spec (re-sync core only, no conflict-review). It built the #8
+ #17 Green prefix (1 answer · 3 reqs · `dt-event` with `origin:{kind:"seeded", source:{name}}` +
`provenance:"per-record"` and its reserved `importedFrom` field · `c-event-sync`/`c-event-form`/`c-event-list` ·
`v-calendar`) and **blocked at T17 on DQ-42** (the re-sync construct: recurrence + dedup-via-`importedFrom` +
edit-precedence). All three then-honesty-lines held (shape-not-logic; not multi-writer-merge; edits survive). A
clarification on the edit-precedence sub-point — *what happens when an event is edited locally and then changed
remotely* — surfaced that whole-record `keep-user-edit` silently drops the remote change, which led the user to
**enrich the requirement** with a field-level **review** flow and **fold it into #18** (this re-scope). DQ-42 is
**re-scoped** to a three-valued precedence policy (adding `"ask-user"`); the conflict-review construct was then
**ratified in co-spec review (DQ-43, 2026-06-28)** — a `record-snapshot` field type + a reconcile-`form` resolver.
The minimal run's graph is the Green base the re-run builds on.

### Re-run (enriched scope) 2026-06-28 — `blocked` on DQ-42 (Layer 1), Layer 2 built Green

Re-run over this re-scoped co-spec under block-on-Red. The **full Green prefix** was built — including the
**authored-ahead Layer-2 constructs** (DQ-43) — and the run **blocked once**, at **T17 on DQ-42** (the re-sync
core), exactly as anticipated. No surprise Red. All FOUR honesty lines held. The Green graph (the Red carries
this concrete graph):

**Counts:** 1 answer · 5 requirements · 2 data types (dt-event + reserved `importedFrom`; dt-pending-update with the
`record-snapshot` field) · 0 methods · 5 components · 2 views.

**T0/T1:** `do-led` (own/maintain a calendar; the recurring seed + review are ingestion/curation affordances —
PDS data is the spine).

**Answers (T2):**
- `a1` — "a calendar that re-syncs events from a source — adding new ones, never duplicating — and when the
  source changes an event I've edited, it asks me field by field whether to keep mine or take theirs; otherwise
  it updates untouched events automatically; plus I add my own events." *(verbatim)*

**Requirements (T3/T3.5 fan-out of a1 → `card:answer-fanout`):**
- `r1` `do-data` — "keep my calendar in sync with the source" *(recurring seed; node + classification Green, but
  the recurrence it asks for is the DQ-42 Red — see c-event-sync)*
- `r2` `do-data` — "add, edit, delete my own events; my edits aren't silently overwritten"
- `r3` `read` — "browse my calendar"
- `r4` `read` — "see the source changes waiting on events I've edited" *(the proposed-update inbox — Layer 2)*
- `r5` `do-data` — "resolve a proposed update: per field, keep mine or take theirs" *(the resolver — Layer 2)*

**Data types:**
- `dt-event` — `Event`, `cardinality:collection`, `source:new`, `topology:single-writer` (T7/T8/T13). Fields
  (T9): `title:text!`, `date:date!`, `location:text?`. **T17 origin (Green portion):**
  `origin:{ kind:"seeded", source:{ name:"<external event source>" }, provenance:"per-record" }` — `ref` absent
  (co-spec names no concrete service, the #8 shape); `provenance:"per-record"` is **Green via DQ-41** and
  auto-adds the reserved `{ name:"importedFrom", type:"provenance", required:false }` field (the re-sync dedup key's
  *referent*, reused from #17, not re-opened). **BLOCKED on DQ-42:** `origin.refresh:"recurring"` (recurrence)
  and `origin.onConflict:"ask-user"` (the now three-valued precedence) have **no slot**, and `importedFrom`'s re-sync
  **dedup role is undeclarable**. ← the wall.
- `dt-pending-update` — `ProposedUpdate`, `cardinality:collection`, `source:new`, `topology:single-writer`
  (the #8 settings precedent: persisted app state is ordinary owned data). Fields: `event:reference→dt-event`
  (required), `incoming:record-snapshot` (`snapshotOf:"dt-event"`, required). **Green via DQ-43** (authored-ahead
  `record-snapshot` field type — an embedded derived partial of dt-event's editable fields, each optional,
  holding the source's incoming differing values; the diff that populates it is implementation, line 3).

**Components (all `first-party` unless noted):**
- `c-event-sync` — `componentType:"open"` (terminal), binds `r1`. The re-pull/refresh trigger that *invokes* the
  recurring origin; no sync logic on it (line 1). Node Green; what it invokes (recurrence) is the DQ-42 Red.
- `c-event-form` — `componentType:"form"`, binds `r2` + `dt-event` (CRUD an event).
- `c-event-list` — `componentType:"list"`, binds `r3` + `dt-event` (browse).
- `c-pending-list` — `componentType:"list"`, binds `r4` + `dt-pending-update` (the inbox of proposed updates).
  `parameterizes → v-resolve` (drill-down, view-target species — `view:multi-nav`, already covered). **Green via
  DQ-43.**
- `c-conflict-resolver` — **reconcile-`form`** (DQ-43): `componentType:"form"` +
  `componentConfig:{ mode:"reconcile", snapshotField:"incoming" }`, binds `r5` + `dt-pending-update` **only**;
  reaches the edit target via the proposal's `reference`; renders **each field as a two-candidate (current vs.
  incoming) choice** the user picks. The per-field choice is declared on the graph (line 4) — not a silent
  auto-merge. Submit-apply/clear + the field-diff are implementation (line 3). **Green via DQ-43.**

**Views:**
- `v-calendar` (main) — `[c-event-sync, c-event-form, c-event-list, c-pending-list]`.
- `v-resolve` (one proposed update) — `[c-conflict-resolver]`; reached from `c-pending-list` by the **drill-down**
  (`parameterizes` view-target = `view:multi-nav`, already covered). Two views connected by drill-down; no chrome
  nav added.

**The one Red — DQ-42 at T17 (Layer 1 / re-sync core).** After the origin `kind`/`source`/`derivesFrom`/
`provenance` choices, the `origin` sub-object has no slot for **recurrence** (`refresh`), no slot to declare that
re-sync **dedups on the `importedFrom` provenance field** (the referent exists via DQ-41; its re-sync *role* is
undeclarable), and no slot for the now **three-valued edit-precedence** (`keep-user-edit` / `prefer-source` /
**`ask-user`**). The run stopped and queued/confirmed DQ-42 rather than inventing the slots. The `"ask-user"`
value is the **bridge into Layer 2** — which is built Green above, awaiting only that trigger.

**FOUR honesty lines held:** (1) no `pollEvery`/cadence/fetch field invented — `c-event-sync` is an `open`
trigger, the cadence is the Red's implementation boundary; (2) `dt-event` stays `single-writer` — not
`multi-writer-merge`; the "other writer" is the source over time (temporal); (3) the conflict is modeled as
record (`dt-pending-update`) + screen (`c-conflict-resolver`) + per-field choice — the field-diff that populates
`incoming` is **not** modeled; (4) the resolver is a real per-field affordance (`mode:"reconcile"`), not a silent
auto-merge.

### Completion run 2026-06-28 — DQ-42 ratified; full graph Green; AppSpec emitted; coverage entered

Completion run over the ratified, propagated DQ-42 (`notes/decisions.md` 2026-06-28). The re-sync slots were
authored onto the Green prefix from the re-run, making the whole graph a self-contained, fully-Green AppSpec —
**no new Red**. Emitted at `examples/apps/18-calendar-resync.appspec.json`. All FOUR honesty lines held.

**Counts (unchanged from the re-run):** 1 answer · 5 requirements · 2 data types · 0 methods · 5 components · 2 views.

**The re-sync slots authored (DQ-42, Layer 1) — on `dt-event.origin`:**
- `refresh: "recurring"` — the seed re-pulls over time (default/absent `"once"`). Cadence NOT authored (line 1).
- `onConflict: "ask-user"` — three-valued per-record edit-precedence, set to ask-the-user (the bridge that fires T18).
- **Dedup implicit** on the reserved `importedFrom` field (DQ-41): `refresh:"recurring"` + `provenance:"per-record"`
  ⇒ dedup on `importedFrom`. No `syncKey` slot.
- **Auto-added reserved field** `{name:"userEdited", type:"yes-no", required:false}` on `dt-event` (the
  per-record `onConflict` ⇒ per-record edit-state; framework-owned, not T9-selectable; the id/`importedFrom` pattern).

**Completed `dt-event.origin` shape:**
`{ kind:"seeded", source:{name:"external event source"}, provenance:"per-record", refresh:"recurring", onConflict:"ask-user" }`
with **two reserved auto-added fields** on `dt-event`: `importedFrom` (`provenance`, DQ-41) and `userEdited`
(`yes-no`, DQ-42). User-authored fields: `title:text!`, `date:date!`, `location:text?`.

**Layer-2 constructs (carried forward Green from the re-run, DQ-43):** `dt-pending-update` =
`ProposedUpdate{ event:reference→dt-event (required), incoming:record-snapshot snapshotOf:"dt-event" (required) }`,
single-writer collection; `c-pending-list` (`list` inbox, `parameterizes→v-resolve`); `c-conflict-resolver`
(reconcile-`form`: `componentType:"form"` + `componentConfig:{mode:"reconcile", snapshotField:"incoming"}`,
binds `dt-pending-update` only, edits `dt-event` via the proposal's `reference`).

**Components:** `c-event-sync` (`open` trigger, r1), `c-event-form` (`form`, r2), `c-event-list` (`list`, r3),
`c-pending-list` (`list` inbox, r4, drill-down), `c-conflict-resolver` (reconcile-`form`, r5).
**Views:** `v-calendar` `[c-event-sync, c-event-form, c-event-list, c-pending-list]`; `v-resolve`
`[c-conflict-resolver]`, reached by the inbox→resolver drill-down.

**FOUR honesty lines held:** (1) no `pollEvery`/cadence/fetch field — `c-event-sync` is an `open` trigger
invoking the recurring origin; (2) `dt-event` stays `single-writer` — re-sync dedup ≠ #2's multi-writer-merge
(the "other writer" is the source over time); (3) the conflict is modeled as record + screen + choice — the
which-fields-differ diff that populates `incoming` is NOT modeled; (4) the resolver is a real per-field
affordance (`mode:"reconcile"`), not a silent auto-merge.

**Coverage entered:** opened + ticked **`origin-resync:recurring`** (Layer 1) and **`conflict-review`** (Layer 2),
plus incidental `card:answer-fanout`, `card:multi-datatype`, reused `view:multi-nav` (drill-down), `origin:seeded`
(value), `provenance:per-record` (reuse), `arch:do-led`, `req:do-data`/`read`, `data:new-lexicon`,
`topology:single-writer`, open-`componentType` terminal.

## Resume here

**`complete` (completion run 2026-06-28).** DQ-42 ratified, propagated, and authored over the Green prefix; the
self-contained `examples/apps/18-calendar-resync.appspec.json` is emitted and coverage is entered
(**`origin-resync:recurring`** + **`conflict-review`** + incidentals). The whole #18 graph is Green; no Red
remains. This **closes the refresh/re-sync sliver of OQ7**. **Next action:** run **#19 — event watch with
notifications** (`apps/19-event-watch-notify.md`, `pre-spec`), OQ7's third and last sliver (subscriptions /
notifications; prospective DQ-44; will block on Red by design — the deepest move, may reach the closed-top
requirement set).
