# Example #1 — Single-user grocery list (with multiple lists)

**Status: in progress** — being built via interview. Last worked: 2026-05-18.

A single-user grocery list app where the user keeps multiple named lists (e.g. "Target",
"IGA Grocery Store"). The simplest baseline example for the AppSpec coverage matrix.
Example #2 will be the same app shared between two users — see `decisions.md` (2026-05-17).

## Established so far

### Answer nodes (verbatim user free text)

- **A1** — "I want to be able to add an item"
- **A2** — "I need multiple lists — one for my Target shopping order, and one for my IGA
  Grocery Store, and maybe others, like when I go to the mall"

### Requirements

- **R1** — `do`: add an item. (verb: add; object: grocery item.) Derived from A1. An
  added item lands on exactly one list.

A2 is data-structural — it produced the data model below. Whether it *also* decomposes
into requirements (create a list, choose a list, see a list) is **OQ1**, unresolved;
those list-related requirements have not yet been formally elicited.

### Data types

- **grocery-item** `{ name: string, list: → List }`
  - `name` — a single descriptive string ("milk", "2 milk", "1 can of Chunky's Original
    Beef Stew - 1 quart"). Quantity/size/detail are carried as free text, not structured.
  - `list` — a reference to a List. Added optional/additive (evolution — see decisions
    2026-05-18).
- **List** `{ name: string }` — e.g. "Target", "IGA Grocery Store". User-created,
  open-ended.

Data topology: `single-writer` — one user, their own repo. "The list" is not a global
object; the user's lists and items are simply the records in their repo.

### Components / Views

None established yet.

## Interview — resume here

The interview is paused. The outstanding next question, unanswered:

> **Picture opening the app with your Target and IGA lists already there — what's the
> first thing you see?**

Expected to surface a `know` requirement (the user reading/seeing their lists and a
list's items) and the app's primary view(s) — possibly a `navigate`-flavored need too
(picking a list to drill into). Note: a `know` requirement is data-*backed* (it reads),
not dataless — see the 2026-05-18 know/do discussion and OQ2.

### Notes on running the interview

- The interview is a tool for hashing out the example; Claude may "parse" free text as a
  helper here. The *real wizard* does no AI parsing — see decisions 2026-05-18 ("Wizard
  interaction model"). The example's content is valid regardless of how it was produced.
- Still to cover: the list-related requirements (OQ1), components, views.
- Matrix coverage is tracked only in `notes/coverage-matrix.md` (Examples ledger), not
  here — entered when the example is complete.
