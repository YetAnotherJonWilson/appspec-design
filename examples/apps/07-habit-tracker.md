# Example #7 — Habit tracker (community-template component)

**Status: pre-spec** — 2026-05-24. My proposed app (was slate "F"); concrete framing is a
**co-spec draft**, and this one I'd flag as **possibly overloaded** — see below. Isolates
**community-template provenance** plus the remaining cardinality shapes.

## Definition (co-spec draft)

A personal habit tracker. The user defines habits, logs daily check-ins, and sees streaks. The
**streak calendar** is a **community-contributed template component** (someone published a
"streak-calendar"; this app instantiates it with params). Single-writer, own repo.

## Target coverage

**Drives the committed combo** `origin:community-template + card:req-fanin` (the streak calendar
— one component — serves "log a check-in" + "see my history"), plus **provenance** (template
NSID + version + params, v0 `component.provenance`). Also `card:req-fanout` ("manage habits" → a
list component + an add-form component), `card:component-reuse` (a header/nav across views),
`view:multi`. **Does NOT cover:** topology beyond single-writer, know/dataless, read/appview,
computation.

## Overload flag (co-spec decision needed)

This stacks four cardinality values + provenance in one app — the contrived-cramming the matrix
warns against. Options: keep as one rich app, or **split** community-template+provenance (its
committed-combo job) from the fan-out/reuse cardinalities (which #9 may already exercise).
Decide once #9's cardinality coverage is confirmed.

## Provisional model sketch — pre-interview, NOT decided

- **Data types:** `Habit { name: text }`, `CheckIn { habit: → Habit, date: date }`. new-lexicon.
- **Components:** the **streak-calendar** (community-template, with provenance) — the fan-in
  component; a habit list; an add-habit form (the fan-out pair).
- **Provenance (A3 open question):** does the spec capture the template *definition* or only the
  resolved instance + provenance (NSID + version + params)? **PARKED.**
- **Views:** a habits overview, a per-habit view (`view:multi`, component-reuse across them).

## Where a run will block

- **A3 — template definition vs. resolved instance + provenance.** The core community-template
  question. BLOCK.
- **Overload split** — see above. DECISION.
- **Computed streak?** — "streak" is a derived count over CheckIns; if the template computes it,
  that's an OQ5/method touch. NOTE.

## Notes for running the interview

- Settle the overload split against #9's actual cardinality coverage before running.
