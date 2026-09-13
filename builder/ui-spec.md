# Browser UI spec (C4 step 5)

_Started 2026-09-12. Written with the user over several sessions, one topic at a time, before
any task is drafted from it. The task pipeline (`.claude/workflows/run-task.js`) takes over
only once a section is **settled**; nothing here is a task yet._

**Where we are:** topic 1 in progress — starting point agreed 2026-09-12, questions open below.
**Next:** the user confirms the Answers column and the paused/manual modes in `mockups/ui-01-dialog-columns.html` (dialog style, Generate placement and menu side are ruled, round three); then topic-1 round four.

Each section carries a status: `not started` · `in progress` · `settled`. Settled points are
written as plain statements; open points are written as questions.

## 1. What a user sees and does — `in progress`

The screens, the order of questions, how the map and the dialog relate to each other, what a
user can go back and change.

**Starting point (user, 2026-09-12).** Take the builder part of the existing app builder
(everything after the landing page — the sidebar-with-progress layout, which mockup
`3b-sidebar-with-progress.html` matches) and change it toward some combination of the two
flexible-column mockups: `1-flexible-columns.html` (four columns side by side; the active
column is wide, the others shrink to one-line summaries; add/edit forms are inline in the
active column) and `2-columns-with-drawer.html` (four equal columns; add/edit opens a drawer
that slides in from the right). The other mockups are set aside. Possible intermediate step,
usefulness undecided: the existing builder's logic re-hosted on the flexible columns.

**What neither mockup shows yet, and the new design needs:** the dialog stream (questions,
free-text answers, menus — the old builder is form-driven, the new wizard is conversational);
the lines linking related items across columns (the trace chain); the worklist that makes the
flow non-linear; and where free-text answers render (ruled: attached to their requirement,
not a peer column — `decisions.md`, "Node, not necessarily a column").

**Agreed so far (user, 2026-09-12).**

- Two workflows. The default is the *dialog workflow*: the wizard asks, the user answers, the
  columns fill. A user may opt out into a *manual workflow*: the columns with add/edit forms,
  the way the old builder works. Possibly an *advanced* option that edits the AppSpec directly.
  → The manual and advanced workflows are **new**: nothing in `decisions.md` or
  `wizard-flow.md` describes them, and the engine today moves only through dialogs. Open:
  what the engine must expose for direct edits, and whether its what-to-ask-next rules still
  apply while a user edits by hand. Held as an open item, not settled.
- Conversation = the dialogs + the AppSpec. There is no intermediate answer document: answers
  are nodes inside the AppSpec (`answers[]`, ruled 2026-05-17), and a requirement points at the
  answers it came from.
- Dialog workflow: all columns stay equal width; each dialog appears next to the column it
  modifies. Maybe: animate the column update, then open the next dialog.
- Manual workflow: the active column widens (mockup 1) and forms appear either under the items
  in the active column or in a drawer (mockup 2) — one of those two, not yet chosen.
- Columns, leaning: Answers · Requirements · Data · Components · Views. The 2026-05-17 ruling
  deferred "peer column vs attached under the requirement" to this exact mock, with a lean to
  attached; with lines-on-select, a peer column shows the one-answer-to-many-requirements
  fan-out and gives zero-requirement answers a home. **User to confirm.**
- Lines between related items: drawn only for the selected item (click or keyboard-select), in
  both directions — back to what it came from and forward to what it produced (user, 2026-09-13).
- No sidebar, no visible worklist. Manual (or advanced) users may get a direct view of the
  AppSpec, possibly an editor for it.
- First version includes login, project picker, export, and save to PDS.
- Narrow screens: probably in scope with an accordion like the old builder's; if costly, the
  first version targets desktop.
- Look: the old builder's dark theme with cyan accent is the starting point; variations to be
  explored.
- Rejected: an intermediate step re-hosting the old builder's logic on flexible columns. The
  column shell goes over the new engine instead.

**Round two (user, 2026-09-12).**

- The dialog: part popover, part card, beside the column it changes; that column highlighted,
  the others muted. It holds focus until answered or dismissed. Options to be shown as mockups
  before choosing.
- No clicking in the columns during the dialog workflow. Two ways out: **pause** (the columns
  become clickable; resuming restores the view exactly as it was) and **exit** into the manual
  workflow. A user can flip between dialog and manual at any time on the same AppSpec.
  → Requirement on the engine (topic 3): what to ask next must be recomputable from the
  AppSpec as it stands, since a user may have edited it by hand between two dialog stretches.
- Generate: leaning a button in the lower-right corner, disabled until the AppSpec is legally
  finished; alternatives to be shown. **If it can be disabled, the UI must show the user what
  is still incomplete** — otherwise a disabled button is a dead end.
- Header: app name at the left, login button at the upper right; project picker and save-to-PDS
  inside a menu (side to be decided on sight).

**Round three (user, 2026-09-13), ruled on `mockups/ui-01-dialog-columns.html`.**

- The dialog is style D: a card beside the column it changes, overlapping the neighbouring
  column, with an arrow pointing at the active column. It sits on the right of the active
  column by default; when there is not enough room on the right it sits on the left. The
  mockup keeps all four styles selectable for reference; it is not narrowed to D.
- Generate is the lower-right corner button (the bar and header placements are rejected).
- The hamburger menu (project picker, save to PDS, export) sits on the right of the header.
- Re-entering the dialog workflow: the header shows the current workflow. When it is paused,
  a "Resume" button sits beside the word and returns the dialog exactly where it was. When it
  is manual, a "Switch to dialog workflow" button sits beside the word and the wizard picks up
  from the AppSpec as it stands (the topic-3 requirement above). Wording of the second button
  is provisional.
- Still to confirm from the mockup: the Answers column as a peer column, and the paused and
  manual modes.

## 2. What to carry over from the old builder — `not started`

Its panel and dialog code, its column layout, its login and data-storage handling — or only
the ideas. (`../atproto-app-builder`)

## 3. Architecture — `not started`

How thin the UI is over the engine (`../appspec-wizard`), what the engine exposes to it,
whether the browser talks to a server or runs the engine locally, how sessions are saved.

## 4. Design decisions — `not started`

Which need the user's ruling (look and feel, framework or none, how far parity with the old
builder goes) and which the session may make on its own.

## 5. The build process — `not started`

How the UI is tested without a human clicking, so the reviewer has something mechanical. The
first slice, and what "done" means for each slice.

## 6. Left open on purpose — `not started`

What the spec deliberately does not decide, so the pipeline knows what it may not decide
either.

## Appendix A. What exists today — `not started`

Summary of the nine March-2026 mockups in `../atproto-app-builder/mockups/` and of the old
builder's panel/dialog code; what each offers as a starting point.
