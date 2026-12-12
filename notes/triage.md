# Triage list

Bugs and features found while using the website (https://starting.place) and the apps it
builds. This is the one ordered list of what to do next; `notes/roadmap.md` holds bigger
ideas, unordered, and points here for any item that has a row. One row per item. Priority:
**1** (being worked on or next up), **2**, **3**, **back burner** (only if it turns into a
real problem). The user sets priorities; Claude proposes them. Remove a row once it
is done and recorded where it belongs.

## Bugs

| # | Description | Priority | Status |
|---|---|---|---|
| B3 | The Deploy button stays clickable while a deploy runs, so a double click can start two deploys of the same app, which can leave it half old and half new until the next deploy. Fix: lock the button while it runs. | 2 | open |
| B7 | A search box and a filter can't narrow the same component, though build-log entry 67 says a list can have both. The filter adds a setting to the component it narrows; after that, a search box linked to the same component counts as unfinished ("…does not say yet which of that component's inputs the item fills"), and the app won't build. Found 2026-12-10 opening a calendar test file on staging. On 2026-12-11 the wizard's own cards gave the same result in a run of its engine: linking the filter to a calendar after a search box was already linked to it leaves the search box unfinished. Affects lists, tables, galleries, checklists and calendars. Fixed on staging 2026-12-11 (build-log entry 70). | 2 (proposed) | to test on staging |
| B8 | A published data type's choice fields come back as plain text when it is opened again or reused, so a filter can't be added for them (the Filter button says "needs a choice field"). The wizard publishes a choice field as text with suggested values, and reading a type back treats suggested values as an open set and drops them (marked unsure in the code). Found 2026-12-11 with planner.appspec.json, which reuses the user's own published plan type. | 2 (proposed) | open |
| B9 | When three or more requirements use the same data type, the card "Should “a”, “b” and “c” share one component?" offers only "One each" or "One component for all three", so a person who wants two to share a piece and the third on its own is stuck. Use cases: a checklist that adds and checks items, with a separate page for one item; in the planner test, a form that adds or shows one plan, with the calendar separate. The ruling (build-log entry 28) was made with two requirements in mind; the engine already takes any grouping, so only the card lacks the choice. Possible fix: a third choice, "Some together", where the person sorts them into pieces (the user, 2026-12-11). | 2 (proposed) | open |
| B10 | Deleting an app from the dashboard leaves its deployed site running and its address held, so a new app with the same name can't deploy ("Another of your apps already uses this name"). The ruling (ui-spec § 1 item 13 point 5) says deleting stops the address serving, but the server has no way to remove a deployed app. Found 2026-12-11 on staging: "Plans" deleted, a new "Plans" refused. Related: B5. | 2 (proposed) | open |
| B4 | A list or table can be given a data type a person keeps only one of. Proposed: don't offer list or table for those. | 3 | open |
| B5 | A renamed app keeps its old address and blocks that name. | 3 | open |
| B6 | Nothing on the server stops two deploys of the same app at once (two tabs). B3 covers the double click. | back burner | open |

## Features

| # | Description | Priority | Status |
|---|---|---|---|
| F1 | More built-in components, so built apps show fewer placeholders. Ruled (build-log entry 63): image (with gallery, fixing B2), search box, filter, calendar, in that order; media player and timer wait. Image and gallery built (entry 64); search box built (entry 66); filter live (entry 67); calendar live (entry 68). | 1 | done 2026-12-10; media player and timer still wait |
| F3 | Show records from a known set of people (a list of accounts, or accounts named in a record): the app reads each person's storage directly, no outside service needed. Today it shows a placeholder. | 2 | open |
| F4 | Combining components: a form that edits a combination of records, a list mixing several record types, an Inlay component that holds other Inlay components. Related: roadmap C5 (pluggable components). | 2 | open |
| F5 | Every new data type gets a created date and time, filled in when a record is saved, not asked about. It shows in the type's field list from the start, locked, like the old builder's "System" field (the user, 2026-12-04). | 1 | done and deployed 2026-12-04 (build-log entry 62) |
| F6 | Show records from anyone on the network. Needs an appview (an outside one, or one we run). Candidate: HappyView, open source; findings and trial results in `notes/happyview.md`. | 1 | trial done; next: try HappyProto |
| F7 | Stage 5, the personal page (roadmap C11; `notes/stage5-brief.md`): its eight open questions get answers first. | 3 | open |
| F8 | Confirm why Inlay components still work while inlay.at is down (likely: the components are records on their authors' accounts, not on the site). | 3 | open |
| F10 | A theme picker for built apps, offering only daisyUI themes that pass a contrast check (cupcake's links and checkboxes are too pale). | 2 | open |
| F11 | The question "Which field of the <record> lists the people?" (asked when a list's records come from people the app keeps a list of) offers every field of the record, any kind, so dates and plain text are offered. Decide what kind of field can hold a list of people, then offer only those. Related: F3. | 3 | open |
| F12 | Built apps' sign-in box suggests handles as you type, like the wizard's (build-log entry 48): handles this browser signed in with, then matches from Bluesky's public handle search. Each app keeps its own list, since each lives on its own address. | 3 | open |
| F15 | A staging copy of the website, so changes are tested live before they reach starting.place; ruled in build-log entry 69. Set up 2026-12-09: staging.starting.place behind an email code, test apps at `--stg` addresses. First test passed 2026-12-09: the grocery list example generated, published, deployed to its `--stg` address, signed in and saved a record. | 1 | done |
| F16 | Working backward from a component: a person who adds a component by hand on the map has no clear way to then connect it to a new requirement or a new data type. The wizard's questions only run forward (answer, then requirement, then data, then component), so starting from the component leaves them stuck (the user, 2026-12-11). Needs a clear path from a component to making the requirement and data type it serves. | 2 (proposed) | open |

Decided, not to build: a component made from the person's own description stays a
placeholder; building it needs AI, so it serves developers who will finish the app
themselves.

## Wizard cards: wording and help

| # | Description | Priority | Status |
|---|---|---|---|
| F13 | When one answer splits into two pieces (something the app shows, something the person does), the wizard asks on two cards for each piece's words, each showing the whole answer to trim, without saying what the other piece is; confusing (the user, testing the filter, 2026-12-06). Proposed: one card showing the answer once, with two short empty boxes, "What does the app show?" and "What does the person do?", each with an example, and a line saying the words name the two pieces on the map. No guessing at the words: that would need AI. | 3 | open |
| F14 | More help on every question card: a question-mark button that opens help for the card being answered, with ways to get more, such as examples or a longer explanation (for instance, "every requirement becomes a component shown on a page of your app: what is that component for?"). | 2 | open |
| F17 | The card "Does this involve information the app saves, such as things added, looked up, changed or removed?" misleads for a control such as a filter or search box: the records it narrows were saved earlier, so "yes" looks right, but the card means whether the action itself saves or changes anything, and the answer for a filter is "no" (the user, 2026-12-11). A person who answers "yes" attaches a data type, and the first sign of the mistake comes later: the Search box and Filter tiles are grayed out with "for a piece that shows no data", which says neither why nor which answer to change. Needs clearer wording on the card itself; F14's help button would not catch it, as the person does not know they misread. | 2 (proposed) | open |
