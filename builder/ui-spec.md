# Browser UI spec (C4 step 5)

_Started 2026-09-12. Written with the user over several sessions, one topic at a time, before
any task is drafted from it. The task pipeline (`.claude/workflows/run-task.js`) takes over
only once a section is **settled**; nothing here is a task yet._

**Where we are:** every section, §§ 1 to 7 and both appendices, is settled; each heading
carries its dates. One drawing is still owed: the personal page's panes laid out in rows and
columns (§ 7 item 3 point 5), which waits on roadmap C9. Next, tasks are drafted from the
spec as § 5 sets out; none exists yet. What is being worked on now is in `README.md`'s
Current status. The round-by-round history lives in `notes/decisions.md`. A section that is
reopened or added closes only when its list is checked off and the user says so.

Each section carries a status: `not started` · `in progress` · `settled`. Settled points are
written as plain statements; open points are written as questions.

## 1. What a user sees and does — `settled` (2026-09-26)

The screens, the order of questions, how the map and the dialog relate to each other, what a
user can go back and change.

**How to read this section.** It describes the design as it stands, item by item, in the present
tense. Each item carries a state: _ruled_ (decided, buildable), _outline_ (decided in part, too
thin to build from), _not discussed_. Open points are written as questions. The history of how
each ruling was reached is in `notes/decisions.md` (the Browser UI entries, 2026-09-13 onward)
and `archive/status-log.md` (2026-09-12, second session). Where each item is drawn, and which
mockup is current for it, is Appendix B. Rewritten in this form 2026-09-18; the
list of items was drafted the same day and checked by the user on 2026-09-19; item 21 was
added 2026-09-26. Settled 2026-09-26 with every item _ruled_. Reworded 2026-10-09 in § 7 item
16's pass to the personal page's shape: the landing, sign-in, the gallery (now arrange mode),
Generate and the header menu; where § 7 holds the ruling, the item points to it.

**Across every screen.** The app's whole state is the AppSpec; there is no separate answer
document. Answers are nodes in it and a requirement points at the answers it came from. The
header carries the app name at the left, "Untitled app" until the name card is answered, with
the saved mark beside it (item 10), and, at the right, the signed-in handle (or a sign-in
button, which reads "signing in" with a spinner while a sign-in is under way, § 2 item 1), a
"?" opening a short help menu whose one
entry is "Watch the tour again" (§ 7 item 18), the name of the current workflow with its
button (item 16), and a hamburger menu holding save to PDS, export, open a file and "Edit as
text" (item 8). For a person who continued without signing in, save to PDS is disabled, with a
short text on hover saying that it needs a sign-in; the rest work as normal. On a screen without
hover the text is shown under the entry by default (§ 7 item 19, ruled 2026-10-30). The handle
opens a small menu, the same one everywhere, in the builder and on the page, whose last entry is
Sign out (ruled 2026-10-31 under § 2 item 1, where the old builder's Log out under the person's
name was found carried nowhere); on someone else's public page it also holds the way to the
person's own dashboard (§ 7 item 4). The way back from the builder to the page sits at the header's far left, before the app
name, and reads "Dashboard" (§ 7 item 1 point 3); it is the one door back, and the menu holds no
project picker. A person who continued without signing in has no page and sees no way back.

### Screens

For each: what is on it, how you get there, what you can do there, how you leave.

**1. Landing: a tour of an example page, then the opening card — ruled (reshaped 2026-09-28
under § 7 item 1).** Drawn in `mockups/ui-17-tour-owner-header.html`. The first screen
for anyone not signed in is an example person's public page, with the header showing the tool's
name in place of an app name and Sign in at the right. A tour, moved by arrows at the sides of
the screen or on the keyboard with dots in the header showing where the person is, shows the
page, its dashboard as well as the public side, and how one app was made; the scenes, their
words and the example apps are § 7 item 1 points 6 to 9. The tour ends on the opening card, a
choice of two doors, not a question: "Where would you like to begin?", then "Build my page from
existing apps" and "Create an app", the app door with the hint "Put it on your page, or
download it and deploy it elsewhere". The page door opens the sign-in card (item 2) without
"Continue without signing in", and after sign-in the dashboard opens in arrange mode with the
library open. The app door opens the text card "What would you like to build?", labeled
Question 1 with a placeholder that rotates through example sentences, then the sign-in card with
"Continue without signing in" kept, then the builder. The card's fine print reads "Already have
a page or an app? Sign in. Saved an app as a file? Open it here.": the first link opens the
sign-in card and lands on the dashboard, the second takes an exported AppSpec file (item 9).
The words of the doors card and the text card are ruled as drawn (§ 7 item 1). A person who
arrives already signed in never sees this screen; they land on the dashboard (§ 7 item 1). A
person who is not signed in but whose browser holds an app from an earlier visit does not see
it either: the sign-in card comes up at once over their saved app (item 2). The footer line on
every public page is the door for a stranger arriving at someone's page (§ 7 item 1). Ruled
2026-11-17 (§ 6 item 13): the tour plays from scene 1 every time a person who is not signed in
and has no app in the browser arrives, and the wizard stores nothing to say it was seen; "Make
your own page" in the tour's strip goes to the opening card from any scene. Rejected there:
remembering in the browser that the tour was seen and opening on the opening card with a link
to watch it again, whether after any visit or only after the person reached the card. Rejected: the tour of the workspace with the opening question over it
(`mockups/ui-08-landing-tour.html`, the ruling of 2026-09-19 to 2026-09-26, kept for borrowing);
the question ringed by example-app pictures (`mockups/ui-06-landing.html` screen 1); a pitch
page with a sign-in card; landing in the empty workspace; landing on the most recent unfinished
app; a tour that changes scenes by itself.

**2. Sign-in — ruled.** Reached from the opening card's two doors (item 1): behind the page
door without "Continue without signing in", behind the app door after the text card and with
it; at once from the header's Sign in or the card's fine print "Already have a page or an app?
Sign in."; or first thing for a person who is not signed in and whose browser holds an app from
an earlier visit. One card, in the place and style of the opening card, adapted from the old
builder's login dialog; the two cards are drawn in scene 9 of
`mockups/ui-17-tour-owner-header.html`, and the failure states and what follows in
scene 9 of `mockups/ui-08-landing-tour.html`, with scenario G of mockup 09 framing the same
scene. On both cards the line under the heading is larger and brighter than fine print. The
card's look is `ui-17`'s wherever it comes up; mockup 08 gives the words of the returning
visitor's hint and of the failures (ruled 2026-11-22).

The app door's card. Heading: "Sign in to save your app in your own repo." One-line hint:
"Or continue without signing in, and your app is saved locally in this browser's storage." One
box, labeled "Your handle", since a handle is all sign-in needs; the PDS-address wording is
dropped. Under the box: "New to atproto? Make an account first." (cut to this 2026-10-03).
Bottom row: a lone ← at the left, for rewording the opening answer
before signing in, then "Continue without signing in" and Sign in. Nothing above the heading.
The answer from the text card is not repeated on the card; it is held, and shows in Answers
when the builder opens.
"Continue without signing in" stays: potential users of the old builder liked it very much,
and the app is then kept in the browser's local storage as the old builder does.

The page door's card. Heading: "Sign in to build your page." Line under it: "Your page lives
in your own repo, so it starts with a sign-in." The same box and the same line under it; the
bottom row holds the ← and Sign in only (§ 7 item 1 point 4).

Behind the card, the example page stays, muted.

The three failure cases: a handle that does not resolve, a refused approval
on the PDS, and a failed return from the PDS each bring the same card back with one plain
sentence under the box saying what went wrong, the handle still in the box, ready to retry or
to continue without signing in; the answer stays held. Behind the card is whatever was behind
it before the failure: the example page, or for a returning visitor the builder (ruled
2026-11-22). The sentences are drawn in mockup 08, scene 9's states.

What follows. After sign-in through the app door the builder opens straight away, never
through the dashboard (§ 7 item 1 point 2), and the framing question and the name-and-kind
question (item 15) are asked first, as centered cards over the muted workspace, the held answer
in Answers; then the dialog card moves beside a region for the first real question. "Continue
without signing in" leads to the same two cards in the same place (scenes 10 and 11 of mockup
08; the builder behind them is built as `mockups/ui-04-layout-d.html` draws it, ruled
2026-11-22). After sign-in through the page door the dashboard opens in arrange mode with the library
open; after sign-in from the fine print or the header the dashboard opens, and the person opens
their app from its tile (§ 7 item 1). Ruled 2026-10-09: the signed-in app-door path's two
cards sit over the muted workspace as the other path's do, since the builder opens at once;
scenario F of `mockups/ui-09-question-cards.html`, which drew them over the muted gallery, is
read as over the workspace.

A person who continued without signing in has no page: the header shows Sign in in place
of the handle and no way back, and the menu's save to PDS is disabled (see *Across every
screen*).

A returning visitor with an app in the browser. When a person who is not signed in arrives and
the browser holds an app, the tour and the opening question are skipped: this card comes up at
once over the muted workspace, with the saved app showing behind it. The hint reads, for this
case, "Or continue without signing in, and keep working on the app saved in this browser."
The card has no ←, since this person saw no question to go back to. "Continue without signing
in" opens the workspace on that app with no framing or name cards, since both were answered on
the earlier visit. Sign in moves the app to the repo as below, and the dashboard opens with it
among the person's apps. Ruled as drawn 2026-11-22 in mockup 08, the card at `#signin-back`
and what Continue opens at `#savedapp`, but for the builder itself, which is built as
`mockups/ui-04-layout-d.html` draws it.

When that person signs in later, the app kept in the browser is saved to the repo at once, with
no warning, and the browser copy is cleared, the builder tour's "already shown" flag going with
it (§ 7 item 18); the dashboard then opens with it as a tile on
arrange mode's shelf (item 3) alongside any apps already in the repo, never in place of one; it
is not on the dashboard itself, since Generate puts an app there (item 11) and needs a sign-in.
Rejected: the old builder's way, which
keeps the browser project where it is and shows the repo's projects with an "unsaved changes"
warning, leaving the save to the person.

**3. The gallery, now arrange mode — ruled (carried into § 7 item 6, 2026-10-09).** The
gallery of `mockups/ui-06-landing.html` screen 3 is the dashboard's arrange mode, § 7 item 6,
drawn as form A of `mockups/ui-13-dashboard-modes.html`; it is reached by the Arrange button
in the wizard's header, not by a project picker, and the way back from the builder opens the
dashboard (§ 7 item 1 point 3). What was ruled here carries over: one tile per app on the
shelf, each with a thumbnail of its diagram and a "Last saved …" line; New app is always the
first tile and "Open a file" the second, the person's apps follow in order of when they were
last changed, most recent first, and the way into the library ends the list (§ 7 item 6 point
3). Clicking an own app's tile, or its "Edit in builder", opens the builder for that app; a
small × on the tile deletes the app after a confirm, kept apart from the × on an app's bar on
the page, which only takes it off the page. A listed app's tile also says "Listed in the
library", with a "Remove listing" link (§ 7 item 17 point 1). Renaming happens in the workspace, since the name
is an answer (items 15 and 17). Copying an own app is not in the first version. "Open a file"
takes an exported AppSpec file (item 9) and opens the builder on it as a new app in the repo,
saved at once (item 10). A tile made from someone else's document is § 7 item 11.

A person with no apps, or none that can run, never sees the dashboard empty: it opens already
arranging, the shelf showing New app, Open a file and the library (§ 7 item 1 point 5). A
person who came in through the app door goes straight into the builder (item 2) and never
passes here. The New app tile opens the builder on a new app, with the framing and
name-and-kind cards first, as the app door's path has them (item 15). Rejected: the gallery
opening with the new tile started; an empty gallery with a hint line; a project picker in the
header menu; meeting the two cards at once on signing in with no apps, as if New had been
pressed (replaced 2026-10-03 by the dashboard already arranging).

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
  is a preview and changes nothing in the AppSpec. A new view's three layouts start identical
  (ruled 2026-11-17, § 6 item 14): the same stack, each component in its own full-width row, in
  the same order at desktop, tablet and mobile; they differ only once the person edits one with
  the lock off. Rejected: the wizard arranging the larger sizes itself, such as two components
  side by side on desktop.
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
- Unfinished items carry a small dot in the warning color and a border in that color; hovering
  shows what is missing and how to fix it. An empty column shows a dashed note in the warning
  color saying what it needs. A new project starts with no view, so Views opens with that note
  (§ 6 item 1). A component in no view keeps the incomplete mark.
- The Generate button sits in the lower-right corner, disabled until the AppSpec is legally
  finished; clicking it while disabled opens the incomplete list (item 6).

Rejected: two side-by-side columns for answers and requirements; the components column
collapsing to a strip; a sidebar or visible worklist; counts on column headers; a cell grid with
spans for views; drawing an arrow by hand from a data type to a component. How the AppSpec
records the tree and three layouts is roadmap C9; breakpoints beyond a preview, C10.

**5. The dialog card — ruled.** How each kind of question is presented is item 15. A card
beside the region it changes, overlapping the neighboring region, with an arrow pointing at the
active one; on the right by default, on the left when there is no room. It holds focus until
answered or dismissed; nothing else on the screen is clickable while it is open. Its bottom
row holds Back, Skip for now and Next: Back returns to the previous card with
its answer shown, so a wrong recent answer is corrected in place (item 15); Skip for now defers
the question. A skip reaches the engine as one step of its own, the same from every card, never
as one of a question's choices: the engine writes nothing to the document and marks the
question asked, so it does not come back by itself (ruled 2026-11-28). Two cards have no Skip for now (ruled 2026-11-25): the one that asks which set
of people a list draws from or who answers it, when it follows the answer that the list shows
more than the person's own records, and the one that asks which list a control drives, when
it follows the answer that the two are separate pieces. Each finishes an answer just given
and its skip would leave no trace in the document; Back reopens that answer. The engine
refuses a skip sent for either (ruled 2026-11-28). Below them, two ways out as links: pause, which closes the card, makes items
clickable, and sets the header to "workflow: paused" with a Resume button that restores the
dialog exactly where it was; and exit into the manual workflow. Rejected: a popover over the
column, a strip below it, replacing the column body.

**6. The incomplete list — ruled.** Drawn in `mockups/ui-02-incomplete.html`, on an early picture of
the builder that is not built from: what the file draws sits on the builder as `ui-04` draws it
(2026-11-22). A large modal
opened from the disabled Generate button, listing every incomplete item with some detail, and
three actions: close, continue in the dialog workflow, continue in the manual workflow.

**7. The finished card — ruled.** When the description is complete the last card says so, under
the app's name, as in "Grocery list is ready to generate." and "Every question is answered
and nothing on the map is left incomplete. Generate builds the app and puts it on your
dashboard." (ruled 2026-11-23), and
offers three actions beside the Back every card has (item 15): "Change something", a button,
which drops into the manual workflow (item 16); "Close", a link where every other card has
Pause, which pauses the dialog as that link does (item 5), so the workspace stands alone and
Resume brings the card back; and "Generate", the main button, which opens the generate dialog
as the corner button does (the labels, their form and what each does ruled 2026-11-22).
Generate is enabled at the same time.
Once the app is built (item 11) the card says it is on the dashboard, as in "Grocery list is
built and on your dashboard.", and its main button is
"Open the dashboard", which opens the dashboard with the app in view (ruled 2026-11-22); the
card shows the deployed address when there is one, in a row reading "At its address" with the
link "Open the app", and no row when there is none
(§ 7 item 6 point 6); the built card is wider than other cards, 420px, so that its three
buttons fit on one row (the heading, the row and the width ruled 2026-11-23). When the app
has been changed since it was built, the document differing from the last generated AppSpec
kept in the app's record (§ 3 item 7), the built card says so and offers Update, and only
then (ruled 2026-11-23): its heading reads "Grocery list has changed since it was built.",
a sentence under it "The version on your dashboard and at its address is the one you built
before. Update builds the app again and replaces it.", the dashboard and the address are each
a row with its link, "Open the dashboard" and "Open the app", and the main button is Update,
which opens the generate dialog. The card sits in the center of the workspace with no arrow, as the two
cards before any item do (item 15), since it is about no one part of the map (ruled
2026-11-22). While it is open everything behind it is dimmed, the Generate button with the
map, and none of it can be clicked (ruled 2026-11-23). Rejected: beside the Generate button
with its arrow on it; the map at full brightness behind the card; the card without
"Change something", which would leave a finished app no way into the manual workflow;
"save everything" in Close's label, saving being automatic (item 10); Update as the built
card's main button, building again with nothing changed being rare. Drawn in
`mockups/ui-28-finished-card.html`, ruled as drawn 2026-11-23, the words on screen with it.

**8. The advanced panel — ruled (reopened 2026-09-23).** The AppSpec as text, for a person who
wants to see the document they are building and change it directly. Opened from the header
menu's "Edit as text", beside export and save to PDS; it is not a workflow (item 16). It opens as
a panel over the workspace, as the incomplete list does (item 6), and pauses a running dialog.
It shows the document alone, pretty-printed, in a plain editable text box: not the session
ledger or worklist, and with no mark on the item that was selected in the columns. Two buttons:
Apply and Cancel. Edits are applied as a whole with Apply, not keystroke by keystroke, and the
button carries a warning that a direct edit should be made only by someone confident of its
effects. On Apply the text is validated against the schema before it replaces the live document;
if it fails, the errors are listed above the text, each with the path in the document it refers
to, the text stays editable, and nothing is applied. After a successful apply the panel closes,
the map is redrawn from the document, and the dialog, if resumed, picks up from the AppSpec as it
stands. Cancel closes the panel with nothing applied and returns the person to where they were.
Superseded: the
2026-09-13 ruling of a read-only view (a document a person owns and controls should not be shown
without a way to change it; the tools that show a raw document beside a visual editor make it
editable). Rejected: never showing the document in the app, with the text visible only at export
and import; a third state of the header's workflow switch; showing the ledger and worklist;
highlighting the selected item in the text. Owned elsewhere: whether an applied edit counts as an
answer and what happens to items derived from a changed one (item 17, § 3 item 3); the
validation mechanism at the engine boundary (§ 3 item 8). Not drawn.

**9. Export and open a file — ruled.** Export is the AppSpec document as a JSON file,
downloaded by the browser when the header menu's Export is chosen: no dialog, no confirmation.
It works at any time, finished or not, and for a person who continued without signing in; only
Generate is gated on completeness. The file holds the document alone, as the advanced panel
shows it (item 8), not the session ledger or worklist. The file is named after the app with an
`.appspec.json` ending.

Open a file reads such a file back in, through a file picker. It has three doors: the header
menu's "Open a file", beside Export, live for everyone on every screen that has the menu; the
shelf's tile after New app (item 3), for a signed-in person; and the opening card's fine
print, "Saved an app as a file? Open it here." (item 1), for a person arriving with a file. From
the card the text card and the framing and name cards are skipped, since the file answers
them, and the sign-in card (item 2) comes up over the file's app with the returning-visitor
hint: keep working on this app in the browser, or sign in to save it to a repo. That card
keeps its ←, which leads back to the opening card (ruled 2026-11-22). For a signed-in
person the file opens as a new app in the repo, from any door, and is saved at once (item 10).
For a person who continued without signing in the browser holds one app, so opening a file from
the menu replaces it: an inline confirm says so and offers Export first. Rejected: export meaning the generated app, which is what the old builder's "Download
ZIP" on its Generate panel did (the generated app is Generate's output, item 11); a dialog
offering a choice of what to export; the menu as the only door, which a person arriving with a
file would not know to look in. The card's link is drawn in scene 9 of
`mockups/ui-17-tour-owner-header.html` and the shelf's tile in
`mockups/ui-13-dashboard-modes.html`; the replace confirm is not drawn.

**10. Save to PDS — ruled.** Saving is automatic: each change to the AppSpec is saved to
the person's repo a moment after the last edit, so a burst of edits is one write, and there is
nothing to press. A new app is saved first the moment the builder opens, with the document as
it then stands, so it exists in the repo before any work and its address always finds a record
(§ 3 item 9, 2026-11-08). An app opened from a file (item 9) or moved in from the browser at sign-in (item 2)
is saved at once. "Save to PDS" stays in the header menu as a way to save now without waiting.
Beside the app name in the header, a mark shows the standing state in one of a fixed set of
words: "Saving…", "Saved", "Unable to save", "Changed elsewhere"; for a person who continued
without signing in, "Saved in this browser". The mark is a button: clicking or tapping it opens
a small popover under it with the full reason and the actions, the same at every screen width,
so nothing depends on hover and the header never holds text of unknown length. Under "Unable to
save": the reason as returned, and Retry; the person keeps working, and the mark stays until a
save succeeds. Under "Changed elsewhere": every save first checks that the record in the repo is
the one this session last loaded or saved; if another session has changed it, the save is
refused, the mark changes, and the popover opens by itself, since the person must choose:
Reload, which replaces the workspace with the repo's copy, or Overwrite, which saves this
session's copy over it. One record holds at most 500 KB, about a third of a novel; a larger
app is refused, with the size as the reason. Rejected: saving on request only; a mark that
flashes and vanishes, which is the old builder's button; the reason on hover; the reason
inline, or truncated, in the header. The pattern is Google Docs' and its peers': a fixed short
status in the header, the long reason one click away. What the record holds (the document
alone, or with the ledger and worklist), where else a copy lives, and how the version check is
done are § 3 item 5 (ruled 2026-11-07: the whole snapshot, the repo only, the put request's
content-hash check). The mark and its "Unable to save" popover are drawn in
`mockups/ui-11-notices.html`; "Changed elsewhere" and "Saved in this browser" are not drawn.

**11. After Generate — ruled.** The button is ruled (item 4). Clicking it when enabled opens a
modal, the generate dialog, in the manner of the old builder's confirm. It asks the old builder's
Generate questions, a description and an author (the app name is already the first answer).
Generate always builds the app and puts it on the person's dashboard: that is its outcome, with
no choice asked and no public address needed (§ 7 item 6 point 6). Three optional extras are
ticked on or off: deploy to an address under the wizard's origin, a source download as the
old builder made, and listing in the library, which when ticked asks which picture the entry
shows, none, the wizard's or one with the author's data (§ 7 item 17 point 1). Deploy starts
ticked; the download and the listing start unticked. For an app already listed the listing
tick reads "Keep listed in the library" and starts ticked; unticked, that Generate removes the
listing, and the list of what will happen says so. A listing can also be removed from the
app's tile on the shelf (§ 7 item 17 point 1). Ruled 2026-11-18 (§ 6 item 19): the wizard stops
serving an app's files once nobody has opened the app for 12 months, wherever it runs, a
dashboard, a public page or its own address, and whether or not its author is still about.
The wizard serves the files, so it knows when an app was last opened without tracking any
person. The design stays in its author's repo, and the author's next Generate serves the app
again; what a pane shows meanwhile is § 7 item 15 case 8. Without the rule every app an author walked away from would be served for good. The dialog then
lists what will happen: the lexicons that will be published, named one by one, the build, the
permission the app will ask for, the deploy, the download, the listing; and a single button
starts it. Lexicons are published as part of generating, as the old builder did,
so the list doubles as the confirm. When the app has a private type, the publish step is not
finished until that type's storage description can be found, since a server that looks too
early refuses the app's sign-in for half an hour (§ 6 item 22, 2026-11-21). The permission step waits for a press: its row
carries a button, and the button opens the server's consent screen in a popup, as collecting
an app does (§ 7 item 9), since the app runs on the dashboard as the person and needs its own
grant. The step cannot open the popup itself: a browser lets a page open a window only in the
few seconds after a press, and the press of Generate is by then past (ruled 2026-11-22). The
lines of the list of what will happen are sentences in the future tense with the thing as
their subject, to match the heading, as in "The app will be built and put on your
dashboard."; once the run starts the same lines are steps with short labels, as in "Build the
app and put it on your dashboard" (ruled 2026-11-22). The sentences that name the person's
server say "your PDS" (ruled 2026-11-22): the list's "Your PDS will ask you to allow the
app.", the step's "Ask your PDS for the app's permission", the waiting row's, and § 6 item
24's line; with them the two shelf confirms of § 7 item 13 and § 6 item 22's reason. Refused, by the person or by a server still holding its old copy of a
regenerated app's permission file (§ 6 item 24), the app is still built and placed, and its pane shows "needs a
new permission" with a button that asks again (§ 7 item 9 point 5).
The same modal shows progress step by step, since a build or deploy can take time; a download
needs no progress of its own, the browser's download UI handles it. The steps run one at a
time in the order the list gives them (ruled 2026-11-22): nothing else runs while the
permission step waits; a failed step stops the ones after it, the listing after a failed
deploy included; a refused permission does not, its row being neither done nor failed, and
when it is the server that refuses (§ 6 item 24) the step does not wait for a press, the
refusal coming before any window is needed. While the run goes on the dialog has one button,
"Stop generating" ("Stop updating" on an update), and no Close (ruled 2026-11-22); what
stopping does, and a step that hangs, are item 13's. When it finishes the modal
reads "On your dashboard" with a link that opens the dashboard with the app in view, and the
deployed address with its open link when there is one; the finished card (item 7) says the
same from then on, in that item's form, and the app's tile in arrange mode (item 3) gains the address too. The
dialog running, done and with a permission refused is drawn in
`mockups/ui-27-generate-dialog.html`, scenes 1, 2 and 5, ruled as drawn 2026-11-22, the words
on screen with them. Rejected:
a dialog that makes the person choose between the page and a deploy, since the page is where
every built app lives and deploy is an addition, not an alternative; the deploy and the
listing going ahead while the permission step waits, which leaves the list no longer read
from top to bottom; a Close that leaves the run going, which needs a notice outside the
dialog for the result; the button reading "Stop", or "Cancel", which the dialog's first
screen already uses to mean nothing happens.

Once an app is built the button reads Update: from the end of the build step, when the app is
on the dashboard, however the run ends after that (ruled 2026-11-22; item 13). Updating replaces the dashboard copy and, if the
app is deployed, the deployed version; the old one is not kept. The three extras are asked again
each time, the listing and its picture included; they start at their starting ticks every
time the dialog opens, the ticks of a run that failed or was stopped not kept (ruled
2026-11-22). A change that would break the
records people have already written, such as a removed or retyped field, is warned about in the
generate dialog before the person confirms. Both are drawn in `mockups/ui-02-incomplete.html`,
ruled as drawn 2026-11-22: the button, the dialog's title and its start button read Update,
the list says the version there now is replaced, and the warning is a box above the buttons
naming the change, what it does to the records already written and the two ways out, going
back or updating anyway. They are placed in the dialog as `ui-22` scene 4 draws it. No line by
the button gives the deployed address.
Ruled 2026-11-17 (§ 6 item 15). The author starts as the signed-in handle and can be changed;
for a person who continued without signing in it starts empty. That person can generate, and
gets the download only, deploy and the listing unavailable, since the dashboard needs a sign-in
and a deployed app runs as its author's entity (§ 7). Publishing a data type needs a sign-in
(§ 3 item 6), so their new data types are not published: the downloaded app carries the
definitions itself and works without them in the registry, a person's server storing records of
a type it cannot look up. With no handle to name such a type from, the browser makes the name
up when the type is created: the plain name the person sees, such as `todoItem`, under a
random first part and the marker `unpublished` where a published type has `temp`,
`place.starting.<random string>.unpublished.<name>`. The random part is sixteen lowercase
letters and digits, the first a letter (amended 2026-11-18); nobody reads or types it. It is
drawn once for the app and kept in the document, so nothing new is stored in the browser and
nothing reaches the wizard's server. It cannot meet a signed-in person's names, which begin
with a reversed handle and so with a real top-level domain, which such a string will not be.
Between two people not signed in nothing checks, and nothing needs to: the string has enough
possible values that a match is negligible however many apps are made. A notice
shows once per app, when the person makes their first new data type, and does not stop the
work: the type will not be published and its name is a placeholder; signing in gives a
published type under their own handle. The generate dialog says the same in its list of what
will happen, where the published names would be. A private type's storage description goes
unpublished with the type, so this person's download does not ask for private storage and its
private features show as unavailable (§ 6 item 15, 2026-11-21); the dialog's list says that too,
and a line under the private switch says it when a type is marked private (§ 7 item 15 case
7). When the person signs in later the type takes
its name from the handle and is published at the next Generate; records an earlier download
wrote under the placeholder name are left behind, and both notices say so. Generating again
without signing in sends nothing anywhere, so there is nothing to overwrite; the warning about
breaking records applies as for anyone, checked against the last generated AppSpec kept with
the app in the browser. An app that uses only existing data types generates the same way with
no notice. Rejected: Generate requiring a sign-in whenever the app makes a new type; publishing
without sign-in under a name the person picks, first come first served; publishing without
sign-in under a random name with a secret in the browser to recognize the person's return,
which would be the first thing stored that identifies a browser to the server; a first part
the person picks, or none, since two makers' `todoItem` would then share one place in the repo
of anyone using both apps. The dialog for a person not signed in is drawn in
`mockups/ui-27-generate-dialog.html` scene 3, with and without a private type, ruled as drawn
2026-11-22, the words on screen with it: the author box starts empty, and the choices that
need a sign-in are grayed out, with the reason on hover, "Needs a sign-in: a running app runs
as its author", both kept from the earlier form in `mockups/ui-02-incomplete.html`, which is
not built from; the download is ticked and cannot be unticked, being all Generate makes for
this person; and Generate closes the dialog to the browser's download, with no progress
screen. The notice is not drawn.
The warning about breaking records checks against the last generated AppSpec, kept in the app's
record (ruled, § 3 item 7, 2026-11-07). Failures,
the deploy service or the lexicon publish failing, are item 13's.

**12. Narrow screens — ruled.** Below the phone breakpoint the workspace is an accordion of
three panels, answers, requirements and the app diagram, with Generate pinned below them. The
diagram panel holds the whole drawing, stacked top to bottom: the data containers side by side,
the wide labeled arrows (item 14) redrawn to run up and down, the component tiles in rows, then
the view with its tabs and the device toggle above it; the desktop and tablet layouts are drawn
scaled down to the panel's width. The thin trace lines are not drawn. Opening a card opens the
panel it belongs to, with the card at the panel's top, the opened panel scrolled into view as
the old builder's accordion did (§ 2 item 6, 2026-11-02); the card's region is lit inside the
panel and the rest of the panel muted. Built after the desktop layout as its own tasks; the column
shell and the card stay independent of layout so the accordion is a layout swap. It ships in
the first version (ruled 2026-10-30), since with the line at 1024px it is also what a portrait
tablet gets. Drawn as phone 2 of
`mockups/ui-10-narrow.html`; phones 1, 3 and 4 are the rejected options. The breakpoint is
1024px (§ 7 item 19, ruled 2026-10-30), and above it the desktop layout folds its text column and
scales its preview to fit, as that item says. Ruled 2026-11-18 (§ 6 item 16). On a phone the
toggle starts at mobile rather than item 4's tablet, the one layout shown there at true size.
The manual workflow's drags work by touch in the stacked diagram as on desktop. Moving a
component tile, into a view, to a new place in it or to another view, can also be done by
taps alone, since that drag can run past the bottom of a screen that scrolls. A tap on a
component selects it and shows a button, "Place" on a tile in Components, which adds the
component to a view as the drag does, and "Move" on one already in a view. The button picks
the component up: it is filled in the accent, lifted and labeled "picked up", and a line
pinned above Generate names it, with "Put it back", which ends the move with nothing changed.
Every place it can land shows at once as a dashed strip in the accent, 24px tall, before and
after each component and filling each empty slot; a tap on one puts the component there. A
tap on a view's tab shows that view with the component still held. While one is held, the
layout's "+ col" and "+ row" are dimmed and do nothing. The two buttons show on a tap by
finger or pen at any width, and never on a mouse click, which selects as before. The same
move by keyboard is § 4 item 4 point 1's. Drawn in `mockups/ui-29-move-tile-taps-keys.html`,
ruled as drawn 2026-11-23, the words on screen with it. The buttons a large screen shows on hover over a slot (item 4),
the × that removes it and the small "+ row" inside a slot of a row with columns, show when
the slot is tapped: the tap selects the slot, a tap elsewhere hides them again. Drawn as
phone B of `mockups/ui-26-phone-slot-controls.html`. Rejected: those buttons shown all the
time, phone A, which crowds the scaled-down layouts and puts a × under a scrolling thumb.

**13. Errors and edge states — ruled.** Each case is shown with one of item 21's notice
elements; none adds an element of its own. Drawn, for the two new elements, in
`mockups/ui-11-notices.html`.

- The engine failing on a question, unable to produce the next one or refusing the answer just
  given: the open card keeps its body and the answer typed in it, a failure strip under the body
  gives the reason as returned, and Next becomes Retry (item 21); the map stands as it was. When
  Retry succeeds the next card comes up as if Next had worked. The engine runs in the browser
  (§ 3 item 1), so this is never the network case below.
- The network gone: the banner (item 21), "Can't reach the server" with Try now, staying until
  it can. The
  person keeps working, since the workspace is local; the header mark reads "Unable to save"
  (item 10) and the pending save runs when the network returns; a lexicon or Inlay search (item
  15) shows its failure in its card in place, with Retry; a deploy shows the step that failed
  (below).
- Leaving the page with unsaved changes: for a signed-in person saving is automatic (item 10),
  so the only window is a save in flight or refused; while the header mark reads "Saving…",
  "Unable to save" or "Changed elsewhere", leaving asks with the browser's own leave-page prompt,
  and otherwise nothing asks. A person who continued without signing in is saved in the browser
  the same way and is never asked. No dialog of the wizard's own, since browsers allow none there.
- An app that cannot be opened, whether the record is missing, over the size limit (item 10),
  malformed, or from a newer version than this wizard reads, or a file that is not an AppSpec:
  the workspace does not open. On arrange mode's shelf (item 3) the tile shows the reason in
  place and, for a repo record, Download as-is, so nothing is lost; its × still deletes. Reached
  by its own address (§ 3 item 9), a record that is there and cannot be read gets a page of the
  not-found page's shape (§ 7 item 4 point 2) with the reason, Download as-is and a link to the
  dashboard, and an address with no record gets the not-found page itself (ruled 2026-11-22). A
  file that will not open shows the reason in place wherever it was opened from, the menu entry, the
  shelf tile or the opening card's link (item 9), and the app already open is untouched.
- A step of the generate run failing partway (item 11): the generate dialog's step list shows
  the failed step with the reason as returned, in the failure block under the step, the steps
  before it as done and the ones after it not started, and offers Retry,
  which resumes from the failed step and leaves the steps before it done, and Close, both in
  the dialog's bottom row. Every step has a time limit, and a step past it counts as failed
  with that as its reason, so a step that hangs cannot leave the dialog running; how long the
  limit is is the build's to set, listed for the user at the merge (ruled 2026-11-22).
  Lexicons already published stay published and are listed as such
  the next time the dialog opens. The app's deployed state is what it was before. A run that
  fails before the build step finishes leaves the button Generate or Update as before; one
  that fails after it leaves the app on the dashboard and the button reading Update (item
  11), and the dialog says what stands before what is missing (ruled 2026-11-22). After
  Close, Update builds again from the builder, replaces the dashboard copy and deploys;
  rejected, a deploy on its own, which would let the two copies differ.
- The person stopping the run with "Stop generating" (item 11; ruled 2026-11-22): the dialog
  stops at once, with no question first. The step in hand is given up and none after it
  runs; nothing done is undone, and a step given up may still have landed, which does no
  harm since running a step again is safe (§ 6 item 20). The dialog shows the step given up
  with a stop mark and a plain note under it, not the failure block, and offers "Continue
  generating" ("Continue updating" on an update), which resumes at that step, and Close. The
  button afterward follows the same rule as after a failure. Rejected: "Keep generating",
  which is what a button says to decline stopping a run still going.
- Both are drawn in `mockups/ui-27-generate-dialog.html`, ruled as drawn 2026-11-22, the
  words on screen with it: scene 4, a step failed, by an error and by passing its time
  limit; scene 6, the dialog opened again after Close; scene 7, the deploy failed after the
  app was placed; scene 8, stopped by the person. A refused permission is item 11's.
- A failure the page did not expect: the banner with the reason and Reload; the AppSpec is
  wherever item 10 left it.

Rejected: a message that flashes and vanishes (item 10's rejection, held for every case); a
leave-page dialog of the wizard's own; the workspace opening empty on an app that cannot be
opened. Ruled 2026-11-19 (§ 6 item 20): publishing a lexicon a second time is harmless, so
Retry may repeat a step, as long as the publish route is built as § 2 item 4 requires. Ruled 2026-11-18 (§ 6 item 17): the sentences of each notice are written by the worker
building it, under § 4 item 6 point 3, in the style of the spec's text and listed for the user
at the merge. The words this item and items 10 and 21 already give stand as written, and a
reason that comes back from the engine or a service is shown as returned. Rejected: every
sentence written into the spec first, since they are easier to judge on a real screen. Also
rejected: the network case
shown by the header mark alone, with no banner, since the banner does not block; Retry after a
partial deploy starting the whole run over, since the dialog already shows which step broke.

### The dialog and the map

**14. How the map answers the dialog — ruled.** While a card is open its region is highlighted
and the others muted. When an answer changes the map, the changed item slides in, fast (under a
second), and the next card opens when the slide ends. Two kinds of connection are drawn and look
different on purpose. Inside the diagram, wide labeled arrows point the way a record moves: an
action that creates, updates or deletes points from the component to the data type; a read
points from the data type to the component it feeds, labeled `list` for a list, otherwise the
thing fed (`profile`), otherwise `get`. Outside the diagram, thin trace lines mean only "came
from" and appear for the selected item alone (click or keyboard), in both directions. Between an
answer and a requirement the line loops through a gutter at the left edge of the box's lists and
never crosses the box's border.

**15. How each kind of question is presented — ruled.** Every control is ruled in words and
drawn and accepted (scenarios A to F of `mockups/ui-09-question-cards.html`). Each question's words are decided per question
as its card is drawn. The wizard flow (`notes/wizard-flow.md`) already types every
question by one of four response modes: a choice from a list, free text, words picked out of the
person's own earlier text, and a sub-flow. Read across its twenty-one templates and four
sub-templates, the card needs these controls:

- a short fixed list of two to four options, the commonest case (archetype; the two classifying
  questions; keep as one or break down; several or one; has a name; required or optional; upload
  or link; collaborate or not; where records come from; the generation gate's build, remove or
  covered). Drawn already as the option rows in `mockups/ui-04-layout-d.html`.
- a list that grows with the document: an existing data type, requirement, component, view or
  read to attach, join, place or drive. These stay short: one row per item of one kind.
- one line of free text: app name, type name, view name, field name, an enum value, an authority.
  A name already in use by another item of the same kind shows a sentence under the box saying
  so, and Next stays disabled until it is changed (carried from the old builder's prompt dialog,
  § 2 item 5, ruled 2026-11-02); what counts as the same name is § 3 item 8's.
- a sentence or more of free text: an intent, a plan.
- words picked from the person's own answer (the flow's select-from-prior-text): the verb and
  object of an action, a plan, a name. A text box pre-filled with the sentence,
  which the person cuts down to the words they mean and may correct; one control everywhere,
  keyboard-friendly. Drawn as scenarios D and J of `mockups/ui-09-question-cards.html`, the
  answer quoted above the box. Rejected: highlighting words in the quoted sentence; tapping word chips.
- a repeated entry with "add another?": fields, enum values, authorities, views, a read's inputs.
  One card for the whole loop, listing what has been added so far above the
  entry row, with "no more" as the escape (`mockups/ui-09-question-cards.html`, scenario A, the
  inputs step). Rejected: one card per entry with the running list left to the column.
- a pre-filled text to confirm or edit: the conflict inbox's two
  descriptions, the default menu, the one-view default.
- a search over the network's published data types, for adopting one that already exists (the
  "already out on the network" choice when a data type is attached). Carried from the old
  builder's data panel: search by name or NSID with suggestions as you type, or browse popular
  types by category and sort, then a preview of the type's fields before adopting it; an NSID can
  also be typed directly. The flow's capture of the NSID is filled by this control, so the flow
  itself does not change. Drawn as scenario C of `mockups/ui-09-question-cards.html`: a wide
  card with the two tabs, then a preview card whose primary button reads "Adopt this type".
- an escape beside the options: neither, both, that's everything, nothing else, skip for now.
  Skip for now is drawn as a button in the card's bottom row, on every card but the two item
  5 names.

A question is a run of small cards, one step per card, with a step counter
(drawn in `mockups/ui-09-question-cards.html`, scenario A: the six steps of declaring a network
read). When a step needs a list or a form the card widens; it stays a card (scenario B: the
realization menu with a filter, then slot filling). The card never points the person at the
column's inline form. Every card has a Back that returns to the previous card with its answer
shown, so a wrong recent answer is corrected in place. What the engine does when an answer is
taken back, and how far Back reaches before it becomes item 17's pause-and-edit, is § 3 item 2
(ruled 2026-11-07): a stack of snapshots through the cards of the current run, no retract event.

Shown with a question when the template has one: a guidance hint under the prompt (the card's
"why" line as drawn); a disclosure after an answer (the enum removal value, the collaboration
consequence), shown and not gating. Prompt wording is a placeholder in the flow (OQ-flow-3) to be
settled with the mockups, so each question's words are decided here, per question, when its
card is drawn.

A question about an item that does not exist yet sits beside the column
the item will land in (data for "is this a thing you keep several of?", answers for a further
intent). The two questions that come before any item — the framing question (T0, advisory) and
the archetype with the app's name (T1) — are asked when the builder opens, before any other
card, for a person who came in through the app door (item 1). Drawn as scenario F of
`mockups/ui-09-question-cards.html`: a centered card, the held answer shown on both cards, no
workflow chrome, the framing question skippable and the name-and-kind card not; drawn over the
muted gallery, ruled 2026-10-09 as over the muted workspace on every path (item 2). A signed-in person who starts a
new app from arrange mode's New app tile meets the same two cards in the same place, with no
held answer shown since no text card was asked. A person who
continued without signing in (item 2) meets the same two cards centered over the muted
workspace, the answer already in Answers and not repeated on the card.

The two menus that grow: the field-type menu is ten fixed rows, the eight
kinds plus "a reference to another data type" and "a list of references to another data type";
picking either asks a second card for which type, listing the app's types with the one being
edited shown as "another one of these". The realization menu shows the fifteen built-in kinds as
tiles with a filter above them (scenario B); the Inlay components below are reached through the
search-with-preview control, the same control as the lexicon search, since their number is
network-sized. For Inlay the control is one list filtered as the person types, with the
components whose declared "accepts" names the data type's published NSID first and the rest
behind a "show incompatible" toggle, not the lexicon search's two tabs: there is no name search
and no popularity source for Inlay components, only a fetched list from known authors, about
twenty today (§ 2 item 4, 2026-11-01). The field-type menu and its second card are drawn as scenario E of
`mockups/ui-09-question-cards.html` (name, the ten rows, which type, required or optional).

Sorting an answer, ruled as drawn 2026-11-27 (scenario H of
`mockups/ui-09-question-cards.html`): two small cards beside the answer, titled "About this
answer", counted 1 of 2 and 2 of 2, the person's sentence quoted on each, no explanation.
The first asks "Does this involve information the app saves, such as things added, looked up,
changed or removed?" with "Yes, it involves saved information" ("Like items on a list, posts,
or bookings.") and "No, nothing is saved" ("Like a timer, a page of instructions, or a button
that changes the screen."); under "Or", the two ways out, drawn dashed as every way out is:
"Both: it shows saved information, and the person uses it on the screen" ("Like picking a
saved recipe to start a timer. It becomes two requirements.") and "None of these: keep it as a
note" ("For wishes about how the app looks or feels. It stays in Answers, and the wizard moves
on."). A way out ends the question on the first card. The second asks "Is this something the
person does, or something the app shows them?" with "The person does it" and "The app shows
it", each second line following the first card's answer: after Yes, "Like adding an item or
booking a time." and "Like a list of items or a profile."; after No, "Like starting a timer or
switching a setting." and "Like a heading or instructions." What each choice settles: Yes or No
whether the answer involves saved information, the person or the app who does it, Both a read
then something the person does on the screen, None of these the answer kept as a note; the
engine takes the whole answer once, after the second card or after a way out.

Keeping an answer as one or breaking it into pieces, ruled as drawn 2026-11-27 (scenario I of
`mockups/ui-09-question-cards.html`): a small card beside the sorted answer, titled "From this
answer", the person's sentence quoted. It asks "Is this one requirement, or several?" with
"One requirement" ("It goes to Requirements as you wrote it. The next question words it.") and
"Several requirements" ("You name each piece, and each goes to Requirements on its own.").
After Both on the sorting card, the first choice reads "Keep it as the two" ("One shows the
saved information, one is what the person does with it on the screen. The next questions word
each."). One goes straight to the next card; no step edits the kept sentence. Several opens a
second card, "Name each piece of your answer.", explained: "Cut the sentence down to one piece
and add it, then the next. If a piece is already in Requirements, pick it below instead, and
your answer will be linked to it. Two pieces at least, one of them new." Under "Pieces so far"
each piece shows its words and kind, marked new or already in Requirements. Under "Add a
piece", the box pre-filled with the sentence, a dropdown "the person does it" or "the app shows
it" set to the answer's sort, and Add; after Both, the dropdown reads "it shows saved
information" or "the person uses it on the screen", the first piece starting on the first and
every later piece on the second. Under "Or it is already in Requirements", a list of the
requirements made, and Add; then "No more pieces", drawn dashed, which ends the card once there
are two pieces, one of them new. What each choice settles: One the answer kept whole, one
requirement or the two after Both, its text the answer's; Several each new piece with its words
and kind, and each picked requirement linked to the answer. The engine takes the whole answer
once, after One or after No more pieces, and refuses a broken-down answer with fewer than two
pieces or no new one, writing nothing.

Wording a requirement kept as one, ruled as drawn 2026-11-27 (scenarios D and J of
`mockups/ui-09-question-cards.html`): a small card beside the new requirement, the answer
quoted above the box and the box pre-filled with it. Something the person does asks "Trim this
down to the action and what it acts on." (scenario D, accepted 2026-09-20, its question
reworded). Something the app shows asks "What does the app show? Keep just those words."
(scenario J), explained, for saved information: "Your answer is kept as you wrote it. This
names the one thing the app shows, in your own words; correct them if they are not quite
right. The next question picks the saved information it shows."; for nothing saved: "Your
answer is kept as you wrote it. This names what the app shows and what it is for, not the
words on the screen; those are written when it is placed on a screen." A piece named on the
pieces card is already worded and meets neither card.

Attaching saved information to a requirement, ruled as drawn 2026-11-28 (scenario K of
`mockups/ui-09-question-cards.html`; scenario C step 1 is the same card): a small card beside
the requirement, titled "Attaching saved information". It asks "What saved information does
“<requirement>” involve?", explained: "Pick the kind of saved records this uses. An app can make
a new kind, or use one someone has already published, so it reads and writes the same records
as their app." Under "Already in this app" each data type, with its kind and field count or its
published name; under "Or", "Something new" ("you describe it, field by field") and "Something
already out on the network" ("find a published kind and use it"), which opens scenario C's
search. Once one is attached, the card is asked again: "Does “<requirement>” involve any other
saved information?", explained: "Some requirements use more than one kind, such as a list that
shows items and the shops they come from. Most use one." "Nothing else", drawn dashed, leads,
naming what is attached; then the same choices, a type already attached greyed and marked
"already attached", not choosable. Skip for now is the bottom row's button, the shared skip
of item 5, after which the requirement goes on to grouping into components. What each choice
settles: a type in the app `{ choice: "existing", dataTypeId }`, Something new
`{ choice: "new" }`, a published kind `{ choice: "already-on-network", name, nsid }` sent from
the search card's Adopt, Nothing else `{ choice: "nothing-else" }`.

**16. The two workflows — ruled (three until 2026-09-23).** The dialog workflow is the default: the wizard asks, the
person answers, the map fills. The manual workflow is opened by choice and builds too: clicking
a column widens it and shows the add/edit form inline under its items, where the person adds,
edits or removes items directly; in the diagram a component tile can be dragged into a view,
reordered inside it, or moved across views, and a view's layout edited (item 4). The one thing
the manual workflow does not do is draw a data connection by hand (rejected below). A person can
switch at any time on the same AppSpec; the header names the current workflow, with Resume beside
it when paused and "Switch to dialog workflow" beside it when manual. Switching back to the
dialog, the wizard picks up from the AppSpec as it stands. → The engine must be able to work out
what to ask next from the AppSpec alone, since it may have been edited by hand. Ruled at § 3 item 3
(2026-11-07): the UI hands in the changed document, the engine's sweep finds the next question, and
the engine's one incomplete list tells the UI what a manual edit leaves open. Rejected: a drawer sliding in for forms; re-hosting the
old builder's logic on the new columns as an intermediate step.

### Going back and changing

**17. Changing an earlier answer or item in the dialog workflow — ruled.** Pause, click the
item, edit it, resume; the dialog continues with whatever the engine asks next given the change.
There is no "change this" path inside the card for items further back; the card's Back (item 15)
covers the recent answers of the current run. Where the edit happens depends on the kind of
item: an answer or requirement is edited in the left box's inline form (item 16); a component
or view is edited in the diagram (item 4); a data type is edited in a form opened by clicking
it in the diagram, never as text in place, since its fields, kinds and network lexicon need a
form. The same forms serve the paused dialog and the manual workflow. The first answer, the
opening question, is an answer node like any other and changes the same way; a person whose
idea changed wholesale starts a new app from arrange mode's New app tile (item 3); it is never deleted (item 18). Items derived from the changed
one stay as they are; the engine re-asks only about the changed item (§ 3 item 3, 2026-11-07). Rejected:
the first answer as read-only.

The data type's form, drawn in `mockups/ui-30-data-type-form.html` and ruled as drawn
2026-11-23, the words on screen with it. It opens as a panel beside the type's card with an
arrow on the card, in the dialog card's frame, 480px wide; everything else on the screen is
dimmed and cannot be clicked until it closes. Nothing changes in the app until Save; Cancel,
Esc and the × in the corner close it and drop what was not saved, without asking. For a type
the person made it holds, in order: the name; whether a person keeps several or just one; the
fields; and the Private switch with its line (§ 7 item 12), the text beside the switch
reading "each person's records can be read only by them". It holds no description and no
published address. A field is one row, a name, a kind from item 15's ten rows and a
"required" tick, in the order added, with a second line for a kind that needs more: which
type a reference points to; the values of a fixed set; whether a file is uploaded or a link;
the catalogs an outside reference may point to, "any catalog" when none is named; and for a
list of smaller records the details each one has, rows of the same shape whose kind menu
leaves out a list of smaller records. A field's × shows on hover, and always on a screen
without hover; it removes the row with no confirm, as does a detail's, a value's and a
catalog's, a field not being one of item 18's five kinds and Cancel bringing it back. A name
already in use (§ 3 item 8) turns its box the warning color, shows a sentence under it and
disables Save: "Another data type is already called “Profile”. Choose a different name.",
"This data type already has a field called “name”.", "This list already has a detail called
“shop”.", and for a name with no letter or digit "A name needs at least one letter or
digit."; a new field with its name still empty disables Save with no sentence. A row,
"Working together", shows only when the app reads the type from other people's repos, which
is when the flow asks its question: "The same ones" or "Each their own", in the warning
color with "not chosen yet" until answered; "The same ones" adds a locked field, id, "filled
in by the app". At Save the builder first asks the engine what the changed type would leave
incomplete (§ 3 item 3): when a list is sorted by, filtered by or started from a field that
was removed, the inline confirm takes the bottom row's place, as in "“Item list” is sorted by
“addedAt”, which you removed. It will be marked incomplete.", with "Save anyway" and "Go
back"; after "Save anyway" the component carries the mark and the gate lists it. A renamed
field is not a removed one: Save carries the new name into the lists that name it. The
document does not record which fields a component shows, only how a list is fetched, so the
check catches nothing else. A type adopted from the network has the same form with its name
changeable, "Published as" and its address under the name, its fields listed and locked
under "Its fields are set by the published definition, so none are changed here.", several
or one read out as a sentence, and no Private switch; there is no swapping it for another
published type. Not drawn: the form on a phone.

**18. Deleting an item — ruled.** Delete lives where the item is edited (item 17): a small × shown
on hover, and always on a screen without hover (§ 7 item 19, ruled 2026-10-30), in the manual
workflow or the paused dialog, on an answer or requirement card in the
left box, on a data type's card, component tile or view tab in the diagram. It is the
slot's × of item 4 applied to every item. A data type is also deleted from its form (2026-11-22),
there by a Delete button in the bottom row opposite Save and Cancel, in the warning color, the
confirm taking the bottom row's place; the × in the form's corner closes the form without
saving, as Cancel does (2026-11-23). There is no delete inside a dialog card, since a card
is either unanswered or being replaced. The shelf tile's always-visible × (item 3) stays as drawn.
Every deletion asks inline before it happens, Remove / Keep, so a stray click removes nothing;
the confirm names what will be left incomplete when there is anything.

Answers, requirements, data types, components and views can all be deleted, with one
exception: the first answer, the opening question's, shows no × and is only changed (item 17).
The UI knows it by position, the first entry of the answers list in capture order; the only way
past is the advanced panel's text edit (item 8), whose Apply carries a warning, and the engine
then asks the opening question again. The answers the engine needs for its own questions, the
name, the archetype, whether a data type is kept several of, are not answer cards at all: they
are fields, edited where they live. Every answer card is a free-text intent.

Only the item goes. Whatever pointed at it stays and carries the incomplete mark (item 4), with
the hover text saying what is missing, and the generation gate lists it (item 6). One exception:
deleting an answer removes it from every requirement it points at, and a requirement goes when
its last answer goes, since a requirement is the answer said again in structured form and is
never authored apart from one. An answer whose last requirement is deleted stays, and carries
the same incomplete mark and hover text as an answer never made a requirement, "Not yet a requirement. Decide whether this is
something the app must do, or leave it as a note."; the confirm names it (2026-11-22). Data types, components and views are built things and survive
the deletion of anything above them. The cases this leaves for the gate, beyond the three it
already catches (an unbound requirement, an unplaced component, a page nothing reaches): a
data type nothing uses; a component whose data type or requirement is gone; a composite whose
child component is gone, which reads as a view with an empty slot; a menu item pointing at a
view that is gone; and, not a deletion in the builder but the same shape (2026-11-01, out of
§ 2 item 4), a component realized by an Inlay component whose record its author has since
deleted, which the old builder marked "Template no longer available". Each is a record in the
engine's incomplete list, and the gate's card offers remove or fix by hand (§ 3 item 3, 2026-11-07);
the wording per case is the flow's. Rejected: a
cascade that takes everything derived from the deleted item; a confirm that offers both; hiding
the × on answers the engine needs (there are none as cards); dropping the first-answer
exception. There is no undo of a deletion in v1 (item 19). Drawn in `mockups/ui-04-layout-d.html` (the ×, the
confirm, the dangling mark), ruled as drawn 2026-11-22, and `mockups/ui-02-incomplete.html` (a
dangling component in the Generate list), ruled as drawn the same day on the builder as `ui-04`
draws it. The Delete button in the data type's form is drawn in
`mockups/ui-30-data-type-form.html`, ruled as drawn 2026-11-23. The confirm's second line begins
"Marked incomplete:" (2026-11-23). Not drawn: the × always shown on a screen without hover, built from the words.

**19. Undo — ruled.** There is no undo in v1: no shortcut, no menu entry, no "Undo" after a
delete. The ways back are the card's Back (item 15), which re-shows a recent answer for
rewording; changing an earlier item (item 17); and deleting it (item 18). A wrong deletion is
redone by hand, which is why every deletion asks first. An undo is not in the first version and
no shape is chosen for a later one (§ 6 item 2). Not drawn: nothing to draw.

### Look

**20. Theme — ruled.** The old builder's dark theme with cyan accent, built as the first of
swappable themes. Every appearance value (colors, font families and sizes, spacing, corner
radii, border and line thickness, shadows, animation timing) is a named design token in a CSS
custom property; components refer only to tokens; a theme is one file that sets every token.
Structure (a card's layout, where its buttons sit) is code, not theme. The buttons, forms and
styles in `mockups/ui-04-layout-d.html` are the reference look. No variation mockups before the
first tasks.

**21. The notice elements — ruled (an eighth added 2026-10-10, a ninth 2026-10-17).** The page
has nine ways to tell the person something, each for one kind of situation. A new situation is
assigned to one of them; a tenth is a ruling. Five are ruled where their items are and named here
in one place; two are new, drawn in `mockups/ui-11-notices.html`; the eighth was added for the
personal page; the ninth is the tour.

- The item mark (item 4): a dot and border in the warning color on one item, hover or tap text
  saying what is missing and how to fix it. For a state of one item the person can fix.
- The disabled control (the header menu; item 4's Generate): the control stays where it is,
  dimmed, with a short hover or tap text saying why. For an action not available right now.
- The inline confirm (items 4, 9, 18): asked in place, one sentence saying what will happen, two
  plain choices, nothing happens until one is chosen. For an action about to remove or replace
  something.
- The header mark (item 10): a fixed set of short words beside the app name, the reason and the
  actions in a popover one click away. For the standing state of the app as a whole. Every
  popover, this one and the status popover of § 7 item 2 included, closes on a click anywhere
  outside it (ruled 2026-10-26).
- The modal (items 6, 11): takes the screen for something that needs it, a list to work
  through or a process with progress and a result. Never for a plain message. A failed step
  of the generate dialog shows the card's failure block under that step, with Retry in the
  dialog's bottom row beside Close, where the dialog's buttons are, not in the block (item
  13; ruled 2026-11-22).
- New, the card in place: an open dialog card, or a search inside one, shows its own failure
  inside itself, under its content, with the reason and Retry as a button in the failure block,
  keeping what the person typed;
  when Retry succeeds the dialog moves on exactly as if the first attempt had, and the next
  card is the only confirmation. For a failure of the one thing the person is doing. Rejected:
  the failure replacing the card's content; Retry as a link in the block's sentence.
- New, the banner: a full-width strip under the header, one sentence and at most one action,
  the button set right after the text rather than at the far edge, staying until the condition
  clears; it never blocks the page. For a state the person did not cause and cannot fix in
  place: the network gone, the page in a state it did not expect. Rejected: the network gone
  shown by the header mark alone, with no banner; the button at the far right edge.

- New 2026-10-10, the first-time notice: a small card over the dimmed page, a heading, one or
  two sentences, and one or two buttons, the same layout every time so a person who saw one
  recognizes the next; the action waits until a button is pressed; shown once per repo, never
  again. For warning a person, the first time they do a thing, that it saves something to their
  PDS they might think private. Its three cases: the builder's welcome notice (§ 2 item 11),
  the first arrange (§ 7 item 7 point 2) and the first collection (§ 7 item 8). Drawn in
  `mockups/ui-15-library.html` scene 3 for the first collection and ruled 2026-10-11: a card over
  the dimmed screen, the heading naming the act and the app, "Collecting Grocery list", the two
  sentences, the buttons at the right. Ruled 2026-10-11: all three cases' headings name the act,
  "Collecting Grocery list" for a collection, and for the first arrange and the builder's welcome
  a heading of the same kind, worded where those cases are specified. The builder's welcome
  notice, the fullest of the three, sets a small heading over each of its two paragraphs, adds a
  line on the "?" menu, and carries "‹ Back to tour" at the left of its button row (ruled
  2026-10-29, § 2 item 11).
- New 2026-10-17, the tour: the screen itself muted, one part lit at a time with a sentence
  saying what it is for, stepped by arrows with Skip always there, shown once and replayable on
  purpose. For teaching a person a screen the first time they see it. Its two cases: the landing
  tour (item 1) and the builder's tour (§ 7 item 18).

Nothing flashes and vanishes; there are no toasts. The warning and error colors are theme
tokens (item 20); which one a notice uses is said per case where the case is ruled. The error
color and its glow are new tokens, added for these.

### Excluded, and who owns it

- Which question comes next and what it asks: `notes/wizard-flow.md` and the engine. This topic
  covers only how a question is shown (item 15).
- What the engine does with items derived from a changed answer, and what it must expose for
  manual edits: topic 3.
- How the AppSpec records view layouts and the breakpoints: roadmap C9 and C10.
- The personal page, collecting and combining apps: § 7; roadmap C11.
- Reusing the old builder's code: topic 2. Testing the UI: topic 5.

## 2. What to carry over from the old builder — `settled` (2026-11-04; items 1 to 3 ruled 2026-10-31; item 4 2026-11-01; items 5 to 7 2026-11-02; items 8 and 9 2026-11-03; items 10 and 12 2026-11-04; item 11 2026-10-29)

Its panel and dialog code, its column layout, its login and data-storage handling — or only
the ideas. (`../atproto-app-builder`)

**Scope list, drafted 2026-09-19; accepted as drafted by the user the same day, to be amended when the topic starts.** For each part of the old builder:
carry the code, carry the idea only, or leave it. Every item is _not discussed_ unless marked.
Standing rule (2026-11-01): extracting a useful function from the old code is preferred to
rewriting it, wherever in the old tree the function sits; that a file as a whole is left does not
decide its parts.

1. Sign-in and the signed-in header (`src/app/auth/`: the OAuth client for the browser, the
   login dialog, the header's sign-in state). Ruled 2026-10-31, in three parts. The OAuth
   client (`AuthService.ts`, with `shared/scopes.ts` and the worker's client-metadata route):
   carry the code. It is a thin wrapper over the atproto browser OAuth library holding two fixes
   learned the hard way, capturing the sign-in return parameters at page load before Vite or a
   router strips the URL hash, and retrying with the broad compatibility scope through a second
   client when an older PDS rejects the narrow one; both recur unchanged. Its scope names the
   old project record type and will name the new builder's own record types instead; the
   worker's route grows from two documents to one per app under § 7 item 9, the wizard's own
   among them, the same shape. The login dialog (`LoginDialog.ts`): carry the idea only, and
   § 1 item 2 already holds it, the card adapted from this dialog with its submit behavior,
   close, show signing in, redirect, and on failure bring the card back with the handle in the
   box and a sentence under it; the code is templates over a dialog element keyed by ids, and
   the card has another home. The header's sign-in state (`HeaderAuth.ts`): carry the idea
   only, the three states, Sign in, signing in with a spinner, and the handle; the code rewrites
   the old menu nav and calls the old state model. Ruled with it: where Sign out lives, which no
   menu of the new header had held; see *Across every screen* in § 1. The three test files
   under `tests/auth/` follow their code, item 10.
2. Project storage: the project record on the PDS, the local-storage copy, debounced auto-save,
   dirty detection, the project list and picker (`src/app/services/ProjectService.ts`,
   `PdsSaveController.ts`, `auth/ProjectPickerDialog.ts`). Ruled 2026-10-31, in five parts.
   The record service (`ProjectService.ts`): carry the code, reworked. It is a thin layer over
   the atproto client's four record requests, list, get, put and delete. Three things change:
   the record holds an AppSpec document rather than the whole old wizard state as one JSON
   string, its shape being § 3 item 5's; the create path's listing of every project to match by
   name, a guard against duplicates when local tracking was lost, goes, and § 1 item 10's check
   that the record in the repo is the one this session last loaded comes in; the 500 KB refusal
   carries as is, § 1 item 10 ruling the same limit. The debounced auto-save
   (`PdsSaveController.ts`): carry the idea only, which § 1 item 10 already holds, each change
   saved a moment after the last edit and Save to PDS in the menu as a save-now; the code is
   bound to the old buttons and to the "Saved!" flash § 1 item 10 rejects, and what replaces it
   drives the header mark and its popover. The local-storage copy (in the old state model):
   carry the idea only. It serves two ruled things, the app of a person who continued without
   signing in and the returning visitor's app, which sign-in moves to the repo and clears
   (§ 1 item 2; the mark "Saved in this browser", § 1 item 10); the old code keeps the whole
   state under one key and marks it stale after 30 days; § 3 item 5 (2026-11-07) stores the
   snapshot with no expiry, and a signed-in person keeps no copy. Dirty detection (the content hash against a
   snapshot of the last PDS save, in the old state model): leave it. Under automatic saving
   there is no unsaved state to warn about, and the one check that remains, another session's
   change, is made against the repo, not against local content; the idea is replaced, not
   carried. The project picker (`ProjectPickerDialog.ts`): leave it. The header menu holds no
   project picker (*Across every screen*, § 1); the dashboard's shelf is where a person opens
   their apps from tiles and deletes one by its × (§ 7 items 1, 3 and 14), and the sign-in flow
   never shows a list, § 7 item 1 answering the old post-login picker with the dashboard. Data
   side: the new record and the version check, both already on § 3 item 5 by § 1 item 10's
   ruling. The six test files, `tests/services/ProjectService.test.ts`,
   `PdsSaveController.test.ts` and the three `tests/state/WizardState*.test.ts`, follow their
   code, item 10 of this section.
3. Export: the shell around the old exporters, the Generate panel's confirm dialog that
   publishes the lexicons, builds and downloads (`views/panels/GeneratePanel.ts`'s dialog and the
   incomplete-data-types dialog in `export/OutputGenerator.ts`). Narrowed 2026-10-31 from "the
   zip and GitHub exporters and the shell around them": the two exporters go with the generator
   under roadmap C12, below. Ruled 2026-10-31: carry the idea only, which § 1 item 11 already
   holds, the generate dialog "in the manner of the old builder's confirm", the lexicons
   published as part of generating and the step list doubling as the confirm. Two of the old
   dialog's behaviors are replaced, not carried: "Download ZIP anyway" after a failed publish
   becomes § 1 item 13's Retry and Close, resuming from the failed step; the incomplete-data-types
   dialog goes, since § 1 item 4 enables Generate only when the app is complete, so the check
   runs before the click. The code does not carry: a dialog built from innerHTML strings inside
   the old Generate panel, whose logic item 6 of this section already rejects re-hosting. No
   test covers it; nothing follows to item 10 of this section. No data side.
4. The network services: lexicon discovery and publishing, lexicon statistics, the Inlay component
   picker (`src/app/services/`, `dialogs/InlayComponentPickerDialog.ts` and, added to the item
   2026-11-01, the lookup behind it, `src/inlay/discovery.ts`). Ruled 2026-11-01, in four
   parts. Lexicon discovery (`LexiconDiscovery.ts`, with the worker's
   Lexicon Garden proxy route and the dev server's matching proxy): ruled 2026-11-01, carry the
   code. Two small fetches to Lexicon Garden, name suggestions as a person types and the full
   schema of one type for § 1 item 15's preview, reached through the proxy because Lexicon
   Garden sends no cross-origin headers; all of it recurs unchanged. With it carries, lifted out
   of the old data panel (`views/panels/DataPanel.ts`, `handleSearch`), the routine that serves
   one search from both sources: Lexicon Garden's suggestions first, then the matches from the
   statistics catalog that Lexicon Garden did not return, duplicates removed, after a short
   pause in typing; the new search card calls it as the old panel did. Neither file has a test.
   Lexicon statistics (`LexiStats.ts`): ruled 2026-11-01, carry the code. One fetch of the whole
   LexiStats catalog, cached for the session, with helpers that keep only record types, search
   name, description and tags ranked by seven-day users, and look one entry up by NSID: the
   "browse popular" source and the second search source of § 1 item 15. The category pills, the
   sort and the show-more count are a few lines of state in the old data panel, written fresh
   against § 1 item 15's words. Its test, `tests/services/LexiStats.test.ts`, follows it, item 10.
   Lexicon publishing (`LexiconPublisher.ts` and the worker's publish route): ruled 2026-11-01,
   carry the code, with one change. The browser side is one POST of the lexicons. The route
   checks each name against the temporary pattern, signs in to one repository the wizard owns
   with an app password held as a worker secret, writes each schema record there, creates a DNS
   text record per username so the name resolves as a lexicon authority, best effort, and takes
   at most 50 names a request. Required of the new route, ruled 2026-11-19 (§ 6 item 20), so
   that sending the same lexicons again is harmless: each schema record is written with
   `putRecord`, never `createRecord`, and the DNS text record is added only when none is
   there, as the old route does; that model carries, and so do § 1 item 11's publishing as part of
   generating, § 1 item 13's failures and § 2 item 11's temporary name. The domain changes to
   the wizard's current one, `starting.place`, per the May 2026 strategy note, so a person's type
   is named `place.starting.<handle, labels reversed>.temp.<name>` (the segments ruled under
   § 3 item 6, 2026-11-07). The change: in the old builder the username
   was free text and the route checked nobody, so anyone could publish or overwrite under any
   username; now the segments come from the signed-in handle, and the route requires the
   person's sign-in and accepts only names under their own segments. The worker verifies the
   caller by service auth (§ 3 item 6, 2026-11-07). The old builder's two other namespaces, a permanent name under the
   wizard's domain and a person's own domain, are not carried: the route could publish neither,
   and the flow asks no namespace question. Why the names stay at the wizard's domain rather than
   the person's: a type's name must keep resolving for as long as any record uses it, which the
   wizard commits to forever and a person's own domain cannot promise; the reasoning is restated
   in the strategy note (2026-11-01) and the own-domain question stays open in
   `notes/big-picture.md` § 4.8. Neither file has a test.
   The Inlay component picker (`InlayComponentPickerDialog.ts`): carry the idea only, which
   § 1 item 15 holds in part, the components reached through the search-with-preview control.
   What the dialog adds, carried as the idea: components whose declared "accepts" names the data
   type's published NSID are listed first, the rest behind a "show incompatible" toggle, and a
   type with no published name yet has nothing marked compatible, so the toggle starts on. The
   code, HTML strings keyed by ids over the old state model, does not carry, and its test,
   `tests/views/InlayComponentPickerDialog.test.ts`, which checks only a helper over that model,
   goes with it. The lookup (`src/inlay/discovery.ts`): carry the code, lifted out. It reads
   component records from a fixed list of two authors, finding each author's server through the
   PLC directory, and drops components whose body is external code; Inlay has no query service,
   so this list is the only lookup there is (roadmap C5). Its test, `tests/inlay/discovery.test.ts`,
   follows it, item 10. Two consequences written the same day: § 1 item 15 says the Inlay use of
   the control is one filtered list, and § 1 item 18 lists a chosen component whose record its
   author has since deleted among the gate's cases. The rest of the old `src/inlay/` folder,
   resolve, resolve-cache, element, host-runtime, binding-path and text-variants, is the Inlay
   renderer the old generator compiles with and the old components panel used for a live
   preview and a "Template no longer available" badge: excluded, below.
5. The small dialogs: confirm, prompt, app name, and the helpers under them (`src/app/dialogs/`).
   Ruled 2026-11-02, in five parts; the Inlay picker in the same folder is item 4's. The confirm
   dialog (`ConfirmDialog.ts`): leave, code and idea. A modal in place of the browser's confirm,
   used to delete a requirement, discard unsaved edits, and replace or clear adopted lexicon
   fields; every one of these the new builder asks with the inline confirm (§ 1 *Look*, the nine
   ways: the inline confirm for an action about to remove or replace something, the modal never
   for a plain message). The prompt dialog (`PromptDialog.ts`): carry the idea only. Its one use,
   a fallback when an auto-generated record type name is already in use, pre-fills a box, shows
   a sentence under it and keeps OK disabled until the name is unique; the new builder takes
   names as one line of free text in the card, and the card does the same for a name already in
   use, recorded in § 1 *Look*'s forms list; what counts as a duplicate is § 3 item 8's. The app
   name dialog (`AppNameDialog.ts`): leave, code and idea; the app name is the first answer,
   asked on the opening card (§ 1 item 1). The helpers (`DialogHelpers.ts`): leave; both
   functions fill or switch the old state model's record types and re-render the old step, which
   item 9 presumes the engine replaces. The handlers (`DialogHandlers.ts`): leave; they wire by
   id six dialogs fixed in the old page's HTML: the record, field, query and procedure edit
   forms, superseded by the forms the diagram opens (§ 1 *Going back and changing*); a
   leave-wizard confirm, superseded by § 1's ruling that leaving asks only with the browser's
   own prompt and only while a save is in flight; and a resume dialog, Continue or Start fresh,
   superseded by the dashboard's tiles and New app (§ 7 item 1, § 1 item 3). No old test names
   these files.
6. The workspace shell and panels (`src/app/views/`): the column layout, the accordion under
   768px, the five panels. Ruled 2026-11-02, in four parts. The old builder has no column
   layout: its shell is a fixed sidebar of five numbered steps and a content area showing one
   panel at a time, and the accordion is a second copy of the same markup. The shell
   (`WorkspaceLayout.ts`, `workspace.html`): leave, code and idea. The sidebar with its counts
   and progress fill is rejected by § 1 item 4 ("a sidebar or visible worklist", "counts on
   column headers"); one panel at a time is replaced by § 1 item 4's two regions, all on screen
   at once; switching sections by rendering into whichever of two duplicate markups is visible
   is the opposite of § 1 item 12's one shell swapped by layout; the app-name inputs are
   replaced by the first answer (§ 1 item 1), shown in the header and edited as any answer is
   (§ 1 item 17); the welcome dialog is item 11's; the overlay flash between the landing page
   and the wizard is left, no ruling naming a transition between the dashboard and the builder
   and the old flash covering a whole-page markup swap the new builder does not make. The
   landing and step dispatcher (`Step0.ts`, `IntroBlock.html`, `StepRenderer.ts`): leave; the
   landing copy is replaced by § 1 item 1's tour and opening card, the dispatcher is item 9's.
   The accordion: carry the idea only, which § 1 item 12 holds reshaped, three panels, the
   diagram whole, Generate pinned below, the line at 1024px; the code leaves with the shell.
   Of what the old one adds, the per-header progress dot and summary line are not carried,
   phone 2 of `mockups/ui-10-narrow.html` drawing name, count and caret only; scrolling the
   opened panel into view is carried as the idea, added to § 1 item 12 the same day. Its CSS is
   item 8's. The five panels (`panels/`): leave the code, each replaced by a ruling. The
   requirements panel is a form over the know, do and navigate types, refactored 2026-05-31
   and navigation made view structure 2026-05-27, the forms being § 1's inline forms (*Going
   back and changing*, item 16); the data panel's card grid and namespace detail are
   § 1 item 15's controls, item 4 having lifted its search merge and asking no namespace; the
   components panel's grid, chips, Inlay attach and preview badge are § 1 item 4's tiles, with
   item 4's picker as an idea and the renderer excluded; the views panel's grid of ordered
   component lists is § 1 item 4's layout tree; the generate panel's identity form, review and
   download are § 1 item 11's dialog questions and step list, item 3 ruling the dialog. Lifted
   out under the standing rule: the two pure name-collision functions in the data panel,
   `resolveNameCollision` and `findDuplicateNsidAdoption`, which decide when an adopted type's
   name clashes with an existing one, rename by the namespace's second-to-last segment and flag
   when a prompt is still needed: carry the code, lifted, as the starting point of § 3 item 8,
   which may overturn the renaming rule and must rework the old record-type shape they read;
   their test `tests/views/resolveNameCollision.test.ts` follows, item 10. Not lifted: the
   completion-status and badge sentences, since the words come from the engine's worklist
   (§ 1 item 6, § 3 item 2) and the helpers read the old shape; the requirement display strings,
   written for the old types; the three HTML escapers; the namespace display helper. The six
   panel tests under `tests/views/` go with their code, the picker test went with item 4, and
   `e2e/smoke.spec.ts` is item 10's. Data side: § 3 item 8, the lifted functions.
7. The stack and tooling: vanilla TypeScript, Vite, Vitest, Playwright, the Cloudflare worker
   and wrangler config. Ruled 2026-11-02, in five parts: the whole stack carries, as
   `builder/README.md` named it, because every piece of code items 1 to 6 carry already assumes
   it. The language, vanilla TypeScript with no UI framework (`tsconfig.json`): carry. The OAuth
   client, the record service, the lexicon services and the name-collision functions are plain
   modules over the DOM and fetch; the engine in `../appspec-wizard` is plain TypeScript too,
   with a stricter compiler setting (ES2022 target, unchecked index access and exact optional
   properties flagged) that the UI adopts in place of the old builder's looser one, so one
   setting covers both; the carried code takes small fixes to pass it. This answers § 4 item 1.
   The bundler and dev server, Vite (`vite.config.ts`): carry the tool, rewrite the config. Of
   its parts, the Lexicon Garden proxy carries with item 4; the raw-HTML template plugin goes
   with the panel code item 6 left, the new builder having no HTML-string templates; the
   `/wizard` route fallback is replaced by whatever § 7 item 5's URLs need, which the worker's
   single-page setting already covers in production; and the `/api` proxy to the old domain is
   dead, nothing under `src/` calling it. Unit tests, Vitest (`vitest.config.ts`, with jsdom for
   tests that touch the DOM): carry. The engine already runs on it, so one test runner serves
   both layers; which old tests come along is item 10's. Browser tests, Playwright
   (`playwright.config.ts`, Chromium only, starting the dev server itself): carry the tool and
   the config's shape. The one old test, `e2e/smoke.spec.ts`, walks the old landing page, the
   old app-name dialog and the download at the end of the old flow, none of which exists in the
   new builder's form (the download itself survives as § 1 item 11's source download), so it
   does not carry; item 10 lists it as left. What a browser test checks for a UI task is § 5
   item 2's. The worker and its config (`worker/index.ts`, `wrangler.jsonc`): carry the code;
   its routes are already ruled, the client-metadata route under item 1, the Lexicon Garden
   proxy and the publish route under item 4, the publish route growing a sign-in check under
   § 3 item 6. The config carries as is, assets served by the worker with single-page fallback,
   node compatibility on, the name changed to the new builder's. Where this code lives, beside
   the engine or in its own repo, is § 5 item 1's. Two libraries, `jszip` and `@inlay/render`,
   are used only by the excluded exporters, renderer and smoke test, so nothing items 1 to 6
   carry needs them and the builder starts without them; whether the generator and its source
   download bring either back is roadmap C12's, with the rest of that work. The generator adds
   one library, Sucrase, loaded only at Generate, and the builder's own build makes the packed
   atproto library files every deployed app loads (`builder/generator-spec.md` § 1 point 1,
   2026-11-26). No test of its own;
   nothing follows to item 10 beyond the smoke test. No data side.
8. The stylesheet: `styles.css` and the dark theme. Ruled 2026-11-03: carry the idea, not the
   CSS, with two small pieces lifted as code. `styles.css` is a thirty-line index, a five-layer
   order (reset, base, layout, components, utilities) over twenty-six imported files, six
   thousand lines in all. Its token file, `_tokens.css`, names only the fonts, five sizes, the
   dark palette and two widths; spacing, radii, line thickness, shadows and motion are raw
   values across the module files, about a thousand of them, so the file does not meet § 1
   item 20's rule that every appearance value is a token. The module files style the old
   forms, buttons, dialogs, sidebar, accordion, panels, combobox, data detail, header and
   landing, all left under items 5 and 6 or replaced by § 1 item 1, and the Inlay primitives
   file goes with the renderer this section excludes; nothing carried needs them. The look
   carries through values, not files: the reference mockup `mockups/ui-04-layout-d.html`
   already holds a token block in item 20's categories, its palette the old theme's hex
   values unchanged, shared by the six builder mockups (04, 09, 10, 11, 23, 24). The theme
   file is written fresh from that block. Lifted under the standing rule: `_reset.css`, a
   generic modern reset with `color-scheme: dark`, and the five-layer order as the new
   stylesheet's first line. Fonts are not settled here: the old theme's Fira Sans and Dirty Ego
   against the mockups' system stack is § 4 item 3's. No data side; no tests follow, item 10.
9. The old state model and step navigation (`src/app/state/`, `operations/`, `navigation/`,
   `bootstrap/`, with the state's shape in `src/types/wizard.ts`). Ruled 2026-11-03, in four
   parts: the engine replaces all four, nothing is lifted as code, one idea carries. The state
   model (`WizardState.ts`): leave, replaced by the engine's snapshot in `../appspec-wizard`,
   the document, the session ledger, the worklist and the outstanding question, saved and
   loaded as one plain JSON value and wrapped by the driver's session; the UI keeps no copy
   of its own (§ 3 item 4, 2026-11-07). Its parts are ruled elsewhere: the local-storage copy and
   the record tracking, the active record key and the last save time, are item 2's idea; the
   content hash left with dirty detection, item 2; the step, section and record-index fields
   are the old shell's, item 6; the "worth resuming" test leaves, the engine's document either
   having answers or none. Its migrations, upgrading older saved shapes on load, are dead as
   written, every one for a shape the AppSpec never had; the idea, opening a document from an
   older version, which § 1 item 13 does not rule (it refuses a newer one), is sent to § 3
   item 5 (ruled 2026-11-07: upgraded on open by schema version; old-builder records not read). The operations (`operations/`, four files): leave, code and idea. Each is edit,
   delete, open-dialog and submit over the fixed edit forms item 5 left, mutating the old state
   and re-rendering the old step; in the new builder every change is an answer to the engine or
   an edit in the inline forms and the data type's form (§ 1 items 16 and 17), and what follows
   is the engine's (§ 3 item 3). The old queries and procedures are the lexicon step's XRPC
   methods, which the AppSpec holds as read declarations through the engine's own templates.
   One idea carries, reshaped: the reference finder in `RecordTypeOps.ts`, which lists
   everything pointing at a data type before deletion. The old builder refuses the delete on
   it; § 1 item 18 rejects refusing, but its confirm names what will be left incomplete, the
   same question asked to a different end. The code is not lifted: it reads four old
   collections the AppSpec lacks, and the engine already finds the dangling items for the gate,
   so the finding is § 3 item 3's. The two modals built in that file, confirm and cannot-delete,
   leave with item 5's dialogs. Navigation (`navigation/`): leave, code and idea. The entry and
   exit file (`StepNavigation.ts`) prompts for an app name and animates between landing and
   wizard; the name is the first answer (§ 1 item 1), the way between dashboard and builder is
   § 7 items 1 and 3, and the leave guard is replaced by § 1 item 13, which asks only with the
   browser's own prompt and only while a save is in flight. The history manager
   (`HistoryManager.ts`) keeps a URL per section and walks them with the browser's back; the new
   builder has no sections, everything on screen at once (§ 1 item 4), and the guard it raises
   on back is the rejected wizard dialog; its redirect of the older `?step` URLs is dead. Not
   ruled anywhere, § 7 ruling the page's and viewer mode's addresses only: the builder's own
   address and what the browser's back does from the builder; sent to § 3 item 9. Bootstrap
   (`bootstrap/`): leave, code and idea. `WizardOps.ts` puts the operations on the window for
   the inline handlers of the HTML-string templates items 6 and 7 left. `Initialization.ts` is
   glue over everything else: state load and resume, item 2 and § 7 item 1; dialog wiring,
   item 5; history, above; the landing button and the title click, item 6's shell; the sign-in
   sequence, item 1's, rewritten against the new header. Its one self-contained piece, a
   tooltip positioner for the landing page's defined terms, placing a box above or below a word,
   clamped to the viewport, with an arrow and a correction for dialogs in the top layer, is not
   lifted: the landing copy is replaced by § 1 item 1's tour, and the new builder's hover texts,
   the item mark's and the dimmed control's (§ 1 item 21), are drawn in
   `mockups/ui-04-layout-d.html` as title attributes and a CSS tooltip, needing no script. No
   old test names the operations, navigation or bootstrap files; the three under `tests/state/`
   follow their code under item 2, item 10. Data side: § 3 item 5, older documents; § 3 item 9,
   the builder's address. Out of this item, `src/utils/`, `src/config/` and `src/shared/`, on
   no item of this list, were added as item 12.
10. The old tests (`tests/`, `e2e/`): which carry over with their code. Ruled 2026-11-04, in
    three parts, over the old repo's 45 test files and 2 fixture files. Named by items 1 to 9
    and carried with their code, five files. `tests/auth/AuthService.test.ts` (item 1), six
    checks that the sign-in return is detected from the query or the hash, the page-load fix the
    item carries: as is. `tests/services/ProjectService.test.ts` (item 2): reworked with the
    code; the list, get, put, delete and 500 KB checks stay, and the "Untitled Project" default,
    the old-state deserialize check and the create-path checks follow the item's three changes.
    `tests/services/LexiStats.test.ts` (item 4): as is. `tests/inlay/discovery.test.ts`
    (item 4): as is; it mocks fetch and uses no fixture. `tests/views/resolveNameCollision.test.ts`
    (item 6): with the lifted functions, reworked under § 3 item 8; it is marked jsdom but tests
    pure functions, so the marker goes. Named by items 1 to 9 and left with their code, fourteen
    files: `HeaderAuth` and `LoginDialog` under `tests/auth/` (item 1); `PdsSaveController` and
    the three under `tests/state/` (item 2); `InlayComponentPickerDialog` (item 4); the six
    panel tests under `tests/views/` (item 6); `e2e/smoke.spec.ts` (item 7). The sweep, 26
    files on no item, in three groups. Four follow item 12's code and are ruled with it:
    `tests/config/environment.test.ts` and the three under `tests/utils/`, for the id maker, the
    HTML escaper and the case helpers. Twenty-two belong to the excluded generator and renderer
    and go to roadmap C12 with that code: all fourteen under `tests/generator/`, and the eight
    under `tests/inlay/` other than `discovery`, of which `compile` and `compile-fixtures` test
    the generator's compiler, not the renderer. The two fixtures under `tests/fixtures/inlay/`,
    real Inlay component records, serve only those tests and go with them. Nothing else: no
    shared helper or setup file, jsdom chosen per file by a comment line, the Vitest config one
    include pattern (item 7). No data side.
11. The welcome notice (`views/WorkspaceLayout.ts`, `showWelcomeDialog`; repeated in part by
    `panels/GeneratePanel.ts`): shown once before a person starts building, saying the tool is
    experimental, lexicons publish under `.temp`, and data on a PDS is not yet private. Added
    2026-10-10 as an item of its own, since the new builder has no such notice and the user
    wants one before any app is built; the page's own first-save notices are § 7 item 7's. On a
    first opening it comes after the builder's tour (§ 7 item 18). Ruled 2026-10-29 as drawn in
    `mockups/ui-23-builder-tour.html`, the heading and the first paragraph reworded 2026-12-26,
    in § 1 item 21's form: the heading "Building your app", since the notice comes before the
    card that asks for the app's name; two paragraphs, each under a small heading, "Experimental
    data": "The data types the app builder makes for you get a temporary name, which marks them
    as a draft you are free to change while you prototype.", which is true whether or not the
    person is signed in, and "PDS data is not yet private": "What your app
    saves to a Personal Data Server is not private yet: anyone who knows where to look can read
    it." (the old notice's sentence calling the tool experimental is gone; the heading carries
    it); a third line, set larger, "Watch the tour again anytime from the ? menu.", with the "?"
    drawn as the header's button; and a button row with "‹ Back to tour" at the left, arrow and
    words one link returning to the tour at the scene Skip left, and "Got it" at the right.
12. The utilities, config and shared code (`src/utils/`, `src/config/`, `src/shared/`): an id
    maker, HTML escapers and text helpers; the environment switch with its OAuth settings;
    the OAuth scope constants the wizard and the worker share. Added 2026-11-03 out of
    item 9, being on no item of this list. Ruled 2026-11-04, in three parts. The utilities
    (`src/utils/`, four small files). The case helpers (`text.ts`): carry the code; the
    name-collision functions item 6 lifted call both to build a renamed type, so they go with
    those functions to § 3 item 8, the old data panel and the generator being their only other
    callers; their test follows. The id maker (`id.ts`): leave; it stamps the old state's
    requirements, fields and components, and in the new builder every id in the document is
    the engine's; its second function builds a createdAt system field in the old record-type
    shape, which the AppSpec does not have; its test leaves. The HTML escaper (`html.ts`):
    leave; every caller is a panel, dialog or header left under items 1, 5 and 6, or the
    generator, which has a copy of its own, and item 7 ruled the new builder has no
    HTML-string templates, so text goes in through DOM properties and nothing needs escaping;
    its test leaves. The index file, a re-export, goes with the folder. The environment switch
    (`src/config/environment.ts`): carry the code with the sign-in client, its only caller,
    which item 1 carries. In development it builds a loopback client id from the local address
    and the scope; in production it names the client-metadata document under the page's
    origin, with three optional overrides from the env file for hosting the metadata elsewhere.
    Two values change: the scope follows the scope file, and the app name becomes the new
    builder's. Whether the overrides stay is § 3 item 9's, hosting. The wizard's own metadata
    document is one of the per-app documents § 7 item 9 rules. Its test follows. The shared
    scopes (`src/shared/scopes.ts`): the two scope constants carry, as item 1 said, naming the
    builder's own record types in place of the old project type; which types the scope names
    is settled where each record is, the AppSpec record under § 3 item 5, the arrangement
    record under § 7 item 7. The third function, building a scope from a list of record types,
    is used only by the generator and goes to roadmap C12 with it. No test. No data side.
    Where these files sit in the new tree is § 5 item 1's.

Excluded: the old output generator (`export/OutputGenerator.ts`, `src/generator/`) and, since
2026-10-31, the zip and GitHub exporters (`export/ZipExporter.ts`, `GitHubExporter.ts`), because
the generator is specified fresh rather than carried over and the exporters are its delivery
end; since 2026-11-01 the Inlay renderer (`src/inlay/` apart from `discovery.ts`: resolve,
resolve-cache, element, host-runtime, binding-path, text-variants), which the old generator
compiles Inlay components with and no § 1 ruling needs in the builder, § 1 ruling no live
preview; the carry question for all of it is asked under roadmap C12 when that work starts (what
a person sees of it is § 1 item 11; what an Inlay component declares is roadmap C5); the March
2026 mockups — Appendix A.

## 3. Architecture — `settled` (2026-11-08; opened 2026-11-05; scope list amended the same day; item 1 ruled 2026-11-06; items 2 to 7 2026-11-07; items 8 and 9 2026-11-08)

How thin the UI is over the engine (`../appspec-wizard`), what the engine exposes to it,
whether the browser talks to a server or runs the engine locally, how sessions are saved.

**Scope list, drafted 2026-09-19; accepted as drafted by the user the same day; amended
item by item 2026-11-05 (items 2, 3, 5, 7 and 8, and the excluded line); amendments complete.** Every item _not discussed_ unless marked.

1. Where the engine runs: in the browser, or on a server the browser talks to. (The engine is
   plain TypeScript with no DOM and no network; the old builder ships as a Cloudflare worker.)
   Ruled 2026-11-06: in the browser. The page imports the engine as a module and runs it in
   the same memory as the UI; one build, one bundle, one test runner (§ 2 item 7). The worker
   stays what § 2 item 7 carried, serving the files and its three routes, the client-metadata
   document, the Lexicon Garden proxy and lexicon publishing; it runs no engine route. Two § 1
   rulings already depend on this: item 13's network-gone case, where the person keeps working
   because the workspace is local, and item 2's continue-without-signing-in path, which sends
   nothing anywhere. An engine failure is therefore a code failure only, distinct from the
   network cases, and item 13's hedge for a server engine is removed. Whatever the wizard must
   fetch, the lexicon search and the Inlay definition, the UI's own code fetches and hands in;
   the engine never calls the network (item 6). Rejected: a server engine, which on a stateless
   worker means the whole snapshot up and back on every question or a per-session store, a
   round trip per question, the offline rulings reopened, and the not-signed-in person's
   document sent to the server; and both, a third driver over the engine with nothing to use
   it. Cost accepted: the engine and its templates ship to every visitor, and an update reaches
   an open tab only on reload, the cross-version case being item 5's. No data side.
2. What the engine exposes to the UI: the next question, an answer in, the snapshot, the
   incomplete list behind the Generate gate, the out-of-loop events, and taking an
   answer back (§ 1 item 15's Back). Amended 2026-11-05. Ruled 2026-11-07, in four parts.
   _The browser session._ The UI wraps the engine with a browser session of its own, written for
   the builder. It carries the one thing worth taking from the headless driver
   (`../appspec-wizard/src/driver/`), the guard that copies the engine's state before a step and
   restores it on a throw, since the engine has no transaction and a refused answer must never
   corrupt the document. That is a few lines, copied; nothing else is shared. The driver is an
   instrument of the design phase, a scripted or agent-driven supplier reporting walls as data,
   and the builder has no such supplier; the engine's surface is the contract both sit on, and
   the driver stays in the package for the design repo's use without reaching a visitor, since
   the bundle takes only what the page imports. The browser session keeps no transcript: the
   driver's is evidence for a wall report, which the builder never writes; the Back stack holds
   what Back needs, and a history for an activity log or a bug report is not in the first version (§ 6 item 3).
   _What the engine exposes._ The next question as presented, title, prompt, hint, response
   mode, choices with their group headers and the proposed default, and the label of the
   card's button when the question sets one (ruled 2026-11-25; Next when it sets none); an answer in, a refusal
   returned as accepted-or-not plus the reason, which § 1 item 13's failure strip shows; the
   snapshot, the document plus the session ledger plus the worklist, from which the UI draws
   the map (item 4: it keeps no copy); the holes list behind the Generate gate;
   the five out-of-loop events, new line of thought (the UI withholds its control while the
   wizard's own "Anything else" card is waiting, which the snapshot's worklist shows; the
   engine does not refuse it; ruled 2026-11-26), request generation, revisit a data type's
   fields, revisit a read, combine two components; emit with the author, where item 7's
   generation boundary begins; save and load of the snapshot as plain JSON, which item 5's
   session mechanism builds on. Data side, an engine change: the holes list is prose strings
   today ("app metadata is unset (T1)"); § 1 item 6's list shows each incomplete item with
   detail and lets the person click through to it, so the engine must return each hole as a
   record naming the item and what is missing.
   _No ending._ The driver closes a session on emit, on a wall or on abandon and refuses every
   step after; the browser session never closes. Each outcome is already something else in the
   wizard: no legal answer is Skip for now or pause-and-edit; an incomplete document is the
   Generate gate's list; nothing left to ask is normal quiet, no card up and the person working
   the map; abandoned is closing the app. An engine throw, on producing the next question or on
   taking an answer, is the guard restoring the copy and the failure strip giving the reason,
   Next becoming Retry (§ 1 item 13), never an ending. Emit does not close the session; the
   person keeps editing after Generate and generates again (§ 1 item 11).
   _Back._ A stack of snapshots, not a flow event. Before each card is answered the session
   pushes an entry, the engine's snapshot as it stood, and adds the answer as given once
   accepted. Back pops the entry and loads that snapshot, which puts the question back on the
   floor, and the card shows the stored answer. No retract event enters the flow and no
   template needs an inverse. Back reaches through the cards of the current run only. A run
   begins when the dialog starts or resumes and ends at anything done outside a card: an edit
   in an inline form or the diagram, a deletion, an event raised from the map, a reload. Each
   empties the stack, and from there the way back is § 1 item 17's pause-and-edit. A pause with
   no edit does not end the run; Resume picks up with the stack intact. Skip for now is a card
   step like an answer, so Back steps over a skip. The stack lives in memory only and is no
   part of what item 5 saves. Each entry is a full copy of the snapshot: the guard makes that
   copy before every step anyway, the engine records nothing of what it changed, so a lighter
   history would mean computing a reverse patch over the whole snapshot and a new place for
   Back to leave the document silently wrong, and an AppSpec is kilobytes over a run of tens of
   cards that empties at every boundary. Deferred, not rejected: patches behind the same
   push-and-pop interface, if a saved or unbounded history ever comes (§ 1 item 19, § 6).
   Rejected: splitting the driver into a shared session core under both drivers, since the
   builder has no use for the driver and sharing buys nothing; using the driver session
   unchanged, its endings being a tester's; the bare engine with no guard, where one refused
   answer corrupts the document; a retract event in the flow.
3. Working from an AppSpec edited by hand, in the manual workflow or applied as text from
   the advanced panel (§ 1 item 8): the engine must find the next question from the
   document alone (§ 1 item 16). Open: whether it also has to tell the UI what a manual edit
   needs; whether an edit counts as an answer; what happens to items derived from a changed one
   — re-ask, re-derive, or mark incomplete, the first answer included (§ 1 item 17); what the
   gate offers for an item left pointing at a deleted one (§ 1 item 18 names the four cases).
   Amended 2026-11-05: also an edit through the inline forms or the data type's form, and a
   deletion (§ 1 items 16 to 18): what the engine does with items derived from the changed one;
   what it reports before a deletion so the confirm can name what will be left incomplete (the
   idea of the old reference finder, § 2 item 9); and how it marks the dangling cases § 1
   item 18 lists, a component realized by a deleted Inlay record among them (§ 2 item 4).
   Ruled 2026-11-07, in five parts.
   _One door._ Every change made outside a card, an inline form, the diagram, the data type's
   form, the advanced panel's Apply, reaches the engine through one call: the document as it
   now stands. The engine validates it (item 8), swaps it in, drops any in-flight session state
   naming an item no longer there, and runs its sweep, the pass in which every template looks
   at the document and queues the questions it leaves open. The sweep reads the document plus
   the asked ledger, which is § 1 item 16's requirement met with no second mechanism; the
   ledger stays, so a declined default stays declined. An edit never counts as an answer: an
   answer passes through a template that writes the document, marks the ledger and queues
   follow-ups; an edit is a direct write whose only consequence is the sweep. Rejected: a typed
   edit operation per editable field, a template-sized surface for what the one door covers;
   the UI working out which question an edit calls for and asking the engine to queue it, a
   copy of the question rules the engine already holds.
   _Below a changed item, nothing._ The items below an answer are the person's own later
   answers, a requirement the classification's, a data type the modeling questions', a
   component the grouping's, not derivations the engine could redo; so there is nothing to
   re-derive, and re-asking the chain would discard structured work for a reworded sentence.
   The engine forgets the questions it asked about the edited item only, so the sweep asks
   again whatever the document now leaves open about that item and nothing else: a reworded
   answer that had been classified to nothing is classified again, since the classification
   fires on an answer with no requirements; a reworded answer with requirements asks nothing,
   since its requirements exist. Whatever stays unfinished shows through the incomplete list
   below, never as a mark the edit sets. A person who wants the chain redone deletes the items
   below and lets the questions come back (§ 1 items 18 and 19). The first answer follows the
   same rule. Which ledger entries each kind of edit clears is settled in the build (§ 5 item 10).
   Rejected: re-asking everything below; automatic re-derivation; marking the items below
   incomplete.
   _Deletion._ The engine performs every deletion, since § 1 item 18's two cascade rules, an
   answer leaves every requirement it pointed at and a requirement goes with its last answer,
   belong with the document; everything else that pointed at the deleted item stays, with a
   dangling reference the incomplete list reports. A deletion also makes the engine forget the
   questions asked about the items that pointed at the deleted one, the same forgetting aimed
   one level up: deleting a requirement's only data type brings back "what data does this
   involve" on the requirement, deleting an answer's requirements brings back its
   classification. Nothing below the deleted item is touched. For the confirm, the engine
   answers one question first, what deleting this item would leave incomplete: it runs the
   deletion on a copy and returns the incomplete entries that are new, the old reference
   finder's idea (§ 2 item 9) delivered through the incomplete list. The same trial run takes
   a changed item as well as a deletion (2026-11-23): the data type's form asks it at Save
   (§ 1 item 17). Rejected: a cascade below
   (§ 1 item 18); a reference finder of its own; the UI performing the cascade rules.
   _One incomplete list._ The engine computes one list of what is unfinished from the
   document, the records item 2 asked for, and it feeds the Generate gate's modal (§ 1 item 6),
   the map's incomplete marks and their hover text (§ 1 item 4); each record names the item,
   what is missing and the fix offered. Four groups: what blocks emit today, no app name, no
   archetype, a data type without cardinality or identity answer; the three cases the gate asks
   about today, a requirement nothing realizes, a component on no page, a page nothing leads
   to; and § 1 item 18's dangling cases, a data type nothing uses, a component whose
   requirement or data type is gone, a composite with an empty slot, a menu item pointing at a
   gone page; and (2026-11-22) an answer not yet made a requirement or left as a note, whether
   never asked about or left so by a deletion (§ 1 item 18), an answer the person left as a
   note having no entry; and (2026-11-23) a list sorted by, filtered by or started from a
   field that is gone (§ 1 item 17); and (2026-11-25) a component of the open kind the person
   has not accepted as it stands, a requirement that changes or shows data with no data
   attached, unless marked as met by the app as a whole, a data type with no fields, a
   re-imported data type set to ask about each conflict with no review set up, a checklist with
   no field roles, a page with no components, and an app with no answers. Consequence for item 8's validator: since § 1 item 18 keeps the pointer, a
   working document may carry an id that resolves to nothing; the validator accepts it, the
   list reports it, emit alone refuses it, so a valid working document and a valid finished
   AppSpec are two bars. The one case the engine cannot see, a component realized by an Inlay
   record its author has deleted, the UI's own lookup finds (item 6) and adds on the UI side.
   The gate's card for a dangling item offers remove, or fix it by hand, which opens the item's
   form; the wording per case is the flow doc's. Rejected: refusing a dangling reference at
   validation; the UI computing incompleteness; a separate list for the map's marks.
   _The advanced panel._ Apply hands the whole text in through the one door. The engine pairs
   items by id against the previous document (the 2026-08-02 node-order ruling pairs by id),
   treats a changed item as an edit, a missing one as a deletion, a new one as something for
   the sweep to ask about; the panel has no rules of its own. Removing the first answer empties
   the answers list, so the sweep asks the opening question again (§ 1 item 18). A paused
   dialog's outstanding question returns on Resume if its item still exists and is dropped if
   not (§ 1 item 17). Rejected: a rule set of the panel's own; a text apply as a fresh session
   that forgets everything asked.
   Data side, listed at roadmap C4: the flow doc gains the resync, the forgetting rule and the
   dangling cases at the gate template; the schema a working-versus-emitted validity note; the
   engine the document door, the deletion with its preview, the holes as records, the sweep
   made public and the list's entry for an answer with no requirement (2026-11-22).
4. How the UI holds state: whether the engine snapshot is the only source and the map is
   drawn from the document each time, or the UI keeps its own copy. Ruled 2026-11-07: the
   engine's snapshot is the only source. After every step, an answer, an edit handed in, a
   deletion, Back, a load, the UI asks for the snapshot and redraws the map from it; it keeps no
   second copy of the document. Item 3 made every outside change a hand-in of the whole
   document, so a UI copy would be a second document to keep aligned with the engine's and a
   refused edit would need a rollback on the UI side; with one source a refused edit changes
   nothing, the snapshot stands and the form shows the reason. The engine's snapshot call
   hands out a fresh copy each time, so the UI never holds a reference it could corrupt, and
   the document is kilobytes, cheap to redraw and already copied on every card by item 2's
   Back stack. The UI keeps only what is not in the document: the selected item, the open
   form and its unsaved text, a drag in progress, the device toggle, scroll, and the Back
   stack. A form's draft becomes a document only at commit: the UI takes the latest snapshot,
   applies the one change, hands it in through item 3's door and throws that copy away.
   Rejected: a UI-owned model with the engine fed from it, since the ledger and the worklist
   live in the engine, so the copy would be partial and the incomplete marks would still need
   the engine. No data side.
5. Sessions: what is saved (the AppSpec alone, or the snapshot with its ledger), where (local
   storage, the PDS, both), and how the version check that refuses a save over another session's
   change is done. § 1 item 10 owns what the person sees (automatic saving, the header mark, the
   Reload or Overwrite choice); this item owns the mechanism. Data side of § 2 item 9
   (2026-11-03): a document saved by an older version of the wizard, whether it is upgraded on
   open or refused as § 1 item 13 refuses a newer one; the old builder upgraded on load.
   Amended 2026-11-05, out of § 2 items 2 and 12: what the local-storage copy holds and whether
   it goes stale, the old builder keeping the whole state under one key for 30 days; whether a
   signed-in person keeps a local copy beside the repo record; and the record type the sign-in
   scope names for the AppSpec record, the arrangement record's being § 7 item 7's.
   Ruled 2026-11-07, in six parts.
   _What is saved._ The engine's whole snapshot, the document plus the session ledger, the
   worklist and the outstanding question, as one record. The document sits under a field of its
   own and the engine's bookkeeping under another, so a reader that wants only the app, the
   arrangement record of § 7 item 7 points at this record, takes the one field and never learns
   the bookkeeping's shape, which can then change without touching anyone but the builder. The
   ledger is what keeps a skipped or declined question from returning on reopen; the
   outstanding question is what lets a paused dialog resume after a reload (§ 1 item 17). The
   Back stack is not saved (item 2). Export stays the document alone (§ 1 item 9).
   _Where._ A signed-in person's app lives in the repo only, with no copy in local storage: a
   second copy would be a third document to reconcile and would bring back the old builder's
   "unsaved changes" warning § 1 item 2 rejected. The cost is the window § 1 item 13 names, a
   save in flight or refused when the tab is closed, which the leave-page prompt guards. A
   person not signed in keeps one app in local storage, the same snapshot under one key, beside
   the builder tour's flag (§ 7 item 18); sign-in moves it to the repo and clears it (§ 1 item
   2). No expiry: the old builder's 30 days guarded against surprising a visitor with a stale
   project, and § 1 item 2's returning-visitor card already names the saved app and offers to
   keep it or not; discarding work silently is worse than showing it.
   _The version check._ The atproto put request takes the content hash of the record it
   expects to replace and refuses the write if the record has changed. The session keeps the
   hash of the record it last loaded or saved and sends it with every save; a refusal is
   "Changed elsewhere" (§ 1 item 10), Reload fetches the record and Overwrite saves without
   the hash. One request, no read-before-write, nothing of the wizard's own.
   _A document from an earlier version of this builder._ The engine upgrades it on open. The
   record carries a schema version number from the first version, and every schema change ships
   with a step that rewrites the previous shape, so the chain of steps is the migration; the
   engine owns the steps because it owns the shape. A change that needs information the old
   document does not hold maps what it can and leaves the rest missing, which item 3's
   incomplete list reports and the sweep asks for: the person sees a few questions come back,
   not a refusal. Refusal stays for a document the engine cannot read at all, which with a
   version number means a newer one, § 1 item 13's case.
   _The old builder's records._ The new builder reads none of them. They hold the old wizard's
   whole state, not an AppSpec, and § 2 item 9 ruled their migrations dead; the old builder stays
   up and keeps serving its own records. Converting one is separate work, not promised.
   _The record type._ One record type of the wizard's own lexicon for the working app, apart
   from the arrangement record (§ 7 item 7) and from anything a generated app writes; the
   sign-in scope names both. The name is the build's.
   Rejected: saving the document alone; a local copy beside the repo record; a compare-then-write
   check of the wizard's own; refusing a document from an earlier version; the new builder
   opening old-builder records. Data side, listed at roadmap C4: the record's shape and the
   schema version number; the engine's load upgrading by version.
6. The network services the UI needs and how it reaches them: PDS sign-in, lexicon lookup and
   publishing, Inlay component lookup, composite definition fetching. The lexicon search card
   and the Inlay search (§ 1 item 15) are the UI's consumers of the lookups. _Outline_: all stubbed
   with fixtures in the engine's first version. The engine runs in the browser and never calls
   the network (item 1), so each lookup is a call the UI's own code makes, through the worker's
   routes where the old builder had one, and hands the result in. Data side of § 2 item 4 (2026-11-01): the
   worker's publish route must verify that the caller is signed in and that every name it is
   asked to publish sits under the caller's own username segment; the mechanism is decided here.
   Ruled 2026-11-07, in seven parts. Every network call is the UI's own code, and what it
   fetches enters the engine only inside an answer; the engine gets no callback and never waits
   on the network.
   _Sign-in._ The carried OAuth client (§ 2 item 1), browser to the person's PDS. Its
   connection is what item 5's saves and the record service (§ 2 item 2) run over.
   _Lexicon lookup._ As carried in § 2 item 4: Lexicon Garden through the worker's proxy, since
   it sends no cross-origin headers, and the LexiStats catalog fetched directly, both from the
   browser.
   _Inlay lookup and the composite's definition._ The carried discovery module, from the
   browser, reading the known authors' repos through the PLC directory. A composite's
   definition is the same module fetching one record by its address; the UI hands the
   definition in with the chosen component as part of the answer, which is what the engine's
   "definition fetching is stubbed with fixtures" becomes. A not-found here is item 3's
   deleted-record case.
   _Publishing and the caller check._ One POST to the worker's publish route, as carried, with
   service auth as the proof: the browser asks the person's own PDS for a short-lived token
   addressed to the worker and naming the publish method, and sends it as the bearer token;
   the worker checks the signature against the signing key in the person's DID document, with
   the audience, the method and the expiry, takes the handle from that document and confirms
   it resolves back to the DID, then accepts only names under the segments that handle gives.
   A person not signed in publishes nothing; their new types carry a placeholder name and
   stay unpublished (§ 1 item 11, ruled 2026-11-17).
   No shared secret, no session on the worker; the PDS vouches. The wizard's sign-in holds
   the permission for this token beside the signing route's, each naming the worker by its
   id and a service name (confirmed against real servers 2026-11-21). The handle becomes the name's
   segments whole, its labels reversed, between the wizard's domain and the temporary marker:
   `alice.example.com` publishes `place.starting.com.example.alice.temp.<name>`. The handle's
   first label alone is not unique across domains, so two people could claim one segment; the
   worker's DNS record covers the longer name as it did the shorter. A later handle change
   leaves earlier names where they are, names being permanent anyway. Rejected: forwarding the
   OAuth access token, bound to a key the worker lacks and granting more than needed; a
   worker-side session; a handle sent in the body, the old hole; the first label as the
   segment; the DID as the segment, stable but ugly in a name a person sees.
   _The client-metadata route._ The worker's, as § 7 item 9 rules; the PDS fetches it, not the
   UI.
   _The signing route._ Ruled 2026-11-19 (§ 6 item 21): the worker holds the private half of
   the dashboard apps' key as a secret and signs the short proof an app needs each time it
   connects or renews, and when its connection is revoked (§ 6 item 23). It signs only for a signed-in person, since a proof given to anyone
   protects nothing, and checks that as the publish route does (ruled 2026-11-19, § 6 item
   23): a short-lived token from the person's own server, addressed to the worker and naming
   the signing method, checked against the signing key in the person's DID document, with the
   audience, the method and the expiry. The wizard's own sign-in requests the permission that
   token needs, which must name the worker by its id and a service name (§ 6 item 23,
   found 2026-11-21); the token is addressed to that full name. The worker signs a proof only for use at that person's own server, found
   from the same document, and accepts one token until it expires, an hour at most. It holds
   no session and no connection, and carries none of the apps' traffic.
   _Fixtures._ The engine's stay its test fixtures. The UI's lookups are real from the first
   version, each behind a small interface so its tests can substitute fixtures.
   _Failure._ Each lookup's failure shows in its card with Retry, publishing's in the generate
   dialog, as § 1 item 13 has them. Data side, listed at roadmap C4: the engine's T12 takes
   the composite's definition from the answer payload.
7. Generation: the boundary between the UI and the generator, which roadmap C12 owns with its
   deploy service (amended 2026-11-05). How the UI asks, with § 1 item 11's description and
   author; how progress arrives step by step; how a failure partway is reported so Retry resumes
   from the failed step, with lexicons already published known (§ 1 item 13); and how the UI
   asks for the comparison that warns of breaking records already written. § 1 item 11 owns
   what is seen; where the generator runs and what it does are C12's.
   Ruled 2026-11-07, in four parts.
   _How the UI asks._ On the dialog's start button the UI calls the engine's emit with the
   description and the author typed in the dialog; emit already takes the author and writes it
   into the app metadata, which has a description field, so the description goes in the same
   way. Emit refuses an incomplete document, naming the holes; the dialog never opens on one,
   the button being disabled (§ 1 item 4), so a refusal here is a code failure shown as § 1
   item 13's failure strip. The finished AppSpec is all the generator ever receives: not the
   snapshot, the ledger or the engine. The three extras and the listing's picture choice stay
   with the UI, which decides which steps run; the generator does not know the dialog exists.
   One document in, so the generator can run anywhere C12 decides and be tested from a file,
   and the person's bookkeeping never leaves the builder. Rejected: handing the generator the
   snapshot or the engine; the extras passed in as options for the generator to interpret.
   _The steps._ The dialog's list is the step list, in order: publish the lexicons, build,
   permission, place on the dashboard, deploy, download, listing. The UI runs the sequence and
   makes one call to the generator per step that is the generator's, publish, build, deploy
   and listing; each call takes the finished AppSpec plus what earlier steps returned, and
   each is safe to repeat (publish by § 6 item 20's two requirements). For an app with a
   private type the publish step ends only when the type's storage description can be found
   (§ 6 item 22, 2026-11-21); one that never sees it fails as any publish failure does (§ 1
   item 13). The other three are the UI's own: permission is § 7 item 9's
   consent popup, which no service could open, and sits after build because it needs the
   app's client-metadata document, which the build writes; placing on the dashboard is the
   UI writing § 7 item 7's arrangement record to point at the app; the download is the UI
   handing the build's files to the browser. The build returns a reference to its output, the
   files themselves if the generator runs in the browser, a handle if it is a service, which
   deploy and download take in. Where the bundle is hosted so the dashboard can load it is
   C12's. Rejected: one generator call that runs everything, which would pause for a popup and
   remember where it was; permission before build, with no metadata document to point at.
   _Progress and a failure partway._ Progress is step-level and the UI's, since it makes the
   calls; a long step may stream lines into its row, and the first version can do without
   that. The UI keeps each finished step's result as it goes, the published lexicons'
   addresses and the build reference; when a step fails its row shows the reason as returned,
   the rows before stay done, and Retry re-calls that step and continues (§ 1 item 13).
   A step past its time limit, and a step given up when the person stops the run, are the
   same to the UI: it stops waiting for that call and makes no later one, and Retry or
   "Continue generating" re-calls it (§ 1 item 13, ruled 2026-11-22).
   Nothing done is redone or undone. The generator holds no run state and knows only the call
   it is answering, the same in the browser or as a service, which leaves C12's question of
   where it runs open. Rejected: run state inside the generator with a resume token; Retry
   starting over.
   _The comparison._ A pure function over two AppSpecs, the one about to be generated and the
   last generated: the generator's code, since what counts as breaking is C12's to define, but
   run by the UI in the browser before the confirm, with no network trip and no second copy of
   the rules; if the generator is a service this one function still ships in the builder's
   bundle. The last generated AppSpec is a field of the app's working record (item 5), written
   when a build succeeds, with the deployed address and the time beside it; the finished card
   and the arrange-mode tile read the address from the record, the comparison has its baseline
   without a fetch, and an app built but never deployed still has one. Two copies of a
   document of kilobytes sit within the record's limit. An app never generated has no baseline
   and the dialog shows no warning. Rejected: the baseline kept only with the deployed bundle;
   the comparison run by the generator as a step, after the confirm.
   Data side, listed at roadmap C4: emit takes the description with the author; the working
   record gains the last generated AppSpec, the deployed address and the time. Roadmap C12
   gains the generator's side of the boundary.
8. Payload validation at the engine boundary: the driver accepts wrong-shaped answers silently
   today (`notes/big-picture.md` § 4.3). Data side of § 2 item 5 (2026-11-02): what counts as
   a duplicate name, which kinds share a namespace and whether case or spacing tells two names
   apart, and how the engine refuses one so the card can say so under the box (§ 1 *Look*, the
   forms list), is decided here. Starting point (§ 2 item 6, 2026-11-02): the old data panel's
   two pure name-collision functions, carried as code, lifted; their renaming rule, the
   namespace's second-to-last segment as a prefix, and the old record-type shape they read are
   both for this item to keep or change; the two case helpers they call come with them
   (§ 2 item 12, 2026-11-04). Amended 2026-11-05: also the whole document applied from the
   advanced panel, § 1 item 8 listing every error with its path in the document, whether by the
   same validator or another and whether shape alone or the linkage too; and the reason a
   refusal carries, since § 1 item 13's failure strip and the forms list's under-the-box note
   show the reason as returned. Data side of item 3 (2026-11-07): the validator accepts a
   reference to a deleted item in the working document; the incomplete list reports it and
   emit alone refuses it.
   Ruled 2026-11-08, in five parts. _One validator._ The engine holds one whole-document check
   carrying the rules the schema states in prose: every item's required fields, ids unique
   across the document, the closed sets, a reference slot naming an item of the right kind
   where the item exists, input names distinct on a node, a nav's pages drawn from its views.
   It runs on the copy item 2's guard makes, after a card's answer is applied and before a
   document handed in through item 3's door is swapped in: one validator, one bar for both
   paths. It accepts a reference to a deleted item (item 3); emit's bar is this check plus no
   holes. The checks the templates make about an answer in context stay in the templates. The
   validator is written by hand against `schema/v0.md`, each rule citing its line, as the
   templates were from the flow doc; a schema change carries one more file to propagate into.
   Rejected: a generated JSON Schema checked by a library, for the first version, since the
   schema doc is prose and would need a second description kept current, half the rules are
   linkage rules no JSON Schema expresses, and the engine would take its first dependency
   against § 2 item 7; a separate check for the advanced panel. _Answer checks._ The engine's
   answer call takes an untyped value and hands it to the template unexamined; the headless
   driver, where an agent writes the answer as JSON, once corrupted a session that way
   (`notes/big-picture.md` § 4.3). Each template declares the checks its answer's values must
   pass, a name a non-empty string after trimming, a choice one of the choices offered, an id
   naming an item that exists where the template does not already check, and the engine runs
   them before the template writes. A missing key fails the same checks, which is what protects
   the driver; in the browser the UI builds the answer, so the value checks are the point. A
   test per template that a correctly entered answer forms the right document comes with the
   build (§ 5 item 10). Amended 2026-11-27: a question lists its choices once, each with its
   label and the piece of the answer it settles, and "one of the choices offered" is checked
   as the answer holding one of those pieces; the eight questions whose choices wait for
   their cards are checked for their parts being there only; the checks' sentences stand as
   the engine has them (`notes/decisions.md`, 2026-11-27, first to fourth). Rejected: checking in the UI only, leaving the driver and any later caller
   unprotected. _Errors as records._ A refusal returns a list of records, each a path in the
   document or the answer plus a sentence for the person, the shape item 2 gave the holes. A
   path in the document is the keys and positions from its top (`schema/v0.md` § Validity;
   ruled 2026-11-25, DQ-74). The
   UI places each by its path: on a box of the open form, under that box (§ 1 *Look*, the forms
   list); otherwise the failure strip (§ 1 item 13); the advanced panel lists them all above
   the text (§ 1 item 8). The templates' existing messages gain a path as they are touched.
   When the engine itself fails, a bug and not a refusal, the browser session gives one record
   about the engine, with an empty path and the error's message (ruled 2026-11-27, DQ-80).
   Rejected: a bare sentence, which cannot place an error. _The name rule._ Two names are the
   same when they agree after folding: trim, lowercase, drop every character that is not a
   letter or digit. "Grocery Item", "grocery-item" and "groceryItem" are one name, because the
   generator derives one identifier from each, the lexicon's record type or property name, a
   code symbol, and they would collide there unseen from the map. The spelling typed is kept as
   the label; a name that folds to nothing is refused. The rule holds within one kind and never
   across kinds, as the forms list says: the app name; data types, new and adopted together;
   fields within one data type; views; components; reads that carry a name. Enum
   values and input names keep their exact-match distinctness, being values and code names
   rather than labels. Adopting the same published lexicon twice is refused, the sentence
   naming the type that has it. The engine exports the rule as one pure function: the card
   calls it as the person types so Next stays disabled, and the validator calls it at the
   boundary, which covers the inline forms and the advanced panel. Rejected: case or spacing
   telling two names apart, which hides a collision at generation; duplicates told apart by id
   (§ 2 item 5). _The carried functions._ The duplicate-adoption check stays, reading the new
   type's `lexicon.nsid`. The collision resolver keeps its proposal and loses its renames: when
   an adopted lexicon's last segment collides, the card's pre-filled default is the
   second-to-last segment and the last as words, "feed post", which the person may change; if
   that collides too the sentence shows. The silent renaming of other adopted types goes, since
   the engine never changes a name the person has accepted; this is the renaming rule § 2 item
   6 left this item to overturn. The case helpers (§ 2 item 12) become the folding's
   implementation, shared with the generator later so the comparison and the generated
   identifier agree by construction. The carried test loses its rename cases and keeps the
   proposal and duplicate-adoption cases. Rejected: the silent renames; dropping the proposal.
   Data side, listed at roadmap C4: the engine gains the validator, the per-template answer
   checks, refusals as records and the exported name rule; the flow doc the duplicate sentence
   at the name steps (T1, T8, T9, T20) and the proposed default at T6's already-on-network
   branch; the schema a validity section listing what the working bar holds and the name rule.
   Amended 2026-11-24, out of drafting the first tasks. _Ids._ The engine makes the id of every
   new item, of every kind, when the answer carries none: the letters the kind's ids start with
   in the frozen examples (`a` for an answer, `dt` for a data type), then one more than the
   highest number those letters carry anywhere in the snapshot, the document and the session
   ledger both, counting an item's own id and every reference to one, a reference left by a
   deletion among them. So a new item never takes the id a leftover reference still names,
   in the same session or a later one, and the same answers always give the same document.
   No id is made from a name, the group made by combining two components included, which the
   engine named from the group's name until now. An answer may still carry an id, as the replay scripts and the
   headless driver do; the engine refuses one that already appears in the snapshot as an id or
   as a reference. Rejected: the browser session making ids, which leaves every later caller
   to make its own; a counter kept only while the page is open, which starts again on reopen;
   UUIDs, which give two sessions with the same answers different documents. Data side, listed
   at roadmap C4.
   Amended 2026-11-24 (DQ-72). _Missing and wrong._ The validator refuses what is wrong and
   lets through what is only missing; whatever it lets through is a hole (item 2), so emit's
   bar still catches it. A person is never refused because a question still to come has not
   yet filled a required slot. Three holes join the four the engine reports: a component with
   no realization, an `enum` field with no values, and an `object-list` field with no fields.
   The validator
   refuses a component with more than one realization. Data side, listed at roadmap C4.
   Amended 2026-11-24 (DQ-73). _Every condition._ The validator holds every condition
   `schema/v0.md` states on the document. The six kinds the first part names are headings in
   the schema's list and bar nothing from it; a condition that fits none gets a new heading.
   Two conditions were ruled with it. A data type's `origin` may sit on any type, new or
   adopted. The wizard adds no field to an adopted format, so the shared `id`, the per-record
   source and the edited-since-import flag are never added to such a type. Data side, listed
   at roadmap C4.
9. Hosting and deployment of the wizard itself. Data side of § 2 item 9 (2026-11-03): the
   builder's own address and what the browser's back does from the builder, § 7 ruling the
   page's and viewer mode's addresses only; a workable default is one address per open app,
   back returning to the dashboard. Data side of § 2 item 12 (2026-11-04): whether the carried
   environment switch keeps its three env-file overrides for hosting the client-metadata
   document away from the page's origin, or the origin alone serves.
   Ruled 2026-11-08, in four parts.
   _Hosting._ As § 2 item 7 and items 1 and 6 carry it: one Cloudflare worker serves the page's
   files with single-page fallback and runs its three routes, and everything the wizard owns
   lives under its one origin, the landing and the dashboard, the builder, the public pages at
   `/@handle` (§ 7 item 4), the deployed apps at `/apps/{handle}/{app}` (§ 7 item 5), every
   client-metadata document (§ 7 item 9). Deploying the wizard is a Vite build and a wrangler
   deploy, as today; the deployment's only configuration is the worker's publishing secrets
   (item 6). A path the worker does not know falls through to the page, which shows § 7 item
   4's not-found page.
   _The builder's address._ One address per open app, `/build/<key>`, the key being the working
   record's key in the person's repo (item 5); it names the app and nothing deeper, no card,
   panel or question, since everything is on screen at once (§ 1 item 4). Reload reopens the
   same app, a bookmark works, two tabs work under item 5's version check. A person who
   continued without signing in is at `/build` with no key, the browser holding one app. The
   dashboard is at the root, the landing's address, which of the two is served depending on
   sign-in (§ 7 item 1). For a signed-in person the record is written the moment the builder
   opens, with the document as it then stands, so an address always resolves and a key with no
   record means one thing, the app is gone, shown as § 7 item 4's not-found page, a record that
   is there and cannot be read getting a page of that shape with its reason (§ 1 item 13,
   2026-11-22); the cost accepted is that an abandoned New app leaves a nameless tile on the shelf, reading
   "Untitled app" as the header does (§ 1), removed by its ×. A person not signed in who opens
   an app's address meets the sign-in card (§ 1 item 2) standing alone, with the line "Sign in
   to open this app." and Sign in its one button; after sign-in the address is tried again
   (ruled 2026-11-22). Every key gets the same card, so it says nothing of what exists. Rejected: writing the record on the first answer, which makes a key with no record a
   normal state and so opens an empty builder under a deleted app's key too; the old builder's
   address per section.
   _The browser's back._ Opening the builder pushes one history entry, so back returns to
   where the builder was opened from: the dashboard, or through the app door the landing at the
   root, which is the dashboard for a signed-in person and the returning-visitor sign-in card
   over the saved app for one who is not (§ 1 item 2). Nothing inside the builder touches
   history, not a card, not the dialog's own ← (item 2's stack), not the advanced panel, so the
   browser's back is never the dialog's back. No guard on leaving: saving is automatic (§ 1
   item 10), § 7 item 1 point 3 needs no confirm, and § 1 item 13's browser prompt covers the
   one window. The header's Dashboard door is a plain link to the root, pushing an entry as any
   link does. Rejected: a history entry per question; a leave guard of the wizard's own.
   _The environment switch._ The two modes stay, the three overrides go. In development the
   loopback client built from the local address stays as carried (§ 2 item 12). In production
   every value derives from the page's origin: the redirect address is the origin, the client
   id the worker's metadata route, the base address the origin. The overrides existed to host
   the metadata document away from the page, and § 7 item 9 and item 6 make the document the
   worker's own route, so page and worker always share an origin. Any deployment of the
   worker, production or a preview address, is then self-consistent with no env file, and
   staging needs no third mode. The sign-in return keeps its carried shape, the root as the one
   redirect address and the return path carried in the OAuth state (§ 2 item 1). Rejected: the
   overrides; a staging mode.
   Where the bundle is hosted is roadmap C12's (item 7). Data side, listed at roadmap C4: the environment switch loses
   its overrides and its carried test its override cases; the page routes the root, `/build`,
   `/build/<key>` and `/@handle`; a signed-in person's working record is written at open.

Excluded: which question comes next — `notes/wizard-flow.md`; the generator's internals and
its deploy service — roadmap C12 (C4 until 2026-11-05); how the AppSpec records layouts —
roadmap C9; how the personal page loads an app's bundle and the session it hands it — § 7
item 7 and roadmap C11.

## 4. Design decisions — `settled` (2026-11-10; opened 2026-11-09; scope list amended the same day; items 2 to 4 ruled 2026-11-09; items 5 and 6 2026-11-10; item 1 2026-11-02)

Which need the user's ruling (look and feel, framework or none, what the first version leaves
out) and which the session may make on its own.

**Scope list, drafted 2026-09-19; accepted as drafted by the user the same day; amended
2026-11-09 (items 2, 3, 4 and 5) and accepted as amended by the user the same day.** Every item
_not discussed_ unless marked.

1. Framework or none: vanilla TypeScript as the old builder, or a UI framework. Ruled by § 2
   item 7 (2026-11-02): vanilla TypeScript, no framework, since every piece of carried code and
   the engine assume it.
2. What the first version leaves out. _Ruled_: nothing beyond what is already held. The first
   version is the first public release, and it has the whole design settled in §§ 1, 2, 3 and
   7, the old builder's features among them (sign-in, PDS projects, export, lexicon publishing,
   the Inlay picker; § 2 rules what carries of each). Held for later, each where its item says:
   undo (§ 1 item 19), copying an own app (§ 1 item 3), a tablet layout (§ 7 item 19), a visitor
   link (§ 7 item 5), and § 6's list. Two pieces of work the design needs are therefore required
   before release: the generator and its deploy service (roadmap C12), which everything behind
   Generate and every pane of the personal page needs; and the view's tree of rows and columns
   with its three device sizes (roadmap C9 and C10), which § 1 item 4 draws and the AppSpec does
   not yet record. Spaces (roadmap C6) is not required: without it private types refuse and the
   rest of the app runs (§ 7 item 12). The parts that depend on nothing unbuilt, the manual
   workflow, "Edit as text", the two tours, the Inlay search, the library and collecting, the
   public page, the pin switch and making an app one's own, stay in; where they fall in the
   build order is § 5 item 6's. Rejected: a first version without the generator or with flat
   views; holding any of those parts back now.
3. Look and feel beyond the theme, in four points, each _ruled_. The theme and its tokens are
   § 1 item 20's.
   1. Fonts. _Ruled_: two sets, as drawn. The wizard's own dark screens, the builder, the
      header and arrange mode's bars and shelf, use the system font stack of the builder
      mockups, with the system monospace for code-like text; nothing is downloaded for them.
      The personal page and the landing, in look A (§ 7 item 1), use Newsreader for headings,
      Inter Tight for text and IBM Plex Mono for code-like text. The wizard serves those
      three font files itself, from its own origin; no page of the wizard requests a font
      from a third party, the mockups' Google Fonts link being a drawing device. The old
      builder's Fira Sans and Dirty Ego do not return. Rejected: the old fonts on the dark
      screens; fonts fetched from Google Fonts.
   2. Icons. _Ruled_: every symbol on a control is a drawn icon from the Lucide set, copied
      into the wizard as SVG files, only the ones used, about fifteen: close and delete, the
      menu, the handles, the arrows, the tick, the star, retry, open-elsewhere and the lock.
      An icon takes its color from the theme's tokens and carries a spoken label (item 4
      point 2). The mockups' text characters, and the lock emoji, are drawing devices for
      these. Characters that are part of a sentence, the dot between words and an arrow
      inside text, stay text. Rejected: the text characters as drawn, which each device
      draws in its own font and a screen reader reads literally; icons drawn by hand.
   3. Motion. _Ruled_: motion has three uses and no others. A quick fade when something
      appears, disappears or is hovered: a popover, a hover text, a highlight. A slide or
      resize when something the person did moves or adds a thing: an item entering the map
      (§ 1 item 14), the answers column narrowing (§ 1 item 4), the drawer and the phone
      sheet opening. The tours' scene motions, as drawn (§ 1 item 1, § 7 item 18). Nothing
      repeats on a loop except a spinner while the wizard waits on the network and the
      tours' pulsing arrow. The spinner is one everywhere, in the look of the one in the
      step list of `mockups/ui-02-incomplete.html` (ruled 2026-11-22). Two timing tokens serve the first two uses, quick and slide,
      their values as drawn: 150ms and 320ms on the wizard's dark screens, 180ms and 500 to
      600ms on the page. Moving between whole screens, the dashboard to the builder among
      them, has no transition: the new screen appears. A person's reduced-motion setting is
      item 4 point 4's.
   4. A second theme. _Ruled_: none in the first version. The wizard's own screens ship in
      the dark theme alone, with no chooser and no following of the device's light or dark
      setting; the one-file token structure of § 1 item 20 is built all the same. The
      personal page's look is its own (§ 7 item 1). A light theme is held in § 6. Rejected:
      dark and light following the device; dark and light with a switch.
4. Keyboard use and accessibility: what the first version must support, in four points, each
   _ruled_.
   1. Reaching everything by keyboard. _Ruled_: everything, the five acts designed as drags
      included. Tab reaches every control, Enter or Space operates it, Esc closes or cancels,
      and whatever has focus shows a visible outline, 2px with a 2px gap (ruled 2026-11-22):
      in the accent on the wizard's dark screens; on the personal page, in a color that
      reaches point 3's 3 to 1 against what it sits on, the picture background included,
      chosen in the build and listed (§ 4 item 6 point 3). Each drag has the usual keyboard
      equivalent: Enter picks the thing up, the arrow keys move it, Enter drops it, Esc puts
      it back. The five: a component tile moved into a view or reordered there (§ 1 item 16);
      a new column stretched over rows and the lock band's edges pulled (§ 1 item 4); a pane
      moved by its handle and an app brought from the shelf onto the page (§ 7 item 6). How a
      picked-up thing looks and how its landing place is marked (ruled 2026-11-22): the new
      column and the lock band as `ui-04` draws the ghost column and the band; a component
      tile as `mockups/ui-29-move-tile-taps-keys.html` draws it with its move by taps (§ 1
      item 12), ruled as drawn 2026-11-23: Tab reaches the component and Enter picks it up,
      at any width and with no button; the picked-up look, the strips and the line are those
      of the taps, with one strip solid and reading "lands here"; the arrow keys move that
      mark, down or right to the next place and up or left to the one before, past a view's
      last place into the next view, whose tab opens, and from the last view round to the
      first; the mark starts at the place after the component's own, or for a tile at the
      view's first empty slot; focus stays on the component, and each step is read out, as in
      "Item list put above Add-item form in My list."; a pane and an app from the shelf drawn
      with the pages' rows and columns (Appendix B). The
      wizard defines no shortcuts of its own. Ruled elsewhere and unchanged: an open card
      holds focus until answered or dismissed (§ 1 item 5); an item on the map is selected by
      click or keyboard (§ 1 item 14); the tours step with the arrow keys (§ 7 item 18); Esc
      cancels adding a column (§ 1 item 4); an Add link stands in for the shelf drag on a
      phone (§ 7 item 14). Rejected: everything except the drags, which leaves a
      keyboard-only person unable to edit a layout by hand or arrange their page; nothing
      beyond what was already ruled.
   2. Screen readers, the diagram included. _Ruled_. On every screen: controls are the
      browser's own buttons, links and form fields, each with a label; each screen has
      headings and named regions; a modal, a first-time notice and an open card take focus
      and give it back; hover text is also shown on focus and read out; what changes without
      the person moving to it is spoken, an item added to the map, a banner, a failure inside
      a card, a change of the header mark, a tour step's sentence; every icon carries a
      spoken label (item 3 point 2). The diagram itself reads: each item in it, already a
      keyboard stop (point 1), speaks its name, its kind and its connections as sentences
      ("Recipe list, component, lists Recipe, in the view Home, came from the requirement
      See my recipes"); a slot in a view speaks its row and column; the arrows and lines
      themselves are hidden from the screen reader, their meaning being in those sentences.
      What a generated app says to a screen reader inside a pane of the personal page is the
      generator's (roadmap C12), not this point's. Rejected: a separate text outline of the
      app beside a hidden diagram, a second view to build and keep in step; the diagram
      hidden with "Edit as text" (§ 1 item 8) as the only route.
   3. Contrast in the dark theme. _Ruled_: WCAG 2.2 level AA throughout: 4.5 to 1 for text,
      3 to 1 for large text, for a control's edge when the edge is all that marks it, for
      the focus outline and for a drawing needed to understand the content; a disabled
      control is exempt, and the regions muted while a card is open count as disabled, being
      inoperable while the card holds focus (§ 1 item 5). Three token values changed to meet
      it, the mockups that carry the tokens updated the same day: the faintest gray
      `--color-text-3` is `#9090aa` (5.1 on the lightest surface, was `#8585a0` at 4.4); the
      stronger border `--color-border-2` is white at 40% (3.7, was 20% at 1.9) and is the
      edge wherever an edge is all that marks a control, a text box among them; the wide
      arrows at rest sit at opacity 0.7 (3.0, was 0.55 at 2.5). Every other text color, the
      accent, warning, error and arrow colors and the accent focus outline already pass.
      Rejected: AA for text only, lines and borders as drawn; as drawn with no bar named.
   4. Honoring a person's reduced-motion setting, which the two tours touch. _Ruled_:
      honored throughout, read through `prefers-reduced-motion`, with no switch of the
      wizard's own. When the setting is on, the quick fades of item 3 point 3 stay, being a
      change of opacity and not a movement; a slide or resize becomes a fade of the same
      length, the item appearing in place, the column at its new width, the drawer and the
      sheet open; the tours' moving scenes, the dotted lines drawing, the arrows lighting
      with data on the move and the tile flying into the phone (§ 1 item 1, § 7 item 18),
      fade to their end state with the scene's sentence unchanged; the forward arrow does
      not pulse; the spinner keeps turning, being the one sign the wizard is waiting.
      Rejected: the two timing tokens set to zero with the tours as drawn; the setting
      ignored.
5. Browser support and the narrowest width. _Ruled_. Browsers: the current and previous major
   version of Chrome, Edge, Firefox and Safari, Safari on iOS and Chrome on Android included.
   The feature bar is the Vite build's default target (§ 3 item 9), the Baseline "widely
   available" set, the web features every major browser has had for thirty months: a feature
   newer than that is not used, and no browser older than that is tested or fixed for. Width:
   360px, nothing narrower tested; below it the page may scroll sideways and must not lose a
   control. The sizes stand: the phone layout below 1024px, the desktop layout at and above
   (§ 7 item 19). Rejected: the current major version only with any shipped feature; every
   browser of the last four years and 320px.
6. The dividing line for the pipeline: what a worker building the UI decides alone and what
   it must put to the user. _Ruled_, in three parts.
   1. Decides alone: anything a person using the wizard cannot see. The names of files,
      functions and CSS classes, how code is laid out inside the task's Scope, how tests are
      built.
   2. Always stops and queues the question for the user: a control, screen, step or behavior
      the spec does not have; the spec and a mockup disagreeing; a new dependency; anything
      touching the engine, the AppSpec or saved data; falling short of a ruled bar, item 3
      point 3's motion, item 4's accessibility, item 5's browsers and width.
   3. A small visible gap, a hover note's wording nobody wrote, a notice's sentences (§ 1
      item 13, added 2026-11-18), spacing no mockup shows, a minor empty or loading state
      never drawn: the worker fills it and lists it. It follows
      the nearest ruled example, wording in the style of the spec's text, spacing from the
      theme's tokens (§ 1 item 20) and the closest mockup, carries on, and lists each such
      choice for the user to see when merging the task. The user changes any they dislike;
      none blocks the task. Each is a _visible choice_ line under the reservation rule of
      `notes/task-format.md`.

   Rejected: stopping on every visible gap, many small interruptions for choices cheap to
   change afterwards; filling them silently, the visible choices piling up unseen.

Excluded: the theme — § 1 item 20; question wording — `notes/wizard-flow.md`.

## 5. The build process — `settled` (2026-11-11; opened 2026-11-10; scope list amended the same day; item 12 added and items 1 to 12 ruled 2026-11-11)

How the UI is tested without a human clicking, so the reviewer has something mechanical. The
first build step, and what "done" means for each build step.

**Scope list, drafted 2026-09-19; accepted as drafted by the user the same day; amended
2026-11-10 (items 1, 2, 4 and 6 widened; items 3, 9, 10 and 11 added; "slice" replaced by
"build step") and accepted as amended by the user the same day; item 12 added 2026-11-11 at
the user's direction, the task-preparer added to it the same day.** Every item _not discussed_
unless marked.

1. Where the code lives. _Ruled_: in `../appspec-wizard`, in the engine's own package. The UI
   has a folder of its own beside the engine's and the worker another; one install, one type
   check and one test run cover all of it, and a ruling that touches engine and UI can be one
   task. One rule keeps the engine runnable without a browser, as the replay suite and the
   headless driver need: engine code never imports from the UI's folder, checked mechanically.
   The task pipeline's worktree and pre-merge scripts apply as they are, taking the repo's
   path as they do for engine work. The code and tests carried from the old builder (§ 2
   items 7 and 10) sit in the UI's folder beside the code that uses them, the worker's in the
   worker's folder. The names of folders and files are the worker's to choose (§ 4 item 6
   point 1). Rejected: the same repo as two packages, the same wall for more setup; a repo of
   its own, where a change to both sides needs two branches and two merges and the scripts
   take one repo per task.
2. How a UI task is tested without a human. _Ruled_ in five points.
   1. What the test-writer produces: before the worker starts, Playwright tests from the
      task's Done check, driving the running UI in a real browser; logic with no screen, the
      carried sign-in and saving code among it, gets unit tests as the engine has.
   2. What a test checks: what is on the page, each control found as a screen reader finds
      it, by role and label, which checks the labels too. Rejected: comparing a screenshot
      against a stored one, which fails on a pixel and needs a person to approve each new
      one.
   3. Which browsers: Chromium (Chrome and Edge), Firefox and WebKit (Safari), the three
      Playwright runs, standing for § 4 item 5's four. The worker runs Chromium while it
      works; the reviewer requires a pass in all three before `done`. Real phones are not
      machine-tested, WebKit and Chromium at phone size standing in. The carried Playwright
      setup (§ 2 item 7), Chromium only, gains the other two.
   4. § 4 item 4's rulings: every control a task adds has a test that operates it by keys
      alone; an automated scanner (axe, one test-only dependency) runs on every screen state
      the tests reach and must report nothing, covering labels and contrast; tests check the
      exact sentence each item of the diagram speaks; tests run once more with reduced
      motion on and check each thing reaches its end state.
   5. Widths: tests run at 360px and at 1440px; 1023px and 1024px are tested once, in the
      task that builds the switch between the phone and desktop layouts (§ 4 item 5); at
      360px every test also checks the page does not scroll sideways.
3. What a build step is and how the UI is divided into them. _Ruled_: path first, then
   screens. A few path steps build the builder's spine, each one route a person takes
   through several screens, working end to end, the screens it crosses holding only what
   the route needs: typing the opening sentence, answering a question card and seeing the
   map change. After that each build step adds one screen, region or kind of control to a
   UI that already runs. The first steps prove the engine and UI work together (§ 3) while
   little is built on them; every later step has a running UI for its tests to drive
   (item 2) and for the user to look at; screens with one state, the landing tour and the
   public page among them, are whole steps as they stand. Which paths, and the order after
   them, are items 5 and 6. Rejected: by screen throughout, where nothing works end to end
   until several screens are done; by path throughout, where every screen is revisited many
   times and none is finished until late.
4. What "done" means for a build step. _Ruled_ in three points. A build step is one or more
   tasks, each `done` as `notes/task-format.md` says.
   1. What the reviewer checks for a UI task: one command passes, running the task's own
      browser tests in all three browsers (item 2); every earlier UI test, so no earlier
      step is broken; the type check, the engine's tests and the replay suite; and the check
      that engine code never imports from the UI's folder (item 1).
   2. When the user looks: a build step is done when all its tasks are `done` and the user
      has looked at the running result. After a path step (item 3) the next step waits for
      that look; after a later step the next may start without it. What the user finds wrong
      becomes a new task or a question to rule on, never a reopening of a `done` task. A task
      with a _visible choice_ line is still merged by the user (§ 4 item 6 point 3).
   3. How the user runs it: one command in `../appspec-wizard` starts the UI on their machine
      and prints an address to open in a browser, the same on main and in a task's worktree,
      for a branch awaiting their merge. When a step's last task is `done` the reviewer
      writes a few lines for the user: what is new, how to reach it and what to try.
      Sign-in and saving are real during the look (item 9 point 4).
5. The first build step. _Ruled_ in three points.
   1. Setup is its first task: the UI's folder and an empty page in the theme; the command
      that runs the UI on the user's machine and the one command that runs every check
      (item 4); the browser tests' setup in three browsers and the scanner (item 2); the
      check that engine code never imports from the UI (item 1). Done when the check command
      passes, with one test that the page loads.
   2. The first path: the page opens straight on the workspace with the dialog card, run by
      the real engine in the browser, with no landing tour, sign-in or saving. The person
      answers the engine's first three questions in their finished words: how central repo data is to
      the app, a choice from a list; what kind of app it is and its name, a choice and one
      line of text; what the app should do, a sentence of free text. It ends when that
      sentence shows as an answer card in the left box. Built: the card, those two controls,
      Next and the left box. Left out: Back, Skip for now, pause, the diagram's contents and
      the phone layout; at 360px the tests check only that the path can be finished and the
      page does not scroll sideways. The finished words come first (ruled 2026-11-25): a
      prose task writes the three questions' words into `notes/wizard-flow.md` (task 19),
      an engine task brings them into the templates (task 20), and the first path waits on
      both (item 10
      point 2's order). The third question's card has a wording for each kind of app, the
      kind being known by then; "What would you like to build?" stays the landing's alone
      (§ 1 item 1), asked before the kind is known, and no person meets both. Rejected: the engine's placeholder words on the first path, with
      the finished words after it. The second card's button reads "Open the workspace", as
      scenario F draws it (ruled 2026-11-25); the label comes from the engine with the
      question's other words (§ 3 item 2), and a question that sets none gets Next. After
      the third answer the dialog shows no card (ruled 2026-11-25), only until the build
      step that adds the fourth question's control; the finished wizard goes on to the
      fourth question's card. Rejected: that card with no working controls; a notice that
      the build stops here. On each of the three cards the button cannot be used until an
      option is chosen or something other than spaces is typed, and no option is chosen in
      advance (ruled 2026-11-25). Rejected: a button always usable with the refusal shown,
      which needs the failure strip this step leaves out.
   3. Its done check: a browser test walks the path by keys alone in all three browsers and
      at both widths, and checks the answer card shows the typed sentence, the scanner
      reports nothing at each state, the reduced-motion run reaches the same end, and the
      document the engine holds at the end equals what the same three answers give through
      the headless driver. Then the user looks, and the next step waits for it (item 4).

   Not checked when ruled: whether the engine as it stands gives the UI what this path
   needs under § 3's rulings; a piece it lacks becomes a task ahead of the path, and item 10
   rules the order of catch-up generally. The real engine is ruled for
   this path only; the rule for tests generally is item 8.
6. The order of build steps after the first. _Ruled_ in three points.
   1. Six stages, in this order. One, the rest of the builder's question path: more path
      steps extending the first (item 5) until an app is described from start to finish by
      answering questions, ending on the finished card (§ 1 item 7), the diagram filling in
      along the way. Two, the builder's other parts, one per step: Back, Skip for now and
      pause; changing and deleting; the manual workflow; the incomplete list; "Edit as
      text"; export and open a file; the phone layout; errors and notices. Three, sign-in
      and saving to a person's repo. Four, everything behind the Generate button. Five, the
      personal page (§ 7). Six, the two tours and the landing, which show the finished
      screens.
   2. The two pieces § 4 item 2 requires before release, neither yet designed. The view's
      tree with its device sizes (roadmap C9 and C10) is specified with the user and built
      into the schema and engine during stage one, before the step that draws the view. The
      generator and its deploy service (roadmap C12) is specified with the user starting
      when § 5 settles and built alongside stages one to three; stages four and five do not
      start without it.
   3. The stage order is fixed here; the steps inside a stage are ordered when that stage's
      tasks are drafted, which the user sees when marking them ready. After stage one's path
      steps, steps whose scopes do not overlap may run side by side, as
      `notes/task-format.md` allows.
      The second path step (ruled 2026-11-27) reaches through the first data type: the
      first answer sorted, kept as one requirement, worded, and given a new data type, its
      several-or-one, name and first field, ending when the type shows in the diagram.
      It takes every branch on the way (ruled 2026-11-27): breaking an answer into pieces;
      neither and both; a type already on the network or already in the app; the four field
      kinds with questions of their own; where a new type's records come from, with the
      review of changed records; and the whose-records question asked of every read, with
      every question behind its answers and the merge question.
7. How the mockups relate to the code. _Ruled_ in three points.
   1. What a worker takes from a mockup: the look, from its CSS. The worker opens the
      drawing Appendix B names as current for the screen, writes the markup fresh, built
      for keys and a screen reader as item 2's tests require, and takes the sizes, spacing
      and layout rules from the mockup's CSS, each raw value replaced by a theme token
      (§ 1 item 20). The mockup's script, which fakes the behavior, and its knobs bar are
      never copied. Rejected: reference only, matching by eye, where spacing and sizes
      drift from what was ruled as drawn; the mockup's markup and CSS as the starting
      point, markup written to be looked at and not operated, with a copy of the styles in
      each file to merge.
   2. Checking the match: the user's look at each build step (item 4 point 2). Nothing
      mechanical compares a built screen with its mockup, compared screenshots being
      rejected (item 2 point 2). The reviewer's lines for the user name the mockup, and the
      place on it, to compare against.
   3. After a screen is built: a new look is still drawn in a mockup and ruled there first,
      and the code follows. A mockup is not updated for a worker's listed visible choices
      (§ 4 item 6 point 3).
8. Running the engine in tests. _Ruled_ in three points: the real engine in every browser
   test, never a stand-in.
   1. A path step's tests (item 3) answer the questions through the UI from the opening
      sentence, as the first step's do (item 5).
   2. Every other test loads a saved state, the engine's snapshot as a file (§ 3 item 2),
      "grocery list with one data type" for a test of deleting a data type, and goes on
      from there with the real engine. A saved state is made by running a list of answers
      through the real engine, never written by hand, and is remade when the engine
      changes.
   3. The one exception: an engine failure (§ 1 item 13), which a working engine does not
      produce on demand. For those tests only, the test makes the engine throw.

   Rejected: the real engine always from the start, where tests of late screens are long
   and slow and one early change breaks them all; a stand-in engine handing the UI made-up
   questions and state, which can drift from the real one so a test passes on a UI that
   does not work, and has to be kept up as the engine changes.
9. The network in tests: the UI makes every network call (§ 3 item 6), sign-in, saving to a
   person's repo, lexicon lookup, the Inlay search. _Ruled_ in four points; no test reaches
   a real service.
   1. Lookups, the lexicon search, the Inlay search and a component's definition: the UI's
      real code runs, and the browser test catches each outgoing request and answers it
      with a stored response, recorded once from the real service and kept as a file. No
      test mode is built into the app. A unit test swaps a stand-in at the lookup's
      interface (§ 3 item 6), as the carried ones do.
   2. Sign-in and saving: a stand-in for the connection sign-in produces, the one thing
      saves run over (§ 3 item 6). A test starts signed in as a made-up person, and saves
      go to a pretend repo held in memory, so saving and reopening can be tested. The
      return from sign-in keeps its carried unit tests (§ 2 item 10). Held, not rejected: a
      real throwaway server on the test machine, a new dependency and untried, for if the
      stand-in proves too thin.
   3. Failures and publishing: a failed lookup, for the Retry cards (§ 1 item 13), is the
      test answering the caught request with an error; the network gone is the test tool's
      offline switch; publishing's request is caught and answered like a lookup's, and the
      worker's check of who is calling has unit tests in the worker's folder, with no
      browser. No test publishes anything.
   4. The user's look (item 4 point 3): everything is real, the lookups and, from the stage
      that brings them (item 6), sign-in and saving against a real account from the user's
      machine, a test account suggested since saves write to its repo.

   Not covered: the generator and its deploy service, not yet designed (roadmap C12).
10. Engine and document catch-up: § 3's rulings change what the engine does, and the flow
    document and the schema lag them by design (roadmap C4's data-side list). _Ruled_ in three
    points.
    1. When: split. Before the first path (item 5), the two pieces that change what the UI
       gets back on every answer: the whole-document validator, the per-template answer
       checks, refusals as records and the name rule (§ 3 item 8), and holes as records
       (§ 3 item 2). Every other piece is a task just ahead of the build step that first
       uses it: the document door, the deletion and the forgetting rule (§ 3 item 3) ahead
       of changing and deleting; the saved record's shape and version number (§ 3 item 5)
       ahead of the first step that saves or exports; the composite definition in the answer
       (§ 3 item 6) ahead of the path step that reaches that question; emit's description
       and the generate-time fields (§ 3 item 7) ahead of the Generate stage; the routes and
       the environment switch (§ 3 item 9) ahead of the stage that brings sign-in and saving
       (item 6). Rejected: everything first, which delays the first proof that engine and UI
       work together and builds pieces before a screen shows whether their shape is right;
       everything alongside, where the first path is built on shapes about to change.
    2. Documents first: each piece is two tasks, a prose task in this repo bringing
       `notes/wizard-flow.md` and `schema/v0.md` up to § 3's ruling, then the engine task
       written from them, as the engine was built and as the validator's citing of schema
       lines requires. Rejected: code first with the documents filled in after to match it.
       The engine side of § 3 item 8 is a chain of three tasks (ruled 2026-11-25): refusals
       as records, the name rule and the carried functions; then the validator; then the
       answer checks. Rejected: one task, where a failed review of the validator sends the
       answer checks back with it. What makes a document unfinished (§ 3 item 2) is written
       in `schema/v0.md` § Validity, "The finished AppSpec" (ruled 2026-11-25), beside the
       working document's rules, where the engine task can cite it by number. Rejected: the
       flow document, beside each question that fills a gap, one list in eight places.
    3. The two jobs § 3 left to the build. Which ledger entries each kind of edit clears
       (§ 3 item 3): a table drafted in the task that builds the forgetting rule, which the
       user sees and may change when marking the task ready. A test per template that a
       correctly entered answer forms the right document (§ 3 item 8): one unit test per
       template, in the task that adds the answer checks and part of its done check.

    Not checked when ruled: the engine's code against roadmap C4's list.
11. How code carried from the old builder comes in (§ 2). _Ruled_ in three points.
    1. A task of its own for each piece: it copies the file and its tests (§ 2 item 10) from
       `../atproto-app-builder`, makes the changes § 2 ruled for the piece and the fixes the
       stricter compiler setting needs (§ 2 item 7), and is done when those tests pass.
       Rejected: inside the task of the screen that uses it, one task mixing copying, rework
       and new screen work, where a failure is harder to place.
    2. When: just ahead of the build step that first uses the piece, as item 10 point 1
       rules for the engine's catch-up; the Inlay lookup ahead of the path step that asks
       about components, the sign-in client, with its environment switch and scopes, and
       the record service ahead of stage three (item 6). Rejected: everything at the start,
       code sitting unused whose ruled rework may change before it is needed.
    3. Two pieces come in elsewhere: the tooling with the setup task (item 5 point 1); the
       name-collision functions and case helpers inside the engine task for the name rule
       (§ 3 item 8), which reworks them. The tooling here is what item 5 point 1 lists; the
       Cloudflare worker, its config and its Vite plugin are not in it (ruled 2026-11-25)
       and come in a task of their own ahead of the first step that calls one of the
       worker's routes, as point 2 rules. Rejected: with setup, where nothing calls a route
       and the routes' ruled changes may be revised before one is needed.
12. The pipeline's rules for UI tasks: what `notes/task-format.md` and the instructions of
    the task-preparer, test-writer, worker and reviewer agents gain from items 2, 4, 7, 8
    and 9. _Ruled_ in six points. A process change, made on a branch and merged by the user
    before the first UI task runs.
    1. Carried from the earlier items. The task format's Done check gains a third kind, UI
       work: browser tests from the test-writer, passed by the one check command (item 4
       point 1). The test-writer's instructions gain item 2's tests, item 8's real engine
       and saved states and item 9's stored responses and stand-in connection; the worker's
       its Chromium run (item 2 point 3) and what it takes from a mockup (item 7 point 1);
       the reviewer's the one command in all three browsers and the few lines for the user
       (item 4), the mockup to compare against among them (item 7 point 2).
    2. Who makes a test's inputs: the test-writer makes the saved states (item 8 point 2)
       and records the stored responses (item 9 point 1). Recording is the one time an
       agent calls the real lexicon and Inlay services. Rejected: the worker, which would
       build the inputs of its own tests.
    3. A label neither the spec nor a mockup gives: the test-writer, which finds controls by
       label before the screen exists, picks it from the nearest ruled example and lists it
       as a _visible choice_ line for the user (§ 4 item 6 point 3). The worker uses the
       label the test names. Rejected: stopping and sending the task back, which would stop
       often.
    4. Where the reviewer's lines go: a "To look at" section in `tasks/README.md`, beside
       _Needs your eye_, one entry per finished build step. The user deletes an entry after
       looking. No task of the next build step starts while a path step's entry stands
       (item 4 point 2). Rejected: no new section, the user holding back `ready` on the
       next step's tasks until they have looked.
    5. How a task names its step and mockup: no new field. The Serves line names the build
       step, whether it is a path step, and whether the task is the step's last. The Work
       field names the mockup, and the place on it, and the saved state the tests start
       from.
    6. The task-preparer's instructions gain point 5, since it drafts the tasks.

Excluded: the task format and ready rule — `notes/task-format.md`; the pipeline agents and
workflow — `notes/process-efficiency.md`; what a worker decides alone — § 4 item 6.

## 6. Left open on purpose — `settled` (2026-11-20; opened 2026-11-12; items 1 to 9 ruled 2026-11-13; item 10 2026-11-14, amended 2026-11-15; item 11 2026-11-16; items 12 to 15 2026-11-17; item 15 amended and items 16 to 19 ruled 2026-11-18; items 20 to 23 2026-11-19; items 24 and 25 2026-11-20)

What the spec deliberately does not decide, so the pipeline knows what it may not decide
either.

**Scope list, drafted 2026-11-12; accepted as drafted by the user the same day.** The aim:
nothing in the spec stays unruled. Every point below gets a ruling, "not in the first version"
being one, and the place that calls it open is rewritten as the ruling. Every item _not discussed_ unless marked.

The nine entries this section already holds, under *The entries* after this list, each to be
confirmed or ruled:

1. A default view for a new project (§ 1 item 4). Ruled 2026-11-13: none.
2. Undo after v1 (§ 1 item 19). Ruled 2026-11-13: not in the first version; no later shape
   chosen.
3. A history of a session (§ 3 item 2). Ruled 2026-11-13: not in the first version.
4. A pane as one view of an app (§ 7 item 3 point 4). Confirmed 2026-11-13: the ruling of
   2026-10-07 stands, yes but not in the first version; waits on roadmap C9.
5. Collecting an app from a link (§ 7 item 8). Confirmed 2026-11-13: the ruling of 2026-10-10
   stands, not in the first version.
6. Other orders for the library (§ 7 item 17 point 2). Confirmed 2026-11-13: the ruling of
   2026-10-16 stands, newest first only in the first version.
7. Categories in the library (§ 7 item 17 point 3). Confirmed 2026-11-13: the ruling of
   2026-10-16 stands, none in the first version.
8. An author's own image in the library (§ 7 item 17 point 1). Confirmed 2026-11-13: the
   ruling of 2026-10-27 stands, not in the first version.
9. A light theme (§ 4 item 3 point 4). Confirmed 2026-11-13: the ruling of 2026-11-09 stands,
   dark only in the first version.

Called unruled where they stand:

10. Whether a person's page also answers at their DID (§ 7 item 4 point 1, and the last line
    of item 4). Ruled 2026-11-14: yes, by redirecting to the handle's address; nothing in the
    wizard offers the DID's address. Amended 2026-11-15, for a handle change: the address
    stays the handle's; the wizard does nothing about a link written with the old handle; a
    deployed app's address follows the handle the same way (§ 7 item 4 point 1, item 5 point
    1, item 9 point 1).
11. The layout of the dashboard's panes (§ 7 item 3), and with it the public page's (§ 7
    item 4). Ruled 2026-11-16: on both pages the rows and columns roadmap C9 gives a view, the
    person laying out panes as they lay out a view; each page keeps its own layout and
    neither starts from the other's; the details are settled when C9 is specified (§ 7 item 3
    point 5, item 4 point 5).
12. The landing tour's other words (§ 7 item 1 point 6). Ruled 2026-11-17: all as drawn in
    `mockups/ui-17-tour-owner-header.html`. The tour does not carry the line "Build with
    Collective Intelligence"; that line goes with the wizard itself.

Assumed, not ruled:

13. The landing tour plays every time for a person not signed in with no app in the browser
    (§ 1 item 1). Ruled 2026-11-17: yes, from scene 1 every time; the wizard does not remember
    that the tour was seen.
14. A new view's three layouts start identical (§ 1 item 4). Ruled 2026-11-17: yes, the same
    stack in the same order at all three sizes.
15. At Generate: the author defaults to the signed-in handle; a person not signed in can
    download only (§ 1 item 11). Ruled 2026-11-17: both, and the download works: that
    person's new data types are not published and carry a placeholder name the browser makes
    up, with a notice at the first new type and again in the generate dialog. Amended
    2026-11-18: the made-up part of the name is a random string, not words. Extended
    2026-11-21, after the test against real servers (item 22): a private type's storage
    description is unpublished with the type, and a server with Spaces refuses the whole
    sign-in to an app that asks for private storage it cannot look up, so this person's
    download does not ask for private storage. Everyone can sign in to it, and its private
    features show as unavailable with a reason of their own: "This copy of the app was made
    without private storage." The person is told when they mark a type private, by a
    line under the switch (§ 7 item 15 case 7), and again in the generate dialog's notice.
    Signing in and generating again publishes the description, and the app then asks.
    Rejected: requiring sign-in before a type can be marked private; a download that asks
    and cannot be signed in to on a server with Spaces.
16. On a phone the device toggle starts at mobile; the manual workflow's drag and drop works
    in the stacked diagram (§ 1 item 12).
    Ruled 2026-11-18: both. Moving a component tile can also be done by taps alone, and a
    slot's hover-only buttons show when the slot is tapped.
17. The wording of each notice is the tasks' to settle (§ 1 item 13). Ruled 2026-11-18: yes,
    written by the worker and listed at the merge, as § 4 item 6 point 3 has it.
18. The personal page on a phone, five points drawn and not ruled: the folded masthead on an
    app opened alone; the header keeping Arrange and the menu; the shelf as a sheet; the Add
    link on a shelf tile; the arranging controls in the dark style (§ 7 item 14).
    Ruled 2026-11-18: all five as drawn, the shelf's pull bar shrinking it to a strip and
    bringing it back, and dragging kept beside the Add link. Ruled with them: an app opened
    alone has no wizard's header at any width, and is opened alone from the dashboard only
    in the first version (§ 7 item 3 point 3).
19. A library listing and its picture change only at a Generate (§ 7 item 17 point 1).
    Ruled 2026-11-18: listing an app and choosing its picture, yes; a listing can also be
    removed from the app's tile on the shelf, without a Generate. Ruled with it: deleting an
    app takes its listing down, and the people who collected it keep it running (§ 7 item
    15 case 1, reversed), with "make my own copy" still working on it; the wizard stops
    serving any app nobody has opened for 12 months (§ 1 item 11), and a pane says so (§ 7
    item 15 case 8).

Assumed about the server, not verified; each needs a check, or a ruling that holds either way:

20. Publishing a lexicon a second time is harmless, so Retry may repeat a step (§ 1 item 13).
    Ruled 2026-11-19: it holds as long as the publish route writes each schema record with
    `putRecord`, the call that creates or replaces, never `createRecord`, which refuses a
    record already there and would fail every Retry after a partly finished publish; and as
    long as it adds the DNS text record only when none is there. Both are now requirements
    on the route (§ 2 item 4). The old builder's route does both; the new one is not yet
    written. Not tested against a live server.
21. Whether the server shows the full consent screen again for an app it granted before
    (§ 7 item 9; item 15 point 5 depends on it).
    Ruled 2026-11-19: it depends on the kind of app, so the kind is ruled. Found in the
    reference server's code and the protocol's spec: for a browser-only app, one with no key
    of its own, the server shows the consent screen on every request and ends the connection
    after two weeks however much it is used. For an app that proves itself with a key, the
    server skips the screen when the person approved the same permissions before and signed
    in to the server in that browser within 7 days, the approval being kept per account, and
    the connection lasts up to two years if renewed at least every three months. The
    dashboard's apps are the keyed kind, built the light way: the browser keeps each app's
    connection, and the wizard's server only signs the short proof that a request comes from
    that app (§ 7 item 9 point 1; § 3 item 6). Confirmed against real servers 2026-11-21, one
    with Spaces and bsky.social: the server accepts a proof made this way when the app asks
    for a connection, completes it and renews it; an approved app reconnects with no screen
    to answer, in about half a second; and reconnecting needs a window or a full-page
    redirect, since the server forbids loading its pages in a frame. The server keeps a
    person's sign-in in a browser only when they tick "Remember this account on this
    device" as they sign in; without it, the server with Spaces asked for the password at
    every connection and showed the consent screen after it. Rejected: browser-only apps, which would mean the reconnect banner and
    a popup per app every two weeks; the wizard's server holding every person's connections
    and carrying the apps' traffic. Left as they are: the wizard's own sign-in, and a
    deployed app's copy at its own address.
22. A signed-in request to a Space route tells whether a PDS holds Spaces (§ 7 item 12).
    Ruled 2026-11-19: it does not, so the app goes by the permissions it was given instead.
    Found in the reference server's code: a server without Spaces quietly drops a Spaces
    permission it is asked for, signs the person in with the rest, and reports the list of
    permissions it gave; so the Spaces permission is in that list only when the server has
    Spaces and the person allowed it. A request to a Space route is refused with a "missing
    permission" error by both kinds of server unless the permission was given, the two
    refusals differing only in the permission the message names. The app reads the list and
    sends no such request. When the Spaces permission is missing, the private features show as
    unavailable with one reason that covers both possible causes, the server having no Spaces
    or the person having turned the permission off on the consent screen, such as "Your PDS
    didn't grant private storage. It may not support it yet." A server that gains Spaces later
    is noticed only when the person grants the app its permissions again. Rejected: the
    request alone; the list plus the request, telling the two causes apart by the wording of
    an error. Confirmed against real servers 2026-11-21: bsky.social signed the person in with
    the Spaces permission dropped, its list holding the other permissions only; the server
    with Spaces listed the permission written out in full, with the person's id and the
    type's collections added. Found in the same test: a server with Spaces looks up the
    published description of the kind of Space an app asks for, and when it finds none
    refuses the whole sign-in before any screen, with `invalid_scope`, "Unable to retrieve
    space declarations"; naming the collection in the permission does not avoid the lookup.
    The description is a lexicon, published with the app's others at Generate (roadmap C6).
    An author who is not signed in publishes nothing, which item 15 rules on. Measured
    2026-11-21: a server that looks before the description can be found remembers the miss
    for as long as the name's domain allows, 30 minutes on thelexfiles.com, and refuses
    every sign-in to the app meanwhile; the name itself was findable within 23 seconds of
    publishing, and the collections the description lists need no published lexicon for
    sign-in to succeed. Ruled 2026-11-21: Generate's publish step is not finished until the
    description can be found, so the permission step never asks too early (§ 1 item 11);
    and an app whose sign-in is still refused for this reason asks again without private
    storage and from there treats the case as a server that did not give the permission
    (§ 7 item 12). Rejected: asking again alone, which leaves an author who met the half
    hour without private storage until they connect afresh; a failed sign-in with a button
    to try again, which keeps failing for the half hour.
23. The server offers a revocation call the page can make from the browser (§ 7 item 13
    point 3).
    Ruled 2026-11-19: it does. Found in the reference server's code: the call,
    `POST /oauth/revoke`, is accepted from a page at any address and stops the connection
    being renewed at once. Access the server gave before the revocation ended at once on
    the server with Spaces; on bsky.social it still worked just after, and runs out within
    the hour. It must carry the same two proofs as a renewal, the browser's own and the app's,
    so the wizard's server signs for a revocation as it does for a renewal (§ 3 item 6). The
    server answers "ok" whether or not it revoked anything, so the page learns of a failure
    only when the request does not arrive or is malformed; "forgets the connection anyway"
    (§ 7 item 13 point 3) covers every case. Revoking does not make the server forget that
    the person approved the app, which it keeps per account, so under item 21 a removed app
    collected again would get no consent screen. A collection therefore asks the server to
    show its screen whatever it remembers (`prompt=consent`); reconnecting an app already in
    the pool does not (§ 7 item 13 point 4). Rejected: letting a re-collected app skip the
    screen. Ruled with it: the address of an app's permission file, which is how the server
    tells one app from another, and of the files the dashboard loads for it, is made from
    an id unique to that app, never from its name (§ 7 item 9 point 1). An app made under a
    deleted app's name is then new to the server, which shows its consent screen at
    Generate unasked, and cannot overwrite the files a deleted app keeps for the people who
    collected it (item 19). The form of the id is not ruled. Rejected: an address made from
    the name, with Generate forcing the screen, which leaves the overwriting. Ruled with it
    too: the signing route checks its caller as the publish route does (§ 3 item 6). The
    browser asks the person's own server for a short-lived token addressed to the wizard's
    server and naming the signing method, the wizard's server checks it against the
    person's public key, and the wizard's own sign-in requests the permission that token
    needs. The wizard's server signs a proof only for use at that person's own server,
    which it finds from their identity, and the browser may reuse one token until it
    expires, an hour at most. A signed proof alone opens nothing, since connecting,
    renewing and revoking also need what stays in the person's browser; the check keeps
    strangers from the key and ties each signature to a known person. While the wizard's
    own sign-in has lapsed no app can connect, renew or be revoked. Confirmed against real
    servers 2026-11-21, on both: the revocation works from the browser; a revoked app
    reconnects with no screen, and `prompt=consent` brings the screen back; and the
    person's server issues the signing route's token to the wizard's sign-in, signed with
    the person's key, lasting 60 seconds unless the page asks for longer, an hour at most.
    Found with it: the permission for that token must name the wizard's server by its id
    and a service name, as in `did:web:<host>#<service>`. Written with the id alone, the
    server drops the permission at sign-in and then refuses the token.
24. Whether the server refuses a whole grant or only the undeclared part (§ 7 item 15
    point 4).
    Ruled 2026-11-20: the whole request, and only a fresh one. Found in the reference
    server's code: when an app asks for a connection, the person's server checks each
    permission asked for against the app's permission file and refuses the whole request,
    before any consent screen, at the first one the file does not list; it never grants the
    listed part alone. A request that asks for less than the file lists is accepted. A
    connection already made is never checked against the file again: each use and each
    renewal goes by what the person approved. The server keeps its copy of a permission file
    for 10 minutes before fetching it again. So a pinned version whose author has since
    dropped a permission runs on untouched while its connection lasts, up to two years
    (item 21), and is refused only when it must connect afresh: on a new device, after a
    cleared browser, or with its connection revoked or run out. For that case each version
    gets a permission file of its own, written at its Generate at an address of its own and
    never rewritten, and the pinned version connects under it once the person has approved
    it again (§ 7 item 15 case 4, item 9 point 1). Rejected: Follow the latest version as
    the note's only action, the 2026-10-15 ruling, which moves a person off the version
    they pinned; asking only for the permissions still listed, which runs the older version
    with one missing. Confirmed against real servers 2026-11-21, on both: a connection went
    on renewing and writing under a permission its app's file no longer listed, at once and
    11 minutes after the rewrite; a fresh request for the dropped permission was refused
    whole, before any window; and the same request was accepted under the version's own
    file, the server showing its consent screen as for a new app.
    Ruled with it: the 10 minutes after an author adds a permission. A person's server
    that fetched the app's permission file within the 10 minutes before a regeneration
    still checks against its old copy, and refuses whole a request for the added
    permission until it fetches again. Use does not renew the copy's age, so on the
    reference server the wait is 10 minutes at most. It can meet the author at Generate and
    a person following the app at the pane's button (§ 7 item 9 points 2 and 5), never a
    first Generate. The page tells the case without reading the error's wording: the
    server refused although every permission asked for is in the app's current file. It
    shows no error. The app runs on with the permissions it has, the pane's "needs a new
    permission" note gains the line "Your PDS hasn't caught up with this update yet. This will be ready in a few minutes."
    and its button waits; the page asks the server again quietly about once a minute,
    and when the request is accepted the line goes and the button works. For the author,
    Generate finishes and places the app, and the permission is asked for from the pane.
    Not drawn. Rejected: an error with Retry, which reads as something broken when waiting
    mends it; always waiting 10 minutes after a regeneration before asking, which delays
    everyone for a copy most servers do not hold and trusts a figure another server may set
    differently. Confirmed against real servers 2026-11-21: the server with Spaces refused
    the added permission for 10 minutes after it first fetched the file and accepted it
    after, each request made by the page with no window opening. bsky.social keeps several
    copies of a file, each fetched at its own time, so within the 10 minutes its answer
    depended on which copy the request met: the added permission was accepted after 3
    minutes, and a dropped one was still accepted at times. Asking again each minute
    covers both servers.

Already ruled "not in the first version" or "a later story" in their own sections:

25. Whether each of eight such things gets an entry here too: copying an own app (§ 1 item
    3); a custom domain or short name for the page (§ 7 item 4 point 1); apps that read a
    visitor's repo, the social side (§ 7 item 1 point 7, item 4 point 3); a "share a visitor
    link" button (§ 7 item 5); sorting controls on the shelf (§ 7 item 6); different
    backgrounds for the dashboard and the public page (§ 7 item 7 point 6); a tablet layout
    (§ 7 item 19); the footer line's removal as a paid offering (§ 7 item 1).
    Ruled 2026-11-20: yes, all eight. Each entry restates the ruling where it stands and
    decides nothing new.

**The entries.**

- A default view (§ 1 item 4; ruled 2026-11-13). A new project starts with no view. The first
  view is made when the dialog reaches views or the person adds one by hand; until then the
  Views column shows its dashed note.
- Undo (§ 1 item 19; ruled 2026-11-13). Not in the first version, and no shape is chosen for
  a later one. The shapes discussed: an "Undo" offered for a few seconds after a delete; a full undo and
  redo of every change, one step per answer, edit, delete or applied text, with the delete
  confirm then in question. A saved or unbounded history would store changes rather than
  whole copies, behind the Back stack's interface (§ 3 item 2).
- A history of a session (§ 3 item 2; ruled 2026-11-13). Not in the first version: the Back
  stack holds only what Back needs, in memory. The uses discussed for a later one: an activity
  log the person can read; a record to attach to a bug report.
- A dashboard pane as one view of an app rather than the whole app (§ 7 item 3 point 4; ruled
  2026-10-07, confirmed 2026-11-13). Yes, but not in the first version, which places whole apps
  only. It needs the page to tell the app's bundle which view to open and the bundle to drop
  its own navigation, and waits on roadmap C9.
- The details of the two pages' layout (§ 7 item 3 point 5, item 4 point 5; ruled
  2026-11-16). The layout of the dashboard and of the public page is roadmap C9's rows and
  columns; what that leaves is settled when C9 is specified with the user (§ 5 item 6), and
  the tasks may not settle it: where a newly placed app lands, the order the phone's one
  column takes, whether a page keeps a layout for each screen size, the arranging gestures,
  and the form the arrangement record stores.
- Starting one page from the other's layout (§ 7 item 4 point 5; ruled 2026-11-16). Not in
  the first version: each page starts with only what the person placed on it. The shape
  discussed for a later one: an action while arranging, "copy the layout from my other page".
  A copy onto the public page would have to leave out the apps that cannot show there, and a
  copy onto the dashboard would replace a layout that usually holds more apps.
- An app opened alone from the public page (§ 7 item 3 point 3; ruled 2026-11-18). Not in
  the first version: an app is opened alone from the dashboard only. The use discussed: a
  visitor on a desktop seeing an app bigger than its pane; on a phone every pane is already
  full width.
- Collecting an app from a link (§ 7 item 8; ruled 2026-10-10, confirmed 2026-11-13). Not in
  the first version, and not ruled out. The shape discussed: while arranging, a person pastes a link
  into the library and the app's entry appears with Collect, inside the wizard and after sign-in.
  A link outside the wizard that opens it and offers to collect was not wanted, since it could
  put a collect prompt in front of someone who never went looking.
- Other orders for the library (§ 7 item 17 point 2; ruled 2026-10-16, confirmed 2026-11-13).
  Newest first is the one order in the first version, and no other is chosen for a later one. The shapes discussed: most collected first, which
  needs a count of collections the library does not keep, a collection being a reference in the
  collector's own repo; a sort control for the person's own choice.
- Categories in the library (§ 7 item 17 point 3; ruled 2026-10-16, confirmed 2026-11-13).
  None in the first version; the trigger is the list outgrowing scrolling and search. The shape discussed:
  the wizard deriving them from the record kinds the AppSpec names, which it already reads for
  the permission sentences, rather than the author picking from a list.
- An author's own image for the library (§ 7 item 17 point 1; ruled 2026-10-27, confirmed
  2026-11-13). Not in the first version, where the picture is none, the wizard's empty render or
  one with the author's data, chosen at Generate; an upload adds a step and a moderation question.
- A light theme for the wizard's own screens (§ 4 item 3 point 4; ruled 2026-11-09, confirmed
  2026-11-13). Dark only in the first version. The shapes discussed: light and dark following
  the device's setting; a switch in the wizard, which needs somewhere to remember the choice.
  Either way every screen and state is checked again in the light colors, none of them drawn.
- Copying an own app (§ 1 item 3; § 1 settled 2026-09-26). Not in the first version: the shelf
  offers no copy of an app the person made. "Make my own copy in the builder" on a collected
  app (§ 7 item 11) is another thing, and is in.
- A custom domain or a short name for the page (§ 7 item 4 point 1; ruled 2026-10-07). Not in
  the first version: a person's page is at the wizard's origin under their handle, and the
  address under their DID redirects to it.
- The social side (§ 7 item 1 point 7, ruled 2026-10-02; item 4 point 3, ruled 2026-10-07). A
  later story. On a public page every visitor, signed in or not, sees what a stranger sees;
  an app noticing the visitor and reading their repo too, such as marking the shows they are
  also going to, is left out. The tour's three example apps read only Maya's own repo, and
  none needs a gathering service, a server collecting records from many people's repos.
- A "share a visitor link" button (§ 7 item 5 point 4; ruled 2026-10-08). Not in the first
  version: nothing in the wizard offers the link, on the deploy screen or anywhere else. The
  link itself works, written by hand with the handle; a later story adds a button, not a
  mechanism.
- Sorting controls on the shelf (§ 7 item 6 point 3; ruled 2026-10-09). None in the first
  version: tiles are most recently changed first, New app and Open a file fixed at the front
  and the way into the library at the end.
- Different backgrounds for the dashboard and the public page (§ 7 item 7 point 6; ruled
  2026-10-30). Not in the first version, which asks for one background and writes it to both
  arrangements. Each arrangement record keeps its own field, for a later version to let them
  differ.
- Position, zoom and tint controls for a background picture (§ 7 item 7 point 6; ruled
  2026-11-23). None in the first version: the picture fills the page, cropped to fit.
- A tablet layout (§ 7 item 19; ruled 2026-10-30). None in the first version: the phone
  layout below 1024px and the desktop layout from 1024px, so a tablet in portrait gets the
  phone layout and in landscape the desktop one. The tablet size of a view's device toggle
  (§ 1 item 4) is another thing, and is in.
- Removing the footer line (§ 7 item 1; ruled 2026-09-28). Every public page carries the
  footer line, the stranger's door, for now; its removal may one day be part of a paid
  offering.

## 7. The personal page — `settled` (2026-10-30; drafted 2026-09-23; reshaped 2026-09-27)

The home of a signed-in person, and the place their apps run. Roadmap C11 holds the direction
and its open questions; this section holds the screens. Same form as § 1: present tense, each
item _ruled_, _outline_ or _not discussed_, open points as questions, drawings in Appendix B. The
list of items was drafted and accepted by the user on 2026-09-23 and amended on 2026-09-27, when
the user set the shape below; items 1, 2, 5, 7, 12 and 16 are new or recast by that amendment,
and the old combined-page item is folded into items 3 and 7; item 17 was added at the user's
direction on 2026-10-11, while ruling item 8's drawing, item 18 on 2026-10-13, while ruling
item 11, and item 19 on 2026-10-18, when the user asked where tablet widths were covered. Settled
2026-10-30 with every item _ruled_, item 19 the last, at the user's word. It ships in the same
version as § 1's builder (the user, 2026-09-28).

**Across the page.** After sign-in the personal page is home; the builder is a tool opened from
it for one app at a time. The page has two arrangements of working apps, composed by the person
from one pool, their own built apps and apps collected from the library:

- The *dashboard*, seen only by the person, signed in. Every app on it runs in full, as the
  person, reading and writing their repo. It holds apps that show data the person keeps to
  themselves, apps that are simply more useful here than in public (a weather app), and the
  editing side of what the public page shows (the favorite bands list is changed here).
- The *public page*, at an address of its own, seen by anyone. Every app on it runs in viewer
  mode (item 5): no session, reads only, the owner as its subject, showing the owner's public
  records and other public data live from the PDS.

One app can sit on both: the same favorite bands list, editable on the dashboard and read-only
on the public page. Two or three apps side by side in panes, the desktop-shaped page the landing
page's ring pictures, is what an arrangement is; there is no separate combined page.

The page is the runtime for every app on it: each app is the same static bundle a deployed app
is, served from a path under the wizard's origin, and told by the page who it runs for, through
a session on the dashboard and through a supplied subject on the public page. Apps hosted
elsewhere are not on the page. A collected app runs as the person who collected it, writing to
their repo, with no address or handle of its own; the author's deployed copy is untouched.

The gallery (§ 1 item 3) is the dashboard's arrange mode (item 6), and the gallery's ruled
behaviors carried over with it (2026-10-09).

**1. Home and the builder — ruled 2026-10-03; point 10 ruled 2026-10-24.** The dashboard is what a signed-in person lands on, and
the landing tour is never shown to them. The builder opens from the arrange mode (item 6): from
an own app's tile, or from New app and Open a file. The builder's header carries a way back to
the page at the left, in place of a switch between spaces.

The landing (reopened here by item 16) is ruled 2026-09-28 as drawn in
`mockups/ui-12-landing-page-first.html`, which replaces `ui-08`'s tour: a first-time visitor
sees an example person's public page; the tour shows the page, its dashboard as well as the
public side, and how one app was made; the opening question stays, worded "What would you like
to build?" ("What will you build?" was checked the same day and is LEGO Fortnite's tagline, so
not used); the footer line on every public page is the stranger's door, for now, and its removal
may one day be part of a paid offering. `ui-08`'s tour of the workspace is kept for borrowing
and as the starting point of the builder's own tour (item 18). Ruled 2026-10-04:
`mockups/ui-14-landing-picture-background.html` replaces `ui-12` as the landing, the same tour
with the example page's background a picture and each app a panel on its own background (point 8);
`ui-12` is kept as the record of the tour's rulings.

The opening card, ruled 2026-09-28 (later), is a choice of two doors, not a question with an
answer box: "Where would you like to begin?", then "Build my page from existing apps" and
"Create an app", each one line, the app door with the hint "Put it on your page, or download it
and deploy it elsewhere" under it. The page door needs sign-in: it opens the sign-in card of § 1
item 2 without "Continue without signing in", and after sign-in the dashboard opens in arrange
mode (item 6) with the library open. The app door opens the text card "What would you like to
build?", labeled Question 1 with the rotating placeholder, then the sign-in card as § 1 item 2
rules it, "Continue without signing in" kept, and then the builder straight away, never through
the dashboard. Sign-in is not a door: the fine print reads "Already have a page or an app? Sign
in. Saved an app as a file? Open it here." (the second sentence ruled 2026-10-03, since "AppSpec file" means nothing to a
first-time visitor; "Sign in" in the highlight color, "Open it here" plain underlined), and a returning person the wizard cannot recognize signs in
from there or from the header, lands on the dashboard, and opens their app from its tile; there
is no shorter path, since the wizard cannot know which app they want before sign-in. A person
who picks the app door by mistake and signs in reaches the builder on a new app, with the
dashboard one click back in the builder's header. A signed-in arrival never sees the card, and a
browser holding an app gets the sign-in card at once over it, both as § 1 rules. The words
of the doors card and the question card, the rotating placeholder's six examples included, are
ruled 2026-10-03 as drawn. On the two sign-in cards the line under the heading is larger and
brighter than fine print, and the line under the box is as § 1 item 2 now has it; the page
door's card's own words, "Sign in to build your page." and "Your page lives in your own repo,
so it starts with a sign-in.", are ruled as drawn the same day. Ruled 2026-10-03: the doors card carries no "Question 1" label, since
a door is not an answer. Points 1, 2 and 4 below are closed by this; § 1 items 1 and 2 were
reworded to it 2026-10-09 (item 16).

The points gone over one by one, all closed:

1. What follows the opening card — ruled 2026-09-28 (later), see the paragraph above: each
   door leads to the sign-in card of § 1 item 2 over the muted example page, the page door
   without "Continue without signing in", the app door after the text card and with it.
2. Where a new person lands after sign-in — ruled 2026-09-28 (later): the page door lands on the
   dashboard in arrange mode with the library open; the app door lands in the builder. The
   widened opening question is answered by the doors: the person says which they want first, so
   the no-AI wizard (2026-05-18) never has to split a page-level wish into apps.
3. The way back from the builder to the page — ruled 2026-09-29. It sits at the far left of
   the builder's header, before the app name: a left arrow and a short label, then a thin slash,
   then the app name and its saved mark, so the header reads as a path, page then app. It always
   leads to the dashboard, never the public page and never "wherever the person came from":
   the builder opens only from the arrange mode or from the app door, the public page has
   nothing to edit, and a person who has never seen their page still has an empty dashboard.
   The label reads "Dashboard" (item 2, ruled 2026-10-06). Going back needs no confirm and loses nothing, since saving is automatic (§ 1 item
   10). A person who continued without signing in has no page and sees no arrow or label. The
   header menu's project picker is dropped: the arrow is the one door back, and the menu keeps
   Save to PDS, Export and Open a file (§ 1 reworded 2026-10-09, item 16). Drawn in
   `mockups/ui-04-layout-d.html`, with a knob for the label's wording.
4. Whether sign-in is required — ruled 2026-09-28 (later): required for the page, optional for
   an app; "Continue without signing in" stays on the sign-in card behind the app door only,
   and no sentence about it sits on the landing.
5. A person with exactly one app — ruled 2026-09-30. If the app is finished they land on the
   dashboard like anyone else, the one app running and the rest of the page bare. If it is not
   finished it cannot run on the page (item 16, what Generate means), so the dashboard opens
   already arranging (item 6), the app's tile on the shelf saying what is left and offering
   "Continue in builder". Rejected: sending either person straight into the builder. Drawn in
   `mockups/ui-13-dashboard-modes.html`, situations 3 and 4. Ruled 2026-10-03: any
   dashboard with nothing able to run opens the same way.
6. The tour's words — ruled 2026-10-01. The captions were gone over scene by scene. Scene 3
   reads "Each one reads her own data, kept in an account she owns, not on our servers. She can
   take it anywhere."; scene 5, "She adds a band. It is saved straight to her own repo, and the
   page shows it at once."; scene 6, "She made three of these. The fourth she added from our
   app library, and it runs on her data all the same." (reworded 2026-10-03, since the dashboard
   it now sits on shows four apps); scene 8 stays as drawn. The panel in scene
   7 is titled "How 'Favorite bands' was made" and no more, since the caption already says the
   rest. Scene 2 has no caption (ruled 2026-10-24): it repeated scene 1's sentence, "This is
   Maya's page. Three small apps, all running live, all hers.", which scene 1 says across the
   middle; scene 2 shows the page with its three panes lit and nothing else over it. The caption
   band at the foot is then scene 7's alone. The switch between Dashboard and Public page shows in every scene, Public page marked in
   scenes 1 to 3 and Dashboard from scene 4 to the end, with its status line beside it; since
   2026-10-18 both belong in the wizard's header, not the example page's masthead (item 2), and
   the stranger's view has neither. The tour's header is Maya's in every scene, and the tour's own controls
   sit in a light strip in the bottom right corner of the page (ruled 2026-10-23 under item 2; its place and color, point 10). The other words are
   ruled as drawn 2026-11-17 (§ 6 item 12): the captions of scenes 1, 4 and 7, "This is Maya's
   page. Three small apps, all running live, all hers.", "Signed in, she sees the private side
   of the same page: the same apps, now editable, and one more that only she sees." and "Every
   app here was made by answering questions. No code."; the repo card of scene 3, "Maya's own
   repo" over "her Personal Data Server · every record here is hers"; on Maya's page, the
   footer line "Made on AppSpec wizard · Make your own page", "made by @tomas.example.social"
   on the collected app and "only you see this" on Habits; and every word inside scene 7's
   panel. The tour does not carry the line "Build with Collective Intelligence", which goes
   with the wizard itself. The cards' words are ruled 2026-10-03 (the paragraph above).
7. The example apps — ruled 2026-10-02: three, as drawn, and all three read only Maya's own
   repo. No app that needs a gathering service (a server collecting records from many people's
   repos) is shown, deliberately: the tour's promise is "her own data, in an account she owns,
   not on our servers," and every app on screen keeps it; the social side is a later story.
   Three is the fewest that carry the tour, one made, one swapped to show the private side, one
   collected from the library. Rejected: making the shows app a friends' list, which would
   break scene 3's caption; and a smaller "friends going" mark on its rows.
8. The look of the example page (the user, 2026-09-28): as drawn, every app wears the wizard's
   own style, and the page should instead show that people will make pages, apps and layouts
   that look nothing like the wizard. Three looks were drawn side by side in `mockups/looks/`,
   each the same page and content at rest with the wizard's header bar kept. Ruled 2026-09-28:
   look A, editorial, is chosen; B (playful poster) and C (minimal personal site) are rejected.
   Folded into `ui-12` the same day, every tour scene included; the dashboard side (the mode
   switch, drag handles, add lines, the habit tracker) is drawn in the look there for the first
   time, since the looks were drawn at rest. The dashboard drawing ruled 2026-10-02: it holds,
   with three changes drawn the same day: the drag handles darkened to the page's second ink,
   since they were near invisible; an add line under the habits, so every app that can be added
   to shows one; and the pulsing ring on the Dashboard switch in scene 4 removed, since it was
   not clear what it pointed out. How the tour shows the move from the public page to the
   dashboard, ruled 2026-10-03: a drawn pointer presses the switch. Scene 3 keeps the switch
   lit so it can be read as Public page; scene 4 arrives still on the public page, the
   pointer comes up and presses Dashboard, the underline moves across, and only then do the
   handles, add lines and habit tracker appear and the caption come in. The tour changes sides
   once: the dashboard is held from scene 4 to the end, the opening card included, and the band
   added in scene 5 stays on the list. Scene 6 lights Upcoming shows on the dashboard; scene 8
   lights the whole dashboard, its caption beside Maya's name, since the foot of the dashboard
   is not empty. Going backward nothing is pressed. Rejected: switching back to the public page
   for scene 6, which needed a second press and made the habit tracker vanish for no gain.
   The page's background, ruled 2026-10-04: a person chooses their page's background and each
   app carries its maker's, so the example page shows apps as panels on a background of Maya's
   own. Of four drawings in `mockups/looks/look-a-backgrounds.html`, a picture (option 4) is
   chosen; the other three rejected. Carried through the whole tour in `ui-14`, which replaces
   `ui-12` as the landing; accepted as drawn there: cream rings and repo lines, the picture at
   full strength in the opening scene, the habit tracker on pale lilac, no blur behind the
   captions, panels ending where their content ends. The dashboard shares the picture: the
   first version asks for one background and applies it to both arrangements (item 7 point 6,
   ruled 2026-10-30).
   Also ruled 2026-10-02 (later): the reading log stays on the dashboard and the habit tracker
   slides in beneath it in the same column, rather than taking its place; the dashboard is the
   public page plus what only she sees, which is what scene 4's caption says, now worded "the
   same apps, now editable, and one more that only she sees". The swap had made the caption
   untrue (the habit tracker is a different app) and was hard to notice. To fit the screen, the
   reading log is two entries and each habit one line with a short status.
9. How the tour moves — ruled 2026-09-28: by arrows. The person presses forward or back, at the
   sides of the screen or on the keyboard, dots show where they are (in the strip, point 10), and
   each scene's motion plays on arrival and holds. A version that changed scenes by itself every
   few seconds was drawn first and rejected; `ui-12` no longer carries it.
10. Where the strip of the tour's controls sits, and its color — ruled 2026-10-24. The strip
   floats in the bottom right corner of the page, inset from the edge as the arrows are, and it is
   light: a neutral near-white pill with dark text, the dots dark on it, Sign in a dark-outlined
   button, "Make your own page" in the wizard's accent as before. Bottom right because the foot's
   center is where the tour's own content sits, the caption band of scene 7 and the repo card of
   scene 3, and the corner is empty in every scene; the tour's furniture lives at the edges, as the
   arrows do, and the middle is for what the tour shows. Light because the strip sits over the
   picture's darkest part, the hills, where a dark pill does not stand out; it is the one piece of
   tour furniture holding a call to action, so it alone leaves the arrows' dark style. The two
   foot elements keep left of it: the caption band runs from the page's left edge rather than
   centered, and the repo card sits a little further left. Rejected: centered at the foot, where
   it ran into the caption band and the repo card; right-aligned to the page's footer, which still
   clipped both; the dark pill in the corner. Drawn in `ui-17`, with a knob for the dark one.

**2. The two arrangements and the switch between them — ruled 2026-10-06; the switch moved to the header 2026-10-18; the status line made one control 2026-10-20.** The two
arrangements are called "Dashboard" and "Public page" to the person; "personal page" is the
design notes' name for the whole, the two arrangements and their shared pool of apps, and is
never shown to a person.

The owner's controls live in the wizard's header, and nothing under the header differs between
the owner and a visitor (ruled 2026-10-18). The switch, the two names with an underline that
slides between them, sits in the wizard's dark header bar above the page, with a status line
beside it: "Only you see this" on the dashboard side, "Public page · anyone can see this" on the
public side, and "Public page · off · nobody can see this" when the public page is turned off.
The page's own masthead holds the name and the handle and nothing else, the same on both
arrangements and to everyone. The owner's public side is rendered as a visitor's is, in viewer
mode with no session (item 5), so what the owner sees under the header is the visitor's page,
footer door included. The precedent is the admin bar of WordPress and its peers: a thin bar of
the owner's controls over an otherwise unchanged public page. Rejected: the switch and the status
line in the page's masthead (the ruling of 2026-10-06, drawn in
`mockups/ui-14-landing-picture-background.html`), which made the masthead read differently to
the owner and to a visitor and left the owner guessing what the public sees; showing the owner
only the exact public view, in place or in a new tab, which leaves no way back and no way to
arrange. A visitor's view, signed in or not, has no switch and no status line and keeps the
footer door (item 1). The builder's way back (item 1 point 3) reads "Dashboard". A person may
have no public page at all; the switch shows all the same. An app opened alone has no header and so no switch (item 3
point 3). On the public side of a person who has
turned the public page off, a control to turn it on stands in place of the apps, reading "Turn on
my public page". There is no settings screen for it. Where the choice is stored is item 7's; what
a visitor sees at the address of a person who has none is item 4's.

The status line is one control — ruled 2026-10-20. Pressing it opens a small panel in the
wizard's style, a popover under the line on desktop and a sheet from the bottom on a phone, with
three rows, each with room to hit: a switch labeled "Public page", on or off, with the address
under it; "Open my public page", in a new tab; and "Copy link". Turning the page off or on is the
switch; the control in the turned-off page's body is a second way to turn it on. The line itself
ends in a small › to say it opens something. The pattern is the one shared by Notion's publish
panel, the share dialogs of Figma and Google Docs, and the "Published" badge of Framer and
Webflow: the state is shown where it is controlled, and the control is a switch, not a verb.
Rejected: the status line as the link itself, with a ↗ and "turn off" as a dim word after it (the
ruling of 2026-10-19), two small links too close together on a phone; "turn off" moved into the
header's menu, which the user ruled out since a person wanting to turn the page off must not have
to look for it. Drawn in `mockups/ui-13-dashboard-modes.html` at desktop width, the Side
control's last button or the line itself opening the popover, and in `mockups/ui-16-narrow-page.html`
phones 6 and 7, the sheet open and the page turned off.

At desktop width, ruled as drawn 2026-10-19 in `ui-13`: the switch sits just right of the
wizard's name, parted from it by a thin rule, with the status line after it on the same row, not
under it; the sliding underline is the wizard's accent color, not the page's. Its page keeps
mockup 12's plain look; the picture background is `ui-14`'s drawing (item 1 point 8), not this
one's. On a phone the header is item 14 point 4's. Redrawn 2026-10-21 in the drawings of items 1
and 8, `ui-14` and `ui-15`: the masthead holds the name and the handle only, the stranger's view
has neither control. On the landing tour, ruled 2026-10-23: the header is Maya's in every scene, the switch, the
status line and her handle, Public page marked through scene 3 and the pointer pressing Dashboard
at scene 4; the tour's own controls, the dots, Sign in and "Make your own page", sit in a strip
floating in the bottom right corner of the page, light on the dark hills, the dots alone once the
opening card is up (its place and color ruled 2026-10-24, item 1 point 10). Drawn in
`mockups/ui-17-tour-owner-header.html`, which replaces `ui-14` as the tour's drawing.
Rejected: the visitor's header through scene 3 swapped for Maya's at scene 4 (`ui-14`); two bars,
the visitor's header over Maya's framed screen (`mockups/ui-18-tour-two-bars.html`); the swap
given a cause, not drawn.

**3. The dashboard — ruled 2026-10-07 (the panes' layout, point 5, 2026-11-16).** Working apps
in panes, whole apps in the first version, run in full as the signed-in person. The points gone
over one by one:

1. The order of the panes — ruled 2026-10-07. The person sets it by arranging (item 6) and it is
   kept as placed: a pane sits wherever its handle was dragged, nothing reorders behind the
   person's back, and a newly placed app goes last. No automatic order; most-recently-changed
   first stays the shelf's order in arrange mode only.
2. What the dashboard opens on — ruled 2026-10-07. Always the panes, never the app last used:
   home looks the same every time, and item 1 already lands a returning person on the dashboard
   to open their app from there. An app seen big is opened on purpose (point 3).
3. An app opened alone — ruled 2026-10-07; the header and the public page 2026-11-18. Inside
   the page's chrome, not full width: opened from its pane, the app becomes the only pane and
   fills the page's body, with the masthead kept above it and a way back to the dashboard. The
   person never loses where they are, as the builder's way back keeps it. Full width with no
   chrome is what a deployed app at its own address is, and that exists already. The wizard's
   header is not shown while an app is opened alone, at any width: the person is using one
   app, the switch would say they are looking at the dashboard, and Arrange has nothing to
   arrange. The public page is reached by going back first. An app is opened alone from the
   dashboard only in the first version, not from the public page, by the owner or a visitor.
4. A pane as one view of an app — ruled 2026-10-07: yes, but not in the first version, which
   places whole apps only. The case is real (a habit tracker's today view without its history),
   but a one-view pane needs the page to tell the bundle which view to open and the bundle to
   drop its own navigation, a contract nothing has specified, and it depends on how views are
   laid out (roadmap C9). Held in § 6.
5. The layout of the panes — ruled 2026-11-16. The rows and columns roadmap C9 gives a view
   inside an app: a row holds columns, a column holds rows again, and each slot holds one
   pane. The person builds the dashboard's rows and columns the way they lay out a view in
   the builder, so there is one layout model to learn and one to build. The details are
   settled when C9 is specified with the user (§ 5 item 6), which comes before the page is
   built: where a newly placed app lands (point 1 says last), the order the phone's one
   column takes (§ 7 item 14 point 1), whether the dashboard keeps a layout for each screen
   size as a view does, the arranging gestures, and the form the arrangement record stores
   (item 7 point 1). Held in § 6. Rejected: a simple layout of the dashboard's own for the
   first version, equal-width panes wrapping into rows with no resizing, alone or with the
   rows and columns as the later shape. The public page is laid out the same way, with a
   layout of its own (item 4 point 5). No mockup draws the rows and columns; the three
   panes in one row of `mockups/ui-13-dashboard-modes.html` are a drawing choice.

**4. The public page — ruled 2026-10-07; the panes' layout, point 5, 2026-11-16.** The page rendered without a session at an address of its own.
Only apps that can run in viewer mode can be placed on it (item 6 enforces that when placing),
each showing the owner's public records and other public data; nothing writes. The points gone
over one by one:

1. The address — ruled 2026-10-07. Under the person's handle at the wizard's origin, with an @:
   a wizard at `starting.place` serves the page of `maya.bsky.social` at
   `starting.place/@maya.bsky.social`. The handle comes from the person's atproto account: sign-in
   gives the wizard their DID, and the handle is resolved from it, never assigned by the wizard.
   The @ keeps handles apart from the wizard's own paths. Since a handle can change, the page is
   keyed by the DID and the handle looked up each time. The wizard also answers at the DID (ruled
   2026-11-14): `starting.place/@did:plc:…` redirects to the address under the person's current
   handle, so a link written with the DID survives a handle change. Nothing in the wizard shows
   or offers the DID's address in the first version. At a handle change (ruled 2026-11-15) the
   page moves to the address under the new handle and the wizard does nothing about a link
   written with the old one: it finds the not-found page of point 2, or the page of whoever
   holds that handle next. Rejected: the handle's address alone; a "copy permanent link" on
   the page; the DID's address as the page's own, with the handle's redirecting to it,
   permanent but unreadable, and no help to a link typed by hand; the wizard remembering a
   person's last handle and redirecting its address, which needs the wizard's server to keep
   something about people and to answer page addresses, neither of which § 3 has. A custom domain or a short name of the
   person's choosing is not in the first version.
2. No public page at the address — ruled 2026-10-07. A plain not-found page, the same whether
   the person turned their page off, never made one, or the handle does not exist: it says only
   that there is no page at this address, and carries the footer door every public page has.
   Telling the cases apart would reveal who has an account with the wizard.
3. A signed-in visitor — ruled 2026-10-07. Sees what a stranger sees. Another person's public
   page shows the same thing to everyone, signed in or not; only the owner sees more, and only in the
   wizard's header (item 2's switch and status line); the page under the header is the same. A signed-in visitor keeps the wizard's header with their own name,
   but the page and its apps are the stranger's. An app on the page noticing the visitor and
   reading their repo too (marking the shows they are also going to) is the social side left for
   a later story (item 1 point 7).
4. An app that cannot load — ruled 2026-10-07. Whether the bundle fails, the owner's PDS does
   not answer, or a collected app's author unpublished it: the pane stays in place at its size
   with a short note in the page's own look, the app's name and "couldn't load". No error text
   and no button, since a visitor can do nothing about it; the other panes are unaffected. The
   owner sees the same note on the public side and learns the reason on the dashboard (item 15).
5. The layout of the panes — ruled 2026-11-16. The dashboard's (item 3 point 5): roadmap C9's
   rows and columns, built with the same Arrange button, handles and shelf, which work on
   whichever page the header switch shows (item 6 point 1). A second layout model would make
   the one arrange mode behave two ways. Each page keeps its own layout, stored in its own
   record (item 7 point 1), so the same apps can sit in different places on the two. Neither
   page starts from the other's layout: each starts with only what the person placed on it.
   Rejected for the first version: the public page's layout as the dashboard's starting
   point, or the reverse. A "copy the layout from my other page" action is the later shape
   discussed, held in § 6. The details wait for C9's specification, as item 3 point 5 lists.

Drawn in `mockups/ui-20-public-page.html` at desktop width and ruled as drawn 2026-10-26: the
page at its address under three headers, the not-found page, and point 4's pane as a knob
(Appendix B). Ruled with it, each about the thing drawn: a signed-in visitor's header is the
wizard's name, their own handle and their menu, with nothing between, and the way to their own
dashboard is in that menu (the handle's menu of § 1's header, Sign out its last entry, 2026-10-31); the not-found page reads "There's no page at this address." with the
address under it in the wizard's mono, as the "can't be reached" page of item 15 does; the
browser's address bar in the drawing is a drawing device, not the wizard's. Not drawn: a phone,
which is item 14's; the DID's address and its redirect (point 1, ruled 2026-11-14).

**5. Viewer mode — ruled 2026-10-08.** An app running with no session and no writes, for a subject
the page hands it when it loads, so the bundle is generated once and never carries a DID of its
own. The same bundle runs as a deployed app under its author, on the dashboard under the
collector's session, and on the public page for whichever owner the page names. The points gone
over one by one:

1. How the page hands the subject to the app — ruled 2026-10-08; the parameter's form
   2026-10-26. As a query parameter on the frame's address, named `subject`: the public page
   loads the app's bundle with the owner's DID in it, `…/favorite-bands?subject=did:plc:…`, and
   the app, finding a subject there, runs in viewer mode, reading that person's public records
   with no session and no writes. The parameter takes a handle as well as a DID: the page
   always passes the DID, since the page is keyed by it and handles change, and a person
   writing the link by hand (point 4) writes the handle, `…?subject=maya.example.social`, which
   the app resolves to a DID first, one more request, with the same resolution it has for
   sign-in; a handle that does not resolve is "couldn't load". The address has no slash before
   the `?`. With no subject in the address the app runs as usual, under whoever is signed in.
   The bundle itself is the same everywhere; nothing is written into it for one page, one
   person or one path, and its asset links are relative, so the folder runs wherever it is
   copied. Why the query and not a path segment such as `…/favorite-bands/@maya.example.social`:
   a static file server ignores the query and serves the same file, so the bundle needs nothing
   from its host; a path segment needs a rewrite rule on every host, absolute asset links
   written at generation, and the app knowing where it is mounted, which ties the bundle to one
   path and makes deploying it elsewhere harder, and deploying elsewhere is to stay as simple as
   copying a folder. Rejected: a setting baked into the bundle at generation, which would make a
   bundle per owner; the path segment, for the reasons above; the hash fragment, which collides
   with an app's own in-page routing; the page telling the frame its subject by message after
   it loads, which costs point 4's free link; the DID alone, which no one writes by hand.
   Deployed apps live under the wizard's origin at `starting.place/apps/{handle}/{app}`, the
   author's handle then the app's name, ruled 2026-10-26 as the drawing's pattern; the
   strategy's free tier names the same address (2026-11-15). At a handle change (ruled
   2026-11-15) a deployed app's address follows the handle, and a link written with the old
   handle is left broken as the page's is (item 4 point 1); the app's own permission file
   moves with it (item 9 point 1). Rejected: the address staying where the app was deployed,
   which shows a handle the author no longer holds and shares a folder with whoever takes it
   next; the DID in the address.
2. What each component does when writes are gone — ruled 2026-10-08. The app shows what a
   visitor would see: write controls are left out, not disabled. An app whose views already
   split by audience (§ 1's DQ-36 rule derives that from who can write) shows its visitor view.
   An app with one view that mixes a list with an add form drops the form, and the list lays
   out as if the form were never there. Rejected: disabled controls, since a grayed-out form on
   someone else's page invites a click that goes nowhere and a visitor can do nothing to enable
   it. A view left with nothing to show once writes are gone is point 3's concern.
3. Which apps qualify — ruled 2026-10-08. The page works it out from the AppSpec; nothing is
   declared. An app qualifies when, with its writes dropped, at least one view still shows
   something, and every read it keeps is of public data: the owner's own public records, or
   public data from elsewhere such as a feed. A read that needs a session, for private or
   permissioned data, disqualifies it. The AppSpec already says what each component reads and
   writes, so the page can tell. Rejected: an author-set "fine for the public page" switch,
   which would drift from what the app does. Where the answer shows is item 6's: arrange mode
   refuses the placement and says why.
4. Viewer mode outside the page — ruled 2026-10-08. It comes for free and the wizard adds
   nothing for it in the first version. Since the bundle is the same everywhere and reads the
   subject from its address, a deployed app opened with a handle or a DID in its address runs
   as that person's visitor view, and opened without one runs as usual; an author can hand out
   such a link, written by hand with the handle (point 1). Not
   in the first version: anything in the wizard that offers it, a "share a visitor link" button
   or a mention on the deploy screen. A later story that wants it adds a button, not a
   mechanism.

Drawn in `mockups/ui-21-viewer-mode.html` and ruled as drawn 2026-10-26, every scene: not a screen of
its own but three scenes, the four points over the page's own apps. Scene 1, point 2: Favorite bands,
one view mixing the list with an add line, and the Profile, two views split by audience, each as its
owner sees it and in viewer mode side by side. Scene 2, points 1 and 4: the same bundle at four
addresses, two in panes and two opened on its own, running as whoever is signed in with no DID in
the address and in viewer mode with one. Scene 3, point 3: the page's reckoning from the AppSpec as
a table, and arrange mode's dimmed tile with its reason as the one place the answer shows. Ruled
from the drawing 2026-10-26 (point 1): the parameter's name and that it takes a handle or a DID,
the address without a slash before the `?`, and the deployed app's path pattern. Ruled with the
drawing, each about the thing drawn: a deployed app opened on its own is its panel on the wizard's
dark ground, nothing of the wizard's around it; the mixed view's list, with its add line and
handles gone, lays out as drawn, the numbers at the left edge; the reckoning and the "running as"
strips are drawing devices, not screens. The Profile's look is the drawing's, not a ruling on
example #10.

**6. Arrange mode: choosing and placing apps — ruled 2026-10-09.** Where a person composes both
arrangements from everything they have: one tile per app, own built apps and collected ones
alike, each placeable on the dashboard, the public page, both, or neither. New app and Open a
file are tiles here, as they were in the gallery. An own app's tile carries "Edit in builder"
and the gallery's × (delete after a confirm), and when the app is listed in the library, the
line saying so and "Remove listing" (item 17 point 1); a collected app's tile carries the pin switch
(item 10) and "make my own copy in the builder" (item 11).

Ruled 2026-09-30: arranging is done in place, form A of `mockups/ui-13-dashboard-modes.html`.
A button in the wizard's header turns the dashboard itself into the place where arranging is
done: the page draws back a little, each app on it gets a bar with a handle for moving it, the
builder link and a × that takes it off the page, and a shelf rises from the bottom holding what
is not on the page: New app, Open a file, the person's other apps and the way into the library.
The same button puts it all away. Rejected: form B, a separate screen of tiles with a switch
per page, which could say which apps show but not where. Ruled 2026-10-19, as drawn: the
button sits in the wizard's header and reads Arrange, then Done; the arranging controls, the
bars, the shelf and its tiles, are in the wizard's dark style, not the page's look, since they
are the wizard speaking; the shelf is titled for the side being arranged, "Not on your
dashboard" or "Not on your public page". Which page is arranged is point 1's; a private app on
the public page is point 4's. Taking an app off a page (the × on a bar) kept apart from deleting
it (the × on a shelf tile) is ruled in item 13. The points
gone over one by one:

1. One arrange mode or two — ruled 2026-10-09. One. The Arrange button works on whichever
   page the header switch (item 2) shows, and the shelf holds the same pool either way:
   New app, Open a file, every app of the person's not on that page, and the way into the
   library. To arrange the other page the person flips the switch; what that does to changes
   in hand is point 5's. Rejected: an arrange mode per page, two shelves over one pool.
2. How own and collected apps are told apart — ruled 2026-10-09. By what the tile carries, not
   by a label or a section. An own app's tile has "Edit in builder" and the delete ×; a
   collected app's tile has the author's handle under its name, the pin switch (item 10) and
   "make my own copy in the builder" (item 11). The shelf stays one list, so the person need
   not know the difference to find an app. Rejected: two shelves or two sections; a
   "collected" badge that repeats what the controls already show.
3. The order of tiles — ruled 2026-10-09. Most recently changed first, as the gallery did,
   with New app and Open a file fixed at the front and the way into the library fixed at the
   end. "Changed" is the last time the person edited the app in the builder or, for a
   collected app, last collected or pinned it. No sorting controls in the first version.
   Rejected: alphabetical, which hides the app just worked on; own apps before collected,
   which splits one list by a difference the tiles already show.
4. An app that cannot run in viewer mode, on the public page — ruled 2026-10-09. Its tile
   stays on the shelf while the public page is being arranged, dimmed, and dragging it onto
   the page does not take. Hovering or tapping the dimmed tile shows a short reason in plain
   words naming the part of the app that needs the person signed in, such as "Reads your
   private notes, so it can't show on the public page." The reason comes from the check item 5
   point 3 describes, so it names the actual read. Rejected: hiding the tile, which leaves the
   person wondering where the app went; letting it drop and then failing, which puts the
   refusal after the effort.
5. When changes take effect, and leaving mid-arrange — ruled 2026-10-09. Changes are held
   until Done, not saved as they happen. Done saves the page's arrangement and leaves arrange
   mode. Leaving any other way, by flipping the header switch, by the builder link on an
   app's bar, or by closing the tab, first asks what to do with the changes in hand: "save
   your changes and continue", "continue without saving changes" or "cancel". With nothing
   changed, nothing is asked. A Done that cannot save, ruled 2026-11-23 as drawn in
   `mockups/ui-31-page-background.html` scenes 5 to 8: whatever the cause, nothing is saved
   and arrange mode stays open with every change in hand. The banner (§ 1 item 21) comes up
   under the header in the warning color: "Your changes couldn't be saved. Press Done to
   try again.", the reason as returned after it in small text, and one button right after
   the text, "Stop without saving". With the network gone it is this banner, its reason
   "Can't reach the server.", in place of § 1 item 13's banner with Try now, since Done is
   the retry here. Nothing retries by itself, the network coming back included, since a
   save also leaves arrange mode. "Stop without saving" drops the changes in hand, leaves
   arrange mode and shows the page as last saved, asking nothing first; it is shown only in
   this banner. Leaving another way while the save still fails asks the same question, and
   a "save your changes and continue" that fails keeps the person on the page with the
   banner. Rejected: saving each move as it happens, which shows a
   half-finished rearrangement on the public page while the person is still working and
   leaves Done nothing to mean beyond closing the shelf.
6. What Generate means for the page — ruled 2026-10-09. Generate always builds the app and
   puts it on the dashboard: the default outcome, no choice asked, no public address needed.
   The generate dialog's "what to produce" question (§ 1 item 11) becomes two optional extras,
   ticked on or off: deploy to an address under the wizard's origin, and a source download.
   The finished card (§ 1 item 7) says the app is on the dashboard, with a main button, "Open
   the dashboard", that opens the dashboard with the app in view, plus the deployed address
   when there is one. Once deployed the button
   reads Update as before, and updating also refreshes the dashboard copy. Rejected: a dialog
   that makes the person choose between page and deploy, since the page is where every built
   app lives and deploy is an addition, not an alternative. Applied to § 1 items 7 and 11
   (2026-10-09, item 16).

**7. Where the arrangements are stored — ruled 2026-10-10.** Both
arrangements need to be stored somewhere the public page can render from without a server of the
wizard's own, and with them whether the public page is on or off (item 2). The points gone over
one by one:

1. What an arrangement is in the repo — ruled 2026-10-10. A record of its own kind, under a
   lexicon of the wizard's, one per arrangement, holding only placement: for each pane, which app
   (a reference to the person's own AppSpec record, or to the pool entry of a collected app,
   point 5), where it sits, and (point 6) the page's background. A visitor's browser
   fetches that one record and loads each app's bundle, with no server of the wizard's. Rejected:
   an AppSpec of its own that references the apps it places (roadmap C11's question), which would
   be empty apart from a list of pointers and would bend the linkage chain to something that is
   not an app.
2. The dashboard arrangement is readable by anyone — ruled 2026-10-10. Accepted until Spaces:
   it reveals which apps the person uses and where they sit, nothing more, and the data behind
   them is in the same public repo anyway. When Spaces are adopted it moves into one, as item
   12's private types do. The person is told: the first time they open arrange mode signed in,
   before anything is saved, a first-time notice (§ 1 item 21) over the shelf reads "Which apps
   are on your dashboard, and where, is saved to your repo. Nothing on a Personal Data Server is
   private yet, outside Spaces, which are in beta.", with one button, "Got it". Shown once per
   repo, not per browser, so it holds across devices; shown even to a person who saw the
   builder's welcome notice (§ 2 item 11), since a different thing is being saved. The user's
   rule, 2026-10-10: a person is told every time an action saves something to their PDS for the
   first time that they might think private, erring toward too many notices rather than too few;
   the builder's welcome notice, this one and item 8's are the three.
3. Whether an arrangement is also a deployable app — ruled 2026-10-10. Not in this version. The
   public page already has its address under the wizard's origin; a deployed arrangement would
   have to bundle every app on it, and since the apps' sign-in works only under the wizard's
   origin it could only ever be a read-only copy of the public page. Anything more belongs with
   roadmap C12's hosting questions. Nothing in the record prevents adding it later.
4. Where the public page's on/off choice (item 2) is stored — ruled 2026-10-10. A field on the
   public page's own arrangement record, on or off. A visitor's browser fetches that record
   first; if the field says off, or there is no record, it shows item 4's not-found page.
   Turning the page off keeps the arrangement as it was, so turning it back on restores it
   unchanged. A person who has never arranged a public page has no record, so their address
   shows not-found until they turn it on, which creates the record empty. Rejected: a separate
   record for the switch, one more fetch for every visitor and one more thing to keep in step.
5. The pool of collected apps — ruled 2026-10-10 (later). A collected app may sit on neither
   arrangement, so what collecting stores (item 8) cannot live in the arrangement records. One
   more record of the wizard's, the pool, lists each collected app: a reference to the author's
   document, the version the page runs, and the pin switch's setting (item 10). Ruled 2026-10-15
   (item 15 case 2): every entry carries a version, written at collecting, moved forward when a
   followed app takes a newer version, frozen by the pin; so any browser can load the app from
   the person's own repo when the author's server is unreachable. The arrangements
   point at pool entries, so the setting is held once however many pages the app is on. Own
   built apps need no entry, since each is its own AppSpec record. The "already shown" flags of
   the three first-time notices (§ 1 item 21) and of the builder's tour (item 18) live on this
   record too, which is what "once per repo" means.
6. The page's background — ruled 2026-10-10 (later). A field on each arrangement record, so the
   dashboard and the public page may differ, answering roadmap C11's question of whether they
   share one: they need not. A collected app's own background stays with the app, as C11 rules.
   Ruled 2026-10-30: the first version asks for one background and writes it to both
   arrangements, so the dashboard and the public page look the same; the two fields stay, for a
   later version to let them differ. The user's intent, stated the same day: app builders decide
   the look of their apps, and every person chooses the background of their own pages; no one
   background is the wizard's for everyone, and the mockups' cream paper and Maya's picture are
   two examples of a chosen background, not a fixed look.
   Where it is chosen, ruled 2026-11-23: in arrange mode, a Background button in the wizard's
   header, left of Done, shown only while arranging, a small square on it showing the current
   background. It opens a panel under it in the wizard's dark style. The same button and panel
   on the dashboard side and the public side. Drawn in `mockups/ui-31-page-background.html`.
   When it takes effect, ruled 2026-11-23: the page behind changes at once, as a preview, and
   the change is held until Done with the rest of the arranging (item 6 point 5); leaving
   another way asks the same question. The panel has no Save of its own and closes on a click
   outside it.
   What a background can be, ruled 2026-11-23: a color or a picture. A color is one of eight
   swatches or any color from the browser's own color picker. A picture is one file from the
   person's device; it fills the page, cropped to fit, and stays still while the page scrolls.
   No position, zoom or tint controls in the first version.
   The text on the page, ruled 2026-11-23: the name and handle at the top of the page sit
   straight on the background, so they are light or dark. The wizard picks whichever reads
   better and the person can switch it in the panel, Light or Dark; the choice is stored with
   the background. Each app keeps its own colors on its panel.
   Where a picture is stored, ruled 2026-11-23: in the person's own repo, as a file anyone
   can fetch, since a visitor's browser must load it with no server of the wizard's. The
   panel says so in one standing line under the picture, "Saved to your repo, where anyone
   can see it.", in place of a fourth first-time notice (point 2's rule): the line is there
   every time. The wizard shrinks a large picture in the browser before saving it, so the
   person never meets a size limit.
   Before a person has chosen, ruled 2026-11-23: a new page starts on the first swatch, a
   cream paper with dark text, which the person changes like any other.
   The drawing is ruled as drawn 2026-11-23, the words on screen with it: "Page background",
   "One background, for your dashboard and your public page.", "Color", "Picture", "Choose a
   picture…" or "Choose a different picture…", "Text on the page", "Light", "Dark". Not
   drawn, built from the words: on a phone the panel is a sheet from the bottom, as the
   status sheet is (item 14 point 4); a picture that cannot be read.
   A picture that fails, ruled 2026-11-23 in words: a sentence in the panel under the
   button, in the warning color. A file that cannot be read as a picture, found when it is
   chosen: "That file isn't a picture the wizard can read. Choose another."; the page keeps
   the background it had. A picture that cannot be saved to the repo, found at Done: "Your
   picture couldn't be saved. Press Done to try again, or choose another background.";
   arrange mode stays open with every change in hand, the panel opens to show the sentence,
   and nothing is saved, the rest of the arranging included, so no saved page points at a
   picture that is not there. The banner for a Done that cannot save comes up as well
   (item 6 point 5), drawn in scene 7.

**8. Collecting an app — ruled 2026-10-10.** A person finds
an app in the library and adds it to their pool, from which they place it (item 6). Collecting
stores a reference to the author's document, not a copy (the version ruling, item 10). Ruled
2026-10-10, under item 7 point 2's rule: the first time a person collects an app, at the moment
they choose it and before it enters their pool, a first-time notice (§ 1 item 21) reads "Apps
store your data in your Personal Data Server. Nothing on a Personal Data Server is private yet,
outside Spaces, which are in beta.", with two buttons, "Collect" and "Not now"; later
collections go through without it; shown once per repo. Ruled 2026-10-10 (later): the library
is browsed from the arrange mode only, through the way in fixed at the end of the shelf (item 6
point 3), or already open on arrival through the page door (item 1); the builder has no way in.
Ruled the same day: a library entry shows, before collecting, the author, a picture, the
permissions the app will ask for, and whether it can run in viewer mode (item 5), so a person
knows what the app will do with their repo and whether it can sit on the public page before
choosing it. Ruled the same day: no collecting from a link in the first version; held in § 6.

Drawn in `mockups/ui-15-library.html` and ruled 2026-10-11, form B. The way in is the last tile
of the shelf's row, dashed like New app, reading "Browse the library". Choosing it makes the
shelf grow upward: the library rises as a second deck above the "Not on your dashboard" row, the
page behind draws back further, and the row stays where it was, so a collected app has somewhere
to land in view and dragging from the row onto the page still works. A × at the deck's right
closes the library; Done closes everything. The entries are a list on the left, each with its
name, the author's name and handle, and a short mark saying whether it can go on the public page
or is already the person's; the chosen entry opens beside the list with the picture, which is of
the app as it looks on the author's own page, "What it will ask for" as one plain sentence per
permission with the record kind in small type, worded by the wizard from the AppSpec and not
written by the author, "Where it can go", and the two actions, Collect and "Make my own copy"
(item 11), the second on every entry, collected or not. An entry already collected reads "In your
apps" in place of Collect. After a collection the app's tile arrives at the front of the row with
the author's handle, the pin switch (item 10) and "Make my own copy", and the library stays open.
The first-time notice's heading names the act and the app, "Collecting Grocery list". The deck
has a search box and no categories yet. Rejected: form A, every entry a card with everything on
it, five across. Where the picture comes from, the order of entries, and categories are item 17's.
Ruled 2026-10-11: an app that cannot run in viewer mode can still be collected, whichever page is
being arranged, since collecting fills the pool and not a page; its entry says "Dashboard only"
with the reason, and once collected its shelf tile dims while the public page is being arranged,
under item 6 point 4.

**9. Sign-in and permissions for an app on the dashboard — ruled 2026-10-12.** One sign-in
covers the page: it restores the page's own connection to the person's server, for arrangements,
the pool and their AppSpec documents. Every app that runs as the person on the dashboard, their
own or collected, needs a grant of its own permissions besides, and the server honors only a
grant the asking client declared in advance in a small public file at the client's address. The
points gone over one by one:

1. The shape — ruled 2026-10-12. One such file per app, under the wizard's origin, written when
   the app is generated, at an address made from an id unique to the app, never from its name,
   as is the address of the files the dashboard loads for it (ruled 2026-11-19, § 6 item 23),
   so an app made under a deleted app's name is a new app to the server and to the people who
   collected the old one. The file holds the app's name as the client name, its permissions as the wizard words
   them from the AppSpec, the same words the library entry shows under "What it will ask for".
   The page holds one connection per app, kept in the browser and renewed quietly, and hands each
   pane its own. Ruled 2026-11-19 (§ 6 item 21): each app proves itself to the server with a
   key, so the server does not ask again for a permission already given and a connection
   lasts up to two years, where a browser-only app's would end after two weeks. The file
   names the public half of the key; the wizard's server holds the private half and signs a
   short proof each time an app connects or renews, and when its connection is revoked
   (§ 3 item 6), and the connection itself
   stays in the browser. Applies to the person's own apps as to collected ones. Ruled
   2026-11-20 (§ 6 item 24): each version also gets a permission file of its own, written
   at its Generate at an address of its own, never rewritten, naming the same key and that
   version's permissions. It is used only when a pinned version must connect afresh and the
   app's file no longer lists a permission it asks for (item 15 case 4); every other
   connection is made under the app's file. Rejected: one file for the
   whole page that lists every app in the library, so that collecting widens a single connection
   and every pane runs with every collected app's permissions; and the wildcard grant, which the
   login precedent refuses (`big-picture.md` § 4.9 *Login*). An app that is also deployed has a
   second such file at its own address, for the copy that runs there as the author's entity
   (strategy: identity model), so one app the person both deploys and keeps on the dashboard
   has two client identities. The second file's address follows the author's handle (item 5
   point 1), so after a handle change a person using the deployed app signs in and approves it
   once more; a file at an address that does not move would spare that, and is not ruled. The
   first file and the panes are untouched.
2. When consent is asked — ruled 2026-10-12. At collecting, straight after the person has read
   "What it will ask for" on the library entry; for the person's own apps, at Generate, which
   also places the app. An own app regenerated with an added permission can meet point 5's
   wait; Generate then finishes and places the app, and the permission is asked for from
   the pane (ruled 2026-11-20, § 6 item 24). Kept at Generate 2026-11-22, where the dialog has just listed what the app
   will ask for; the step waits for a press of its button (§ 1 item 11). Rejected: at first placing on the dashboard, which would open the consent
   in the middle of a drag, away from the entry that explained the permissions; the app's pane
   asking the first time it runs, which ends a Generate on a pane that needs a permission. An app that sits
   in the pool unplaced, or placed only on the public page in viewer mode, holds a grant it does
   not use; item 13 drops the connection when the app leaves the pool.
3. How the consent screen is shown — ruled 2026-10-12. In a popup window opened from the press of
   Collect, on the server's own consent screen, which the server draws: the app's name as the
   heading, its permissions, Allow or Deny. No password, since the server knows the person from
   sign-in. A collection's request asks the server to show the screen even where it remembers
   an earlier approval of the app (item 13 point 4). On a first collection the first-time notice (item 8) comes first, and its Collect
   opens the popup. The page stays in arrange mode underneath and the window closes on Allow; then the
   tile arrives at the front of the shelf's row as item 8 says. Sign-in itself stays a full-page
   trip (§ 1 item 2).
4. Consent refused — ruled 2026-10-12. Deny, or closing the window unanswered, leaves the app out
   of the pool: the library entry stays open, one line under Collect says the permission was not
   granted, and Collect can be pressed again. Rejected: the app entering the pool unusable with
   the reason, as item 12 does for a missing Space; that is an app the server cannot serve, this
   is one the person turned down.
5. Permissions that grow after consent — ruled 2026-10-12. A followed app (item 10) may gain a
   permission when its author regenerates it, and the person's grant then no longer covers it.
   The pane shows "needs a new permission" with a button that opens the consent popup again, and
   runs with the grant it has until then. A pinned app does not change, so it never meets this.
   Ruled 2026-11-20 (§ 6 item 24): for up to 10 minutes after the author's regeneration the
   person's server may still hold its old copy of the app's permission file and refuse the
   request before its screen. The page tells this from a refusal of a request whose every
   permission is in the app's current file. The note then gains the line "Your PDS hasn't caught up with this update yet. This
   will be ready in a few minutes."
   and the button waits. The page asks the server again quietly about once a minute, and
   when the request is accepted the line goes and the button works. Not drawn.

A connection lost later, on a new device, after a cleared browser, or revoked at the server, is
ruled in item 15 case 5. Ruled 2026-11-19 (§ 6 item 21): the apps proving themselves with a
key (point 1), the server confirms an earlier grant without its screen when the person signed
in to it in that browser within 7 days.

**10. Versions: follow by default, the pin switch — ruled.** A collected app follows its author's
later versions. Beside each collected app a switch, "stay on this version", pins it to the
version the person has; it flips either way at any time, changes only which version the page
loads, and never touches the person's records. The switch is a setting over the version the
pool entry always records (item 7 point 5, 2026-10-15): follow moves that version forward, pin
holds it. A pin is still the author's app, at a chosen version; if the author deletes the app it
keeps running like any collected app, until unopened for 12 months (item 15 case 1). When an update asks for a
permission the person has not given, the app runs on with the grant it has and its pane shows
"needs a new permission" with a button that asks (item 9 point 5, ruled 2026-10-12); that note
is also the notice that the author changed the app. Ruled 2026-09-23 (the option of asking at collection
time was considered and not taken: the person cannot yet judge, and it adds a dialog to every
collection).

**11. Making it your own: opening the builder from an existing document — ruled 2026-10-13.** "Make my
own copy in the builder" is offered in two places, the same action in both (ruled 2026-09-23):
beside a collected app in the arrange mode, and on the app's entry in the library, so a person
can go straight to the builder without collecting first. The builder opens with the author's
AppSpec loaded as a new app of the person's own, named by them, the map filled in: answers,
requirements, data types, components and views all present, edited as any app is. The copy
adopts the author's published data types, so records the person saved while using the collected
app still read; changing a type's fields publishes a new type under the person's namespace, as
for any type they author. The result is theirs: a tile in the arrange mode, placeable on either
arrangement, deployable, following nobody.

The three points left open on 2026-09-23 were ruled 2026-10-13:

- The copy records where it came from: the author and the address of the document it was made
  from, and the version copied. The copy's tile in the arrange mode and its library entry, if
  the person lists it, show the origin, as the library's provenance labeling does for every
  entry (item 17). The record is a fact about the document, not a link that follows the author:
  the copy follows nobody, whatever the original does later.
- On opening, the builder shows the workspace at rest, the map full and no card open. Not the
  finished card (§ 1 item 7): that card is the dialog's ending, and this person never ran the
  dialog; showing it would claim a conversation that did not happen, and generating is not the
  natural first act with someone else's design, looking around and changing things is. The
  builder opens in the manual workflow (§ 1 item 16), the header naming it with "Switch to
  dialog workflow" beside it, so what can be done next is what the screen at rest already
  offers: the columns open their forms on a click, the Generate button is enabled since a
  published document is complete, and the switch hands the person to the wizard. Whether a
  person who has never seen the builder is shown a tour of it first is item 18. In place of
  a card, the origin is shown as a header mark (§ 1 item 21's element for the standing state of the app):
  "Made from" and the author's handle beside the app name, the source document and version in
  its popover. It stays as long as the document records its origin, so no notice is needed and
  no new element is added.
- The collected app stays in the pool beside the copy; nothing is swapped or removed. The two
  are different things: the collected app follows its author and holds the person's consent and
  version choice (items 9 and 10), the copy follows nobody. A person who wants the copy in the
  original's place removes the original in the arrange mode, one act, whose effects item 13
  rules. The two share data types, so records keep reading in both. The origin shown on the
  copy's tile keeps the two tiles apart.
- Which version is copied — ruled 2026-10-15 (item 15 case 4): from the shelf tile, the version
  in the pool entry (item 7 point 5), so a person who pinned for an older design keeps it; from
  the library entry, which has no pool entry, the author's latest.

**12. Private data — ruled.** In a public atproto repo every record is readable by anyone, so
until Spaces are adopted "private" on the page means only "not placed on the public page". The
page and the builder are built as if Spaces will be adopted (ruled 2026-09-27), in three parts:

- Private is a property of the data type, whole record, as roadmap C6 leans: a type is public
  or private, and a private type lives in a Space on the person's own PDS. The builder shows a
  disclaimer at the moment a person marks a type private, in the manner of the old builder's
  ("this tool is experimental", "published under a `.temp` namespace"): private data is
  experimental, available only on a PDS that runs Spaces, which is itself in beta, and should be
  built with experimentally.
- Whether a PDS holds Spaces is found out at runtime, per person, not from a fixed list, and
  from the permissions the app was given (ruled 2026-11-19, § 6 item 22). The app requests the
  Spaces permission with its others and reads the list of permissions the server reports
  having given. A server without Spaces drops that permission and signs the person in with
  the rest, so the permission is in the list only when the server has Spaces and the person
  allowed it. The app sends no request to a Space route to find out. A server that gains
  Spaces later is noticed when the person next grants the app its permissions. Read in the
  reference server's code (`notes/atproto-spaces.md`) and confirmed against real servers
  2026-11-21 (§ 6 item 22).
- When the Spaces permission was not given, an app with a private type refuses the private
  features loudly and never falls back to writing that data in public, following the login
  precedent (`big-picture.md` § 4.9 *Login*). The app still runs; the features that need the
  private type show as unavailable, with one reason that covers both possible causes: the
  server has no Spaces, or the person turned the permission off on the consent screen. A
  server with Spaces that cannot find the type's published description refuses the whole
  sign-in; the app then asks again without the Spaces permission and shows the same reason
  (§ 6 item 22, 2026-11-21). An
  app generated by a person not signed in does not ask for the permission at all, its
  private type's description being unpublished, and shows its private features as unavailable
  to everyone with a reason of its own (§ 6 item 15, 2026-11-21).

The disclaimer is a standing line under the private switch in the data type's form, and Spaces
are named nowhere else on the page than the first-time notices and the refusal (item 15 case 7,
2026-10-15). A person not signed in sees a second line under it (item 15 case 7, amended
2026-11-21).

**13. Removing an app from the page — ruled 2026-10-14.** Two acts, as the arrange mode draws
them (item 6): the × on an app's bar on the page only takes it off that page, and the × on a
shelf tile removes the app for good, from the pool for a collected app and by deletion for an
own app, and so from both pages at once, since the arrangements point at pool entries (item 7
point 5). The page × asks nothing, since the app is one drag away on the shelf; the shelf ×
asks inline first (§ 1 item 21), Remove / Keep for a collected app, Delete / Keep for an own
app, the sentence saying what goes and what stays. The points gone over one by one:

1. The person's records — ruled 2026-10-14. Removal never deletes them: the records stay in the
   person's repo under the app's collections, and the wizard offers no deletion of them in this
   version. Rejected: a second choice on the confirm, "Remove and delete my records", a mass
   delete across the app's collections, slow and hard to undo.
2. Off a page against out of the pool — ruled 2026-10-14. Different acts, above. Merging them
   would mean an app could not leave the public page without leaving the dashboard too, when
   the pool was ruled so that an app may sit on neither (item 7 point 5).
3. The app's permission — ruled 2026-10-14. When an app leaves the pool, the page asks the
   person's server to revoke that app's connection and then forgets its own copy, in that
   order; if the revocation fails the page forgets the connection anyway and the removal goes
   through. A grant that outlives the app would be a surprise the person could find only in
   their server's settings, after "What it will ask for" tied it to the app being on their page
   (items 8 and 9). An own app deleted from the shelf takes the same path, since it holds a
   connection of its own (item 9 point 1). The server takes the revocation from the browser,
   with a proof the wizard's server signs as for a renewal, and answers "ok" whether or not
   it revoked anything (§ 6 item 23, ruled 2026-11-19; confirmed against real servers
   2026-11-21).
4. Collecting a removed app again — ruled 2026-10-14. A fresh collection: consent is asked
   again (point 3), the pin switch (item 10) is back at follow, and the app arrives on the
   shelf unplaced. The server remembers an earlier approval even after a revocation, so every
   collection asks it to show its consent screen regardless (`prompt=consent`; § 6 item 23,
   ruled 2026-11-19). The person's records come back on their own, since the re-collected app
   reads the same collections. The removal confirm says so: "Removes Grocery list from your
   apps. Your records stay on your PDS; collect it again to see them." Rejected: keeping the
   removed pool entry aside so that re-collecting restores the pin setting and placements, a
   hidden store of removed apps for little gain.
5. The confirm before deleting an own app — ruled 2026-10-14, closing the user's question of
   2026-09-30; the sentence and a typed name added 2026-10-26. The inline confirm, as every
   deletion has (§ 1 item 18), with the warning in its sentence: "Deletes Grocery list for good.
   It will be erased from your App collection on your Personal Data Server, and it will stop
   working here. Records you made with it stay on your PDS." Then a field, "Type Grocery list
   to confirm", Delete disabled until the name matches, and Keep. The typed name is for own apps
   only: deleting destroys the design itself, while a removed collected app (point 4) comes back
   by collecting again, so Remove / Keep stays one press. No dialog, so § 1 item 21 stands, the
   modal never for a plain message. Deleting unticks deploy (§ 1 item 11): the app's address
   under the wizard's origin stops serving, and the sentence covers that. Ruled 2026-11-18
   (§ 6 item 19): deleting also takes the app's library listing down, so nobody new can
   collect it, and leaves it running for the people who already collected it (item 15 case 1). Rejected 2026-10-26:
   the earlier sentence, "its file and its deployed copy", which named things a person does not
   know. The confirm's border and its Delete button are in the error color, where the remove
   confirm of point 4 is in the warning color, since this is the more destructive act (ruled
   2026-10-26). Drawn in `mockups/ui-13-dashboard-modes.html`, situation 6, `#a6-del`.

**14. Narrow screens — ruled 2026-10-14; the points drawn and not ruled 2026-11-18.** Below the phone breakpoint the page is one column, on
both arrangements, and it ships in the first version. Drawn in `mockups/ui-16-narrow-page.html`,
five phones. The points gone over one by one:

1. The panes — ruled 2026-10-14. One column, the panes stacked in placed order (item 3 point 1)
   at full width, each at the height its app needs, the page scrolling as a whole. Rejected: a
   swipe deck, one pane per screen, and tabs across the top, one app at a time; both hide all but
   one app, and seeing the whole page at a glance is what the panes are for.
2. How an app lays itself out inside a pane — ruled 2026-10-14. By the pane's width, never by
   the device. On a phone every pane is phone-wide, so an app shows the layout it would show on
   a phone; a narrow pane on a desktop shows the same. The device toggle of roadmap C10 therefore
   previews pane widths too, with nothing added for it.
3. An app opened alone — ruled 2026-10-14. Nothing new: as item 3 point 3 rules, it fills the
   body under the masthead with the way back kept, with no wizard's header above, and on a
   phone that is the whole screen under a thin masthead. Ruled 2026-11-18 (§ 6 item 18), as
   drawn on phone 4: that masthead folds to
   one line, the way back at the left and the name small at the right, the handle not shown.
   Rejected: the full masthead kept with the way back beside it, which takes about a fifth of
   the screen before the app starts.
4. The masthead — ruled 2026-10-14, amended 2026-10-18. Stacked: the name, then the handle, and
   nothing else, since the switch and its status line moved to the wizard's header (item 2). The
   header on a phone — ruled 2026-10-20, as drawn in `ui-16`: a segmented control in place of the
   wizard's name, the lit segment tinted in the wizard's accent, and under it the status line as
   one control that opens the status sheet (item 2), the same three rows as the desktop popover.
   Rejected: a second row under the wizard's name with the switch at the left and the status line
   at the right, drawn first, which left no room for the line's controls. The right of that
   header — ruled 2026-11-18 (§ 6 item 18), as drawn: the Arrange button, reading Done while
   arranging, and the menu, with the handle moved into the menu. Rejected: Arrange in the menu
   too, which puts the page's main action one tap deeper and leaves Done nowhere to sit. The switch always shows
   to the owner, except on an app opened alone, which has no header (item 3 point 3). The
   turned-off page on a phone is drawn, phone 7.
5. Arranging on a phone — ruled 2026-10-14. It works, with two acts: dragging a pane's handle up
   or down in the column, and the shelf as a sheet rising from the bottom, which adds an app at
   the end of the column or removes one from the pool by its tile's ×. A pane's bar × takes it
   off the page as on desktop (item 13). There is no sideways placement, since there is one
   column. Rejected: arranging desktop-only in the first version with a note on the phone saying
   so, less to build but a page that is not whole on every device. The shelf's form — ruled
   2026-11-18 (§ 6 item 18), as drawn on phone 5: a sheet about a third of the screen high,
   its list scrolling inside it while the page scrolls behind; its tiles rows, the name, a
   line about the app and its links, rather than the desktop's cards; New app and Open a file
   side by side on the first row. The pull bar at its top edge, dragged down, shrinks the
   sheet to a thin strip so more of the page shows while panes are moved, and dragged up
   brings it back; the strip is not drawn. Adding from the shelf — ruled 2026-11-18 (§ 6
   item 18), as drawn: each row carries an Add link that puts its app at the end of the
   column, the shelf's heading saying so, and a row can still be dragged up by its grip.
   Rejected: Add alone, less to build, but an app added to a long page must then be dragged
   up from its end.
6. The visitor's view — ruled 2026-10-14. The same column, no switch and no status line, the
   footer door at the end, as items 2 and 4 say.
7. The breakpoint and shipping — ruled 2026-10-14. The phone layout ships in the first version,
   as does the builder's accordion (§ 1 item 12, ruled 2026-10-30). The breakpoint is 1024px,
   the builder's (item 19, ruled 2026-10-30).

Left out on purpose: the library on a phone, which item 17 point 6 rules, and item 15's error
notes, which are in the page's own look and stack like any pane. Ruled 2026-11-18 (§ 6
item 18), as drawn: the arranging controls, the bars and the shelf, stay in the wizard's dark
style on a phone, as on desktop (item 6).

**15. Errors and edge states — ruled 2026-10-15.** One shape for every pane that cannot
run on the dashboard: the pane stays in place at its size, in the page's own look, showing the
app's name, one sentence saying why, and at most one action, case 4 alone having three
sentences and two actions (2026-11-20); on a phone it stacks like any pane
(item 14). On the public page the same pane shows only the name and "couldn't load", as item 4
point 4 rules, since a visitor can do nothing. The other panes are unaffected. The cases gone
over one by one:

1. The author removed a collected app — ruled 2026-10-15; reversed 2026-11-18 (§ 6 item 19).
   Nothing changes for a person who collected it: the app keeps running at the version their
   page has, followed or pinned, their records keep reading, and no note shows. The author
   offered the app freely and people may have come to depend on it, so the delete takes it
   from the author's shelf, pages, repo and address and from the library (item 13 point 5),
   and not from them. The wizard goes on serving the app's files to them until nobody has
   opened it for 12 months, the rule for every app (§ 1 item 11), and keeps the app's design
   beside them for the same time, the author's own copy being erased, so "make my own copy in
   the builder" (item 11) works for as long as the app does. After that the pane reads
   "The author removed this app", the action Remove from your apps, which takes item 13's
   path, and there is no way to bring it back, nor to copy it, the design having gone with
   the files: the person's records are still in their repo,
   and what is lost is someone else's app unused for a year. Rejected 2026-11-18: the app
   stopping for everyone at the delete, the 2026-10-15 ruling; "Keep it as my own" building
   each collector a copy from a design saved in their repo, a hundred apps where there was
   one and no shared successor; one build kept from the first person's press, files with no
   owner all the same and a button that adds nothing.
2. The author's server unreachable, or a newer version that fails to load — ruled 2026-10-15.
   The author's server is consulted only to follow, to learn of a newer version; the bundle
   comes from the wizard's origin and a collected app reads the collector's repo. So the page
   runs the version recorded in the pool entry (item 7 point 5) and shows nothing, and tries
   again on the next load; a newer version whose bundle fails is treated the same, the record
   left alone. "Couldn't load" shows only when the recorded version itself fails, with no
   action, since the person can do nothing about it. The version is in the pool record, not
   the browser, so a new device or a cleared browser has it too.
3. The person's own app deleted while placed — struck 2026-10-15. The only delete of an app is
   the shelf ×, which item 13 rules: one act, gone from the pool and both pages together.
   Nothing can be placed and deleted at once.
4. A pinned version asks a permission the author has since dropped — ruled 2026-10-15,
   amended 2026-11-20 (§ 6 item 24). The app's permission file (item 9 point 1) is rewritten
   at each regeneration, so an older version may ask for something the file no longer lists.
   While that version's connection lasts nothing shows: the person's server goes by what
   they approved and does not read the file again for it. When the version must connect
   afresh, on a new device, after a cleared browser, or with its connection revoked or run
   out, the server refuses the whole request. The note then reads "The author has changed
   this app's permissions in a newer version. To keep using your version, approve it again.
   Otherwise, switch to the latest version and get updates from now on." It has two
   actions. Approve this version again opens the consent popup under the version's own
   permission file (item 9 point 1); the server takes that file for a new app, so it shows
   its screen, and its list of the person's connected apps can then show the app twice
   under one name. Follow the latest version flips the pin to follow and loads the latest,
   item 9 point 5 taking over if that set is wider than the grant. A copy made from the
   shelf tile still copies the version in the pool record (item 11). Rejected: a permission
   file per version as the only one an app has, which would make every version a new client
   and ask consent on every update, undoing item 9 point 5; a file holding the union of
   every version's permissions, which would overstate what the app does; Follow the latest
   version as the only action; asking only for the permissions still listed, which runs
   the older version with one missing.
5. A connection lost — ruled 2026-10-15. On a new device or after a cleared browser, sign-in
   restores the page's own connection and the page then tries each app's quietly. The
   server re-issues an approved grant without its screen, the apps proving themselves with a
   key (item 9 point 1), and there is nothing to answer; whether reconnecting needs a window
   that opens and closes by itself is for § 6 item 21's test. If the server does ask for a
   screen, its own sign-in in that browser being more than 7 days old, a banner (§ 1 item 21) reads "Your apps need to reconnect on
   this device" with one button, Reconnect, which opens each app's consent popup in turn, and
   the panes show "not connected" with no action of their own until their turn. One app revoked
   at the server shows "not connected" on its pane alone, with Reconnect for that app, and no
   banner. The page's own connection revoked is a sign-out: the sign-in card of § 1 item 2. An
   app placed only on the public page runs in viewer mode with no connection and never shows
   any of this.
6. A visitor opens a public page whose owner's server is down — ruled 2026-10-15. The
   arrangement record cannot be fetched, and the wizard can tell no answer from no record. A
   page of the not-found page's shape (item 4 point 2) with the sentence "This page can't be
   reached right now" and the footer door; no retry button, since reloading is the retry. It
   reveals nothing item 4 point 2 hides: a handle resolving to a server is public in atproto
   whether or not the person uses the wizard, and not-found would send a visitor away for good
   from a page that is only briefly dark. An app's own reads failing once the record is fetched
   is item 4 point 4's pane, not this case.
7. Where the Spaces disclaimer sits, deferred from item 12 — ruled 2026-10-15. Standing text,
   in the old builder's manner: in the data type's form, under the private switch, a line shown
   whenever the switch is on, "Private data is experimental. It needs a Personal Data Server
   that runs Spaces, which are in beta, and may change." Every time, not once, since
   experimental status is a standing fact about the type. Not a first-time notice: that element
   warns that a save is less private than the person might think, and this warning is the
   reverse, so using it would widen the element's definition. Amended 2026-11-21 (§ 6 item
   15): while the switch is on, a person not signed in sees a second line under it: "You're not
   signed in, so the app you download will have private storage switched off. Sign in before
   you generate to turn it on." Not drawn. Nowhere else: a person meets
   Spaces in the two first-time notices that name them (items 7 and 8), this line, and the
   app's own refusal when it was given no Spaces permission (item 12), where the feature shows as
   unavailable with the reason inside the app and the pane needs no note.
8. An app switched off after 12 months unopened and not deleted — ruled 2026-11-18 (§ 6 item
   19). The wizard no longer serves its files (§ 1 item 11) but its design is still in its
   author's repo. The pane reads "This app was switched off after a year without use". On an
   own app the action is Generate again, which opens the generate dialog for it. On a
   collected app the action is Make my own copy (item 11), since the person cannot generate
   someone else's app. The copy is made from the author's current design, which may be newer
   than the version the person ran. A visitor on a public page sees the name and "couldn't load", as for
   any pane (item 4 point 4). Not drawn. Rejected: the wizard building the app again by
   itself when someone opens it, which depends on where apps are built, open in roadmap C12.

Drawn in `mockups/ui-19-pane-errors.html` and ruled as drawn 2026-10-26: the pane note in
cases 1, 2, 4 and 5, its twin on the public page, the banner, the "can't be reached" page and
the line under the private switch (Appendix B). Case 4 was redrawn 2026-11-20 with its
three sentences and two buttons, and ruled as drawn 2026-11-21. Ruled with it, each about the thing drawn: the
pane that cannot run keeps its place and size but not the app's colors, and over the picture
background it is a faint panel in the page's cream with the name as a heading in the page's
serif and the sentence under it; the "can't be reached" page is the wizard's own plain page
without the owner's picture, since nothing of the owner's can be read, with the visitor's
header and the address under the sentence; the private-data line sits straight under the
switch's row in the data type's form. Not drawn: a phone, where a pane that cannot run stacks
like any other (item 14).

**16. What changes in § 1 — ruled 2026-10-09.** § 1 stays settled and its list was not walked
again. The six points the page's shape touched were applied to § 1 in one pass on 2026-10-09,
once items 1 and 6 of this section were ruled; § 1 and § 7 no longer disagree, and where § 7
holds the ruling § 1 points to it. What was applied:

- The landing (§ 1 item 1): rewritten to the example page, the tour and the opening card's two
  doors, pointing here for the scenes and words; `ui-08`'s tour of the workspace moved to the
  rejected list.
- What Generate means (§ 1 items 7 and 11): Generate always puts the app on the dashboard,
  deploy and download are optional extras, and the finished card reads "On your dashboard"
  (item 6 point 6).
- Where sign-in lands (§ 1 item 2): every "the gallery opens" became the dashboard, arrange
  mode or the builder, by door; the framing and name cards sit over the muted workspace on
  every path (ruled 2026-10-09; scenario F had drawn them over the gallery).
- The header menu's project picker (§ 1, across every screen, and item 3): dropped; the way
  back reads "Dashboard" and the menu keeps Save to PDS, Export, Open a file and Edit as text.
- Gallery tile behavior (§ 1 item 3): the item now describes arrange mode's shelf, with the
  order, the two × and the no-apps case from item 6 and item 1 point 5.
- The identity model: one sentence added to the strategy doc's identity model saying when a
  deployed app's own entity is used and when viewer mode is.

**17. The library: what is in it and how an app is found — ruled 2026-10-16.** Added 2026-10-11
when item 8's drawing was ruled; the drawing shows the library's shape and left its contents
open. Settled elsewhere: an AppSpec document is listed only with its author's consent, with
provenance labeled (`big-picture.md` § 4.9, the canonical library); listing an app starts off
(point 1). The points, gone over one by one:

1. The picture — ruled 2026-10-16; reshaped 2026-10-27; the listing tick's start and a
   listed app generated again ruled 2026-11-13. Nothing of the author's data appears
   in the library unless the author chooses it. Listing is chosen in the generate dialog (§ 1
   item 11), a third optional extra beside deploy and the download, and with it the picture,
   one of three: no picture; the wizard's picture, the generated app rendered with no data on
   its own panel background, which follows the AppSpec and is remade at each Generate; or a
   picture with the author's own data, taken at the end of that Generate from the app as it
   runs in its pane on the author's page. The dialog asks again at every Generate, the listing
   and the picture both, so a picture with the author's data is taken only when chosen again.
   For an app not listed the tick reads "List in the library" and starts off. For an app
   already listed it reads "Keep listed in the library" and starts on, and the picture choice
   gains a fourth option, "keep the current picture", selected at the start, which leaves the
   listing's picture as it is. Unticking it removes the listing at that Generate. The dialog for a listed app is not drawn.
   Ruled 2026-11-18 (§ 6 item 19): a listing also comes down from the shelf. A listed app's
   tile carries the line "Listed in the library" and a "Remove listing" link; an app not
   listed shows neither. The link asks the inline confirm, Remove / Keep in one press with no
   typed name, since the app can be listed again at the next Generate. Nothing in the dialog
   says a listing can be removed there, so without the link an author who wanted one down
   would not know where to go. Deleting the app takes its listing down in the same act (item 13 point 5). Listing an app
   and changing its picture happen only at a Generate. Not drawn. Rejected: Generate as the only place; the link on the author's own
   entry in the library as well, a second place to build and keep in step for an author who
   sees the shelf whenever they arrange.
   The author neither uploads one nor replaces the wizard's. An entry with no picture shows its
   name set on the panel background. Rejected 2026-10-27: the
   wizard taking the picture from the author's page by itself, the 2026-10-16 ruling, since it
   put the author's data in the library by default; a standing choice carried across
   Generates, since a picture of the author's data is a consent given each time. Rejected for
   the first version: a picture the author uploads, held in § 6.
2. Order — ruled 2026-10-16. Newest listed first, one order, no sort control in the first
   version. Most collected first needs a count the library does not have: a collection is a
   reference in the collector's own repo (item 8), so counting means gathering, and every count
   is zero at launch. Alphabetical helps only someone who already knows the name, which search
   covers. Held in § 6: most collected first, and the person's own choice of order.
3. Categories — ruled 2026-10-16. None in the first version, as item 8 draws, so nobody assigns
   them; a short list with a search box finds things while the library is small. Held in § 6:
   categories once the list outgrows scrolling and search. Rejected for the first version: a
   fixed set the author picks from when listing; the wizard assigning them from the start.
4. Search — ruled 2026-10-16. The box searches the app's name, the author's name and handle,
   the author's description (point 5) and the words of the permission sentences the wizard
   writes from the AppSpec, so "recipes" finds an app whose permission sentence names recipes
   though its name does not. It does not search the AppSpec body, whose field names and ids
   would match oddly. Rejected: names and authors only, which makes a browse by subject
   impossible without categories; the whole AppSpec text.
5. The author's description — ruled 2026-10-16. An entry carries one, and it is the AppSpec's
   own optional description, written in the builder (`schema/v0.md`, `app.description`), shown
   under the app's name in the opened entry. Nothing is written at listing. The wizard's
   permission wording stays its own block, which the author cannot edit, so the author's pitch
   and the wizard's account of what the app touches are always told apart. An app without a
   description shows nothing in that spot. Rejected: a separate blurb typed at listing, a second
   text to keep in step with the first; no author text at all.
6. On a phone — ruled 2026-10-16 (set aside here by item 14). Item 14's one-column rule: the
   list fills the screen with the search box at the top; tapping an entry opens it as a full
   screen with a way back to the list; Collect and "Make my own copy" work there as on the
   desktop; closing the library returns to the shelf. The entry's picture is the app's phone
   layout, since on a phone every pane is phone-wide (item 14 point 2). Rejected: the entry as a
   sheet over the list; the library desktop-only in the first version, which item 14 rejected
   for arranging.

Drawn in `mockups/ui-22-library-contents.html` (2026-10-26; redrawn 2026-10-27 under point 1's
reshaping) and ruled as drawn 2026-10-27, every scene, the assumptions of its last note with it:
the listing date on each row; the line under the picture saying what it is; the name in the app's
own serif when there is no picture; the generate dialog's shape, the extras as ticks with the
picture choice under the listing tick and the wizard's picture previewed beside its option; the
wizard's header kept above the library on a phone, with "‹ Library" as the way back.

**18. A first-time tour of the builder — ruled 2026-10-17; ruled as drawn 2026-10-29.** The builder gets a tour. It is
shown once, on the first opening of the builder whatever the way in: a new app from the landing's
opening question, New app or Open a file in arrange mode, or "Make my own copy" (item 11). It
runs before the welcome notice (§ 2 item 11), so the person knows what the screen is before
being warned about what its first save does. Its shape is the old workspace tour's, not a card
of sentences: a workspace is on screen, muted, and the tour lights one part at a time with a
sentence saying what it is for, the header with the workflow's name and the switch, the five
columns of the map, the app preview, Generate, and the sentences on the Personal Data Server and
the AppView, repeating the landing tour on purpose. The workspace shown is the example grocery
app, not the person's own, which may have nothing in it yet (re-ruled 2026-10-28 from the
person's own workspace, which lighting regions alone would have read the same over): every
section has something in it, the App Preview shows the app rendered on a phone, and three scenes
move as the landing tour's did, dotted lines from the requirements to the data, the arrows
between the data and the components lit with data on the move, and one component tile flying
from the Components box into the phone, with Components and the App Preview lit together as the
landing tour's scene 2 had it, where the app then runs (one tile, not three, ruled 2026-10-29;
the scene's sentence "Place the components you've built and watch your app take shape."). The
person's own workspace is back when the tour ends. It is stepped by arrows, forward and back, as
the landing tour is, with "Skip tour" on every scene but the last: a dark pill at the top right
under the header, drawn as the arrows are, apart from the dots and the forward arrow so that it
is not taken for Next (ruled 2026-10-29; the landing tour's filled accent button and quiet gray
text rejected). Dismissed by Skip at any scene or by the last scene's forward arrow, which reads
as a finish; either way the workspace is left as it was and the welcome notice comes up next if
it is due, offering "‹ Back to tour" for a person who took Skip for Next, which returns to the
scene Skip left (2026-10-29). Skipping counts as seen. Not
shown again: once per repo for a signed-in person, the flag on the record that holds the three
first-time notices' flags (item 7 point 5); once per browser for a person who continued without
signing in, the flag kept with the app the browser holds and moved to the repo with the app on
sign-in (§ 1 item 2). Seen again on purpose from a new header control, "?" at the header's
right beside the handle, opening a short menu whose first and for now only entry is "Watch the
tour again"; it takes help links later if they come. The tour's last scene says it is there.
Rejected: no tour, the screen at rest and the welcome notice being enough; shown only on a filled
map, or never for the opening-question arrival; the first-time notice's form with a few
sentences, since that form is ruled for warning before a first save; timed scenes; per browser
for everyone; a skip not counting as seen; the replay as an entry in the header menu, which
holds actions on the document. Drawn in `mockups/ui-23-builder-tour.html` (2026-10-28, reworked the same day and again 2026-10-29 at the user's looks) over layout D with the example grocery app as its ground, thirteen scenes stepped by the arrows, a welcome over the veiled workspace, then one part at a time with the three moving scenes among them, the welcome notice after; ruled as drawn 2026-10-29, every scene, the page's assumptions with it: "?" between the handle and the ☰ menu, the arrows at the screen's sides with the forward one pulsing on the welcome scene, the dots in a strip at the bottom center, the scene order and the thirteen sentences, the veil with the lit region rising above it in the accent, the dialog card held back until after the welcome notice, and the "?" menu as a small popover with one entry. The switch from the example app back to the person's own workspace at Finish or Skip is not drawn.

**19. Breakpoints — ruled 2026-10-30.** One line and two layouts for every screen of the wizard,
the builder and the personal page alike: the phone layout below 1024px, the desktop layout at
1024px and above. No tablet layout in the first version; a tablet in portrait gets the phone
layout, in landscape the desktop one. The line replaces the 767px assumed in § 1 item 12 and in
item 14 point 7, and the builder's accordion ships in the first version with it (§ 1 item 12),
since nothing else would serve a screen under the line. Chosen over 768px because every desktop screen broke there in its drawing, the
builder's diagram and preview off the right edge and the page's panes colliding, while the phone
layout stretched to 1023px held; and because a portrait tablet is a touch device, which the phone
layout already serves. Two rules for the builder, whose layout D has a fixed middle: the App
Preview keeps its frame's width, 480px for the tablet frame, and is shown scaled down whole when
its lane is narrower, the percentage in the frame's header; and the Answers and Requirements
column folds to a rail, the two headings with their counts and the incomplete mark, whenever the
lane would otherwise be narrower than the tablet frame, which is windows under about 1370px. A
heading on the rail opens the column as a drawer over the diagram, with a close; a click on the
diagram closes it; the rail keeps its place under the drawer. With the fold the tablet preview is
at full size from about 1150px and at 86% at 1024px; the desktop frame, wider, is scaled at every
width. An app in a pane of the page lays itself out by the pane's width (item 14 point 2), so this
line is the wizard's own, not the apps'; their default breakpoints stay roadmap C10's. Drawn in
`mockups/ui-24-builder-responsive.html` and `mockups/ui-25-page-responsive.html`, each the real
page with the one media query so resizing shows the switch, and ruled as drawn, the assumptions
with them: the phone's card carries the desktop card's controls; the rail's look and the drawer;
one set of records at both widths; the page's header sticky. The page's background is the
person's own at both widths (item 7 point 6), so the line changes the layout and never the look;
`ui-25` draws the dashboard on the same background as the public side since 2026-10-30, the
earlier plain paper of `ui-13` having been a drawing device. Touch, ruled 2026-10-30: on a screen
without hover, whatever hover reveals is shown by default. So on a landscape tablet, which gets
the desktop layout, the delete × of § 1 item 18 and item 4's slot × are always shown in the
manual workflow and the paused dialog, the item marks' text and the disabled controls' reasons
(§ 1 item 21) are shown by default, and the sign-in text on the disabled save (§ 1 item 1) is
shown under it. Arrange mode's pane bars (item 6) are always shown and are untouched.

## Appendix A. What exists today — `settled` (2026-11-21; opened and items 1 to 5 ruled the same day)

Summary of the ten March-2026 mockups in `../atproto-app-builder/mockups/` and what each
offers as a starting point, with a pointer to § 2 for the old builder's panel and dialog code.

**Scope list, drafted 2026-11-21; accepted as drafted by the user the same day.** Every item is
_not discussed_ unless marked.

1. Which files count. Ruled 2026-11-21: all ten files in the folder, the two numbered 4 and
   the one numbered 3b among them.
2. What each mockup shows, one line each. Ruled 2026-11-21: the ten lines read right.
   "Blocks" in mockups 5 to 7 is the old builder's later name for its Components step.

   | Mockup | What it shows |
   |---|---|
   | `1-flexible-columns.html` | the four steps, Requirements, Data, Components and Views, as four columns side by side; clicking a column's header widens it to show its list and its add form, and the others shrink to a summary |
   | `2-columns-with-drawer.html` | the same four columns at equal widths, each listing its items; "+ Add" opens a drawer that slides in from the side with the form |
   | `3-sidebar-workspace.html` | a sidebar that summarizes all four steps, a count and the item names under each, beside a main area with the chosen step's list, its filter tabs and its add form inline |
   | `3b-sidebar-with-progress.html` | mockup 3 with the steps numbered 1 to 4 along a progress line down the sidebar, and a "Next step" prompt at the foot of each step's panel |
   | `4-landing-to-wizard-transition.html` | the landing page, "reclaim the web" with the centralized web set against the decentralized one and a "Start Building" button, and its animated change into the builder: the sidebar slides in, the Requirements panel opens empty, and "Back to intro" returns |
   | `4-narrow-accordion.html` | the builder below 768px: the sidebar and main area become one accordion, one step open at a time, each header carrying its count and a summary of its items, with a "Next step" prompt and Continue in the open step |
   | `5-blocks-panel.html` | the Blocks step in three scenes: block cards that each group one requirement or several, reordered by arrows, over a list of the requirements not yet in a block with a quick "+ Block" on each; the new-block form, where requirements are picked as numbered chips; the same in the phone accordion |
   | `6-views-panel.html` | the Views step in three scenes: view cards listing their blocks with reorder arrows, a block allowed on several views, over a list of blocks on no view; the new-view form with chips and a duplicate-name error; the same in the phone accordion |
   | `7-generate-panel.html` | a fifth step, Generate, in four scenes: the app's identity form (name, domain, description, author), a review of the record types with their lexicon JSON and the counts of views, blocks and requirements, and Download ZIP; the empty form with the button off; after generating; the phone accordion |
   | `8-pds-projects.html` | saving projects to the PDS in eight scenes: the signed-out header; the signed-in header with a menu under the username, "My Projects" and "Log out"; a "Save to PDS" button at the foot of the sidebar and under the phone accordion, with its four states; the project picker dialog, its unsaved-changes warning, delete confirmed by typing the name, and the picker with no projects |
3. A verdict per mockup: carry the idea, already replaced by a named new drawing, or leave it;
   the three verdicts of § 2. Ruled 2026-11-21: nine replaced by a new drawing, two of them with
   ideas kept; the accordion carried as an idea; none left whole. Each ruling cited names the
   thing it is cited for.

   | Mockup | Verdict | What it rests on |
   |---|---|---|
   | `1-flexible-columns.html` | replaced by `mockups/ui-04-layout-d.html` | § 1 item 4 rules the workspace as two regions and rejects "counts on column headers" |
   | `2-columns-with-drawer.html` | replaced by `mockups/ui-04-layout-d.html` | the same ruling |
   | `3-sidebar-workspace.html` | replaced by `mockups/ui-04-layout-d.html` | § 1 item 4 rejects "a sidebar or visible worklist"; § 2 item 6 leaves the old sidebar shell, code and idea |
   | `3b-sidebar-with-progress.html` | replaced by `mockups/ui-04-layout-d.html` | the same; § 2 item 6 names the sidebar's progress fill as rejected |
   | `4-landing-to-wizard-transition.html` | replaced by `mockups/ui-17-tour-owner-header.html` | § 2 item 6: the landing copy is replaced by § 1 item 1's tour and opening card, and the flash between the landing page and the builder is left |
   | `4-narrow-accordion.html` | carry the idea, drawn in `mockups/ui-10-narrow.html` phone 2 | § 2 item 6: the accordion is carried as an idea only, held reshaped by § 1 item 12; the progress dot and summary line on each header are not carried |
   | `5-blocks-panel.html` | replaced by `mockups/ui-04-layout-d.html` | § 2 item 6: the components panel's grid and chips are § 1 item 4's tiles |
   | `6-views-panel.html` | replaced by `mockups/ui-04-layout-d.html` | § 2 item 6: the views panel's ordered component lists are § 1 item 4's layout tree |
   | `7-generate-panel.html` | replaced by `mockups/ui-02-incomplete.html`; kept as an idea: the description and author questions | § 2 item 6: the identity form, review and download are § 1 item 11's dialog questions and step list; § 1 item 11's dialog asks "the old builder's Generate questions, a description and an author" |
   | `8-pds-projects.html` | replaced by `mockups/ui-11-notices.html` for the saved mark and `mockups/ui-13-dashboard-modes.html` for the shelf; kept as ideas: the menu under the person's name with its sign-out entry, saving automatically, and delete confirmed by typing the name | § 1 item 10 rejects the save button that flashes and vanishes; § 2 item 2 leaves the project picker and the unsaved-changes check, and carries automatic saving as an idea into § 1 item 10; § 1 *Across every screen* holds the menu and Sign out, ruled under § 2 item 1; § 7 item 13 point 5 rules the same typed-name confirm for an own app, without naming the old one |
4. The old panel and dialog code. Ruled 2026-11-21: the appendix points to § 2 in place of a
   second summary. The old builder's panel and dialog code is ruled on in § 2, part by part:
   the shell and the five panels in item 6; the confirm, prompt and app-name dialogs in item 5;
   the login dialog in item 1; the project picker in item 2; the Generate panel's confirm in
   item 3; the Inlay component picker in item 4; the welcome notice in item 11.
5. Leftovers: anything an old mockup shows that no new drawing or ruling covers, each either
   given a home or ruled out. Ruled 2026-11-21: four, each left out of the new builder.
   - the column that widens when its header is clicked (mockup 1);
   - the drawer that slides in with an add form (mockup 2);
   - the filter tabs over the requirements list (mockups 3 and 3b);
   - the "Next step" prompts (mockups 3b, 4-narrow and 5).

   Looked at in the same pass and found covered: a view name already in use (§ 1, *The dialog
   and the map*, one line of free text); the "Last saved …" line (§ 1 item 3); a view's route
   path (`notes/decisions.md`, 2026-05-21, views are logical, not routes).

## Appendix B. Where each screen is drawn — `settled` (2026-11-22; scope list accepted 2026-11-21; items 1 and 2 ruled the same day; items 3 to 7 2026-11-22)

One row per item of § 1, giving the mockup that is current for it and the place on that page.
A mockup named as replaced is kept for the record and is not to be built from. §§ 2 to 6 have
no rows: the drawings for what they rule are found through the § 1 and § 7 rows. The text
characters and the lock emoji on a mockup's controls stand for icons (§ 4 item 3 point 2) and
are no difference between a built screen and its drawing. What a row lists as not drawn is
ruled in the list under the § 7 table. The third table
reads the other way: each file in `mockups/`, what it holds, and what stands. That third table is
the single ledger of each mockup's standing, in place of folders by standing, since a verdict is
per scene and the logs link the paths; a mockup is not renamed without discussion.
`scripts/check-mockup-ledger.sh`, run from the accretion gate, holds the table to the files: every
file has a row, every file a row names exists, and after a change to a mockup or a row, the
changed mockup's own row and every other row the change could have touched is either changed
or marked checked in the session's status-log entry. The
tables and the paragraphs around them say what stands now, without dates; the decisions log
carries the dates and how each drawing came to its present form.

**Scope list, drafted 2026-11-21; accepted as drafted by the user the same day.** Every item is
_not discussed_ unless marked.

1. The § 1 table, twenty-two rows, the header's and one per item: each names the right mockup
   and the right place on it, checked against the files and against what §§ 2 to 6 ruled after
   the table was written. Ruled 2026-11-21: fourteen rows stand; eight are changed, the
   header's and those of items 9, 10, 11, 12, 15, 17 and 21; § 1 items 1, 9 and 10 are
   corrected to match.
2. The § 7 table, nineteen rows: the same check. Ruled 2026-11-21: eight rows stand; eleven
   are changed, those of items 1, 3, 5, 6, 7, 10, 12, 14, 15, 17 and 18; case 4 of
   `ui-19-pane-errors.html` is ruled as drawn with them.
3. Things not drawn: every screen or part the tables call not drawn, each either drawn before
   it is built or built from the spec's words. Ruled 2026-11-22: of twenty-nine, six are
   drawn first and twenty-three are built from the words, as the list under the § 7 table gives
   them; three more have nothing to draw.
4. Drawings not yet ruled as drawn: each ruled as drawn or sent back. Four found, all of
   § 1, in `ui-08`, `ui-04` and `ui-02`. The first ruled 2026-11-22: the returning visitor's
   sign-in card and the builder Continue opens, as drawn in `ui-08` with the ← taken off;
   wherever the builder stands behind a card in `ui-08` scenes 9 to 12 it is built as `ui-04`
   draws it, and the sign-in card's look is `ui-17`'s everywhere. The second ruled 2026-11-22:
   deleting an item, as drawn in `ui-04` with three changes: a deleted data type's field list
   goes with its card, an answer left with no requirement carries the incomplete mark, and a
   data type is deleted from its form as well as from its card (§ 1 item 18). The third ruled
   2026-11-22: the component whose data type was deleted, as drawn in `ui-02`, its mark, its
   hover text and its row in the Generate list (§ 1 items 6 and 18); the builder under
   everything `ui-02` is current for is built as `ui-04` draws it, and `ui-02`'s five columns
   of cards are not built from. The fourth ruled 2026-11-22, the generate dialog's parts in
   `ui-02` (§ 1 item 11): the Update wording and the breaking-change warning stand as drawn
   and are placed in the dialog as `ui-22` scene 4 draws it, `ui-02`'s dialog not being built
   from; the line by the button giving the deployed address is dropped; the dialog for a
   person not signed in is an earlier form, drawn again under item 3.
5. §§ 2 to 6: whether their items get rows of their own, or a line saying their drawings are
   found through the § 1 and § 7 rows. Ruled 2026-11-22: the line. Everything those sections
   rule that a person sees is reached through a § 1 or § 7 row, but for eight things found
   on no row, each now on a row and in the lists under the § 7 table. Drawn, in three of
   the drawings already owed: the generate dialog's failed step with three more states; the
   keyboard's picked-up tile; its picked-up pane and shelf app. Built from the words: an
   app that cannot be opened, its tile and the page at its address; the reason a file will
   not open; the header while
   sign-in is under way; the focus outline; the spinner; the nameless tile; and, found
   with them, the sign-in card at an app's address. The icons need no entry.
6. The mockups table, thirty files: each file's standing is right. Ruled 2026-11-22: no
   file's verdict is wrong; of the twenty-eight rows fifteen stand, eleven are reworded,
   those of `ui-01`, `ui-02`, `ui-04`, `ui-06`, `ui-08`, `ui-13`, `ui-14`, `ui-15`, `ui-16`,
   `ui-17` and `ui-19`, and those of `ui-11` and `ui-20` changed with their files; notes in
   six files that spoke of ruled things as not ruled are corrected, in `ui-11`, `ui-13`,
   `ui-15`, `ui-16`, `ui-19` and `ui-20`.
7. Dates and history in the rows: whether they stay. Ruled 2026-11-22: they come out, of
   the rows and of the paragraphs around the tables. What stays is what stands now: the
   words "ruled" and "ruled as drawn", the pointers to items, and what a drawing replaced,
   was replaced by or had rejected, all without dates.

| § 1 item | Current drawing | Where on the page | Replaced |
|---|---|---|---|
| Across every screen: the header | `ui-04-layout-d.html`; `ui-08-landing-tour.html` for the not-signed-in header; `ui-11-notices.html` for the saved mark; `ui-23-builder-tour.html` for the "?" menu | the header of each; `ui-23` at `#rest`. Not drawn: "Untitled app" in place of a name; the sign-in button while a sign-in is under way (§ 2 item 1); the menu under the handle with Sign out (§ 2 item 1); the ☰ menu open, a button alone in `ui-04` and `ui-23`, with its four entries, "Edit as text" (item 8) among them | `ui-01`'s header |
| 1 Landing | `ui-17-tour-owner-header.html` (ruled under § 7 item 2, replacing `ui-14`; the strip's place and color ruled under item 1 point 10) | scenes 1 to 9 (`#s1` to `#s9`), moved by arrows; scene 9 is the opening card with its two doors, the text card and the two sign-in cards behind them; `#visitor` for the stranger's view | `ui-08` scenes 1 to 8 (the tour of the workspace); `ui-06` screen 1 (the ring of example apps); `ui-07` (the intro, version A); `ui-05` wireframes A to D |
| 2 Sign-in | `ui-17-tour-owner-header.html` for the two cards and the sign-in card's look wherever it comes up; `ui-08-landing-tour.html` for the words of the returning visitor's hint and of the failures, and for what follows; `ui-04-layout-d.html` for the builder behind `ui-08`'s cards | `ui-17` scene 9, the two sign-in cards behind the doors; `ui-08` scene 9, `#signin`: `-back` for the returning visitor, `-2` to `-4` for the failures, their sentences, the card standing over whatever was behind it before; scenes 10 and 11 (`#framing`, `#namekind`) after Continue; scene 12 (`#savedapp`) for the returning visitor's Continue; `-back` and scene 12 ruled as drawn, the card without a ←. Not drawn: the card at an app's address for a person not signed in (§ 3 item 9) | `ui-08`'s picture of the builder in scenes 9 to 12; `ui-08` scene 9's card as the one card; `-skip`, the no-answer path; `ui-09` scenario G frames scene 9; step 2 of `ui-05` and `ui-06` reworded to match |
| 3 The gallery, now arrange mode | `ui-13-dashboard-modes.html`, form A (see § 7 item 6) | situations 2, 4 and 5 | `ui-06` screen 3 and its Paths section; `ui-05` wireframe D2 |
| 4 Workspace | `ui-04-layout-d.html` | the working page: columns, diagram, device toggle, lock, rows and columns of a view | `ui-03` layouts A to D (D chosen); `ui-01` five columns |
| 5 The dialog card | `ui-09-question-cards.html` | scenarios A (one small card per step) and B (a wide card for a form) | `ui-01`'s card |
| 6 The incomplete list | `ui-02-incomplete.html`, on the builder as `ui-04-layout-d.html` draws it | the marks, the counts, the Generate modal, an empty column; a component whose data type was deleted (item 18), ruled as drawn: its mark, its hover text and its row in the modal. Not built from: the file's five columns of cards, and the line under a card's name with them | |
| 7 The finished card | `ui-28-finished-card.html` (ruled as drawn) | scene 1, `#s1`: the description complete, the card in the center with no arrow, everything behind it dimmed, the heading, the sentence, Back, "Change something" and Generate, and Close as a link; scene 2, `#s2-addr` and `#s2-dash`: the app built, the heading saying it is on the dashboard, the address with its link or none, "Open the dashboard" the main button, the corner button reading Update; `-changed` after either for the app changed since the build, the heading saying so, a sentence, the dashboard and the address each in a row with its link, Update the main button; scene 3, `#s3`: after Close, no card and the header reading "workflow: paused" with Resume | the card beside the Generate button with its arrow on it, `-beside` last |
| 8 The advanced panel | not drawn; opens over the workspace as the incomplete list does | | |
| 9 Export and open a file | `ui-17-tour-owner-header.html` for the opening card's link; `ui-13-dashboard-modes.html` for the shelf's tile; `ui-08-landing-tour.html` for what follows the link | `ui-17` scene 9, the fine print's "Open it here"; `ui-13` form A, the "Open a file" tile after New app on the shelf; `ui-08` `#signin-back`, the sign-in card as the returning-visitor state over the file's app, drawn there without the ← this card keeps. Not drawn: the replace confirm; the reason a file will not open, in place where it was opened from (item 13) | `ui-08`'s "Open it" link at `#question` |
| 10 Save to PDS | `ui-11-notices.html` for the saved mark | scenario C steps 1 to 3, the mark reading "Saved", "Unable to save" and "Saving…"; scenario D step 2, the popover with the reason and Retry. Not drawn: "Changed elsewhere" with Reload and Overwrite; "Saved in this browser" | |
| 11 After Generate | `ui-22-library-contents.html` for the dialog's first screen; `ui-27-generate-dialog.html` for the dialog once started and for a person not signed in (ruled as drawn); `ui-02-incomplete.html` for the Update wording and the breaking-change warning (ruled as drawn), on the builder as `ui-04-layout-d.html` draws it | `ui-22` scene 4, `#s4`: the description and the author, the three extras, the picture choice under the listing, the list of what will happen. `ui-02`, the Gate knob set to ready and the Deployed-before knob to yes: the button, the dialog's title and its start button reading Update, the list's "replacing the version there now", and the warning box above the buttons, all placed in `ui-22` scene 4's dialog. `ui-27`: scene 1, `#s1-m1` to `#s1-m5`, the dialog running, the permission step waiting for its button at `#s1-m3`; scene 2, `#s2`, done, with "On your dashboard" and the address, each with its link; scene 3, `#s3-public` and `#s3-private`, a person not signed in, without and with a private type; scene 5, `#s5-deny` and `#s5-server`, a permission refused by the person and by a server holding its old copy. In `ui-02` in an earlier form, not built from: the dialog running with steps and done with the address, without the permission step and without "On your dashboard"; the dialog for a person not signed in (the Signed-in knob), of which the empty author box and the grayed-out choices with their reason are kept. Not drawn: the address on the shelf tile; the notice at a first new data type for a person not signed in | `ui-02`'s dialog, a choice of three things to produce (§ 7 item 6 point 6); `ui-02`'s line by the button giving the deployed address |
| 12 Narrow screens | `ui-10-narrow.html`; `ui-24-builder-responsive.html` for the same accordion below 1024px; `ui-26-phone-slot-controls.html` for a slot's buttons; `ui-29-move-tile-taps-keys.html` for moving a component by taps and by keyboard (ruled as drawn) | `ui-10` phone 2: the three-panel accordion, the stacked diagram with its arrows, the card at the top of its panel; `ui-24` below 1024px: the same accordion, the phone card carrying the desktop card's buttons; `ui-26` phone B: a slot's × and small "+ row" shown when the slot is tapped.; `ui-29` frame A: a tapped component with its Place or Move button, the picked-up component, the line pinned above Generate, the strips where it can land; frame B: the same by keyboard, the focus outline and the solid strip the arrow keys move (§ 4 item 4 point 1); `#rest`, `#selected` and `#picked` open each moment | `ui-10` phones 1, 3 and 4, the rejected options; `ui-26` phone A; the old builder's accordion |
| 13 Errors and edge states | `ui-11-notices.html`; `ui-27-generate-dialog.html` for the generate dialog (ruled as drawn) | `ui-11`: scenarios A and B (the engine and a search failing in the card, the chosen steps marked) and C (the network gone, an unexpected failure); scenario D is the rejected header-mark-alone form. `ui-27`: scene 4, `#s4-error` and `#s4-slow`, a step failed, by an error and by passing its time limit; scene 6, `#s6`, the dialog opened again after Close; scene 7, `#s7`, the deploy failed with the app already placed; scene 8, `#s8`, the run stopped by the person; the refused permission is item 11's row. Not drawn: an app that cannot be opened, its tile on the shelf and the page at its address; the reason a file will not open, which is item 9's row | |
| 14 How the map answers the dialog | `ui-04-layout-d.html` | the arrows inside the diagram and the trace lines outside it | |
| 15 How each kind of question is presented | `ui-09-question-cards.html` | scenarios A (a network read, step by step), B (choose a realization), C (the lexicon search), D (the pre-filled sentence box), E (the field-type menu), F (the framing and name questions on the return from sign-in and from the New tile), H (sorting an answer, its two cards and two ways out), I (keep as one or break into pieces, the pieces card), J (wording something the app shows, for saved information and for nothing saved), K (attaching saved information to a requirement, and asked again); the option rows of `ui-04`. Not drawn: the Inlay components as the ruled list, the compatible ones first and the rest behind the "show incompatible" toggle (§ 2 item 4), scenario B showing five as tiles under the built-in kinds; the sentence under a name already in use (§ 2 item 5) | |
| 16 The two workflows | `ui-04-layout-d.html` | the header's workflow name and its button; the manual workflow's inline form | `ui-01`'s paused and manual modes |
| 17 Changing an earlier answer | `ui-04-layout-d.html` | the Workflow knob set to paused: clicking an item shows its lines, and the × shows on hover (item 18); the inline form is drawn under the manual setting. The data type's form: `ui-30-data-type-form.html` (ruled as drawn), `#new` and `#adopted` for the two kinds of type, then `-ref`, `-list`, `-catalog`, `-dup`, `-warn`, `-delete` or `-closed` for the moment, `-shared` for the Working together row, `-nohover` for a field's × always shown. Not drawn: the form on a phone | `ui-01`'s paused mode; `ui-19-pane-errors.html` scene 5's sketch of the form, but for the line under the private switch |
| 18 Deleting an item | `ui-04-layout-d.html` (ruled as drawn) | in paused or manual: the × on hover on every card, tile and tab but the first answer; the inline confirm naming what is left; the mark and hover text on a dangling item and on an answer left with no requirement; a reset button in the knobs. The gate's side: `ui-02-incomplete.html` (item 6), ruled as drawn. The Delete button in the data type's form: `ui-30-data-type-form.html`, `#new-delete` (ruled as drawn). Not drawn: the × always shown on a screen without hover (§ 7 item 19) | |
| 19 Undo | not drawn; none in v1 | | |
| 20 Theme | `ui-04-layout-d.html`; `ui-02-incomplete.html` for the spinner | the page's own styles are the reference look; `ui-02`, the Gate knob set to ready, the running step of the dialog's list. Not drawn: the focus outline (§ 4 item 4 point 1); the spinner anywhere else | |
| 21 The notice elements | `ui-11-notices.html`; `ui-15-library.html` for the first-time notice (ruled); `ui-23-builder-tour.html` for the builder's welcome notice; `ui-17-tour-owner-header.html` and `ui-23` for the tour | `ui-11`, the two new elements only: the card in place (A step 2, B step 3) and the banner (C); the five ruled ones are drawn where their items are; `ui-15` scene 3 (`#b3`) for the first-time notice, and `ui-23` `#after` for its fullest case, the builder's welcome notice (§ 2 item 11); the tour in `ui-17` scenes 1 to 9 and `ui-23` scenes 1 to 13 | |

One row per item of § 7, the personal page. Every drawing a row names is ruled as drawn; what a row lists
as not drawn is ruled in the list under the table; the builder's header in `ui-04` carries the way back
to the page (item 1 point 3), `ui-06` and `ui-08` still lack it, and the
arrangement switch and its status line belong in the page's wizard header (item 2),
drawn in `ui-13`, `ui-14`, `ui-15`, `ui-16` and `ui-17`.

| § 7 item | Current drawing | Where on the page | Replaced |
|---|---|---|---|
| 1 Home and the builder | `ui-04-layout-d.html` for the way back (point 3); `ui-17-tour-owner-header.html` for the landing and the opening card (points 1, 2, 4 and 6 to 10; `ui-14` and `ui-12` are its record); `ui-13-dashboard-modes.html` for a person with one app (point 5) | the header's arrow, label and slash before the app name, the Way back knob with "Dashboard" ruled and the three other wordings kept as the record; in `ui-17`, scenes 1 to 8, `#s1` to `#s8`, for the tour, its words and the example apps (points 6 to 10), scene 9 for the opening card (points 1, 2 and 4), and `#visitor` for the stranger's view; situations 3 and 4 of `ui-13` | |
| 2 The two arrangements and the switch | `ui-13-dashboard-modes.html` at desktop width (ruled as drawn, the status popover with it; the page in mockup 12's look, the picture background being `ui-14`'s); `ui-16-narrow-page.html` on a phone (ruled); `ui-04-layout-d.html` for the way back's label | `ui-13` situations 1 and 2 with the Side control: the header with the switch and the status line on the dashboard side, the public side and the turned-off side, the status popover by the Side control's last button, the masthead with the name and handle only, the owner's public side as the visitor's page with the footer door; `ui-16` phones 1, 2 and 5 for the phone header, 6 for the status sheet, 7 for the turned-off page. `ui-17` and `ui-15`, every scene, for the same header on the landing tour and over the library; `ui-04`'s Way back knob records "Dashboard" with the three other wordings | `ui-14`'s masthead switch and status line, in every scene and the stranger's view; `ui-15` and `ui-16`'s mastheads likewise |
| 3 The dashboard | `ui-13-dashboard-modes.html` at rest, its plain paper a drawing device; `ui-25-page-responsive.html` for the dashboard on the person's own background; the panes' layout is roadmap C9's rows and columns (point 5), drawn nowhere, the one row of three panes a drawing choice | situations 1 and 3, `#a1`, `#a3`. Not drawn: an app opened alone at desktop width (point 3); on a phone it is `ui-16` phone 4 (item 14) | `ui-06` screen 1, the ring |
| 4 The public page | `ui-20-public-page.html` at desktop width (ruled as drawn); `ui-16-narrow-page.html` on a phone; `ui-19-pane-errors.html` for point 4's first drawing; point 5's rows and columns drawn nowhere | `ui-20` scene 1 with the Who's looking control, `#s1-stranger`, `#s1-tomas`, `#s1-maya`: the page at its address under the stranger's, a signed-in visitor's and the owner's header, the Address bar knob, `-dead` for the pane that couldn't load; scene 2 with the Cause control, `#s2-off`, `#s2-none`, `#s2-nohandle`: the not-found page, the same in every case, and the same at a builder address with no record (§ 3 item 9). `ui-16` phones 2 and 3, the owner's and the stranger's views; `ui-19` scene 2 | |
| 5 Viewer mode | `ui-21-viewer-mode.html` (ruled as drawn, every scene; the addresses in scene 2 ruled under point 1) | scene 1 with the App control, `#s1-bands`, `#s1-prof`: an app as its owner sees it and in viewer mode, the mixed view with its add line and handles gone, the audience-split app showing its visitor view; scene 2, `#s2`: one bundle at four addresses, with and without a subject, the page passing the DID and the hand-written link the handle, in a pane and on its own; scene 3, `#s3`: the reckoning from the AppSpec and the dimmed tile with its reason, the ruled form of arrange mode's refusal (item 6 point 4). `ui-13` situation 2 on the public side, `#a2-pub`, shows the refused tile in an earlier form, not dimmed, the reason standing on the tile | |
| 6 Arrange mode | `ui-13-dashboard-modes.html`, form A (ruled); `ui-31-page-background.html` for a Done that cannot save (point 5; ruled as drawn) | `ui-13` situations 2, 4 and 5, `#a2`, `#a4`, `#a5`; `ui-31` scenes 5 to 8, `#s5` to `#s8`: the banner with "Stop without saving", the same with the network gone, the same with the picture not saved, and the page after "Stop without saving". Not drawn: the question asked on leaving with changes not saved (point 5); a pane moved and an app brought from the shelf by keyboard (§ 4 item 4 point 1); the tile of an app with no name yet (§ 3 item 9) | form B of the same file; `ui-06` screen 3, the gallery |
| 7 Where the arrangements are stored | `ui-31-page-background.html` for where a person chooses the page's background (point 6; ruled as drawn); the records themselves have nothing to draw | scenes 1 to 4, `#s1` to `#s4`: the Background button in the header while arranging; its panel open on a picture; a color chosen; a person who has never chosen; scene 7, `#s7`: a picture that cannot be saved, the panel's sentence under the banner. Not drawn: the first-time notice at the first opening of arrange mode (point 2), its form that of `ui-15` scene 3; the background's panel on a phone; a picture that cannot be read | |
| 8 Collecting an app | `ui-15-library.html`, form B (ruled) | scene 1, the way in at the end of the shelf's row; scene 2, the library open as a second deck above the row, a list with the chosen entry beside it; scene 3, the first-time notice; scene 4, the collected app's tile on the shelf; scene 5, the new person through the page door; `#b1` to `#b5` | form A of the same file, entries as cards; `ui-13` situation 5's library row, a first sketch |
| 9 Sign-in and permissions | `ui-15-library.html` for a refusal (point 4); `ui-13-dashboard-modes.html` for a permission that grew (point 5), its wait for the server's copy drawn nowhere; the PDS draws the consent screen itself | `ui-15` scene 6, `#b6`: the line under Collect, the entry still open; `ui-13` situation 7, `#a7`: the note above the running app in its pane, with its one button | |
| 10 Versions, the pin switch | `ui-15-library.html` and `ui-13-dashboard-modes.html` for the switch; `ui-13` for an update that asks for more | `ui-15` scene 4, `#b4`, and `ui-13` situation 6, `#a6`: "stay on this version" on the collected app's tile on the shelf; `ui-13` situation 7, `#a7`: the note on a followed app whose update asks a new permission (item 9 point 5) | |
| 11 Opening the builder from a document | `ui-04-layout-d.html` for the builder; `ui-13-dashboard-modes.html` for the copy's tile | `ui-04`, the Opened-from knob: the manual workflow, no card, the "Made from" mark beside the app name and its popover with the source document and version; `ui-13` situation 6, `#a6`: the copy's tile with its origin at the front of the shelf, the collected original beside it | |
| 12 Private data | `ui-19-pane-errors.html` for the line under the private switch (item 15 case 7) | scene 5, `#s5`: the line in the data type's form, `#s5-off` with the switch off. Not drawn: the app's own notice that its private features are unavailable; the second line for a person not signed in (item 15 case 7) | |
| 13 Removing an app | `ui-13-dashboard-modes.html` | situation 6 with the Confirm control, `#a6-rm` and `#a6-del`: the inline confirm in the tile's place, Remove / Keep on the collected tile and, on an own tile, the sentence, the typed name and Delete / Keep (ruled); the × on every page bar and shelf tile throughout | |
| 14 Narrow screens | `ui-16-narrow-page.html` (ruled, the header with it; § 6 item 18's five points ruled as drawn; phone 4 with no header) | phones 1 to 5: the dashboard, the public page as the owner and as a stranger see it, an app opened alone, arranging with the shelf as a sheet; 6 and 7, the status sheet and the turned-off page. Not drawn: the shelf shrunk to a strip (point 5) | the second-row header |
| 15 Errors | `ui-19-pane-errors.html` (ruled as drawn, case 4 with it) | scene 1 with the Case control, `#s1-c1`, `#s1-c2`, `#s1-c4`, `#s1-c5`: the pane that cannot run, in place at its size in the page's look, the name, the sentence and the one action of each case, case 4 with its three sentences and two buttons; scene 2, `#s2`, its twin on the public page, the name and "couldn't load"; scene 3, `#s3`, the reconnect banner with every pane not connected; scene 4, `#s4`, the "can't be reached" page a visitor gets; scene 5, `#s5`, the line under the private switch in the data type's form, `#s5-off` with the switch off. `ui-13` situation 7 draws the same shape of note on an app that still runs (item 9 point 5). Not drawn: case 8, an app switched off after a year unopened; the second line under the private switch for a person not signed in (case 7); a phone | |
| 16 What changes in § 1 | nothing to draw; § 1's drawings change in the pass | | |
| 17 The library's contents | `ui-22-library-contents.html` (ruled as drawn); `ui-15-library.html` for the deck's shape | scene 1 with the Entry control, `#s1-plans`, `#s1-bakes`, `#s1-birds`, `#s1-grocery`: the list newest first with the listing date on each row, and the opened entry in its four cases, the wizard's picture, the app rendered with no data on its panel background, with the description under the author; a picture with the author's own data, their choice at listing; no picture, the name alone on the panel background; and no description; scene 2, `#s2`, the search for "recipes" narrowing the list to two apps neither named for it, the matched words lit; scene 3, `#s3`, three phones: the list filling the screen with the search box at the top, an entry opened full screen with the way back and the picture at phone width, and a dashboard-only entry the same way; scene 4, `#s4`, the generate dialog with the listing extra ticked and the three picture choices, the first drawing of § 1 item 11's dialog. Not drawn (point 1): the generate dialog for an app already listed, with "Keep listed in the library" and "keep the current picture"; the shelf tile's "Listed in the library" line and its "Remove listing" link with the confirm | |
| 18 A first-time tour of the builder | `ui-23-builder-tour.html` (ruled as drawn) | scenes 1 to 13 (`#s1` to `#s13`), moved by arrows, over layout D with the example grocery app as the ground, the App Preview a phone: scene 1 a welcome with nothing lit; scene 6 the dotted lines from the requirements to the data; scene 10 the lit arrows from the data to the components; scene 11 the Item list tile flying into the phone and the app running; "Skip tour" at the top right; `#after` the welcome notice with "‹ Back to tour", `#rest` the workspace with the "?" menu. Not drawn: the change from the example app back to the person's own workspace at Finish or Skip | `ui-08` scenes 1 to 8, the old tour of the workspace, the starting point |
| 19 Breakpoints | `ui-24-builder-responsive.html` and `ui-25-page-responsive.html` (ruled as drawn) | the builder, and the personal page with its Dashboard / Public page switch working, each as one page with one media query at 1024px: layout D or the ruled phone accordion; mockup 13's dashboard and mockup 20's public page, or mockup 16's phone column; resize the window to see the switch | |

What the two tables list as not drawn (the checklist's items 3 and 5). Drawn and
ruled as drawn before it is built:

- the panes in rows and columns on the dashboard and the public page (§ 7 item 3 point 5,
  item 4 point 5), once roadmap C9 is specified, a pane moved and an app brought from the
  shelf by keyboard with them (§ 4 item 4 point 1).

Built from the spec's words, with no drawing:

- the header: "Untitled app" in place of a name; the sign-in button while a sign-in is
  under way (§ 2 item 1); the menu under the handle (§ 2 item 1); the ☰ menu open, with
  "Edit as text" and, for a person not signed in, save to PDS disabled with its reason;
- the sign-in card at an app's address for a person not signed in (§ 3 item 9), in the
  look of `ui-17`'s card;
- the advanced panel (§ 1 item 8);
- the replace confirm (§ 1 item 9), in the shape of `ui-13`'s inline confirms;
- "Changed elsewhere" with Reload and Overwrite, in the popover of `ui-11` scenario D step 2,
  and "Saved in this browser" (§ 1 item 10);
- the address on the shelf tile, and the notice at a first new data type for a person not
  signed in, its sentences and its notice element to be ruled in words first (§ 1 item 11);
- an app that cannot be opened (§ 1 item 13): its tile on the shelf, in the shape of
  `ui-13`'s inline confirms, and the page at its address, in the shape of the not-found
  page of `ui-20` scene 2; and the reason a file will not open, a sentence in place at the
  menu entry, the shelf tile or the opening card's link, whichever it was opened from;
- the Inlay list with its "show incompatible" toggle, and the sentence under a name already
  in use (§ 1 item 15);
- an item's × always shown on a screen without hover (§ 1 item 18, § 7 item 19);
- the data type's form on a phone (§ 1 item 17);
- the background's panel on a phone, a sheet from the bottom as the status sheet of `ui-16`
  phone 6 is, and the sentence for a picture that cannot be read (§ 7 item 7 point 6);
- the focus outline (§ 4 item 4 point 1), and the spinner wherever the wizard waits on the
  network, after the one in `ui-02`'s step list (§ 4 item 3 point 3);
- an app opened alone at desktop width (§ 7 item 3 point 3), after `ui-16` phone 4;
- the question asked on leaving arrange mode with changes not saved (§ 7 item 6 point 5);
- the tile of an app with no name yet, reading "Untitled app" (§ 3 item 9);
- the first-time notice at the first opening of arrange mode (§ 7 item 7 point 2), in the
  form of `ui-15` scene 3;
- the line about the server's old copy and the waiting button (§ 7 item 9 point 5), on the
  note of `ui-13` situation 7;
- the app's own notice that its private features are unavailable (§ 7 item 12), which the
  generated app shows, not the wizard;
- the shelf shrunk to a strip (§ 7 item 14 point 5);
- the second line under the private switch for a person not signed in (§ 7 item 15 case 7);
  case 8, in the shape of the cases drawn; the pane that cannot run on a phone;
- the generate dialog for an app already listed, and the shelf tile's "Listed in the
  library" line and "Remove listing" link with its confirm (§ 7 item 17 point 1);
- the change from the example app back to the person's own workspace when the tour ends
  (§ 7 item 18).

Nothing to draw: undo (§ 1 item 19); the arrangement records (§ 7 item 7); the DID's address
and its redirect (§ 7 item 4 point 1).

| Mockup | What it holds | What stands |
|---|---|---|
| `ui-01-dialog-columns.html` | five columns, the dialog card, Generate, the header; paused and manual modes | replaced: the layout, the header with its Generate button and the paused and manual modes by `ui-04`; the card by `ui-09` |
| `ui-02-incomplete.html` | the incomplete marks and counts, the Generate modal, an empty column, a dangling component; the generate dialog in its three states, Update and the breaking-change warning, download only when signed out | current (item 6; the dangling case, item 18, ruled as drawn; of item 11's generate dialog, the Update wording and the breaking-change warning, ruled as drawn and placed in `ui-22` scene 4's dialog); its picture of the builder, five columns of cards, not built from, everything it is current for sitting on the builder as `ui-04` draws it; the dialog itself, a choice of three things to produce, replaced by `ui-22` scene 4 and not built from; the dialog running, done and for a person not signed in an earlier form, not built from, `ui-27` being their drawing; the spinner on its step list's running step is the look of the spinner everywhere (§ 4 item 3 point 3); its colors are an older set, its faint gray below § 4 item 4 point 3's bar, and are not built from, the look being `ui-04`'s (§ 1 item 20) |
| `ui-03-wireframes.html` | layouts A to D: text on the left, a diagram on the right | D chosen and drawn as `ui-04`; A to C rejected |
| `ui-04-layout-d.html` | layout D as a working page; deleting any item; the Opened-from knob: the builder opened on a copy of someone else's document, the "Made from" header mark and its popover, which closes on an outside click | current (items 4, 14, 16, 17, 18, 20; item 15's option rows; the header; § 7 items 1 and 2, the way back and its label; § 7 item 11; the builder behind `ui-08`'s cards, § 1 item 2, and under everything current in `ui-02`); deleting an item ruled as drawn, a deleted data type's field list going with its card and an answer left with no requirement marked; the three contrast tokens at § 4 item 4 point 3's values; its ghost column and lock band are the look of those two moves made by keyboard (§ 4 item 4 point 1) |
| `ui-05-landing-login.html` | landing and sign-in wireframes A to D, from scratch | D2 chosen and drawn as `ui-06` screen 3; the rest replaced by `ui-08`; its step 2 carries § 1 item 2's heading and hint |
| `ui-06-landing.html` | the opening question ringed by example apps; step 2; the gallery | replaced throughout: screen 1 by `ui-08`, then `ui-12`, `ui-14` and `ui-17`; screen 3 and the Paths section by `ui-13` form A (item 3) |
| `ui-07-landing-intro.html` | a self-playing intro, version A | replaced by `ui-08` (version B) |
| `ui-08-landing-tour.html` | the tour, the opening question, the sign-in card and its states, the two questions after Continue, the saved app | scenes 1 to 8 replaced as the landing by `ui-12` and the starting point for the builder's own first-time tour, § 7 item 18, drawn in `ui-23` in their lit-region form; scenes 9 to 12 current (§ 1 items 2 and 9; the not-signed-in header), of the sign-in card its words only, the look being `ui-17`'s and the line under the heading matching it; the returning visitor's card and scene 12 ruled as drawn, that card without a ←; the builder drawn behind them is not built from, `ui-04` being its drawing |
| `ui-09-question-cards.html` | scenarios A to K: the card runs, the four controls, the return from sign-in, the sign-in card framed, sorting an answer, keeping it as one or breaking it into pieces, wording something the app shows, attaching saved information | current (items 5, 15); G points at `ui-08`; the three contrast tokens at § 4 item 4 point 3's values |
| `ui-10-narrow.html` | four phones, one per option for how the diagram behaves on a phone; the device-toggle side question as a knob | phone 2 current (item 12); phones 1, 3 and 4 rejected; the three contrast tokens at § 4 item 4 point 3's values |
| `ui-11-notices.html` | the two new notice elements of item 21 in the situations of item 13 (the saved mark's popover closes on an outside click): the card in place with the engine failing (A) and a search failing (B), the banner for the network gone and an unexpected failure (C), and the header mark alone as the alternative for the network case (D); the saved mark of item 10 drawn as far as these scenes need | current (items 10, 13, 21; the header's saved mark), ruled; A step 3, B step 2, D and the right-edge knob rejected, D step 2's popover standing for item 10; the three contrast tokens at § 4 item 4 point 3's values |
| `ui-12-landing-page-first.html` | the landing as a tour of an example person's public page, outcome first: an opening with the page muted and the arrow pulsing, the page, her repo, the dashboard, her adding a record, a collected app, how one app was made, then the opening card: two doors, page or app, with the text question and the sign-in cards behind them; the stranger's view of a public page with its footer door; the page in look A throughout; the tour moved by arrows | replaced by `ui-14` and in turn by `ui-17`, kept as the record of the tour's rulings; its scenes, words and cards are `ui-17`'s |
| `looks/look-a-editorial.html`, `looks/look-b-poster.html`, `looks/look-c-minimal.html` | the example public page of `ui-12` at rest, same person, apps and words, the wizard's header bar kept, drawn in three looks: A editorial (light paper, serif and sans, uneven columns, hairline rules), B playful poster (yellow dotted paper, tilted overlapping apps, thick black edges, stickers), C minimal personal site (warm paper, one serif, two calm columns, no boxes) | A chosen (§ 7 item 1 point 8) and folded into `ui-12`; B and C rejected; kept as the record of the choice |
| `looks/look-a-backgrounds.html` | look A's public page at rest, drawn four ways under the ruled idea that a person chooses their page's background and each app carries its maker's (roadmap C11): 1 her own two apps match the page and the collected app is dark; 2 a tan page with each app on its own background; 3 a dark green page; 4 a picture as the page background | option 4 chosen (§ 7 item 1 point 8) and carried into `ui-14`; 1 to 3 rejected; kept as the record of the choice |
| `ui-14-landing-picture-background.html` | `ui-12`'s tour with one change: the page's background is a picture and each app is a panel on its own background (option 4 of `looks/look-a-backgrounds.html`), on both the public page and the dashboard; scenes, captions and cards unchanged | replaced by `ui-17`, its header swap at scene 4 rejected; kept as the record of the picture background's ruling (under § 7 item 1), for which it replaced `ui-12`; its switch and status line are in the wizard's header (§ 7 item 2) |
| `ui-13-dashboard-modes.html` | the dashboard at rest and while arranging, in two forms: A, arranging in place with a shelf of what is not on the dashboard; B, a separate screen of tiles with a switch per page. Seven situations: three apps at rest and arranging, one finished app, one unfinished app, a new person through the page door, and situations 6 and 7: the copy's tile beside its original on the shelf, the two inline confirms the shelf × asks (the delete one with its typed name and in the error color), and a pane whose app needs a new permission. The switch and its status line are in the wizard's header, and situations 1 and 2 show three sides: the dashboard, the owner's public page as the visitor sees it, and the public page turned off; the status line opens the status popover, the switch, "Open my public page" and "Copy link"; the popover closes on an outside click | form A current (§ 1 item 3; § 1 item 9's shelf tile; § 7 item 1 point 5, items 2, 3 and 6; ruled, the header and the popover with it; situations 6 and 7, for items 9, 10, 11 and 13, ruled as drawn; the refused tile on situation 2's public side is an earlier form, the ruled one being `ui-21` scene 3); form B rejected; its library row in situation 5 is replaced by `ui-15` |
| `ui-15-library.html` | the library under § 7 item 8: the way in as the last tile of the shelf's row; the library opening as a second deck above the row, the page drawing back further; each entry with a picture, the author, the permissions in plain words, where it can go, Collect and "Make my own copy", in two forms, A cards with everything on them and B a list with the chosen entry opened beside it; the first-time notice of § 1 item 21 drawn for the first time; the collected app's tile arriving on the shelf with the pin switch; the new person through the page door with the library already open; scene 6, Collect refused, the line under Collect | form B current (§ 7 item 8, ruled; item 10's pin switch on scene 4's tile; § 1 item 21's first-time notice, scene 3; the deck's shape for § 7 item 17; § 7 item 2's header in every scene); form A rejected; the questions its last note raised are § 7 item 17's; scene 6, for item 9 point 4, ruled as drawn |
| `ui-16-narrow-page.html` | the personal page below the phone breakpoint, seven phones: the dashboard at rest, the public page as the owner sees it and as a stranger sees it, an app opened alone, and the dashboard while arranging with the shelf as a sheet; one column of panes in placed order, each app laid out by its pane's width; mockup 14's page, look and background, mockup 13's arranging controls; phones 6 and 7, the status sheet open and the public page turned off | current (§ 7 item 14, ruled; item 2's header and status sheet on a phone, phones 1, 2, 5, 6 and 7; item 4's public page on a phone, phones 2 and 3); § 6 item 18's five points ruled as drawn, phone 4 with no wizard's header (§ 7 item 3 point 3); not drawn: the shelf shrunk to a strip; the switch and status line in the wizard's header, ruled as a segmented control with the status line opening the status sheet (item 14 point 4), phones 6 and 7 for the sheet and the turned-off page; the second-row header rejected |
| `ui-17-tour-owner-header.html` | `ui-14`'s tour drawn one other way for the question its redraw raised, whose header the tour shows: Maya's header in every scene, the switch, the status line and her handle, and the tour's own controls, the dots, Sign in and "Make your own page", in a strip floating in the bottom right corner of the page, light, with a knob for the dark one first drawn; the stranger's view unchanged | current (§ 1 item 1 and § 7 item 1 points 1, 2, 4 and 6 to 10; ruled under § 7 item 2; the strip's place and color under item 1 point 10), replacing `ui-14` as the landing; also § 1 item 9's link on the opening card and item 21's tour; the sign-in card's look wherever it comes up (§ 1 item 2); the centered and the dark strip rejected |
| `ui-18-tour-two-bars.html` | `ui-14`'s tour drawn a third way for the same question: two bars, the visitor's own header across the top in every scene, the wizard's name, the dots, Sign in and "Make your own page", and Maya's whole screen framed and scaled down beneath it, her header with the switch, the status line and her handle over her page, a small "Maya's screen" label over the frame's corner (a knob turns it off); the arrows in the margins outside the frame; the stranger's view unchanged | rejected (§ 7 item 2); kept as the record of the choice |
| `ui-19-pane-errors.html` | § 7 item 15's errors and edge states on Maya's page as mockup 17 draws it, the picture background and each app a panel on its own colors: the pane that cannot run on the dashboard, the same shape in each of item 15's cases (the author removed the app, the recorded version fails to load, a pinned version asks a dropped permission, one app revoked at the server), its "couldn't load" twin on the public page, the reconnect banner with every pane not connected, the "can't be reached" page a visitor gets when the owner's server is down, in the wizard's own plain style since nothing of the owner's can be read, and the builder's data type form with the standing line under the private switch | current (§ 7 item 15, ruled as drawn; case 4 as § 6 item 24 rules it, ruled as drawn; item 12's line, which is also § 1 item 17's; scene 2 for item 4 point 4); the form around scene 5's line is a sketch and not built from, `ui-30` being the form's drawing |
| `ui-20-public-page.html` | § 7 item 4's public page at a desktop width, on Maya's page as mockup 17 draws it: the page at its address under three headers, a stranger's with Sign in, a signed-in visitor's with their own handle and menu, and the owner's with the switch, the status line and Arrange, the page under each the same, in viewer mode with the footer door; the browser's address bar drawn over the screen as a knob; the pane that couldn't load as a knob, mockup 19's shape; the not-found page, one sentence and the footer door, the same whether the page is off, never made or the handle unknown | current (§ 7 item 4, ruled as drawn); its note on the DID's address gives point 1's ruling |
| `ui-21-viewer-mode.html` | viewer mode, § 7 item 5, in three scenes: an app as its owner sees it beside the same app in viewer mode, Favorite bands and the Profile; the same bundle at four addresses, two in panes of the page and two opened on its own, as whoever is signed in or in viewer mode by whether a subject is in the address, the page passing the DID and a hand-written link the handle; the page's reckoning of which apps qualify, as a table, and arrange mode's dimmed tile with its reason, which mockup 13 shows in an earlier form in situation 2 on the public side. The apps are mockup 13's and 20's, the page's ground mockup 17's; the addresses ruled (item 5 point 1), the "running as" strips a drawing device | current (§ 7 item 5), ruled as drawn, every scene |
| `ui-22-library-contents.html` | § 7 item 17's contents of the library, on mockup 15's deck in form B over Maya's page as mockup 17 draws it: the list newest listed first with the listing date on each row; the opened entry with the picture, the author's description under the author and the wizard's permission block under that, in four cases chosen by a control, the wizard's picture, the app rendered with no data on its panel background, a picture with the author's own data by their choice, no picture, the name on the panel background, and an app with no description; a search for "recipes" that finds two apps by their description and their permission sentence, the matched words lit; the library on a phone, three phones, the list full screen with the search box at the top, an entry opened full screen with the way back and the picture at phone width, and a dashboard-only entry; and the generate dialog of § 1 item 11, drawn for the first time, with the listing extra ticked and the three picture choices under it. The entries are invented examples | current (§ 7 item 17, ruled as drawn, every scene, its last note's assumptions with it; scene 4 for § 1 item 11, the dialog `ui-02`'s Update wording and warning box are placed in) |
| `ui-23-builder-tour.html` | § 7 item 18's first-time tour of the builder, over layout D (mockup 04) at 1280 × 760 with the example grocery app as its ground and the App Preview showing the app rendered on a phone: the workspace under a veil, a welcome with nothing lit and a centered sentence, then one part lit at a time in the wizard's accent with a sentence beside it, thirteen scenes stepped by the arrows at the screen's sides with the dots in a strip at the bottom center and "Skip tour" a dark pill at the top right on every scene but the last: the welcome, the header, the whole map, Answers, Requirements, the requirements joined to the data by dotted lines, the repo, the AppView, Components, the data joined to the components by the lit arrows with their labels and running dots, Components and the App Preview lit together with the Item list tile flying into the phone and the app running, Generate, and the "?" menu open on "Watch the tour again", the forward arrow pulsing on the first scene and reading "Finish ›" on the last; the sentences of scenes 7 to 9 the landing tour's, mockup 08's, word for word, the moving scenes mockup 08's traces, arrows and flying tile; after Finish or Skip the welcome notice (§ 2 item 11) in the first-time notice's form, "Building your app", two headed paragraphs, a line on the "?" menu, "‹ Back to tour" and "Got it", then the workspace at rest where "?" works | current (§ 7 item 18, ruled as drawn, every scene, the assumptions with it; § 1 item 21's welcome notice and tour; the header's "?" menu); the three contrast tokens at § 4 item 4 point 3's values |
| `ui-24-builder-responsive.html` | § 7 item 19's builder: layout D (mockup 04, its default state, no knobs) at 1024px and above, the ruled phone accordion (mockup 10 phone 2) below, one page filling the browser with one media query; the same moment in both, the Item list card; the preview frame scaled down whole when its lane is narrower, with the percentage in its header; the text column folded to a rail when the lane would be narrower than the tablet frame, opening as a drawer. Ruled with it: the phone card carries the desktop card's buttons; the Item list tile and the "list" arrow lit on the phone; the rail's look and the drawer | current (§ 7 item 19, ruled as drawn; § 1 item 12); the three contrast tokens at § 4 item 4 point 3's values |
| `ui-25-page-responsive.html` | § 7 item 19's personal page: mockup 13's dashboard (form A, situation 1) and mockup 20's public page at 1024px and above, mockup 16's phones 1 and 2 below, one page with one media query and the header's Dashboard / Public page switch working; `#public` opens on the public side. Ruled with it: one set of records at both widths, mockup 13's; the header sticky. The dashboard is on the same background as the public side at both widths, each app a panel on its own colors, under item 7 point 6's one-background rule | current (§ 7 item 19, ruled as drawn; the dashboard's background, items 3 and 7) |
| `ui-26-phone-slot-controls.html` | two phones for § 6 item 16, the manual workflow in the stacked diagram: a view's hover-only buttons (the × on a slot, the small "+ row" inside a slot) always shown, or shown when a slot is tapped; the size switch works, the mobile layout at true size and the tablet and desktop layouts scaled down | phone B current (§ 1 item 12, ruled); phone A rejected |
| `ui-27-generate-dialog.html` | the generate dialog of § 1 item 11 after its start button is pressed, and § 1 item 13's states of it, in the form of mockup 22 scene 4 and on its app, eight scenes: running, stepped through five moments, the list of what will happen become the list of steps, the lexicons named one by one, the permission step waiting with its button, "Stop generating" the one button; done, with "On your dashboard" and the address, each with its link; a person not signed in, the author empty, deploy and the listing grayed out with their reason, the download ticked and fixed, the placeholder names in the list, with and without a private type; the publish step failed partway, by an error and by passing its time limit; a permission refused, by the person or by a server holding its old copy, the second on an update; the dialog opened again after Close; the deploy failed with the app already placed; the run stopped by the person, with "Continue generating" | current (§ 1 items 11 and 13, ruled as drawn, every scene, the words on screen with it; the reasons in its failure blocks are invented examples) |
| `ui-28-finished-card.html` | the finished card of § 1 item 7, mockup 09's card over a sketch of layout D with mockup 04's grocery app left with nothing incomplete, three scenes: the description complete and the app not yet built, the card in the center with no arrow, everything behind it dimmed, the Generate button enabled, a heading, one sentence, Back, "Change something" and Generate as buttons and Close as a link; the app built, the heading saying it is on the dashboard, the address in mockup 27 scene 2's row with its link, or no row, "Open the dashboard" the main button, Back dimmed and the corner button reading Update; the same card for an app changed since the build, the heading saying so, a sentence, the dashboard and the address each in a row with its link, Update the main button; after Close, no card, the map clickable and the header reading "workflow: paused" with Resume. A control puts the card beside the Generate button with its arrow on it | current (§ 1 item 7), ruled as drawn, every scene, the words on screen with it; the card beside the Generate button rejected; the builder behind the card is not built from, `ui-04` being its drawing |
| `ui-29-move-tile-taps-keys.html` | moving a component without a drag (§ 1 item 12, § 4 item 4 point 1), two working frames on mockup 04's grocery app in the manual workflow, at three moments chosen by a control: by taps in the stacked diagram of mockup 26 phone B, a tapped tile or placed component showing a Place or Move button, the picked-up component filled in the accent and labeled, a line pinned above Generate naming it with "Put it back", every place it can land a dashed strip before and after each component and filling each empty slot, a tap on a view's tab keeping it held; by keyboard on mockup 04's components column and App Preview, the focus outline, Enter picking up, the same strips with the one it will land on solid, the arrow keys moving that mark and going on into the next view, Enter dropping, Esc putting back; under each frame the sentence a screen reader reads out; the phone's layout switch works | current (§ 1 item 12; § 4 item 4 point 1, the component tile), ruled as drawn, both frames, the words on screen with it; ruled with it: the Place and Move buttons show on a tap by finger or pen at any width and never on a mouse click, which the phone frame, worked by a mouse, does not show |
| `ui-30-data-type-form.html` | the data type's form of § 1 item 17 and deleting the type from it (§ 1 item 18), a working form over a sketch of layout D with mockup 04's grocery app in the paused dialog: on a type the person made, the name, several or one, the fields each with a name, a kind and a required tick, a second line under a kind that needs more, the Private switch with its standing line, Save and Cancel; a field's × on hover or always shown; the question at Save when a removed field is one a list is sorted by; a × in the top row that closes the form, and Delete in the bottom row with the inline confirm in its place; a name already in use; the row asking whether people work on the same records; on a type adopted from the network, the name, the published address and the fields listed and locked | current (§ 1 items 17 and 18), ruled as drawn, the words on screen with it; ruled with it: the check at Save for a removed field that a list names; the × in the corner closes and Delete is a button; the builder behind the form is not built from, `ui-04` being its drawing; the Item list sorted by addedAt is made up for the drawing |
| `ui-31-page-background.html` | where a person chooses their page's background (§ 7 item 7 point 6), on Maya's dashboard while arranging, mockup 13's situation 2 in mockup 25's look, and what happens when Done cannot save (§ 7 item 6 point 5), eight scenes: a Background button in the wizard's header left of Done; its panel open on her picture, with the way to choose another and the line saying where it is saved; a color chosen from eight swatches or any color, the page behind changing at once; a person who has never chosen, on cream with dark text; in each of those four a choice of light or dark for the text that sits on the background; then a Done that could not save, the banner under the header with "Stop without saving"; the same with the network gone; the same with the picture not saved, the panel open on its sentence; and the page after "Stop without saving", arranging over and as last saved | current (§ 7 item 7 point 6 and item 6 point 5), ruled as drawn, the words on screen with it; not drawn: a phone, a picture that cannot be read |
