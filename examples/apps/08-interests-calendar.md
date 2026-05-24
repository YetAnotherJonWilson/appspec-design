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
