# Example #1 — Single-user grocery list (with multiple lists)

**Status: in progress** — being built via interview. Last worked: 2026-05-21.

> **Resume note (2026-05-25): re-ground before continuing — the model changed under this file.**
> Since this was last worked, the harness ran and several decisions were ratified (`notes/decisions.md`,
> 2026-05-25): **A′** (a requirement is the *plan*; uniform chain Answer→Requirement→Component→View;
> **content lives on the component**; granularity is user-chosen/revisable via flow step **T3.5**,
> keep-as-one pre-filled), **OQ1→strict**, and DQ-2/DQ-4/DQ-5. Consequences for #1: A2 ("I need
> multiple lists") is **no longer OQ1-blocked** — it decomposes into list requirements via T3.5
> (the strict chain), so those can now be elicited. The R1–R3 framing below **predates A′** and
> should be **re-modeled**, not taken as-is (R1/R2 become *plans*; R3 navigate stays open under
> P3/P4). On resume, read `notes/decisions.md` (2026-05-25 entries), `schema/v0.md`, and
> `notes/wizard-flow.md` first, then re-run via the `wizard-interviewer` subagent. #1 is the
> recommended next run (`examples/queue.md`).

A single-user grocery list app where the user keeps multiple named lists (e.g. "Target",
"IGA Grocery Store"). The simplest baseline example for the AppSpec coverage matrix.
Example #2 will be the same app shared between two users — see `decisions.md` (2026-05-17).

## Established so far

### Answer nodes (verbatim user free text)

- **A1** — "I want to be able to add an item"
- **A2** — "I need multiple lists — one for my Target shopping order, and one for my IGA
  Grocery Store, and maybe others, like when I go to the mall"
- **A3** — "I see a header that says, 'Select a grocery list', and below that I see two
  options to choose from: Target and IGA Grocery." (Answer to "what's the first thing you
  see?")

### Requirements

- **R1** — `do`: add an item. (verb: add; object: grocery item.) Derived from A1. An
  added item lands on exactly one list.
- **R2** — `do`: see/select my lists. Data-backed (reads the `List` collection). Derived
  from A3. Classifies as `do` because it is data-bound, not because the user "acts" — the
  first OQ2 data point (a data-backed read; modeling it as `do` works so far).
- **R3** — `navigate` *(contested)*: move between the list-picker view and a single
  list's view (open a list; return to the picker). Derived from A3. Whether this is a
  real `navigate` requirement or just view-level structure is the navigate half of OQ1 —
  this example is that test case.

A3 fans out — one answer → R2 + R3 + the view structure below — a `card:answer-fanout`
instance.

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

Views (logical, not routes — see decisions 2026-05-21):

- **V1 — list picker (primary / home).** Header "Select a grocery list" + the user's
  Lists as selectable options. The entry view.
- **V2 — single list.** Reached by selecting a list in V1. The picker is gone; a header
  shows the list's name ("Target"), the list's grocery-items are shown, and R1 (add an
  item) lives here. Offers a way back to V1 (the R3 navigation). The read of those items
  is not yet formalized as its own requirement — see resume.

`view:multi-nav` — two logical views with navigation between them.

Components:

- **C1 — list picker.** Renders the `List` collection as selectable options; bound to R2
  and the `List` type; placed in V1. The header "Select a grocery list" is C1's label /
  chrome, not a standalone `know` requirement.

## Interview — resume here

A3 answered the previous question — the first thing you see is the list picker (V1).

The outstanding next question, unanswered:

> **You pick "Target" and land on its view — the "Target" header, the list's items. What
> can you do here, and how do you get back?**

Expected to detail V2: formalize the read of the list's items (likely another data-backed
`do`), confirm how R1 (add an item) is presented here, and pin down the return navigation
(R3).

### Notes on running the interview

- The interview is a tool for hashing out the example; Claude may "parse" free text as a
  helper here. The *real wizard* does no AI parsing — see decisions 2026-05-18 ("Wizard
  interaction model"). The example's content is valid regardless of how it was produced.
- Still to cover: V2's contents (the item read, the add affordance) and the list-related
  requirements from A2 (OQ1 — create/manage lists).
- Matrix coverage is tracked only in `notes/coverage-matrix.md` (Examples ledger), not
  here — entered when the example is complete.
