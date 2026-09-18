# Browser UI spec (C4 step 5)

_Started 2026-09-12. Written with the user over several sessions, one topic at a time, before
any task is drafted from it. The task pipeline (`.claude/workflows/run-task.js`) takes over
only once a section is **settled**; nothing here is a task yet._

**Where we are:** topic 1 settled — round eight (2026-09-17) ruled the landing page, the last
open point. **Next:** topic 2, what to carry over from the old builder.

Each section carries a status: `not started` · `in progress` · `settled`. Settled points are
written as plain statements; open points are written as questions.

## 1. What a user sees and does — `settled` (2026-09-17)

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
flow non-linear; and where free-text answers render (ruled 2026-09-13: their own column, see
round three).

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
- Manual workflow: the active column widens (mockup 1) and the add/edit form appears inline
  under the items in the active column (ruled, round three; the drawer is rejected).
- Columns: Answers · Requirements · Data · Components · Views (ruled, round three).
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
- Answers is a column of its own, the first of five, one item per free-text answer. This closes
  the 2026-05-17 deferral ("Node, not necessarily a column"): the earlier lean to a note under
  each requirement is dropped. With lines-on-select the column shows one answer feeding several
  requirements, and an answer that produced no requirement still has a place.
- Paused mode as mocked: the card closes, items become clickable and show their lines, the
  header reads "workflow: paused" with the Resume button.
- Manual mode as mocked: clicking a column widens it and shows the add/edit form inline under
  its items; the header shows the Switch-to-dialog button.
- The buttons, forms and their current styles in the mockup stand as the reference look.

**Round four (posed and ruled 2026-09-13).**

1. Showing what is incomplete — **ruled (user, 2026-09-13 and 2026-09-15).** The disabled Generate
   button opens a large modal listing what is incomplete, with some detail per item, and three
   actions: close, continue in the dialog workflow, continue in the manual workflow. The modal
   stands as mocked in `mockups/ui-02-incomplete.html`. In the columns, each unfinished item
   carries a small dot in the warning colour and the item's border turns that colour; hovering
   the item shows a tooltip saying what is missing and how to fix it. Counts on column headers
   are rejected. An empty column shows a dashed note in the warning colour in its body saying
   what the column needs; it may never apply to Views if a default view is created with the
   project (undecided), but the note stays.
2. Going back in the dialog workflow — **ruled (user, 2026-09-13).** Pause, edit, resume: the
   person clicks the earlier item in its column, edits it with the manual form, and the dialog
   resumes with whatever the engine asks next given the change. No "change this" path inside
   the card. Open: what the engine does with items derived from the changed answer (re-ask,
   re-derive, or mark them incomplete).
3. The finished state — **ruled (user, 2026-09-13).** A final card says the description is
   complete and offers three actions: change something (drops into the manual workflow),
   save everything and close the dialogs (the columns stand alone), or generate. Generate is
   enabled at the same time.
4. Animating the column update — **ruled (user, 2026-09-13).** In for the first version, as a
   simple, fast slide-in of the changed item (under one second); the next card opens as soon
   as the animation completes.
5. The advanced workflow — **ruled (user, 2026-09-13).** Read-only view of the AppSpec text
   for the first version; no direct editing. An editor may come later as the same panel made
   writable.
6. Narrow screens — **ruled (user, 2026-09-13).** Reuse the old builder's mobile accordion
   layout with dialog cards added to it, without the cross-column lines. Build the desktop
   view first; the accordion follows as its own tasks. The column shell and the card are kept
   independent of layout so the accordion is a layout swap. Whether it ships in the first
   version is a release decision: it does if its tasks are done in time.
7. Look — **ruled (user, 2026-09-13).** Build with the current dark theme with cyan accent,
   as the first of swappable themes. All appearance is expressed as named design tokens (CSS
   custom properties): colors, font families and sizes, spacing, corner radii, border and line
   thickness, shadows, animation timing. Components refer only to tokens, never to raw values;
   a theme is one file that sets every token. Structure (a card's layout, where its buttons
   sit) is code, not theme. No variation mockups before the first tasks.
8. Login and project picker: their own screens before the columns, or land on empty columns and
   log in from the header. **Ruled, round eight:** the opening question is the landing page,
   sign-in its second step, and the gallery of apps the screen after it.

**Round five (user, 2026-09-15), ruled on `mockups/ui-03-wireframes.html`.** The insight behind it:
the old builder and the mockups so far are list-based — every panel, accordion or column is a
list of short text cards, so nothing on screen looks like the app being built. A requirement is a
sentence and a card suits it; a view is a rectangle with things inside it, and a card describing
it makes the person imagine what a picture could show. The new design is split: text for the
things that are ideas, a drawing for the things that have a shape.

1. The split — **ruled.** Answers and requirements stay as text cards. Everything from data
   rightward is one drawing, the app diagram: data types as text inside the containers they live
   in (the app user's repo, an appview), components and views drawn as small pictures of
   themselves. Data is the hinge: its schema is text, its flow is a picture.
2. The left side — **ruled.** Answers and requirements share one box, answers stacked above
   requirements, instead of two side-by-side columns, to give the diagram the width.
3. Arrows — **ruled.** Inside the diagram, wide labelled arrows point the way a record moves: a
   form pushes into the repo (`create`), a list pulls out (`list`, `get`). Outside it, the thin
   trace lines of round three stay, meaning only "came from", and still show for the selected
   item only. The two kinds are visibly different on purpose.
4. Components and views, the lean — **ruled as the working layout (D in the wireframes).** A
   column of drawn component tiles between the data and the view (layout A), one view at a time
   with the other views as tabs above it (layout C's tabs), and a device toggle above the view:
   desktop, tablet, mobile, with default breakpoints. Tablet is the default. Switching to desktop
   collapses the components column to a strip of icon-sized tiles so the view can stretch.
   Switching modes is a preview and changes nothing in the AppSpec. A component not yet in any
   view stays in the column with the incomplete mark. Roadmap C10 holds what is left open.
5. The dialog builds, the manual workflow edits — **ruled.** The dialog workflow stays the only
   way to build. In the manual workflow the diagram is editable for components and views: drag a
   tile into a view to place it, drag inside a view to reorder, drag across views to move.
   Drawing an arrow from a data type to a component is rejected: it would need more than the
   diagram shows (what the component accepts).
6. View layout — **ruled.** A view is a tree of rows and columns, the way page builders such as
   WordPress's Columns block or Notion store it, not a cell grid with spans. A row holds one slot
   full-width until a column is added; a slot in a multi-column row is a container of its own
   and can take rows; a full-width slot cannot be split, since that is the view's own "+ row".
   Handles: "+ col" at the right of each row, "+ row" at the bottom of every container (the view,
   or a slot in a multi-column row, where it appears on hover and smaller). A column spanning
   several rows is wrapping in the tree, and the gesture is the spreadsheet one: "+ col" shows the
   new column as a ghost with a handle at its bottom edge; dragging the handle down stretches it
   over the rows below, snapping row by row; releasing commits; a click without a drag gives the
   single-row column. The first version leaves layout to the manual workflow. Everything beneath
   the look — how the AppSpec records the tree, the generator's CSS — is roadmap C9.
7. Naming in the diagram — **ruled.** Containers are named for whose data they hold ("App
   user's repo (PDS)", "Bluesky appview"), never in a way that reads as the wizard's own login.
   The header's signed-in handle is the wizard user; nothing in the diagram needs it.

**Round six (user, 2026-09-16), ruled on `mockups/ui-04-layout-d.html`,** the detailed mockup of
layout D: a working page in the dark theme with every appearance value a token, the three
workflows switchable, the dialog card placed beside the region it changes (flipping to the left
when the right has no room), trace lines on select, and the manual workflow's drag-and-drop and
layout editing live.

1. Arrow direction — **ruled.** A wide arrow points the way the record moves. An action that
   creates, updates or deletes points from the component to the data type. A read points from
   the data type to the component it feeds, and its label is `list` for a list, otherwise the
   thing being fed (`profile`), otherwise `get`.
2. Removing a slot — **ruled (user, 2026-09-16, after trying it in the mockup).** In the manual
   workflow, hovering a slot shows a small × at its top-right corner. An empty slot goes at
   once. A slot holding components or nested rows asks first, inline in the slot: what will be
   removed, a reminder that a component stays in the Components column and gets the incomplete
   mark if it is left in no view, and Remove / Keep buttons. Removing the last slot of a row
   removes the row; a two-column row left with one slot becomes a full-width row again, and any
   rows nested in that slot move up beside it, since a full-width slot cannot hold rows.
3. The components column — **ruled, overriding round five item 4.** The column of drawn tiles
   stays at full width in every screen mode; it never collapses to a strip. The room comes from
   the answers-and-requirements box, which narrows.
4. One layout per screen mode, and the lock — **ruled.** Each view holds three layouts, one per
   mode (desktop, tablet, mobile); switching the toggle switches which layout is shown and, in the
   manual workflow, edited. A change made at one size does not touch the others unless they are
   locked together. A lock icon beside the toggle turns the lock on: a border band then surrounds
   all three buttons, and every layout edit at one size applies to the others in the band. The
   band's edges drag: pull the right edge in to lock only desktop and tablet, the left edge in to
   lock only tablet and mobile; drag the edge back out to widen it again; click the icon to turn
   the lock off. Two sizes is the narrowest band. The lock starts off (ruled, round seven). Assumed
   in the mockup, not ruled: the three layouts start identical. How the AppSpec records three
   trees is roadmap C9; the breakpoints stay C10.
5. The ghost column's text ends "…click it for one row; esc to cancel" — **ruled.**

**Round seven (user, 2026-09-16),** closing the open points of § 1 after round six.

1. Landing and sign-in (round four, item 8) — **wireframes drawn; ruled in round eight.** Four
   from-scratch wireframes in `mockups/ui-05-landing-login.html`, none based on the old builder's
   login page: A, the wizard's opening question is the landing page and sign-in is its second
   step; B, a pitch on the left and a sign-in card on the right that turns into the project picker;
   C, land in the empty workspace and sign in from the first dialog card; D, a one-field sign-in
   and then a gallery of the person's apps with a diagram thumbnail per tile. Sign-in is the same
   in all four: a handle or PDS address, then approval on the PDS.
2. A default view created with the project (round four, item 1) — **stays open, moved to § 6.**
3. The lock starts off — **ruled.** Whether the three layouts start identical stays assumed.
4. "Switch to dialog workflow" — **ruled**, the wording stands.
5. The answers-and-requirements box — **ruled, narrowing round six item 3.** The box keeps its full
   width in tablet and mobile mode and narrows only when the desktop mode is chosen, since that is
   when the view needs the room. The mockup animates the change.
6. Trace lines between an answer and a requirement — **ruled (user, 2026-09-16, on the mockup).**
   Narrowing the box had sent them off the left edge of the screen. The box's lists keep a gutter
   at their left edge, and the line loops through the gutter, never past the box's own border.

**Round eight (user, 2026-09-17), ruled on `mockups/ui-05-landing-login.html`, drawn in
`mockups/ui-06-landing.html`.** Wireframes A and D combined; § 1 is settled with it.

1. The first screen for anyone not signed in — **ruled.** The wizard's opening question, centred:
   "What would you like to build?", labelled "Question 1". Around it, in place of A's ghosted
   workspace, small pictures of example apps, one of them a desktop-shaped page holding three
   small apps (roadmap C11). The placeholder in the answer box rotates through one sentence per
   example; as it rotates, the picture that matches the sentence turns to colour and the others
   stay grey.
2. Past the question — **ruled.** Answering leads to A's step 2, sign-in, with the answer held
   through the PDS approval. A returning person who is not signed in skips the question by signing
   in, from the header button or a link in the card.
3. After sign-in — **ruled.** D's gallery: one tile per app with a diagram thumbnail, New app the
   first tile. A person who arrives already signed in lands on the gallery, never on the question.
4. Left open, § 6: whether a person who came in through the question lands on the gallery with the
   new tile started, or goes straight into the new app.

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

## 6. Left open on purpose — `in progress`

What the spec deliberately does not decide, so the pipeline knows what it may not decide
either.

- Whether a project starts with a default view (from round four, item 1; held here 2026-09-16).
  The empty-Views note stays in the design either way.
- Whether a person who came in through the opening question lands on the gallery with the new
  app's tile started, or goes straight into the new app (from round eight; held here 2026-09-17).
  The mockup shows the gallery.

## Appendix A. What exists today — `not started`

Summary of the nine March-2026 mockups in `../atproto-app-builder/mockups/` and of the old
builder's panel/dialog code; what each offers as a starting point.
