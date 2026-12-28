# Scenarios

A scenario shows how one visit to the site plays out. In the user's words (2026-12-24): "A
user visits the site under a circumstance (a page they arrive at and whether or not they are
signed in or are recognized as a previous visitor), what do they see, what action do they
take, what do they see next, etc." Each step names the drawing that shows it and, once the website
has it, a picture of the real screen. The project dashboard (`dashboard/`) reads this file and lets each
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

The user has gone over all eight scenarios below (2026-12-25).

Scenarios not yet written. Add ideas here; each becomes a `## ` section when written.

- A stranger arrives at someone's public page: no tour, and the line at the foot of the page is
  their door in (`ui-17-tour-owner-header.html#visitor`, § 7 item 1).
- A person sees their own dashboard for the first time.
- Making a page public: a person with apps on their dashboard switches to "Public page", turns it
  on, and places apps on it, since it starts empty (§ 7 item 2, § 7 item 7 point 4). "Building a
  page from existing apps" ends at the dashboard, before this.
  An app that needs its owner signed in stays on the shelf, dimmed, and cannot be placed there
  (`ui-21-viewer-mode.html#s3`, § 7 item 6 point 4).
- Listing an app in the library: an author chooses it in the generate dialog, with one of three
  choices of picture (`ui-22-library-contents.html#s4`), and can take the listing down later from
  the app's tile on the shelf (not drawn) (§ 7 item 17 point 1).
- Browsing the library on a phone: the list fills the screen with the search box at the top, and
  an entry opens as a full screen with a way back (`ui-22-library-contents.html#s3`, § 7 item 17
  point 6).

To add a scenario: a `## ` heading, one paragraph, then a table with the five columns used
below, one row per step. The paragraph opens with the circumstance, always in the form "Arrives
at (the page), (signed in, or not signed in, or not signed in with an app left in the browser)."

A script reads the tables, so each column has one form:

- **Drawing** is one mockup and the tag that opens it at the right screen, written
  `` `file.html#tag` ``, or the words `not drawn` where Appendix B says the screen has no drawing.
- **Spec** is the item that rules the step, written "§ 1 item 9".
- **Picture** is the name of a picture of the real site at that step, written `` `two-doors` ``, when
  the website does what the step says; the step then counts as built as long as the picture can be
  taken. It is `planned` when the website does not do it yet, and `no picture` when it does but the
  screen is not the site's own, such as the approval screen of the person's own server.

The pictures are listed in `e2e/shots/shots.ts` in the website repo, and `npm run shots` there takes
them.

`scripts/check-scenarios.sh` checks every drawing named here against Appendix B's mockups table.

## Visiting for the first time

Arrives at the site's address, not signed in. A first-time visitor sees the landing tour: an
example person's page, one scene at a time, and then a card with two doors.

| Step | What happens | Drawing | Spec | Picture |
|---|---|---|---|---|
| Maya's page | The first screen is an example person's public page with three small apps running. One sentence says whose it is, and an arrow at the side waits to be pressed. | `ui-17-tour-owner-header.html#s1` | § 1 item 1 | planned |
| The page, lit | The three apps and her name light up, with no words. | `ui-17-tour-owner-header.html#s2` | § 7 item 1 point 6 | planned |
| Her repo | One app is tied to her own account: each app reads her own data, kept where she owns it. | `ui-17-tour-owner-header.html#s3` | § 7 item 1 point 6 | planned |
| The dashboard | The page turns to its private side: the same apps, now editable, and one more that only she sees. | `ui-17-tour-owner-header.html#s4` | § 7 item 1 point 6 | planned |
| She adds a band | She adds a record. It is saved to her own repo and the page shows it at once. | `ui-17-tour-owner-header.html#s5` | § 7 item 1 point 6 | planned |
| From the library | Three of the apps she made. The fourth came from the app library and runs on her data all the same. | `ui-17-tour-owner-header.html#s6` | § 7 item 1 point 7 | planned |
| How it was made | The builder is shown: every app here was made by answering questions, with no code. | `ui-17-tour-owner-header.html#s7` | § 7 item 1 point 6 | planned |
| Together | Everything lights up at once: her data, her page, her apps. | `ui-17-tour-owner-header.html#s8` | § 7 item 1 point 6 | planned |
| Where to begin | The opening card asks "Where would you like to begin?" and offers two doors, "Build my page from existing apps" and "Create an app". Its fine print has a link for someone who already has a page and one for someone with a saved file. | `ui-17-tour-owner-header.html#s9` | § 1 item 1 | `two-doors` |

## Creating an app without signing in

Arrives at the site's address, not signed in. A new visitor picks "Create an app" and carries
on without an account, the app kept in their browser.

| Step | What happens | Drawing | Spec | Picture |
|---|---|---|---|---|
| The two doors | At the end of the landing tour the opening card asks "Where would you like to begin?" The person picks "Create an app". | `ui-17-tour-owner-header.html#s9` | § 1 item 1 | `two-doors` |
| Saying what to build | A card asks "What would you like to build?" The person writes a sentence and presses Next. | `ui-17-tour-owner-header.html#qtext` | § 1 item 1 | `what-to-build` |
| Passing up the sign-in | The sign-in card says the app can be saved in this browser instead. The person picks "Continue without signing in". | `ui-17-tour-owner-header.html#qsignapp` | § 1 item 2 | `sign-in-app` |
| The builder's tour | The builder opens for the first time, and a tour of it plays over an example grocery app, one part lit at a time. The person steps through it with the arrows or presses "Skip tour". | `ui-23-builder-tour.html#s1` | § 7 item 18 | planned |
| The welcome notice | A notice says that the data types made here are drafts and that data on a personal server is not private yet. The person presses "Got it". | `ui-23-builder-tour.html#after` | § 2 item 11 | planned |
| The first question | The person's own app is on the screen, with the first question as a card in the middle. The drawing shows their sentence already in Answers; the website today adds it only after the next card. | `ui-08-landing-tour.html#framing` | § 1 item 2 | `first-question` |
| Name and kind | The next card asks what the app is called and what kind of app it is. | `ui-08-landing-tour.html#namekind` | § 1 item 2 | `name-and-kind` |
| Answering the rest | The card moves beside the part of the map each question is about, and the map fills in as the person answers. The drawing shows a signed-in person; this one sees Sign in where the handle is, and no way back to a dashboard. | `ui-04-layout-d.html` | § 1 item 4 | `answering` |
| The placeholder name | While they answer, their app gets its first new data type. A notice says it will not be published, since they are not signed in, and that its name is a placeholder. The person presses "Got it" and carries on. | not drawn | § 1 item 11 | `placeholder-name` |
| Nothing left to answer | A card says the app is ready to generate. The person presses Generate. | `ui-28-finished-card.html#s1` | § 1 item 7 | `ready-to-generate` |
| Downloading the app | The generate dialog offers the download alone; putting the app online is grayed out, since it needs a sign-in. Generate downloads the app. | `ui-27-generate-dialog.html#s3-public` | § 1 item 11 | `generate-download-only` |

## Building a page from existing apps

Arrives at the site's address, not signed in. A new visitor picks "Build my page from existing
apps", signs in, and fills their page from the library.

| Step | What happens | Drawing | Spec | Picture |
|---|---|---|---|---|
| The two doors | At the end of the landing tour the opening card asks "Where would you like to begin?" The person picks "Build my page from existing apps". | `ui-17-tour-owner-header.html#s9` | § 1 item 1 | `two-doors` |
| Signing in | The sign-in card has no way around it, since a page lives in the person's own repo. They type their handle and press Sign in. | `ui-17-tour-owner-header.html#qsignpage` | § 1 item 2 | `sign-in-page` |
| Approving at their own server | The browser leaves for the person's server, which shows its own approval screen, and then comes back. | not drawn | § 1 item 2 | no picture |
| The library, already open | Their dashboard opens empty and ready to arrange, with the library open over it. | `ui-15-library.html#b5` | § 7 item 1 point 2 | planned |
| The dashboard's notice | A notice over the shelf says that which apps are on their dashboard, and where, is saved to their repo, and that nothing on their server is private yet. The person presses "Got it". | not drawn | § 7 item 7 point 2 | planned |
| Collecting an app | The person picks an app and presses Collect. The first time, a notice says that nothing on their server is private yet, and they press Collect again. | `ui-15-library.html#b3` | § 7 item 8 | planned |
| Allowing the app | The person's own server opens a small window that lists what the app may do. They press Allow, and the window closes. | not drawn | § 7 item 9 point 3 | planned |
| The app on the shelf | The app's tile arrives at the front of the shelf. | `ui-15-library.html#b4` | § 7 item 8 | planned |
| Placing it | The person drags the tile up onto the page and presses Done. | `ui-13-dashboard-modes.html#a2` | § 7 item 6 | planned |
| The dashboard at rest | The app runs on their dashboard. The drawing shows a person with three. | `ui-13-dashboard-modes.html#a1` | § 7 item 3 | planned |

## Signing in

Arrives at the site's address, not signed in; for the last two steps, not signed in with an app
left in the browser. Signing in happens at the person's own server; the site asks only for a handle. The card comes
up from the opening card's two doors, from the header's Sign in, and at once for a person who
left an app in the browser. The `ui-08` drawings here give the card's words; its look is `ui-17`'s.

| Step | What happens | Drawing | Spec | Picture |
|---|---|---|---|---|
| The page door's card | "Sign in to build your page." One box for the handle, a ← and Sign in. The header's Sign in and the fine print's link open this card too. | `ui-17-tour-owner-header.html#qsignpage` | § 1 item 2 | `sign-in-page` |
| The app door's card | "Sign in to save your app in your own repo.", with "Continue without signing in" beside Sign in. | `ui-17-tour-owner-header.html#qsignapp` | § 1 item 2 | `sign-in-app` |
| Approving at the person's own server | The browser leaves for the person's server, which shows its own approval screen, and then comes back. | not drawn | § 1 item 2 | no picture |
| A handle that is not found | The card comes back with one sentence under the box and the handle still in it. | `ui-08-landing-tour.html#signin-2` | § 1 item 2 | `sign-in-not-found` |
| Approval refused | The same card with its own sentence. | `ui-08-landing-tour.html#signin-3` | § 1 item 2 | `sign-in-refused` |
| A return that failed | The same card again, when coming back from the server went wrong. | `ui-08-landing-tour.html#signin-4` | § 1 item 2 | `sign-in-failed` |
| After the app door: the builder's tour | The builder opens at once, not by way of the dashboard. For a person new to it, a tour of it plays, and the welcome notice follows. | `ui-23-builder-tour.html#s1` | § 7 item 18 | planned |
| After the app door: the first question | The first question comes up as a card in the middle of the builder. | `ui-08-landing-tour.html#framing` | § 1 item 2 | `first-question-signed-in` |
| After the app door: name and kind | Then what the app is called and what kind of app it is. | `ui-08-landing-tour.html#namekind` | § 1 item 2 | `name-and-kind-signed-in` |
| After the header's Sign in: the dashboard | The dashboard opens, and the person opens an app from its tile. | `ui-13-dashboard-modes.html#a4` | § 7 item 1 | `dashboard-one-app` |
| After the page door: the library open | For a new person the dashboard opens ready to arrange, with the app library open and the dashboard's notice over the shelf. | `ui-15-library.html#b5` | § 7 item 1 point 2 | planned |
| A returning visitor | A person who is not signed in but left an app in this browser sees no opening card. The sign-in card comes up at once over that app, with no ←. | `ui-08-landing-tour.html#signin-back` | § 1 item 2 | `sign-in-returning` |
| Carrying on without signing in | The builder opens on the app kept in the browser, with no first questions. | `ui-08-landing-tour.html#savedapp` | § 1 item 2 | `kept-app` |

## Choosing an app to work on

Arrives at the site's address, signed in. The person has made apps before and picks one to
carry on with.

| Step | What happens | Drawing | Spec | Picture |
|---|---|---|---|---|
| Landing on the dashboard | A signed-in person never sees the opening card: the site's address opens their dashboard. The website today shows the shelf alone, as drawn here for a person whose one app is not finished. | `ui-13-dashboard-modes.html#a4` | § 7 item 1 | `dashboard` |
| With working apps on the page | Once apps can run on the page, the dashboard opens on them at rest, and the Arrange button brings up the shelf. | `ui-13-dashboard-modes.html#a1` | § 7 item 3 | planned |
| The shelf | New app first, Open a file second, then one tile per app, most recently changed first. | `ui-13-dashboard-modes.html#a2` | § 7 item 6 point 3 | planned |
| Opening an app | A tile, or "Edit in builder" on it, opens the builder on that app at the app's own address. | `ui-04-layout-d.html` | § 7 item 6 | `builder` |
| Back to the dashboard | The arrow at the far left of the builder's header leads back. | `ui-04-layout-d.html` | § 7 item 1 point 3 | `builder` |
| Starting a new app | New app opens the builder on an empty app, and the first questions are asked. | `ui-09-question-cards.html#F1` | § 1 item 15 | `new-app` |
| Deleting an app | The × on a tile asks in the tile's place, and the app's name is typed to confirm. | `ui-13-dashboard-modes.html#a6-del` | § 7 item 13 | `dashboard-delete` |
| An app that cannot be opened | Its tile gives the reason in place, with a way to download it as it is. | not drawn | § 1 item 13 | `dashboard-app-will-not-open` |

## Opening an AppSpec file

Arrives at the site's address, not signed in; for the two steps that say so, signed in. An
AppSpec file is an app's design saved as a file, named after the app and ending
`.appspec.json`. Export makes one, and there are three ways to open one.

| Step | What happens | Drawing | Spec | Picture |
|---|---|---|---|---|
| Where the file comes from | Export, in the builder's header menu, downloads the design as a file at any time, with no dialog. | not drawn | § 1 item 9 | `builder-menu` |
| From the opening card | The fine print reads "Saved an app as a file? Open it here." and opens a file picker. | `ui-17-tour-owner-header.html#s9` | § 1 item 9 | `two-doors` |
| The file's app, then sign in or not | The file's app opens behind the sign-in card, which offers to keep working in this browser or to sign in and save it to a repo. | `ui-08-landing-tour.html#signin-back` | § 1 item 9 | `file-sign-in` |
| Carrying on without signing in | The builder opens on the file's app, now kept in the browser. The first questions are skipped, since the file answers them. | `ui-08-landing-tour.html#savedapp` | § 1 item 9 | `kept-app` |
| The builder's tour, on a first visit | Before a person new to the builder can work on the app, the tour of the builder plays, and the welcome notice follows it. | `ui-23-builder-tour.html#s1` | § 7 item 18 | planned |
| Signing in instead | The app is saved to the person's repo, and their dashboard opens with it on the shelf. | `ui-13-dashboard-modes.html#a4` | § 1 item 2 | `file-saved-to-repo` |
| The dashboard's notice, on a first visit | The first time the person arranges, a notice over the shelf says that which apps are on their dashboard, and where, is saved to their repo, and that nothing on their server is private yet. The person presses "Got it". | not drawn | § 7 item 7 point 2 | planned |
| From the dashboard | For a signed-in person, "Open a file" is the second tile on the shelf. | `ui-13-dashboard-modes.html#a4` | § 1 item 9 | `dashboard-one-app` |
| The builder on the file's app | Signed in, the file opens as a new app in the person's repo and is saved at once. | `ui-04-layout-d.html` | § 1 item 9 | `file-in-builder` |
| From the header's menu | "Open a file" sits beside Export in the builder's menu. | not drawn | § 1 item 9 | `builder-menu` |
| Replacing the app kept in the browser | Not signed in, the browser keeps one app, so a file opened from the menu takes its place. A confirm says so and offers "Export first". | not drawn | § 1 item 9 | `file-replaces-app` |
| A file that will not open | The reason is given in place, and nothing of the app open now changes. | not drawn | § 1 item 13 | `file-will-not-open` |

## Adding an app to a dashboard

Arrives at the site's address, signed in. The person has one app, not finished. They finish it,
and Generate puts it on their dashboard; later they put back, by arranging, another app of
theirs that they had taken off.

| Step | What happens | Drawing | Spec | Picture |
|---|---|---|---|---|
| One app, not finished | Nothing can run yet, so the dashboard opens already arranging, with the app's tile on the shelf saying what is left. | `ui-13-dashboard-modes.html#a4` | § 7 item 1 point 5 | `dashboard-one-app` |
| The dashboard's notice | The first time the person arranges, a notice over the shelf says that which apps are on their dashboard, and where, is saved to their repo, and that nothing on their server is private yet. The person presses "Got it". | not drawn | § 7 item 7 point 2 | planned |
| Finishing it | The person presses "Continue in builder" on the tile and answers what is left, and a card says the app is ready to generate. They press Generate. | `ui-28-finished-card.html#s1` | § 1 item 7 | `ready-to-generate-signed-in` |
| What will happen | A dialog asks for a description and an author, and lists what will happen. The person presses Generate to start. | `ui-22-library-contents.html#s4` | § 1 item 11 | `generate-what-will-happen` |
| The app is built | The list becomes steps, run one at a time. | `ui-27-generate-dialog.html#s1` | § 1 item 11 | `generate-running` |
| Allowing the app | One step waits for a press. Its button opens a small window from the person's own server, which lists what the app may do. They press Allow, and the run goes on. The drawing shows the step waiting; the window is the server's own. | `ui-27-generate-dialog.html#s1-m3` | § 1 item 11 | planned |
| The app is on the dashboard | When the run is done the dialog says the app is on the dashboard and gives its address. The website today gives the address and leaves the dashboard line out. | `ui-27-generate-dialog.html#s2` | § 7 item 6 point 6 | planned |
| The finished card | Back in the builder, the card says the app is on the dashboard and gives its address. The person presses "Open the dashboard". | `ui-28-finished-card.html#s2-addr` | § 1 item 7 | planned |
| The app at work | The dashboard opens with the app running on it, and the rest of the page bare. | `ui-13-dashboard-modes.html#a3` | § 7 item 1 point 5 | planned |
| Arranging | Later the person has built a second app and taken it off the dashboard, so it waits on the shelf. They press Arrange. Each app on the page gets a bar, and the shelf rises holding what is not on the dashboard. The drawing shows a person with more apps. | `ui-13-dashboard-modes.html#a2` | § 7 item 6 | planned |
| Placing the other app | They drag its tile up onto the page and press Done, and both apps run there. The drawing shows three. | `ui-13-dashboard-modes.html#a1` | § 7 item 6 | planned |
| A Done that cannot save | Nothing is saved and arranging stays open. A banner says so and offers "Stop without saving". | `ui-31-page-background.html#s5` | § 7 item 6 point 5 | planned |

## Opening and searching the library

Arrives at the site's address, signed in, with apps on their dashboard. The person has arranged
before and has collected nothing yet.
The library is the list of apps whose authors chose to list them, and it is opened while
arranging.
The first version has a search box and no filter: no categories, and one order, newest listed
first (§ 7 item 17 points 2 and 3).

| Step | What happens | Drawing | Spec | Picture |
|---|---|---|---|---|
| Arranging | The dashboard opens with the person's apps running. They press Arrange, and the shelf rises. | `ui-13-dashboard-modes.html#a2` | § 7 item 6 | planned |
| The way in | The last tile on the shelf reads "Browse the library". | `ui-15-library.html#b1` | § 7 item 8 | planned |
| The library opens | It rises as a second deck above the shelf: a list on the left and the chosen entry beside it, with its picture, what the app will ask for, where it can go, Collect and "Make my own copy". | `ui-15-library.html#b2` | § 7 item 8 | planned |
| What is in it | The list runs newest listed first, with the listing date on each row. The opened entry carries the author's own description. | `ui-22-library-contents.html#s1-plans` | § 7 item 17 | planned |
| Searching | Typing "recipes" narrows the list to two apps, neither of them named for it, with the matched words lit. The box searches names, authors, descriptions and the sentences saying what each app will ask for. | `ui-22-library-contents.html#s2` | § 7 item 17 point 4 | planned |
| Collecting for the first time | The first Collect brings a notice saying that nothing on a person's server is private yet, with Collect and "Not now". | `ui-15-library.html#b3` | § 7 item 8 | planned |
| Allowing the app | The person's own server opens a small window that lists what the app may do. They press Allow, and the window closes. | not drawn | § 7 item 9 point 3 | planned |
| Permission refused | If the person refuses at their own server, a line under Collect says so and the entry stays open. | `ui-15-library.html#b6` | § 7 item 9 point 4 | planned |
| The collected app | Its tile arrives at the front of the shelf, and the library stays open. | `ui-15-library.html#b4` | § 7 item 8 | planned |
| Placing it | The person drags the tile onto their dashboard and presses Done, and the app runs there with the others. | `ui-13-dashboard-modes.html#a1` | § 7 item 6 | planned |
