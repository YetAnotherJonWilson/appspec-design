# Status log — session-by-session history

The dated session entries from `README.md`'s Current-status section, moved here verbatim.
Newest first. The README now carries only the current state and next action; this file is
the running history. Each wrap-up appends the finished session's entry to the top of the
Session entries section.

## Overview (through 2026-08-01)

Designing the AppSpec schema by the **example-driven method** (`notes/coverage-matrix.md`):
hand-authored worked apps pressure-test the model, and the schema + wizard flow accrete from
them. A first schema cut exists at **`schema/v0.md`** — grounded in the canonical doc and the
existing wizard's types, with OQ-governed slots left as explicit holes.

The example slate is **finalized at nine apps**, sequenced by an isolation ladder
(`notes/decisions.md`, 2026-05-24). **All nine are now `complete`** (as of 2026-06-16, when **#7** —
the habit tracker — closed): **#4** (static info page),
**#1** (single-user grocery), **#2** (shared grocery), **#3** (meditation timer), **#5** (Bluesky feed
viewer), **#6** (public reviews board), **#9** (media ratings + recommendations, the **capstone**), **#8**
(IRL-interests calendar), and **#7** (habit tracker). #3 closed on 2026-06-01 across its remaining Reds (DQ-15 embedded
`object-list`; DQ-16 `blob`-or-URL media; DQ-17 `external-media` content-node, scoped to static embeds;
open `componentType` accepted as terminal; DQ-18 — a7 resolved to a saved video library, data-bound
`componentType:"open"` player) over two completion runs. **#5** closed on 2026-06-04 — its first
run isolated **read-appview** and blocked on DQ-19/DQ-20; both ratified (DQ-19: an
`existing-lexicon` type's `fields[]` is a **declared projection accreted by component binding**,
keeping the doc self-contained; DQ-20: no-data `do-ui` = `open`-terminal). **#6** (public reviews
board) closed on 2026-06-08 — its first run blocked on the appview cluster (DQ-21..24); all four were
ratified and the completion run authored the graph (see below). **#9** (the capstone) closed on
2026-06-13 — composing #5's read-appview + #6's owned appview aggregation and adding the genuinely-new
computed/identity layer (DQ-25..29 ratified; OQ5 closed; see below). **#8** (IRL-interests calendar)
closed on 2026-06-15 — its three Reds (DQ-30/31/32) ratified 2026-06-14, opening the **A8 data-origin
axis** and the **union render** (see below). **#7** (habit tracker) closed on 2026-06-16 — DQ-1
ratified to **narrow** it and DQ-33 ratified to **close the A3 open question** (see below). **The slate
is complete.** After the **2026-06-21 origin collapse (DQ-35)** folded `origin:inlay` onto #7, **#10**
(audience-split profile) closed **`view:multi`** and **#11** (multi-page personal site) closed **chrome
`view:multi-nav`** — both on 2026-06-23 — **every display axis box is now covered.** DQ-37 (2026-06-23) ratified a three-subtype
chrome vocabulary (`menu` / `forward-back` / `direct`); #11 exercised `menu`, and the two post-slate forcing
examples **#12** (guided walkthrough — `forward-back`) and **#13** (product landing microsite — `direct`),
both `complete` 2026-06-24, exercise the remaining two subtypes. **The nav family is complete down to every
sub-axis.** The last residual — the **A8 data-origin open bottom** — is now closed too: the **2026-06-26
DQ-38** opened `origin.kind` to `seeded | generated | community`, and the two post-slate forcing examples
**#14 (`origin:generated`)** and **#15 (`origin:community`)** both **ran fully Green on 2026-06-26**, ticking
the two new values. Then **#16 (notes-to-flashcards)** ran 2026-06-26 as a deliberate axis-reopener (the
first run-surfaced Red since DQ-29): it blocked at T17 on **DQ-40**, ratified the **write-side `derivesFrom`**
(`origin.derivesFrom?: [dataTypeId]` — a generated origin reading the user's own data as its corpus), and the
completion run opened **and** filled the new **origin-corpus** axis in one cycle. **Every axis value, committed
combo, and chrome sub-axis has a `complete` example, and the coverage matrix carried no residual debt** after
#16. With the matrix at zero debt, the user then **deliberately reopened OQ7** (2026-06-27) — its three
remaining slivers (per-record provenance, refresh/re-sync, subscriptions/notifications), each driven by a
forcing example (#17 → #18 → #19) expected to block on Red by design. **All three are now resolved — OQ7 closed
in full 2026-07-03** (#17/#18 `complete`; #19 resolved by the **DQ-44 boundary ruling**, `out-of-scope` — see
the latest entry below). The
method-side engine-location (DQ-26), reopened
by the DQ-35 collapse, was **re-resolved 2026-06-22** — a computed engine is a callable service referenced
by DID (`servedBy`); no decisions are now outstanding (see below).

## Session entries

### 2027-01-02 — Published data type names without handles: the solution ruled

- the user questioned the privacy page's words on published data types: whether one can really be removed, and
  that people aren't told before they publish
- found: the site can delete its own copy, not copies others made; the only deletion script works on the old
  builder's account; each author takes one DNS entry, of 200 or 1,000 allowed
- the user ruled the new naming (`notes/decisions.md`, 2027-01-02); F21 added to `notes/triage.md`, priority 1,
  with the work in six pieces, about an hour of Claude's time plus the user's reviews
- no code changed; nothing was deleted or published

### 2026-12-31 — The counting keeps daily totals only; a privacy page

- the user tried publish, deploy and undeploy on `staging`: each was counted once
- the user ruled that nothing identifying, or possibly identifying, is recorded; the counting now keeps daily
  totals in a small database, requests aren't logged, and the sign-in box no longer remembers handles (build-log entry 82)
- checked on `staging`: the totals hold nothing else, and no request was logged; an error log holds no IP address
- privacy@starting.place forwards to the user, through Cloudflare's Email Routing; the user's test arrived
- the privacy page is built at `/privacy` from `notes/privacy-page.md`, which the user edited
- on `staging` (72c2073): the type check, 1,470 unit tests, `check:docs` and the import check pass; the full browser
  tests passed on GitHub, after two runs that failed on tests needing a fix. Not on the live site

### 2026-12-30 — Project dashboard, stage 5 begun: the site counts page loads

- the user went on to stage 5; stage 4's six disagreements between the code and `builder/ui-spec.md` § 3 are still open
- `worker/count.ts` in the website repo counts page loads and publish, deploy and undeploy calls, with nothing that
  identifies a person (build-log entry 81)
- the user made a read-only Cloudflare token; it reads the page counts, the workers' requests and the file storage
- pushed to `staging` (d4e2c8e): the user's five page loads there were counted correctly; the three calls are untried there
- the type check, 1,470 unit tests, `check:docs` and the import check pass; the full browser tests passed on GitHub

### 2026-12-29 — Project dashboard, stage 4: how the site is built

- the user looked over stage 3's pictures of the real site: they look right
- `docs/architecture.md` in the website repo describes the code with nine diagrams, and `npm run check:docs`
  holds it to the code (build-log entry 80)
- the dashboard's new page "How it's built" draws it and marks the parts that work in flight touches, from a
  "Touches:" line on each item in `notes/build-plan.md`
- six places where the code and `builder/ui-spec.md` § 3 disagree are listed in entry 80, for the user
- 36 reader tests, `scripts/check-scenarios.sh`, and the website's type check, 1,463 unit tests, import check
  and `check:docs` pass; the full browser tests passed on GitHub (1d84ac2, on `staging`)

### 2026-12-27 — Project dashboard, stage 3: pictures of the real site

- `npm run shots` in the website repo takes 32 screens of the site, wide and narrow (build-log entry 79)
- in `notes/scenarios.md` the Built column became Picture: 42 of the 44 built steps name a picture; the other
  two happen at the person's own server
- the dashboard shows the picture beside the drawing, and marks a step whose picture can't be taken "Not confirmed"
- 32 reader tests, `scripts/check-scenarios.sh`, and the website's dashboard browser tests pass; the full browser
  tests passed on GitHub (5167001, on `staging`)

### 2026-12-26 — The latest scenario changes checked; the builder's welcome notice reworded

- the scenario steps changed on 2026-12-25 checked against the design, their drawings and the website's code,
  two of them on the site run locally; six corrections made (3a7efa8), and B15 seen on the site run locally
- one wording for everyone, signed in or not, and a heading that does not need the app's name
  (`builder/ui-spec.md` § 2 item 11, `mockups/ui-23-builder-tour.html`; `notes/decisions.md`, 2026-12-26)
- added to the triage list as B16: the opening sentence shows in Answers only from the third card
- Mockup rows: `ui-08` checked

### 2026-12-25 — The other five scenarios reviewed

- "Creating an app without signing in", "Building a page from existing apps" and "Opening an AppSpec file"
  gained the steps they left out: the builder's tour, the notices, allowing an app, and what follows the
  sign-in card
- "Adding an app to a dashboard" rewritten and "Opening and searching the library" reworked, so each follows
  one person
- three scenarios added to the list still to write: making a page public, listing an app in the library, and
  browsing the library on a phone
- 28 reader tests and `scripts/check-scenarios.sh` pass
- found on the way and added to the triage list as B15: a signed-in person opening a file from the builder's
  menu is warned, wrongly, that the open app is not kept anywhere else

### 2026-12-24 (later) — The three scenario fixes made

- "Visiting for the first time" ends at the opening card; what a visitor does next is two new scenarios,
  "Creating an app without signing in" and "Building a page from existing apps"; the stranger at a public
  page is on the list still to write
- the dashboard's frame hides a mockup's bar of notes and controls, so `ui-04` and `ui-09` show the builder alone
- every scenario opens with its circumstance in one form
- 28 reader tests and `scripts/check-scenarios.sh` pass; checked in the page
- found on the way and added to the triage list as B14: the ready-to-generate card promises a dashboard to a
  person who is not signed in

### 2026-12-24 — The project dashboard: stages 1 and 2 built, scenarios 1 to 3 reviewed

A break from the website's priorities. The user asked for one page showing where the work stands, how the
site is built, how scenarios play out, and usage; the plan in five stages was accepted 2026-12-23 (roadmap H).
- stage 1, where things stand, and stage 2, the mockups and six drafted scenarios, are built and committed
  (2f013ca, 74a0a32); 28 reader tests and `scripts/check-scenarios.sh` pass
- the user went over scenarios 1 to 3 and ruled what a scenario is; the rulings, three fixes and four
  scenarios still to write head `notes/scenarios.md`; none of the fixes is made
- known limit: after a click inside a drawing, the arrow keys go to the drawing, not the dashboard
- the page showed two notes out of step, both left as they are: the *In flight* list in
  `notes/build-plan.md` is dated 2026-12-16, and the roadmap marks C4 `active` though it is paused
- nothing was changed in the website repo

### 2026-12-23 — Triage B4 fixed and live

The card "How should … be shown?" no longer offers List or Table for a data type a person keeps only
one of; the tiles are grayed out with "for a type a person keeps several of" (build-log entry 78).
- a piece that shows other people's records keeps both tiles
- Gallery, Calendar and Checklist are unchanged (ruled by the user, 2026-12-22)
- tested by the user on staging after the full browser run passed on GitHub; `main` fast-forwarded to
  `staging` and pushed (f5e0b2c)
- the rows for B4, B12, F5 and F15 are off `notes/triage.md`; F1's row stays until its "media player and
  timer still wait" note has a home

### 2026-12-21 (fourth session) — The component record reviewed and changed before publishing

A thorough review of the `place.starting.component` definition found it valid and true to the rulings, but
with parts that can't be cleanly changed once others write records with it. The user ruled on everything
(decisions.md, 2026-12-21, sixteenth to eighteenth entries):
- labels, button words and a List's empty words take a mix of typed words and values; a Slot's starting
  component is a list; a text box or file picker matches its input; a Picture or Player needs no input in
  the definition; option names use hyphens
- new rules in `schema/component.md`, among them: a typed link address starts with `http://` or
  `https://`, a Form has one Save button, and what belongs to a row is used only inside its List
- a Toggle's type may have optional fields; a Toggle or Form whose group has no type stops Generate; an
  unlinked Form field is hidden; the handle can stand in for a missing name; a component may show no records
- the definition is published at the end of piece 3, after the starter set, not before it
- triage B13: the wizard skips link fields when it adopts a published type, such as Bluesky's like

The check script was rewritten: it covers every rule in `schema/component.md` but part of rule 26, tries
every setting, and refuses 31 broken copies; all 38 checks pass. The definition's copy in the website repo
was updated, still uncommitted. Open for piece 3: what shows when a value in a label, a button's words or a
List's empty words is empty.

### 2026-12-21 (third session) — The component record's definition written and accepted

Wrote the definition of the `place.starting.component` record, three example components, and the matching
additions to `schema/v0.md`: the saved copies of components, a person's choices, 14 rules and two more
unfinished items that stop Generate. The user accepted the draft and ruled (decisions.md, 2026-12-21,
fourteenth and fifteenth entries):
- a button or link with no page picked stops Generate unless it is left out
- an author can change the words of a component they hold, or leave out what it can do, and still be
  offered its new versions
- leaving out a link keeps what is inside it
- the built-ins stay beside components made of blocks; the checklist, image and gallery are looked at again
  after the starter set

A new script, `scripts/check-component-definition.mjs`, tries the definition, the examples and broken
copies of one; all pass. The new rules in `schema/v0.md` have no automated check yet.

The definition was copied to the website repo's `lexicons/place/starting/component.json`, uncommitted, and
a trial run of the publishing script listed it as the only thing to publish. Nothing is published: the
user wants more time to read it.

An idea for piece 6, not ruled: making a component starts with a few questions, then arranging blocks
beside a live preview.

### 2026-12-21 (second session) — The component record: items 8 to 11 ruled, the list finished

The user ruled the last four of the 11 items for the `place.starting.component` record type, F20's piece
2, and two points around them (decisions.md, 2026-12-21, eighth to thirteenth entries;
`notes/component-builder.md`):
- a component edited inside someone's copy of another stays inside that copy (from a side chat)
- item 8: whoever adds a component can change any of its words without making a copy; looks take a copy
- item 9: a name, an optional description, listing in the library only when the author chooses, and a copy
  that names its original
- item 10: an app keeps a saved copy of each component and takes a new version only when its owner says so
- item 11: the AppSpec holds that copy, and the person's choices on each piece that uses it
- a Slot's starting component is the person's own choice once added, starting at the version the outer
  component's author chose

`schema/v0.md` and the wizard flow are not changed yet: the schema's additions are written with the record
type's definition, and the flow's come with piece 4. The definition has two details to work out: how to
tell that an input or building block is the same one from one version to the next, and how a built-in
placed inside a component stores its settings. Left for piece 6: how someone adds an unlisted component,
and the library's order. The Basecoat trial's two worktrees are still there; the component note points to
the trial's screenshots.

No code changed. Next: write the definition.

### 2026-12-21 — The component record: item 7 ruled, and several record types in one component

The user asked whether the limit of one record type per component had a good reason. It had none on
record, so it was dropped, which reopened parts of items 2, 5 and 6. Seven rulings (decisions.md,
2026-12-21; `notes/component-builder.md`):
- a component can show and act on several types, its inputs grouped by record
- a person can make a new component by copying and editing an existing one, planned with the builder
  (piece 6)
- groups are connected in one of three ways: linked, made by the same person, or not connected
- one List can mix several types
- a component's author marks each group as one record or many, and the app does any repeating
- item 7: a component inside another is fixed in place, or goes in a Slot, the 22nd building block
- Toggle, the 23rd, for likes and bookmarks; words can show counts

Triage F4 now says which part of it this settles. The AppSpec's schema and the wizard flow still don't
change until item 11. No code changed. Next: item 8, what a person can change when they add a component.

### 2026-12-20 — The component record: items 2 to 6 ruled

Design of the `place.starting.component` record type (F20's piece 2) went on, and the user ruled five
more of its 11 items (decisions.md, 2026-12-20, five entries; `notes/component-builder.md`):
- a component lists the inputs it needs, linked to a person's own fields when it is added
- where each building block gets its values
- what shows when a value is empty, with one "show only when" condition on any building block
- List, the 20th building block; a first proposal, a repeat option on Stack, Row and Grid, was dropped
- Form, the 21st, with the app doing every save, change and delete, and always asking before a delete

The AppSpec's schema and the wizard flow still don't change until item 11. No code changed. Next: item
7, how a component marks a place for another component.

### 2026-12-18 (third session) — The component record: the list agreed, the building blocks ruled

Design of piece 2 of F20, the `place.starting.component` record type, began. The user ruled that a
built app gets a copy of each component at Generate, agreed an 11-item list of what the record has to
settle, and ruled the first item: 19 building blocks, their options and how they nest (decisions.md,
2026-12-18 third and fourth entries; `notes/component-builder.md`). The AppSpec's schema and the
wizard flow don't change until item 11, how the AppSpec points to a component. Next: item 2, which
record types a component can show.

### 2026-12-18 (later) — The full browser tests run on GitHub; F20's piece 1 on `main`

A GitHub workflow now runs all 1,086 browser tests on each push to `staging`, split across 12
machines, in about 7 minutes (build-log entry 77). Runs on the user's computer no longer record video
or traces. Both runs so far passed. The first needed a second try for three unsteady tests, which were
then fixed; in the second run one other Firefox test needed a second try, and was left as it is.

The user tried piece 1 on staging, found the generated app good, and pushed `staging` to `main`
(ea46678). No design rulings were made. Next: piece 2, the `place.starting.component` record type.

### 2026-12-18 — F20's piece 1 built; the full browser tests to move to GitHub

Built apps now use Basecoat's Vega style and a theme written from a design-token file, in place of
daisyUI (build-log entry 76). The user reviewed it and kept the page menu as a row of links for now.
Testing showed two weak spots in the default theme, and the user ruled on both: quieter text is
slate-600, and control outlines are slate-500 (decisions.md, both 2026-12-18 entries).

The full browser run overheated the user's computer. From now on only the affected tests run here,
two at a time, and the full set is to run on GitHub at each push to `staging`, before anything moves
to `main` (`notes/build-plan.md`, *In flight*). That setup is the next session's work. Piece 1 is
not pushed and has had no full browser run on its finished code.

### 2026-12-17 (later) — F20's default theme ruled: Slate turned toward navy, light only

Built a local preview of one sample app screen from Basecoat's real stylesheets
(`../worktrees/theme-preview`, outside both repos): Slate with Vega, Stone with Nova, then three
bluer takes on Slate with Vega. The user ruled Vega's shape with Slate grays, navy main buttons
and a pale blue wash, and that built apps stay light for now (decisions.md, seventh entry of
2026-12-17; colors in `notes/component-builder.md`, piece 1). The color values were checked
against Tailwind's palette file. The user committed the ruling (775f596).

### 2026-12-17 — F20's building order ruled; B12 fixed

Proposed a building order for F20; the user wanted Inlay replaced before it is removed, so the
ruled order is Basecoat and tokens, the record type, a starter set of our own components saved as
records, the swap in the wizard, then themes, the builder and the library (decisions.md, sixth
entry of 2026-12-17). Not taken: building it all on staging first, and built-ins as the
replacements. B12 became priority 1, fixed first: the browser tests now load a built app's
stylesheet as text, so their scans see the real look; all 1,086 browser and 1,457 unit tests pass
(build-log 75). Committed and pushed by the user's go-ahead: the website on `staging` (0b18940),
which ended the Basecoat trial there, and these notes (f4914d4).

### 2026-12-16 (later) — Basecoat trial on staging; sign-in works

Deployed the Basecoat trial to staging by hand from the trial folder, with no commit or push,
after re-running its type check and unit tests (1,457 pass). The live site was untouched. The
user made and deployed an app on staging and signed in to it with a real account: sign-in
worked, which finishes the trial. Staging runs the trial until the next push to its branch.
Next: the seven decisions one at a time; the first is not yet put.

### 2026-12-16 — F8 answered; F20 opened, with a Basecoat trial; B12 found

F8: Inlay components still work while inlay.at is down because the wizard lists them from
their authors' own servers and builds them in at Generate (build-log 74). With inlay.at gone
there is no place to find, build or combine components, so F20 opens that
(`notes/component-builder.md`). Researched the user's agentic-todos approach (token generator,
design tokens, app.css, Tailwind, shadcn on Base UI) and Inlay. Base UI is React-only; the user
asked that built apps stay plain TypeScript, so the proposal uses Basecoat, shadcn's look
without React, with the same tokens, and borrows Inlay's design without hosting it. A throwaway
trial (`../worktrees/basecoat-trial`, never merged) switched built apps from daisyUI to
Basecoat: all tests and accessibility scans pass, 12 KB more per app; the staging check waits
for the user. Found B12: the browser tests run built apps with an empty stylesheet. F4 keeps its
first two parts; its third moved to F20. My button "Add them to F20" was ambiguous, and I first
moved all three; the user corrected it.

### 2026-12-15 (later) — B11 tested and live; F19 added

The card "How should … be shown?" had a Text tile that saved an empty block and a "Written
content" row under the Inlay heading that asked for the blocks. Ruled (build-log 73): one Text
tile that asks for the blocks; "text" leaves the schema's built-in kinds; saved designs move
to record version 3, an old Text piece left with its look unchosen. Schema and flow updated.
Built on `staging`, tested by the user, `main` fast-forwarded and pushed (1c9dded live). Added
F19, content from saved data in any Text block. The user corrected my wording: a ruling is a
record of reasons for him, not a gate, and DQ-46 never named content from saved data.

### 2026-12-15 — B3 and B6 tested and live; HappyView to be self-hosted

B3 as written (a double click starting two deploys) wasn't possible: the dialog swaps Deploy for
Stop at once. The real gaps were Stop or a time-out followed by Continue or Retry while the
server still copied files, two tabs (B6), and a deploy failing partway. Ruled (build-log 72):
each deploy writes into a folder of its own and switches to it in one step. Built on `staging`
(eeb7c2d), tested by the user, pushed live. A Title shown at the bottom of a deployed app was
the desktop layout's own order, not a bug. The user: assume no HappyProto invite, so F6 self-hosts
HappyView. Proposed next: B8, F17, F3.

### 2026-12-13 — B10 tested and live

Ruled by the user (build-log 71): deleting an app takes its deployed copy down before erasing
its design, nothing deleted if that fails; the take-down reuses the deploy token; a deploy
frees a name held by one of the person's apps whose design is gone. Built on `staging`
(e6a7a59), tested by the user on staging with "Plans", then pushed live. Saved a memory: keep
"today" and "proposed" apart in every proposal.

### 2026-12-11 (later) — B7 tested and live; B10 added

A search-only copy of the Plans test file (`plans-search-only.appspec.json`, on the user's
Desktop) let the user add the filter after the search box; `plans.appspec.json` covered the
other order. Both generated, and search and filter worked together in both deployed apps.
`main` fast-forwarded to `staging` and pushed (e6ee147 live); B7 removed from triage. A
deploy refused "Plans" because a deleted app still held its address: added B10 (deleting an
app leaves its site running and its address held).

### 2026-12-11 — B7 fixed on staging; four triage items added

Wrote steps to reproduce B7 (a new Planner app, 47 card answers) and confirmed it through the
wizard's own cards. Added B8 (a reused type's choice field comes back as text), B9 (the
share-one-component card offers only all or none), F16 (working back from a component to a
new requirement or type), and a "Wizard cards: wording and help" section holding F13, F14 and
new F17 (the saved-information card misleads for filters and search boxes). The user ruled to
drop both rules that left a search box's plain link unfinished (decisions 2026-12-11); the
fix is on `staging`, pushed, awaiting the user's test.

### 2026-12-10 — Calendar tested and live (F1 done)

A starter test file, "Plans" (a Plan type with a date, a form, a filter and a calendar opening
each plan's page), on the user's Desktop, checked against the website's validator and its
file-opening readiness check. Opening it with a search box too found B7: a search box and a
filter can't narrow the same component. The user tested the calendar on staging; it passed;
staging fast-forwarded into main and pushed (41eb36a live). F1's ruled set is all live.

### 2026-12-09 — Calendar built, on staging (F1)

The calendar component built per build-log 68, its open calls recorded there: tile and card in
the wizard, month grid in built apps, narrowed by search box and filter, rules 117–119 in the
schema (41eb36a website, ba8ed17 notes). Drawn in a browser with a stand-in sign-in at wide and
narrow widths. First change through the staging branch: Workers Builds built only staging; the
live site was untouched. Found: VS Code's Commit button commits to the branch shown at the
bottom left, and uncommitted changes follow a branch switch; wrangler 4.168 refuses Node 20.

### 2026-12-09 — Staging copy set up and tested (F15)

Code: one build switch, `CLOUDFLARE_ENV=staging`, gives the staging worker its section of the
Cloudflare config and tells the page and worker they are on staging; staging apps get
`--stg` labels, which the live site refuses (e30c666). Setup with the user: bucket, worker
built from the `staging` branch, three secrets, Cloudflare Access with a bypass for the four
open paths. Found on the way (build-log 69): the deploy ignores `--env`; a custom domain lost
to the live wildcard route, so both staging addresses are routes; the old @starting.place app
password was dead after the user's password reset, so live and staging each got a new one;
`!` commands can't answer prompts (an empty secret was stored once, then replaced); the lock's
rule must be Emails. The grocery list example generated, published, deployed and saved a
record on staging. 21 stale local branches deleted from the website repo.

### 2026-12-07 — Calendar ruled (F1); staging planned (F15)

The user took all three leans on the calendar (build-log 68): one data type, a month grid with
a narrow-screen list of days, narrowable by the search box and filter; it waits for staging.
Local testing can't sign in to a built app, so the user chose a staging copy first (build-log
69, triage F15): staging.starting.place behind Cloudflare Access, its test apps open at
`<label>--stg.starting.place` (the free certificate covers one level only), its own worker and
bucket from a `staging` branch, sharing the live publishing account, signed in with the user's
own account. A separate staging name prefix and a test account were weighed and dropped.
`recipes--staging` was dropped because live labels already use `--`.

### 2026-12-06 — Filter component (F1), live; triage numbered

The user ruled the filter through DQ-69 + DQ-70's typed input rather than the search box's way
(build-log 67): a "Filter" tile, a card for the choice field, and the linking question adds the
matching input to the list it narrows; built apps show "All" and a button per value. 1424 unit
tests and the full browser suite passed; pushed (6d848ce), and the user tested it live with
`~/Desktop/recipe-box-filter.appspec.json`. Triage priorities became 1, 2, 3; added F12 (handle
suggestions in built apps, 3), F13 (one card for a split answer's two halves, 3) and F14 (help
on every card, 2). README's stale design-thread line replaced: the older threads are paused
until version 1 (generator-spec items 2 to 12 were decided in build-log 40).

### 2026-12-05 — Search box component (F1), pushed

The user ruled the search box as proposed (build-log 66): a "Search box" tile for a piece that
shows no data, linked through the existing linking question to a list, table, gallery or
checklist; in built apps it keeps the records whose text fields contain every word typed, and
says "No matches." A background agent built it; 1412 unit tests and the components browser test
passed. Schema, the flow's T12 and the screen spec's tile count updated. Local testing could not
publish or sign in to a built app, so the wizard was committed and pushed (68ad65e) for the
user to test live with a recipe-box AppSpec on their Desktop. Also fixed the user's status line,
which overcounted context since Opus 5.5 reports a 1M window.

### 2026-12-04 — Image and gallery components (F1, B2), live

The user ruled how image and gallery work (build-log 64): two tiles, grayed out without a
picture field, a short card for the picture and an optional caption; list and table show a
small picture (B2, removed from triage). Schema rules 114 to 116, the flow's T12 and the screen
spec updated. A profile test found adopted types' fields were picked only after the kind, so
Image, Gallery and Checklist showed grayed out; fixed (entry 65), and the user saw their avatar
in a built app. Claude first misreported the browser tests as passing (piped through `tail`);
the real failures were stale tile counts, fixed. Committed and pushed: 5e86719, c2ce53d,
322f6de, e598ad1.

### 2026-12-04 — F1's first components chosen; pinned-reply pane

Claude listed what built apps draw today and why placeholders appear (other people's
records, F3 and F6; combinations, F4; components described in the person's own words), then
proposed six new kinds. The user chose image (with gallery, fixing B2), search box, filter
and calendar, in that order; media player and timer wait (build-log 63). Outside the repo:
the topics pane mod gained Topics / Pinned / Pick a reply buttons and a `/pin` command.

### 2026-12-04 — Created date on every new data type (F5), live

The user ruled F5's six calls (build-log 62): every type the wizard makes starts with a locked
`createdAt` field, counted and shown in its field list; older saved types are left alone;
built apps set it at the first save, keep it on edits, leave it out of forms and show it on a
record. Schema rule 113 and the flow's T8 and T9 updated. All unit and three-browser tests
passed; committed (f488e13, b2f0d0d) and pushed live by the user. New triage row F11: the
"which field lists the people" question offers fields of any kind.

### 2026-12-03 — HappyView trial done; hosted first

A helper agent ran HappyView locally: a built app's list showed records from anyone through
it; one server can serve many apps, queries sort by any field, reads need no sign-in. The
user ruled: try a free or cheap hosted service (HappyProto) first, self-host only if it
fails us, and starting.place's account owns a self-hosted server. Results in
`notes/happyview.md`, committed. Built apps save no created date, so "newest first" came out
wrong, which backs F5 (the 2026-09-04 ordering ruling already called for it). The topics pane
now loads from `~/.claude/mods/topics` in every session.

### 2026-12-03 (later) — daisyUI look live; HappyView chosen to try

Built apps now take daisyUI's look (build-log 61), with a darker placeholder border and an
outlined Sign Out the user approved from screenshots; committed and pushed by the user, the
trial branch and folders deleted. A theme picker is triage F10. The user confirmed the
component-picture fix in the browser. "Bluesky appview" is the right heading for profile
reads and stays. Reading records from anyone needs an appview; HappyView (happyview.dev) was
read about, and a local trial is next, before F1 (`notes/happyview.md`). The topics pane now
keeps its list across `/clear`.

### 2026-12-03 — the experiment ends; one design repo, public; triage list

The design clone was merged in with its history and deleted; this repo went public after a
gitleaks scan of both repos found nothing; hosting setup details moved to a private file and
out of the READMEs and the log. The experiment ended: its files are now `notes/build-plan.md`
and `notes/build-log.md`, and the website code follows this repo's rules (the user approves
commits and rules on design calls). New `notes/triage.md` is the one ordered list of what to
do next; the roadmap points to it. Fixed and live: views drew a component as its old look
(build-log 59); the publish script takes its login file from a setting (60). A daisyUI trial
for built apps' look waits on the user's review. A topics pane for following parallel threads
was built as a Claude Code add-on for this session.

### 2026-11-30 — deploy experiment: previews, open source, conference proposal

Nothing changed here. For the user's Atmosphere 2027 proposal: the landing tour (mockup 17)
and the builder tour (mockup 23) went online as design previews at
https://starting.place/preview/, made from this repo's mockups with the notes removed. The
wizard's code is public at https://github.com/YetAnotherJonWilson/starting-place (MIT, one
fresh commit), and a push to its `main` now deploys through Cloudflare's builds. Stage 5's
inventory and brief are written and held, with eight calls to make before workers start.
Detail: build-log entries 56 to 58.

### 2026-11-30 — deploy experiment, stage 4 live

Worked only in the experiment's two clones; nothing changed here. Stage 4 is hosted and
checked live with the user: publishing a new data type, building, deploying, signing in to a
deployed app and saving there all work. Fixed along the way: the sign-in box remembers and
suggests handles; generated apps build Inlay components and read the person's own record;
a deployed app asks to write only what it saves; an unchanged app no longer shows as changed.
Two rulings change this repo's spec and wait to be brought back: an Inlay component's fields
come from its template (DQ-19, DQ-56), and each deployed app gets its own subdomain, since apps
on the wizard's own address shared sign-ins (§ 7 item 5). Detail: build-log entries 47
to 55.

### 2026-11-30 — deploy experiment, stage 4

Worked only in the experiment's two clones; nothing changed here. The hosted sign-in and
saving now work. Stage 4 (Generate) was built and merged: the generator, the browser-ready
copy of each app, the breaking-records comparison, the worker's publish and deploy routes,
and the generate dialog, tested in three browsers. It leaves out the dashboard, permission
and listing steps until stage 5. My calls for the generator spec's open items 2 to 12, and
what each piece built, are `notes/build-log.md` entries 40 to 46.

### 2026-11-30 — deploy experiment, hosting

Worked only in the experiment's two clones; nothing changed here. A question already asked now
comes back when the person asks for it ("go to it", "Continue in dialog workflow", Resume),
the user's extension of `builder/ui-spec.md` § 1 item 5 for the experiment, not yet ruled here.
The site is hosted at https://starting.place (moved to Cloudflare from DigitalOcean's DNS), with
the builder's lexicon published in a new `@starting.place` account; the first hosted sign-in
failed at Bluesky, most likely the old DNS. Experiment-log entries 38 and 39.

### 2026-11-29 — deploy experiment, stage 3

Worked only in the experiment's two clones; nothing changed here. Stage 3 (sign-in, saving to
the repo, the landing's cards, the dashboard's shelf) was built and tried by the user with a
real account. The user named the wizard's domain, starting.place, and its record types,
`place.starting.appDesign` and `place.starting.pageLayout`; ruled the first page's card words
and an order card; and found two bugs in a deleted data type's returning question, fixed. All
of it is in `notes/build-log.md`, entries 31 to 37.

### 2026-11-29 — deploy experiment, stage 2

Worked only in the experiment's two clones (`../appspec-wizard-deploy`,
`../appspec-design-deploy`); nothing changed here. Stage 2 of finishing the wizard to
deployable was built and tried by the user; its calls and the user's rulings made there are in
`notes/build-log.md`, entries 16 to 30.

### 2026-11-28 — the attach card ruled; one skip for every card

The attach-a-data-type card (T6) was drawn as scenario K of `ui-09` and ruled as drawn
(decisions 2026-11-28): "What saved information does … involve?", asked again with Nothing else
first and a type already attached greyed; scenario C step 1 reworded to match. Then how Skip
for now reaches the engine (second entry): one skip, the same from every card, a step of its
own that writes nothing, marks the question asked and queues what the template names; T6's
skip choice retired; T0 and T9-external-id keep accepting an empty answer. Third entry: the
engine refuses a skip on the three questions whose cards offer none. `notes/wizard-flow.md`
carries all three; the engine's side is owed to the step's tasks. Appendix B: `ui-09` rows
updated.

### 2026-11-28 (after midnight) — the two wording cards ruled

The roadmap's card list called the action card (scenario D of `ui-09`) next, though it was
accepted as drawn 2026-09-20; marked done. Its twin for what the app shows was drawn as
scenario J and ruled as drawn (decisions 2026-11-27, thirteenth and fourteenth): "What does
the app show? Keep just those words.", with one explanation for saved information and one for
nothing saved; the action card reworded to "Trim this down to the action and what it acts
on."; a piece from the pieces card meets neither card and goes straight to attaching a data
type or grouping into components. `notes/wizard-flow.md` T3.5, T4, T5 and the diagram carry
it; the engine's side is owed to the step's tasks. On the way, the mockup's card sat off its
arrow for a low requirement; placing the card on its item is left to the build task, not a
ruling. Appendix B: `ui-09` row and table 3 updated; `ui-01` checked; `ui-08` checked.

### 2026-11-27 (late night) — the keep-as-one-or-break-down card ruled

The second card of the second path step, keeping an answer as one requirement or breaking it
into pieces, was drawn as scenario I of `ui-09` and ruled as drawn (decisions 2026-11-27,
eleventh and twelfth). Ruled on the way: no step to edit the kept sentence, so § 1 item 15's
pre-filled list lost it; each new piece takes its kind from a dropdown, worded from the Both
choice after Both; no promise of splitting later; the already-made pick reworded; the engine
to refuse a breakdown of fewer than two pieces or no new one. `notes/wizard-flow.md` T3.5
carries the rulings so far; its words and the engine's are owed to the step's tasks.
Appendix B: `ui-01` checked; `ui-08` checked.

### 2026-11-27 (night) — the second path step's reach ruled; the sort-an-answer cards drawn

The user ruled how far the second path step reaches: through the first data type, taking every
branch on the way, the whose-records question and all behind it included (decisions
2026-11-27, seventh to ninth). The cards it crosses were listed with what each lacks, now in
roadmap C4. The first, sorting an answer, was drawn as scenario H of `ui-09` and ruled as
drawn (tenth); a bug in the mockup, two choices staying picked at once, was fixed across all
scenarios. How Skip for now reaches the engine was left unruled at the user's word; it returns
at the attach-data card. Commits `7644609`, `44612ad`.

### 2026-11-27 (late) — the first path built: tasks 14, 25 and 15 done and merged

Task 14, the browser's session around the engine, passed review first time and was merged
(`0cb8e61`). Its one reservation became DQ-80: the record of an engine crash, as opposed to a
refusal, says neither the answer nor the document. Ruled by the user: a third kind,
`where: "engine"`; task 25 drafted, run and merged (`40ec1eb`). Task 15, the first path, three
questions on dialog cards ending on an answer card, passed first time and was merged
(`caa0667`), 702 unit and 108 browser tests. The user looked at the running page one item at a
time and accepted its four visible choices: the title line alone, no label on the sentence box,
the answer card without its second line, the third card over the list at 360px; and the
worker's two departures (the box's name set on it directly, a third of a second's lock after the
last answer). Actual costs: 14 about 6 minutes and 136k tokens, 25 about 3 minutes and 70k, 15
about 19 minutes and 289k, each well under estimate. Ruled: the view layout tree (C9, C10) need
not precede the next path step, only the views question.

### 2026-11-27 (evening) — task 12 done and merged: the engine makes every new item's id

Before the run the user ruled two process changes: a task draft gives the code its right
shape and names the existing tests that change with it (applied to task 12), and the
test-writer and worker commit on the task branch themselves, one-line messages, no
attribution, with the session listing the branch's commits after the run, before any merge.
The first allow rules did not cover the agents' chained `cd … && git commit` into the task
folder, outside the project; the folders are now part of the project and the agents commit
with two plain `git -C` commands, which worked. Ruled: example 21 keeps `c-feed-viewer`,
handed in by its replay. Task 12 walled twice on lines its draft left out of Scope (the
combine's two callers, a T15 route that read ids from the answer, two tests); the user
widened it each time. It passed review first time; the session fixed two stale comments the
review found; merged as `21c7f16`, 691 tests. Ruled no: `scripts/task-worktree.sh` stays
as it is; a task that changes packages gets its own install by hand, as task 24 did.

### 2026-11-27 (afternoon) — task 24 done and merged: the engine's security alerts cleared

`npm audit` in `../appspec-wizard` showed six alerts in its build and test tools, two
critical (tinypool, inside Vitest 3). The user ruled the bar is no high or critical alert,
not zero, and that vite-node, which `npm run wizard` uses and only Vitest 3 brought in, is
listed directly. Task 24 moved Vitest to 4.1.12 and added vite-node 5.3.0 (the newest that
works with Vite 7); nothing broke and no test changed. The worktree script links the main
checkout's packages, so the session gave the worktree its own install first. Every review
failed on the missing commit until the session committed after the user's OK; the fourth
passed, merged as `149e4a0`, 654 tests, no alerts left. Tasks 11, 22, 23 and 24 archived;
their branches and worktrees removed. Also found: Sucrase, which the user remembered as an
engine dependency, is the generator's, ruled under generator spec item 1.

### 2026-11-27 (morning) — tasks 22, 23 and 11 done and merged; one ruling

Task 22 (a question's choices are one list) ran after the user read its table: done, merged
as `e118c2f`. Its one reservation, a stale comment in `problems.ts`, went into task 23's Work.
Task 23 (a refusal says which part of the answer is wrong; a bug is not a refusal) walled on
the engine's own event errors, which the new rule turned into bugs; the user ruled they throw
a refusal (`notes/decisions.md` 2026-11-27, fifth), and accepted the `problemsOf` import edit.
Done, merged as `540afd2`; six messages keep an empty pointer, each with its reason. Task 11
(each unfinished item a record) was checked against "Existing tests follow the code" and
gained a step naming the tests that write out a document; its first run stopped on two Done
check paths that disagreed with the schema, fixed to the schema's. Done after three reviews
(the first found an out-of-scope helper and a weakened order check), merged as `a48237f`,
652 tests. Every run stopped at the commit, as expected; the session committed each after the
user's OK.

### 2026-11-27 — task 18 done and merged; one list of choices ruled; tasks 22 and 23 drafted

Task 18 (each question checks its answer before writing) ran. Its first run stopped at the
test-writer on a defect in the task: two questions have no required part. Its second
stopped at a wall, an old test expecting an unknown requirement id to be ignored. Both were
ruled (`notes/decisions.md` 2026-11-26, fifteenth and sixteenth), review passed, and it
merged into `../appspec-wizard` main as `f47e385`, 585 tests. The merge script declined,
the task having open questions, so the session merged by hand at the user's word.

The user found that task 20 had added a second list, `choiceLabels`, beside `choices` so
that no existing test would change. An audit of tasks 09, 16, 17, 20 and 21 found that
case and a few smaller duplications, none needing a rerun. Four rulings followed
(`notes/decisions.md` 2026-11-27): a question's choices are one list; a choice's value is
the piece of the answer it settles, for every question; the eight questions whose choices
wait for their cards keep task 18's checks (DQ-78 closed); the checks' sentences stand as
written (DQ-79). The flow's "A question's words" and `builder/ui-spec.md` § 3 item 8 carry
them.

Drafted: task 22 (one list of choices, one title, the driver's doubled `error` removed) and
task 23 (a question's refusal names the part of the answer at fault; a bug is no longer
reported as a refusal). Tasks 12 and 15 were brought in line. `notes/task-format.md` gained
"Existing tests follow the code", merged by the user from a branch. The roadmap gained the
unruled question of how Skip for now reaches the engine. Tasks 17, 18 and 20 moved to
`archive/tasks/`.

### 2026-11-26 (late night) — task 20 done and merged; the exit and adding another thing ruled

Task 20 (the engine gives the first three questions in their finished words) ran: the
pipeline stopped at the commit as usual, the user approved the message, review passed, and
it merged into `../appspec-wizard` main as `c180259`, 529 unit tests. The worktree and
branch are removed.

Three rulings (`notes/decisions.md` 2026-11-26, twelfth to fourteenth). The third question's
exit, "That's everything", is a label in its own slot and not a choice; the card carries the
label only. Adding another thing is not offered while the wizard's own "Anything else" card
is waiting: the browser UI withholds the control and the engine does not refuse the request
(DQ-76); this revises one sentence of DQ-61, the request being no longer a way to interrupt.
With no kind of app set, the third question takes the wording for `mixed` (DQ-77). The flow's
T2 and list of a question's words, `builder/ui-spec.md` § 5 and three engine comments carry
them.

### 2026-11-26 (night) — task 17 done and merged; generator spec item 1 ruled

Task 17 (the engine checks the whole document after every answer) ran, stopped on five things
the new check refused, was widened by ruling and finished: review passed on the first attempt,
merged into `../appspec-wizard` main as `abdd887`, 516 unit tests. The rulings
(`notes/decisions.md` 2026-11-26, seventh): two old saved documents archived unedited (apps 22
and 24's `refactor` copy; app 22 has no current document until run again), three tests'
setups corrected, sentences for a component's and a read's name in use (flow T15, T16), a
lexicon adopted twice refused by the whole-document check, the three reserved field names
left to task 18, whose draft now names them.

Generator spec item 1, ruled in three points (eighth to eleventh): a generated app is
TypeScript, the ZIP holding the source as a normal project and the deployed copy being that
source with its types stripped in the browser by Sucrase, the atproto libraries packed and
named by an import map; two file lists, one for each output, the project gaining
`appspec.json`; and what is carried from the old generator's code. The eighth entry's plain
JavaScript was replaced the same day, after the user caught that its file list dropped what a
developer needs from the ZIP; the replacement was tested on the old generator's real output
first. Found beside it: the old generator's output fails TypeScript's type check.

Next: run task 20 (ready); task 18 is a draft to read; generator spec item 2.

### 2026-11-26 (evening) — the three open questions ruled; a fourth choice on the first card

Ruled, each in `notes/decisions.md` under 2026-11-26: an accented letter becomes its plain
form before a name is folded, and ø, ß, æ and ł are dropped (second); the third question's
words on its first asking, accepted as drafted (third); the first card is answered only by
picking a choice, and gains a fourth, "It keeps no data" (fourth); the third question's words
when the person starts a new thing, "Another thing" (fifth), and when the wizard asks again,
"Anything else" with the way out "That's everything" (sixth). Applied the same session, by
the session and not by a task: the schema's name rule, the flow's T0 and T2, both drawings of
the first card, and in the engine the accent stripping and the first card's four choices.
Engine main `4c16b01`, 233 unit tests. Task 20's text grew to carry the fourth choice and
all three situations of the third question; its estimate is unchanged.
Mockup rows: `ui-08` checked; `ui-09` checked.

### 2026-11-26 (later) — tasks 09, 19 and 13 run and merged; the letters of a folded name ruled (DQ-75)

Task 09 gave the engine a refusal as a list of records and the name rule's two functions;
task 19 wrote the finished words of the first two questions into the flow and drafted the
third's; task 13 set up the browser UI: an empty themed page, `npm run dev` and
`npm run check`. Engine main `9862798`, 231 unit tests and 57 browser tests. In every run the
agents' commits were refused, the task stopped as walled, and the session made the commit at
the user's word and sent the task to the reviewer itself. Ruled: only a to z and 0 to 9
count when a name is folded (DQ-75; `notes/decisions.md`, 2026-11-26); the page's title is
"App Wizard"; the hidden heading and `jsdom` stay. Captured: roadmap C13, where the engine
repo's tests live and what they are called; the audit notice on the engine repo's
development packages (roadmap E). Not ruled: accented letters when a name is folded; the
third question's draft words; two gaps task 19 left in the flow.

### 2026-11-26 — tasks 10 and 21 run and merged; a record's path ruled (DQ-74)

Task 10 wrote the fifteen unfinished items into `schema/v0.md`, each with a path, a
condition and a sentence; the user accepted the sentences with the fifth reworded. Its
reservation became DQ-74, ruled the same session: a record's path is the keys and positions
from the top of the document, counted from 0, for a refusal and an unfinished item alike
(`notes/decisions.md`, 2026-11-25, tenth); tasks 09 and 11 and `builder/ui-spec.md` § 3 item
8 follow it. Task 21 gave the engine's two examples and their tests the ruled checklist
keys; engine main `8483b3b`, 197 tests. The test-writer's commit there was refused by a
permission check and the session made it at the user's word. Agreed: the session may commit
on a task's branch once the user has seen the message. Raised and not ruled: a fixed form
for the worker's commit messages, which reach main at the merge.

### 2026-11-25 (late night) — the failing test fixed; the test-writer's rule; task 10 marked ready

The two tests in `../appspec-wizard`'s `src/engine/16-remove-widgets-from-the-engine.test.ts`
that read the branch's own changes are removed; `npm test` on its main passes, 189 tests in
25 files (`e7ff4ff`). Its `.gitignore` line is now `node_modules`, so the link a task's
worktree makes is ignored too. `.claude/agents/test-writer.md` now says no test reads a
branch's changes or holds a count later tasks add to, and such conditions are listed for the
reviewer; `.claude/agents/task-review.md` says the reviewer runs every command of the check
itself. Both were changed on main at the user's word. The user marked task 10 `ready`.

### 2026-11-25 (night) — the flow read for skipped questions; fifteen unfinished items; a failing test on the engine's main

`notes/wizard-flow.md` was read question by question for what a skipped question leaves.
Four more unfinished items were ruled into task 10, fifteen in all. A checklist's setting got
its four keys and rules 108 to 111, with task 21 drafted for the engine's fixtures and task
17 moved after it. The questions that finish an answer held only in the session lost their
"Skip for now" (`notes/decisions.md`, 2026-11-25, seventh to ninth). The worktree and branch
`task/16` are removed. Found and not fixed: `npm test` on `../appspec-wizard` main fails one
test, in `src/engine/16-remove-widgets-from-the-engine.test.ts`, which checks that the
branch's changes name three files and so fails once merged; its neighbor, "no test or
fixture differs from the branch's start", will fail on any later task that edits one. Two
parts to the fix: remove those two tests, and change the test-writer's definition so checks
of a branch's changes do not go into tests that stay.

### 2026-11-25 (evening) — task 16 run; three unfinished items added to task 10

Task 16, the first engine task through the pipeline, passed review on its first attempt in
about 4 minutes and is merged into `../appspec-wizard` main: the unused widgets list is gone
and 191 tests pass. The merge gate script failed on a relative task path when given another
repo; fixed on main at the user's word. Reading task 10, the user asked whether its list of
unfinished items had had the pass the validity list had; it had not. `## Shape` was read
through in the session and three items were ruled in: an open component not accepted, a data
requirement with no data attached, and a data type with no fields (`notes/decisions.md`,
2026-11-25, fourth to sixth). Tasks 10 and 11 carry eleven; both are drafts. Not done: the
flow doc read question by question for what a skipped question leaves; the worktree and
branch `task/16` in `../appspec-wizard` still stand.

### 2026-11-25 (later) — the task drafts' questions answered

The seven questions task drafting had left, and an eighth that came up, were put to the user
one at a time and ruled (`notes/decisions.md`, 2026-11-25, third). Task 09 became a chain of
three (09, 17, 18). The first path now waits on the first three questions' finished words,
drafted as tasks 19 (the flow) and 20 (the engine). Tasks 09 to 20 are drafts with no open
question; none is marked ready. No code changed and no task ran.

### 2026-11-25 — the validity list completed, its readings ruled, the wizard's own fields renamed

The list in `schema/v0.md` § Validity was read against `## Shape` again and completed on
main, without a task: 82 rules became 107, under four new headings. One rule was wrong: the
condition that an edge's source binds a `do-ui` requirement held for every edge and would
have refused a list that opens a detail page; it now holds only for an edge to a component,
as the engine applies it. Five readings were put to the user one at a time and ruled. The
wizard's own three fields were ruled to be named `id`, `importedFrom` and `userEdited`, with
no underscore and the names reserved; the rename is done in both repos, and the engine's 187
tests pass. The engine's refusal of a reserved name has no task yet (roadmap C4). Details:
`notes/decisions.md`, 2026-11-25 and (second). Next: the questions task drafting left, then
the generator's item 1.

### 2026-11-24 (third) — DQ-73 ruled

DQ-73 was ruled in three parts. The check of the whole document holds every condition the
schema states; the six kinds are headings only. A data type's `origin` may sit on any type,
new or adopted. The wizard adds no field to an adopted format, after the lexicon spec's advice
against it, so the shared `id`, the per-record source and the edited-since-import flag stay
off an adopted type. A repeating import into an adopted format was left unruled. The schema,
the coverage matrix, § 3 item 8 and roadmap C4 carry it; task 09 now waits on the schema's
list being completed against `## Shape`, which has no task yet. Details: `notes/decisions.md`,
2026-11-24 (sixth). Next: draft that task, then the questions task drafting left, then the
generator's item 1.

### 2026-11-24 (second) — DQ-72 ruled, and a list's edge to a page

DQ-72 was ruled as five principles: the check after each answer refuses what is wrong, and
what is only missing waits as a hole while a question still to come will fill it. Checking
the other conditional rules against the question order found the same in an `enum` field's
values and an `object-list` field's fields, and a bare `parameterizes` edge left short when
its target component gains an input. So `mergeIdentity` leaves the working list, a
component's realization reads "at most one", four holes join the engine's four, and the
edge's question is asked again when its target gains an input. Then ruled: a list's edge to a
page is always the bare id; a page with two inputs of the list's record type is a noted gap.
Schema rules renumbered 20 to 82; the flow, § 3 item 8 and roadmap C4 carry it; tasks 09 to
11 redrafted, still drafts. The engine's asking again has no task yet. Details:
`notes/decisions.md`, 2026-11-24 (fourth) and (fifth). Next: DQ-73, then the questions task
drafting left, then the generator's item 1.

### 2026-11-24 — the first tasks drafted, task 08 run, ids and widgets ruled, the generator spec opened

Tasks 08 to 15 were drafted by the task-preparer from `builder/ui-spec.md` § 5 items 5 and
10; it left eight questions. Task 08 (the validity rules and the name rule in the schema and
the flow) ran and passed on the first attempt with two reservations, queued as DQ-72 and
DQ-73, and was merged. Question 1 was ruled: the engine makes every new item's id, the
kind's letters and one more than the highest number in use, counting ids and references; a
supplied id already in use is refused; the group made by combining two components is
numbered like the rest. Written into § 3 item 8, the schema and the flow; task 12 redrafted
for every kind. Out of that, the unused widgets list was removed from the schema, a shared
definition for several components noted on roadmap E, and task 16 drafted for the engine.
The generator spec was opened in `builder/generator-spec.md` with a twelve-item scope list,
no item discussed. The secret scan before going public became a to-do. Details:
`notes/decisions.md`, 2026-11-24 and (second) and (third). Next: DQ-72 and DQ-73, then
questions 2 to 8, then the generator's item 1.

### 2026-11-23 (fifth) — a Done that cannot save while arranging ruled; the "Where we are" paragraph rewritten

Two things. First, the finding the day's earlier session left unruled: what happens when a
person arranging their page presses Done and the save fails. Drawn as scenes 5 to 8 of
`mockups/ui-31-page-background.html` and ruled as drawn: nothing is saved and arranging
stays open whatever the cause; a banner under the header gives the reason and one button,
"Stop without saving", which drops the changes and shows the page as last saved; the same
banner for the network gone and for a picture not saved; nothing retries by itself; a page
rearranged elsewhere gets no rule. Written into § 7 item 6 point 5, § 7 item 7 point 6 and
Appendix B. No data side: nothing new is stored. Second, the paragraph at the top of
`builder/ui-spec.md` rewritten to an eight-item checklist the user accepted as drafted.
Details: `notes/decisions.md`, 2026-11-23 (fourth) and (fifth). Both committed. Next: the
user picks between roadmap C12 and drafting the first tasks.

### 2026-11-23 (fourth) — where a person chooses the page's background drawn and ruled as drawn

The fifth of the six drawings Appendix B owed: `mockups/ui-31-page-background.html`, four
scenes with a working panel, its six proposals ruled one at a time and the drawing ruled as
drawn the same session, the words on screen with it. Ruled: a Background button in the
header while arranging; the change previewed at once and saved at Done; a color or a
picture; light or dark text, the wizard's pick and the person's to switch; a picture saved
in the person's repo with a standing line saying so, no fourth first-time notice; a new page
starts on cream with dark text; two sentences, ruled in words, for a picture that cannot be
read or saved, nothing saved at Done when it fails. Written into § 7 item 7 point 6, § 6 and Appendix B. Data
side: roadmap C11's entry for the arrangement record. Details: `notes/decisions.md`,
2026-11-23 (third). Next: the spec's "Where we are" paragraph, its checklist first; the last
drawing owed waits on roadmap C9.

### 2026-11-23 (third) — the data type's form drawn and ruled as drawn

The fourth of the six drawings Appendix B owed: `mockups/ui-30-data-type-form.html`, a
working form, gone through in ten things and ruled as drawn the same session, the words on
screen with it. Ruled with it: the corner × closes and Delete is a button in the bottom row;
at Save a check for a removed field that a list is sorted by, filtered by or started from,
for which the engine's trial run is extended to a changed item and its incomplete list gains
an entry; "Marked incomplete:" in the delete confirm; the missing-answer wording about
working together in `ui-04`, `ui-02`, `ui-10`, `ui-23` and `ui-24`; the text beside the
Private switch, in `ui-19` too. Written into § 1 items 17 and 18, § 3 item 3 and Appendix B.
Data side: three entries on roadmap C4's list. Mockup rows: `ui-01` checked; `ui-02` checked;
`ui-03` checked; `ui-04` checked; `ui-08` checked; `ui-10` checked; `ui-22` checked; `ui-23`
checked; `ui-24` checked; `ui-28` checked. Details: `notes/decisions.md`, 2026-11-23
(second). Next: the two drawings still owed, the page's background first.

### 2026-11-23 (second) — moving a component by taps and by keyboard drawn and ruled as drawn

The third of the six drawings Appendix B owed: `mockups/ui-29-move-tile-taps-keys.html`, two
working frames, a phone for taps and a part of the desktop builder for the keyboard, ruled
as drawn the same session, the words on screen with it. Ruled with it: the Place and Move
buttons show on a tap by finger or pen at any width and never on a mouse click; the keyboard
picks up by Enter at any width, with no button. Written into § 1 item 12, § 4 item 4 point 1
and Appendix B. Data side: none new. Mockup rows: `ui-04` checked; `ui-26` checked. Details:
`notes/decisions.md`, 2026-11-23. Next: the three drawings still owed, the data type's form
first.

### 2026-11-23 — the finished card drawn and ruled as drawn

The second of the six drawings Appendix B owed: `mockups/ui-28-finished-card.html`, three
scenes, gone through with the user in eight things over 2026-11-22 and 2026-11-23 and ruled
as drawn, the words on screen with it. Ruled with it: the card sits in the center with no
arrow, everything behind it dimmed; Back, "Change something" and Generate are buttons and
Close a link, Close pausing and "Change something" opening the manual workflow ("Change
something" was dropped, then put back once paused and manual were told apart); the words of
the card before the build; once built, "Open the dashboard" is the main button, the address
sits in a row, and the card is 420px wide; an app changed since the build gets a card that
says so and offers Update. Written into § 1 items 7 and 11, § 7 item 6 point 6 and Appendix
B. Data side: none new. Mockup rows: `ui-04` checked. Details: `notes/decisions.md`,
2026-11-22 (fifteenth). Next: the four drawings still owed, moving a component tile by taps
and by keyboard first.

### 2026-11-22 (eleventh) — the generate dialog drawn and ruled as drawn

The first of the six drawings Appendix B owed: `mockups/ui-27-generate-dialog.html`, eight
scenes, gone through with the user one thing at a time and ruled as drawn, the words on
screen with it. Ruled with it: the permission stays at Generate, its step waiting for a
press of a button; "Stop generating" while it runs, a time limit on every step, and
"Continue generating" after a stop; the list of what will happen in the future tense
(`ui-22` scene 4 reworded); the button reads Update once the app is on the dashboard; the
ticks start fresh every time the dialog opens; "your PDS" in the on-screen sentences that
named the person's server (`ui-13`'s two confirms with them). Written into § 1 items 11, 13
and 21, § 3 item 7, § 6 items 22 and 24, § 7 items 9 and 13, and Appendix B. Data side:
none. Mockup rows: `ui-04` checked; `ui-06` checked; `ui-13` checked; `ui-22` checked.
Details: `notes/decisions.md`, 2026-11-22 (fourteenth). Next: the five drawings still owed,
the finished card first.

### 2026-11-22 (tenth) — Appendix B settled

The user said Appendix B is closed, all seven items ruled; its heading reads `settled`. The
undated phrases of history left in its rows stay. A slip in its opening paragraph, "the
second table" for the third, was fixed. No mockup and no row changed. Data side: none.
Details: `notes/decisions.md`, 2026-11-22 (thirteenth). Next: the six drawings owed, the
list under the § 7 table.

### 2026-11-22 (ninth) — the mockups-table check takes a mark for a changed mockup's row

Ruled: when a mockup changes, its row in Appendix B's third table is either changed or
marked checked in the session's entry here; the check no longer fails for want of a row
change. `scripts/check-mockup-ledger.sh` and the sentence in Appendix B's opening paragraph
were changed, on main by the user's word for this one. Tried on a throwaway copy in five
situations. No mockup and no row changed. Data side: none. Details: `notes/decisions.md`,
2026-11-22 (twelfth). Next: whether Appendix B is settled, the user's call; then the six
drawings owed.

### 2026-11-22 (eighth) — Appendix B item 7 ruled: dates and change history out of the tables

The three tables carried 129 dates. Ruled: the dates and the account of how a drawing
changed come out of the rows and of the paragraphs around the tables; the words "ruled"
and "ruled as drawn", the pointers, and what a drawing replaced or was replaced by stay,
without dates. Eight rows of the § 1 table, fourteen of the § 7 table and twenty-five of
the mockups table were changed, with the opening paragraph and the two paragraphs
between the tables. Item 6's row count was corrected with it, twenty-eight not
twenty-six, in the spec, the decisions log and the entry below. Raised, not ruled: the
ledger check wants a changed mockup's row changed, and a row now has nothing to say of a
change that alters nothing it describes.

Mockup rows: `ui-01` checked; `ui-03` checked; `ui-07` checked. No mockup changed. Data
side: none. Details: `notes/decisions.md`, 2026-11-22 (eleventh). Next: whether Appendix B
is settled, the user's call; then the six drawings owed.

### 2026-11-22 (seventh) — Appendix B item 6 ruled: the mockups table checked

Each of the third table's twenty-eight rows was read against the two tables above it and
against its file's text. No file's verdict is wrong; fifteen rows stand, two changed with
their files' notes (`ui-11`, `ui-20`) and eleven are reworded: `ui-14` now opens with "replaced by `ui-17`"; `ui-06`'s chain gains `ui-12`;
`ui-01` names `ui-09` for its card; seven current files gain the items the first two
tables give them; `ui-02`'s row says its colors are an older set, the file left alone.
Notes that called ruled things unruled were corrected in six files: `ui-11`, `ui-13`,
`ui-15`, `ui-16`, `ui-19`, `ui-20`. `looks/look-a-backgrounds.html` keeps its note, as a
record. Roadmap C11's line that called `ui-14` the landing was corrected with them.

Mockup rows: `ui-03` checked; `ui-05` checked; `ui-07` checked; `ui-09` checked; `ui-10`
checked; `ui-12` checked; `ui-18` checked; `ui-21` checked; `ui-22` checked; `ui-23`
checked; `ui-24` checked; `ui-25` checked; `ui-26` checked; `look-a-editorial` checked;
`look-a-backgrounds` checked. Data side: none. Details: `notes/decisions.md`, 2026-11-22
(tenth). Next: item 7, whether the dates and history in the rows stay, not yet put.

### 2026-11-22 (sixth) — Appendix B item 5 ruled: one line, eight gaps placed

§§ 2 to 6 were read in full against Appendix B's two tables and the mockup files' text
searched. Everything they rule that a person sees is reached through a § 1 or § 7 row, but
for eight things on no row. Ruled: the one line, no rows for §§ 2 to 6. The generate
dialog's failed step, with three more states, and the keyboard's picked-up look join three
of the six drawings already owed. Built from the words: the focus outline, 2px with a 2px
gap; one spinner, after `ui-02`'s; "Untitled app" for an app with no name; the header while
signing in; an app that cannot be opened, its tile and the page at its address; the reason
a file will not open. An app's
address with no record gets the not-found page; a person not signed in there meets the
sign-in card. § 1 item 10's first-save sentence was corrected to § 3 item 9.

No mockup changed; the rows for `ui-02` and `ui-04` gained a line each. Mockup rows: `ui-01`
checked; `ui-03` checked; `ui-08` checked; `ui-22` checked. Data side: roadmap C4, § 3 item 9's entry.
Details: `notes/decisions.md`, 2026-11-22 (sixth) to (ninth). Two details the session
filled in are flagged there: the outline's color on the personal page is left to the build,
and the card at an app's address has Sign in alone. Next: item 6, the standing of each of
the thirty mockups, not yet put.

### 2026-11-22 (fifth) — Appendix B item 4: the last of its four drawings ruled

The generate dialog's three parts in `ui-02`, drawn 2026-09-25 and never accepted, were
checked against § 1 item 11, § 3 item 7 and § 6 item 15 and rendered in headless Chrome.
Ruled: the Update wording and the breaking-change warning stand as drawn and are placed in
the dialog as `ui-22` scene 4 draws it, `ui-02`'s dialog, a choice of three things to
produce, not being built from; the "deployed · address" line by the button is dropped; the
dialog for a person not signed in is an earlier form, its "Publish two lexicons" line against
§ 6 item 15, and the drawing already owed under Appendix B item 3 takes its place, keeping the
empty author box and the grayed-out choices with their reason. The third question was put
again in plainer words at the user's request before it was ruled.

One mockup changed, `ui-02`: the deployed-address line taken out, a note above the page;
checked in headless Chrome. Mockup rows: `ui-01` checked; `ui-03` checked; `ui-04` checked;
`ui-08` checked. Data side: none. Details: `notes/decisions.md`, 2026-11-22 (fifth). Appendix B
item 4 is ruled in full. Next: item 5, whether §§ 2 to 6 get rows of their own, not yet put.

### 2026-11-22 (fourth) — Appendix B item 4: the third of its four drawings ruled

The component whose data type was deleted, drawn in `ui-02` on 2026-09-24 and never accepted,
was checked against § 1 item 18, § 3 item 3 and the flow doc's generation gate, and rendered
in headless Chrome. Ruled as drawn: the mark, the hover text and its row in the Generate
list. The user pointed out that, as in `ui-08`, the parts sit on an old picture of the
builder. Ruled with it: the builder under everything `ui-02` is current for is built as
`ui-04` draws it, and `ui-02`'s five columns of cards are not built from.

Put and not ruled on: the hover text's "the Generate list will ask", loose since the list
only lists; it stands as drawn, as in `ui-04`.

One mockup changed, `ui-02`: the note above the page. Mockup rows: `ui-01` checked; `ui-03`
checked; `ui-08` checked; `ui-22` checked. Data side: none. Details: `notes/decisions.md`,
2026-11-22 (fourth). Next: the last of the four, the generate dialog's Update button,
breaking-change warning and download-only state in `ui-02`, not yet put.

### 2026-11-22 (third) — Appendix B item 4: the second of its four drawings ruled

Deleting an item, drawn in `ui-04` on 2026-09-24 and never accepted, was checked against § 1
item 18 and § 3 item 3 and run in headless Chrome for every kind of item. Ruled as drawn,
with three changes: a deleted data type's field list goes with its card; a data type has its
× on its card and in its form; an answer whose last requirement is deleted carries the same
incomplete mark as an answer never made a requirement, and its hover text. The confirm names
such an answer. Also ruled: an item's × always shown on a screen without hover is built from
the spec's words, a twenty-ninth entry for Appendix B item 3's lists.

The user asked first whether a ruling on `ui-08` was still waiting. None was: the returning
visitor's sign-in was ruled and committed the session before.

One mockup changed, `ui-04`: the field list, the mark on the answer, the confirm, the note
above the page; checked in headless Chrome. Mockup rows: `ui-01` checked; `ui-02` checked;
`ui-03` checked; `ui-08` checked.

Data side, found while recording and ruled the same day: § 3 item 3's incomplete list had no
entry for an answer with no requirement, so the engine could not report this mark or the one
already drawn. The list gains an entry for an answer not yet made a requirement or left as a
note; listed at roadmap C4 for the engine and the flow doc. Details: `notes/decisions.md`,
2026-11-22 (third). Next: the third of the four, the
component whose data type was deleted in `ui-02`, not yet put.

### 2026-11-22 (second) — Appendix B item 4 put; the first of its four drawings ruled

Appendix B item 4 of `builder/ui-spec.md`: every current drawing was checked against the
decisions log for a record of the user accepting it. Every drawing of § 7 is ruled. Of § 1's,
four were drawn after a ruling in words and never accepted: the returning visitor's sign-in in
`ui-08`; deleting an item in `ui-04`; the component whose data type was deleted in `ui-02`;
and the generate dialog's Update button, breaking-change warning and download-only state in
`ui-02`. A drawing the ruling was made on, and the contrast values of 2026-11-09, were
counted as ruled already.

The first was ruled. The user asked whether `ui-08` is the current tour; it is the early one,
current only for its sign-in scenes. Ruled: the returning visitor's card, its hint line and
what Continue opens stand as drawn; the card has no ←, there being no question to go back to;
the builder behind any of `ui-08`'s cards is built as `ui-04` draws it, `ui-08`'s old picture
of it not built from; behind a failed sign-in is whatever was behind the card before; a person
who opened a file from the opening card keeps the ←, leading back to that card; the sign-in
card's look is `ui-17`'s everywhere, `ui-08` giving words only. Two sentences of § 1 item 2
that put the answer "in Answers behind" the card were corrected.

Said along the way and corrected: the user was told the three failure messages have the
builder behind them. `ui-08` draws them so; a first-time visitor's card stands over the
example page.

One mockup changed, `ui-08`: the ← hidden on the returning visitor's card, the line under the
heading larger and brighter, a line in the scene's note; checked in headless Chrome. Mockup
rows: `ui-01` checked; `ui-03` checked; `ui-04` checked; `ui-05` checked; `ui-06` checked; `ui-07` checked; `ui-09` checked;
`ui-12` checked; `ui-14` checked; `ui-23` checked.

No data side. Details: `notes/decisions.md`, 2026-11-22 (later). Next: the second of the
four, deleting an item in `ui-04`, not yet put.

### 2026-11-22 — Appendix B item 3 ruled: the things not drawn

Appendix B item 3 of `builder/ui-spec.md`: thirty-one things the spec calls not drawn were
gathered from the two tables and the text of §§ 1 and 7, and each was looked for in the
mockup files. Three have nothing to draw. The other twenty-eight are still not drawn, and the
user ruled them "all as recommended": six are drawn and ruled as drawn before they are built
(the finished card; the generate dialog running, done and for a person not signed in; moving
a component tile by taps; the data type's form; where a person chooses the page's
background; the panes in rows and columns, once roadmap C9 is specified), and twenty-two are
built from the spec's words. The list stands in Appendix B under the § 7 table.

Three table entries the check found wrong were corrected. The ☰ menu is drawn open nowhere,
not only its "Edit as text" entry. `ui-02` draws the generate dialog as it stood before
2026-10-09, so the row for § 1 item 11 now names `ui-22` scene 4 for the dialog asking and
calls `ui-02`'s running and done states an earlier form; the row for `ui-02` in the mockups
table says the same. `ui-09` scenario B shows five Inlay components as tiles, not the ruled
list.

Said along the way and corrected: the user was first told the Inlay list "itself is drawn" in
`ui-09`. It shows tiles under the built-in kinds; the ruled list, compatible components
first and the rest behind the toggle, is not drawn. The ruling to build it from the words
stands.

Left open: whether `ui-02`'s running and done states count as replaced is Appendix B item
6's question. The notice at a first new data type for a person not signed in is owed its
sentences and its notice element before it is built. The README's sentence on the
2026-11-21 test against real servers was dropped for the word ceiling; the decisions log
holds it.

Mockup rows: `ui-22` checked.

No data side, no mockup changed. Details: `notes/decisions.md`, 2026-11-22. Next: Appendix B
item 4, the drawings not yet ruled as drawn, not yet put.

### 2026-11-21 (fourth) — Appendix B item 2 ruled; case 4 of `ui-19` ruled as drawn

Appendix B item 2 of `builder/ui-spec.md`: each of the nineteen rows of the table for § 7,
the personal page, was checked against the mockup files and § 7's text. Eight stand. Four
said something wrong: the pin switch and the line under the private switch were called not
drawn and are drawn (`ui-15` scene 4 and `ui-13` situation 6; `ui-19` scene 5); the row for
viewer mode sent the reader to `ui-13` situation 5 for the refused placement, which is in
situation 2 on the public side in an earlier form, the ruled form being `ui-21` scene 3; the
errors row listed `ui-13` situation 7 as replaced, and it is current. Seven more left out
things § 7 calls not drawn. The user ruled the eleven changes, had the same wrong pointer
fixed in `ui-21`'s own note, and ruled case 4 of `ui-19`, redrawn 2026-11-20, as drawn, so
that every drawing of § 7 is ruled. Four rows of the mockups table were corrected with them;
the row for `ui-13` had also called situations 6 and 7 "not yet ruled", and they were ruled
2026-10-26.

Said along the way and corrected: the decisions entry first called § 7 item 10's sentence on
an update that asks for more "not ruled". It was ruled three times over (2026-10-12,
2026-10-26, 2026-11-20) and item 10 only carried the 2026-09-23 wording; the sentence and its
copy in `notes/roadmap.md` were reworded to item 9 point 5's, at the user's word. A question
raised beside it, which version runs while the permission waits, was not a real one and was
withdrawn.

Mockup rows: `ui-06` checked.

No data side. One mockup changed, `ui-21`, a note's words. Details: `notes/decisions.md`,
2026-11-21 (seventh). Next: Appendix B item 3, the things not drawn, not yet put.

### 2026-11-21 (third) — Appendix B of the UI spec: checklist accepted, item 1 ruled

Appendix B of `builder/ui-spec.md`, "Where each screen is drawn", got its checklist: seven
items, drafted and accepted as drafted. Item 1 was then ruled. Each of the twenty-two rows of
the table for § 1 was checked against the mockup files, § 1's text and what §§ 2 to 6 say of
drawings. Fourteen stand. Four named the wrong drawing: the paused dialog is drawn in `ui-04`,
not only in `ui-01`; the "open a file" link is on `ui-17`'s opening card and its shelf tile in
`ui-13`; the saved mark is drawn in `ui-11`; the generate dialog's extras are drawn in `ui-22`
scene 4. Four were right and incomplete: the header's row and those of § 1 items 12, 15 and
21. § 1 items 1, 9 and 10 were corrected to match, at the user's word, § 1 being settled.

Said along the way and corrected: the checklist counted twenty-one rows, and the table has
twenty-two. The changes were first made in the table for § 1 alone, and the mockups table,
which repeated the same stale claims, was left for item 6; the user said a row naming the
wrong drawing is item 1's to fix, and its nine rows were brought in line the same day. Item
6, the check of every file's standing, stays open.

Mockup rows: `ui-03` checked; `ui-05` checked; `ui-06` checked; `ui-07` checked; `ui-09`
checked; `ui-12` checked; `ui-14` checked; `ui-15` checked.

No data side, no mockup changed. Details: `notes/decisions.md`, 2026-11-21 (fifth) and
(sixth). Next: Appendix B item 2, the table for § 7, not yet put.

### 2026-11-21 (second) — Appendix A of the UI spec opened and settled

Appendix A of `builder/ui-spec.md`, "What exists today", was taken from `not started` to
`settled` in one sitting. Its five-item checklist was drafted and accepted, then every item
ruled. All ten files in the old builder's mockups folder count; the appendix had said nine.
Each has a one-line summary. Each has a verdict resting on a ruling that names the thing:
nine are replaced by a new drawing, and the phone accordion is carried as an idea. For the
old panel and dialog code the appendix points to § 2, naming the item that rules each part.
Four things no ruling named are listed and left out of the new builder: the column that
widens when its header is clicked, the drawer for add forms, the filter tabs over the
requirements list, and the "Next step" prompts.

The user asked why only the accordion's row said its idea is carried. Two of the replaced
mockups also hold ideas the spec keeps, so their rows now say so: mockup 7's description
and author questions; mockup 8's menu under the person's name, automatic saving, and delete
confirmed by typing the name.

Said along the way and corrected: mockup 7 was first described to the user as holding the
generate step's confirm; it shows none, and its row names the description and author
questions instead. No data side, no mockup changed, no row of Appendix B touched. Details:
`notes/decisions.md`, 2026-11-21 (fourth). The user chose one commit for the whole appendix.

### 2026-11-21 — the test against real servers run; two rulings on private storage

The test `builder/ui-spec.md` § 6 items 21 to 24 owed was run against a server with Spaces
and bsky.social, from a stand-in for the wizard's server put up at a subdomain of
thelexfiles.com and since removed. Everything the four items assumed held on both servers.
Three facts were corrected, none changing a ruling: on bsky.social access given before a
revocation works for up to an hour after it; bsky.social keeps several copies of a
permission file; the permission for the signing and publish routes' tokens must name the
wizard's server with a service name. Roadmap C4, C11 and C12 no longer name the test as
blocking tasks.

One finding needed rulings: a server with Spaces refuses the whole sign-in to an app that
asks for private storage whose published description it cannot find. Ruled (§ 6 item 15):
a download made by a person not signed in does not ask for private storage, and a line
under the private switch tells them, both sentences worded by the user. Ruled (§ 6 item
22), after measuring that a server which looks too early remembers the miss for half an
hour: Generate's publish step is not finished until the description can be found, and an
app still refused asks again without private storage.

The test's script and the servers' answers are in `scripts/live-server-test/`, on the
user's machine only and ignored by git; the test browser's profile and the test secret were
deleted, and the Cloudflare login ended. One test description,
`com.thelexfiles.livetest.temp.prefs`, stays published on the old builder's lexicon account,
at the user's word. The two test handles were taken out of the tracked files, the repo being
expected to go public in about a week; a secret scan of the whole repo was offered and not
taken up yet. "Private parts" was replaced throughout the spec and the roadmap by "private
features" or "private storage".

### 2026-11-20 (second) — § 6 item 25 ruled, and § 6 settled

`builder/ui-spec.md` § 6 item 25, the last of the section's twenty-five: whether eight things
ruled "not in the first version" or "a later story" in their own sections also get an entry
in § 6's list of what the first version leaves out. Ruled: yes to all eight, each entry
restating its ruling and deciding nothing new. The eight: copying an own app; a custom domain
or short name for the page; the social side; a "share a visitor link" button; sorting
controls on the shelf; different backgrounds for the dashboard and the public page; a tablet
layout; removing the footer line.

The user then said § 6 is settled, and its status reads so. Every numbered section of the
spec is now settled; Appendix A is `not started` and Appendix B `in progress`.

Said along the way and corrected: the social side was first described to the user as also
covering apps that need a server gathering many people's records; the spec says only that
the landing tour shows no such app, and the entry is worded that way. § 4 item 2's sentence
naming four held things beside "§ 6's list" was left as it is. No data side, no mockup
changed.

### 2026-11-20 — § 6 item 24 ruled: a dropped permission is refused only at a fresh connection; each version gets a permission file of its own; the pane waits while a server catches up with an added permission

`builder/ui-spec.md` § 6 item 24, whether a person's server refuses a whole grant or only
the part an app no longer declares. Found in the reference server's code (commit `58e882b`),
nothing tested against a live server: a request that asks for a permission the app's
permission file does not list is refused whole, before any consent screen; a connection
already made is never checked against the file again; and the server keeps its copy of a
permission file for 10 minutes. So § 7 item 15 case 4 was wrong about when a pinned older
version meets trouble: only when it must connect afresh.

Ruled, after the user asked why the pinned version could not have a permission file of its
own: each Generate also writes a file for that version alone, never rewritten, and at that
refusal the pane offers Approve this version again beside Follow the latest version, under
three sentences the user worded. Ruled with it: when an author adds a permission, a person's
server may refuse it for up to 10 minutes; the page shows no error, the pane's "needs a new
permission" note gains a line and its button waits, and the page asks again quietly.

Left for the user: the note breaks § 7 item 15's "one sentence, at most one action", written
in as the one exception without being put first; case 4 of `mockups/ui-19-pane-errors.html`
is redrawn and not yet ruled as drawn; the waiting line under "needs a new permission" is
drawn nowhere; and roadmap C11 lists, unruled, whether a pool entry records that a pinned
app connects under its version's file. The owed live-server test gained five checks.

### 2026-11-19 (third) — § 6 item 23 ruled: revoking from the browser, the consent screen forced at a collection, an app's address made from its own id, the signing route's check; the live-server test made a blocker

`builder/ui-spec.md` § 6 item 23, the assumption that a person's server offers a revocation
call the page can make from the browser. Found in the reference server's code, nothing tested
against a live server: it does, from a page at any address, taking effect at once; it needs
the app's signed proof, so the wizard's server signs for it as for a renewal; and the server
answers "ok" whether or not it revoked anything. Also found: revoking does not erase the
person's earlier approval of the app, so a removed app collected again would get no consent
screen. Ruled: the page revokes as § 7 item 13 point 3 says, and a collection asks for the
screen with `prompt=consent`.

Three further rulings were folded into item 23 at the user's word, each a case the first
left open. An app made under a deleted app's name: the address of an app's permission file
and dashboard files is made from an id unique to the app, never its name, which also keeps
it from overwriting files a deleted app still serves to the people who collected it. How the
wizard's server checks who asks it to sign, unruled since § 6 item 21 and on no worked list:
as the publish route does, by a short-lived token from the person's own server, signing only
for use at that person's server. What makes sure the owed test runs before tasks are
drafted: it is now in the *Blocked on* lines of roadmap C4, C11 and C12 and placed straight
after § 6 in the README's next action.

Full text: `notes/decisions.md` § 2026-11-19 (fourth). Data side on roadmap C11's list (the
app's id) and C12. No mockup changes. Next: § 6 item 24.

### 2026-11-19 (second) — § 6 item 22 ruled: an app tells whether a server has Spaces from the permissions it was given; the Spaces note re-read

`builder/ui-spec.md` § 6 item 22, the assumption that one signed-in request to a Space route
tells whether a person's server runs Spaces. Found in the reference server's code, nothing
tested with a signed-in account: the request does not settle it, both kinds of server refusing
it with a "missing permission" error unless the Spaces permission was already given; sign-in
does, a server without Spaces dropping that permission without an error and reporting the list
it gave. A missing permission has two causes the list cannot tell apart, no Spaces on the
server or the person turning the permission off on the consent screen. Three options were
put: the list only, with one reason shown for both causes; the list plus the request, to tell
the causes apart by an error's wording; the request alone. The user chose the first.

`notes/atproto-spaces.md` was re-read against today's code at the user's word: the routes for
creating and managing a Space were renamed since August, and the note gained a section on
telling whether a server has Spaces. Roadmap C6 quoted the old route names and was brought up
to date, with the ruling's data side.

The user asked how and when the live check would be done. Proposed, not ruled: once, after
§ 6 items 23 and 24, before the first tasks are drafted; a throwaway test page outside the
product repo, the user signing in by hand on an ordinary server and on the Spaces test
server; it needs a public https address, one signing route for item 21, and probably a domain
whose DNS the user controls.

Next: § 6 item 23, not yet put.

### 2026-11-19 — § 6 items 20 and 21 ruled; the dashboard's apps prove themselves with a key; a test against a real server is owed

`builder/ui-spec.md` § 6 item 20, the assumption that publishing a lexicon a second time is
harmless. Ruled: it holds as long as the publish route writes each record with `putRecord`,
the call that creates or replaces, and adds the DNS text record only when none is there;
both are now requirements on the new route (§ 2 item 4). The old builder's route does both.
The user corrected "because" to "as long as", the new route not being written yet. Not tested
against a live server.

§ 6 item 21, whether the server shows its consent screen again for an app approved before.
Found in the reference server's code and the protocol's spec: a browser-only app is asked
every time and its connection ends after two weeks; an app that proves itself with a key is
not asked again and its connection lasts up to two years. The user had the kind of app ruled
under this item instead of a new one. Ruled: the dashboard's apps are the keyed kind, built
the light way, the browser keeping each connection and the wizard's server only signing a
short proof; to be confirmed by a small test against a real server before tasks are drafted.
Left as they are: the wizard's own sign-in and a deployed app's copy at its own address. Not
ruled: how the wizard's server checks who asks it to sign.

Full entries in `notes/decisions.md` (2026-11-19, two). Data side of item 21 listed at
roadmap C12. Both committed by the user. Next: § 6 item 22.

### 2026-11-18 (third session) — § 6 item 19 ruled; a deleted app keeps running for its collectors; hosting ends after 12 months unopened

`builder/ui-spec.md` § 6 item 19, the assumption that a library listing and its picture
change only at a Generate. Ruled: listing an app and choosing its picture stay in the
generate dialog; a listed app's tile on the shelf says "Listed in the library" with a "Remove
listing" link, one-press confirm, since nothing told an author that a Generate was the way to
take a listing down.

The user's follow-on questions led to three more rulings, all under the same item. An
author's delete takes the listing down and removes the app from their shelf, pages, repo and
address, and the people who collected it keep it running, which reverses § 7 item 15 case 1
of 2026-10-15. The wizard stops serving any app nobody has opened for 12 months, with the
design of a deleted app kept beside its files for that time so "Make my own copy" still
works. A pane for an app switched off and not deleted is new § 7 item 15 case 8.

Left as it was on purpose, with no ruling: the author's delete confirm gains no sentence
about collectors. Data side listed at roadmap C11 and C12. `mockups/ui-19-pane-errors.html`:
case 1's note brought up to date. Not drawn: the tile's line and link, case 8's pane.
Committed by the user as 6fe06de.

### 2026-11-18 (second session) — § 6 item 18 ruled; no header on an app opened alone

`builder/ui-spec.md` § 6 item 18, the five points of the personal page on a phone that § 7
item 14 drew and did not rule, gone over one at a time and all ruled as drawn: the one-line
masthead on an app opened alone; the owner's header keeping Arrange and the menu, the handle
in the menu; the shelf as a sheet, its pull bar shrinking it to a strip and bringing it
back; the Add link on a shelf row, dragging kept; the arranging controls in the dark style.

Two rulings came out of it. An app opened alone shows no wizard's header, on a phone or a
desktop, which reverses "the switch always shows" of 2026-10-20 for that screen (§ 7 item 3
point 3, item 2, item 14 points 3 and 4). An app is opened alone from the dashboard only in
the first version, with a new entry under § 6's entries.

`mockups/ui-16-narrow-page.html`: phone 4 redrawn with no header, notes brought up to date;
`ui-16` checked, its Appendix B rows changed. Not drawn: a desktop app opened alone without
the header; the shelf shrunk to a strip. Data side: none. One entry in `notes/decisions.md`.
No Red queued or promoted; no example run. Next: § 6 item 19.

### 2026-11-18 — § 6 item 15 amended; items 16 and 17 ruled

Three changes to `builder/ui-spec.md` § 6, each committed on its own with an entry in
`notes/decisions.md`. Item 15 amended: the made-up part of an unpublished data type's name
is sixteen random lowercase letters and digits, the first a letter, in place of words, with
no check for a match; roadmap C4's line updated. Item 16: on a phone the size switch starts
at mobile; the manual workflow's drags work by touch; moving a component tile can also be
done by taps alone; a slot's × and small "+ row" show when the slot is tapped. Item 17: a
notice's sentences are written by the worker building it and listed at the merge, with § 4
item 6 point 3 extended to name them.

New mockup for item 16: `mockups/ui-26-phone-slot-controls.html`, phone B (on tap) ruled,
phone A (always shown) rejected; listed in Appendix B. Not drawn: moving a tile by taps.
Item 16 was kept to what it named: stretching a new column and pulling the lock band's
edges stay drags, and other hover-only things on a phone, such as the × on an answer, are
not ruled. No Red queued or promoted; no example run. Next: § 6 item 18.

### 2026-11-17 (second) — § 6 items 12 to 15 ruled

Four items of `builder/ui-spec.md` § 6, each committed on its own with an entry in
`notes/decisions.md`. Item 12: the landing tour's remaining words stand as drawn, and "Build
with Collective Intelligence" goes with the wizard itself, not the tour; where in the wizard
is not decided (also noted in the strategy's positioning doc). Item 13: the tour plays from
scene 1 on every visit by a person not signed in with no app in the browser. Item 14: a new
view's three layouts start identical; roadmap C10 updated. Item 15: the author field starts
as the signed-in handle; a person not signed in can generate and gets a working download,
their new data types unpublished under a placeholder name the browser makes up, with a
notice at the first new type and in the generate dialog; data side listed under roadmap C4.

Found on the way to item 15: the old builder's publish route checks nobody and overwrites
whatever is stored under a name, and the check that a username be unused was planned and
never built. The new design closes this (§ 3 item 6); the public wizard still has it.

Two details of item 15 were written from the discussion and confirmed by the user at
wrap-up: the rename from the handle after a later sign-in, leaving earlier records behind,
and one random part per app. No mockup changed; item 15's notice is undrawn. No Red queued or
promoted; no example run. Next: § 6 item 16.

### 2026-11-17 — strategy session: twelve rulings and the order of work; roadmap C6 points to the Spaces ruling

A strategy session, run from the strategy folder's `thread-queue.md` (not under git). Jon ruled
all twelve pending strategy questions and the order of work; the outcomes are in that file's
"Where to pick up" and in `app-wizard-positioning.md` under the sections marked decided
2026-11-17. Those decisions supersede the older positioning text where they disagree. A new
Thread 11 records how builders of the apps benefit, with one point agreed: the wizard serves
builders who earn from an app and builders who do not, without choosing. Strategy Threads 4 to
6 are held until more work is done in the wizard.

One change in this repo: roadmap C6 gained a pointer to the ruling that private data waits for
Spaces and the wizard builds no private storage of its own.

No spec item ruled; no mockup changed. No Red queued or promoted; no example run. Next: § 6
item 12, the landing tour's other words. Thread 11's deferred question of which story leads may
first meet the design there; the wording lean from the strategy is "Build with Collective
Intelligence."

### 2026-11-16 — § 6 item 11 ruled: both pages lay out their panes with a view's rows and columns

Written 2026-11-17 from commit `5812a52` and its `notes/decisions.md` entry; the session had no
wrap-up. The dashboard lays out its panes with roadmap C9's rows and columns, the person
arranging panes as they arrange a view; a simple layout of its own for the first version was
the recommendation and was not taken. The public page uses the same rows and columns, and
neither page starts from the other's layout in the first version. The details wait for C9's
specification. Propagated: § 6 item 11, § 7 item 3 point 5 and item 4 point 5, Appendix B's
first table, roadmap C9, one entry in `notes/decisions.md`; data side noted on roadmap C11's
list.

No mockup changed. Next: § 6 item 12, the landing tour's other words.

### 2026-11-15 — § 6 item 10 amended for a handle change; the strategy's app address agrees

The handle-change question, revisited first as asked. Three rulings: the page's address stays
the handle's, the DID as the page's own address rejected; the wizard does nothing about a link
written with an old handle; a deployed app's address follows the handle, its links left broken
the same way, and people using the deployed app approve it once more. The second was first
ruled as remember-and-redirect and withdrawn the same session, since the wizard's server
keeps nothing about people and does not answer page addresses. Propagated: § 6 item 10, § 7
item 4 point 1, item 5 point 1, item 9 point 1, one entry in `notes/decisions.md`; no data
side.

Ruled alongside: the strategy's address for a free deployed app is now
`starting.place/apps/{handle}/{app}`, agreeing with § 7 item 5 point 1; the subdomain per free
app is dropped. Changed: the strategy folder (`app-wizard-positioning.md`, `thread-queue.md`,
not under git), `notes/big-picture.md` § 3 and § 4.10, roadmap C12, § 3 item 9. Found and not
ruled: the strategy names a person's types with the claimed name
(`place.starting.<name>.<thing>`) where § 3 item 6 uses the whole handle reversed; and
whether a deployed app's permission file could sit at an address that does not move.

No mockup changed. No Red queued or promoted; no example run. Next: § 6 item 11, the layout
of the dashboard's panes.

### 2026-11-14 — § 6 item 10 ruled; the handle-change question set to reopen

§ 6 item 10 of `builder/ui-spec.md` ruled: a person's page also answers at their DID,
`starting.place/@did:plc:…` redirecting to the address under the current handle; nothing in
the wizard shows or offers the DID's address in the first version. Noted with it: a link
written with an old handle breaks at a handle change either way. Not ruled: what the DID's
address shows when no public page is there. Propagated: § 7 item 4 point 1 and item 4's last
line, § 6 item 10, one entry in `notes/decisions.md`; no data side.

At the session's end the user asked that the next session start by revisiting the handle
change: whether the wizard should deal with the page's address under the old handle, and
whether the page's address should use the DID instead of the handle for that reason. It
reopens § 7 item 4 point 1 and § 6 item 10.

No mockup changed. No Red queued or promoted; no example run. Next after that: § 6 item 11,
the layout of the dashboard's panes.

### 2026-11-13 — § 6 items 1 to 9 ruled; the generate dialog's ticks ruled

§ 6 of `builder/ui-spec.md`, left open on purpose. Item 1 ruled: a new project starts with no
view; Views shows its dashed note until the first view is made. Item 2 ruled: undo is not in
the first version and no shape is chosen for a later one. Item 3 ruled: no history of a
session in the first version. Item 4 confirmed: a dashboard pane as one view of an app, yes
but not in the first version, as § 7 item 3 point 4 ruled. Item 5 confirmed: no collecting an
app from a link in the first version, as § 7 item 8 ruled. Item 6 confirmed: the library is
newest first only in the first version, as § 7 item 17 point 2 ruled. Item 7 confirmed: no
categories in the library in the first version, as § 7 item 17 point 3 ruled. Item 8
confirmed: no uploaded image for a library listing in the first version, as § 7 item 17
point 1 ruled. Item 9 confirmed: the wizard's screens are dark only in the first version, as
§ 4 item 3 point 4 ruled. The nine entries § 6 held are now all ruled or confirmed.
Propagated: § 6's entries and scope list, § 1 items 4 and 19, § 3 item 2, nine entries in
`notes/decisions.md`; no data side.

Found on the way and ruled outside the scope list: where the generate dialog's ticks start.
Deploy on; download and listing off; for an app already listed the tick reads "Keep listed in
the library" and starts on, unticking removes the listing, and a fourth picture option keeps
the current picture. Propagated: § 1 item 11, § 7 item 17, `notes/big-picture.md` § 4.9, one
entry in `notes/decisions.md`; data side on roadmap C11's list. Not drawn: the dialog for a
listed app generated again.

No mockup changed. No Red queued or promoted; no example run. Next: § 6 item 10, whether a
person's page also answers at their DID.

### 2026-11-12 — § 6 opened; its scope list of twenty-five items accepted

The user picked the open parts of `builder/ui-spec.md`, § 6 and Appendices A and B, and § 6,
left open on purpose, first. The user's strategy: every point held in § 6 or called assumed,
unruled or unverified anywhere in the spec gets a ruling, "not in the first version" being
one. The spec was swept and a scope list of twenty-five items written into § 6, accepted as
drafted. Three additions to § 6's entries that other sections already pointed to: a history
of a session, how a saved history would be stored, and why "most collected first" waits. No
item ruled. Propagated: one entry in `notes/decisions.md`; no data side. No mockup changed.
No Red queued or promoted; no example run. Next: § 6 item 1, one item at a time.

### 2026-11-11 (fifth) — § 5 item 12 ruled; § 5 settled; the UI task rules merged

§ 5 of `builder/ui-spec.md`, the build process. Item 12, the pipeline's rules for UI tasks,
ruled as leaned in six points: the task format and the agents' instructions gain the rules
of items 2, 4, 7, 8 and 9; the test-writer makes the saved states and records the stored
responses; a label neither the spec nor a mockup gives is picked by the test-writer and
listed as a visible choice; the reviewer's lines for the user go in a "To look at" section
of `tasks/README.md`, and a path step's entry holds the next step until the user deletes
it; no new task field, the Serves and Work lines naming the build step, mockup and saved
state; the task-preparer added to the item. The user then said § 5 is settled. The edits
were made on the branch `process/ui-task-rules` (`notes/task-format.md`, `tasks/README.md`
and the task-preparer, test-writer, worker and reviewer agents), which the user merged.
Propagated: two entries in `notes/decisions.md`; no data side. Not changed: `/wrap-up`
does not quote "To look at" entries. No Red queued or promoted; no example run. Next: the
user picks among roadmap C12, drafting the first tasks, and the spec's open parts.

### 2026-11-11 (fourth) — § 5 items 10 and 11 ruled

§ 5 of `builder/ui-spec.md`, the build process, each item ruled as leaned. Item 10: the
engine's catch-up with § 3 is split, the validator, answer checks and holes as records
before the first path and every other piece a task just ahead of the build step that first
uses it; each piece is two tasks, the flow document and schema first, then the engine; the
table of which ledger entries each kind of edit clears is drafted in its task, and each
template gets one unit test. Item 11: each piece of code carried from the old builder
comes in as a task of its own, done when its carried tests pass, just ahead of the build
step that first uses it; the tooling comes in with the setup task and the name-collision
functions inside the engine's name-rule task. Propagated: two entries in
`notes/decisions.md`; the order at the head of roadmap C4's list; § 5 items 5 and 6 lose
their pointers to open items. No Red queued or promoted; no example run. Next: § 5
item 12, the pipeline's rules for UI tasks, a process change made on a branch.

### 2026-11-11 (third) — § 5 items 7 to 9 ruled

§ 5 of `builder/ui-spec.md`, the build process, each item ruled as leaned. Item 7: a worker
writes a screen's markup fresh and takes sizes, spacing and layout from the current
mockup's CSS, raw values as theme tokens, the mockup's script never; the user's look is the
check of the match; a new look is still drawn and ruled in a mockup first. Item 8: every
browser test runs the real engine, path tests from the opening sentence and every other
test from a saved state made by running answers through the engine; only an engine-failure
test makes the engine throw. Item 9: no test reaches a real service, lookups and publishing
answered with stored responses at the browser's edge, sign-in and saving a stand-in
connection with a repo in memory; everything is real during the user's look. Propagated:
three entries in `notes/decisions.md`; item 12 now draws on items 7, 8 and 9; item 4
point 3 states that sign-in and saving are real during the look; no data side in any. No
mockup changed. All committed by the user. Next: the ruling on item 10.

### 2026-11-11 (later) — § 5 items 2 to 6 ruled; item 12 added

§ 5 of `builder/ui-spec.md`, the build process, each item ruled as leaned. Item 2: UI tasks
are tested by Playwright tests written before the worker starts, checking the page by role
and label with no compared screenshots, in three browser engines, with keys-only tests, the
axe scanner and a reduced-motion run, at 360px and 1440px. Item 3: a build step is a path
first, then a screen. Item 4: one command is the reviewer's check; a step is done when its
tasks are and the user has looked, the next step waiting only after a path step; one command
runs the UI locally. Item 5: the first step is setup, then one path through the engine's
first three questions on the real engine, ending on the answer card. Item 6: six stages
after it, the view tree (roadmap C9, C10) specified and built during the first, the
generator (C12) specified when § 5 settles and built alongside the first three. Item 12
added to the scope list: the process changes items 2 and 4 owe to the task format and the
agents' instructions. A working rule from the user: stop after each ruled item for his
commit, and put the next question in the chat only. Propagated: six entries in
`notes/decisions.md`; a line at roadmap C9, C10 and C12; no data side in any. All committed
by the user. Next: the ruling on item 7.

### 2026-11-11 — § 4 settled, items 5 and 6 ruled; § 5 opened, item 1 ruled; item 2 put, not ruled

Over 2026-11-10 and 11. § 4 item 5 of `builder/ui-spec.md` ruled as leaned: the current and
previous major version of Chrome, Edge, Firefox and Safari, no feature newer than the Vite
default target, 360px the narrowest width tested. Item 6 ruled: a UI worker decides alone what
a person cannot see, always stops on a listed set of cases, and fills a small visible gap from
the nearest ruled example, listing it for the user at merge; § 4 `settled`. The list's third
reservation tag, _visible choice_, went into `notes/task-format.md`, the worker and reviewer
agents and `tasks/README.md` on a branch the user merged. § 5 opened: its scope list amended
from seven items to eleven and accepted, "slice" replaced by "build step". Item 1 ruled as
leaned: the UI's code in `../appspec-wizard` in the engine's package, the engine never
importing from the UI's folder. Item 2, how a UI task is tested, put in five points with a
lean at each. Propagated: four entries in `notes/decisions.md`; no data side in any; pointers
to § 5's renumbered items updated in the spec. Next: the ruling on item 2.

### 2026-11-09 (later) — § 4 item 4 ruled in all four points; item 5 put, not ruled

§ 4 item 4 of `builder/ui-spec.md`, keyboard use and accessibility, ruled point by point, each
as the session leaned. Point 1: everything reachable by keyboard, the five drags included, each
with pick up, move, drop and put back. Point 2: the browser's own labeled controls, headings
and regions, focus taken and returned, hover text on focus, changes spoken; the diagram reads
itself, each item speaking its name, kind and connections, the arrows and lines hidden; a
generated app's own speech is the generator's (C12). Point 3: WCAG 2.2 AA throughout the dark
theme, measured against the reference tokens; three values changed to meet it, the faintest
gray, the stronger border and the arrows' resting opacity, in the six builder mockups that
carry them; muted regions count as disabled. Point 4: reduced motion honored throughout, no
switch of the wizard's own. Item 5, browsers and the narrowest width, put with three options
and a lean. Propagated: four entries in `notes/decisions.md`; no data side in any; the six
changed mockups' Appendix B rows note the token values. Mockup rows: `ui-01` checked; `ui-03`
checked; `ui-08` checked. Next: the ruling on item 5.

### 2026-11-09 — § 4 opened; items 2 and 3 ruled; item 4 point 1 put, not ruled

§ 4 of `builder/ui-spec.md`, design decisions, opened at the user's pick over § 5. Scope list
amended and accepted: item 2 reworded to what the first version leaves out; item 3 in four
points, a second theme added; item 4 in four named points; item 5 narrowed to browsers and the
narrowest width. Item 2 ruled: nothing more waits, the first version is the first public
release with the whole settled design, so the generator (roadmap C12) and the view tree with
device sizes (C9, C10) are required before release and Spaces is not. Item 3 ruled in all four
points: system fonts on the wizard's dark screens, Newsreader, Inter Tight and IBM Plex Mono on
the page and landing, served by the wizard itself; Lucide icons copied in as SVG in place of
the mockups' text characters; motion in three uses with two timing tokens and no transition
between whole screens; dark only, a light theme held in § 6. Item 4 point 1, keyboard reach,
put with three options and a lean, the user stopping there to commit and clear context.
Propagated: the rulings into § 4; five entries in `notes/decisions.md`; "required before the
first release" at roadmap C9, C10 and C12; the open question written at item 4 point 1.
Committed by the user as `866aef0`, the wrap-up apart. Next: the ruling on item 4 point 1.

### 2026-11-08 (later) — § 3 item 9 ruled: hosting and the builder's address; § 3 settled

§ 3 item 9 of `builder/ui-spec.md`, proposed in four parts and ruled as proposed after the user
questioned two: hosting as carried, one worker and one origin for everything the wizard owns;
the builder at `/build/<key>` on the working record's key, `/build` when not signed in, the
dashboard at the root, the record written the moment the builder opens so a key with no record
means the app is gone; back returning to where the builder was opened from, nothing inside it
touching history, no guard, since saving is automatic; the environment switch keeping two modes
and losing its three production overrides, every value derived from the origin. Found and listed
at roadmap C12: the strategy's subdomain per free app against § 7 item 5's path under the origin.
Propagated: the ruling into item 9; § 3 marked `settled`; the data side at roadmap C4; an entry in
`notes/decisions.md`. Next: § 4 or § 5, the user's pick.

### 2026-11-08 — § 3 item 8 ruled: payload validation at the engine boundary

§ 3 item 8 of `builder/ui-spec.md`, proposed in five parts and ruled one at a time, the user
questioning each before it held: one hand-written whole-document validator run after every
answer and at the document door; per-template checks on an answer's values, narrowed from a
shape check after the user noted the UI builds the answer object; refusals as path-and-sentence
records; the name rule, two names the same after folding within one kind, with duplicate
adoption refused; the carried collision functions keeping their proposal and losing their
silent renames, the case helpers becoming the folding. Propagated: the ruling into item 8; the
data side at roadmap C4; an entry in `notes/decisions.md`. The flow doc and schema lag § 3's
rulings by design, worked from the C4 list when its tasks are drafted. Next: § 3 item 9, hosting.

### 2026-11-07 (sixth) — § 3 item 7 ruled: the generation boundary

§ 3 item 7 of `builder/ui-spec.md`, ruled in four parts, each agreed one at a time: the
generator receives the finished AppSpec only, with the description and author entering at emit;
the UI sequences the dialog's steps, one safe-to-repeat call per generator step, the permission
popup, the dashboard placement and the download being the UI's own; progress and Retry are the
UI's, the generator holding no run state; the breaking-records comparison is a pure function the
UI runs against the last generated AppSpec kept in the app's record. Propagated: the ruling into
item 7; § 1 item 11's assumption closed; the data side at roadmap C4; the generator's side of the
boundary at roadmap C12; an entry in `notes/decisions.md`. Next: § 3 item 8, payload validation.

### 2026-11-07 (fifth) — § 3 item 6 ruled: the network services

§ 3 item 6 of `builder/ui-spec.md`, ruled in seven parts: every network call is the UI's, with
results entering the engine inside an answer; sign-in, the lexicon lookups and the Inlay lookup
as carried; a composite's definition handed in with the answer; the publish route verified by
service auth, with the handle's labels reversed in full as the name's segments, a choice the
user made on the lean after the first-label collision was raised; the client-metadata route the
worker's; fixtures the engine's tests' only. Propagated: the ruling into item 6; § 2 item 4's
name shape and cross-reference; the data side at roadmap C4; an entry in `notes/decisions.md`.
Next: § 3 item 7, the generation boundary.

### 2026-11-07 (fourth) — § 3 item 5 ruled: sessions

§ 3 item 5 of `builder/ui-spec.md`, sessions, ruled in six parts: the whole snapshot is saved,
document and bookkeeping under separate fields; repo only when signed in, local storage only
otherwise, no expiry; the put request's content-hash check for "Changed elsewhere"; an earlier
version's document upgraded on open by schema version, with what it cannot supply left for the
incomplete list; old-builder records not read, the old builder staying up for them, at the
user's caveat that upgrading could prove hard; one record type of the wizard's own. Propagated:
the ruling into item 5; § 1 item 10's and § 2 items 2 and 9's cross-references closed; the data
side at roadmap C4; an entry in `notes/decisions.md`. Next: § 3 item 6, the network services.

### 2026-11-07 (third) — § 3 item 4 ruled: the snapshot is the only source

§ 3 item 4 of `builder/ui-spec.md`, how the UI holds state: the engine's snapshot is the only
source, the UI redraws the map from it after every step and keeps no copy of the document,
only the state that is not in it (selection, open-form draft, drag, device toggle, scroll, the
Back stack); a form's draft is applied to the latest snapshot and handed in through item 3's
door. Propagated: the ruling into item 4; item 2's and § 2 item 9's cross-references closed;
an entry in `notes/decisions.md`. No data side. Next: § 3 item 5, sessions.

### 2026-11-07 (later) — § 3 item 3 ruled: hand edits, deletion, one incomplete list

§ 3 item 3 of `builder/ui-spec.md`, what the engine does with an AppSpec edited by hand and
with a deletion, laid out in five parts and ruled by the user one part at a time: every change
made outside a card reaches the engine as the whole document through one door, and an edit is
never an answer; nothing below a changed item is touched, the engine re-asking only about the
changed item; the engine performs deletions with § 1 item 18's cascade rules and a preview of
the new holes for the confirm; one incomplete list of records, with dangling references legal
in the working document and refused at emit alone; the advanced panel's apply is a by-id diff
into edits and deletions. Propagated: the ruling into item 3; § 1 items 16 to 18 now point at
it; § 3 item 8's data side; a list at roadmap C4 of what the flow, the schema and the engine
must gain from § 3's rulings, holding item 2's and item 3's data sides; an entry in
`notes/decisions.md`. The flow doc and schema lag item 3 knowingly, by that list. Next: § 3
item 4.

### 2026-11-07 — § 3 item 2 ruled: the browser session, the engine's surface, Back

§ 3 item 2 of `builder/ui-spec.md`, what the engine exposes and whether the UI uses the headless
driver session, laid out in four parts and ruled by the user one part at a time: the UI wraps
the engine with its own browser session, copying only the driver's restore-on-throw guard, no
transcript, the split of the driver into a shared core withdrawn once the user noted the builder
has no use for the driver; the exposed surface settled, with one data side, the holes list to
become records naming the item and what is missing; the browser session has no ending; Back is a
stack of full snapshots through the cards of the current run, no retract event, patches deferred.
Propagated: the ruling into item 2; § 1 item 15's open line now points at it; an entry in
`notes/decisions.md`. Next: § 3 item 3.

### 2026-11-06 — § 3 item 1 ruled: the engine runs in the browser

§ 3 item 1 of `builder/ui-spec.md`, where the engine runs, laid out with the trade-offs each
way and ruled by the user: in the browser, imported as a module into the UI's memory; the
worker keeps the three routes § 2 carried and gains no engine route. Two § 1 rulings already
assumed it, item 13's offline case and item 2's not-signed-in path. Propagated: the ruling into
item 1; item 13's server-engine hedge removed; a note at § 3 item 6 that every lookup is the
UI's own call, the engine never fetching; an entry in `notes/decisions.md`. No data side.
Next: § 3 item 2.

### 2026-11-05 — § 3 opened: the scope list amended item by item

§ 3 of `builder/ui-spec.md`, architecture, opened. Its scope list, accepted as drafted 2026-09-19,
was checked against everything §§ 1, 2 and 7 and the roadmap sent it since, and amended with the
user one item at a time, each proposed and accepted: item 2 starts from the headless driver
session that now exists, a wall reaching the UI as an error for § 1 item 13's strip, not an
ending; item 3 covers edits through the forms and deletions, with what the engine reports before
a delete; item 5 names the three questions § 2 items 2 and 12 sent, the local copy and the
scope's record type; item 7 narrows to the boundary with roadmap C12, which owns the generator;
item 8 adds the whole applied document and a refusal's reason; the excluded line now points at
C12 and keeps the personal page's bundle loading out. Items 1, 4, 6 and 9 stand as drafted. No
ruling made; nothing for `notes/decisions.md`. Next: rule § 3 item by item from item 1.

### 2026-11-04 (later) — § 2 item 12 ruled, § 2 settled: utilities, config and shared code

§ 2 item 12 of `builder/ui-spec.md`, the three folders item 9 found on no item, checked file by
file in the old repo against who calls each. Ruled, as proposed: the case helpers carry with the
lifted name-collision functions (§ 3 item 8); the environment switch and the two scope constants
carry with the sign-in client (item 1), the scope's record types settled where each record is;
the id maker and HTML escaper leave, the engine owning every document id and the builder having
no HTML-string templates; the generator's scope builder goes to roadmap C12, noted there. With
it § 2 is `settled`, every item ruled. Entry in `notes/decisions.md`. Next: § 3, architecture,
`not started`, its scope list of nine items accepted 2026-09-19.

### 2026-11-04 — § 2 item 10 ruled: the old tests gathered and swept

§ 2 item 10 of `builder/ui-spec.md`, the old tests: what items 1 to 9 named, gathered into one
list, and the old `tests/` and `e2e/` folders swept for the rest. Of 45 test files and 2
fixtures: five carry with their code (two as is, two reworked, one with the lifted name-collision
functions), fourteen leave with theirs, four follow item 12, and 22 plus the fixtures go to
roadmap C12 with the excluded generator and renderer. Entry in `notes/decisions.md`. Next: § 2
item 12, the utilities, config and shared code, the last item of § 2.

### 2026-11-03 (later) — § 2 item 9 ruled: the state model, operations, navigation and bootstrap left

§ 2 item 9 of `builder/ui-spec.md`, the old builder's state model and step navigation, checked
folder by folder in the old repo against the engine's snapshot and the rulings each part touches.
Ruled, as proposed: leave all four, code and idea; nothing lifted; the record-type reference
finder's idea carried into § 1 item 18's confirm, the finding the engine's (§ 3 item 3). Two gaps
sent: older documents to § 3 item 5, the builder's address and the browser's back to § 3 item 9.
The three folders on no item, `src/utils/`, `src/config/` and `src/shared/`, added as item 12.
Entry in `notes/decisions.md`. Next: § 2 item 10, the old tests.

### 2026-11-03 — § 2 item 8 ruled: the stylesheet an idea, the reset and layer order lifted

§ 2 item 8 of `builder/ui-spec.md`, the old builder's stylesheet and dark theme, checked in the
old repo's `styles.css` and `styles/` folder against § 1 item 20 and the mockups. The old token
file names fonts, sizes, the palette and two widths only, with about a thousand raw spacing,
radius, line, shadow and motion values across the module files, so it cannot serve item 20's
every-value-a-token rule; the module files style screens items 5 and 6 left; the reference
mockup's token block already covers item 20's categories with the old palette's values. Ruled,
as proposed: carry the idea, write the theme file fresh from the mockup's block, lift
`_reset.css` and the five-layer order as code. The font question (Fira Sans and Dirty Ego
against the mockups' system stack) went to § 4 item 3's outline. Entry in `notes/decisions.md`.
Next: § 2 item 9, the old state model and step navigation.

### 2026-11-02 (third session) — § 2 item 7 ruled: the stack carries whole, § 4 item 1 answered

§ 2 item 7 of `builder/ui-spec.md`, the old builder's toolchain, checked in the old repo's
config files against the code items 1 to 6 carry: vanilla TypeScript, Vite, Vitest, Playwright
and the worker all carry; the Vite config is rewritten to keep only the Lexicon Garden proxy;
the smoke test is left; the engine's stricter compiler setting is adopted for the UI; § 4 item 1
is marked ruled by it. The draft's first wording excluded `jszip` and `@inlay/render` outright;
the user asked whether § 2's "excluded" meant the feature or only the code, and whether the
libraries might return. Reworded: the builder starts without them, and roadmap C12 decides
their return with the generator and its source download; one clause added under C12. Entry in
`notes/decisions.md`. Next: § 2 item 8, the stylesheet.

### 2026-11-02 (second session) — § 2 item 6 ruled: the shell and panels left, the accordion an idea, the collision functions lifted

§ 2 item 6 of `builder/ui-spec.md`, the old builder's workspace shell, accordion and five panels,
read in the old code and proposed in four parts with each precedent quoted and tagged. Found
first that the item's "column layout" names nothing there: the old shell is a sidebar of five
steps over a one-panel content area, the accordion a second copy of the markup. Shell, landing,
step dispatcher and the five panels left, each replaced by a ruling that applies as written;
the accordion carried as the idea § 1 item 12 holds, reshaped. Three would-need-extending leans
offered and all taken by the user: the landing-to-wizard overlay flash left; the accordion's
scroll-into-view carried, one clause added to § 1 item 12; the data panel's two pure
name-collision functions lifted as code to § 3 item 8 with their test. Entry in
`notes/decisions.md`. Next: § 2 item 7, the stack and tooling.

### 2026-11-02 — § 2 item 5 ruled: the small dialogs left, the name-in-use pattern carried

§ 2 item 5 of `builder/ui-spec.md`, the old builder's five small-dialog files, proposed file by
file with each precedent quoted and tagged. Four left, code and idea, each superseded by a ruling
that applies as written: the confirm dialog by § 1 *Look*'s nine ways, the app name dialog by the
first answer on the opening card, the helpers by item 9, the handlers by the diagram's forms,
the browser-only leave prompt and the dashboard's tiles. The prompt dialog's one use, a name
already taken, had no ruling naming it; offered as a would-need-extending lean, the user asked
what the alternative was and whether the outcome differed (not carrying leaves three candidates
open until something forces the question), then ruled: carried. One sentence added to § 1
*Look*'s forms list, the data side on § 3 item 8. Entry in `notes/decisions.md`. Next: § 2 item 6.

### 2026-11-01 — § 2 item 4 ruled in four parts; two standing rules; the strategy note's reason restated

§ 2 item 4 of `builder/ui-spec.md`, the network services, taken one part at a time. Proposing
part 1 the session said the old data panel's two-source search merge could not carry as code
because § 2 item 6 "rules" the old panels do not come over; the user showed item 6 is an outline
and § 1 item 16 rejects only re-hosting the panel logic on the new columns as an intermediate
step, and named the recurring pattern, an old ruling widened and applied mechanically. Ruled:
a precedent forbids only what it named, quoted and tagged applies-as-written or would-need-
extending, never extended unasked (head of `notes/decisions.md`, the preparer agent); in § 2
extract over rewrite (§ 2 header). Then: discovery, statistics and publishing carried as code,
the merge lifted out of the panel, the publish route gaining a caller check (it had none) and
the current domain, noted on § 3 item 6. The user asked why types do not publish under the
person's own domain; found in the May 2026 strategy note, decided on the moat; the user did not
accept the moat as a reason and restated it: the name must keep resolving for as long as any
record uses it, which the wizard promises and a person's domain cannot; any structural advantage
should result from providing a valuable service. Strategy note, `big-picture.md` § 4.8 updated.
Part 4: the picker as an idea, compatible first behind a toggle; its lookup added to the item
and carried; the Inlay renderer excluded to C12; a vanished Inlay component added to § 1 item
18's gate cases; § 1 item 15 gains the one-list sentence. C12 corrected: the lexicon publisher is
§ 2's now. Three decisions entries. Memory updated. No commit yet. Next: § 2 item 5.

### 2026-10-31 — § 2 items 1 to 3 ruled: sign-in, project storage, the generate dialog

§ 2 of `builder/ui-spec.md`, what to carry over from the old builder, begun. Each item read in the
old code of `../atproto-app-builder` against what § 1 and § 7 already rule, proposed as carry the
code, carry the idea only, or leave, and ruled by the user. Item 1: the OAuth client carried as
code (its load-time capture of the return parameters and the compat-scope retry), the login
dialog and the header's sign-in state as ideas already held by § 1 item 2 and the header
paragraph; found that no menu held Sign out, ruled into the handle's menu, the same everywhere.
Item 2: the PDS record service carried as code, reworked for the AppSpec record and § 1 item 10's
version check; auto-save and the local-storage copy as ideas; dirty detection and the project
picker left; the user asked whether local storage had a home, answered § 3 item 5. Item 3: the
user questioned the output generator's exclusion and then which surface the exporters belong to;
ruled that they go with the generator under roadmap C12 (the later statement, 2026-09-25), the
item narrowed to the generate dialog, carried as an idea held by § 1 item 11; the old GitHub
export found unreachable in the shipped builder, recorded on C12. A stale sentence in § 7 item 1
fixed to point at the 2026-10-30 one-background ruling. Three decisions entries. No data side.
Memory: always cite an item with its section. Three commits by the user. Next: § 2 item 4.

### 2026-10-30 — § 7 item 19 drawn and ruled: one line at 1024px; `ui-24` and `ui-25`; § 7 settled

Item 19, tablet widths, stood not discussed when the user asked to close § 7. The user asked about
standard breakpoints and chose one line and two layouts over a tablet band. The ruled drawings
were rendered headless with their fixed widths overridden: 768px broke every desktop screen, 1024px
held, the phone layout held stretched to 1023px. Two pages drawn as the real thing, by two
subagents in parallel: `ui-24-builder-responsive.html` (layout D over mockup 10's phone 2, one
media query at 1024px) and `ui-25-page-responsive.html` (mockup 13's dashboard and mockup 20's
public page over mockup 16's phones, the header's switch working, `#public` for the public side).
The user's look at `ui-24`: the phone arrows redrawn as elbows; the preview kept at its frame's
width and scaled down whole with the percentage in its header; the preview lane measured at 38%
of the tablet frame at 1024px, a flexible column measured short, and at the user's direction the
text column folds to a rail, the headings with counts, whenever the lane would be narrower than the
frame (windows under about 1370px), opening as a drawer over the diagram. Ruled as drawn, the
assumptions with it, and § 7 settled. Propagated to `builder/ui-spec.md` (item 19 rewritten as
ruled; § 1 item 12 and § 7 item 14 point 7's 767px replaced; § 7's header and closing sentence;
the Where-we-are paragraph; both Appendix B tables), `notes/decisions.md` (one entry) and
`notes/roadmap.md` C10 (the pane widths). Item 19's two open points ruled later the same day
(decisions, second entry): one background for both sides in the first version, every person's
own, `ui-25`'s dashboard redrawn on the public side's background; without hover, whatever hover
reveals is shown by default, recorded under § 1 items 1 and 18. A third ruling: the builder's
accordion ships in the first version, since a portrait tablet now gets it (§ 1 item 12, § 7 item
14 point 7, item 19; decisions, third entry). No data side. Appendix B row 2's stale
"still wanted" note for the way-back knob removed, the knob having been drawn 2026-10-25.
Mockup rows: `ui-04` checked; `ui-10` checked; `ui-13` checked; `ui-16` checked; `ui-20` checked; `ui-14` checked; `looks/look-a-backgrounds` checked.
Uncommitted for the user: the two mockups, the spec, decisions, the roadmap, the README and this file.

### 2026-10-29 — `ui-23` reworked at the user's look and ruled as drawn; § 7's drawings complete

The user's look at `ui-23-builder-tour.html`. Scene 11 redrawn: one tile, the Item list, flies
from the Components box into the phone with Components and the App Preview lit together, as
mockup 08's scene 2, in place of three tiles from three directions; the list's place empty until
it lands; the sentence reworded to "Place the components you've built and watch your app take
shape." The welcome notice reshaped: a small heading over each paragraph, "Experimental data" and
"PDS data is not yet private", the first paragraph reworded without the sentence calling the
wizard experimental, a larger third line "Watch the tour again anytime from the ? menu." with the
"?" drawn as the header's button, and "‹ Back to tour" at the left of the button row for a
person who took Skip for Next. Skip, which read as Next in the filled accent, became "Skip tour",
tried as quiet text in the strip (too faint), then moved to the top right under the header as a
dark pill in the arrows' style, off the last scene where the "?" popover opens there; the bottom
right corner and a color of its own set aside. The changes ruled, then the whole ruled as drawn,
every scene, the page's assumptions with it. Propagated to `builder/ui-spec.md` (items 18, 11 and
21, both Appendix B tables, the § 7 wanted-list note, which had still named items 5 and 17) and
to `notes/decisions.md` (two entries). Every item of § 7 now has a ruled drawing. No data side.
`ui-08` checked: its ledger row still holds, scenes 1 to 8 the starting point for `ui-23`. Uncommitted for the user: the mockup, the spec, decisions, the README and this file.

### 2026-10-28 — § 7 item 18 drawn: the builder's first-time tour, `ui-23`

The last personal-page drawing wanted: § 7 item 18, the builder's first-time tour, drawn as
`ui-23-builder-tour.html` over layout D (mockup 04), taking mockup 08's scenes 1 to 8 as the
starting point the ruling named. The workspace under a veil, one part lit at a time in the
wizard's accent with its sentence beside it, ten scenes stepped by arrows at the screen's sides
with the dots and Skip in a strip at the bottom center: the header, the whole map, Answers,
Requirements, the repo, the AppView, Components, the App Preview, Generate, and the "?" menu, new
at the header's right beside the handle, open on "Watch the tour again"; the forward arrow reads
"Finish ›" on the last scene. The sentences for the repo, the AppView and Components are the
landing tour's, word for word. The four ways in are a knob, two near-empty maps and two full
ones, the copy with its "Made from" mark and manual workflow, since lighting regions does not
depend on content. After Finish or Skip, the welcome notice (§ 2 item 11) in the first-time
notice's form, drawn for the first time, then the workspace at rest where "?" works. Not yet ruled
as drawn; the assumed-not-ruled list is on the page. Rendered in headless Chrome to check the
scenes. Spec: item 18's drawn line, the § 7 table row, the `ui-23` row and `ui-08`'s. Mockup rows:
`ui-23` added; `ui-08` changed; `ui-05` checked; `ui-06` checked; `ui-07` checked; `ui-09`
checked; `ui-12` checked.

Later the same day, at the user's look at `ui-23`: the welcome notice's sentence on the temporary
name reworded after the old builder's; a welcome scene added before the header, since neither
earlier tour had one, the forward arrow pulsing there as on the landing tour; then the tour's
ground changed from the person's own workspace to the example grocery app, item 18 re-ruled
(decisions.md 2026-10-28) and the four-ways-in knob gone with it, the App Preview showing the app
rendered on a phone, and mockup 08's three moving pieces back as scenes, the dotted lines from
the requirements to the data, the lit arrows from the data to the components, and the component
tiles flying into the phone before the app runs; thirteen scenes. Spec: item 18's text and drawn
line, the § 7 row, the `ui-23` row.

### 2026-10-27 — § 7 item 17 drawn; point 1 reshaped; `ui-22` ruled as drawn

The last drawing but one for the personal page: § 7 item 17, the library's contents, drawn as
`ui-22-library-contents.html` on mockup 15's deck over Maya's page in mockup 17's look: the list
newest first with the listing date on each row, the opened entry in four cases chosen by a
control, a search for "recipes" that finds two apps neither named for it, and three phones. The
user then questioned point 1's picture, taken by the wizard from the author's own page, and ruled
as a principle that an author's data appears in the library only by the author's choice. Gone
over: the picture generated from the AppSpec, the author's own image, a standing choice against
asking each time, and where listing happens, which the spec had never placed. Ruled (point 1
reshaped, `decisions.md` 2026-10-27): the picture is none, the wizard's empty render or one with
the author's data taken at that Generate; listing and its picture are a third optional extra in
the generate dialog (§ 1 item 11), asked again at every Generate; the author's own image held in
§ 6. Propagated: § 1 item 11, § 6, Appendix B, roadmap C11's listing line. `ui-22` redrawn with
the four cases as the wizard's picture, the author's own data, no picture and no description, and
a fourth scene, the generate dialog with the listing extra, the first drawing of item 11's dialog;
ruled as drawn, every scene, the assumptions of its last note with it. Appendix B's wanted list
for § 7 is item 18 alone. Mockup rows: `ui-22` added; the ledger check reviewed no other row.

### 2026-10-26 (evening) — § 7 item 5 drawn and ruled as drawn; the subject parameter ruled

The third of the remaining personal-page drawings: § 7 item 5, viewer mode, drawn as
`ui-21-viewer-mode.html`, not a screen of its own but three scenes over the page's own apps. Scene
1, point 2, with an App control: Favorite bands, one view mixing the list with an add line and
handles, as Maya sees it and in viewer mode with the add line and handles gone and the list laid
out as if they were never there; the Profile, example #10's two views split by audience, the
owner's with the edit form and the visitor's without. Scene 2, points 1 and 4: the same bundle at
four addresses, in a pane on Maya's dashboard and on Tomás's, running as each, and with a DID in
the address on Maya's public page and opened on its own as the deployed app, in viewer mode.
Scene 3, point 3: the page's reckoning from each app's AppSpec as a table, five apps, two refused,
and arrange mode's dimmed tile with its reason, mockup 13's, as the one place the answer shows.
Awaiting the user's look. The user then questioned the drawing's invented address,
`…/favorite-bands/?subject=did:plc:…`, and the alternatives were gone over: a path segment, a
hash fragment, a message from the page, a handle in place of the DID. Ruled (item 5 point 1,
`decisions.md`): the query parameter, named `subject`, a handle or a DID, the page passing the DID
and a hand-written link the handle; no slash before the `?`; deployed apps at
`/apps/{handle}/{app}` under the wizard's origin. Why: the page's own frames are nearly all the
traffic, and the bundle must run wherever its folder is copied, which a query asks nothing of the
host for and a path segment does. Scene 2 redrawn. Data side: the generator's, written into
roadmap C11 with a pointer to C12. The user then ruled every scene as drawn, the assumptions
with it, written into item 5: the deployed app on its own as its panel on the wizard's dark
ground, the mixed view's layout, the strips and the reckoning as drawing devices. Appendix B's
wanted list is now items 17 and 18. Last, the decisions log cleaned up: its tail put back in
date order, and the rulings of 2026-10-25 and 2026-10-26 that had entries only here and in the
spec given theirs, five entries with index lines; the `ui-15` row's "not yet ruled" corrected.
Mockup rows: `ui-13` checked; `ui-17` checked; `ui-20` checked; `ui-15` checked.

### 2026-10-26 (later) — § 7 item 4 drawn at desktop width and ruled as drawn

The second of the remaining personal-page drawings: § 7 item 4, the public page at desktop
width, drawn as `ui-20-public-page.html` on mockup 17's page. Scene 1, the page at its address
under three headers swapped by a Who's looking control, a stranger's with Sign in, a signed-in
visitor's with their own handle and menu, the owner's with the switch, the status line and
Arrange, the page under each the same, in viewer mode with the footer door; an Address bar knob
drawing the browser's bar over the screen; a knob making one pane the "couldn't load" note of
mockup 19. Scene 2, the not-found page, "There's no page at this address." with the address under
it and the footer door, a Cause control changing only the caption, since the page is the same
whether the page is off, never made or the handle unknown. Ruled as drawn the same day, the
assumptions with it, written into item 4: the signed-in visitor's header and the way home in
their menu, the not-found sentence and the address under it, the address bar as a drawing device.
Appendix B's wanted list is now items 5, 17 and 18. No data side.

### 2026-10-26 — popovers close on an outside click; the three drawings reviewed

The user looked at the 2026-10-25 drawings: `ui-15` scene 6 and `ui-04`'s Opened-from knob as
drawn; `ui-13` situations 6 and 7 as drawn except the delete confirm's words, "its file and its
deployed copy", which named things a person does not know. Ruled (§ 7 item 13 point 5): the
sentence now reads "Deletes Reading log for good. It will be erased from your App collection on
your Personal Data Server, and it will stop working here. Records you made with it stay on your
server."; deleting an own app also asks the person to type the app's name, Delete disabled until
it matches, own apps only, since a removed collected app comes back by collecting again, and its
border and button in the error color, red, where the remove confirm keeps the warning yellow;
`#a6-del` redrawn. Ruled: every popover closes on a click anywhere outside it, recorded under § 1 item 21's
header mark and applied to the three popovers drawn, `ui-04`'s Made-from mark, `ui-11`'s saved
mark and `ui-13`'s status popover. Mockup rows: `ui-01` checked; `ui-03` checked; `ui-06`
checked; `ui-15` checked; `ui-17` checked. Done on branch `page-drawings`; the user merged it into
main and pushed the same day. Also set that day: no Claude attribution line in commit messages
(the four branch commits were rewritten without it), and the user approves each commit message's
wording before it is written. Later the same day, on main (work goes on main again; the branch
habit of 2026-10-25 was drift from the merge-gate rule, and the README, the memory index and the
commit-message note now say so): § 7 item 15 drawn as `ui-19-pane-errors.html`, five scenes, the
pane that cannot run in each case, its public twin, the reconnect banner, the "can't be reached"
page and the line under the private switch, on mockup 17's page, the picture background and the
app panels, after a first draft on mockup 13's plain paper was caught by the user; ruled as drawn the
same day, the assumptions with it, written into item 15. Mockup rows: `ui-13` checked; `ui-11` checked; `ui-16` checked; `ui-04` checked;
`ui-12` checked; `ui-14` checked; `ui-17` checked. No data side.

### 2026-10-25 (later) — § 7 items 9, 11 and 13 drawn: the refused line, the copy and its mark, the shelf's two confirms

The first of the remaining personal-page drawings (Appendix B's wanted list), the three that were
small additions to existing mockups. `ui-15` scene 6 (`#b6`): Collect refused in the server's
consent window, the entry still open, one line under Collect, Collect pressable again (item 9
point 4). `ui-13` situation 6 (`#a6`): the copy Maya made of a collected app at the front of the
shelf, "yours · made from @tomas…" on its tile, the collected original beside it with its pin
switch (item 11); the new Confirm control (`#a6-rm`, `#a6-del`) shows the inline confirm in the
tile's place with item 13's two ruled sentences, Remove / Keep and Delete / Keep. `ui-13`
situation 7 (`#a7`): a collected app whose author's latest version asks more than the grant
covers, a note above the running app in the page's look with one button, "Review and allow",
in item 15's pane-note shape (item 9 point 5). `ui-04`: an Opened-from knob (`#copy`,
`#copy-pop`) puts the builder in the manual workflow with no card and the "Made from
@sam.example.social" mark beside the app name, its popover holding the source document, the
version and that the copy follows nobody (item 11); the Way back knob now records "Dashboard" as
ruled 2026-10-06 and the other three wordings as the record. Assumed, not ruled, each noted in
the mockup: the confirm in the tile's place and the tile widening; the pane note's place, words
and button label; the refused line's words. Fixed in passing: `ui-13`'s render loop threw at its
end since the popover button joined the Side row (2026-10-20), so the state after it never
applied. Spec: item 9 point 4's "not drawn yet" dropped; Appendix B's wanted list is now items 4,
5, 15, 17 and 18; rows 1, 9, 11, 13 and the `ui-04`, `ui-13`, `ui-15` rows updated. Mockup rows:
`ui-17` checked; `ui-01` checked; `ui-03` checked; `ui-06` checked. On branch `page-drawings` for the user's merge, with the README and this log.
No data side.

### 2026-10-25 — Appendix B made the mockups' single ledger; the mockup-ledger gate added

The user proposed sorting `mockups/` into folders by standing. Found: Appendix B's third table
already carries the verdict per file and per scene, which folders cannot (mockup 8 is replaced
for scenes 1 to 8 and current for 9 to 12), and a move would stale the paths the logs link. Ruled:
no folders, no renames without discussion, the third table is the ledger. The user also caught the
table's `ui-08` row as stale: its scenes 1 to 8 became the starting point of the builder's own
tour when § 7 item 18 was ruled 2026-10-17. A cleanup pass fixed that row and the others the
tour's `ui-14` → `ui-17` replacement had left behind (§ 1 item 2's row and body, § 7 items 1 and 4,
the § 7 intro, the `ui-06` and `ui-12` rows). New: `scripts/check-mockup-ledger.sh`, run from the
accretion check, silent unless a mockup or a row changed: every file has a row, every named file
exists, a changed mockup's row changes, and the rows a change could have touched are marked
checked here. Mockup rows: `look-a-editorial` checked; `ui-05` checked; `ui-07` checked; `ui-09`
checked; `ui-13` checked; `ui-14` checked; `ui-17` checked. Done on branch `mockup-ledger`, since
it changes the gate; the user merged it the same day. No data side; flow, schema and example-run
state untouched.

### 2026-10-24 — the tour's strip placed and made light; scene 2's caption dropped

The strip of the landing tour's controls, left open 2026-10-23 as § 7 item 1 point 10, was
measured against every scene with a headless browser: centered at the foot it overlapped the
caption band of scenes 2 and 7 and the repo card of scene 3. Right-aligned to the footer still
clipped both; inset like the arrows, with the caption band run from the page's left edge and the
repo card moved a little left, cleared everything. The user ruled that placement, then a light
strip over the dark hills, a near-white pill with dark text, drawn behind a Strip knob with dark
kept as the record. Scene 2's caption, the same sentence as scene 1's, was removed on the user's
try and ruled gone (point 6). Noted, left as is: the tour's skip is the "Make your own page"
button. Two decisions entries; spec items 1 and 2 and Appendix B updated; `ui-17`'s intro says
what stands. No data side; flow, schema and example-run state untouched.

### 2026-10-23 — `ui-18` drawn; the tour's header ruled: Maya's throughout, the controls in a strip

The user asked for the fourth option drawn: `ui-18`, two bars, the visitor's header across the
top and Maya's whole screen framed and scaled down beneath it, with a "Maya's screen" label and
a knob to hide it. Then ruled § 7 item 2 for the tour: option 2, `ui-17`'s pattern, Maya's
header in every scene and the dots, Sign in and "Make your own page" in a strip floating at the
foot of the page; `ui-17` replaces `ui-14` as the landing. Rejected: `ui-14`'s swap at scene 4,
`ui-18`'s two bars, and the undrawn swap given a cause. Left open on purpose as item 1 point 10,
for a session of its own: where exactly the strip sits, since as drawn it crowds some of the
tour's elements. Decisions entry added; spec items 1 and 2 and Appendix B updated; the two
mockups' intros say what stands. No data side; flow, schema and example-run state untouched.

### 2026-10-22 — `ui-17`: the tour with Maya's header throughout, drawn as an option

The user found `ui-14`'s header swap at scene 4 possibly confusing and asked what else there
was. Four options were named: the swap given a cause (the pointer pressing Sign in first);
Maya's header through the whole tour with Sign in beside it; Maya's header throughout with the
tour's controls out of the header; two bars, the visitor's over Maya's framed screen. The user
asked to see the third in a new mockup, the current ones left alone until a ruling: `ui-17`,
`ui-14` copied, Maya's header in every scene and the dots, Sign in and "Make your own page" in a
floating strip at the bottom of the page. Spec item 2 and Appendix B name the options; no ruling.
No data side; flow, schema and example-run state untouched.

### 2026-10-21 — `ui-14` and `ui-15` brought in line: the switch and status line in the header

The two drawings that still placed the Dashboard / Public page switch in the page's masthead
were redrawn to the header placement of § 7 item 2 (ruled 2026-10-18 and 2026-10-20), as `ui-13`
draws it at desktop width: the switch right of the wizard's name behind a thin rule, the status
line after it ending in ›, the masthead with the name and handle only, the stranger's view with
neither. `ui-15` was a straight move. `ui-14`'s tour needed a choice, since its header is the
visitor's own: the drawing keeps that header through scene 3 and swaps in Maya's at scene 4, where
the caption signs her in, the pointer pressing Dashboard there. Recorded as open under item 2 for
item 1 to rule; the alternative, her controls beside Sign in from scene 1, is named and not
drawn. Spec item 2 and Appendix B; no ruling made, so no decisions entry. No data side; flow,
schema and example-run state untouched.

### 2026-10-20 — `ui-13` ruled; the phone header drawn and ruled; the status line made one control

The user accepted `ui-13` as drawn and had its assumed list moved into the spec as ruled (item 2's
header details, item 6's Arrange / Done button, dark style and shelf titles; the rest was ruled
already). Then the phone header, drawn both ways in `ui-16`: the user preferred the segmented
control but asked whether the public side put four tappable things too close. After precedents
(Notion's publish panel, the share dialogs of Figma and Google Docs, the Published badge of Framer
and Webflow) the user ruled the status line one control at every width, opening a panel with the
Public page switch, "Open my public page" and "Copy link"; "turn off" in the menu was ruled out as
something a person would have to hunt for. `ui-13` gained the popover, `ui-16` lost the second-row
form and gained the sheet and the turned-off phone; the address in both follows item 4 point 1.
Spec items 2, 6 and 14 and Appendix B; `notes/decisions.md` entries for both days. No data side;
flow, schema and example-run state untouched.

### 2026-10-18 (later) — `ui-13` redrawn: the switch and status line in the header

The first step of item 2's drawing pass, one file at a time by the user's choice so later
drawings follow whatever the first settles. `ui-13`: the Dashboard / Public page switch and its
status line moved from the masthead into the wizard's header, the masthead cut to name and
handle, and a Side control added to situations 1 and 2 showing the dashboard, the owner's public
side (the visitor's page in viewer mode, Habits absent, a Reading log present, the footer door)
and the public page turned off (the turn-on control in place of the apps). Arranging on the
public side draws the shelf with Habits refused. Assumed and not ruled, listed in the mockup's
notes: the switch's place right of the wizard's name with the status line beside it, the cyan
underline, the ↗ and the dim "turn off", the turned-off page's words. Spec: item 2's redrawn
line, Appendix B's item 2 and `ui-13` rows. No ruling; flow, schema and example-run state
untouched. Next: the user's eye on `ui-13`, then `ui-16` both ways.

### 2026-10-18 — § 7 item 2 reshaped: the owner's controls move to the header; item 19 added

Before closing § 7 the user asked which drawings were still wanted (listed from Appendix B), kept
the tour's one-paragraph entry in § 1 item 21, and raised two things. Tablet widths: nothing in
the spec or roadmap covers the wizard's own screens between a phone and a desktop, so item 19
was added as not discussed. The owner's view of their public page: the switch and status line
in the page's masthead made the page itself read differently to the owner and a visitor; the
user proposed, from a page builder seen on the web, that the owner's controls live in a header
and everything under it be the visitor's page exactly, and the session confirmed the pattern
(the WordPress admin bar and its peers). Ruled and written into item 2: the switch and its
status line move to the wizard's header, the masthead is the name and handle only, the owner's
public side renders in viewer mode, "Only you see this" ruled for the dashboard side, the
new-tab link kept as a second way to look; the phone header's shape is left to item 14's
drawing, both ways. Reworded: items 1, 4, 6 and 14, Appendix B's item 2 row and four mockup
rows. One decisions entry with its index line. The README's next action is the drawing pass.
Flow, schema and example-run state untouched.

### 2026-10-17 — § 7 item 18 ruled: a first-time tour of the builder

Item 18 walked one question at a time. The session proposed no tour; the user ruled a tour.
Then, each proposed and held: shown once on the first opening whatever the way in, before the
welcome notice; the old workspace tour's lit-region form over the person's own workspace,
stepped by arrows as the landing tour is (the session had wrongly recalled the landing tour as
timed), with the Personal Data Server and AppView sentences kept at the user's direction;
dismissed by Skip or the last arrow, a skip counting as seen, once per repo on the pool record
and per browser when not signed in, the flag moving on sign-in. The user wanted a replay and
asked where tools put it; a "?" help control at the header's right with "Watch the tour again"
was agreed over the header menu. Propagated into the header's controls, § 1 items 2 and 21 (the
tour as the ninth notice element, flagged for the user to confirm), § 2 item 11, § 7 items 1 and
7, Appendix B, roadmap C11's data list; one decisions entry with its index line. § 7 has no
unruled item; the README's next action is the user's close. Flow, schema and example-run state
untouched.

### 2026-10-16 — § 7 item 17 ruled: the library's contents

Item 17 walked one question at a time, each a lean the user held without amendment: the
wizard takes the entry's picture at listing and after each Generate, rendering a
dashboard-only app empty on its panel background and showing the name there when no picture
exists; newest listed first with no sort control; no categories; search over the name, the
author, the author's description and the permission sentences; the author's description is
the AppSpec's own; and the library on a phone follows item 14's one column, which item 14 had
set aside for here. Other orders and categories are held in § 6; Appendix B lists item 17's
wanted drawings; one decisions entry with its index line; roadmap C11's data list carries the
listing's side (picture, date, search index, no collection count). The README's next action
is item 18. Flow, schema and example-run state untouched: `app.description` already exists in
the schema and the listing is the library's record, tracked in C11 until a lexicon holds it.

### 2026-10-15 — § 7 item 15 ruled: errors and edge states on the personal page

Item 15 walked one case at a time: a shape for every pane that cannot run (the page's look, one
sentence, one action on the dashboard; "couldn't load" alone on the public page), then seven
cases. Two of the user's questions changed the outcome: whether a pin is a copy or a collected
app (a collected app, so it ends when the author removes the app), and what a cleared browser
or new device does to a remembered version (moved it into the pool entry, which now always
carries a version). An own app deleted while placed was struck, since item 13 already covers
the only delete. A pinned version left without its permission gets a note and Follow the
latest; a copy from the shelf tile takes the pool entry's version. Lost connections reconnect
by a banner or per pane; an owner's server down gives a visitor a "can't be reached" page; the
Spaces disclaimer is a standing line under the private switch. Items 7, 9, 10, 11 and 12
amended to match; Appendix B lists item 15's wanted drawings; one decisions entry with its
index line; roadmap C11's data list carries the pool entry's version. The README's next action
is item 17. Flow, schema and example-run state untouched: the pool entry is the page's record,
tracked in C11 until a lexicon holds it.

### 2026-10-14 (later) — § 7 item 14 ruled and drawn: the personal page on a phone

The session proposed seven points for item 14 and the user agreed to all in one reply, adding
that the phone layout ships in the first version: one column of panes in placed order on both
arrangements, each app laid out by its pane's width and never by the device, an opened app as
item 3 point 3 on a phone, the masthead stacked with the switch below the handle, arranging by
handle in the column with the shelf as a sheet, the visitor's view unchanged, the breakpoint
assumed to be the builder's 767px. A search for an earlier phone or tablet drawing of the page
found only the builder's (`ui-10`) and the tour's cartoon devices, so `ui-16-narrow-page.html`
was drawn new, five phones, and checked headless. The item lists what the drawing assumes beyond
the seven points as not ruled. One decisions entry with its index line; Appendix B rows for
item 14, the mockup and item 4's phone view; roadmap C10 notes the pane-width rule; the README's
next action is item 15. Flow, schema and example-run state untouched: nothing new is stored.

### 2026-10-14 — § 7 item 13 ruled: removing an app from the page

Item 13's five questions walked one at a time and ruled on the recommendation: removal never
deletes the person's records; the page × only unplaces with no confirm and the shelf × removes
from the pool, and so from both pages, after an inline confirm, as the arrange mode drew them;
the app's connection is revoked at the server then forgotten, forgotten anyway if revocation
fails; re-collecting is a fresh collection whose records come back on their own, the confirm
saying so; the confirm before deleting an own app is the inline confirm with the warning in its
sentence, no dialog, and deleting unticks deploy. The user asked what the revocation assumption
meant and accepted it as marked unverified. Item 6's drawn-not-ruled list loses the point this
settles; Appendix B wants the two confirm sentences in `ui-13`. One decisions entry with its
index line; the README's next action is item 14. Flow, schema, roadmap C11 and example-run state
untouched: nothing new is stored, the pool entry goes.

### 2026-10-13 — § 7 item 11 ruled: making your own copy of a collected app; item 18 added

Item 11's three open points walked and ruled: the copy records its origin (author, source
document, version), shown in the builder as a "Made from" header mark rather than a one-time
notice; the builder opens on the workspace at rest in the manual workflow, not the finished
card, since this person never ran the dialog; the collected app stays in the pool beside the
copy, nothing swapped, removal being item 13's. The user asked how a person facing the workspace
at rest knows what to do next: the header's workflow name and switch, the enabled Generate
button and the columns' forms, as § 1 item 16 has it, added to item 11. Whether a person who has
never seen the builder gets a tour of it first the user wanted decided, not parked, so it became
§ 7 item 18 (tried in § 6 first and moved). Appendix B gains item 18's row and item 11's wanted
drawings; one decisions entry with its index line; the README's next action is item 13. Flow,
schema and example-run state untouched; noted that the copy's origin (author, source document,
version) is a fact stored in the AppSpec document and `schema/v0.md` has no field for it yet;
at the user's direction roadmap C11 gained a list of what the schema and lexicons must gain from
§ 7's rulings, so such a gap is carried on a working surface, not only here.

### 2026-10-12 — § 7 item 9 ruled: sign-in and permissions for an app on the dashboard

Item 9 prepared from roadmap C11's note and the login precedent, then walked as four questions.
The user ruled: one client-metadata document per app under the wizard's origin, own apps as
well as collected, one connection per app; consent at collecting, at Generate for own apps;
the server's consent screen in a popup from the press of Collect, sign-in itself staying a
full-page trip; a refusal leaves the app out of the pool with a line under Collect. Asked for
loose ends, the user ruled a fifth point: a permission the author adds after consent is asked
for again from the pane, which shows "needs a new permission" with a button. Three notes added
without a ruling: the first-time notice precedes the popup, a deployed app has a second client
file at its own address, and § 1 item 11's Generate dialog lists the permission as a step. Item
15 gains two cases, Appendix B names the two small drawings wanted, roadmap C11's open list
drops what is now ruled, one decisions entry with its index line. Flow, schema and example-run
state untouched.

### 2026-10-11 — § 7 item 8's library drawing ruled; item 17 added; two small rulings

The library drawn as `mockups/ui-15-library.html`: the way in as the last tile of the shelf's
row, the library rising as a second deck above the row, two forms for the entries, the first
drawing of the first-time notice, the collected app's tile arriving on the shelf, the new
person's arrival. The user chose form B, the list with the chosen entry opened beside it, and
confirmed every assumption the drawing's last note listed. Three of them, where the picture comes
from, the order of entries and categories, the user wanted parked for a later ruling, so a new
§ 7 item 17, the library's contents, holds them with the search box's scope and an author's
description; how an app enters the library stays with the strategy ruling. Asked for other loose
ends, the user ruled two on the spot: all three first-time notices' headings name the act, and an
app that cannot run in viewer mode can still be collected, its shelf tile then dimming while the
public page is arranged. Two decisions entries with index lines; Appendix B rows for item 8, item
17, § 1 item 21 and the new file; § 2's welcome notice untouched beyond the heading rule.
Flow, schema and example-run state untouched.

### 2026-10-10 (later) — § 7 item 8 ruled: collecting an app

Three points put to the user one at a time. The library is browsed from the arrange mode only,
the builder has no way in, the user's call. A library entry shows the author, a picture, the
permissions the app will ask for and whether it can run in viewer mode, the user's call over
the leaner entry. Links: the user read "from a link" as pasting a link into the library while
arranging, and said a link outside the wizard that opens it and offers to collect sounds
dangerous; ruled out of the first version and not forever, held in § 6 with both shapes
recorded. One decisions entry with an index line. Checking item 8 for loose ends found that the
library's own shape, panel, screen or the shelf growing, is nowhere ruled or drawn; the user
chose to settle it by drawing, next. Noted: the entry's wording of permissions depends on item
9's shape. Flow, schema and example-run state untouched.

### 2026-10-10 — § 7 item 7 ruled: where the arrangements are stored

Four questions put to the user one at a time, each agreed as proposed: an arrangement is a
record of its own kind under a wizard lexicon, placement only, never an AppSpec; the dashboard
arrangement readable by anyone is accepted until Spaces; not deployable in this version; the
public page's on/off choice is a field on its arrangement record. On the second the user added
that the person must be told, and set the rule: notify at every first save of something a person
might think private, erring toward too many. That turned up a gap: the old builder's welcome
notice ("data on a PDS is not yet private") had not been carried into the new spec, so it was
added to § 2's carry-over list as item 11; a first-arrange notice went under item 7 and a
first-collection notice under item 8, the user setting the latter's wording; all three share a
new eighth notice element in § 1 item 21, the first-time notice, shown once per repo. Closing
the item found two more points, agreed as proposed: a pool record lists collected apps with
their pin settings and holds the notice flags, correcting point 1's wording; each arrangement
stores its own background, closing that roadmap C11 question. Two decisions entries with index
lines; roadmap C11 updated. The opening summary undercounted the ruled items, missing 10 and 12.
Flow, schema and example-run state untouched: the new records are the wizard's, not AppSpec
constructs. Next: item 8.

### 2026-10-09 — § 7 item 6 ruled: arrange mode

Five points put to the user one at a time. The first four agreed as proposed: one arrange mode
for both pages, working on whichever the masthead switch shows; own and collected tiles told
apart by their controls, one list; most recently changed first, New app and Open a file fixed
at the front, the library at the end; an app that cannot run in viewer mode dimmed on the
public page's shelf with the reason on hover. The fifth the user raised: flipping the switch
mid-arrange should ask save, discard or cancel; the hold-until-Done rule it rests on was
proposed back and agreed. Before that, a question on item 5 answered from the spec: the owner
keeps the masthead switch on their public side, and the visitor tab opened from the status line
has none. A sixth point was found in item 16's list, reopened under item 6 but missing from item 6's
own open list, what Generate means for the page: agreed as proposed, Generate always puts the
app on the dashboard and deploy and download are optional extras. One decisions entry with an
index line. Then item 16's § 1 pass, on the user's go: § 1 reworded to the page's shape in one
pass (the landing, sign-in, the gallery as arrange mode, the finished card and After Generate,
the header menu's picker dropped, the strategy doc's identity sentence), Appendix B updated,
item 16 ruled; the one reading the pass made, the framing and name cards over the muted
workspace on every path, was ruled when the user asked what it meant. A second decisions
entry records the pass. Flow, schema and
example-run state untouched. Next: items 7 to 15, starting with item 7.

### 2026-10-08 — § 7 item 5 ruled: viewer mode

Four points put to the user one at a time, each agreed as proposed. The page hands the subject
to the app as the owner's DID in a query parameter on the frame's address, so one bundle runs
everywhere; write controls are left out in viewer mode, not disabled, with an audience-split app
showing its visitor view; which apps qualify is derived from the AppSpec by the page, not
declared, an app qualifying when something still shows with writes gone and every kept read is
public; a deployed app's visitor view comes free from the same mechanism and the wizard adds
nothing for it in the first version. One decisions entry with an index line. Flow, schema and
example-run state untouched. The user committed the spec, decisions log, README and status log
mid-session (`999217f`). Next: item 6, arrange mode; its first point's proposal is on the table.

### 2026-10-07 — § 7 items 3 and 4 ruled: the dashboard and the public page

Eight points put to the user one at a time, brief by request, each agreed as proposed. The
dashboard (item 3): panes stay in the order the person placed them, a new one last; the
dashboard always opens on the panes; an app opened alone fills the body inside the page's
chrome with a way back; a one-view pane is yes in principle but not in the first version, held
in § 6 and waiting on C9. The public page (item 4): the address is the handle under the wizard's
origin with an @ (`starting.place/@maya.bsky.social`), keyed by the DID since handles change;
no page at an address is one plain not-found whatever the cause; a signed-in visitor sees what
a stranger sees; an app that cannot load keeps its pane with a quiet "couldn't load" note. The
user asked where the handle comes from (the account, via the DID) and what a signed-in visitor
seeing more would mean (an app on Maya's page reading Jon's repo too, left for later). Two
decisions entries with index lines. Flow, schema and example-run state untouched. Next: item 5,
viewer mode; its first point's proposal is on the table. Uncommitted, for the user.

### 2026-10-06 — § 7 item 2 ruled: the names, the switch, and an optional public page

The user asked first whether the last session had wrapped up (it had) and where "personal page"
was used before ruling on names: only in the notes, never in a mockup. Ruled: "Dashboard" and
"Public page" are the names the person sees; "personal page" stays the notes' name for the
whole. The switch sits in the masthead as mockup 14 draws it; the owner's public side keeps it,
and the status line is the link to the public address in a new tab, which is the visitor's view.
The builder's way back reads "Dashboard" (`ui-04`'s knob updated). Against the proposed
always-on empty public page, the user chose to let a person have none: the switch always shows,
and the off state's status line reads "Public page · off · nobody can see this" with the turn-on
control in place of the apps. Storage of the choice went to item 7, the visitor's view of an
address with none to item 4. The off state is not drawn. One decisions entry and its index line.
Flow, schema and example-run state untouched. Next: item 3. Uncommitted, for the user.

### 2026-10-04 — Page backgrounds ruled; the landing tour's page gets a picture (mockup 14 replaces 12)

The user, looking again at the three looks, noted that look B alone had the page and the apps
on different backgrounds, and that this is the realistic case once people choose their own
page backgrounds and apps carry their makers'. Ruled so, with four points left open in roadmap
C11 (dashboard and public page sharing one background; picture or color only; restyling a
collected app; where the choice is stored). Four drawings of look A under the ruling in
`mockups/looks/look-a-backgrounds.html`; option 4, a picture, chosen and carried through the
whole tour as mockup 14, a copy of 12 with that one change, which replaces 12 as the landing;
12 kept as the record. Accepted as drawn: cream rings and repo lines, the picture at full
strength in the opening, the habit tracker on lilac, no caption blur, panels ending with their
content. The dashboard sharing the picture is drawn, not ruled. Checked by headless-Chrome
screenshots of the opening, scenes 2, 3, 5 and 8 and the stranger's view; scenes 4, 6, 7 and
the opening card not looked at. One decisions entry; § 7 item 1 point 8 and the mockup tables
updated. Flow, schema and example-run state untouched. Next: item 2. Uncommitted, for the user.

### 2026-10-03 (later) — The opening cards' words ruled; § 7 item 1 ruled

The words on the doors card, the question card and the two sign-in cards gone over and ruled.
The doors card carries no "Question 1" label. Its fine print is larger, "Sign in" in the
highlight color, and "Have an AppSpec file? Open it." becomes "Saved an app as a file? Open it
here." The fifth rotating placeholder becomes "Concerts I am going to". On the sign-in cards the
line under the heading is larger and brighter, and the line under the handle box is cut to "New
to atproto? Make an account first." (a "learn more here" link was tried and dropped), carried
into § 1 item 2 and mockups 05, 06 and 08. Any dashboard with nothing able to run opens
arranging. From the 2026-10-02 entry on the example apps, a reason the user did not give ("a
server not yet designed") was removed. One decisions entry; item 1 marked ruled. Checked by
headless-Chrome screenshots of the doors card and the sign-in cards, not after the last cut.
Flow, schema and example-run state untouched. Next: item 2. Uncommitted, for the user.

### 2026-10-03 — The move from public page to dashboard ruled; the tour changes sides once

The open point left by removing the ring on the switch taken up and ruled: a drawn pointer
presses the switch in scene 4, after the scene arrives still on the public page, and scene 3
keeps the masthead lit so the switch can be read first. A first drawing pressed the switch back
for scene 6; the user ruled instead that the dashboard is held from scene 4 to the end, the
opening card included, with the band added in scene 5 kept on the list. Scene 6's caption
becomes "She made three of these. The fourth…", since the dashboard shows four apps (a version
without numbers rejected: "this one" was unclear); scene 8's caption moves up beside Maya's
name. One decisions entry 2026-10-03; § 7 item 1 points 6 and 8. Checked by headless-Chrome
screenshots of scenes 4 and 6 to 9. Flow, schema and example-run state untouched. Next: the
cards' words. Uncommitted, for the user.

### 2026-10-02 — The tour's example apps and dashboard drawing ruled; § 7 item 1 points 7 and 8 closed

Point 7 (the example apps) taken up and ruled: three, as drawn, all reading only Maya's own repo;
no app needing a gathering service is shown, so every app on screen keeps scene 3's promise.
Point 8 (the dashboard drawing) rendered and ruled: it holds, with the drag handles darkened, an
add line under the habits, and the pulsing ring on the Dashboard switch removed because it was
not clear what it pointed out; how the tour shows the move from public page to dashboard is
reopened as a new open point under item 1. Rereading scene 4, the user found the caption untrue
("the same apps" while the reading log was swapped for the habit tracker) and the swap hard to
see; ruled: no swap, the reading log stays and the habits slide in beneath it, the caption now
ending "and one more that only she sees"; the middle column tightened to fit. Three decisions
entries 2026-10-02; § 7 item 1 points 7 and 8. Flow, schema and example-run state untouched.
Next: the new open point and the cards' words. Uncommitted, for the user.

### 2026-10-01 — The landing tour's captions ruled; § 7 item 1 point 6 closed

Point 6 (the tour's words) taken up. The eight captions of mockup 12 and the other words on
screen were laid out scene by scene. Ruled: scene 3 says "kept in an account she owns, not on
our servers"; scene 5 says "It is saved straight to her own repo"; scene 6 says "added from our
app library" (the user's wording); scene 7's panel title loses "by answering questions, no
code"; scene 8 stays; the example page's masthead shows the Dashboard and Public page switch in
every scene; everything else stays for now. Assumed, not ruled: the stranger's view keeps the
line "Public page · anyone can see this". The cards' words were not gone over. Mockup 12
redrawn and checked in a browser. Decisions entry 2026-10-01; § 7 item 1 point 6. Flow, schema
and example-run state untouched. Next: points 7 and 8, and the cards' words. Uncommitted, for
the user.

### 2026-09-30 — Arranging the dashboard ruled as done in place; § 7 item 1 point 5 closed

Point 5 (a person with one app) taken up. The user asked whether the dashboard's modes had been
ruled; they had not beyond the name, so mockup 13 was drawn: the dashboard at rest and while
arranging, in two forms and five situations. Drawing it showed that an unfinished app cannot
run on the page, which split the point in two. Ruled: form A, arranging in place with a bar on
each app and a shelf of what is not on the page, form B (a separate screen of tiles) rejected;
one finished app lands on the dashboard; one unfinished app opens the dashboard already
arranging. The drawing's other assumptions are listed in § 7 item 6 as not ruled. The user
raised a warning that deleting an app is permanent, and whether it is a dialog; parked under
§ 7 item 13. Point 8 (the tour's dashboard drawing) opened and put off. Decisions entry
2026-09-30; § 7 item 1 point 5, items 6 and 13, Appendix B (three rows moved out of the wrong
table). Flow and schema untouched. Next: points 6, 7, 8. Uncommitted, for the user.

### 2026-09-29 — The way back from the builder ruled; § 7 item 1 point 3 closed

Taken up one point at a time at the user's request. The way back drawn into mockup 04's header
at the far left, an arrow and a label before the app name, with a knob to compare four
wordings; the left chosen over the right so the header reads as a path, page then app. Ruled:
it always leads to the dashboard, never the public page or "where they came from"; the label
names the dashboard by whatever item 2 calls it, "My page" a stand-in; a person not signed in
sees no way back; the header menu's project picker is dropped, the arrow the one door, the
menu keeping Save to PDS, Export and Open a file; going back needs no confirm and loses
nothing. Decisions entry 2026-09-29; § 7 item 1 point 3, item 16's picker bullet, Appendix B's
§ 7 note and item 1 row; mockup 04's menu hover text. § 1's picker and gallery text waits for
item 16's pass. Flow and schema untouched. Next: points 5, 6, 7, 8. Uncommitted, for the user.

### 2026-09-28 (third) — The opening card ruled as two doors; § 7 item 1 points 1, 2 and 4 closed

The user listed what a person arriving at the landing can do and proposed a broader first
card, "Where would you like to begin?". Assessed and agreed: the cases collapse to sign in or
not and page or app; two doors, the page (sign-in required, then the dashboard in arrange mode
with the library open) and an app (sign-in optional, then the builder, never through the
dashboard); "What would you like to build?" moves to the next card behind the app door; sign-in
is not a door, since a returning person signs in from the header or the fine print and finds
their apps on the dashboard, two steps, no shorter path. Ruled by the user, with the doors one
line each and the deploy note as a hint under the app door. Decisions entry 2026-09-28 (third);
§ 7 item 1's ruled paragraph and points 1, 2, 4; Appendix B rows. Mockup 12's scene 9 redrawn:
the doors card, and behind it the text card and both sign-in cards, clickable, with hashes.
§ 1 items 1 and 2's text waits for item 16's pass. Flow and schema untouched. Next: points 3,
5, 6, 7, 8. Uncommitted, for the user.

### 2026-09-28 (later) — Look A folded into mockup 12; the tour reworked and ruled to move by arrows

Mockup 12 redrawn with look A in every scene: the page, masthead and colophon as in the look;
what is not lit fades into the paper and a lit app gets a vermilion ring; the dashboard side
(mode switch, drag handles, add lines, the habit tracker) drawn in the look for the first time.
The tour reworked with the user scene by scene: a muted opening with only the words and a
pulsing arrow, the page clear on the first press; the middle column's swap made a visible
slide, a beacon ring on the Dashboard switch, adding a band its own scene with the ring on the
add line; scene 7 redrawn as the workspace in small after the user caught it showing data and
components as columns instead of in the diagram. Nine scenes. Ruled: the tour moves by arrows;
the self-playing version rejected and removed (§ 7 item 1 point 9 closed; point 8 marked
folded). Appendix B rows updated; decisions entry 2026-09-28 (later). Flow and schema
untouched. Next: item 1's points 1, 2 and 4. Uncommitted, for the user.

### 2026-09-28 — The landing ruled page-first (mockup 12 replaces 08's tour); look A chosen; § 7 item 1's open points listed

The user asked to start over on what a first-time visitor should learn, how, and in what order.
Mockup 12 drawn: an example person's public page as the first screen, a tour (the page, her
repo, the dashboard, a collected app, how one app was made), then the opening question; the
same page at rest as the stranger's view with a footer door. Ruled: the page ships in the same
version as the builder (spec, roadmap C11 and mockup corrected); mockup 12 replaces mockup 08's
tour, 08 kept for borrowing and a possible builder tour, its sign-in scenes still current; the
tour shows the dashboard before sign-in; the question stays "What would you like to build?"
("What will you build?" is LEGO Fortnite's tagline, not used); the footer is the stranger's door
for now. § 7 item 1 now carries a numbered list of eight open points, with the opening question
widened to the whole page (points 1, 2 and 4 share one answer) and sign-in-required raised.
Three looks for the example page drawn in `mockups/looks/`; look A, editorial, chosen, B and C
rejected. Decisions entry 2026-09-28. Flow and schema untouched. Next: fold look A into mockup
12. Uncommitted, for the user.

### 2026-09-27 — The personal page reshaped: the home, two arrangements, viewer mode; § 7 now sixteen items

Working § 7 item 1, the user asked what a signed-in person's home is. Ruled: the personal page
is the home and the builder a tool opened from it; the page has a public page (apps in viewer
mode, no session, the owner as subject supplied by the page at load) and a private dashboard
(apps in full); the list of built and collected apps is the dashboard's arrange mode, which the
gallery becomes; the combined page is an arrangement. Private data ruled in three parts (per
data type; the PDS checked per person at sign-in; loud refusal without Spaces). § 7 rewritten to
sixteen items, with item 16 holding the six § 1 points the shape touches (the landing and
Generate reopened under § 7 items 1 and 6; § 1 amended in one pass after both are ruled).
Roadmap C11 rewritten in place; § 1 item 3 and the header paragraph point at § 7. Decisions
entry 2026-09-27. Flow, schema and mockups untouched. Next: the landing question under § 7
item 1. Uncommitted, for the user.

### 2026-09-26 (later) — § 1 of the UI spec settled; its two personal-page points moved to § 7

With items 13 and 21 ruled, every § 1 item was ruled; the user moved the two questions the
personal page had written back into § 1 (the header switch between the builder and the
personal page; whether the gallery stays a signed-in visitor's home) to § 7 item 1 and closed
§ 1. Spec preamble, § 1 heading and opening, the header paragraph, item 3 and § 7 item 1
edited; decisions entry 2026-09-26 (later). Flow, schema and mockups untouched. Next: § 7 item
1. Uncommitted, for the user.

### 2026-09-26 — Items 13 and 21 ruled: the notice elements and the error cases; drawn

The user asked for a shared vocabulary of notices before ruling on item 13's error cases, so
item 21 was added under Look: seven elements, five gathered from earlier rulings, two new (the
card in place, the banner). Both new ones drawn with alternatives in the new
`mockups/ui-11-notices.html` (checked headless), then ruled step by step: the failure strip
under the card body, Retry as a button in the block, the next card as the only confirmation,
the banner over the header mark alone, its button beside the text, Retry after a partial deploy
resuming from the failed step. Item 13's five cases assigned; the three the mockup did not draw
accepted as proposed. Two theme tokens added, the error color and its glow. Decisions entry
2026-09-26; Appendix B updated. Flow and schema untouched. Uncommitted, for the user.

### 2026-09-25 (later) — Item 12 ruled: the diagram stays whole on a phone; drawn

The accordion ruling of 2026-09-13 predated the diagram and did not say what it does with one
drawing. Four options laid out in prose, then drawn as four phones in the new
`mockups/ui-10-narrow.html` (checked headless), with the device toggle as a knob. Ruled: option
2, a three-panel accordion (answers, requirements, the diagram) with the drawing stacked and
the arrows running up and down; the toggle stays; a card opens at the top of its panel. Three
assumptions written as such: the 767px breakpoint, the toggle starting at mobile, drag and drop
unchanged. Decisions entry 2026-09-25 (later); Appendix B updated. Flow and schema untouched.
Uncommitted, for the user.

### 2026-09-25 — Item 11 ruled: the generate dialog; drawn; the generator gets a roadmap home

First settled that the generator's "out for v1" in the builder README was the engine's scope,
not the wizard's, so item 11 belongs in the UI spec; the § 2 exclusion line reworded. Five
points put to the user, all ruled: deploy, download or both, chosen by the person; the old
builder's questions plus what to produce, lexicons published on the way; a modal with step
progress when deploying, the browser's download UI otherwise; the address and open link in the
modal, on the finished card and the gallery tile; Update replaces the deployed version, with a
warning for record-breaking changes. Drawn in `mockups/ui-02-incomplete.html` behind a Gate
knob, checked headless. Roadmap C12 added for the generator and its deploy service, which no
item owned. Decisions entry 2026-09-25. Flow and schema untouched. Uncommitted, for the user.

### 2026-09-24 (night) — Item 19 ruled: no undo in v1

Five points put to the user (whether any undo; one step; where; how far back; the delete
confirm beside it). Ruled on the first: no undo in v1; Back, changing and deleting are the ways
back, the delete confirm the guard. A later undo held in § 6 with the shapes noted. Item 8's
one-undo-step assumption dropped. Decisions entry 2026-09-24 (night). Nothing to draw; flow and
schema untouched. Uncommitted, for the user.

### 2026-09-24 (evening) — Item 18 ruled: deleting an item; the gate's fourth clause; drawn

Six points put to the user; the discussion turned on answers. Ruled: the slot's hover × on
every item where it is edited, paused or manual, never inside a dialog card, the gallery's × left
as drawn; always an inline confirm, Remove / Keep, naming what is left incomplete; only the
item goes, except that a requirement goes with its last answer (a requirement can serve two
answers, so "last"); the answers the engine needs are fields, never answer cards, so every card
carries the × and no engine mark is needed (an earlier turn's engine mark withdrawn); the first
answer is never deleted, known by position, with the advanced panel's warned Apply the only way
past. Four dangling cases go to the gate: a data type nothing uses, a component whose data type
or requirement is gone, a composite whose child is gone, a menu item at a gone view. Propagated
into the flow's T19 as a fourth trigger and clause the same evening, logged in the flow's
archive; the engine does not have it yet. Drawn: `ui-04` gains the ×, the confirm and the
dangling mark, working for every kind and checked in headless Chrome, with one wording fix
after the user's test (a data type is unused only when no requirement and no component names
it); `ui-02` gains a dangling component in the Generate list. Decisions entry 2026-09-24
(evening). Schema untouched. Uncommitted, for the user.

### 2026-09-24 (later) — Item 17 ruled: changing an earlier item

The path (pause, click, edit, resume) stood from 2026-09-13; two open points remained. Ruled:
where an edit happens follows the kind of item, answers and requirements in the left box's
inline form, components and views in the diagram, a data type in a form opened by clicking it
in the diagram, never as text in place; the first answer changes like any other answer, with a
read-only first answer rejected. What the engine does with derived items stays with § 3 item
3, now naming the first answer as a case. Decisions entry 2026-09-24 (later). Schema and flow
untouched. The data type's form is undrawn. Uncommitted, for the user.

### 2026-09-24 — Item 10 ruled: saving is automatic with a standing mark in the header

Started from the old builder's PDS persistence (saves 1.5 seconds after each local write, a
"Save to PDS" button that flashes its state, no standing mark, last writer wins). Ruled:
saving stays automatic, with "Save to PDS" kept in the menu; a standing mark beside the app
name from a fixed vocabulary ("Saving…", "Saved", "Unable to save", "Changed elsewhere",
"Saved in this browser"), a button opening a popover with the full reason and the actions,
following Google Docs, since the reason cannot be bounded and hover and truncation were both
rejected; a version check on save with Reload or Overwrite; first save after the name card;
opened files and moved-in browser apps saved at once, settling the two deferrals in items 3
and 9; the 500 KB cap kept. What the record holds and the check's mechanism stay with § 3 item
5. Decisions entry 2026-09-24. Schema and flow untouched. Not drawn. Uncommitted, for the user.

### 2026-09-23 (third session) — Item 9 ruled: export and open a file

Export had entered the spec on 2026-09-12 as a word carried from the old builder, where it was
the Generate panel's "Download ZIP". Ruled: export is the AppSpec as a JSON download from the
header menu, no dialog, at any time, the document alone, named after the app with
`.appspec.json`; the generated app stays Generate's output (item 11). An import to match, "Open
a file", with three doors: the header menu beside Export for everyone, the gallery tile after
New app, and a second fine-print link on the opening question card for a person arriving with a
file, which skips the first cards and opens the sign-in card over the file's app. The menu as
the only door was rejected as undiscoverable. Opening from the menu without a sign-in confirms
before replacing the browser's app and offers Export first. Item 9 retitled; items 1 and 3
amended; the link drawn in mockup 08, now reachable at `#question`. Decisions entry 2026-09-23
(night). Schema and flow untouched. Uncommitted, for the user.

### 2026-09-23 (second session) — Item 8 reopened and ruled: the advanced panel is editable

The user asked when the read-only advanced panel had been decided. Traced it: offered as "in,
out, or read-only view" on 2026-09-13, read-only recorded as the choice; the "editor later"
sentence was the session's elaboration, not a ruling. Reopened on the user's reasoning (a
visible document a person owns should be editable, or not shown). Checked precedents: tools that
show a raw document beside a visual editor make it editable; the rest show it only at export
and import. Ruled: editable with apply-and-validate; then the open points: "Edit as text" in the
header menu, a panel over the workspace that pauses the dialog, the document alone, no
selection mark, Apply and Cancel, errors listed with paths. Item 16 retitled to two workflows.
Two decisions entries dated 2026-09-23. No mockup: nothing in it was a visual choice. Schema
and flow untouched. Uncommitted, for the user.

### 2026-09-23 — The personal page: roadmap C11 widened, spec § 7 drafted and its scope accepted

The user's new feature: a second space beside the builder where a person collects and uses
apps from the library, combines their own side by side, and can publish a public view. Checked
the sign-in question against the reference PDS source (no scope-length limit; scopes must be
declared verbatim; `repo:*` and `include:` exist); the portal-to-apps-elsewhere model fails on
the OAuth client, not CORS, and static hosting makes the page-as-runtime model cheap. Ruled:
both kinds of app free unless cost accrues; follow the author by default with a pin switch;
the fork offered on the page and in the library. C11 widened in place; § 7 added with eleven
items, scope accepted; § 1 gains two reach-back open points. Decisions entry 2026-09-23.
Schema and flow untouched (a product surface, not the model). Uncommitted, for the user.

### 2026-09-22 (second session) — Spelling sweep to American English

The user noticed British spellings in replies and the repo. Sixty-two replacements across
nineteen live files (spec, mockups, decisions, notes, schema): centered, labeled, color, gray,
behavior, neighbor, normalize, catalog, modeled. One CSS class in mockup 05 renamed with its
uses. The archive folder left as is. Committed by the user. Ended before the new feature the
user wants to discuss.

### 2026-09-22 — Items 2 and 3 of the UI spec ruled; the returning unsigned visitor

Item 2's two open points ruled: a person who continued without signing in sees no gallery, and
the header menu's project picker and save to PDS are disabled for them with a hover text (the
user rejected live entries that open the sign-in card); a later sign-in moves the browser-kept
app into the repo by itself, no warning, and the gallery opens with it as a tile. Item 3 ruled
on all five points: the landing path goes straight into the new app after the framing and name
cards (closes § 6's second point); no empty gallery, a signed-in person with no apps meets the
two cards as if New were pressed; delete as a × with a confirm, rename in the workspace, no
copy; New first then most recently changed; the picker is the gallery. The user clarified that
one app in the repo still gets the gallery, to choose between it and a new one. A case the user
found: an unsigned returning visitor with an app in the browser skips the tour and question and
meets the sign-in card over that app, with its own hint line; Continue opens the workspace on
it. Mockup 06's gallery redrawn (×, "last saved" lines, order, paths); mockup 08 gained a
returning-visitor state on scene 9 and scene 12, the saved app. Two entries in
`notes/decisions.md`. After the first wrap-up: the header's Sign in moved to the right edge
once the Get started button goes (mockup 08), the gallery's delete mark redrawn as a corner
circle (mockup 06), and Appendix B added to the spec, a table of where each § 1 item is drawn
and which mockup stands, with the spec's stale "Where we are" paragraph refreshed. Ended before
a new feature the user wants to discuss. Uncommitted.

### 2026-09-21 — Item 15 ruled: the New tile opens scenario F unchanged

The last open point of § 1 item 15 settled: a signed-in person starting a new app from the
gallery's New tile meets the framing question and the name-and-kind question as the same two
centred cards over the muted gallery that the landing path shows on the return from sign-in,
with no held answer. Item 15 marked ruled; item 5's qualifier and item 3's open point closed
with it. Then item 2 taken up: the "Where should this app live?" heading rejected; the sign-in
card adapted from the old builder's login dialog, with "Continue without signing in" kept and
the three failure cases as one sentence under the box; drawn as scene 9 of mockup 08 (the
scene after the question, same card style, no lit regions, the demo app's content removed, the
App Preview at tablet width with a Log in button), framed by mockup 09's scenario G. "Sign in
to skip this" opens the same card with Answers empty and leads to the gallery; "Continue
without signing in" stays in the workspace and asks the framing and name-and-kind questions as
centred cards there (scenes 10 and 11). Scenes 9 to 11 accepted as drawn, words included.
Dated ruling tags stripped from the spec's items; the decisions log carries the dates. Next:
item 2's two open points.

### 2026-09-20 — The last four controls of item 15 drawn and accepted

Drew the four controls item 15 of `builder/ui-spec.md` § 1 had ruled in words but not drawn, as
scenarios C to F of `mockups/ui-09-question-cards.html`: the lexicon search (two tabs, a typed
address, a preview with "Adopt this type"), the pre-filled sentence box (before and after the
cut), the field-type menu with its ten rows and the which-type second card, and the framing and
name-and-kind questions on the return from sign-in, centred over the muted gallery with the
held answer. The user accepted all four with their card words. Recorded in `notes/decisions.md`
2026-09-20; pointers in the spec's items 2 and 15. Item 15 waits only on the New tile question,
item 2 on the sign-in screen and its failures. No schema, flow or example-run change. Uncommitted.

### 2026-09-19 (fourth session) — Item 15 of the UI spec: how questions are presented

The user accepted the five scope lists as drafted, to be amended as each topic starts, and chose
§ 1 item 15 first. A map of the wizard flow's twenty-one templates showed the card needs a small
set of controls, and that two templates are forms. Ruled, with the user answering one question
at a time: a question is a run of small cards with a step counter and a Back; a card widens for
a list or a form and never points at the inline form; a no-item question sits beside the column
its item will land in; the framing and archetype questions are asked on the return from
sign-in; the field-type menu shows type-free reference entries and asks the type on a second
card; Inlay components come through a search-with-preview control carried from the old
builder's lexicon search, which also fills the flow's "already on the network" capture; picked
words are a text box pre-filled with the sentence; a repeated entry is one card with its running
list. Drawn in the new `mockups/ui-09-question-cards.html`; Back and Next added to mockup 04's
card. Item 15 stays outline until four controls are drawn. Item 5 gained the button row; items
2, 3, 17, 19 and §§ 2–3 took a line each. Recorded in `notes/decisions.md` 2026-09-19 (third).
No schema change; a pointer in the flow's T9. Uncommitted.

### 2026-09-19 (third session) — Scope lists for spec topics 2 to 5; item 16 corrected

Drafted a scope list for each of `builder/ui-spec.md` §§ 2 to 5 (ten, nine, six and seven items,
each with its exclusions and owners), grounded in the old builder's modules, the engine's interface
and `notes/big-picture.md`; all five lists await the user's check. The user caught an over-reading
in § 1 item 16: "the dialog workflow is the only way to build" had generalised the round-six
rejection of a hand-drawn data arrow; the manual workflow creates items and that is building.
Corrected in the spec and recorded in `notes/decisions.md` (2026-09-19, later). A trace of the rest
of item 16 found one more unsourced clause (the engine "must expose what manual edits need"), now
an open question for topic 3. No schema, flow or example-run change. Uncommitted.

### 2026-09-19 (later) — Landing page re-ruled: the tour replaces the ring

The user kept mockup 08's last change (the components caption lowered below the phone's list; committed
as "adding animation to landing page") and ruled that the tour replaces the ruled landing page: the
first screen for anyone not signed in is the muted workspace, the half-minute tour plays, and the
opening question comes up over the picture. A person who arrives signed in still skips to the gallery
(mockup 06, screen 3). Recorded in `notes/decisions.md` (2026-09-19); `builder/ui-spec.md` § 1 items
1 and 3 rewritten; the mockup's note updated. Assumed, not ruled: the tour plays on every arrival by a
person not signed in. No schema, flow or example-run change. Uncommitted.

### 2026-09-19 — Landing-page tour (mockup 08) refined one change at a time

Worked through `mockups/ui-08-landing-tour.html` with the user ruling keep or revert on each change.
Kept: the skip link became a cyan "Get started building" button in the header's top-right corner
after Sign in, fading out at the question card (a dim-and-brighten cycle was tried and removed as
distracting); the lit region now lifts, grows and brightens as a whole with every inner detail a
shade up, tall regions growing less to stay clear of the header, and lines drawn only after the
grow finishes; captions are larger, on a near-black bordered backdrop, placed beside their region
(preview's to its left, the components/repo/appview ones to the right over the muted neighbours,
answers' to the right of the column), with scenes 6 to 8 sharing a centred box near the bottom.
The last change (components caption lowered below the phone's list so the flying tile no longer
crosses it) awaits the user's keep-or-revert. Nothing ruled for the spec; no decision, schema,
flow or example-run change; nothing committed.

### 2026-09-18 — UI spec topic 1 reopened; scope list drafted; § 1 rewritten as current-state statements

The user asked why topic 1 had been closed. It had been marked settled on the landing-page
ruling because round seven said it would be; no list of what the topic contains had ever been
agreed, so "every open point closed" meant only "every question raised so far is answered", and
the topic's own description (screens, order of questions, map and dialog, going back) had never
been checked. The user reopened it. Ruled: a spec topic gets a scope list, with owners for what it
excludes, before it is worked, and closes only when the list is checked off and the user says so;
and the spec holds the design as it stands, not the path to it. § 1 was rewritten against a
twenty-item list (each ruled, outline or not discussed), overrides between rounds resolved to the
last word, the eight rounds dropped from the spec (their record is `notes/decisions.md` from
2026-09-13 and this log's 2026-09-12 second-session entry). Two gaps surfaced: the accordion
predates the diagram (item 12); whether the menu's project picker is the gallery (item 3).
Recorded in `notes/decisions.md` 2026-09-18. Nothing for `schema/v0.md` or `notes/wizard-flow.md`;
no example run; nothing committed.

### 2026-09-17 (later) — UI spec round eight: the landing page ruled; § 1 settled

The user ruled the landing page by combining wireframes A and D from
`mockups/ui-05-landing-login.html`: the opening question ("What would you like to build?",
labelled "Question 1") centred in a ring of small example-app pictures, the placeholder rotating
one sentence per example and lighting the matching picture; sign-in as step 2 with the answer
held, or at once for a returning person; D's gallery after sign-in and as the home of anyone
arriving signed in. Drawn live in `mockups/ui-06-landing.html` (the rotation and highlight run in
the page), checked in headless Chrome. Recorded in `notes/decisions.md` (round eight) and
`builder/ui-spec.md` (round eight; § 1 `settled`); one point held in § 6 (gallery or straight
into the new app after the question). Combining apps into a larger app, which one of the pictures
shows, captured as `notes/roadmap.md` C11. Nothing for `schema/v0.md` or `notes/wizard-flow.md`;
no example run.

### 2026-09-17 — Detour: who fetches for a component (roadmap C5 ruling)

A detour from the landing wireframes, which stay unruled. Walked how T15 forms components and T12
realizes them, then how the inherited builder's checklist module fetches and loops for itself
while an Inlay component is fed records by a generated bind function. Agreed and recorded in
`notes/roadmap.md` C5: components render, the app fetches and acts; a component receives records
and named actions and never a raw method like `fetch`; the component contract therefore declares
actions beside data shape and config; each generated app carries only the runtime parts its spec
needs, with packaging deferred to the generator. Nothing for `notes/decisions.md`, `schema/v0.md`,
or `notes/wizard-flow.md`; no example run.

### 2026-09-16 (later) — UI spec round seven: topic 1 down to the landing ruling; landing and sign-in wireframes

Closed the open points round six left in `builder/ui-spec.md` topic 1: the lock starts off; the
"Switch to dialog workflow" wording stands; a default view stays open, moved to § 6; the
answers-and-requirements box keeps its full width and narrows only in desktop mode (the user had
wanted its earlier width back); the trace lines between an answer and a requirement, which the
narrowing had pushed off the left edge of the screen, now loop through a gutter inside the box.
Both mockup changes made in `mockups/ui-04-layout-d.html`, checked in headless Chrome, and ruled
by the user on sight. Made `mockups/ui-05-landing-login.html`: four from-scratch landing and
sign-in wireframes (A the opening question as the landing page, B pitch plus sign-in card that
becomes the picker, C land in the empty workspace with sign-in as the first card, D one-field
sign-in then a gallery with diagram thumbnails) for round four's item 8, unruled; the user is
looking at them and rules next session, which settles § 1. Recorded as round seven in the spec,
`notes/decisions.md`, and roadmap C10. Nothing for `schema/v0.md` or `notes/wizard-flow.md`.

### 2026-09-16 — UI spec round six: the detailed layout-D mockup, ruled

Made `mockups/ui-04-layout-d.html`, a working page of layout D in the dark theme with every
appearance value a token: the three workflows switchable, the dialog card placed beside the region
it changes and flipping left when the right has no room, trace lines both ways on select, the
incomplete dot, border and tooltip, drag-and-drop of tiles and placed components, "+ row", the
"+ col" ghost column with its span drag, and the Generate corner. Checked its states with headless
Chrome in a throwaway profile (no browser extension; the user never wants one), which caught a boot
crash from a shared class name. The user's five changes, all ruled: wide arrows point the way the
record moves (writes at the data, reads at the component, labelled `list`, the thing fed, or
`get`); a slot is removed by a hover × with an inline confirm when it holds anything, rows
normalised afterwards (proposed, tried by the user, ruled); the components column keeps its full
width in every mode and the answers-and-requirements box narrows; each view holds one layout per
screen mode, with a lock icon and a draggable band that shares edits across two or three sizes; the
ghost column's text ends "esc to cancel". Recorded in the spec (round six), `notes/decisions.md`,
roadmap C9 and C10 (three trees per view; the lock; the strip dropped), and the README's mockups
line. Nothing in `schema/v0.md` or `notes/wizard-flow.md`: the tree is C9's work.

### 2026-09-15 (evening) — UI spec round five: the split design, wireframed and ruled

The user's insight: the old builder and the mockups so far are list-based, but components and
views are better shown than described. Made `mockups/ui-03-wireframes.html`: four grey-box
layouts of the same app — answers and requirements stacked in one text box on the left, an app
diagram on the right with data types inside their containers, wide labelled arrows pointing the
way records move, and components and views drawn. A, B, C differ in where a component lives
outside a view; D is the lean (A's tile column, C's tabs, a desktop/tablet/mobile toggle that
collapses the column to a strip on desktop). Ruled: the split; one view at a time; the toggle as
a preview; dialog builds, manual edits (drag to place, reorder, move; no arrow drawing); views as
a tree of rows and columns with the ghost-column drag and the "+ row" line, both drawn in D.
Round five in the spec and a dated entry in `notes/decisions.md`; roadmap C9 (the tree in the
AppSpec and generator) and C10 (device modes) captured. Nothing for the schema or flow yet: the
tree is C9's work. Nothing committed; the user commits.

### 2026-09-15 — UI spec round four closed on the incomplete-state mockup

Ruled the last open item of round four on `mockups/ui-02-incomplete.html`: unfinished items get
a dot in the warning colour plus a border in that colour, with a hover tooltip (counts on column
headers rejected); the dashed empty-column note stays, noting it may never apply to Views if a
default view is created with the project; the Generate modal stands as mocked. Spec item 1 and a
dated entry in `notes/decisions.md`; the mockup defaults to the ruled options. Nothing for the
schema or flow. The user has new ideas for the mockups, to be tried next session. Nothing
committed; the user commits.

### 2026-09-13 (evening) — UI spec round four ruled; incomplete-state mockup made

Took the eight round-four questions one at a time. Ruled: the Generate modal (list of what is
incomplete, with close / continue in dialog / continue in manual); going back is pause, edit the
item, resume; a final card offers change / save and close / generate; a sub-second slide-in
before the next card; read-only AppSpec view; desktop first, accordion later as its own tasks;
design tokens so themes swap without code; login and project picker as screens before the
columns. Question 1's column-side part (marks vs counts) leans marks pending a mockup, so made
`mockups/ui-02-incomplete.html` (marks in three styles with tooltips, header counts with hover
lists, an empty-column note, the modal). One engine question left open in the spec: what
happens to items derived from a changed answer. Recorded in the spec and as a dated entry in
`notes/decisions.md`; nothing for the schema or flow. Nothing committed; the user commits.

**2026-09-13 (later) — trimmed the resume surfaces.** Measured what a fresh session loads: the
README status had grown into a summary of the UI spec, and it duplicated queue.md *Next up*;
the decisions queue carried a 1,500-word index that `notes/decisions.md` and the archive already
hold. Now: README Current status = next action + blockers + one pointer per thread (ceiling 180
words); *Next up* = example-run state only (ceiling 140 words); the decisions queue holds only
the entry template and the open items, with the triage bar's governing copy in the
`wizard-interviewer` agent; `check-accretion.sh` enforces the ceilings; the wrap-up steps and the
exit checklist say the same. Owned resume cost roughly halved. Branch `trim-resume-surfaces`,
the user's to merge.

### 2026-09-13 (second session) — UI spec: Answers column in; paused and manual modes confirmed; round four posed

Explained the 2026-05-17 deferral (answers as a note under each requirement versus a column of
their own; no reason for the lean was recorded). Ruled on `mockups/ui-01-dialog-columns.html`:
the Answers column is in, the first of five; paused and manual modes stand as mocked, the manual
form inline (drawer rejected), the mockup's buttons, forms and styles the reference look.
Recorded in the spec's round three and as a dated entry in `notes/decisions.md` closing the
deferral; nothing to propagate to the schema or flow. Corrected the spec's line that overstated
the old lean as a ruling. Posed round four as eight open questions, written into the spec so
another topic could be discussed without losing them. Nothing committed; the user commits.

### 2026-09-13 — UI spec round three: dialog style, Generate, menu, lines, re-entry

Answered how answers are stored: straight into the working AppSpec (answers are nodes,
2026-05-17; the ledger and worklist sit beside it, never in it); the UI spec already records
"no intermediate answer document". Ruled on `mockups/ui-01-dialog-columns.html`: dialog style D
(card beside the active column, right by default, left when the right lacks room — the mockup
keeps all four styles for reference), Generate in the lower-right corner, the hamburger menu on
the right. Fixed the mockup's lines to walk both directions (back to origins, forward to
products) and added re-entry buttons in the header's workflow pill: Resume when paused, Switch
to dialog workflow in manual; both recorded in the spec's round three. Still to confirm: the
Answers column, the paused and manual modes. Nothing committed; the user commits.

### 2026-09-12 (second session) — The browser-UI spec begun; first mockup

Agreed that C4 step 5 (the browser UI) is too thinly worded to break into tasks and is specified in
conversation first: `builder/ui-spec.md`, six topics plus an appendix, each with a status; the task
pipeline takes over settled sections only. Topic 1 in progress. Agreed: two workflows (dialog by
default; manual by choice; switchable any time on one AppSpec; possibly an advanced direct-edit
option — all new to the design record); the conversation is the dialogs plus the AppSpec, answers
being nodes in it (2026-05-17); equal columns in the dialog workflow, widening columns plus inline
forms or a drawer in manual; columns leaning Answers · Requirements · Data · Components · Views
(the Answers column deferred by the 2026-05-17 ruling to this mock; user to confirm); lines only
for the selected item; no sidebar, no visible worklist; the dialog card beside the column it
changes, holding focus, with pause (view restored on resume) and exit-to-manual; Generate leaning
lower-right and disabled until finished, so incompleteness must be shown; app name left, login
upper right, project picker and save-to-PDS in a menu; login, project picker, export, save-to-PDS
in the first version; narrow screens probably an accordion; the dark cyan theme as the starting
look. Rejected: re-hosting the old builder's logic on flexible columns as an intermediate step.
Requirement on the engine noted: what to ask next must be recomputable from the AppSpec alone.
Wrote `mockups/ui-01-dialog-columns.html`: five columns, dialog styles A (popover over the
column), B (strip below), C (replaces the column body), D (beside the column, left or right,
overlapping the neighbour), three Generate placements, menu side, and paused (lines on select)
and manual (column widens, inline form) modes. Nothing committed; the user commits.

### 2026-09-12 — Step 3 drafted: the pipeline agents, two scripts, and the run-task workflow

Drafted the three pipeline agents (`test-writer`, `worker`, `task-review`), `scripts/task-worktree.sh`
(branch `task/NN`, worktree at `../worktrees/task-NN-<repo>`, node_modules linked for the engine) and
`scripts/pre-merge.sh` (trial merge in a throwaway worktree; exit 0 clean and automatic, 3 clean but
the user merges, 1 conflict, 2 error; `--apply` merges only on an automatic gate), and the saved
workflow `.claude/workflows/run-task.js` (test-writer, then worker and review with at most two
hand-backs, then the trial merge; the session creates the worktree before and applies the merge
after). Scripts smoke-tested on a throwaway branch (clean, process-file gate, reservations gate,
standing-rule gate, conflict, engine-repo worktree); the workflow's dry run passed with zero agents;
the saved name resolved after the first run by path. Two rulings: *merge* means only a branch into
main, edits in the main checkout are *committed* by the user (agent files and the script header
reworded); wrap-up quotes open reservations and walled tasks and puts them first in the next action
but no longer calls the session "not closed" (task format, task index, wrap-up command, exit
checklist reworded). Reviewer hands cleared task defects to the preparer via a *Preparer notes*
section at the bottom of `tasks/README.md`. The 2026-09-11 commit landed at the start of the
session. Nothing committed at wrap-up.

### 2026-09-11 — Tasks 04, 06, 07 done; the lexicon audit closes; reservation tags become a rule

Task 06 ran (general-purpose worker; 2.5 min, ~62k tokens): the four object kinds map to named
definitions reached by `ref`, `number` to `integer`, `strongRef` shipped; reviewed by the session
(done check, scope, must-nots), two reservations. Task 04, the ruling session, ran over 2026-09-10/11:
the user ruled `unknown`, `cid-link`, `bytes` out of scope and `union open` not yet forced (one at a
time, under "would keeping it let a wizard user build something they could not otherwise?"), and
ruled `date` keeps the full-timestamp mapping with a calendar-only date a plain string; entry
`decisions.md` § 2026-09-11; six ledger cells reclassed. Task 07 drafted, marked ready, run (6 min,
~60k): date sample passes (all 13 do), one clause added to the mapping comment, seven published
open-union fields reclassed, counts 34/49/0. Task 06's reservations: the stale intro went to task 07;
the 190-word comment led the user to cut the whole comment block to ~140 words (per-kind history and
the four object shapes removed, both recorded elsewhere). The `datetime` deferral (OQ-flow-2) ruled
moot and removed from the schema comment, the ledger's format-datetime row, and the flow doc (inline
update note). The reservation-tag rule written into `notes/task-format.md` and corrected the same
day: a worker never widens scope; an out-of-scope need is a wall. Roadmap D marked a standing ledger.
Finished tasks moved to `archive/tasks/`. Nothing committed at wrap-up.

### 2026-09-10 — Tasks 02, 03, 05 run and reviewed; tasks 04 and 06 drafted

Tasks 02 and 03 ran in parallel (general-purpose workers; 6 and 5 minutes, ~100k and ~80k
tokens). Task 02: 7 of 13 field kinds pass the real validator; the four object kinds, `number`
(fraction) and `date` (date-only) fail. Task 03: 19 `app.bsky` record lexicons at commit
`7277010…`, 83 fields, every one matched a ledger row. Review with the user, one issue at a time,
under the reviewer's rules (done check, scope, must-nots): both passed. Task 02's three
reservations ruled (keep the document-shape check; camel-case ids; yes to a follow-up task).
Task 03's two reservations exposed a ledger flaw: one class per construct hid that `array` and
`ref` are only partly covered, and a field with a length limit was filed under its type's row, so
63 of 83 fields read as covered when 34 could be authored. Task 05 drafted, marked ready, run
(5 min, ~100k), reviewed and done: `array` and `ref` split by qualifier, least-covered rule,
counts recomputed. Task 06 drafted (the mapping-comment fix). Task 04 sent back to draft with
task 05 added to its After line. Finished tasks moved to `archive/tasks/`. Process finding on
reservations recorded in the README. Nothing committed at wrap-up.

### 2026-09-09 — Task 01 reviewed and done; four reservations ruled

The user reviewed task 01 with Claude: ran `scripts/check-lexicon-ledger.sh` (exit 0) and ruled
on the four *Needs your eye* lines. (1) The `union open` row: first collapsed into one `union`
row, then restored once it was clear a ruling against open unions needs its own row so it can be
made without ruling out unions as a whole; the split stands, with the note now saying what such a
ruling would and would not affect. (2) The `bytes` size-limit rows fall with `bytes`; accepted.
(3) `at-uri` and `did` formats reclassed from covered to not yet forced: only the framework's
`provenance` field emits them, no user-pickable field kind does, so "covered" hid a gap. (4)
Record keys stay covered via `cardinality`; the generation direction is task 02's. Ledger now 18
covered / 35 not yet forced / 6 candidate. Task 01 set `done`, actual cost 20 min / 95k tokens.
Tasks 02–04 checked; none of their Work depends on what changed. Nothing committed at wrap-up.

### 2026-09-08/09 — First task run end to end; reservations rule added

Task 01 (lexicon construct ledger, roadmap D) was marked `ready` by the user 2026-09-08 and run
by a worker agent: `notes/lexicon-ledger.md` (59 rows: 20 covered, 33 not yet forced, 6 candidate
for out of scope) and `scripts/check-lexicon-ledger.sh` (exits 0; verified to fail on a broken
copy). Cost about 20 min / 95k tokens against an estimate of 25 / 250k. Status set to
`review (with reservations)`; the worker's four judgment calls (the `union open` row, the `bytes`
constraint rows, `at-uri`/`did` covered only via `provenance`, record keys covered via
`cardinality`) are listed under *Needs your eye* in `tasks/README.md`. Two soundness questions
(`number` has no spec type; `enum` emits `knownValues`) pass to task 02 as inputs, not blockers.
The user observed that with no review agent they are the bottleneck on every chain, and that
flagged items had no standing home. 2026-09-09: the Reservations rule was added to
`notes/task-format.md`, the *Needs your eye* section to `tasks/README.md`, and the non-empty
gate to the exit checklist and `/wrap-up`. Nothing committed; the user merges the process change.

### 2026-09-08 — Task-preparer agent built and run on roadmap D

Step 2 of the process redesign. Drafted `.claude/agents/task-preparer.md`: takes one roadmap item,
reads the task format, the item, its big-picture part, the decisions and open questions it touches,
and the existing tasks; writes draft task files with all seven fields, non-overlapping scopes, and
judgment fenced into Must-not; reports a one-screen card; never marks ready or does the work. Ran it
(as a general-purpose agent, since new agent files register only at session start) on roadmap D.
Result: `tasks/01`–`04` (ledger first pass; soundness samples validated with the sibling repo's
installed `@atproto/lexicon`; Bluesky's 17 record lexicons counted against the ledger; the user's
ruling on out-of-scope candidates), `tasks/README.md`, and one Tasks line under D in the roadmap.
No walls reported. Cost of the run: about 93k tokens, 7 minutes, 18 tool calls. Nothing marked
ready; nothing committed; last session's wrap-up edits also remain uncommitted for the user.

### 2026-09-07 (third session) — Task format accepted with an ordering field

Short session. The user asked how tasks under one roadmap item can be ordered (task 2 after
task 1) while independent tasks under the same item wait on nothing. Added a seventh field,
`After`, to `notes/task-format.md`, and an "Ordering" rule under the ready rule: `ready` stays
the user's approval; a ready task starts once every task in its `After` line is `done` and no
running task shares its files, so a whole chain can be marked ready at once with no Status line
edited by anyone but the user. Two guards: a task's Work refers to earlier tasks' done-check
outputs, not to how they get done; and when the reviewer marks a task done, dependents whose Work
no longer holds go back to draft. The user merged the file (`1479b7f`, "finalizing task format"),
which closes step 1 of the process redesign. No design decisions; nothing delegated.

### 2026-09-07 (second session) — Task format drafted; blocking reply hook replaced

Resumed from the queue: step 1 of the process redesign. Drafted `notes/task-format.md`: one file
per task under `tasks/`, a status line, the six agreed fields plus a plain description of the work,
a one-screen cap on acceptance reading, the ready rule (only the user marks ready; a later edit
drops the task back to draft), running rules (no overlapping scopes at once, walls stop the worker,
only the reviewer sets done), and an illustration built on roadmap D. Awaits the user's acceptance.

The Stop hook from the morning session rejected one answer five times (its loop guard reset every
retry). The user asked for it to go: it forced rewrites, wasted time and tokens, cluttered the
terminal and context, for a negligible difference. Replaced by a UserPromptSubmit hook
(`.claude/hooks/remind-succinct.py`) that adds a one-line succinctness reminder before each answer
and never blocks; `check-reply.py` and `jargon.txt` deleted. Memory updated so hard limits are not
reintroduced. No design decisions; nothing delegated.

### 2026-09-07 — Reply-check hook added; no design work

Short session. The user asked why answers were running long two replies into a fresh session
despite the standing short-answers rule; the answer was that no check fires at the moment of
sending. Built one: a Stop hook (`.claude/settings.json` → `.claude/hooks/check-reply.py`) reads the
transcript after each turn and blocks the stop when the final message breaks a writing rule (over
120 words unless the first line starts with "Long answer:", headers, bold lead-ins, arrows,
em-dashes, "load-bearing", noun-"ask", a step or decision id with no plain name before it, and the
coined-word list in `.claude/hooks/jargon.txt`). At most two rewrites per turn, then it lets the
message through with a warning. It fired on its own first target. No change to the queue, the
decisions, or the pair; the next action is still step 1 of the process redesign (the task format
and ready rule).


### 2026-09-06 (later) — The big-picture document corrected; library and privacy decisions revised

The user read `notes/big-picture.md` and corrected it section by section. Section 1, 2, and 4.4 now
say that editing the map directly (add, change, remove items in a column) is a path alongside
answering questions, usable from the start or after the dialogs; how such an edit feeds back into
the flow is open. The "designed only in outline" sentence was reworded to say what is sketched and
what is built. Pointers added to the strategy folder for the free/paid, deploy, and cost decisions
(README's strategy line widened too). The library entry was wrong on two counts and was revised in
both this document and the strategy note: the library indexes wizard-published lexicons always, and
components and AppSpec documents only with consent (declining is free; apps are not stored as apps);
unlisted is not private, and true privacy is a Space on the person's own PDS, free; wizard-hosted
private storage is not offered on its own but would come with the hosted-PDS deploy service if that
ships. Listing default (on or off) is open. Lexicons are public wherever published (shape, not data);
lexicons at the person's own domain and lexicon-free private apps recorded as open in 4.8.
Private app hosting recorded as open in 4.10 and in the strategy note's deploy sub-decisions. Step 0 of the process plan is done.

### 2026-09-06 — The process redesign agreed; the big-picture draft written

Resumed the process-efficiency discussion from its note. The two open questions were answered by
reframing: the browser UI and roadmap D are too big to run without guessing, so nothing is runnable
until broken down and explicitly marked ready. Agreed: the *task* as the unit (six fields: who it
needs, words to read, expected cost, done check, scope, must-not); ready only on the user's word;
no unready task delegated; no overlapping-scope tasks together; a wall rule for all agents; five
agents (task-preparer, test-writer, worker, task-review, pre-merge as a script) chained by a saved
workflow script because agents cannot call each other; Playwright for UI tests later; the merge gate
moved to the ready mark, with the user still merging rule and process changes and reservations. The
user asked that a big-picture document come first so every roadmap item can be placed. Three surveys
(the public builder, the engine, the design notes) fed `notes/big-picture.md`: twelve parts with
precedent / decided / built / open, a system diagram, a failure table, a roadmap placement table,
collected open items. Found: five product parts with no roadmap item (validator, save model, new
generator, library, hosting/deploy); the engine README stale; this repo's `mockups/` never existed —
the ten March-2026 mockups live in `../atproto-app-builder/mockups/`. The user's UI picture recorded:
flexible-width columns as the base, five columns (answers, requirements, data + reads, components,
views), dialogs on top, traced lines, an overview mode, later a views-and-components diagram.
Memory updated for the merge-gate rule. Next: corrections, then the task format and ready rule, then
the task-preparer.

### 2026-09-05 — Typed inputs landed and merged; the pair propagated for three rulings; the process-efficiency discussion opened

Two background agents, both on post-refactor engine main. The typed-inputs landing agent built DQ-69 +
DQ-70 in a worktree from main `98ed803`: `inputs[]` (record / field value / fixed list) on reads,
components, and views; `parameterizes` as `{target, input}` with the do-ui rule enforced (the DQ-70
answer now refused by name); `startsFrom` (a singleton's field or a constant); multi-type `returns`;
`rowFacet`; `orderBy`; the fixed-value candidate rule; the revisit door's starting-source arm; the
single `input` slot removed (fixtures #6/#9 translated). 187/187. #25 re-driven whole to emission
(one read carrying all four new slots; the picker as a fourth round) and #24 round 4 to emission (the
kind input starts from `Settings.defaultKind`; no live edge — no switcher in any intent sentence).
The user fast-forwarded engine main to `86886dd`; the four `dq69-opt*`/`typed-inputs` worktrees were
removed. The propagation agent then rewrote `schema/v0.md` (reads[] replaces methods[] and topology)
and `notes/wizard-flow.md` (T6, T9, T13, T14, T16 rewritten; T11/T12/T15/T17/T18/T20/T10 touched;
one worklist invariant removed), re-copied the 18 fixtures, renamed coverage A7 to the read vocabulary
(#9's follows now `reads:self`; the external box carried by #5/#21), and appended one update-log
entry — with a 30-line reply that led with what to check, the first use of the short-report brief.
The user accepted all landing readings (recorded as a closing note under the 2026-09-04 ruling); the
bare-edge rationale was reworded to "a component-side filter over records already fetched" (DQ-33),
and the free-text-input door noted in roadmap E. #25 → `complete`, its matrix row entered.
Then the user opened a process-efficiency discussion (more weekly capacity, more background work, fewer
words to rule on, audit the DQ agents; reports must summarize): evidence gathered, a proposal drafted
(card plus record; a four-field unit format; a run ledger), a first roadmap walk — all in
`notes/process-efficiency.md`; the user chose to clear context and resume from that note.

### 2026-09-04 — The reads refactor merged to engine main; DQ-69 and DQ-70 ruled together as typed inputs

The user fast-forwarded engine main to `98ed803` (the refactor + the DQ-71 landing). DQ-70 was prepared
from a code reading (no trials): the engine checks nothing at the connection's source when the "keep it
separate, and wire it" choice is taken; #8's fixture never drew the edge and its setting picks a display
mode, not a read's records; #24's wired board read declares no input at all. Working through it from the
generator's side, the user reframed the question: an input has a *live* source (an operated control)
and a *starting* source (a saved field or constant) — two slots, not two kinds of one connection — and
inputs must be typed for either to be checkable. That covers DQ-69's part (c) exactly, so both were
ruled in one pass: typed inputs on reads/components/views; a gathered read may return several types as
one list (DQ-69 (a)), carry a per-row facet (b), and declare its sort by a field; #25 gains `createdAt`
on Resource and Idea (atproto records have no author-stated time otherwise) and a division picker;
field-value input candidates narrowed to fixed-value fields (27 → 23 entries on #25's screen). All
three DQ-70 options and DQ-69 options 2–4 rejected as framed. Promoted to `decisions.md` § 2026-09-04;
both queue entries archived; the queue is empty. Next: the typed-inputs landing on post-refactor main
(from `trial/dq69-opt1`), re-driving #25 whole and #24 round 4; then one propagation pass for the
refactor pair and this ruling together.

### 2026-09-03 — DQ-71 fully ruled and promoted; the reads refactor reviewed and ruled a GO; DQ-71 landed on the refactor branch

Three background agents and one long ruling conversation. The DQ-71 forward-form re-trial ran
first (`notes/trials/dq-71/forward-form.md` + digest): the slot built as
`inputFollows: { field, transitive, reciprocal?, dedupeBy? }`, 173/173, #24 emitted; its named
finding — no list-of-reference field kind, so `mergedFrom` was authored as a one-reference
sub-object wrapper — the user ruled a reading, not the shape: a `list-of-reference` kind is the
honest fix. Then the reads-refactor trial report was walked through: the three wrinkles and five
trialist choices were each explained and ruled (external-contract exemption for T14; the tombstone
trap and procedures recorded as open, no crafted apps; silence in `reads[]` defined as the whole
own collection — the user asked how "some, not all, of the user's own records" is expressed, which
surfaced that field-value filters are DQ-69's gap, not the refactor's; derived output does not
trigger T14; optional external `servedBy`/`method`; the slot names; the two-condition scope
ownership test explained via #22's follows lens). DQ-71's questions 4 and 5 were then ruled: the
crossing count belongs to the existing list and the existing query is revised through a widened
revisit door (the user declined a separate decision for the door); the two-entry choice group is
acceptable with two role-labeled headers. The user ruled the refactor a GO and chose to land DQ-71
on the refactor branch rather than v0 main. A landing agent built it all on `trial/reads-refactor`
(commit `98ed803`, 178/178, no replay changed; the composer re-emits without Post's merge
identity; #24 re-driven on the new shape to emission with one supporters read carrying the slot,
DQ-70 reproduced). Wrap-up: DQ-71 promoted and archived; two `decisions.md` entries (DQ-71; the
refactor review); OQ9 note closed and OQ10 (procedures) opened; #24 → `in-progress` with a run
record; the pair's recorded exception extended to cover DQ-71 until the merge.

### 2026-09-02 — The reads-refactor trial ran green; DQ-71's counting rule settled and slot direction ratified

Two workstreams, deliberately split: the reads-refactor implementation trial (roadmap F) ran
in a background agent with its own context and its own engine worktree
(`../appspec-wizard-trials/reads-refactor`, branch `trial/reads-refactor`), while the session
itself worked DQ-71's open co-spec points with the user. The trial reported fully green —
the ratified read construct built, all 18 fixtures mechanically re-expressed and re-emitting
identically, 171/171 tests, and the Bluesky-composer probe emitted the exact shape v0 cannot
express (one Post type written by the app and read from the network under an external
contract). Report at `notes/trials/reads-refactor/report.md`; three flagged wrinkles (the
merge-identity question firing on externally answered reads, a tombstone late-door gap,
procedures losing their authoring arm) held for the user's go/no-go, which the user chose to
defer until DQ-71 wraps.

On DQ-71, the conversation ran: chains ruled to count through; a fold-at-merge snapshot
considered and rejected (not recomputable from live records; would need a
compute-and-write-on-action construct); a "reference to an externally defined method" posture
explored and connected to the refactor's `answeredBy` contract and to XRPC lexicon queries
(noted as new roadmap **G**); and the slot-vs-prose question ruled — the counting rule gets a
machine-readable slot (generic in the schema, app nouns in the AppSpec), since every fact the
rule needs is already declared and the follow shape recurs across atproto reads; prose behind
a reference stays right for externally answered reads. The handshake ruled required per link
(mutual, signed, record-verifiable; blocks chain inflation by any single owner). Co-spec
decision 6 rewritten with the settled rule (chains, handshake, dedupe-by-identity, read-time);
the queue entry carries the 2026-09-02 record. Next: the forward-form re-trial in the
background while the reads-refactor go/no-go review runs with the user.

### 2026-09-01 — The reads refactor ratified from the AppView conversation; memorialized, implementation trial queued as roadmap F

A design conversation (2026-08-30 → 09-01) that began as "what is the relationship between
our aggregating examples and AppViews?" ended in a ratified schema direction. The path: the
`served:"appview"` vs `read-appview` distinction re-derived (contract we publish vs contract
we consume); a forcing thought experiment — a hypothetical **Bluesky composer** that both
writes posts and reads the timeline — showed one `topology` value per type cannot describe
write+read of the same type; a from-scratch factoring proposed (writes are uniform, reads
declare **returns / from / answeredBy**); three full re-expressions as evidence — **#9** (all
three service shapes survive; the follow list found misdescribed — honestly `from:"self"`),
**#24** (DQ-68's scope transplants verbatim; the field-value filter and DQ-71 carry over
untouched), **#2** (`multi-writer-merge` decomposes into `from:{set}` + `mergeIdentity`; the
spec was found silent on whose repos the set is). The user corrected #2's membership to
invite-based (data-derived, owner-consented — forcing the input-relative set grammar, the
same shape DQ-71 needs) and then, on the set grammar, that literal and deploy-configured
member sets stay legal alongside data-derived. **Ratified with three sequencing rulings:**
ratify now and trial the implementation; DQ-71 stays queued; #2's successor example names
both membership models. Memorialized: `notes/reads-refactor.md` (new — target shape, old→new
map, evidence, ripple checklist), `decisions.md` § 2026-09-01 + index line, DQ-71 status
note, OQ9 pointer, roadmap item **F** (`active`, runnable now). Deliberately NOT touched,
per the ruling's own To-apply: `schema/v0.md`, `notes/wizard-flow.md`, fixtures, replays,
engine — the recorded sync exception until the trial lands. No queued Red was ruled; no app
status moved.

### 2026-08-30 — DQ-68 ruled and propagated; #24 re-driven to DQ-71; the DQ-71 loop run; DQ-71 partially ruled, co-spec amended

Walked the user through DQ-68's prepared block; ruled **option 1** (the records-themselves
scope; absence of `in.field` as the marker; the reference-typing refusal; the second wall
deliberately queued on its own). Propagated in full: `decisions.md` entry + index, OQ9(a)'s
first widening + OQ9(b)'s lean confirmed, T16 reworded (+ update-log entry), `schema/v0.md`,
the four engine files copied from `trial/dq68-opt1` (user committed as `84ed98a`), queue entry
archived. **#24 re-driven** the same day: old session archived, 128 answers replayed
floor-checked, the ratified scope answer accepted at step 129, walled at step 130 on the
merge-crossing count → **DQ-71** queued; re-drive digested
(`notes/trials/24-demand-sites/digest-redrive-2026-08-30.md`). The loop then ran DQ-71 end to
end: three option trials — **all three emitted, #24's first emissions** — verified comparison,
prepared block with six user-only questions. The user answered question 1 (machine-readable
over prose when it lets a generator build unaided — a principle for the eventual entry) and
**amended co-spec decision 6**: merges recorded in both records (`mergedFrom` added), for
consent and forward-link findability; the trials' backward shape is superseded, a forward-form
re-trial is next, two co-spec points open (chains; both-sides agreement). Cleanup: dq68 and
dq71 worktrees/branches removed. Process: two wording rules recorded in memory after user
corrections — no repo-grown jargon (the noun/verb "lift" swapped for plain wording in the
day's edits) and four new plain-language rules (concrete objects, parse-trap re-reads, no
coined labels, translation-not-compression).

### 2026-08-29 (third session) — #24 walled → DQ-68 trialed and prepared; #25 settled, driven, walled → DQ-69; DQ-70 queued; #26–#27 drafted

The first session run in both roadmap-B roles at once. **Driving:** #24 (the "Demand" board) went
through the headless driver on `main` (`0ca910a`), block-on-Red, intent in the co-spec's four
rounds. Rounds 1–2 expressed and placed (board + post form; request page with supporters, join,
updates; my-requests with mark-fulfilled and grant form; two-item menu, board landing). Round 3
walled at step 129, the T16 method question for *the asks aimed at my requests* (pressure point 2):
DQ-67's `scope` keeps records whose author or field is one of the *values of a field* in a
caller-owned collection, but the Ask's `request` reference points at the caller's Request
*record itself*, and no field of Request holds a record's own identity — every offered `scope in:`
choice was a false match. Declared `no-legal-answer`; recorded verbatim in the app file (status
`blocked`); promoted here as **DQ-68** with four options (1: `in` names a collection with no field —
"the records themselves"; 2: `computed` + `derivesFrom`; 3: prose; 4: co-spec fallback, drop the
Ask record). Document at the wall: 3 answers, 13 requirements, 5 types, 3 methods, 9 components,
3 views; 126 questions, 0 rejected payloads. Pressure point 1 (count across a merge) queued behind
the wall; 3 (filter by kind) expressed as description; 4 silent; 5 a fit finding; round 4 and
session two not reached. Findings: the driver accepted a wrong-shaped T20 placement payload
(`viewId` for `id`) and corrupted the document — first attempt kept at
`sessions/24-demand-sites.attempt1-t20-shape.json`, the clean session replayed 51 answers with
floor checks; the field loop is interrupted after each type's first field by topology/origin; the
"reference to another of this app's things" choice is missing from the add-a-field list though the
engine accepts it; the OQ9(b) headers put the caller's own Request collection under *Shared*; detail
pages show nothing of the item itself (second app running). Digest by `run-summarizer` requested.
**Intake:** one raw line ("a mental health micro-community for sharing resources and ideas") split
by the user into **#25** (public, large, divisions by concern, invites to private groups; text
pointer to a Space, admin/owner taken on the poster's word) and **#26** (private micro-communities
anyone starts — the first *group* Spaces app; founder-owned Space, membership = the member list,
admins a grant, existence private; sequenced behind #23 or in its place); a second note became
**#27** (tech ↔ sites table; community catalogs for Technology and Site, Usage rows with how +
evidence, distinct-site counts). Idea files + co-spec drafts written. Later in the same session: the DQ-68 loop ran end to end —
three option trials in worktrees `dq68-opt1..3` (1: `in.field` optional = "the records themselves",
172/172, wall cleared at step 129, walled at step 130 on the merge-following supporter count —
parameter-relative, outside any scope; 2: `computed` + `derivesFrom`, emitted at step 160, Ask
re-sorted under *Your own*, and a `do-data` settings form accepted as a `parameterizes` wire input;
3: prose, zero change, emitted at step 159, the asks query shape-identical to the board query),
`notes/trials/dq-68/comparison.md`, and the *Prepared for ruling* block (eleven precedents, five
user-only questions incl. whether the second wall is ruled with DQ-68 or queued alone) — DQ-68
`under-review`. #25 was settled with the user one guess at a time (fixed placeholder divisions; two
types; "this helped me" mark instead of comments; invites removed — a private user-to-user invite has
no honest home in a public app and a Bluesky DM would be an unexercised external-engine procedure —
moved to #26; no moderation; pages divisions → division page → my posts + settings, no post page; a
`type` on resources; why: such boards exist centrally and should exist on a decentralized protocol)
and driven at once: **walled at step 47** at the method question for the division feed — the
return slot names one record type, the page needs Resource and Idea interleaved, a per-row Helped
count, and a division-value parameter; DQ-31's union render is own-records-only. Promoted as
**DQ-69** (four options: union return + per-row facet + field-value parameter; one read per type;
component-side union over two methods; one Post type). The wire finding promoted as **DQ-70**. #25's
run also recorded that "reference to <type>" *does* appear in the field choices at `0ca910a` (#24's
finding 4 did not reproduce) and that the field-loop interruption and pending-order findings did.
DQ-69's loop then ran to the end (worktrees `dq69-opt1..3`: 1 emitted, 2 walled at placement on the per-row count, 3 emitted with the union render widened; comparison; prepared block with eight user-only questions) — `under-review`.
Nothing ruled or propagated; schema and flow untouched.

### 2026-08-29 (second session) — roadmap B opened: `examples/ideas/`, the idea→co-spec loop, #24 agreed, parallel-session rules

Created `examples/ideas/` with `TEMPLATE.md` (product-language headings; "Who can see it" as
public / private to the person / shared with a limited group, the private kinds marking a Spaces
test app; original note kept verbatim; an ownership/control prompt under "Already decided") and
`README.md` (the loop: clean up → thin co-spec draft in #23's proposal-with-alternative style →
one corrective reply → queue row; idea files never edited after the co-spec exists). Ran the loop
on the first raw note — three lines, "Demand sites: request comedian / app / product" — through
five questions and one correction round to `examples/apps/24-demand-sites.md`, `pre-spec`: one
app, three kinds (performer(s) with comedian / musician-band / magician / other sub-types, app,
product) as one Request type with a `kind` field (chosen knowing the value-list edit is a stubbed
evolution step); public board, poster owns updates; bare-count joins (Support records) with
location on performer requests only; merge = the absorbed owner's `mergedInto` link plus an Ask
record; ownership = an OwnershipGrant, never a move; four views; a default-kind Settings
singleton (DQ-32). Two driven sessions planned — emit, then add a fourth kind and expect the wall.
Agreed the parallel-session process (intake + driving roles, per-app files the only session
writes, `/wrap-up` the sole shared-surface writer) and added `scripts/check-queue-status.sh`
(status token in each co-spec vs its queue row; unqueued idea files listed). README fixed to say
the OQ9 engine change is committed (`0ca910a`). Nothing queued, ruled, or propagated; schema and
flow untouched.

### 2026-08-29 — OQ9 worked: DQ-44 not a gate on scope widenings; over-inclusive lean; T16 scope choices sorted under two headers

A discussion session on OQ9, no Reds. **(a)** The user questioned the DQ-44 citation in the
grammar-widenings sliver; on re-reading the ruling (request-time vs. spontaneous, not local
vs. remote — a labeler or Bluesky's appview called at request time passes as any appview
does), no scope widening can fail the floor: a scope is a request-time restriction over
records the client fetches anyway. OQ9(a) rewritten — widenings wait for a forcing example
only; DQ-44 met by construction. **(b)** The user ruled the derived communal-vs-caller-kept
filter out (a public-block-list app makes one type both; a long list containing the right
entry beats a short one that might exclude it) — recorded as a dated lean under OQ9(b). The
user then proposed **headers** over the scope choice list: T16's `scope in:` entries now
sort under *Your own collections* / *Shared collections* (an appview method returns the type,
or a read over it was declared aggregated and its method question is on the floor or
pending — the second clause added after the first re-drive showed #22's catalogs sorting
one by one as their methods landed). A sort, never a filter. Engine (`../appspec-wizard`,
uncommitted): `ChoiceGroup` + `groups` on the presented question beside the unchanged flat
`choices`; computed option sets receive the pending worklist as a fourth argument; T16's
`scopeChoiceGroups`; two tests (**171**); `docs/driving.md` notes `groups`. **#22 re-driven**
twice from its saved 317-step transcript (in-process script, scratchpad only): floor matched
at every step, zero rejections, document byte-identical; final headers — first six method
questions all 19 catalog entries *Shared*; the six recommendation lenses `Follow.person`
alone under *Your own*, 37 under *Shared*. Flow doc § T16 scope bullet updated; log entry
2026-08-29 in `archive/wizard-flow-updates.md`; schema unchanged (presentation only).

### 2026-08-28 — DQ-67 ruled (the `scope` slot); #22 emitted and `complete`; C4 step 4 done

The user ruled **DQ-67 for option 1**: a scoped feed is an aggregation, and the scope is
declared shape — `methods[]` gains an optional caller-relative **`scope`** slot
(`{by: "author" | {field}, in: {dataTypeId, field}}`), legal only with `served:"appview"`,
edge-less and static like `derivesFrom`, minimal grammar now (grown per forcing example under
the DQ-44 client-floor admission test). The ruling answered the two prepared core questions
explicitly (the lens is spec-level; filtering existing records is not derivation — accepted
atproto/SQL/relational-algebra usage cited) and rejected the `derivesFrom`-widening variant
even under a fresh name (naming only the collection leaves the relation in prose). Promoted
(`decisions.md` 2026-08-28; queue entry archived; **OQ9 opened**: scope-grammar stopping
point + the caller-kept-vs-communal collection distinction, the trial's 37-of-38 choice-list
finding). Propagated: `schema/v0.md` (`methods[].scope` + P7/coverage lines),
`notes/wizard-flow.md` § T16 (the trial's drafted wording; log entry in
`archive/wizard-flow-updates.md`), engine lift of `trial/dq67-opt1`'s four files onto
`../appspec-wizard` main (uncommitted; typecheck clean, **169 tests**, replays green).
**#22 re-driven to emission** by replaying the option-1 trial's 317-step transcript with
floor assertion at every step — zero mismatches, zero rejections, document byte-identical to
the trial's (`sessions/22-if-you-like.json` + `.appspec.json`; the 2026-08-27 walled session
archived). Run record appended to `apps/22-if-you-like.md` (run-summarizer); coverage
entered (ledger row; A7 NB: the axis does not distinguish a scoped aggregation from a full
one; first `scope` exercise noted). **#22 `complete` — C4 step 4's done-gate closed;
roadmap B ungated on the engine side** (waits only on the app-idea list); C4's blocker line
now points at step 5 (the UI), C7's at a future #22 iteration. Housekeeping: all nine trial
worktrees/branches retired (`dq66-opt1..4` branches, `dq67-opt1..5` worktrees + branches).

### 2026-08-27 — DQ-66 ruled and propagated; #22 re-driven; DQ-67 queued and trialed

The user ruled DQ-66 from the prepared block (placement before navigation; re-ask on
top-level growth proposing the current menu plus the new page; decline leaves the menu
untouched; no forward references; unreachable-view gate item; detail views excluded from
the default; no separate revisit event; a kept re-offer is placed on the new page). Promoted
to `decisions.md`, propagated into `wizard-flow.md` (+ update-log entry) and the engine
(lifting the opt1/opt2 trial branches, amended; 168 tests, all replays green; **uncommitted
on `main`**). The four DQ-66 worktrees retired (branches kept). #22 re-driven: the re-offer
fired as ruled; walled at T16 (the follows lens) → **DQ-67**, five options. The user settled
the lens's intent (co-spec decisions 8–10). Five DQ-67 trials in
`../appspec-wizard-trials/dq67-opt1..5` (base = DQ-66 engine state): 1, 2, 3, 4 emitted,
5's literal reading walled at T11 and its second reading emitted but breaks decision 10;
only option 1 puts the relation in the document; `comparison.md` and the prepared block in
`notes/trials/dq-67/` / the entry. Next: the user rules on DQ-67.

### 2026-08-26/27 — runnable-when-unblocked; DQ-66 option trials; C6 co-spec draft

Discussed and built a way for one open Red not to stall everything. `notes/roadmap.md` items
now carry **Blocked on:** lines (none = runnable now); roadmap A (pipeline agents) went
`active` with three agents in `.claude/agents/`: `option-trialist` (one DQ option per
throwaway worktree of `../appspec-wizard`, re-drives the app, reports evidence),
`run-summarizer` (digest / comparison), `red-preparer` (*Prepared for ruling* block).
Pilot on DQ-66: four trials in `../appspec-wizard-trials/dq66-opt1..4` (branches
`trial/dq66-optN`, each committed with a `docs/proposed-flow-DQ-66-option-N.md`); all four
pass the T10 wall, no replay disturbed (tests 158/156/160/157 vs baseline 156); the cause was
corrected to the DQ-50 chain preference; all four reached the same next wall at T16 (the
follows lens, pressure point 1 — three declared it, option 3 expressed it in prose and
emitted; a driver-judgment difference, not an option difference). `notes/trials/dq-66/`
holds the reports and `comparison.md`; DQ-66 is `under-review` with the prepared block. In
parallel: `examples/apps/23-private-theme-preference.md`, a draft C6 co-spec for the user to
react to. Not done: the ruling itself; queuing the T16 wall.
 (newest first)

**2026-08-24 (seventeenth session) — #22 signed off and driven; the first driven-run
wall: DQ-66; `driving.md` gains the allowed-but-logged consultation rule.** On sign-off
#22 went `in-progress` and was driven via `npm run wizard` under block-on-Red. Round 1
(browse/filter/search the six catalogs) expressed cleanly: six per-kind read
requirements, six thing types (single-writer collections, `origin: manual`, identifier
fields authored `external-id` — an interpretive call recorded in the run record), six
appview aggregation methods, six `list` components, six drill-down detail views. The
run then walled at T10 (`no-legal-answer`): the drill-down-minted detail views tripped
its two-or-more-views trigger before the deferred T20 pass could mint the catalog
views a menu needs, and T10's asked-ledger never re-offers — a state no replay ever
reached (nav fixtures #11–#13 have no drill-downs; drill-down fixtures #3/#6/#9
declined nav). Queued as **DQ-66** with four candidate mechanisms; transcript at
`../appspec-wizard/sessions/22-if-you-like.json`; run record in the co-spec file. Two
process outcomes: an early driver mis-delivery (the CLI silently accepts wrong-shaped
payloads — robustness note; session restarted clean with a check-the-floor-first
discipline), and a user ruling that driver consultation of fixtures/engine source is
**allowed but logged** — written into `../appspec-wizard/docs/driving.md`, with #22's
retroactive four-entry consultation log noting three entries cluster on
sharing/aggregation vocabulary legibility. Unreached in the run: create-missing-thing,
follows + Bluesky import, the follows-filtered lens. No schema/flow edits; the pair
stays in sync as of 2026-08-20.

**2026-08-24 (sixteenth session) — resume-surface prune: README, queue, and agent
description slimmed; the accretion check gains a Slate-row guard. No design work — no DQ,
no schema/flow change.** An eight-session growth audit found all README growth sitting in
Current status (58 → 86 lines; the file at 1,432 words, 68 shy of the ceiling); it was
rewritten in place to 973 words — the replay-#20 walkthrough, the DQ-64/65 recaps, and the
duplicate tellings of #22 and C7/C8 deleted (all already recorded here). In
`examples/queue.md`, *Next up* was deduplicated to the next action plus a pointer at the
co-spec file, and the Slate table returned to one line per example — the run-history
parentheticals on #6/#12/#15/#16/#18/#20/#21 moved verbatim to `archive/slate-history.md`
(replay-green notes appended to their rows; #21 added as a full row), whose header now
states it also receives post-slate rows and later per-example notes. The `replay-author`
agent's frontmatter description (injected into every session's system prompt) was cut to
four lines — the suite is complete, and the operating rules stay in the agent body.
`scripts/check-accretion.sh` gained a Slate-cell ceiling (100 chars per status cell;
verified to flag the pre-trim rows) and its *Next up* failure message no longer points run
history at the Slate row; `.claude/commands/wrap-up.md` step 4 was updated to match. #22
remains `draft`, awaiting the user's final sign-off before the driven run.

**2026-08-24 (fifteenth session) — the decentralized-dedup discussion: #22 gains
external-identifier fields (decision 6); roadmap gains C7 + C8; no DQ, no schema/flow
change.** Prompted by #22's shared-catalog duplication problem, the session worked
through entity resolution in a decentralized setting (no place for consensus to live;
work-level vs edition-level ids — FRBR; public reference databases as the practical
authority layer; an appview-style service as the only true global-consensus route, and
why that stays outside AppSpec's altitude). Outcomes, all ratified by the user in
conversation: **(1)** the #22 co-spec gained settled decision 6 (2026-08-24) — optional,
hand-filled external-identifier text fields on every thing type: `tmdbId` (Movie),
`musicbrainzId` (Song=recording / Album=release-group / Musician=artist UUIDs), `isbn` +
`openLibraryWorkId` (Book — edition- vs work-level), `wikidataId` (Author); decision 5
(duplicates accepted, no merge) stands, and the app does not query the databases.
**(2)** Roadmap **C7** — identity annotations on fields (a field-level
external-identifier/authority marking, hypothetical construct): agreed *direction*, set
aside for a future session, to be forced by an example per the repo's method; the
companion declared-service-dependencies idea was considered and set aside entirely.
**(3)** Roadmap **C8** — capture-time lookup as a flow concept (search the authority
before creating): captured low-priority, depends on C7. #22 stays `draft`; the fields
are now user-shaped and only the pressure points remain to review before final
sign-off. Decisions queue still empty; schema ⇄ flow ⇄ decisions unchanged and in sync
(2026-08-20).

**2026-08-23 (fourteenth session) — #22, the first driven app, co-specified in draft;
no DQ, no schema/flow change.** The user supplied the app idea for step 4's done-gate:
a **social recommendation catalog** ("If you like…", `examples/apps/22-if-you-like.md`)
— choose or create a movie/song/album/musician/book/author in a shared community
catalog, and on a thing's page read "if you like X, you might also like Y"
recommendations from people you follow, where follows are in-app or imported from
Bluesky. Five product decisions were settled one at a time and recorded in the co-spec:
**six separate types** (not one kind-labeled type — chosen after weighing the
add-TV-shows-later hypothetical: additive extension is well-supported forward-flow
territory while editing an existing field's value list is still-stubbed evolution
ground; also noted that T6 as it exists would *receive*, not guide, that decision — a
roadmap-B-grade finding about the wizard's assumed data-modeling judgment);
**recommendations never cross kinds** (structural, given six types); a recommendation
is a **public** same-kind link + optional note with **follows-only as the sole reading
lens**; the Bluesky import is a **one-time selective copy** (not a live link — no
re-sync machinery); **duplicates accepted** (search-before-create is the only defense);
and **driven whole** (no trimming). The draft also proposes minimal per-type fields
(flat text creator names, deliberately no cross-type references) and names the
candidate walls — headline: whether T16's query vocabulary can express the
follows-filtered aggregation; also the import's origin fit (neither `seeded` nor
`community` is exact) and search-within-a-list. **Awaiting: user sign-off on the draft**
(fields + pressure points are the unreviewed parts), then `pre-spec` → drive via
`npm run wizard` under block-on-Red. Queue row #22 added (`draft`); *Next up* and the
README rewritten to point at the sign-off.

**2026-08-22 (thirteenth session) — C4 step 4 opened: the headless-driver machinery
landed; no DQ.** After weighing rolling step 4 into the UI step (kept separate: the
driver is small, the UI is large, and merging would put UI design on the critical path
of the B-phase field-testing), the step-4 machinery was built in
`../appspec-wizard/src/driver/`: the `DriverSession` (engine-led sessions for apps with
no fixture, ending in exactly one structured outcome — **emitted / wall / abandoned**,
wall kinds `no-legal-answer` · `no-question-applies` · `incomplete-document`; a
transcript of every question/answer/rejection; restore-on-refusal — a rejected answer
or event restores the pre-step state instead of half-corrupting the session; whole-
session JSON round-trip), the file-backed session CLI (`npm run wizard -- start |
question | answer | event | wall | abandon | finish | status`, one invocation per
step, state wholly in the session file — smoke-tested live), and the driving how-to
(`docs/driving.md`, the step-4 counterpart to `replay-authoring.md`: answer shapes stay
cataloged there; walls go to this repo's decisions queue with the transcript, never
scripted around). One additive engine seam: `Engine.holes()` (the emission-blocker
list, extracted from `emit`) so the driver reports quiescent-but-incomplete
structurally. Gate: typecheck clean; **156 tests across 24 files, 0 skipped** (12 new:
a never-fixtured mini app — a reading log — driven end to end with the engine leading,
every wall kind, rejection-restore, mid-session JSON round-trip, and the CLI; the
mini-session matched the documented dispatch rules on the first run, and the DQ-64
subset-only narrowing threw as documented, exercising restore-on-refusal for real).
Both repos' READMEs, `builder/README.md`'s step-4 section, and *Next up* updated.
Remaining for step 4's done-gate: co-spec the first never-before-run app and drive it
under block-on-Red — the door into roadmap B. The `replay-author` run on fixture #20 (tabbed-home-hub — a
one-page app with a chores checklist and a groceries checklist inside a community-defined
tabbed section, plus a page heading) landed green: 50 steps (49 answers + one user event),
full gate passing (typecheck clean; 144 tests across 22 files, 0 skipped). First-exercised:
**composite slots** (DQ-49) — the T12 realization answer carries a `slots` map filling the
community tabs definition's slot contract (two component-shaped fills, each an ordered
checklist-above-add-form pair; two value-shaped fills, the "Chores"/"Groceries" tab
labels), with slotted components counted as *placed* so the view pass leaves the page's
top level `[c-heading, c-tabs]`; the **T6 skip arm** (the "separate lists" requirement is
a structural property of the data model, attachable to no single type); and the **T19
generation gate + `request-generation` event** — the gate surfaces the one unbound
requirement and "already covered" writes `realization:"implicit"`, the mark's first
honest use. Two judgment calls, no DQ: T15 split into two answers (the ratified
no-overlap partition bound forbids one answer's groups overlapping a requirement's type
set — r1 and r3 each carry two components over one type), and the composite's
do-ui-only group drew the T11 species-B wire offer, declined ledger-only (covered by the
documented T15-queues rule). How-to updates: the T6 skip arm, the T12 `slots` fill shapes
+ placement bookkeeping, a T19 answer-shape line (+ the request-generation arming), the
T15 two-answer split idiom — and the remaining-fixtures list is now **empty**. Wrap-up
marked C4 step 3 **done**; the plan's next step is **step 4, the headless driver**.

**2026-08-21 (eleventh session) — replay #18 green; no DQ; only #20 remains.** The
`replay-author` run on fixture #18 (calendar-resync — a calendar whose events are seeded
from an external source that re-pulls over time, asking the user field-by-field before
overwriting hand-edited events) landed green: 48 steps, full gate passing (typecheck
clean; 143 tests across 21 files, 0 skipped). First-exercised: the T17 re-sync facets
`refresh:"recurring"` + `onConflict:"ask-user"` (auto-adding the reserved `_userEdited`
field), and **T18**, whose single answer creates the whole conflict-review flow — the
proposed-update type (`reference` + new `record-snapshot` field), two derived
already-data-bound requirements (inbox read + resolver action, skipping data-attach and
grouping), two pre-bound components — plus the reconcile-form realization
(`componentConfig:{mode:"reconcile", snapshotField:"incoming"}`). Two ordering surprises
were accepted as consequences of the documented first-queued-first-asked rule (the field
loop re-queues itself at the back of the queue); one judgment call needed no DQ (the
fixture's "T17 not fired" annotation read as describing the outcome — the scripted
`{kind:"manual"}` answer writes no origin, matching the emission exactly). How-to
updates: T18 answer shape + aftershocks, T17 refresh/onConflict + `_userEdited`
auto-add, generalized back-of-queue seating in dispatch rule 4, #18 struck from the
remaining list. Wrap-up moved the pointers to **replay #20 (composite slots)**, the
how-to's last remaining fixture — milestone 5 closes when it lands.

**2026-08-20 (tenth session) — replay #17 green on its first run; no DQ.** The
`replay-author` run on fixture #17 (recipe-fork-attribution — a community cookbook app
where the user forks recipes published by other people into their own owned cookbook,
and each forked recipe carries a visible credit naming the specific upstream record it
was copied from) authored `src/engine/replay-17.test.ts` — 33 steps, zero out-of-loop
user events (DQ-63 declaration: none) — and it passed with no harness mismatch at any
step. Suite after: **typecheck clean, 142 tests, 0 skipped** (was 141). First-exercised:
**per-record provenance** (DQ-41) — the origin question's answer carries
`provenance:"per-record"` alongside the community-origin declaration, and that answer
auto-adds a reserved optional `{name:"_source", type:"provenance"}` field to the data
type, holding the upstream record's AT-URI plus its author's DID snapshotted at fork
time. The distinctive scripting fact is negative: the script authors the type's four
ordinary fields through the normal field-modeling question and never authors `_source`
— the fixture's fifth field appears in the emission purely from the one T17 answer,
mirroring the system-id reserved-`id` auto-add. The field is optional, so from-scratch
recipes carry no credit (the mixed-origin shape). Everything else was settled machinery:
one intent fanned into three requirements, one new-type modeling sub-flow holding the
floor, attach-loop declines with a direct read serving, an open-realization fork-picker
terminal, a declined drill-down, and defer-placement minting the single view. The
how-to's T17 answer-shape entry gained the per-record auto-add note and #17 left its
remaining-fixtures list. Next: replay #18 (refresh/onConflict + T18).

**2026-08-20 (ninth session) — replay #16 green on its first run; no DQ.** The
`replay-author` run on fixture #16 (notes-to-flashcards — a study app where the user
keeps their own notes, presses "generate flashcards," and an AI engine reads those
owned notes and materializes editable flashcard records into the repo) authored
`src/engine/replay-16.test.ts` — 45 steps, zero out-of-loop user events (DQ-63
declaration: none) — and it passed with no harness mismatch at any step. Suite after:
**typecheck clean, 141 tests, 0 skipped** (was 140). First-exercised: the origin
**`derivesFrom`** declaration (DQ-40) — the Flashcard type's
`origin:{kind:"generated", source:{name:"AI flashcard generator"}, derivesFrom:["dt-note"]}`
statically names the owned Note type its records are produced from (the write-side
sibling of the computed read-method corpus; distinct from a runtime prompt, which
stays out of the spec — #16 has none). In the script it is one T17 answer with a
`derivesFrom:[...]` field; no parameterizes edge (the engine reads the corpus
server-side). Everything else was settled machinery: one intent fanned into four
requirements, two back-to-back new-type modeling sub-flows (manual Note, generated
Flashcard), attach-loop declines with a direct read serving, an open-componentType
terminal for the generate trigger, and defer-placement minting the single view. The
how-to's T17 answer-shape bullet gained the derivesFrom guidance sentence and #16 left
its remaining-fixtures list. Next: replay #17 (provenance).

**2026-08-20 (eighth session) — replay #15 green on its first run; no DQ.** The
`replay-author` run on fixture #15 (community cookbook — a personal recipe app where
the user forks other people's published recipes into their own editable collection)
authored `src/engine/replay-15.test.ts` — 32 steps, zero out-of-loop user events
(DQ-63 declaration: none) — and it passed with no harness mismatch at any step. Suite
after: **typecheck clean, 140 tests, 0 skipped** (was 139). First-exercised: the
**`origin:community`** data-origin declaration — T17 answered "forked from the
community," yielding `origin:{kind:"community", sourceName:"community recipes"}` with
no `sourceRef` (the co-spec deliberately names no concrete lexicon identifier); the
fork affordance is realized as an `open`-terminal component, not a method (the
established #3/#14 pattern). The answer shape was already covered by the how-to's
generic non-manual-origin line, which is why nothing blocked. Everything else was
settled machinery, structurally a twin of #14: one intent fanned into three
requirements (two `do`, one `read` with `readServing:"direct"`), one data type
(`dt-recipe`, four fields), the attach-loop declines, one component per requirement,
and defer-placement minting the single view at the last placement question. Ordering
surprises: none. How-to updates: the T17 answer-shape line gained #15's
`{kind:"community", sourceName}` example (ref absent; fork picker open-terminal), and
#15 left the remaining-fixtures list. Nothing queued; the decisions queue stays
empty. Next: replay #16 (origin `derivesFrom`).

**2026-08-20 (seventh session) — replay #14 green on its first run; no DQ.** The
`replay-author` run on fixture #14 (AI flashcard deck — a personal study app where an
AI engine generates flashcards into the user's own editable collection) authored
`src/engine/replay-14.test.ts` — 34 steps, zero out-of-loop user events (DQ-63
declaration: none) — and it passed with no harness mismatch at any step. Suite after:
**typecheck clean, 139 tests, 0 skipped** (was 138). First-exercised: the
**`origin:generated`** data-origin declaration — T17 answered "generated by an
engine," yielding `origin:{kind:"generated", source:{name:"AI flashcard generator"}}`
with the engine reference absent (first-party built-in generator) and no
`derivesFrom` (which would re-model the engine as a derivation). No method node — the
fixture's honesty line: the engine lives on the type's origin, not on a computed
method. Everything else was settled machinery: one intent fanned into three
requirements (generate / edit-and-hand-add / study), one data type, one component
each, one view, no nav. Ordering surprises: none. How-to updates: the T17 entry
gained a note that all non-manual origin kinds (`seeded`/`generated`/`community`)
share one answer shape (verified read-only in the template source), and #14 left the
remaining-fixtures list. Nothing queued; the decisions queue stays empty. Next:
replay #15 (`origin:community`).

**2026-08-20 (sixth session) — replay #13 green on its first run; no DQ.** The
`replay-author` run on fixture #13 (product landing microsite — three static pages,
Home/Features/Pricing, joined by specific asymmetric cross-links) authored
`src/engine/replay-13.test.ts` — 20 steps, zero out-of-loop user events (DQ-63
declaration: none) — and it passed with no harness mismatch at any step. Suite after:
**typecheck clean, 138 tests, 0 skipped** (was 137). First-exercised: the **T10 nav
direct-links branch** — the last of the three nav kinds (menu was #11, forward-back
#12). The customize answer supplies `navControlType:"direct"` with a per-edge link
graph (`{fromViewId, toViewId, label}` entries, deliberately asymmetric — the reason a
menu wasn't the honest model); the engine creates the nav component whole, deriving
its view references from the links in encounter order. Everything else reused settled
#11/#12 machinery: the dataless content path, defer-placement minting all three views
at the last page's placement question, and the trailing nav question. Ordering
surprises: none. How-to updates: T10 entry gained the direct-branch answer shape
(learned read-only from the template catalog), and #13 left the remaining-fixtures
list. Nothing queued; the decisions queue stays empty. Next: replay #14
(`origin:generated`).

**2026-08-20 (fifth session) — replay #12 green on its first run; no DQ.** The
`replay-author` run on fixture #12 (guided walkthrough / slideshow — a dataless
four-step pour-over coffee how-to) authored `src/engine/replay-12.test.ts` — 24
steps, zero out-of-loop user events (DQ-63 declaration: none) — and it passed with
no harness mismatch at any step. Suite after: **typecheck clean, 137 tests, 0
skipped** (was 136). First-exercised: the **T10 nav forward-back branch** — the
first replay to take the fixed-sequence arm (prior replays declined T10 or, in #11,
customized into a menu). The customize answer supplies `navControlType:
"forward-back"`, a `pageOrder` of the four views, and a landing view; prev/next
labels omitted = framework-default Back/Next; the engine creates the nav component
whole (componentType = nav kind by the must-match rule, view references derived from
the page order). Everything else was settled machinery from #11: the dataless
content path, defer-placement minting all four views at once, and the trailing
nav-placement T20 re-fire. Ordering surprises: none — #11's shape with four pages.
How-to updates: T10 entry gained the forward-back answer shape (learned read-only
from the template file), #12 removed from the remaining-fixtures list (#13 now the
last nav branch — direct links). Next: replay #13 (`13-landing-cross-links`;
first-exercises the T10 nav direct-links branch), then #14–#18, #20.

**2026-08-20 (fourth session) — replay #11 green on its first run; no DQ.** The
`replay-author` run on fixture #11 (multi-page personal site) authored
`src/engine/replay-11.test.ts` — 21 steps, zero out-of-loop user events (DQ-63
declaration: none) — and it passed with no harness mismatch at any step. Suite after:
**typecheck clean, 136 tests, 0 skipped** (was 135). First-exercised: **dataless
contentNodes** (a non-data intent skips T6; each page component is an ordered list of
static text blocks — headings, paragraphs, captions — with first-party origin derived
and empty data bindings omitted) and the **T10 nav menu branch** (every prior replay
declined T10; here the customize arm creates the nav component whole — type `menu`
by the must-match rule, view references from the menu items, landing view + labeled
items under `bindings.nav`). One ordering, covered by the documented rules: the nav
component is created realized-but-unplaced, so T20 fires one final time and its answer
re-supplies all three views' full component lists. How-to updates: T10 answer-shape
entry expanded with the nav-arm mechanics (keep-default vs. customize, the trailing
nav-placement T20 re-fire), a new "dataless show rounds" idiom, #11 removed from the
remaining-fixtures list (#12/#13 now listed for the two unexercised nav branches).
Next: replay #12 (`12-guided-walkthrough`; first-exercises the T10 nav forward-back
branch), then #13–#18, #20.

**2026-08-20 (third session) — replay #10 green on its first run; no DQ.** The
`replay-author` run on fixture #10 (audience-split profile) authored
`src/engine/replay-10.test.ts` — 32 steps + one user event — and it passed with no
harness mismatch at any step. Suite after: **typecheck clean, 135 tests, 0 skipped**
(was 134). First-exercised, all in the multi-view-no-nav tail: **views minted by T20
alone** (no drill-down anywhere — the final view-forming answer creates both views),
**T10 unlocked purely by the view count crossing two, then declined** (two views with
no nav is the DQ-34-ratified terminal state), and **component reuse across views**
(`c-profile-display` appears in both views' `componentIds` — a suite first). How-to
updates: dispatch rule 6 corrected (T10's trigger is "the document holds ≥2 views,"
however reached — the prior wording tied it to a drill-down T11), a T20 note that a
component id may appear in several views' lists, #10 removed from the
remaining-fixtures list. One co-spec typo fixed at wrap-up: `apps/10-*.md`'s summary
line said "3 components"; the file's own itemized list and the fixture both have 2
(display + edit; nav declined), so the summary now says 2. Next: replay #11
(`11-personal-site`; first-exercises dataless contentNodes + the T10 nav menu branch),
then #12–#18, #20.

**2026-08-20 (later session) — replay #9 (the capstone) green on its first run; no DQ.**
The `replay-author` run on fixture #9 (media ratings + recommendations) authored
`src/engine/replay-09.test.ts` — 66 steps (65 question/answer steps + one
`new-line-of-thought` event) — and it passed with **no harness mismatch at any step**:
every dispatch position followed the how-to's documented rules (fan-out pull-forward, the
modeling family holding the floor, attach-loop re-offer seat order, T15 deferring behind
the pending "anything else?" question). Suite after: **typecheck clean, 134 tests, 0
skipped** (was 133). First-exercised: the **computed** serving method (`served:"computed"`
with `derivesFrom` + external `servedBy` DID), the **external-id** field kind (T9's
external-id sub-question + authority list), an **attach-only** intent (provenance on an
existing requirement, no new requirement), and **drill-down into an already-existing
view** (second drill-down answer names the existing view id; only the edge is written).
The two pre-flagged risk spots — the cross-type `media` reference and the aggregation
method's `input` — were both authorable inline (Media is modeled first in the attach
loop), so no revisit events were needed. How-to updates: the T9-external-id answer shape,
the attach-only T3.5 idiom, the existing-view drill-down note on T11; #9 removed from the
remaining-fixtures list. Next: replay #10 (`10-audience-split-profile`; first-exercises
multi-view no-nav), then #11–#18, #20.

**2026-08-20 — DQ-64 + DQ-65 ratified and applied end-to-end; replay #8 green.** The
`replay-author` run on fixture #8 (the interests calendar) stopped as designed on
**DQ-64**: the fixture's `card:req-fanout` — one requirement binding five dated types and
fanning out into five per-kind forms — was unreachable three ways (T6 asked once per
requirement and never re-offered; types created only through T6; T15's copy rule handing
every group the full union). Ruled options **1+2**: T6 gains the **attach loop** (every
attaching arm re-offers "does this involve another thing?"; a leading "nothing else"
decline ends it, ledger-only; the read-serving follow-up moves to the decline — once per
read) and T15 groups gain an optional **`dataTypeIds` narrowing** (subset-only, non-empty
— the validator's bound; a fanned-out requirement's subsets must partition its type set).
A first-class fan-out construct (option 3) and a fixture refit (option 4) were rejected.
Applied same-session: flow doc T6/T15, schema agree-clauses, engine templates
(`t6-attach-data.ts` decline arm + T6→T6 self-route; `t15-group.ts` two-pass
validate-then-form), six new unit tests, and the decline beat threaded through replays
#1–#3, #5, #6, #21 (~25 insertions, harness-guided). The #8 re-script then surfaced
**DQ-65** — a second `new` on the same requirement never re-ran T7/T8 (per-requirement
asked-ledger keys, never cleared) — assessed as within DQ-64's mandate (the multi-new
case was its headline), fixed via the DQ-53 `reopens` mechanism (option 2), and promoted
by the user as a **DQ-64 addendum**. Replay #8 finished **green: 124 steps**, all four
firsts exercised (union render, seeded origin, singleton, req-fanout). Two dispatch
findings folded into the how-to: the fold-group T15 targets the latest unbound
requirement, and rule 5's "template-grouped" fan-out claim corrected to
requirement-order-with-pull-forward (a repeated template id pulls later hits to its first
slot). Queue empty; suite **133 passed, 0 skipped**; typecheck clean. Next: replay #9.

**2026-08-19 — DQ-60 ratified (all four parts) + applied end-to-end; replay #6 green
(wrapped 2026-08-20).** Picked up DQ-60, the last open Red: replay #6 showed the methods
layer's fixture shape unreachable in three ways, plus a forward-reference caveat. Ruled:
**(1a)** T16 gains a bind-existing arm — a repeat serving selects the prior method,
edges only, no node (the T6 mirror; forced by r3/r6 both binding `m-get-places`);
**(2b)** T16's mutation writes BOTH method edges itself — the requirement's `methodIds`
always, the formed consuming component's `bindings.methodIds` when present (derived
from `bindings.requirementIds`; `readComponentId` retired) — chosen over the 2a
dispatch reorder for order-independence (2a fixes only today's ordering and re-breaks
on any late-authored method); **(3a)** T16's answer gains `description?` (the schema
slot already existed, it was simply unauthorable); and **the DQ-52 mirror** — a
method's `input` may not forward-reference an unmodeled type, repaired by the **fifth
user event, "revisit a method"**, which re-enqueues T16 targeted at the method and
fills only the empty `input` slot (fill-empty-only stated as the boundary; wider
fills/edits await forcing examples). Applied same session: `decisions.md` entry +
index, queue entry archived (queue empty), flow doc T16 + OQ-flow-4 sliver + archived
update-log entry (schema untouched — already the documented shape); engine:
`t16-method.ts` three-arm answer union with the dual-edge write, `engine.ts`
`revisitMethod`, `replay.ts` `revisit-method` step, unit tests for all three arms;
how-to updated (five events, late-input idiom). The `replay-author` re-scripted #6
(76 steps, 5 events, DQ-63 block updated): green, un-skipped — **suite 125 passed, 0
skipped**, typecheck clean. One accepted ordering surprise, rule-consistent: under
DQ-61's pending re-offer T16 now dispatches *before* T15, so the pre-formation copy
path lands the component edge — 2b's order-independence confirmed in practice from the
opposite direction than feared. Replay #9 unparked; next: replay #8.

**2026-08-17 — DQ-63 ratified (option a: the required user-event declaration) + applied
(wrapped 2026-08-19).** Picked up DQ-63 from the queue: a replay that scripts an
out-of-loop user event silently asserts "a real builder would do this, unprompted, at
this exact moment," and #21's timing-critical new-line-of-thought showed that assertion
can hide until post-hoc review. Ruled **option (a), required**: every replay's header
comment ends with a `User events (DQ-63):` block — one line per scripted event, its
builder motivation, and any `precondition:` (any later moment works) or `TIMING:` flag
(reachable only in a window); `none` if no events. Required over advisory so silence is
informative — a header with no TIMING flag *means* none, because every replay was forced
to consider the question; a TIMING flag is a design signal (example's point, or a DQ —
the DQ-61/DQ-62 precedent). Rejected: (b) declaration in the example doc (one file from
the assertion, outside the authoring agent's path) and (c) status quo. Applied same
session: the how-to gained the rule as its own section (enforcement rides the
replay-author agent working from it); one-time sweep of all six replays (#1, #2, #3,
#5, #6, #21) — none TIMING-sensitive post-DQ-61, #21's block records the dissolved
fragility that raised the DQ, #6's notes its pre-DQ-61 draft status; `decisions.md`
entry + index; queue entry archived. Schema and flow untouched by the ruling's own
terms. Suite 122 passed, 1 skipped (#6 on DQ-60). Queue now holds one Red: DQ-60.

**2026-08-17 — DQ-62 ratified (option b: the late-arrival wire arm) + implemented.**
Picked up DQ-62 from the queue: once "that's everything" closes intake, a pair's late
second intent could only *join* the existing component — the wired two-component shape
(#21's phase 1) was unreachable, and the conversation sharpened what that costs: the
joined compound lands on the `open` realization in practice (a described placeholder the
framework can't derive a render for), where the wired shape keeps both halves working
framework primitives. Ruled **option (b)**: T15's late-arrival question gains a third arm
— "keep it separate, and wire it" — forming the late component and queueing T11 species B
at the input (the DQ-58(b) route reused; the answer pins the input end in either arrival
order, T11's answer picks the read; no realization churn on the counterpart), with fork
guidance stating the join's placeholder cost against the wire's payoff. Rejected: (a) a
doc-computed standing trigger (silent at the join fork — the actual exposure — and
carries the decline-recording convention DQ-58 already rejected) and (c) status quo.
Declined wires stay an OQ-flow-4 repair, like un-joining. Applied end-to-end same
session: `decisions.md` entry + index, queue entry archived, `wizard-flow.md` T15 wire
bullet + T11 trigger clause + update-log entry, engine (`t15-group.ts` `wire` field /
choice / guidance; `engine.ts` route prefers the pinned input), two end-to-end unit tests
(read-late and input-late both reach the wired shape), `replay-authoring.md` answer
shapes. Suite 122 passed, 1 skipped (#6 on DQ-60). Also saved a wording rule to memory:
"ask" is a verb, "question" is the noun. Queue now holds two Reds: DQ-60 (blocks replay
#6) and DQ-63 (blocks nothing).

**2026-08-17 — DQ-61 ratified (option a: wizard-led intake) + implemented; DQ-62/DQ-63
queued.** The session opened with a user-requested walkthrough of replay #21 from the
builder's chair, which surfaced a UX finding: the replay's target state depended on the
*unprompted, timing-critical* "new line of thought" event — a builder could not be
expected to intuit it, and missing it silently forfeits T15's one-vs-two grouping ask.
Three Reds queued from the review: DQ-61 (should intake be wizard-led?), DQ-62 (the
input-feeds-read wire has no after-formation eliciting path — the late ordering degrades
to the #5 compound, recoverable except for the wire), DQ-63 (replay authoring should
declare out-of-loop event dependencies and timing sensitivity). **The user ruled DQ-61 as
option (a)** with four sub-rulings: after each answer's chain drains T2 **re-offers
itself** ("is there anything else this app should do?") with a "that's everything" exit;
it is *intake, not interruption* (the DQ-52 posture governs evolution-event offers only);
the exit closes wizard-led intake — later thoughts require the explicit event again,
which survives as a mid-chain interrupt; the exit is **ledger-only** (finding 10); an
interrupt's pending T2 is that round's continuation (**no double-fire**). Mechanics ride
existing machinery: the re-offer queues at the answered T2's chain tail and invariant 6
(DQ-58(a)) already holds T15 behind it. Promoted + propagated same session (decisions.md
entry; flow doc T2 + *Two layers* + ledger list; update-log entry in the archive; #21's
narrative amended per the DQ-58 precedent; schema untouched by the ruling's own terms).
**Engine implemented:** `t2-intent.ts` answer union + T2→T2 self-queue; `engine.ts`
route + beginChain-only-on-created-answer; `worklist.ts` — dispatching a T2 moves no
floor (the exit is *chain-transparent*, preserving DQ-58's T15-on-the-later-chain
shape); `Worklist.enqueue`'s dedup doubles as the no-double-fire guard. Replays
re-scripted: #1/#2/#3/#5 gained a `{done:true}` exit per intent round (their events stay
as the post-exit door); **#21 dropped its event** — the re-offer captures a2, the
wizard-led form of the deferral. Two new unit tests (no-double-fire; chain-transparent
dispatch); `docs/replay-authoring.md` updated (re-offer rule, exit idiom, and its stale
pre-DQ-58 species-B bullet corrected). **Suite: 120 passed, 1 skipped** (#6 parked on
DQ-60; its draft predates DQ-61 — the re-script folds the exits in). Next: rule DQ-60
(blocking); DQ-62/DQ-63 open, non-blocking.

**2026-08-16 (second session) — DQ-58 ratified (a2 + b1) + implemented; replay #21
un-skipped and green.** The user ruled both facets in conversation: **(a) option a2** — a
sixth worklist ordering invariant, *T15 waits while any T2 is pending* (the mirror of the
T6 invariant): the builder defers component grouping by opening the next line of thought,
so one T15 groups several intents' requirements. Folded into the ruling's mechanics: the
**answered-T2 chain hand-off** (T2 is the chain source, DQ-50's own definition, now
expressed in dispatch state) — without it the no-longer-deferred T15 held the lowest seat
and dispatched ahead of the new intent's first follow-up; the single grouping ask lands on
the *later* intent's chain (replay #21's is `T15:r2`). **(b) option b1** — T15's
two-linked answer queues T11 species B **targeted at the input component** (the answer's
pure-`do-ui` group) via an engine `EXPLICIT_ROUTES` entry; routed items carry a `routed`
mark exempting them from stale-removal sweeps (a species-B invocation has no trigger hit
of its own). Rejected: a1/a3/a4 (intake-first T2s; a defer menu choice; doc-aware
species-B queueing) and b2/b3 (a doc-computed trigger arm; asked/mutated divergence).
Promoted + propagated same session (decisions.md entry; flow doc *Two layers* invariant 6
+ T15/T11 clauses; update-log entry in the archive; #21's narrative re-reasoned; schema
unchanged by the ruling's own terms). Engine implemented with new unit tests (invariant 6,
the hand-off, the end-to-end #21 phase-1 shape); **replay #21 un-skipped and green on
first run** — suite 118 passed, 1 skipped (#6 on DQ-60 alone; its DQ-58(b)/DQ-59
divergences are now scriptable). Next: rule DQ-60.

**2026-08-16 — DQ-59 ratified (option a: the T3.5 attach arm) + implemented; the flow
doc's update log moved to `archive/wizard-flow-updates.md`.** The user ruled DQ-59 as the
attach arm: a break-down piece may name an existing requirement — "this part of my answer
is that requirement" — adding the answer to its `answerIds` (append-only, DQ-55 set
semantics); no node created, no chain queued; rides break-down only, the wholly-covered
answer stays open (the fourth OQ-flow-4 sliver ratified, after DQ-52/53/57). Rejected: an
out-of-loop user event (the edge surfaces naturally inside the break-down already being
asked) and a fixture edit (freezes provenance at birth; #9 shares the shape). Promoted +
propagated same session (decisions.md entry, T3.5 + OQ-flow-4 in the flow doc, schema
unchanged by the ruling's own terms); engine implemented (`t3-5-granularity.ts`
`attachRequirementIds`, three new engine tests — 114 passed, 2 skipped; replays #21/#6
stay parked on DQ-58 / DQ-58(b)+DQ-60). **Repo hygiene:** the 37-entry dated update log
at the top of `notes/wizard-flow.md` (~400 of 1,591 lines, a third copy of ratified
content) moved verbatim to `archive/wizard-flow-updates.md` after a per-entry
verification that every ruling is restated in a live surface (flow sections, schema
validator clause, replay-authoring doc); new update entries append to the archive file
(pointer in the flow doc header, README, and a project memory). Next: rule DQ-58 / DQ-60.

**2026-08-15 (third session) — replays #21 and #6 authored in parallel; both
stopped-and-queued: three new Reds (DQ-58/59/60) — the first fixtures unreachable by any
forward engine session.** Two `replay-author` runs, one per replay, concurrent. **#21**
(feed viewer merge): the 20-step script transcribes fully, but two engine gaps block the
road to the pre-combine state — (a) intake: a second intent cannot be captured before the
first intent's chain reaches T15 (verified both directions: `new-line-of-thought` mid-chain
is absorbed; after, T2 waits behind the chain), so the both-requirements T15 that forms two
components in one answer is unreachable; (b) T11's queued invocation only ever targets the
*list*, so `c-handle-picker.parameterizes = "c-feed"` is unwritable by any legal answer —
**DQ-58** queued (four intake options, three edge options). The combine event itself is
fine (the engine test reconstructs committed #21 from phase-1 state). **#6** (reviews
board): all 69 interview steps dispatch and answer cleanly — first methods-layer exercise —
but emission diverges from the fixture in five spots, all unreachable states: **DQ-59** (no
event/arm attaches a later answer to an existing requirement — `r2.answerIds:["a2","a3"]`;
the third evolution sliver after DQ-52/DQ-53; #9 shares the shape) and **DQ-60** (T16: no
bind-existing arm — second ask duplicates the method; T15-before-T16 dispatch leaves the
component-side `methodIds` edge unwritable; no `description` slot; honesty caveat — the
query input references Place a turn before it exists), plus a second-fixture confirmation
of DQ-58(b) (the queue condition fires and the question still lands on the list). Both
drafts parked `it.skip` with steps + DQ ids marked (`replay-21.test.ts`,
`replay-06.test.ts`); suite green — 111 passed, 2 skipped; no engine/template/fixture
edits. The how-to gained the T16 answer shape + dispatch position, the species-B
unreachability note, and two dispatch rules (T4s before T5s on a mixed break-down,
template-grouped; T10 materializes only at ≥2 real views). Next: **user rules on
DQ-58/59/60**, then promote + propagate, implement in the engine, un-skip both replays.

**2026-08-15 (later session) — the DQ-57 constructs implemented in the engine
(`../appspec-wizard`); both remaining replays now authorable.** The last open "to apply"
item of DQ-57 landed: **(1)** the **`combineComponents(firstId, secondId, name?)` user
event** on the engine, alongside the three existing out-of-loop events — validates both
components sit on a view's top level (a slotted child or unplaced component throws),
mints the `group` with its id **derived from the optional name** (`c-` + kebab-case,
numeric suffix only on collision — deterministic, DQ-51 pair-by-id holds), orders the
`children` slot by **prior view order regardless of pointing order**, swaps the group into
the earlier child's view position, touches no realization/ledger/answers, and re-syncs the
worklist (nothing re-fires by construction); **(2)** `"group"` added to the types'
`ComponentType` closed set, and **excluded from T12's answer type**
(`Exclude<ComponentType, "open" | "group">`) so the menu can never offer it — event-minted
only; **(3)** a **`combine-components` replay-script event** in the harness +
`docs/replay-authoring.md` (the one engine-minted id, documented); **(4)** fixture **#21
frozen into `fixtures/`** (17 → 18) — the catalog's gate-clean invariants pass over it, and
a new engine test **reconstructs the committed #21 fixture from its phase-1 state** by
firing the event pointed in *reverse* order (plus id-collision and refusal tests).
Typecheck + **all 111 tests green** (was 105). Design-repo bookkeeping: DQ-57's engine
to-apply item marked done; `builder/README.md` milestone-5 status brought current. Next:
author **replay #6** (reviews board — methods/T16, both parameterizes species) and
**replay #21** (first `combine-components` script), either order, one `replay-author` run
each.

**2026-08-15 — #21 run to `complete` in one day: DQ-57 ratified (merge = composition — the
"combine components" user event + the first-party `group` componentType); the merge sliver
of OQ-flow-4 settled.** The `wizard-interviewer` ran #21: phase 1 (the two-component
authoring) Green end to end — T11 species B's first wizard-flow exercise, no phase-1
finding — then stopped at the unify intent *before* creating an answer node (the intake
vehicle was itself open ground) and queued **DQ-57** with four fusion options. User review
reframed the question with a governing constraint — the merge must **not** discard the
children's concrete renderings (fusing to a fresh `open` compound loses the list's derived
render: the T12 render-cost trap) — adding option (e), which was ratified with (b)'s
vehicle: a **fourth out-of-loop user event ("combine components")** wraps the two pointed-at
components in a **`componentType:"group"`** container (first occupant of DQ-49 §2's
curated-composite pathway; one ordered `children` slot on `bindings.slots`; binds **no**
requirement — a pure display grouping has no behavior to trace; user-facing "component
group"). Children stay first-class with realizations/bindings/traces; an internal
`parameterizes` edge survives; the group takes the earlier child's view position; **merge
never fuses** — the single-open-compound shape stays a formation-time T15 outcome only
(#5's path, untouched). Survivor identity dissolved (nobody survives; fresh id from the
event's optional name prompt — the completion run named it "feed viewer" ⇒ `c-feed-viewer`).
**#21's co-spec target amended:** a second legitimate realization of the #5 app, not
fixture equality. Promotion + propagation done same day (decisions entry + index; flow:
update log, OQ-flow-4 merge sliver ratified, T15/T12/T19/T20 touches; schema: `group` in
the closed set, first-party slots case, views NB, requirementIds none-case; DQ-57 archived,
queue empty at DQ-1..57). The completion run fired the event, emitted
`21-feed-viewer-component-merge.appspec.json` (2 answers · 2 reqs · 1 data type · 3
components · 1 view), and entered coverage — new **`evolution:combine-group`** axis opened
+ ticked; parameterizes-species debt stays with #6. Also confirmed replay #5 completion
(test re-run green). Next: the code side — author replay #6 (`replay-author`) and implement
the DQ-57 constructs in the engine (required before a #21 replay is authorable).

**2026-08-14 (second session) — replay-author built + replay #5 GREEN via DQ-56; guidance
part ratified; #21 (merge sliver) co-specified.** Built the `replay-author` subagent
(`.claude/agents/replay-author.md`) and ran it on replay #5 (bluesky feed viewer). First
outing worked exactly as designed: the agent authored the full 20-step script, found the
fixture **unemittable** — the DQ-19 projection/cardinality could only ride the re-asked T12
after r2's DQ-53 join, but the honest realization is `open`, whose finding-11 content
carries no picks — and **stopped, queuing DQ-56** instead of scripting around it. **DQ-56
ratified same-day, option (a):** the pick payload rides **any** data-binding realization
(componentType / inlay / open; contentNodes never binds a type); finding 11 caveated —
`openDescription` stays the open realization's entire *render* content, the picks are
type-side authoring. Applied: T12's open variant + mutate extended, replay #5 un-skipped
and green (**105 tests**, typecheck clean), how-to updated (#5 removed from remaining;
open-arm picks documented), promotion + propagation done (flow: three T12-section spots +
update log; schema: no change needed — its wording was realization-neutral). Second
same-day ratification: the **template structure gains an optional Guidance part**
(structural hints only — a framework rule of thumb or an honest cost, never domain
content; accretes one hint per demonstrated trap) with two occupants: T15 voices the
consumer-cardinality criterion at the one-vs-two ask; T12 states the open realization's
derived-render cost. Implemented in flow doc + `support.ts`/`t15-group.ts`/
`t12-realization.ts`. Discussion of the builder-path fork (compound vs. two-stacked vs.
build-then-combine) also produced **example #21** (`21-feed-viewer-component-merge.md`,
co-spec agreed, `pre-spec`): the #5 app built as two components + parameterizes edge, then
a late unify request — the forcing example for OQ-flow-4's stubbed **merge sliver**;
expected outcome `blocked` on one merge DQ; merged end state = the committed #5 document
(answer key; its `c-feed-viewer` id matches neither phase-1 id, so survivor identity is
genuinely forced). Next session: run #21 via `wizard-interviewer`. Next replay candidate:
#6.

**2026-08-14 — Roadmap session: C5 (component contract) added + Inlay ground-truthed live;
replay-author agent agreed.** No runs, no rulings; schema ⇄ flow ⇄ decisions untouched (the
2026-08-05 sync stands). Added roadmap **C5** — a uniform component interface description
("component contract": (a) rendering-pattern role, (b) accepted data shapes, (c)
config/slots, (d) generation-time hand-off) plus a pluggable-component-sources sub-part —
with its overlap notes (C1 is the look layer vs. this interface layer, both bound by
design-is-extruded; C2's search-service candidate is the sources part's infrastructure face;
the DQ-35 no-third-register tension; D as the data-side analog). **Ground-truthed the Inlay
design fiction:** pulled all 20 live `at.inlay.component` records from the two authors
hardcoded in the public repo's discovery layer (`atproto-app-builder`
`.specs/done/inlay-component-discovery.md`, `src/inlay/discovery.ts`) — `view.accepts`
(declared acceptable record collections — contract part (b) at record-type level) is real
and already parsed by the old wizard; pattern/role, config/slot (DQ-49's self-declared slot
shape included), and generation hand-off declarations are unobserved in the wild; field-level
acceptance is derivable from a template body's binding paths. Findings saved into C5 so the
research needn't be redone. Assessed roadmap **A** against the replay work: only the
Red-unblocking assistant (and partly the summarizer) transfers; the high-value missing agent
is a **replay author** — agreed to build it and try it on **replay #5**, queued as the next
action for a fresh session.

**2026-08-05 — C4 step-3 milestone 5: replay #3 GREEN; DQ-55 ratified; context-hygiene
pass on the standing docs.** Replay #3 done (`src/engine/replay-03.test.ts`, 106 steps —
meditation timer). Reconstructing it forced one same-day ruling: **DQ-55** —
id-reference-array order is non-normative (the fixture hand-arranges c-timer's
`bindings.requirementIds` as `[control, from-scratch, read]`, an order no forward session
reaches — the DQ-53 join can only append; a component's bindings arrays and a requirement's
edge arrays are **sets**, comparison pairs members by id — amends DQ-51's boundary clause
again; harness `sortNodeArrays` extended, no fixture edited; rejected: a T15 defer arm to
chase the hand order, and editing the fixture). First exercises: T9-object (the `intervals`
object-list), T9-media on both storage arms (blob upload for `Sound.audio`, external link
for `Video.url`), T12's open realization accepted as terminal ×2 (timer + data-bound
player), T3's answer-zero (a1) and fan-out escapes (a3, a7), T11's drill-down creating the
detail view (`v-video`). The timer accretes by the DQ-53 join shape (formed at a3, joined
at a4 with a T12 re-confirm); `intervals` rides the DQ-52 revisit after `dt-sound` exists
so its `sound` reference is authored honestly. One script-side correction (not an engine
seam): T11 is chain-tagged and dispatches before the chainless T20 placement gates — the
replay-#2 pattern. Typecheck + all 104 tests clean; 3 fixtures replay. **Context hygiene
(user-driven):** the frozen Slate table's per-example history rows moved verbatim to
`archive/slate-history.md` (queue.md keeps a one-line-per-example index; 4,252 → ~1,500
words); `builder/README.md`'s step-3 paragraph trimmed to a current-state block (per-replay
recaps live here now); and the replay-authoring how-to written at
`../appspec-wizard/docs/replay-authoring.md` — the next replay is authored from it + the
fixture + the co-spec, without re-reading the engine/templates.

**2026-08-03 — C4 step-3 milestone 5 (started): replay #2 GREEN; DQ-53 + DQ-54 ratified.**
Reconstructing #2 (shared grocery list) forward-only surfaced two Reds before any script
was written; both were queued, ruled, promoted, and propagated in-session. **DQ-53** — the
component-layer evolution sliver of OQ-flow-4: #2's lifecycle answers (a5 check-off, a6
remove) arrive after c3 is formed and realized as `list`, but T15 only creates components
and T12 never re-fires; the committed document folds r5/r6 into c3 as a `checklist` with
`componentConfig` naming the late-arriving `status` field. Ruled (Option C): T15 gains a
**join arm** — a requirement may land on an existing component, merging into its bindings
(the formation copy rule) and **clearing its realization**, so T12's standing trigger
re-fires and the user re-chooses the enlarged component's render; placement stands (T20
covers only unplaced components); whether the old realization can absorb the new job is the
user's judgment at the re-ask, `open` the honest bottom. The **split/un-join** counterpart
is now explicitly stubbed in OQ-flow-4's list. Engine: the join arm plus a small catalog
extension — `reopens`, by which the engine un-ledgers what a ruling re-opens (the catalog
still never writes the ledger). **DQ-54** — T14 auto-appends the reserved `id` field while
#2's fixture hand-places it first; under DQ-51's boundary clause (`fields[]` ordered) the
replay could never match. Interrogating the clause dissolved it: **field-definition order
is authoring order only** at both levels — fields map to lexicon named properties, so
comparison pairs fields **by name**; DQ-15's "positional" describes stored sub-object
instances (a preset's intervals at runtime), never present in an AppSpec. Amends DQ-51's
clause; no fixture edited; emission untouched. **Replay #2**
(`src/engine/replay-02.test.ts`, 89 steps) then ran green — first exercises of T14
(system-id + the auto-added `id` field), T9-enum (values + tombstoneValue), and the T15
join → T12 re-ask (twice), over the DQ-52 revisit for the `status` enum. One empirical
correction: T17 dispatches before T14 in the data-modeling chain. Typecheck + all 103
tests clean. Suite: 2 of 16 fixtures replay. Next: replay #3 (meditation timer — first
object-list, media sub-flow, open realization).

**2026-08-02 (later) — C4 step-3 milestone 4: replay #1 GREEN; DQ-51 + DQ-52 ratified;
finding 20 fixed.** The grocery-list session reconstructed as a 63-step answer script
(`src/engine/replay-01.test.ts` in `../appspec-wizard`) replays through the real engine to a
**full structural match** against `fixtures/01-grocery-list-single-user.appspec.json`.
Three things stood between the first run and green, all resolved in-session: **finding 20**
(mechanical, fixed in the catalog) — T7/T8's untargeted asked-ledger keys collided across
new-type drafts, so the second type's cardinality question never fired; their trigger hits
now target the routing requirement. **DQ-51** (ratified + propagated) — the fixture's
top-level arrays are hand-arranged (2026-07-03 re-authoring) and r5-after-r4 is provably
session-unreachable (one T3.5 stroke materializes r3+r5 together); ruled: node-array order
is **non-normative**, comparison pairs nodes by id, `answers` keeps capture order, nested
arrays stay ordered — stated in `schema/v0.md` *Document conventions*, implemented as the
harness's `sortNodeArrays`. **DQ-52** (ratified + propagated) — dt-item's `list` reference
is unauthorable forward-only (dt-list doesn't exist yet at dt-item's field loop; OQ-flow-4's
own named example); ruled: a third out-of-loop user event, **revisit a type's fields**,
re-enters the normal T9 loop (append-only) — `engine.revisitFields` + a `revisit-fields`
script step; flow doc's update log, T9 trigger, and OQ-flow-4 note the ratified sliver
(everything else in OQ-flow-4 stays open). Queue empty again (DQ-1..52 all ruled);
typecheck + all 100 tests clean (55 catalog + 20 worklist + 13 engine + 11 replay + 1
replay-01). Next: milestone 5 — grow toward all 17 fixtures, starting with #2.

**2026-08-02 — C4 step-3 milestone 3: the replay-harness scaffolding, built and green.**
`src/engine/replay.ts` in `../appspec-wizard` (+ 10 tests; suite now 97, typecheck clean).
Answer scripts are flat step lists — each `ask` step asserts the exact expected invocation
(template + target) and answers it; `event` steps replay the two out-of-loop user events; a
mismatch or unexpected quiescence fails with the step number, both invocations, and the
pending queue. Id injection needed no machinery: no template generates ids — every node id
arrives in an answer payload, so scripts supply the fixtures' hand-chosen ids directly.
Structural compare strips `"//"`-prefixed annotation keys at every depth (they appear bare
and prefixed, e.g. `"//cardinality"`) then deep-equals — key order ignored, array order
kept, emission compared authorless (no fixture carries `app.author`). No findings, no Reds.
Next: milestone 4 — replay #1 (grocery list) to green.

**2026-08-01 (later) — repo reorganized for session-start context: history moved to
`archive/`; the resume surfaces are now short.** The README's dated session entries
(2026-05-31 → 2026-08-01) and its slate-history overview moved verbatim into this file; the
README's Current status is rewritten as a one-page state + next action with a short resume
path. The 46 resolved decisions-queue entries moved verbatim to
`archive/decisions-queue-resolved.md` and the eight resolved OQ bodies to
`archive/open-questions-resolved.md`, each leaving a one-line resolved index in its source
file. `notes/decisions.md` gained a date-and-title index at its top (entries untouched; the
coverage matrix untouched — a live reference ledger, not resolved-item accumulation).
`examples/queue.md`'s *Next up* was likewise trimmed to a short current-action paragraph,
its accreted per-run progress notes moved verbatim to `archive/queue-history.md` (they
largely duplicate the Slate rows and this log). The
exit ritual (`examples/queue.md` checklist + `/wrap-up`) now rewrites the README status in
place, appends the session entry here, and moves newly resolved bodies to the archive — so
the resume surfaces stay short instead of re-accreting; its final gate now also runs
**`scripts/check-accretion.sh`**, a mechanical check that fails loudly if any resume
surface starts re-accreting (dated entries in the README, an oversized *Next up*, resolved
bodies left in the queue/OQ files, a decisions-log entry missing its index line) — both
failure modes test-verified. No design or build change: no
example ran, no decision ratified, schema ⇄ flow ⇄ decisions untouched (in sync as of
2026-08-01). **Next unchanged: step-3 milestone 3 — the replay-harness scaffolding.**

**2026-08-01 — finding 19 RESOLVED as DQ-50 addendum 2: the data-modeling
sub-flow holds the floor within its chain; no finding or queue item is open — milestone 3
(the replay-harness scaffolding) is unblocked.** The triage weighed the three candidate
rulings by asking whether the general rule (within-chain recursive depth-first) would
prevent future findings of the same shape: it would not — the plausible future analogs
(composite slot-filling, object-list sub-fields) are single-invocation today, chainless
items have no chain for it to govern, and the general rule introduces its own divergences
(one requirement's data attachment would run before its sibling's description question,
topology would land after the entire field loop, making invariant 3 dead letter). Ratified
instead (`decisions.md` 2026-08-01, addendum 2): a **fifth ordering invariant** — while any
**data-modeling-family** invocation (T7, T8, T9 + its four sub-templates, T13, T14, T17,
T18) is pending in a chain, every non-family invocation of that same chain defers; the
family's interior keeps the addendum's queued order under invariants 2 and 3 (topology
inside the field loop stays sanctioned — invariant 3 exists because it can). Fixes all
three of the finding's faces and makes the draft-slot overwrite structurally impossible (a
sibling T6 can never fire while a draft is open); deadlock-free by the DQ-50 argument (no
family item is deferred by the new clause). Applied same day: flow *Two layers* fifth
invariant + header update-log entry; DQ-50 queue entry notes addendum 2; `worklist.ts`
implements the floor (the family set + one deferral clause) with four new unit tests; the
engine's full-chain test re-asserted over the ruled order — which now reads as the natural
narrated session (draft → name → fields with topology and origin inside → sibling
attachment → component formation → realization); typecheck + all 87 tests clean (55 catalog
+ 20 worklist + 12 engine); finding 19 marked resolved. No schema change (an engine/flow
rule, like DQ-50 itself). **Next: step-3 milestone 3 — the replay-harness scaffolding**
(answer scripts asserting the expected question at each step, id injection, structural
compare), then replay #1. No example ran; schema ⇄ flow ⇄ decisions in sync as of
2026-08-01.

**2026-08-01 — step 3 milestone 2 (the engine shell) is built and green; it
surfaced FINDING 19 — the ratified within-chain order interrupts the data-modeling
sub-flow — which awaited triage (resolved later the same day; see above).** The engine shell shipped in `../appspec-wizard`:
`src/engine/engine.ts` — the ask/answer loop over the catalog (one interface: next question
out, one answer in, document evolves), with the worklist kept in sync after every mutation
(the answered template's declared queue list first, in declared order; then a full trigger
sweep, ledger-filtered, with stale pending items removed when their trigger no longer
fires), DQ-50 provenance assigned by transitive descent (T2 starts a chain; intake/gate
templates stay untagged), an explicit-route table for the few queued templates the sweep
cannot discover (queued-only T16/T9-external-id; T9's loop continuations; the T19 gate's
re-queues, which bypass the asked ledger), session save/load as plain JSON, and emission
under the document conventions (absent = empty; refuses an incomplete document naming the
holes; `app.author` supplied by the driver). The engine owns the asked-ledger lifecycle —
the catalog reads it but never writes it (finding 10's design). 12 synthetic-session tests
drive the real catalog end to end (intake; a two-requirement chain through classification,
granularity, data modeling, grouping, and stale removal; the T9 field loop incl. T9-media's
route back; T6→T16; the gate; save/load; emission reproducing fixture #11); typecheck + all
83 tests clean (55 catalog + 16 worklist + 12 new). **Finding 19**
(`builder/transcription-notes.md`): the worklist queues every implied question the moment
graph state implies it, so sibling requirements' questions hold *earlier* seats than the
data-modeling sub-flow's own steps, and the DQ-50 addendum's first-queued-first-asked rule
then dispatches them at the sub-flow's seams — a sibling T6 interrupts the open draft
(and could overwrite the one-at-a-time draft slot), invariant 4 stops protecting T15 once
the last T6 is *dispatched* (its letter covers pending items, not the draft window its
"after the attachments" gloss intends), and T12 fires before the type's fields/topology.
The engine implements the ratified letter and its tests pin the literal behavior (the
honesty line: nothing silently reordered); milestone 4's replay is expected to fail on it.
Candidate rulings sketched in the finding (extend invariant 4 to the whole data-modeling
window / an open-sub-flow-holds-the-floor rule / accept and re-narrate) — DQ-50-addendum
territory, no schema construct. **Next: triage finding 19, then milestone 3 — the replay
harness scaffolding** (answer scripts asserting the expected question at each step, id
injection, structural compare), then replay #1. No example ran; schema ⇄ flow ⇄ decisions
in sync as of 2026-08-01.

**2026-08-01 — step 3 IN PROGRESS: milestone 1 (the worklist + dispatcher) is built and
green; a DQ-50 addendum pinned the within-chain order.** The session planned step 3 as five
milestones (dispatcher → engine shell → harness scaffolding → replay #1 → all 17 fixtures) and
ratified two small points in conversation, promoted as a **DQ-50 addendum** (`decisions.md`
2026-08-01): within a chain, dispatch order is **queued order** — first queued, first asked — with
the four DQ-50 invariants as overrides, not instances; and each replay-script step asserts the
**expected question** (template + target) alongside its answer, so dispatch drift fails at the
exact divergent step. Honesty line carried over: a fixture replay disagreeing with its
hand-simulated order is a finding for the user, never silently reordered around. **Milestone 1
shipped** in `../appspec-wizard`: `src/engine/worklist.ts` — the pending-invocation queue
(answer-provenance tags, dedup that keeps a re-queued question's place in line) plus the
dispatcher (depth-first per answer; queued order within a chain; the four invariants as
deferral/priority overrides — deadlock-free by construction) — with 16 synthetic-session tests
(`src/engine/worklist.test.ts`); typecheck + all 71 tests clean (55 catalog + 16 new). Applied:
flow *Two layers* within-chain sentence + header update-log entry; DQ-50 queue entry notes the
addendum; no schema change (an engine/flow rule, like DQ-50 itself). **Next: milestone 2 — the
engine shell** (ask/answer loop over the catalog, trigger re-evaluation with provenance tagging
after each mutation, session save/load, emission), then the replay harness starting with #1. No
example ran; schema ⇄ flow ⇄ decisions in sync as of 2026-08-01.

**2026-07-31 — DQ-50 ratified: worklist dispatch is depth-first per answer; the decisions
queue is EMPTY and step 3 is unblocked.** The one open queue item closed in conversation. Ratified:
**Option B — depth-first per answer** — the engine finishes one answer's chain of follow-ups
(classify, break down, define, attach, model data) before dispatching another answer's pending
items, via an **answer-provenance tag** on queued invocations (transitively: a T9 queued by a T8
queued by a T4 belongs to that T4's answer). Four ordering invariants ratified alongside: T0 before
T1; T7 then T8 sequential; T13 before T9-enum's second beat (the tombstoneValue question is gated
on topology); T15 after its requirements' T6 attachments (finding 9's seam). Rejected: FIFO
(interleaves unrelated answers' sub-flows), layer priority (batch-like, unlike every committed
run's narrated flow), and catalog-declared priority numbers (encode as opaque data what B states as
a principle). Caveat recorded: the 17 committed sessions were hand-simulated, not engine-dispatched
— the step-3 **replay harness** is the test. Applied: flow *Two layers* states the rule +
invariants and the *Templates* order line points at it; queue entry promoted; `builder/README.md`
hard-spot bullet marked resolved; no schema construct touched (an engine/flow rule, not a document
one). **Next: build C4 step 3 — the worklist engine + replay harness — nothing blocks it.** No
example ran; schema ⇄ flow ⇄ decisions in sync as of 2026-08-01.

**2026-07-30 — findings 16 & 18 ratified: the step-2 triage is COMPLETE; only DQ-50
remains.** The last two step-2 findings closed in conversation. **Finding 16** (2026-07-28,
doc-wording plus one line of catalog surface): T3's two closed classification questions can only
ever land in one of the four cells, yet the flow described two outcomes they can't produce —
answer-zero (an answer classifying to nothing) and fan-out (a read+UI intent classifying into
`read` *and* `do-ui`, cells differing on both axes). Ratified: both become **stated escape
choices** offered alongside the questions — "neither — record it and move on" and "both — this
reads data *and* has me act on it" (the read and do-ui cells, in that order); T3.5's mutation line
reworded to per-requirement types defaulting to the classification cells in order. The catalog
already accepted both answer variants, so only the both choice joined its offered list — no
behavior change. **Finding 18** (2026-07-30, ruling + code change): T18's inbox/resolver
components bind requirements nobody authors in a product run — fixture #18's arrived through T3.5
only because its scripted answer contained the review sentence; a real user declares the intent by
picking **ask-user from T17's closed menu**. Ratified: **T18 creates the two requirement nodes
itself**, pre-filled from attributive type-name templates ("see the source changes waiting on
[type] records you've edited" / "resolve a proposed update to a [type] record: keep your value or
take the source's, field by field" — no guessed plurals; every domain word is the user's own type
name) and user-confirmed; their `answerIds` point at the answers behind the re-syncing type and
their `dataTypeIds` at the proposed-update type. Rejected: ordinary authoring through T2/T3/T3.5,
requirement-less components, and a new framework-derived provenance marker. Applied: flow T3/T3.5/
T18 + two update-log entries; schema T18 mapping line; catalog `t3-classify.ts` (both escape
choice) / `t3-5-granularity.ts` / `t18-conflict-review.ts` (mutation now pushes the requirement
nodes); fixture #18's r4/r5 re-narrated as T18-derived (no fixture-data or schema-shape change);
typecheck + all 55 tests clean; both findings marked resolved. **Next: ratify DQ-50 (worklist
ordering, the one open queue item) — step 3 (the worklist engine + replay harness) stays blocked
on it.** No example ran; schema ⇄ flow ⇄ decisions in sync as of 2026-07-30.

**2026-07-27 — finding 15 ratified: existing-lexicon `cardinality` is snapshotted from
the lexicon at T12; findings 16 & 18 + DQ-50 remain.** One step-2 finding closed in conversation.
**Finding 15** (ruling): T6's already-on-network branch skips T7–T9, so nothing elicited an
existing-lexicon type's `cardinality` — yet the schema requires it, #5/#9 emit
`cardinality:"collection"`, and T11's parameterizes trigger consumes it. Ratified: **T12 snapshots
it from the consulted lexicon**, alongside the DQ-19 field projection — the record-key scheme
decides (`literal:self` ⇒ singleton, else collection), written once on the first binding. Never
asked: the published lexicon owns the shape (the very reason T9 is skipped), so the wizard reads
the fact rather than asking the user to state someone else's — the finding-14 ask-everyone posture
applied where the answer was the user's call; this one isn't. Rejected: an extra T6 question, a
silent `collection` default (no-silent-default, DQ-8's posture), and making the slot optional for
these types (the hole would just move downstream to T11). Applied: schema `cardinality` comment
names both setters; flow T6/T12 + update-log entry; catalog `LexiconFieldPick.cardinality` + the
T12 write-once mutation, ruling comments in `t6-attach-data.ts`/`support.ts`; no schema shape or
fixture change (#5/#9 already match their lexicons' record keys); typecheck + all 55 tests clean;
finding 15 marked resolved. **Next: triage findings 16 & 18 (next in order: 16 — doc-wording, T3's
two-question elicitation understates its answer-zero and fan-out exits; then 18 — a ruling, T18's
inbox/resolver components bind requirements nobody authors) and ratify DQ-50 — step 3 stays
blocked on DQ-50.** No example ran; schema ⇄ flow ⇄ decisions in sync as of 2026-07-27.

**2026-07-27 — finding 14 ratified: T17 is queued for every owned type; findings 15, 16
& 18 + DQ-50 remain.** One step-2 finding closed in conversation. **Finding 14** (ruling): T17
(record origin) fired only "when the co-spec says this owned type's records come from a non-manual
source" — but the co-spec is a design-time artifact of the worked examples; a product run has none,
so the conditional trigger left no path to seeded/generated/community origins. Ratified: **T13
queues T17 for every owned (`source:"new"`) type**; the manual default "I add them myself" answers
it away in one step, so the common case costs one extra question, writes no `origin`, and lands in
the session asked/answered ledger (finding 10 already listed it as an asked outcome). This is the
posture finding 13's ruling named ("the accepted T17-manual-default posture"); a gating heuristic
was rejected as inference barred by the no-AI-parsing principle. Ratifies the transcription's
existing behavior — the catalog queued T17 this way from the start, so the fix is doc-only (T13's
Queues line + T17's trigger + update-log entry in the flow; ruling comments in `t13-topology.ts` /
`t17-origin.ts`); no schema, code, or fixture change; typecheck + all 55 tests clean; finding 14
marked resolved. **Next: triage findings 15, 16 & 18 (next in order: 15 — existing-lexicon types'
`cardinality` has no eliciting step; 16 is doc-wording; 15/18 want rulings) and ratify DQ-50 —
step 3 stays blocked on DQ-50.** No example ran; schema ⇄ flow ⇄ decisions in sync as of
2026-07-27.

**2026-07-26 — findings 12 + 13 ratified: T4/T5's non-data branches route through T15,
and T6 gains the read-serving follow-up that makes T16 reachable; findings 14–16 & 18 + DQ-50
remain.** Two step-2 findings closed in conversation. **Finding 12** (doc-wording): T4's `do-ui`
and T5's `show` Queues lines said "T12 directly" — prose predating T15 (2026-06-07); both now
route **T15 (component formation), then T12**, as the onboarding diagram always showed; doc-only,
the catalog transcribed the diagram from the start. **Finding 13** (ruling): T16 — the only
template that authors a `methods[]` node — was unreachable: its trigger deferred to T6, whose
option set (existing / new / already-on-network / skip) had no aggregation/derivation branch (the
DQ-48 category, a producing-template gap; the hand-simulated runs never noticed because the
co-spec named the query, and a product has no co-spec). Ratified: a **read-serving follow-up** on
T6, asked for **every** read after the type question — *direct* (the common case; proceed) /
*gathered across everyone* (→ T16, appview species) / *worked out by the app* (→ T16, computed
species). A fifth T6 menu option was rejected — serving is orthogonal to *which thing* (#6's
aggregated read binds `dt-review`, an existing-in-spec type, so one single-choice menu can't carry
both answers). The follow-up composes with the type question (`dataTypeIds` from T6 + `methodIds`
from T16 — the shape #6/#9 already carry, so no schema or fixture change); #5-style reads served
by an external publisher's own infrastructure answer *direct* (T16 authors *this* app's method;
topology `read-appview` rides T13). Propagated same day: flow (T6 follow-up bullet, T16 trigger,
diagram + worklist prose, two update-log entries), catalog (`t4`/`t5` notes; `t6` answer shape +
routing + prompt; `t16` header — `queuedOnly` stays, the routing is an elicited answer, not graph
state); typecheck + all 55 tests clean; both findings marked resolved. **Next: triage findings
14–16 & 18 (next in order: 14 — T17's trigger is co-spec-driven, which a product doesn't have; 16
is doc-wording; 14/15/18 want rulings) and ratify DQ-50 — step 3 stays blocked on DQ-50.** No
example ran; schema ⇄ flow ⇄ decisions in sync as of 2026-07-26.

**2026-07-25 — finding 11 ratified: an open realization records both its halves in the
document — `acceptedAsTerminal` + `openDescription`; findings 12–16 & 18 + DQ-50 remain.**
Ratified in conversation: an open realization (`componentType:"open"`) is a blocking hole by default,
and the user's block-or-accept sign-off now lands **in the document** as
`components[].acceptedAsTerminal?: true` (absent = still blocking) — making completion
document-computable, the component-layer twin of DQ-47's `realization:"implicit"`. The description of
the uncovered kind gets its own **open-scoped required slot** `components[].openDescription` (no
longer folded into `name`, which returns to a short label; a general `description` rejected —
promote-on-evidence). The precedent grid ruled: blocking-by-default + sign-off-unblocks ⇒ document
mark (DQ-47's case), unlike finding 10's no-completion-consequence outcomes (session ledger).
Rejected: session-side completion; an `"open-accepted"` type value. Propagated same day: schema (two
slots + sharpened `"open"` commentary), flow (T12 + two-layers + update log), catalog (`Component`
fields; `SessionState.acceptedOpen` dissolved; T12 writes the document), and the **13 open components
across 9 fixtures in both repos** (short labels + `openDescription` + the mark); typecheck + all 55
tests clean; finding 11 marked resolved. **Next: triage findings 12–16 & 18 and ratify DQ-50 — step 3
stays blocked on DQ-50.** No example ran; schema ⇄ flow ⇄ decisions in sync as of 2026-07-25.

**2026-07-23 — finding 10 ratified (Option A): the asked/answered ledger is session
state, persisted by the engine — never a document slot.**
Ratified in conversation: outcomes that legally change nothing in the document (T3 answer-zero,
T4/T5 confirmation, T10's declined default — the legal DQ-34 no-nav outcome, T11's "nothing", T17's
manual default, T2's new-line-of-thought event) live in the session-owned `SessionState.asked`
ledger; the step-3 engine persists session state alongside the working document, and the emitted
AppSpec stays purely declarative. The accepted graceful degradation: a document loaded without its
session re-asks the declined questions — nothing lost, one-tap declines. Rejected: a
working-document ledger stripped at emission (the document shapes diverge); per-outcome document
marks (fights the ratified absent-as-default conventions). Distinguished from finding 9 (that edge
was design content; this is interview history) and from DQ-47's mark (the completion gate needs
that one — and the gate is document-computable without this ledger, which the step-2 test already
asserts). Propagated same day: flow (two-layers section + update log) and the catalog's
`support.ts` comments; **no schema change by design**; typecheck + all 55 tests clean; finding 10
marked resolved. **Next: triage findings 11–16 & 18 (finding 11 — the accepted-open state, whose
completion judgment gives it a stronger document-slot claim — is the natural next) and ratify
DQ-50 — step 3 stays blocked on DQ-50.** No example ran; schema ⇄ flow ⇄ decisions in sync as of
2026-07-23.

**2026-07-22 — finding 9 ratified (Option C): a data-bound requirement records its own
data/method edge.** A guided walkthrough of the step-2 catalog
(support.ts done previously; this session T6 end to end — trigger, four answer routes, tests) first
surfaced ten stale finding-number citations in the catalog's comments (the notes file's final numbering
had inserted findings 11 and 17 after the comments were written; all ten corrected against content, one
off by two). Then **finding 9** ("the requirement→dataType attachment has no document slot before T15")
was ratified in conversation as **Option C — the requirement carries the edge permanently**:
`requirements[].dataTypeIds?`/`methodIds?` (methods ruled symmetric), written at T6/T8/T16, **copied by
T15** onto the formed component's bindings; the session holding pens (`dataAttachments`/
`methodAttachments`) dissolved. Grounded in the inherited wizard (its `Requirement.dataTypeIds` is the
primary edge; its components carry no data reference at all) and the canonical doc's linkage chain, now
document-explicit; a working document alone can resume the attachment state. Rejected: session-bundle,
a temporary consumed slot, early stub components. Propagated same day: schema (slots + inline example),
flow (T6/T8/T15/T16 + update log), catalog (trigger reads the document, mutations write it), and **all
17 fixtures** gain requirement edges in both repos (finer-grained than component bindings where the
co-spec disambiguates — #6; #20's implicit r6 stays bare, honoring its run's recorded "skip for now").
Typecheck + all 55 tests clean; finding 9 marked resolved. **Next: triage findings 10–16 & 18 (finding
10, the asked/answered ledger, is the natural next) and ratify DQ-50 — step 3 stays blocked on DQ-50.**
No example ran; schema ⇄ flow ⇄ decisions in sync as of 2026-07-22.

**2026-07-21 — the step-2 findings triage began: finding 17 ratified (T9's third
beat).** Finding 17 ("T9 never elicits a field's `required` flag")
resolved in conversation: **T9 gains a third elicitation beat** — field name → field type → **required
or optional**, a closed choice per field ("Must every *<type name>* have this, or is it optional?").
Rejected: folding it into the type step (complicates the closed-choice shape for no saved question);
default-and-revisit (the flag would encode a default, not a judgment, and the step-3 replay could not
reproduce the fixtures' genuine true/false mix); inference from the field name (barred by
no-AI-parsing — ask or default are the only paths). Applies inside T9-object's recursion by
construction (the finding-5 by-reference ruling); reserved/auto-added fields untouched; **no schema
change** (`required` was already on every field); no bearing on DQ-50. Propagated same day: flow T9
(prompt + response mode + update log) and `t9-field.ts` (header + prompt placeholder — no shape
change, the transcription already carried the flag; typecheck + all 55 tests clean); finding 17
marked resolved. **The next action is unchanged in kind: triage findings 9–16 & 18 and ratify DQ-50 —
step 3 stays blocked on DQ-50.** No example ran; schema ⇄ flow ⇄ decisions in sync as of 2026-07-21.

**2026-07-18 — step 2 (the template catalog) is DONE; findings 9–18 await triage; DQ-50
(worklist ordering) is queued — the first open queue item since DQ-49.** All 26 templates (T0–T20 incl.
T3.5 and the four T9 sub-templates) are transcribed into `../appspec-wizard/src/templates/` — one module
per template carrying the flow doc's six declared parts (trigger as a computable predicate over the
document, prompt, response mode, option set, mutation, queues) plus shared infrastructure
(`support.ts`: a `WorkingAppSpec` for the in-progress document and a `SessionState` for interview state
with no document slot). Step 2's done-when is met: typecheck clean, and `npm test` (vitest) evaluates
every trigger over the 17 emitted AppSpecs (frozen into the wizard repo's `fixtures/`, pulled forward
from step 3 since the done-when needs them) with gate-clean invariants asserted — the unfinished-state
triggers find nothing in any complete document. The audit-by-implementation pass surfaced **ten findings
(9–18, `builder/transcription-notes.md`)** — the sharpest: the requirement→dataType attachment has no
document slot before T15 forms components (9); several triggers need an asked/answered ledger the
document can't carry (10); an open realization's accepted-as-terminal state has no document slot, so
completion isn't judgeable from a loaded doc (11); T16 is unreachable — T6's option set has no
aggregation/derivation branch (13); T17's trigger is co-spec-driven, which a product doesn't have (14);
T9 never elicits a field's `required` flag (17). And **the worklist-ordering decision landed exactly as
predicted — queued as DQ-50** (`decisions-queue.md`): four candidate dispatch rules (FIFO /
depth-first-per-answer / layer priority / catalog-declared) plus four hard ordering constraints the
transcription surfaced. **The immediate next action is the user's: triage findings 9–18 and ratify
DQ-50; step 3 (the worklist engine + replay harness) is blocked on DQ-50.** No example ran; schema ⇄
flow ⇄ decisions unchanged (in sync as of 2026-07-17).

**2026-07-17 — the step-1 findings triage is COMPLETE (all eight resolved); next is step 2,
the template catalog.** The four remaining findings closed (`decisions.md` 2026-07-17): **findings 6+7**
ratified the branch/kind-scoped reading of the schema's `?` marks — within a chosen chrome-nav branch
(menu / forward-back / direct) that branch's fields are required, and within a content-node kind
`text`/`src`/`mediaKind` are required — now stated explicitly in `schema/v0.md` (nav block +
contentNodes block; the types already encoded this reading, so no code change). **Finding 4** (the
procedure branch, transcribed on faith) closed as deferred to its future forcing example, already
tracked in `examples/queue.md` *Next up*. **Finding 8** (the constraints the type system can't carry)
closed as noted — the checklist stays in the `src/types/appspec.ts` header for the step-3 validator; the
log entry is kept since the eight-findings count is referenced elsewhere. Earlier in the week the user
ratified findings 1–3 (2026-07-11, the emission-conventions batch) and finding 5 (2026-07-12, sub-object
field kinds = T9's menu minus `a list of …`). No example ran; schema ⇄ flow ⇄ decisions in sync as of
2026-07-17. **The immediate next action is step 2 of `builder/README.md`'s plan — transcribing the 22
templates (T0–T20) into the catalog in `../appspec-wizard`** (the audit-by-implementation pass; expected
to surface the worklist-ordering decision).

**2026-07-11 — the C4 code moved to the sibling `../appspec-wizard` repo; `impl/` renamed
`builder/`.** The rule: *the design process stays; the product moves.* `appspec-wizard` (private/local-only,
working title) is the product repo — the eventual new App Wizard — holding the code from its first commit so
its history starts clean; this repo stays the design scaffold and is archived once the wizard reaches parity.
What remains here is the build **process**: `builder/README.md` (the five-step C4 plan) and
`builder/transcription-notes.md` (the findings log). Canonicality unchanged — `schema/v0.md` +
`notes/wizard-flow.md` stay canonical here until parity; the code transcribes them, and findings flow back
here for ratification. Fixtures (the emitted `.appspec.json` documents) will be **copied** into the wizard
repo as frozen snapshots when step 3 needs them, never referenced across repos. `npm run typecheck` verified
passing in the new repo. **The immediate next action is unchanged: review the eight step-1 findings in
`builder/transcription-notes.md`, then step 2 — the template catalog (in `appspec-wizard`).**

**2026-07-08 — `notes/roadmap.md` created (the backlog of unstarted directions); roadmap C4
(implement the new wizard) went `active`; `impl/` step 1 — schema→types — done; eight transcription
findings await review.** With the queue clear, the session created the roadmap (the agent pipeline for
example runs · the app-list field-testing phase · App Wizard product items: CSS design frameworks,
architecture separation, the rebuild tool, implement-and-close-the-loop) and activated **C4** in `impl/`
(see `impl/README.md`): a five-step plan — types → template catalog → engine + replay harness → headless
driver → browser UI — with v1 scoped to the **interview engine emitting the document only** (no
generator/auth/export; authoring-time network lookups stubbed). The key feasibility finding: the flow was
designed deterministic (no AI parsing; closed choices; each template already declares trigger / response
mode / mutation / queues), so implementation is largely transcription. **Step 1 done 2026-07-08**:
`impl/src/types/appspec.ts` transcribes `schema/v0.md` in full (discriminated unions; constraints the type
system can't carry are listed as the future validator's checklist), with the schema's inline Example #1 as
a compile-time smoke check — `npm run typecheck` clean. The pass surfaced **eight findings**
(`impl/transcription-notes.md`), none construct-level — mostly emission-convention seams (undocumented
`"//"` annotation keys in emitted docs; `bindings.dataTypeIds` treated three ways across schema block /
inline example / #11; dataless docs omit top-level `dataTypes` though the absent-=-empty convention names
only `methods`/`widgets`). **Next: review the findings, then step 2 — the template catalog** (expected to
queue the worklist-ordering decision — the flow explicitly leaves ordering unspecified). No example ran;
schema ⇄ flow ⇄ decisions unchanged (in sync as of 2026-07-04); the matrix stays at zero debt.

**2026-07-04 — DQ-49 ratified (six rulings); #20 `complete`; OQ8 closed; the coverage matrix is at
ZERO open debt; the queue is clear — next work is user-directed.** The composite slot contract was ratified
fork-by-fork in conversation: (1) fills live in a new **`bindings.slots`** object on the composite's component
entry (keys = the slot names the definition declares; component-shaped fills = ordered component ids,
value-shaped fills = supplied plain values); (2) the thin-reference pattern (DQ-19/DQ-33) is **confirmed** —
the composite realizes via the existing **`inlayComponentRef`**, which gains a parameter surface (no third
realization kind; curated promotion stays DQ-7's pathway); (3) the **definition decides** each slot's arity
(exactly one vs. an ordered list) and optional fill constraints, enforced by a **three-rung ladder** (direct
in-document check on declared facts / the fetched definition's self-declared shape / the builder confirms —
never rendered output; design stays extruded); (4) slotted children stay **first-class in `components[]`** and
leave the view's `componentIds` (now the page's top level only; sitting in a slot counts as placed at T19's
gate); (5) the composite binds **only its own requirement**; (6) a supplied slot value is a **contract fill**,
distinct in kind from DQ-46's freestanding content (the dormant `widgets[]` question stays unopened). Fully
propagated same day (schema `bindings.slots` + composite notes; flow T12 slot-filling sub-flow + T15/T19/T20
clauses + update log). The **completion run** then authored `c-tabs` (binds only r7; two value-shaped labels
"Chores"/"Groceries" + two component-shaped ordered-pair panels; derived `origin:"inlay"`), moved the four
slotted children out of `v-hub`'s top level (final `[c-heading, c-tabs]`), emitted
`20-tabbed-home-hub.appspec.json` (1 answer · 7 reqs · 2 data types · 0 methods · 6 components · 1 view) with
**no new Red**, and entered coverage: the new **`composite:slot-contract`** axis opened + ticked, and
**`req:realization-implicit`** ticked (r6 — the DQ-47 mark's first honest claim, clearing the matrix's last
debt). An accordion sibling would run Green over the same vocabulary (the #12/#13 pattern). _(Also this
session: three feedback memories saved — plain-language questions strengthened, no question dialogs, mark
design fiction as fiction.)_

**2026-07-03 — the first full consistency audit ran and closed clean: DQ-45–48 + a mechanical batch
ratified and propagated; OQ8 (composite components) opened; #20 co-specified (tabs) AND run the same day — blocked as designed on **DQ-49** (the composite slot contract), next action = ratify it.** With the frontier
clear after DQ-44 (below), three parallel read-only audit passes checked schema⇄decisions, flow⇄schema, and
the 16 emitted AppSpecs⇄schema. The verdict: no construct drift anywhere, but real seams — all resolved
in-session. **DQ-45**: `componentType` gains `forward-back`/`direct` (the audit's sharpest find — #12/#13 had
emitted values outside the closed set), with a must-match rule against `navControlType`. **DQ-46**: the
exactly-one realization rule affirmed — a label over a data component is its own small `show` content
component; #1/#2 and the schema's inline example re-authored (c1's heading → new c4 component). **DQ-47**: the
generation gate — every requirement must be bound, removed, or explicitly marked
`requirements[].realization:"implicit"` (new slot + flow step T19) before generating; #1/#2's formerly-unbound
r2 ("keep multiple named lists" — nothing wrote a `List`) fixed by binding, a new add-list form. **DQ-48**: the
flow-completion batch — the audit's three "construct with no producing template" gaps closed flow-only: new
**T20 view formation** (grounded in the inherited ViewsPanel; default one-view-holds-everything), T6's
already-on-network branch (elicits `existing-lexicon` + NSID), T1 app metadata, and T19 extended to unplaced
components (one gate, not two). Plus a **mechanical batch**: three stale sentences fixed, the origin-derivation
wording aligned to uniform practice, and an **absent = empty** emission convention (six documents normalized).
**The matrix now carries exactly one open debt** — `req:realization-implicit`, authored-ahead and awaiting an
honest claim. The session also opened **OQ8 — composite components** (a component combining other components
and supplied values via a declared slot contract; user-proposed) with **#20** as its forcing example. Later the
same session #20 was **co-specified (a TABS composite over the #1/#2 checklist machinery — chosen over
header+list and a behavioral hybrid; one composite, not tabs+accordion) and run**: full Green prefix (1 answer
· 7 reqs · 2 data types · 5 components · 1 view), **r6 exercised the DQ-47 `realization:"implicit"` mark Green**
(the open debt's first honest claim — its tick lands on completion), and the run **blocked at T15/T12 exactly
as designed, queueing DQ-49** — the composite slot-contract construct (binding shape, definition resolution,
slot arity, tree bookkeeping, requirement linkage, value-slots vs. DQ-46). **#20 is `blocked`; DQ-49 awaits
ratification — the next action.**

**2026-07-03 — DQ-44 ratified as a BOUNDARY RULING; #19 retired `out-of-scope`; OQ7 fully resolved;
the frontier is clear.** #19 (event watch with notifications) ran 2026-07-01, built its full Green prefix (1
answer · 2 reqs · 2 data types · 0 methods · 2 components · 1 view — the watch criteria and alert history are
ordinary owned data), and blocked at requirement typing (T3) exactly as designed: the standing background watch
and the out-of-UI notification fit no cell of the closed-top four. **DQ-44 resolved it as a boundary, not a
construct** (`decisions.md` 2026-07-03): the newly ratified **client-realizable-floor test** — a construct is in
scope only if some honest realization works with nothing but the generated (static, client-side) app open in a
browser. A standing watch is *spontaneous* (nothing calls it; when no tab is open nothing can run; delivery
needs a push channel) — no floor — unlike appview/computed methods, which are *called* by an open client and
pass (so #6/#9 are untouched). The requirement set **stays closed at four**, its in-session/on-screen scope now
stated in the schema; open-tab alerting explicitly parked out; the in-scope maximum is the on-open check (plain
`read` freshness / `origin.refresh`). #19 becomes the **T0 fit framing's second canonical example** (the data
fits; the app's reason for existing has no floor); the recorded door is a future `servedBy`-shaped watcher
service by DID. No AppSpec, **no coverage axis — the matrix stays at zero debt. No decision is queued; no
example is runnable or blocked; next work is user-directed.**

**2026-06-28 — OQ7 reopened; #17 complete (DQ-41); #18 re-scoped to fold in conflict review.** With the
matrix at zero debt after #16, the user **reopened OQ7** and co-specified three forcing examples for its
remaining slivers (#17 per-record provenance → #18 refresh/re-sync → #19 subscriptions/notifications), each a
clean one-factor delta over an existing example and each expected to **block on Red by design** (the #16
first-run posture — none authored-ahead). **#17 (forked recipe with attribution)** ran 2026-06-27, blocked on
**DQ-41**, which ratified (Option A) **per-record provenance**: a non-manual origin marks
`origin.provenance:"per-record"`, auto-adding a **reserved `provenance`-kind field** (composite
`{sourceUri:<at-uri>, author:<did>}`) — the write-side identity analog of `mergeIdentity:"system-id"` (#2),
per-record optional, general to all non-manual kinds. Fully propagated (schema `origin.provenance` facet + the
`provenance` field kind; flow T17 provenance follow-up); completion run emitted
`17-recipe-fork-attribution.appspec.json` and opened the **per-record provenance / fork attribution** axis.
**#18 (re-syncing seeded calendar with conflict review)** first ran 2026-06-28 (minimal scope) and blocked on the
re-sync-core **DQ-42**; a clarification — a locally-edited event also changed at the source ⇒ whole-record
`keep-user-edit` silently drops the remote change — led the user to **enrich the requirement with a field-level
conflict-review flow and fold it into #18**. The enriched re-run built the full Green prefix (including the
authored-ahead **DQ-43** conflict-review constructs — a **`record-snapshot`** field type + a **reconcile-`form`**
resolver) and blocked **once**, on the re-sync core **DQ-42**, exactly as designed. **DQ-42 ratified 2026-06-28**
with three rulings: recurrence = `origin.refresh?: "once" | "recurring"` (default `once`); **dedup implicit** on
the reserved `_source` provenance field (no `syncKey` slot); edit-precedence = three-valued `origin.onConflict?`
(`keep-user-edit`/`prefer-source`/`ask-user`) enforced **per-record** (auto-adds a reserved `_userEdited` field so
only user-edited records are protected; untouched ones update silently) — all on `origin`, general across
non-manual kinds. Fully propagated (schema + flow T17/T18/T12); the **completion run emitted
`18-calendar-resync.appspec.json`** and opened the **`origin-resync:recurring`** + **`conflict-review`** axes.
**#18 is `complete`.** Two of OQ7's three reopener slivers are now closed (per-record provenance #17; refresh/
re-sync + conflict review #18). **The immediate next action is to run #19 — event watch with notifications**
(`examples/apps/19-event-watch-notify.md`, `pre-spec`), OQ7's third and last sliver and its original question —
a standing background subscription + an out-of-UI notification, the deepest move (may reach the closed-top
requirement set); prospective **DQ-44**, expected to block on Red by design. _(A `feedback` memory was also saved
this session: ask the user questions in plain English — no jargon/arrows, gloss any referenced item.)_

**2026-06-26 — #16 complete; DQ-40 ratified; write-side `derivesFrom` (origin-corpus) added.** The
first **run-surfaced** decision since DQ-29 (DQ-38/39 were design-discussion-surfaced). Post-slate forcing
example **#16 (notes-to-flashcards)** isolated the `derivesFrom`-on-origin sliver #14's prompt-only run had
left open: a `generated` origin whose records are produced **from the user's own `Note` collection** (`dt-card`
generated **from** `dt-note`) rather than a runtime topic. It ran the **#6/#8/#9 first-run posture** — full
Green prefix, then **blocked at T17 on one Red (DQ-40)**: the `origin` sub-object had no slot to record that the
generation reads an owned data type (and #16 has *no* runtime prompt, so the corpus was the *only* generation
input — without a slot it would be nowhere in the spec). **DQ-40 ratified (Option A):** a non-manual origin
declares its corpus with **`origin.derivesFrom?: [dataTypeId]`** — the **write-side analog of
`methods[].derivesFrom`** (DQ-28, #9): a static, type-level corpus declaration, no `parameterizes` edge,
distinct from the runtime prompt/`input` (out of scope) and from per-record provenance (OQ7, still deferred);
placed **on `origin`** (the corpus is intrinsic to that origin — DQ-31) and authored **general** to all
non-manual kinds (#16 exercises `generated`). Options B (type-level slot), C (per-record `reference` — wrong
semantics), D (omit — loses the structural edge) rejected. Fully propagated (`schema/v0.md`
`origin.derivesFrom?`, `wizard-flow.md` T17 corpus follow-up, `decisions.md`, `open-questions.md` OQ7 sliver).
The completion run authored `dt-card.origin.derivesFrom = ["dt-note"]`, emitted
`16-notes-to-flashcards.appspec.json` (1 answer · 4 reqs · 2 data types · 0 methods · 4 components · 1 view),
and opened + ticked a new **origin-corpus / write-side `derivesFrom`** coverage value (A8-adjacent). All three
honesty lines held (corpus on the origin not a `served:"computed"` method; corpus-node ≠ runtime prompt;
type-level not per-record). With the axis opened **and** filled in one cycle, the matrix again carries **no
residual debt** — nothing in the queue is runnable. _(OQ7's remaining slivers — per-record provenance /
attribution / refresh / re-sync — stay deferred.)_

**2026-06-26 (later) — #14 + #15 complete; A8's open bottom is closed; no new Red.** The two post-slate
forcing examples ran fully Green over the already-propagated DQ-38 vocabulary (the #13 posture — no decision
forced, none queued), each the #8 single-writer owned-editable base plus exactly one new origin factor. **#14**
(AI flashcard deck) ticks **`origin:generated`** — `dt-card.origin = {kind:"generated", source:{name:"AI
flashcard generator"}}` (`ref` absent ⇒ first-party built-in generator), `c-generate` realized
`componentType:"open"` (the #3 generate-trigger pattern), prompt-only so `derivesFrom`-on-origin stays
deferred. **#15** (community cookbook) ticks **`origin:community`** — `dt-recipe.origin = {kind:"community",
source:{name:"community recipes"}}` (`ref` absent — the `kind` carries the distinctness), `c-community-import`
realized `componentType:"open"` (the fork-picker). Both authored 1 answer · 3 reqs · 1 data type · **0
methods** · 3 components · 1 view, emitted self-contained AppSpecs, entered coverage. All honesty lines held:
generated/community are owned/editable (empty `methods[]`, no `served:"computed"`/`served:"appview"`), distinct
from each other and from `seeded`, and browse = a fork picker, not a standing `read-appview`. **With both,
every A8 origin value (`manual`/`seeded`/`generated`/`community`) is exercised and the matrix carries no
residual debt.** No schema/flow shape change (the vocabulary was authored-ahead in DQ-38).

**2026-06-26 — A8 open bottom opened (DQ-38) + T0 fit framing (DQ-39); #14/#15 co-specced run-ready.** Co-speccing
two new forcing examples for A8's last residual closed both open-bottom data-origin values. **DQ-38** opens
`origin.kind` from the fixed `"seeded"` to **`seeded | generated | community`**, reusing the `source:{name, ref?}`
sub-object unchanged — the materialized-into-owned siblings of `served:"computed"` / `served:"appview"` (as
`seeded` is of `read-appview`): **`generated`** = engine-as-source (`source.ref` = engine DID; absent ⇒
first-party generator), **`community`** = others' public records forked into an owned editable collection
(distinct `kind`; the data analog of the `inlay` register), kept distinct from `appview` (owned/editable, not
live-aggregated). Per-record provenance/attribution stays OQ7. Fully propagated (schema/v0.md + wizard-flow.md
T17). **DQ-39** adds **T0 — Fit framing**: a non-blocking front-of-flow preamble (no schema, no node) stating
the Wizard builds the **PDS-data layer** (*what* data + *how* it's viewed/interacted) — the app-level statement
of the meta-pattern — and handing the creator a **spine vs. side-organ** fit test (the graphics-heavy-game-
with-high-scores being the canonical poor fit). **#14 (AI flashcard deck → `generated`, prompt-only)** and
**#15 (community cookbook → `community`)** were co-specced `pre-spec`/run-ready, each isolating one new factor
over the #8 base; both then ran fully Green (see the completion entry above). The `derivesFrom`-on-origin
question (generation reading PDS data as input) is deliberately deferred — #14 stays prompt-only — awaiting a
future forcing example.

**2026-06-24 — #12 + #13 complete; the chrome nav family is fully exercised; no new Red.** Two post-slate
forcing examples closed the two chrome nav subtypes DQ-37 left authored-ahead. **#12** (guided walkthrough /
slideshow) exercises **`forward-back`** — a dataless four-step `show` sequence (`navControlType:"forward-back"`,
`pageOrder:[v-step1..v-step4]`, `landingViewId:"v-step1"`). **#13** (product landing microsite) exercises
**`direct`** — a dataless three-page site joined by an **asymmetric** authored link set
(`navControlType:"direct"`, `links`: Home→{Features,Pricing}, Features→{Pricing,Home}, Pricing→{Home}). Both
ran **fully Green** (the #10 posture over an authored-ahead vocabulary — no decision was forced, none queued),
each isolating exactly one nav subtype over #4's dataless `show` base. Both honesty lines held (chrome vs.
drill-down: no data ⇒ fixed authored edges, no `parameterizes`; and for #13, direct vs. menu: the link graph
is asymmetric/contextual, not a uniform bar). With **menu (#11) / forward-back (#12) / direct (#13)** all
exercised, the nav family is complete down to every sub-axis and the coverage matrix carries no residual debt.
Self-contained `12-guided-walkthrough.appspec.json` + `13-landing-cross-links.appspec.json` emitted. No
schema/flow shape change (the vocabulary was already authored-ahead).

**2026-06-23 — #11 complete; chrome `view:multi-nav` covered; DQ-37 ratified (chrome nav config).** The
multi-page personal site (Home/About/Links + a fixed menu) — deliberately #4 + exactly one factor (chrome
nav over multiple views) — ran its Green dataless prefix and blocked, as designed, on the chrome nav config
shape (the slot `schema/v0.md` had deferred "until a chrome-nav example runs"). **DQ-37** ratified that shape:
a per-subtype `bindings.nav` object on the nav component, discriminated by `navControlType` ∈ closed
`menu | forward-back | direct` (Option D) — the `menu` branch carries `items:[{viewId,label?}]` +
`landingViewId` + `menuVisibleOn?`. Two sub-rulings: a chrome **`direct`** link is its own `nav.links[]`
construct, kept **distinct from `parameterizes`** (chrome = fixed/no-parameter; drill-down = data-determined);
and the **whole three-branch vocabulary was ratified now** even though #11 exercises only `menu` (so the
builder walk-through is designable), leaving forward-back/direct **authored-ahead**. App-shell-singleton
encoding (Option C) was rejected to keep nav on the component layer (DQ-6/DQ-7). The completion run realized
`c-nav` (`navControlType:"menu"`, three items, landing `v-home`), emitted
`examples/apps/11-personal-site.appspec.json` (1 answer · 3 `show` reqs · 0 data types · 4 components · 3
views), and ticked **chrome `view:multi-nav`** — the slate's last open display axis. P4 now carries no
deferred sub-slot.

**2026-06-23 — #10 complete; `view:multi` covered, no new Red.** The audience-split profile ran fully
Green over its pre-cleared framework questions (DQ-34, DQ-36). Final graph: 2 answers · 2 requirements
(r1 `do-data` edit, r2 `read` display) · 1 data type (`dt-profile`, `single-writer` singleton) · 0
methods · 2 components (`c-profile-display` reused across both views, `c-profile-edit`) · 2 views
(`v-owner` = display+edit, `v-public` = display), **no nav edge between them**. Ticks **`view:multi`**
(first exercise — the honest no-nav multi-view case, split by viewer identity per DQ-36, no
`parameterizes` edge). AppSpec at `examples/apps/10-audience-split-profile.appspec.json`. At the time this
left **chrome `view:multi-nav`** as the last debt — closed later the same day by #11 (above).

**2026-06-22 — DQ-36: a view's audience (owner-view vs visitor-view) is implied, not declared**
(`decisions.md` 2026-06-22). Pre-clearing #10 (audience-split profile) raised: how does the spec say one
view is for the owner and another for visitors? Resolution — **no new construct**. `dt-profile` is
`single-writer`, so a `do-data` write component is inherently owner-only; a view holding it *is* the
owner-view, a read-only view is public, and the runtime routes the right view to the right viewer
(meta-pattern). So an audience-split `view:multi` needs zero new schema (a per-view `audience`/`visibility`
field was rejected as redundant with topology). Boundary: holds when views differ only by write
affordances over shared publicly-readable data (= #10); owner-only *readable* private fields stay a
separate, unforced question. **#10 now runs fully Green** — both its framework questions (DQ-34, DQ-36)
are pre-cleared.

**2026-06-22 — DQ-26 re-resolved: a computed engine is a callable service referenced by DID (`servedBy`),
not a fetched "community template"** (`decisions.md` 2026-06-22). The engine-location DQ-35 deferred the
day before, re-reviewed from first principles. The old `origin:"community-template"` + `provenance` model
used the **wrong analogy** — Inlay (fetch an artifact and run it), which works for a component (data the
renderer executes) but not for an engine (running code; can't fetch-and-run, and an NSID names only a
contract). The right analogy is the **appview**: a `served` method is *called*, not executed in the
document. So a computed engine is a **callable service**, and ATProto's native pattern for third-party
server-side logic is a **service addressed by DID** (feed generators, labelers, appviews). Resolution:
**drop `methods[].origin`/`provenance`; add `methods[].servedBy?:<DID>`** (absent ⇒ the app's own
appview/engine = first-party; present ⇒ a referenced external service — resolve DID → endpoint → call
`xrpc/{nsid}`). The **DID is the provenance**; `servedBy` is **DID-only** (a bare URL is deploy config
behind a first-party engine — portability/verifiability/lexicon-reuse are why a DID earns in-spec status).
Two builder-experience stances bound the generator: **every computed method ships a runnable default** (so
generation always yields a working app — a custom engine is swapped in later, never a prerequisite) and
**picking a published engine is the foregrounded no-code path** (custom = a scaffolded stub + one config
value; only the algorithm is the builder's to write). #9's `m-get-recommendations` reframed to
`served:"computed"` + `servedBy:<DID>`; OQ5's engine-location half re-closed. Supersedes DQ-26's
2026-06-13 part (b); part (a) (`served:"computed"` marker) stands.

**2026-06-21 — origin collapsed to `{first-party, inlay}` (DQ-35); `view:multi` ratified legal (DQ-34);
#7 reframed; #10 queued; DQ-26 deferred** (`decisions.md` 2026-06-21). Co-speccing a coverage-debt app
for the last display axes surfaced two framework questions, settled up-front. **DQ-34** — `view:multi`
(≥2 views, no nav modeled between them) is a **legal terminal spec state**; nav is an optional overlay,
not a completeness requirement (honesty catch: a view that must identify *which* entity is a drill-down,
not no-nav). **DQ-35** — the `origin:inlay` vs `origin:community-template` split was a **phantom**: both
are realized by the one `inlayComponentRef` slot, so origin **collapses to `{first-party, inlay}`** and
the component `provenance` slot (DQ-33) is **removed**. A "community template" *is* an Inlay component;
the real answer to community-authored components is DQ-7's already-ratified **two-register model** (open
`inlayComponentRef` register + curated `componentType` register + promotion pathway) — no third shape.
**Ripples:** **DQ-33's provenance half retracted** (its streak-internal half stands); **#7 re-ticks
`origin:inlay`** on its streak-calendars (no provenance) — closing the `origin:inlay` debt. **DQ-26
deferred** — its method-side `origin:"community-template"`/`provenance` (#9's engine) is a different
problem (no Inlay open-register for server-side logic), left untouched but flagged for separate review.
**#10 (audience-split profile)** is queued to force the remaining **`view:multi`** (owner-view vs
visitor-view of one profile, split by viewer identity, no nav edge); it runs on DQ-34, with its one
audience-gating question resolved the next day by **DQ-36** (see above) — so #10 runs fully Green.
Grounded against the existing wizard but decided on the redesign's own merits (the wizard's scoping is not
a ceiling).

**2026-06-16 — #7 complete; DQ-1 (narrow) + DQ-33 ratified, A3 open question closed** (`decisions.md`
2026-06-16). _(NB: DQ-33's provenance half was later superseded by the 2026-06-21 DQ-35 collapse — see
above; #7's components are now `origin:inlay`, no provenance.)_ #7 (habit tracker) was the last `pre-spec`
app, gated on the **overload split (DQ-1)**.
With #8/#9 complete, the split resolved to **NARROW**: #9 already covers `card:req-fanin` + the
committed combo `origin:community-template + card:req-fanin`, and #8 covers `card:req-fanout`, so #7
sheds the cramming and isolates its genuine job — **community-template provenance on a *display*
component** + the **A3** template-definition question. The run then blocked on that A3 wall (**DQ-33**),
which ratified as: a community-template **display** component stores **NSID-thin resolved-instance +
`provenance` `{templateNsid, version, params}`** — the template *definition* is **not** inlined; it
resolves from the NSID at authoring (the **DQ-19 parallel**; inline + pinned-snapshot rejected). The
entangled streak derivation is **component-internal** — a `read` component deriving a local single-user
count over its own bound `CheckIn`s needs **no method, `served` unset** (the meta-pattern; DQ-26's
`served:"computed"` is server-side/cross-repo only). This **closes the A3 open question** in full
(engine half = #9/DQ-26, display half = #7/DQ-33). The completion run authored the full graph (4 answers
· 5 reqs · 2 data types · 5 components — two `community-template` streak instances + the reused
`c-header` · 2 views), emitted no new Red, and entered coverage: **`origin:community-template` on a
display component** (first) + **`card:component-reuse`** (first). **Coverage correction (same session,
user-ratified):** #7's per-habit view was first modeled "no-nav" to claim **`view:multi`**, but a
per-habit view must identify *which* habit — the only coherent mechanism is the `parameterizes`
view-target selection, which is **`view:multi-nav` (drill-down)**, already covered. So `view:multi` is
**not** exercised by #7 and returns to debt; the lesson (a "two views, no nav" claim is honest only when
the second view is genuinely self-identifying) is logged in `decisions.md`.

**2026-06-14/15 — #8 complete; DQ-30/31/32 ratified, A8 data-origin axis opened** (`decisions.md`
2026-06-14). #8 (IRL-interests calendar) — the data-origin / heterogeneous-display example — blocked on
three Reds on its first run (2026-06-13); all three ratified 2026-06-14, and the completion run
(2026-06-15) authored the full graph with **no new Red**. **DQ-31** — heterogeneous display is a
**component-level union render**: a component binds a **closed member set** of distinct data types and
renders them by a **declared shared facet** (`bindings.union {memberTypeIds, renderBy:"date"}`), with a
generic **catch-all member** as the open-ended relief valve — not B (flatten to one discriminated type)
nor C (a type interface, which has no ATProto counterpart). A display-time merge, distinct from
appview/computed. **DQ-30** — data origin is a per-type **`origin` sub-object** (`{kind:"seeded",
source:{name, ref?}}`, **absent ⇒ manual**, the unmarked default), modeled via an **agreed co-spec
extension** (one external source seeds editable `Event`s alongside manual entry). Opens the **A8
data-origin axis** (`manual`/`seeded`), advances OQ6 (ai/community future; re-sync → OQ7), and
**discharges #9's deferred DQ-27**; new flow step **T17**. **DQ-32** — "customizable" needs **no settings
construct**: persisted preferences are ordinary single-writer **singleton** data (the slate's first
`singleton`), and ephemeral customization is out of declarative scope. The **completion run (2026-06-15)**
authored the full graph (4 answers · 5 reqs · 7 data types · 0 methods · 8 components · 1 view), emitted
`08-interests-calendar.appspec.json`, and entered coverage — four firsts (**`display:union`**,
**`origin:seeded`/A8**, **`cardinality:"singleton"`**, **`card:req-fanout`**) — **#8 is `complete`**, no
new Red. `view:multi-nav` chrome left as debt (`view:single`).

**2026-06-13 — #9 capstone complete; DQ-25..29 ratified, OQ5 closed** (`decisions.md` 2026-06-13).
The capstone's first run composed #5 (live read-appview Bluesky follows) + #6 (owned appview ratings
aggregation) cleanly at the seam, then surfaced five entangled Reds in the genuinely-new computed/
identity layer. All five ratified this session: **DQ-25** — media identity is a **hybrid,
kind-discriminated** model: an owned `Media {kind, title, externalId}` plus a new **`external-id`**
field kind (`{authority, value}`, authority-agnostic — the framework names no catalog; #9 supplies
TMDB/ISBN/MusicBrainz), federating identity to external catalogs (a conscious canonical-aggregator-moat
crossing). **DQ-26** — a computed derivation is marked **`served:"computed"`** (distinct from `appview`
aggregation; does not tick `topology:appview`), and its **engine location** lives on the *method*
(`origin`/`provenance` lifted onto computed methods); #9's recommender is a **community computed
component** — **closing OQ5** and feeding #7's DQ-1. **DQ-27** — the follow list is a **live**
read-appview read (the seed-into-owned/OQ6 facet **deferred to #8**). **DQ-28** — a multi-corpus
computed method declares **`derivesFrom:[dataTypeId]`** (a static corpus declaration, distinct from the
`input` parameter, no edge). **DQ-29** — the media-selection affordances (rate-flow kind-picker→catalog;
read-flow search→drill-down) resolved by an **agreed co-spec extension** (the DQ-24 precedent). The
**completion run (2026-06-13)** authored the full graph (3 answers · 7 reqs · 3 data types · 2 methods ·
6 components · 2 views), emitted `09-media-ratings.appspec.json`, and entered coverage (**`served:
"computed"`**, **`origin:community-template`**, the **`external-id`** field kind — all firsts; read-
appview + appview + single-writer together) — **#9 is `complete`**, no new Red. `card:component-reuse`
+ `view:multi-nav` chrome left as debt.

**2026-06-08 — #6 appview cluster ratified (DQ-21..24)** (`decisions.md` 2026-06-08). #6's first run
blocked on four entangled Reds; all four ratified together. **Owned appview aggregation is read-side
infra, marked per-query** (`methods[].served:"appview"`) — *not* a per-type topology (DQ-21; owned
`appview` dropped from the topology enum; aggregated records are `single-writer`). A shared entity is
**owned data referenced cross-repo** (DQ-22: a `Place` type, AT-URI reference, no system-id — the
slate's first cross-repo ref). **P7 resolved** (DQ-23): a read **binds the method**
(`bindings.methodIds`), the query gains an `input` slot, and `parameterizes` carries the runtime
parameter. A **co-spec extension** (DQ-24) names the place-selection affordance, so #6 exercises
**both** `parameterizes` species (drill-down + the previously-unexercised in-place input→read). New
flow step **T16** authors appview query methods. The **completion run (2026-06-08)** then authored
the full graph (4 answers · 7 reqs · 2 data types · 2 appview methods · 5 components · 2 views) over
the ratified cluster + the co-spec extension, emitted `06-reviews-board.appspec.json`, and entered
coverage (**`topology:appview`** first; both `parameterizes` species) — **#6 is `complete`**, no new
Red.

**2026-06-07 — #5 revisited: component grouping + the parameter edge** (`decisions.md` 2026-06-07).
Re-opening #5's picker/feed relationship exposed that the flow had **no component-formation step** —
its two components fell out of a silent one-per-requirement default. Two fixes: a new flow step **T15**
groups requirements into components by the **consumer-cardinality criterion** (a single-consumer input
with no purpose of its own folds into the read it drives); and drill-down's `opensView` is generalized
into the **`parameterizes`** edge (view-target = drill-down, read-component-target = in-place
input→read), **superseding DQ-20(b)**'s "app-level wiring." #5 re-authored to **one integrated
component** under the default; the parameter edge ships documented-but-unexercised (debt → #6).

**2026-05-31 — Four-category requirement-type refactor** (`decisions.md` 2026-05-31). The
inherited `know`/`do` set is replaced by `show` / `do-ui` / `do-data` / `read` — the four-way
factoring of actor × substrate, with navigation as view-level structure (DQ-6) and design
extruded from the model. Resolves OQ2, OQ3, the canonical-doc A1 question; promotes DQ-14;
closes DQ-17's classification side. Completed examples are re-classified mechanically; #3's
partial graph re-types and unblocks DQ-14's branch. Design decisions live in
`notes/decisions.md`; OQ1–OQ7 and the flow OQs in `notes/open-questions.md`.
