# Browser UI spec (C4 step 5)

_Started 2026-09-12. Written with the user over several sessions, one topic at a time, before
any task is drafted from it. The task pipeline (`.claude/workflows/run-task.js`) takes over
only once a section is **settled**; nothing here is a task yet._

**Where we are:** topic 1 reopened 2026-09-18. It had been marked settled on the landing-page
ruling without an agreed list of what the topic contains. § 1 is now written as current-state
statements against a twenty-item list, each item marked ruled, outline or not discussed; the
round-by-round history lives in `notes/decisions.md`. **Next:** the user checks the list, then the
outline and not-discussed items are worked through; a topic closes only when its list is checked
off and the user says so.

Each section carries a status: `not started` · `in progress` · `settled`. Settled points are
written as plain statements; open points are written as questions.

## 1. What a user sees and does — `in progress` (reopened 2026-09-18)

The screens, the order of questions, how the map and the dialog relate to each other, what a
user can go back and change.

**How to read this section.** It describes the design as it stands, item by item, in the present
tense. Each item carries a state: _ruled_ (decided, buildable), _outline_ (decided in part, too
thin to build from), _not discussed_. Open points are written as questions. The history of how
each ruling was reached is in `notes/decisions.md` (the Browser UI entries, 2026-09-13 onward)
and `archive/status-log.md` (2026-09-12, second session). Rewritten in this form 2026-09-18; the
list of items was drafted the same day and awaits the user's check. The topic closes when every
item is _ruled_ or moved to § 6 by the user, and the user says close.

**Across every screen.** The app's whole state is the AppSpec; there is no separate answer
document. Answers are nodes in it and a requirement points at the answers it came from. The
header carries the app name at the left and, at the right, the signed-in handle (or a sign-in
button), the name of the current workflow with its button (item 16), and a hamburger menu
holding the project picker, save to PDS and export.

### Screens

For each: what is on it, how you get there, what you can do there, how you leave.

**1. Landing: a tour of the workspace, then the opening question — ruled.** Drawn in
`mockups/ui-08-landing-tour.html`. The first screen for anyone not signed in is the workspace
itself (item 4), muted, at desktop width, holding a small example app. The header shows the
tool's name in place of an app name, with Sign in and a "Get started building" button at the
right. A tour of about half a minute lights one part of the page at a time with a caption beside
it, in this order: the app preview (a phone running the example app), the components column (a
component slides into the preview), the person's repo (arrows carry data to the components),
the appview, then answers and requirements (an answer appears and its requirements follow);
then answers stay lit while the data and the components light again with their lines; then
everything lights at once. The picture then dims and the opening question comes up centred over
it: "What would you like to build?", labelled "Question 1", with a placeholder that rotates
through example sentences. "Get started building" jumps to the question from any scene and fades
out once the question shows. Answering leads to sign-in (item 2) with the answer held. A
returning person skips the question by signing in from the header button or the link in the
card. A person who arrives already signed in never sees this screen; they land on the gallery
(item 3). The captions' words are as drawn. Assumed, not ruled: the tour plays every time a
person who is not signed in arrives. Rejected: the question ringed by example-app pictures
(`mockups/ui-06-landing.html` screen 1, the earlier ruling); a pitch page with a sign-in card;
landing in the empty workspace; landing on the most recent unfinished app.

**2. Sign-in — outline.** Reached as step 2 after the question, or at once from the landing
header or card link. The person gives a handle or PDS address, then approves on their PDS. An
answer given on the landing page is held through the trip to the PDS and back. After sign-in the
gallery opens. Open: what the screen itself looks like (wireframe A's second step in
`mockups/ui-05-landing-login.html` is the only drawing); what happens on a handle that does not
resolve, a refused approval, or a failed return from the PDS.

**3. Gallery — outline.** Drawn as screen 3 of `mockups/ui-06-landing.html` (wireframe D2 of
`mockups/ui-05-landing-login.html`). Shown after sign-in, and the home of anyone who arrives
signed in; the landing tour is never shown to them. One tile per app, each with a
thumbnail of its diagram; New app is the first tile. Clicking a tile opens the workspace for that
app. Open: whether a person who came in through the opening question lands here with the new
tile started or goes straight into the new app (§ 6); what a first-time person's empty gallery
shows; renaming, deleting and copying an app; tile order; whether the header menu's project
picker is this screen.

**4. Workspace — ruled.** Drawn in `mockups/ui-04-layout-d.html`, a working page. Two regions.

- The left box holds answers stacked above requirements, one text card each. In desktop mode
  (the device toggle below) the box narrows to give the view room; in tablet and mobile mode it
  keeps its full width. The change animates.
- The app diagram fills the rest. Data types appear as text inside containers named for whose
  data they hold ("App user's repo (PDS)", "Bluesky appview"), never in a way that reads as the
  wizard's own sign-in. A column of drawn component tiles sits between the data and the view; its
  width changes depending on the mode (desktop, tablet or mobile). One view is shown at a time as
  a picture of itself, the other views as tabs above it.
- A device toggle above the view offers desktop, tablet and mobile with default breakpoints;
  tablet is the default. Each view holds three layouts, one per mode; the toggle switches which is
  shown and, in the manual workflow, edited. A change at one size touches the others only when
  they are locked: a lock icon beside the toggle, off by default, surrounds the three buttons with
  a band; edits at one size then apply to every size in the band; the band's edges drag inward to
  lock two sizes only and back out to widen; clicking the icon turns the lock off. Switching modes
  is a preview and changes nothing in the AppSpec. Assumed, not ruled: a new view's three layouts
  start identical.
- A view is a tree of rows and columns. A row holds one full-width slot until a column is added;
  a slot in a multi-column row is a container and can hold rows; a full-width slot cannot be
  split. "+ col" sits at the right of each row and "+ row" at the bottom of every container (on
  hover, smaller, inside a slot). "+ col" shows the new column as a ghost with a handle at its
  bottom edge and the text "…click it for one row; esc to cancel"; dragging the handle down
  stretches the column over the rows below, snapping row by row; releasing commits; a click alone
  gives a single-row column. Hovering a slot in the manual workflow shows a × at its top-right: an
  empty slot goes at once; a slot with content asks inline (what will be removed, a reminder that
  a component stays in its column with the incomplete mark, Remove / Keep). Removing a row's last
  slot removes the row; a two-column row left with one slot becomes full-width and any rows nested
  in that slot move up beside it.
- Unfinished items carry a small dot in the warning colour and a border in that colour; hovering
  shows what is missing and how to fix it. An empty column shows a dashed note in the warning
  colour saying what it needs. A component in no view keeps the incomplete mark.
- The Generate button sits in the lower-right corner, disabled until the AppSpec is legally
  finished; clicking it while disabled opens the incomplete list (item 6).

Rejected: two side-by-side columns for answers and requirements; the components column
collapsing to a strip; a sidebar or visible worklist; counts on column headers; a cell grid with
spans for views; drawing an arrow by hand from a data type to a component. How the AppSpec
records the tree and three layouts is roadmap C9; breakpoints beyond a preview, C10.

**5. The dialog card — ruled**, except how each kind of question is presented (item 15). A card
beside the region it changes, overlapping the neighbouring region, with an arrow pointing at the
active one; on the right by default, on the left when there is no room. It holds focus until
answered or dismissed; nothing else on the screen is clickable while it is open. Two ways out:
pause, which closes the card, makes items clickable, and sets the header to "workflow: paused"
with a Resume button that restores the dialog exactly where it was; and exit into the manual
workflow. Rejected: a popover over the column, a strip below it, replacing the column body.

**6. The incomplete list — ruled.** Drawn in `mockups/ui-02-incomplete.html`. A large modal
opened from the disabled Generate button, listing every incomplete item with some detail, and
three actions: close, continue in the dialog workflow, continue in the manual workflow.

**7. The finished card — ruled.** When the description is complete the last card says so and
offers three actions: change something (drops into the manual workflow), save everything and
close the dialogs (the workspace stands alone), or generate. Generate is enabled at the same time.

**8. The advanced panel — outline.** The AppSpec as read-only text. No editing in the first
version; an editor may come later as the same panel made writable. Open: where it opens, how a
person gets in and out, what it looks like.

**9. Export — not discussed.** Named as first-version scope on 2026-09-12 and reachable from the
header menu. Open: what is exported (the AppSpec, the generated app, both), in what form, and
what the person sees while it happens.

**10. Save to PDS — not discussed.** Named as first-version scope and reachable from the header
menu. Open: whether saving is automatic or on request; what shows that the app is saved or not;
what happens when two sessions edit the same app.

**11. After Generate — not discussed.** The button is ruled (item 4). Open: what the person sees
while generation runs, what the result looks like, where the generated app goes and how the
person reaches it. May belong to the generator rather than this topic; the user decides.

**12. Narrow screens — outline.** The old builder's mobile accordion, one panel per column, with
dialog cards added and without the cross-column trace lines. Built after the desktop layout as
its own tasks; the column shell and the card stay independent of layout so the accordion is a
layout swap. Whether it ships in the first version is a release decision. Open: how the diagram
(item 4) fits an accordion, which was ruled before the diagram existed; not drawn.

**13. Errors and edge states — not discussed.** Open: the engine failing mid-dialog, the network
gone, leaving the page with unsaved changes, an app that cannot be opened.

### The dialog and the map

**14. How the map answers the dialog — ruled.** While a card is open its region is highlighted
and the others muted. When an answer changes the map, the changed item slides in, fast (under a
second), and the next card opens when the slide ends. Two kinds of connection are drawn and look
different on purpose. Inside the diagram, wide labelled arrows point the way a record moves: an
action that creates, updates or deletes points from the component to the data type; a read
points from the data type to the component it feeds, labelled `list` for a list, otherwise the
thing fed (`profile`), otherwise `get`. Outside the diagram, thin trace lines mean only "came
from" and appear for the selected item alone (click or keyboard), in both directions. Between an
answer and a requirement the line loops through a gutter at the left edge of the box's lists and
never crosses the box's border.

**15. How each kind of question is presented — not discussed.** The wizard flow has some twenty
question templates (`notes/wizard-flow.md`, T0 to T20). Open: which input each needs in the card
(free text, one choice, several choices, a field list, a yes or no); where the card sits for a
question that has no item yet, such as the archetype; how a long menu fits in a card.

**16. The three workflows — ruled.** The dialog workflow is the default and the only way to
build: the wizard asks, the person answers, the map fills. The manual workflow is opened by
choice: clicking a column widens it and shows the add/edit form inline under its items; in the
diagram a component tile can be dragged into a view, reordered inside it, or moved across views,
and a view's layout edited (item 4). The advanced workflow is the panel of item 8. A person can
switch at any time on the same AppSpec; the header names the current workflow, with Resume beside
it when paused and "Switch to dialog workflow" beside it when manual. Switching back to the
dialog, the wizard picks up from the AppSpec as it stands. → The engine must be able to work out
what to ask next from the AppSpec alone, since it may have been edited by hand; and it must
expose what manual edits need: topic 3. Rejected: a drawer sliding in for forms; re-hosting the
old builder's logic on the new columns as an intermediate step.

### Going back and changing

**17. Changing an earlier answer or item in the dialog workflow — outline.** Pause, click the
item, edit it with the manual form, resume; the dialog continues with whatever the engine asks
next given the change. There is no "change this" path inside the card. Open: which items can be
edited in the diagram rather than a form (components and views are ruled; data types are not);
whether the first answer can change; what the engine does with items derived from the changed
one (re-ask, re-derive, mark incomplete) is topic 3.

**18. Deleting an item — not discussed**, except a slot in a view (item 4). Open: how an answer,
requirement, data type, component or view is deleted, and what happens to what came from it.

**19. Undo — not discussed.**

### Look

**20. Theme — ruled.** The old builder's dark theme with cyan accent, built as the first of
swappable themes. Every appearance value (colours, font families and sizes, spacing, corner
radii, border and line thickness, shadows, animation timing) is a named design token in a CSS
custom property; components refer only to tokens; a theme is one file that sets every token.
Structure (a card's layout, where its buttons sit) is code, not theme. The buttons, forms and
styles in `mockups/ui-04-layout-d.html` are the reference look. No variation mockups before the
first tasks.

### Excluded, and who owns it

- Which question comes next and what it asks: `notes/wizard-flow.md` and the engine. This topic
  covers only how a question is shown (item 15).
- What the engine does with items derived from a changed answer, and what it must expose for
  manual edits: topic 3.
- How the AppSpec records view layouts and the breakpoints: roadmap C9 and C10.
- Combining apps into a larger app: roadmap C11.
- Reusing the old builder's code: topic 2. Testing the UI: topic 5.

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

- Whether a project starts with a default view (§ 1 item 4; held here 2026-09-16).
  The empty-Views note stays in the design either way.
- Whether a person who came in through the opening question lands on the gallery with the new
  app's tile started, or goes straight into the new app (§ 1 item 3; held here 2026-09-17).
  The mockup shows the gallery.

## Appendix A. What exists today — `not started`

Summary of the nine March-2026 mockups in `../atproto-app-builder/mockups/` and of the old
builder's panel/dialog code; what each offers as a starting point.
