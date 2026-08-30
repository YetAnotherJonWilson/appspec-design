# Example #27 — Tech ↔ sites table (programmers map technologies to the websites using them) — DRAFT PROPOSAL

**Status: `draft proposal` — NOT agreed. Drafted 2026-08-29 from `examples/ideas/27-tech-to-sites.md`
for the user to react to, before it is queued or run.** Not in `examples/queue.md` yet. Every
decision below is a proposal with the alternative it did not pick; accept or flip each in one reply.
Once the wording reflects what was agreed the status line becomes `pre-spec` and the app gets a queue
row.

A **driven** example like #22 and #24: through the real engine via the headless driver,
block-on-Red, no fixture, no target coverage. A roadmap-B app: any wall it hits is a finding.

**What the idea file did not answer** (guessed below and marked): whether technologies and sites
are things people create once and pick from, or just names typed on each row; whether a row
carries evidence (a link); whether rows can be disputed or voted on; whether there is a comment
or discussion anywhere.

## Definition (agreed intent, from the idea file)

Programmers build a shared table of which **technologies** which **websites** use. It reads both
ways — a technology's sites (with a count: popularity) and a site's stack — and each row says
**how** the technology is used there.

Stated to the wizard: *"Programmers record that a website uses a technology, and how; anyone can
see a technology's sites with a count, or a site's technologies."* — *"Technologies and sites are
shared things anyone can add once and everyone picks from."*

## Proposed decisions (each with the alternative not picked)

1. **Technologies and sites are community catalogs — a `Technology` record and a `Site` record
   anyone can create once, which rows then point at** (the #22 shape; `origin: community`,
   DQ-38). *Alternative not picked:* no catalogs — each row carries `technology:text` and
   `site:text`, and the two directions are groupings by text. Not picked because the app's purpose
   is a *count per technology*, and counting over free text ("React" / "ReactJS" / "react") is
   exactly the wrong tool; the catalog brings #22's duplicate problem (two people create "React"),
   which the run should meet honestly rather than avoid. **Flip this if you would rather see how
   the flow handles grouping by a text value.**

2. **A row is a `Usage` record in the contributor's repo: site, technology, how it is used, and
   an optional evidence link.** *Alternative not picked:* no evidence field. Kept because "how it's
   being used" is the note's second purpose and a link is where "how" usually comes from.

3. **One usage per person per site+technology pair; several people may record the same pair,
   and the count is of distinct sites, not of rows** `[guess]`. *Alternative not picked:* first
   writer wins, one row per pair app-wide. Not possible — a record lives in its maker's repo and
   nobody can stop a second person writing the same fact — so the app dedupes when it counts.

4. **No voting, disputing, or comments** in the first cut. *Alternative not picked:* a "confirm /
   dispute" mark on a row (a bare join like #24's `Support`). Not picked to keep the app thin; it
   is a natural second session.

5. **Views: technologies (with site counts, most first) → technology page (its sites, each row's
   "how" and evidence) ; sites → site page (its technologies); an add-row form that picks or adds a
   site and a technology.** Menu chrome. *Alternative not picked:* one literal table view (rows =
   sites, columns = technologies). Not picked because a matrix over two open-ended lists is not a
   shape any view so far has, and the two drill-down lists express the note's two directions
   directly.

6. **Drive whole, aim to emit.** One session.

## Data sketch (proposed fields — part of the sign-off)

Field types from the schema's closed set. `!` required, `?` optional. Every type is a brand-new
lexicon; every record is written only by its owner.

- **Technology** — `name:text!`, `about:text?`. Community catalog; public.
- **Site** — `name:text!`, `url:text!`. Community catalog; public.
- **Usage** — `site:reference(Site)!`, `technology:reference(Technology)!`, `how:text?`,
  `evidence:text?`. Collection in the contributor's repo; public.

Not in the sketch, on purpose: no per-user settings, no votes, no comments, no categories of
technology (front end / database / hosting — flip if wanted; it would be a closed choice on
`Technology`).

## Anticipated pressure points (candidate walls — report, never resolve mid-run)

1. **The count per technology is a count of *distinct sites* across everyone's usage rows** — an
   aggregation whose value is derived (dedupe by target), not collected. Where DQ-21/DQ-26's
   collect-vs-derive line puts it is the finding; #24's pressure point 1 (counting across a merge)
   is the same family.
2. **Two drill-downs from one join type.** `Usage` is read grouped by technology on one page and
   by site on the other — two aggregations over one type with opposite groupings. Whether that is
   two methods, one method with two views, or something the flow cannot say.
3. **Pick-or-add in one form.** The add-row form must let the contributor pick an existing site or
   technology or create it on the spot — #22's catalog problem at the form level.

## Run protocol

As #24: driven through the headless driver (`../appspec-wizard/docs/driving.md`), block-on-Red,
consultation allowed-but-logged. One session, aim to emit. Run records append below this line.
