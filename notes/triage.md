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
| B4 | A list or table can be given a data type a person keeps only one of. Proposed: don't offer list or table for those. | 3 | open |
| B5 | A renamed app keeps its old address and blocks that name. | 3 | open |
| B6 | Nothing on the server stops two deploys of the same app at once (two tabs). B3 covers the double click. | back burner | open |

## Features

| # | Description | Priority | Status |
|---|---|---|---|
| F1 | More built-in components, so built apps show fewer placeholders. Ruled (build-log entry 63): image (with gallery, fixing B2), search box, filter, calendar, in that order; media player and timer wait. Image and gallery built (entry 64); search box built (entry 66); filter built (entry 67); calendar next. | 1 | open |
| F3 | Show records from a known set of people (a list of accounts, or accounts named in a record): the app reads each person's storage directly, no outside service needed. Today it shows a placeholder. | 2 | open |
| F4 | Combining components: a form that edits a combination of records, a list mixing several record types, an Inlay component that holds other Inlay components. Related: roadmap C5 (pluggable components). | 2 | open |
| F5 | Every new data type gets a created date and time, filled in when a record is saved, not asked about. It shows in the type's field list from the start, locked, like the old builder's "System" field (the user, 2026-12-04). | 1 | done and deployed 2026-12-04 (build-log entry 62) |
| F6 | Show records from anyone on the network. Needs an appview (an outside one, or one we run). Candidate: HappyView, open source; findings and trial results in `notes/happyview.md`. | 1 | trial done; next: try HappyProto |
| F7 | Stage 5, the personal page (roadmap C11; `notes/stage5-brief.md`): its eight open questions get answers first. | 3 | open |
| F8 | Confirm why Inlay components still work while inlay.at is down (likely: the components are records on their authors' accounts, not on the site). | 3 | open |
| F10 | A theme picker for built apps, offering only daisyUI themes that pass a contrast check (cupcake's links and checkboxes are too pale). | 2 | open |
| F11 | The question "Which field of the <record> lists the people?" (asked when a list's records come from people the app keeps a list of) offers every field of the record, any kind, so dates and plain text are offered. Decide what kind of field can hold a list of people, then offer only those. Related: F3. | 3 | open |
| F12 | Built apps' sign-in box suggests handles as you type, like the wizard's (build-log entry 48): handles this browser signed in with, then matches from Bluesky's public handle search. Each app keeps its own list, since each lives on its own address. | 3 | open |

Decided, not to build: a component made from the person's own description stays a
placeholder; building it needs AI, so it serves developers who will finish the app
themselves.
