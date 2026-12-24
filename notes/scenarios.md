# Scenarios

A scenario shows how one visit to the site plays out. In the user's words (2026-12-24): "A
user visits the site under a circumstance (a page they arrive at and whether or not they are
signed in or are recognized as a previous visitor), what do they see, what action do they
take, what do they see next, etc." Each step names the drawing that shows it and says whether
the website has it yet. The project dashboard (`dashboard/`) reads this file and lets each
scenario be stepped through, back and forward.

What the user ruled when he went over scenarios 1 to 3 (2026-12-24):

- A scenario follows one person through what they do. A tour the site plays for them is not
  that: seeing a dashboard inside the landing tour and a person seeing their own dashboard
  for the first time are different ways of using the page, and parts of different scenarios.
- Every step that belongs is included, drawn or not. A step with no drawing says `not drawn`.
- A step's drawing shows what the person would see, without the mockup's own notes and
  controls above it.
- "Signing in" is what a scenario should look like.
- The list is not meant to be complete. Scenarios are added as they come up, by the user
  suggesting one or asking for ideas.

To fix, from that review. Scenarios 4 to 6 are not yet gone over.

1. "Visiting for the first time" is the landing tour and little else. It may stay first, as
   "a first-time visitor arrives and sees the landing tour", but what a new visitor then does
   (steps 10 to 12, the two doors and their cards) belongs in scenarios of its own, and
   step 13, a stranger at someone's public page, is not part of the tour at all.
2. "Choosing an app to work on", steps 4 to 6: the frame shows the mockup's notes and
   controls above the builder (`ui-04`, `ui-09`). The dashboard's frame
   (`dashboard/page/frame.js`) should show the builder alone. It cuts a mockup down to an
   element it knows as the drawn screen, and these two have none: their notes sit in a
   `.knobs` block, and the builder is the `.hdr` and `#main` after it.
3. Each scenario's opening paragraph states its circumstance in the same form: the page
   arrived at, and signed in, not signed in, or not signed in with an app left in the browser.

Scenarios not yet written. Add ideas here; each becomes a `## ` section when written.

- A new visitor creates an app without signing in.
- A new visitor builds a page from existing apps.
- A stranger arrives at someone's public page.
- A person sees their own dashboard for the first time.

To add a scenario: a `## ` heading, one paragraph giving the circumstance, then a table with
the five columns used below, one row per step.

A script reads the tables, so each column has one form:

- **Drawing** is one mockup and the tag that opens it at the right screen, written
  `` `file.html#tag` ``, or the words `not drawn` where Appendix B says the screen has no drawing.
- **Spec** is the item that rules the step, written "§ 1 item 9".
- **Built** is `built` when the website does what the step says and `planned` when it does not yet.

`scripts/check-scenarios.sh` checks every drawing named here against Appendix B's mockups table.

## Visiting for the first time

A person who is not signed in, with no app kept in the browser, arrives at the site's address.
They are shown an example person's page, one scene at a time, and then a card with two doors.

| Step | What happens | Drawing | Spec | Built |
|---|---|---|---|---|
| Maya's page | The first screen is an example person's public page with three small apps running. One sentence says whose it is, and an arrow at the side waits to be pressed. | `ui-17-tour-owner-header.html#s1` | § 1 item 1 | planned |
| The page, lit | The three apps and her name light up, with no words. | `ui-17-tour-owner-header.html#s2` | § 7 item 1 point 6 | planned |
| Her repo | One app is tied to her own account: each app reads her own data, kept where she owns it. | `ui-17-tour-owner-header.html#s3` | § 7 item 1 point 6 | planned |
| The dashboard | The page turns to its private side: the same apps, now editable, and one more that only she sees. | `ui-17-tour-owner-header.html#s4` | § 7 item 1 point 6 | planned |
| She adds a band | She adds a record. It is saved to her own repo and the page shows it at once. | `ui-17-tour-owner-header.html#s5` | § 7 item 1 point 6 | planned |
| From the library | Three of the apps she made. The fourth came from the app library and runs on her data all the same. | `ui-17-tour-owner-header.html#s6` | § 7 item 1 point 7 | planned |
| How it was made | The builder is shown: every app here was made by answering questions, with no code. | `ui-17-tour-owner-header.html#s7` | § 7 item 1 point 6 | planned |
| Together | Everything lights up at once: her data, her page, her apps. | `ui-17-tour-owner-header.html#s8` | § 7 item 1 point 6 | planned |
| Where to begin | The opening card asks "Where would you like to begin?" and offers two doors, "Build my page from existing apps" and "Create an app". Its fine print has a link for someone who already has a page and one for someone with a saved file. | `ui-17-tour-owner-header.html#s9` | § 1 item 1 | built |
| The app door | "Create an app" opens a card asking "What would you like to build?" | `ui-17-tour-owner-header.html#qtext` | § 1 item 1 | built |
| Sign in, or not | Next opens the sign-in card with "Continue without signing in" beside Sign in. Either way the builder opens. | `ui-17-tour-owner-header.html#qsignapp` | § 1 item 2 | built |
| The page door | "Build my page from existing apps" opens a sign-in card with no way around it, since a page lives in the person's own repo. | `ui-17-tour-owner-header.html#qsignpage` | § 1 item 2 | built |
| Arriving at someone else's page | A stranger who arrives at a person's public page gets no tour. The line at the foot of that page is their door in. | `ui-17-tour-owner-header.html#visitor` | § 7 item 1 | planned |

## Signing in

Signing in happens at the person's own server; the site asks only for a handle. The card comes
up from the opening card's two doors, from the header's Sign in, and at once for a person who
left an app in the browser. The `ui-08` drawings here give the card's words; its look is `ui-17`'s.

| Step | What happens | Drawing | Spec | Built |
|---|---|---|---|---|
| The page door's card | "Sign in to build your page." One box for the handle, a ← and Sign in. The header's Sign in and the fine print's link open this card too. | `ui-17-tour-owner-header.html#qsignpage` | § 1 item 2 | built |
| The app door's card | "Sign in to save your app in your own repo.", with "Continue without signing in" beside Sign in. | `ui-17-tour-owner-header.html#qsignapp` | § 1 item 2 | built |
| Approving at the person's own server | The browser leaves for the person's server, which shows its own approval screen, and then comes back. | not drawn | § 1 item 2 | built |
| A handle that is not found | The card comes back with one sentence under the box and the handle still in it. | `ui-08-landing-tour.html#signin-2` | § 1 item 2 | built |
| Approval refused | The same card with its own sentence. | `ui-08-landing-tour.html#signin-3` | § 1 item 2 | built |
| A return that failed | The same card again, when coming back from the server went wrong. | `ui-08-landing-tour.html#signin-4` | § 1 item 2 | built |
| After the app door: the first question | The builder opens at once, with the first question as a card in the middle of it. | `ui-08-landing-tour.html#framing` | § 1 item 2 | built |
| After the app door: name and kind | Then what the app is called and what kind of app it is. | `ui-08-landing-tour.html#namekind` | § 1 item 2 | built |
| After the header's Sign in: the dashboard | The dashboard opens, and the person opens an app from its tile. | `ui-13-dashboard-modes.html#a4` | § 7 item 1 | built |
| After the page door: the library open | For a new person the dashboard opens ready to arrange, with the app library open. | `ui-15-library.html#b5` | § 7 item 1 point 2 | planned |
| A returning visitor | A person who is not signed in but left an app in this browser sees no opening card. The sign-in card comes up at once over that app, with no ←. | `ui-08-landing-tour.html#signin-back` | § 1 item 2 | built |
| Carrying on without signing in | The builder opens on the app kept in the browser, with no first questions. | `ui-08-landing-tour.html#savedapp` | § 1 item 2 | built |

## Choosing an app to work on

A signed-in person who has made apps before arrives and picks one to carry on with.

| Step | What happens | Drawing | Spec | Built |
|---|---|---|---|---|
| Landing on the dashboard | A signed-in person never sees the opening card: the site's address opens their dashboard. The website today shows the shelf alone, as drawn here for a person whose one app is not finished. | `ui-13-dashboard-modes.html#a4` | § 7 item 1 | built |
| With working apps on the page | Once apps can run on the page, the dashboard opens on them at rest, and the Arrange button brings up the shelf. | `ui-13-dashboard-modes.html#a1` | § 7 item 3 | planned |
| The shelf | New app first, Open a file second, then one tile per app, most recently changed first. | `ui-13-dashboard-modes.html#a2` | § 7 item 6 point 3 | planned |
| Opening an app | A tile, or "Edit in builder" on it, opens the builder on that app at the app's own address. | `ui-04-layout-d.html` | § 7 item 6 | built |
| Back to the dashboard | The arrow at the far left of the builder's header leads back. | `ui-04-layout-d.html` | § 7 item 1 point 3 | built |
| Starting a new app | New app opens the builder on an empty app, and the first questions are asked. | `ui-09-question-cards.html#F1` | § 1 item 15 | built |
| Deleting an app | The × on a tile asks in the tile's place, and the app's name is typed to confirm. | `ui-13-dashboard-modes.html#a6-del` | § 7 item 13 | built |
| An app that cannot be opened | Its tile gives the reason in place, with a way to download it as it is. | not drawn | § 1 item 13 | built |

## Opening an AppSpec file

An AppSpec file is an app's design saved as a file, named after the app and ending
`.appspec.json`. Export makes one, and there are three ways to open one.

| Step | What happens | Drawing | Spec | Built |
|---|---|---|---|---|
| Where the file comes from | Export, in the builder's header menu, downloads the design as a file at any time, with no dialog. | not drawn | § 1 item 9 | built |
| From the opening card | The fine print reads "Saved an app as a file? Open it here." and opens a file picker. | `ui-17-tour-owner-header.html#s9` | § 1 item 9 | built |
| The file's app, then sign in or not | The file's app opens behind the sign-in card, which offers to keep working in this browser or to sign in and save it to a repo. | `ui-08-landing-tour.html#signin-back` | § 1 item 9 | built |
| From the dashboard | For a signed-in person, "Open a file" is the second tile on the shelf. | `ui-13-dashboard-modes.html#a4` | § 1 item 9 | built |
| The builder on the file's app | Signed in, the file opens as a new app in the person's repo and is saved at once. | `ui-04-layout-d.html` | § 1 item 9 | built |
| From the header's menu | "Open a file" sits beside Export in the builder's menu. | not drawn | § 1 item 9 | built |
| Replacing the app kept in the browser | Not signed in, the browser keeps one app, so a file opened from the menu takes its place. A confirm says so and offers "Export first". | not drawn | § 1 item 9 | built |
| A file that will not open | The reason is given in place, and nothing of the app open now changes. | not drawn | § 1 item 13 | built |

## Adding an app to a dashboard

An app reaches the dashboard in two ways: Generate puts an app the person built there, and
arranging places any app from the shelf, their own or one collected from the library.

| Step | What happens | Drawing | Spec | Built |
|---|---|---|---|---|
| The dashboard at rest | Working apps side by side, each in its own pane. | `ui-13-dashboard-modes.html#a1` | § 7 item 3 | planned |
| Arranging | The Arrange button turns the page into the place where arranging is done: each app gets a bar, and a shelf rises holding what is not on the dashboard. An app is placed by dragging its tile up from the shelf. Nothing is saved until Done. | `ui-13-dashboard-modes.html#a2` | § 7 item 6 | planned |
| The public page | The header's switch shows the public page, arranged the same way. An app that needs its owner signed in stays on the shelf, dimmed. | `ui-13-dashboard-modes.html#a2-pub` | § 7 item 6 point 4 | planned |
| A Done that cannot save | Nothing is saved and arranging stays open. A banner says so and offers "Stop without saving". | `ui-31-page-background.html#s5` | § 7 item 6 point 5 | planned |
| One app, not finished | Nothing can run yet, so the dashboard opens already arranging, with the shelf alone. This is what the website shows today. | `ui-13-dashboard-modes.html#a4` | § 7 item 1 point 5 | built |
| Generate builds the app | In the builder, Generate opens a dialog that lists what will happen and runs it step by step. | `ui-27-generate-dialog.html#s1` | § 1 item 11 | built |
| The app is on the dashboard | When the run is done the dialog says the app is on the dashboard and gives its address. The website today gives the address and leaves the dashboard line out. | `ui-27-generate-dialog.html#s2` | § 7 item 6 point 6 | planned |
| The finished card | Back in the builder, the card says the app is on the dashboard, with "Open the dashboard" as its main button. | `ui-28-finished-card.html#s2-dash` | § 1 item 7 | planned |
| An app from the library | A collected app's tile arrives at the front of the shelf, ready to be placed. | `ui-15-library.html#b4` | § 7 item 8 | planned |
| A new person's empty page | Through the page door a new person lands on an empty page, already arranging. | `ui-13-dashboard-modes.html#a5` | § 7 item 1 point 2 | planned |

## Opening and searching the library

The library is the list of apps whose authors chose to list them. It is opened while arranging.
The first version has a search box and no filter: no categories, and one order, newest listed
first (§ 7 item 17 points 2 and 3).

| Step | What happens | Drawing | Spec | Built |
|---|---|---|---|---|
| The way in | The last tile on the shelf reads "Browse the library". | `ui-15-library.html#b1` | § 7 item 8 | planned |
| The library opens | It rises as a second deck above the shelf: a list on the left and the chosen entry beside it, with its picture, what the app will ask for, where it can go, Collect and "Make my own copy". | `ui-15-library.html#b2` | § 7 item 8 | planned |
| What is in it | The list runs newest listed first, with the listing date on each row. The opened entry carries the author's own description. | `ui-22-library-contents.html#s1-plans` | § 7 item 17 | planned |
| Searching | Typing "recipes" narrows the list to two apps, neither of them named for it, with the matched words lit. The box searches names, authors, descriptions and the sentences saying what each app will ask for. | `ui-22-library-contents.html#s2` | § 7 item 17 point 4 | planned |
| Collecting for the first time | The first Collect brings a notice saying that nothing on a person's server is private yet, with Collect and "Not now". | `ui-15-library.html#b3` | § 7 item 8 | planned |
| The collected app | Its tile arrives at the front of the shelf, and the library stays open. | `ui-15-library.html#b4` | § 7 item 8 | planned |
| Permission refused | If the person refuses at their own server, a line under Collect says so and the entry stays open. | `ui-15-library.html#b6` | § 7 item 9 point 4 | planned |
| On a phone | The list fills the screen with the search box at the top, and an entry opens as a full screen with a way back. | `ui-22-library-contents.html#s3` | § 7 item 17 point 6 | planned |
| Listing an app of your own | Listing is chosen in the generate dialog, with one of three choices of picture. | `ui-22-library-contents.html#s4` | § 7 item 17 point 1 | planned |
