# Triage list

Bugs and features found while using the website (https://starting.place) and the apps it
builds. This is the one ordered list of what to do next; `notes/roadmap.md` holds bigger
ideas, unordered, and points here for any item that has a row. One row per item. Priority:
**now** (being worked on or next up), **next**, **later**, **back burner** (only if it turns
into a real problem). The user sets priorities; Claude proposes them. Remove a row once it
is done and recorded where it belongs.

## Bugs

| # | Description | Priority | Status |
|---|---|---|---|
| B1 | After changing a component's look (say list to table), the components table draws it right, but once dragged into a view it is drawn as its old look. | now | open |
| B2 | In a built app, list and table show a file field's kind as a word ("image") instead of showing the picture. Detail and card show it correctly. | next | open |
| B3 | The Deploy button stays clickable while a deploy runs, so a double click can start two deploys of the same app, which can leave it half old and half new until the next deploy. Fix: lock the button while it runs. | next | open; ships with F9 |
| B4 | A list or table can be given a data type a person keeps only one of. Proposed: don't offer list or table for those. | later | open |
| B5 | A renamed app keeps its old address and blocks that name. | later | open |
| B6 | Nothing on the server stops two deploys of the same app at once (two tabs). B3 covers the double click. | back burner | open |

## Features

| # | Description | Priority | Status |
|---|---|---|---|
| F1 | More built-in components, so built apps show fewer placeholders. Starting with an image component; the full list to be proposed. | now | open |
| F2 | A designed look for built apps instead of near browser defaults (roadmap C1). Lean: daisyUI (a dozen-plus ready themes a person could pick from) if its ready-made stylesheet works without Tailwind's build tools; otherwise Bootstrap. | now | open; daisyUI to be checked |
| F3 | Show records from a known set of people (a list of accounts, or accounts named in a record): the app reads each person's storage directly, no outside service needed. Today it shows a placeholder. | next | open |
| F4 | Combining components: a form that edits a combination of records, a list mixing several record types, an Inlay component that holds other Inlay components. Related: roadmap C5 (pluggable components). | next | open |
| F5 | Every new data type gets a created date and time, filled in when a record is saved, not asked about. | next | proposed, awaiting the user's yes |
| F6 | Show records from anyone on the network. Needs an index service (an outside one, or one we run); choose it first. | later | open |
| F7 | Stage 5, the personal page (roadmap C11; `notes/stage5-brief.md`): its eight open questions get answers first. | later | open |
| F8 | Confirm why Inlay components still work while inlay.at is down (likely: the components are records on their authors' accounts, not on the site). | later | open |
| F9 | The lexicon publishing script takes its password file's location from a setting when run, instead of naming the file in the code. | next | open; ships with B3 |

Decided, not to build: a component made from the person's own description stays a
placeholder; building it needs AI, so it serves developers who will finish the app
themselves.
