# Build log: design calls made while building the website

Each entry gives the call, why it was made, and what was passed over. Entries 1 to 58 are
calls I made on my own during the deploy experiment (2026-11-28 to 2026-12-03), all open to
the user's review. From 2026-12-03 the user rules on design calls, as in the rest of this
repo. Newest last.

## 1. The view layout tree (roadmap C9 and C10), 2026-11-28

The call: a view keeps `componentIds` as it is, the components on the view in stacking
order. It gains an optional `layout` with three trees, `desktop`, `tablet` and `mobile`, one
per screen mode, stored whole. A tree is a list of rows. A row is a list of columns. A column
has an optional `width`, a relative weight that defaults to 1, and holds either one
`componentId`, more rows, or nothing (an empty slot). When `layout` is absent, all three modes
are the stack in `componentIds` order. The validator checks that each tree's components are
exactly the view's `componentIds`, each one once.

Why:

- The dialog path never asks about layout (C9 point 3, ruled), so it leaves `layout` absent
  and no fixture, replay or engine template changes. The manual workflow (stage 2) is the
  first writer.
- Three whole trees, not one plus differences, because the three start identical (§ 6 item 14) and are edited separately. Whole trees are simpler to read, check and generate from.
- Width as a weight stays neutral about CSS grid or flexbox, as C9 point 1 asks.

Passed over: replacing `componentIds` with the tree (it breaks every fixture and replay);
one tree plus per-mode differences (smaller, but harder to read and generate from).

Default breakpoints, for the preview toggle and the generated apps alike so the preview is
honest: mobile below 640px, tablet 640 to 1023px, desktop 1024px and up. 1024 matches the
wizard's own line (§ 7 item 19). 640 keeps every personal-page pane (220 to 460px) in mobile.

## 2. A question's run of cards is described by the engine, 2026-11-28

The call: every template gives its question a `run`, a small step function the UI calls with
the answers given so far on this question's cards. It returns either the next card (its words,
its controls from a fixed set of kinds, what each choice settles) or the finished answer to send
to the engine. The UI draws whatever card comes back and keeps a stack for Back within the run.
A run may finish with no card at all, which is how a question stays silent.

Why: § 1 item 15 makes a question a run of small cards with the engine taking the whole answer
once, and § 3 item 2 keeps every word in the engine. Today's `AskedQuestion` has one prompt
and one choice list, so the UI would otherwise have to know each template's steps and repeat
the engine's conditions. A step function keeps the steps, words and conditions beside the
template, where unit tests and the headless driver reach them too.

Passed over: the UI knowing each template's run (words and engine conditions in the UI); a
fixed declarative list of steps with conditions as data (cannot express second lines that
follow an earlier card without a small language of its own).

## 3. Cards with no drawing get their words and look from the ruled patterns, 2026-11-28

The call: the cards § 1 item 15 and ui-09 never drew (T7, T8, the four T9 follow-ups, T13,
T14, T15, T16's undrawn parts, T17, T18, T11, T12's undrawn parts, T20, T10) are built
without a new mockup first, from the nearest ruled card: the same small card, the same kinds of
control, plain words in the voice of scenarios D to K. Each card's words are listed in this
log when its task lands, for review.

Passed over: drawing a mockup scenario per card and ruling it first (§ 5 item 7 point 3), the
normal practice, too slow for this experiment.

## 4. Two questions stay silent in the common case, 2026-11-28

The call, through entry 2's runs:

- T15 (grouping requirements into components) asks nothing when the requirement is not a
  person's input feeding a read, the common case the flow already names (wizard-flow T15). Its
  run answers one component per requirement, named from the requirement's words.
- T20 (pages) asks once, at the first component, with "one page holding everything" pre-filled
  and its name editable. Later components join that page silently. Splitting pages is the
  manual workflow's (stage 2).

Passed over: changing the engine's triggers, which would change every replay; asking every
time, as the engine does today, which the flow says a person should not meet.

## 5. When the finished card shows, 2026-11-28

The call: when no question is left, the document has no holes, and the generation gate would
find nothing (a requirement with no component, a component on no page, a page nothing links
to). The engine gains a way to report the gate's items without arming the gate.

In stage 1 the card shows its heading and sentence as ui-28 scene 1 draws them, with Close.
Back, "Change something" and Generate join it in the stages that build what they do.

## 6. Lookups carried, with three findings, 2026-11-28

- Lexicon Garden's old suggestion address is gone (410). The carried code uses its current
  one, `/xrpc/garden.lexicon.suggest`. Lexicon Garden now allows cross-origin calls, so the
  proxy § 2 item 4 rests on may not be needed; it is carried as ruled.
- LexiStats' newest data is from 2026-03-29, so "browse popular" ranks on stale numbers.
- Mapping a published lexicon's fields to the wizard's field kinds (for T12's field pick):
  a date-and-time becomes date; a string with suggested values becomes text; a record link
  becomes text; links to other records, lists of plain strings, unions, nested objects and
  bytes are left unmapped and listed. Primitive Inlay components are left out of the list, as
  the old picker did.

## 7. Words and looks chosen in the T0–T6 cards, 2026-11-28

- T4's card: title "Wording a requirement", counter "Verb and object".
- The whose-records card: counter "Whose records", prompt "Whose records does “<requirement>”
  show?"; its choices are ui-09 scenario A step 1's.
- T6 leaves "Something already out on the network" out until its search card is built. With
  no data types yet, "Something new" stands alone with no "Or" header.
- A data type's second line on T6: "record · N fields", or "<nsid> · published".
- Requirement lines: write, read, show, and "use" for something done on the screen; "from
  answers 1 and 3" when several answers lead to one requirement. Answer lines: ui-04's two,
  plus "answer · kept as a note".
- The pieces card: the box refills with the sentence after each Add; an added piece cannot be
  removed yet; after Both, the kind list puts "it shows saved information" first, following the
  ruling's words where the mockup draws the reverse.
- A way out on its own is a dashed row you pick, then Next, as in a list.
- Back shows from a run's second card; a refused answer leaves the card as it was, with no
  message, until the failure strip (stage 2).
- Replay 09's answer that only linked to an existing requirement is now refused, as the
  break-down rule says; its script keeps that answer as a note instead.

## 8. Tests start from a saved state handed to the page, 2026-11-28

A test hands the page a saved engine snapshot before it loads, and the page resumes from it.
§ 5 item 8 asks for saved states and § 5 item 9 forbids a test mode. The resume is the one
opening a saved file will use (stage 2), so the only test-specific piece is the handing-over
in the test helper. States are made by `npm run states` from answer lists, through the real
engine.

## 9. Data type cards (T7, T8, T9 and follow-ups, T14, T17, T18), 2026-11-28

- Titles: "A new data type" (T7, T8), "Adding a field to <type>" (T9 and follow-ups),
  "Working together on records", "Where records come from", "Reviewing changed records".
- T7: "Is this a thing the app keeps several of, or just one?" — "Several" / "Just one".
  T8: "What is one of these called?", line "Name", the name-in-use sentence under it.
- T9 counters name the step, not "1 of 4", since the number of cards depends on the kind.
  "No more fields" shows once the type has a field.
- T9-enum: "What values can “<field>” take?"; the removal-value card only when the type is
  worked on together, with a dashed "None of them".
- T9-media: "Uploaded into the app" / "A link to it"; file kinds and size limit not asked.
- T9-object: one card, a row per sub-field (name, kind, required). A sub-field cannot yet be
  one of a fixed set of values.
- T14: "Yes, they work on the same ones" / "No, each person's stay separate".
- T17: "The person adds them" / "Copied in from an outside source" / "Made by a generator" /
  "Picked from other people's", then up to five follow-up cards.
- T18: the flow's two descriptions pre-filled, then five names pre-filled.
- The map: "App user's repo (PDS)" always drawn and holding every type the app writes; a type
  only read sits in "Network (<authority>)". Type card lines "record · N fields" (counting
  the wizard's own id), "<nsid> · read only" or "· published"; warning lines "working together:
  not chosen yet", "where records come from: not chosen yet".

## 10. Component cards (T15, T12, T11) and the map's components and arrows, 2026-11-28

- T15 silent: one component per requirement, named with the requirement's words, first letter
  capitalized, " 2" added on a clash. Its one card, "Forming components": "Is “X” part of “Y”,
  or a piece of its own?" — "One component" / "Two linked components".
- T12: scenario B's tiles, then "Written content" (only with no saved data) and a dashed
  "Something not covered yet". Every pick ends on a fit check, "That fits" / "Change it".
  Checklist, merged list, written content and open component each get their own card.
- T11, "Connecting components": "When someone selects an item in “X”, what happens?" —
  "Open a page for the item" (named "<Type> details") / "Nothing"; and "When someone sets
  “X”, which component does it change?"
- Tile pictures for the kinds ui-04 did not draw: checklist, detail, table, menu, text,
  forward/back, direct, written content, open (dashed box), no look yet (dashed frame).
- Arrows: a write is labeled "write", matching the requirement lines (ui-04 says "create");
  a read "list" or "get".
- Not yet: the lexicon field pick (the run cannot reach the fetched lexicon), T15's join and
  wire choices, a component's own inputs, picking an existing page as the detail page.

## 11. Read cards (T13, T16), 2026-11-28

- Counters name the step (Who answers, What it returns, Inputs, Sort, Counts, Scope, Follow,
  Name, Worked out from …). The last card's button is "Done".
- Scope generalizes scenario A: "Keep only records that match one of this person's own
  collections?" with generated rows.
- Sort lists date fields first, so the default is newest first.
- On the map a read is a line on its type's card, "read by “<requirement>” · from everyone on
  the network" (or an outside service, a set of people, worked out). A type only read sits in
  "Gathered from the network" or a box named for the outside service.
- The engine keeps which reads are worked out from other data in its session, needed to tell
  them from network reads.
- Not yet: a contract served by a published service, a scope on an outside service's read,
  several changes in one revisit.

## 12. Pages, menu, layout and the finished card, 2026-11-28

- T20, "Pages": "Your app has one page holding everything. What is it called?", pre-filled
  "Home"; later components join it silently; a menu sits silently at the top of each page.
- T10: the proposed menu as a list to rename and reorder; "No menu"; once a menu exists,
  "Leave the menu as it was" and "Remove the menu". Silent, declining, while there are fewer
  than two pages to link.
- The views lane: "App Preview", page tabs, a device toggle (tablet by default), one
  full-width row per component. The selected device is accent-colored; the mockup's gray
  failed the contrast check.
- The layout tree (entry 1) is in the types and validator. Proposed schema wording, not yet in
  `schema/v0.md`: `layout` optional, three trees of rows and columns, with three rules: all
  three trees present; each holds exactly the view's components once; a column holds one
  component or more rows, not both, and its width is above 0.
- Gate items: "Nothing in the app is built for this requirement yet.", "This component is
  not on any page yet.", "Nothing leads to this page yet."
- Firefox: an accessibility query on the lane after the finished card closes crashed the next
  scan. The test works around it, but whether a real screen reader could hit it is unknown.

## 13. Adopting a published type (T6's network choice), 2026-11-28

- Back in T6 as "Something already out on the network", "find a published kind and use it".
- Two wide cards beside Data: the search (ui-09 C's words: "Find the published type.",
  Search / Browse popular / "Or type its address directly"), then a preview with the type's
  numbers, a table of its fields, and its name in this app pre-filled, "Adopt this type".
- Counters "Find it · 2 of 3" and "Adopt it · 3 of 3" after a first card counted "Saved
  information"; the mix may want a look.
- The proposed name is the address's last segment as is ("recipe", "listItem"), not
  capitalized; the mockup shows "Profile".
- Failures show in the card with a sentence and Retry: "Couldn't reach the lexicon index",
  "Couldn't reach the statistics service", "Couldn't get this type's fields".
- Field kinds in the preview in plain words; a field with no matching kind shows as "not
  usable here (<lexicon type>)".
- Lexicon Garden's suggestions carry no description or numbers unless LexiStats lists the
  type too, so most search rows show only an address.

## 14. Integration: the detail page and the field pick, 2026-11-28

- A detail page made by "Open a page for the item" gets a detail component for the item's
  type, named as the page, made and placed without asking. Nothing ruled what the page holds;
  the flow and decisions.md (2026-05-27) call it the type's detail view.
- An adopted type's published definition is kept in the engine's session when it is adopted,
  so T12 can ask which of its fields a component uses: a card "Its fields", one field at a
  time, then "No more fields". The words are mine.
- Firefox page crashes seen in tests are the test tools (Playwright's Firefox with axe), not
  the wizard: reproduced on a bare page.
- The views lane lists pages in the order they were made, so a detail page made early can
  come before Home.

## 15. Inlay components on T12, 2026-11-28

- The composite's definition travels in the T12 answer as a list of slots, each taking one
  component, an ordered list of components, or a value. The engine keeps it in its session,
  not in the document, and checks slot names against it.
- How a published Inlay record declares its slots is my reading, not a ruling: each prop the
  template binds, other than the view prop, is a slot. Real Inlay declares props in a lexicon
  at the component's name, which is not fetched yet.
- Cards: "An Inlay component" on the realization card; "Which Inlay component should show
  “X”?" with "Made to show <nsid>" first and "Others" behind "Show incompatible"; the slots
  card in scenario B's words; the confirm says when a pick does not claim to show the type.
- None of today's 20 published components has a slot, so the slots card is tested by unit
  tests only.

## Stage 1 status, 2026-11-28

Every question has a card, and two whole apps (a grocery list, a recipe box that adopts a
published type and reads from the network) walk from the first question to the finished card
by keys alone in three browsers. Checks: 867 unit tests, 273 browser tests.

Seen in screenshots, for later: a data type's field and read lines sit outside its box on the
map; an open card can cover the components column.

## 16. Stage 2's open calls, 2026-11-28

Taken from `notes/stage2-inventory.md` part 4 (c), gap numbers in brackets.

- Opening a file [1]. Export stays the document alone (§ 1 item 9). When a file is opened,
  the engine reads what the document already settles as answered: a type with no origin was
  added by hand, a requirement with no data took "Nothing else", a read with no set reads only
  the person's own records, a page with no menu declined one. Only real holes come back as
  questions, so a finished file opens finished. Passed over: putting the session record in the
  export (breaks the ruling), or asking everything again (a finished file would open full of
  questions).
- Layout trees [2]. Entry 1's rule stays: each size's tree holds every component of the view
  once. With the lock off, a person moves and resizes within one size; adding or removing a
  component always changes all three sizes. Passed over: letting a size leave a component
  out (a hidden-at-this-size rule nobody has ruled).
- Adding by hand [3]. Requirement: a sentence and the kind dropdown from the pieces card
  (scenario I); the engine records a hand-made answer holding the same sentence, so the
  answer link stays. Component: a name, then T12's realization card. Data type: T8's name card,
  then T9's field cards. Page: a name only.
- Editing a component or page [4]: rename in place, the same inline form as a requirement's
  text; a component's look by opening T12's realization card again.
- Fix lines [5]: one per incomplete record, in the voice of ui-02's five; T19's card words are
  the worker's, logged.
- Skip on T1 [6]: not refused by the engine. The ruling names three questions; T1's card
  simply shows no Skip.
- Back [7] steps over a question that ran silent; it was never on screen.
- Header [8]: "Untitled app" until T1's name; the ☰ menu holds Export, Open a file, Edit as
  text and the workflow switch. Before stage 4, Generate opens the incomplete list when
  anything is incomplete, and otherwise downloads the AppSpec with the line "Making app files
  comes in a later version."
- Edit as text [9]: a panel over the map with the document's JSON and an Apply button; Apply
  goes through the engine's door. Text that is not JSON shows one sentence under the box and
  Apply stays off.
- Version [10]: a field of the saved record, `version: 1`. The document's `appspec` stays the
  schema's own number.
- Private switch [11]: left off the data type's form until the schema has a field for it.
- Gaps 12 to 16 (file name, replace sentence, out-of-loop controls, Retry on a refused answer,
  phone width of the form, modal and panel, T15 and T11 words): the worker chooses, logged.

## 17. The engine's door, deletion and the incomplete list (task A), 2026-11-28

- Deleting a data type or a read also takes its id off the requirements attached to it, so
  § 3 item 3's example can happen: a requirement left with no data is asked for its data again.
  Components keep their reference to it, which then shows as dangling.
- Deleting a component takes it off every page's list; in a page with a layout its column
  stays as an empty slot.
- What an edit forgets: rewording a requirement forgets nothing; changing its kind asks its
  wording and data again (T4, T5, T6). A data type keeps where its records come from (T17)
  unless the origin changed. Renaming a component or page forgets nothing. Changing what a
  component shows asks the detail-page question again (T11). A requirement written by hand
  counts as worded, a type with no origin as added by hand.
- Opening a document alone treats T3, T4, T5, T10, T11 and T17 as answered. T6 still asks for
  a requirement with no data: that is a real hole. This narrows entry 16's "Nothing else"
  example; a finished document still opens finished, since a finished one has no such hole.
- A navigation component left with no pages is removed whole, whatever its kind; the flow
  names only a menu.
- New fix lines and sentences in ui-02's voice (`wizard:src/engine/incomplete.ts`, `WORDS`),
  and T19's new choices: "fix it by hand", "decide now", "leave it as a note", "remove it".
- A field that is gone is accepted in a working document's sort, filter or starting value
  (validator rules 61, 63, 66), so "Save anyway" (decisions 2026-11-23) can keep one; the
  finished AppSpec still refuses it.
- Owed to the design notes: the door, resync and forgetting table in wizard-flow's "Two
  layers"; T19's new entries; the opening rule; schema § Validity's gone-field line.

Skip and the saved record (task B) took their words from entry 16 plus these, mine: the
refusals "This question finishes the answer about whose records are shown, so it cannot be
skipped; go back to change that answer." (T13, T16) and "…the answer that keeps the two pieces
separate…" (T11); "This app was saved by a newer version of the builder, which this one
cannot open."; and the malformed-file sentences in `wizard:src/engine/record.ts`. T6 has no
"skip" choice any more; the one skip step replaces it.

## 18. Stage-1 leftovers (task D), 2026-11-28

- A data type's card on the map is one box holding its name, line, fields, reads and
  warnings; ui-04 draws the fields under the card, not inside it. Arrows meet the box's side.
- A wide card that fits beside its region on neither side narrows to the roomier side, down
  to 340px; it covers the item only when even that does not fit (phone width). A card beside
  the views still covers the Components column, which § 1 item 5 allows for a neighbor.
- T15's card for a requirement arriving after a component exists, shown in two cases only
  (my reading of DQ-53 and DQ-62): the other half of an input-and-read pair is already a
  component, or a change to saved records arrives after a list of that type was made. Title
  "Forming components", counter "Where it goes", "Where does “<requirement>” belong?";
  "A component of its own"; under "Or keep it separate and connect it", "Its own component,
  set by “<control>”" or "Its own component, changing another"; under "Or make it part of a
  component you have", "Part of “<component>”" / "you choose its look again".
- T11: under "Or open a page you already have", each page that already shows one item of the
  list's type in full, except a page the list is on. Picking one links to it, no name card.

## 19. Back, Skip, pause, the header and notices (task C), 2026-11-28

- Back reloads the engine as it was before the last step and shows that card with its answer.
  Any edit or deletion empties the Back list.
- The card's bottom row: Back, Skip for now, Next; Pause and Exit to manual as links under it.
  A refused step keeps the card and its answer, adds the failure strip, and Next becomes
  Retry, which sends what the card holds now (gap 14).
- The finished card: Back, Change something (to manual), Generate, Close (pauses).
- Pausing hides the card without clearing it; Resume brings back the same card, half-typed
  text included. The header can't be reached while a card is open.
- Header: the app name ("Untitled app" until T1), "workflow: dialog / paused / manual" with
  Resume or the switch beside it, a ☰ menu named "Menu"; "Switch to manual workflow"; the
  tooltip "Let the wizard pick up from the app as it stands".
- Banners under the header. Error: "Reloading starts over with an empty app; saving comes in
  a later version." (in place of ui-11's "saved a moment ago", since nothing saves yet).
  Offline: "Searches for published data types and components wait until the connection is
  back."
- Export file name: the app's name in lower case joined by hyphens, plus `.appspec.json`
  (gap 12). Generate stays fixed in the bottom-right corner as ui-04 draws it.
- A question that ran silent and is refused has no card, so its refusal shows as the error
  banner.

## 20. Changing and deleting (task E), 2026-11-28

- Selecting works whenever no card is open (paused or manual): a click or Enter selects an
  answer, requirement, data type, tile or page tab, lights what it came from and what came
  from it, and draws trace lines; Esc clears.
- A selected answer or requirement shows "Change"; a component "Rename" and "Change its look"
  (T12's realization card again); a page "Rename". Form labels "Answer", "Requirement",
  "Kind", "Name"; buttons "Save", "Cancel"; an empty box turns Save off with no sentence.
- The kind dropdown uses the pieces card's three ruled phrases, plus mine for the write kind:
  "the person does it, and it is saved".
- The data type form follows ui-30 without the Private switch. Save asks the engine first:
  "Save anyway" / "Go back" when a list is sorted by a removed field.
- The × on every item but the first answer, one × at the shown page tab's corner; its confirm
  sits under the item, Keep focused.
- After a change in the paused dialog, the kept card is dropped: Resume shows whatever the
  engine asks next.
- Left for later: the ×, hover text and form at phone width; a × on the rows inside the page
  preview; a link field reopens as "Text", as T9 stores it.

## 21. Export and Open a file (task H), 2026-11-28

- Export downloads the working document alone, any time, no dialog; `untitled-app.appspec.json`
  while the app has no name.
- Open a file with an app in progress (one with a name, an answer or a requirement) first
  asks under the header: "Open a file in place of this app?" / "The file's app replaces the
  one open now, which is not kept anywhere else. Export it first to keep a copy." with
  "Export first", "Choose a file", "Cancel".
- A file holding a saved record (with `version` or `bookkeeping`) opens as one; anything else
  opens as a document alone. A refused file: "This file couldn't be opened" / "Your app is
  just as it was.", up to three reasons, "Choose another file", "Close". Reasons the engine
  never sees: "This file is not an AppSpec: its text is not JSON.", "This file holds JSON,
  but not an AppSpec.", "This file's AppSpec is damaged, so the builder cannot read it.",
  "The browser could not read this file."
- Exporting partway loses the question in progress, since the export holds no bookkeeping:
  the file reopens on the first real hole (entry 17), not where the person stopped.
- Owed to the engine: a document whose lists are not lists passes the check and crashes the
  opening (caught as "damaged" for now); `appspec: "1"` gets the check's sentence, not a
  "newer version" one.

## 22. The incomplete list, T19's card and Edit as text (task G), 2026-11-28

- The list follows ui-02; "Continue in dialog workflow" arms the generation gate. "go to it"
  and T19's "Fix it by hand" select the item (a data type opens its form). Marks cover every
  case in the list; a read or method is marked on its type's card, a page on its tab.
- Generate shows "N things still incomplete" beside it ("1 thing still incomplete"), with
  ui-02's title on the dimmed button. A group "The app" holds records about the whole app.
- T19: one card per gate item, beside it, title "Before generating", counter "N left", the
  list's sentence plus "What should happen?". Rows, Remove always last: "Build it", "It’s
  already covered", "Place it on a page", "Link it from the menu", "Remove the page", "Fix it
  by hand", "Decide now", "Leave it as a note", "Stop using that field", "Remove what is
  gone", "Remove it", each with a second line (`wizard:src/templates/incomplete-words.ts`).
- Edit as text: "Your app’s AppSpec document. Change it here and apply it as a whole.";
  beside Apply, "Apply replaces your app with this text. Change it only if you are sure what
  each change will do."; not JSON: "This text isn’t JSON, so it can’t be applied; look for a
  missing comma, quote or bracket."; refused: "The wizard couldn’t apply this text" /
  "Nothing has changed in your app. Correct the text and apply it again.", each reason with
  its path.
- ui-02's hint says the dialog "picks up at the first of these"; it picks up in the engine's
  own order, which can differ.
- One Firefox scan (list → manual → list → Continue in dialog) crashes the page every time,
  even alone; skipped in Firefox only. Not the usual pattern; worth a look in integration.

## 23. Adding by hand and layout editing (task F), 2026-11-28

- The add forms for a data type and a component carry a "For" dropdown naming a requirement;
  a component takes that requirement's data with it. Without it, nothing built by hand could
  be complete, since no hand-drawn data link is accepted. "no requirement yet" when none.
- Adding a data type does not ask several-or-one (T7); it's set on the type's form.
- The add forms always show in manual. Enter on a tile picks it up (ui-29); Space selects it.
- Moves: a component moved out of a full-width row takes the row with it; out of a row with
  columns, its slot stays empty. A component added to a page lands where dropped at the shown
  size, and in a new bottom row at sizes outside the lock band. The slot × takes the slot's
  components off the page at every size.
- The engine now tidies layouts after a question writes the document; combining two
  components puts the group in the earlier one's place.
- Out-of-loop controls (gap 13): "Tell the wizard something new", "Ask the wizard again" with
  "About" (more fields for a type / what a read shows), "Combine with…", "Combine two
  components", "Combine". Also "Add data type", "Add component", "For", "Drop it on a marked
  place.", the lock band's edge names and "Locked: …" (`wizard:src/ui/layout/words.ts`,
  `wizard:src/ui/adding-words.ts`).
- Not built: editing column widths (nothing draws a control). Taps and mouse drag work but
  only keys are tested.

## 24. Cleanup (task K), 2026-11-28

- The engine's check refuses a document whose lists are not lists, top-level and nested:
  "The document: its components must be a list.", "<item>: its <key> must be a list."
- A document with a newer `appspec` number: "This app was made by a newer version of the
  builder, which this one cannot open." ("made", since an export is not a saved record).
- A gone field is now accepted everywhere a field is named in a working document (an input's
  type, a read's people from a field, a follow and its reverse link, its repeat check, a
  checklist's two fields), extending entry 17 and ui-spec § 3 item 3's three named cases.
  Each gets a sentence and fix line in the incomplete list ("It takes its choices from “%”,
  a field that is gone." / "Choose another field to take its choices from.", and so on in
  `wizard:src/engine/incomplete.ts`). The Generate list offers "Stop using that field" only
  for the repeat check; the others offer only "Fix it by hand".
- The Firefox crash in the incomplete-list test is Playwright's Firefox: reading a dialog's
  `ariaLabelledByElements` after Playwright has worked out its name kills the page process.
  Reproduced on a bare page; the skip stays with that evidence.
- Owed to `schema/v0.md` § Validity: lists are lists; the newer-appspec record; the gone-field
  line widened to every slot that names a field.

## 25. The phone layout (task P), 2026-11-28

- Below 1024px the workspace is an accordion of three panels, Answers, Requirements and App
  diagram, one open at a time as in the old builder, each head showing its count. A card opens
  its panel and sits at its top, full width, with no pointer; the two opening questions and
  the finished card sit above the accordion. While a card is open the other heads are out of
  reach, so answers and requirements can't be looked at then.
- The diagram stacks: data containers side by side, tiles three to a row, previews at the
  panel's width (not scaled pictures), trace lines hidden; the view toggle starts at mobile.
- ui-26 phone B: tapping a slot shows its × and "+ row". The item × stays always shown on a
  touch screen (task E's choice); ui-26 rules only the slot's buttons.
- Undrawn looks: the header stays on top with ☰ fixed top-right and the workflow pill
  wrapping; Generate is a full-width bar along the bottom; banners put their button under the
  sentence; hover text shows in a strip above Generate; the data type form opens under its
  type with the page scrolling (no inner scroll box); the incomplete list and text panel are
  unchanged (they already fit); a tapped slot gets an accent border.
- Not built: § 7 item 19's folding of the text column into a rail above 1024px.

## 26. Integration and two engine fixes, 2026-11-29

- T19's "remove it" goes through the engine's normal deletion, so the item's questions are
  forgotten. A gone field in a merged list's `renderBy` is accepted in a working document:
  "It merges its data types by “%”, a field that is gone." / "Choose another field to merge
  them by." Between 1024px and 1279px the App Preview takes its own row below data and
  components.
- The data question no longer loops when two requirements lose their data at once: a waiting
  T7 or T8 holds every T6, so the type being drafted is finished first and the second
  requirement can then pick it.
- An id that left the document in this session is never made again (`retiredIds` in the
  session, saved only when not empty). An id the person types can still reuse a deleted one.

## 27. Two fixes after the user's first look, 2026-11-29

- Found by the user: skipping the first "one thing" card left an empty screen with no way
  back. Now, whenever the dialog has no question left and the app isn't finished, the builder
  pauses (Resume in the header) and opens the incomplete list. The empty app's record keeps
  its ruled sentence (schema/v0.md: "The app has no answers yet."); its fix line is mine:
  "Tell the wizard one thing a person should be able to do in it.", and its "go to it →"
  brings back the "one thing" card. "Continue in dialog workflow" does the same when the
  Generate check has nothing to ask. Resume opens the card, or the list again.
- Found by the user: "about a item". Every card that puts "a" before a name now picks "a" or
  "an" by the name's first sound (`wizard:src/engine/names.ts`, `article`).

## 28. One component or one each (ruled by the user), 2026-11-29

- Found by the user: "add an item" and "check an item" on the same data type each got their
  own component with no question, which was confusing. Ruled by the user: when components are
  formed and two or more of the requirements being formed use the same data type, the wizard
  asks once whether they share one component or get one each. One each stays the default.
  The input-drives-a-list question and the late-arrival question keep their own cards.
- Also found: component questions came in reverse of the order the answers were entered, a
  side effect of finishing one answer's questions before another's. Fixed to ask in the order
  entered.

## 29. The shared-component card, 2026-11-29

- Built per entry 28. Asked at the first of two or more requirements, not yet in a component,
  that use a data type no component binds yet. Not asked for an input-and-read pair, nor for
  a change to saved records after a read of its type exists (the late-arrival card asks
  that).
- Words (mine): title "Forming components", counter "One or two"; "Should “add an item” and
  “check an item” share one component?"; "Both use Item, so they can be one piece or two.";
  "One each" (first, the default) / "each gets its own piece; they can sit on the same page";
  "One component for both" / "they show as one piece, and you choose its look once". Three or
  more: "“a”, “b” and “c”", "All three use Item", "for all three".
- A shared component is named from a read's words if one is a read, otherwise the data
  type's name. T12 offers its full menu; a checklist can bind "add an item" and "check an
  item". Whether a checklist draws an add row is left to the generator.

## 30. Text one size larger (ruled by the user), 2026-11-29

- Every text size is 1.2 times its earlier size, rounded to a whole pixel (body 17px, small
  text 15px, the smallest 11–13px), through one token, `--text-scale`, in
  `wizard:src/ui/styles/theme.css`. Spacing and box sizes unchanged. Tried on a branch at 1.15,
  then 1.2; the user chose 1.2.

## Stage 2 status, 2026-11-29

Every stage-2 piece is built: Back, Skip and pause; the header, menu and notices; changing
and deleting; adding by hand and layout editing; the incomplete list and the Before
generating card; Edit as text; export and open a file; the phone layout. Five whole-app walks
cross the pieces in three browsers. Checks: 1131 unit tests, 660 browser tests.

Rough edges left: a component whose data type was deleted can't be re-pointed by hand, only
deleted; a data type added by hand isn't asked several-or-one (set on its form); after a
requirement is deleted, its answer's questions come back only after the page-naming
question; § 7 item 19's text-column rail above 1024px isn't built; column widths can't be
edited; touch dragging is untested.

## 31. Stage 3's open calls, 2026-11-29

- The working app's record type: `place.starting.appDesign`, under the wizard's own domain,
  `starting.place` (named by the user, 2026-11-29), so the old builder's records
  (`com.thelexfiles.appwizard.project`) stay apart (§ 3 item 5: the new builder reads none of
  them). The arrangement record (stage 5) will be `place.starting.pageLayout`; the narrow sign-in
  scope names both now (§ 3 item 5: "the sign-in scope names both"), so stage 5 asks no new
  permission. The record key is the server's (`createRecord`), as the old builder had it.
  The names say what each record holds, a design and a page's layout, so neither reads as a
  running app (chosen with the user). Passed over: `place.starting.app` and `.page`, shorter
  but easy to mistake for the app itself; a `place.starting.wizard.` prefix.
- The lexicon file for the record goes in the wizard repo, `lexicons/`, the record holding
  `version`, `document` and `bookkeeping` as unknown objects, plus `createdAt` and
  `updatedAt` for the shelf's "Last saved". Publishing it is done with the user at hosting.
- The OAuth library: the carried `@atproto/oauth-client-browser` and `@atproto/api`, as § 2
  item 1 rules ("carry the code"). Passed over: the atcute spike's smaller library, unbuilt.
- Dev server pinned at `127.0.0.1:8080` so the loopback sign-in returns to the same origin;
  the browser tests keep their own port on `localhost`, since they never sign in for real.
- Sign-in and the repo sit behind two small interfaces, `Auth` and `Repo` (in
  `wizard:src/net/`), each with a real version and an in-memory fake. The browser tests
  install the fake before load. Passed over: intercepting the PDS's HTTP in tests, which
  would mean faking the OAuth dance too.
- The save waits 1.5 seconds after the last change, the old builder's figure.
- No tour yet (stage six): the landing is the opening card over a plain muted backdrop, the
  header showing the tool's name, "AppSpec wizard" (mockup 08's header), and Sign in.
- The dashboard is the shelf alone: § 7 item 1 point 5 opens a dashboard with nothing able to
  run already arranging, and nothing runs before stage 4. No panes, no library entry, no
  Arrange button. The page door lands there too.
- The sign-in card reached from the fine print or the header, where neither door gave a
  heading: the page door's words, "Sign in to build your page." / "Your page lives in your own
  repo, so it starts with a sign-in.", since it lands on the dashboard as that door does, and
  its bottom row ← (back to where it came from) and Sign in.

## 32. The first page's card and the order card (ruled by the user), 2026-11-29

- Found by the user: the pages card hid that one page is a starting point in its small line,
  and said "split". Ruled: the card leads with it. "Your app starts with one page. Every part
  goes on it for now; you can add more pages later, on the map." then "What should this first
  page be called?" Replaces entry 12's words.
- Found by the user: the parts were put on the page in the order they were made, with no
  chance to order them and no hint they could be moved. Ruled: once every part is made and
  placed, before the menu question and the finished card, a card asks the order of each page
  with two or more parts: "Here's the order the parts sit in on Home. Move any up or down.",
  the move-up-and-down list the menu card uses, and "You can also drag them around on the map
  later." Asked again for a page that gains a part after its order was asked (my call, as
  the menu question is asked again when pages are added). Skip keeps the order as it is.

## 33. Stage 3's first three pieces: words and calls, 2026-11-29

- Saving's sentences (mine, no ruling gives them): no network, "Can't reach the server." (the
  banner's words); changed elsewhere, "Another session changed this app after this one last
  saved it."; refused with no message, "The server refused to save this app."; too large,
  "This app is N KB; one record holds at most 500 KB."; browser storage full or blocked,
  "This browser would not keep the app."; an unreadable record, the opening check's first
  sentence, or "This saved app cannot be opened."
- The mark reads "Saving…" from the first change, not only during the write, so leaving in
  the 1.5-second wait still asks. While "Changed elsewhere", changes wait for the person's
  choice. A put keeps `createdAt` from what this session has seen, never reading first.
- The browser's app sits under one localStorage key, `appspec-wizard:app`.
- The sign-in client's name shown on the PDS's approval screen: "AppSpec wizard".
- The sign-in carries the return path in its state; on return the address bar is set to it
  before routing. A handle that won't resolve is the library's "Failed to resolve identity".
- The browser tests run without the worker in the dev server (one Firefox walk crashed every
  time with it in, cause unknown); the worker is checked by its own tests and by hand.
- `wrangler` needs Node 22.12 or later; hosting runs under Node 22.
- The not-found page: "There is no page at this address." and "Go to the front page". An
  unreadable record's page: "This app can’t be opened.", its reasons, "Download as-is" (file
  `<key>.json`) and "Go to the dashboard".
- The sign-in button while under way: "Signing in" with a spinner. The ← labels: "Back to the
  doors", "Back to the question", and plain "Back" on the header's card. "Make an account
  first" goes to bsky.app, as the old builder did. The header's Sign in hides while a sign-in
  card is up. The placeholder stops rotating once something is typed.
- The held first answer goes in as the answer to "what would you like to build", so that card
  is never shown again and Back finds it filled. It shows in Answers after the name card, not
  at open: the engine asks the framing and name cards first. A small gap from § 1 item 2's
  "shows in Answers when the builder opens".
- A file opened at the opening card, then signed in: treated as the returning visitor, moved
  to the repo and the dashboard opened.
- Fixed, against "recur unchanged" (§ 2 item 1): a sign-in started by the broad-scope client is
  finished by that same client; the carried code finished it with the narrow one, which would
  fail. (Being built in N5.)

## 34. The order card as built, 2026-11-29

- Built per entry 32. Words (mine): title "Pages", counter "Order", the list "The parts, in
  order", the buttons "Move “<part>” up" / "down", and Next.
- My calls: opening a document, or a hand edit on the map to a page's parts or layout,
  settles that page's order question (the person ordered it there); a detail page with two or
  more parts is asked too; on a page with a layout, the list shows the tablet tree's order and
  the answer refills every size's slots in the new order, rows, columns and widths kept.
- Thirteen replays gain a skip at the order card; no fixture document changed. The menu
  question now comes after the order cards. The flow doc's T20 and its seventh ordering rule
  say this.

## 35. The header, saving and the shelf: words and calls, 2026-11-29

- The mark's popover lines (mine): Saved, "Every change is saved to your repo a moment after
  you make it."; Saving, "Your latest change is on its way to your repo."; Saved in this
  browser, "Your app is kept in this browser's storage. Sign in to save it in your own repo.";
  Unable (not the network), "Your last change is not saved yet. Keep working; the mark stays
  until a save goes through."; Changed elsewhere, "Reload to work on the repo's copy, or
  Overwrite to save this session's copy over it."; a Reload that finds nothing, "This app is
  no longer in your repo." The network case uses mockup 11's words.
- Save to PDS's note for a person not signed in: "Needs a sign-in to save to your repo." The
  handle's menu is labeled "Account", Sign out its one entry. Below 1024px the way back is the
  arrow alone, still named "Dashboard"; the handle is cut at 9rem.
- The popover sits outside the header, so it can be reached while a card is open; "Changed
  elsewhere" opens it with the focus in it. An app opened behind a card starts saving only
  when the builder comes forward. The browser copy is also written as the page closes.
- At every signed-in page load an app still in the browser is moved to the repo, so a move
  that failed at sign-in is tried again; the browser copy stays until it succeeds.
- Which sign-in client started a sign-in is kept under `appspec-wizard:sign-in-client` until
  sign-out (the fix in entry 33).
- The shelf: the thumbnail is a plain miniature, three columns of small name boxes (data
  types, components, pages, four each at most), not the map drawn small. "Last saved just
  now / N minutes ago / N hours ago / yesterday / on November 3" (with the year when not this
  one). An unfinished app: "not finished · N thing(s) left", the incomplete list's count, or
  "not finished · the wizard has questions left"; mockup 13's "it can go on your page once it
  is built" and "Continue in builder". The shelf sits right under the header, mockup 13's
  "Not on your dashboard" as its heading. One full-width column below 1024px. Escape on the
  delete confirm is Keep; Enter deletes once the name matches.

## Stage 3 status, 2026-11-29

Built and merged: the sign-in client and the worker, saving and its mark, the addresses, the
landing's cards, the sign-in card, the shelf, and the order card. Six whole-site walks with
the fake account in three browsers. Checks: 1211 unit tests, 978 browser tests, the build.
Not yet tried: a real sign-in and a real save (with the user), and hosting. Rough edges: the
held first answer shows in Answers only after the name card; the broad-scope fallback is
untested against a real server; the dashboard's axe scan in Firefox crashes right after a
sign-in's load unless the page is reloaded first (entry 14's test-tool crash, not proved).

## 36. A deleted data type's question comes back (found by the user), 2026-11-29

- Found by the user: after deleting the one data type, the dialog went straight to the
  Before generating card, listing the requirement and component left without it, and "go to
  it" only selected them for editing by hand; no question came back.
- The cause: § 3 item 3 rules that deleting a requirement's only data type brings back "what
  data does this involve" on the requirement, and the engine does forget that question, but
  T6 never asks it of a requirement already formed into a component. Built that way so a
  formed component's shape wasn't reopened; it was never meant to block the ruled return.
- The fix (my call): T6 asks again of a formed requirement whose component is left binding no
  data type still in the app; its answer re-points the component's binding from the gone type
  to the one chosen, and the component's questions that depended on the old type come back
  (its realization and settings). The dialog then asks it before the Before generating card.
- And: in the dialog workflow, a record's "go to it" whose fix is a question the wizard will
  ask opens that question's card; otherwise it selects the item as before.
- As built: each requirement's returning question carries its first answer's chain, so its
  follow-ups (a new type's questions, the component's look) finish before the next
  requirement is asked. The component's look is cleared as T15's join does, so its look
  question comes back; inputs naming the gone type drop. "go to it" opens the card in the
  dialog workflow, running or paused; in the manual workflow it selects. Also fixed: a hand
  edit while a question was showing queued that same question a second time.
- Three-browser run after the fix: 988 passed; walk z-stage2 (b) failed in Firefox every time,
  a test key path that relied on Shift+Tab wrapping past the page's start, which Firefox
  doesn't do. The walk now tabs toward its target in whichever direction it lies. Seen once
  under load and not fixed: WebKit at 360px, walk (b) waiting on the phone panel's heads.

## 37. The data question for a shared component (found by the user), 2026-11-29

- Found by the user: an app whose two requirements share one component (entry 28). After the
  data type was deleted, the first requirement was asked again and given a new type, which
  re-pointed the shared component; the second was then never asked, since its component now
  bound a type again. Its record says "the dialog will ask", "go to it" only selected it, and
  the selected requirement's warning box showed cut off below it.
- The fix (my call): the question comes back for every requirement left with no data by a
  deletion, whatever its component binds; and the warning box shows whole.
- As built: T6 no longer leaves out a requirement already in a component; any requirement
  with no data is asked, in its first answer's chain, and the ledger keeps it from repeating.
  No replay changed. The left column's lists fill their region and scroll; "go to it" scrolls
  the item's box into view. Left: a box under the last answer can still need a scroll.

## 38. A question asked again when the person asks for it (found by the user), 2026-11-29

- Found by the user: in "new list", the component's look and its place on a page were
  unanswered, but both questions were in the asked ledger (skipped, or answered and then
  lost some other way: not found; Back alone loses nothing, tried 1 to 4 times). With nothing
  left to ask, "go to it" only selected the item, "Continue in dialog workflow" opened the list
  again, and Resume did the same; the list's "the dialog will ask" was untrue.
- Ruled by the user (an extension of § 1 item 5's "does not come back by itself"): the person
  asking for it is not "by itself". "go to it", "Continue in dialog workflow" and Resume ask
  again a question already asked that the document still calls for and that fixes the item:
  the item's own, the first record's, the first record's.
- As built: `Engine.reask` takes the question out of the ledger only when its trigger still
  hits, and asks it now; `askedQuestionFor` in the door picks it, the gate's question for
  the gate's cases, the item's own otherwise. The dialog running out by itself still opens
  the list and asks nothing again.
- My call: T19's "Fix it by hand" does not ask again; the person chose to fix it by hand. It
  still goes to a question pending, as entry 36 built.
- Open: how the two answers were lost, if not by skips. The user will try to repeat it.

## 39. Hosted at starting.place, with the user, 2026-11-30

- The site is served at the root of `starting.place` (the user's domain, moved from
  DigitalOcean's DNS to Cloudflare; registered at Gandi), not a subdomain: the spec routes
  the landing at `/`, the builder at `/build` and personal pages at `/@handle`. `www` redirects
  to the bare address, keeping the path, so sign-in has one address.
- The builder's own lexicons live in a new account, `@starting.place`
  (`did:plc:fofe6qxqwtvkcxiq5nladeck`), chosen by the user over the old builder's
  `protopunx.bsky.social` and the user's own accounts; `_atproto` and `_lexicon` TXT records on
  `starting.place` point to it. `place.starting.appDesign` is published there by
  `scripts/publish-lexicons.mjs`, which reads the account's app password from a file outside
  the repo. `place.starting.pageLayout` goes the same way at stage 5.
- Deploying: `npm run deploy` under Node 22.15 (`~/.nvm/versions/node/v22.15.0/bin` first on
  PATH); Wrangler is signed in to the user's Cloudflare account, with DNS read-only.

## 40. Stage 4's open calls, 2026-11-30

Taken from `notes/stage4-inventory.md`. Items are `builder/generator-spec.md`'s scope list,
which leaves 2 to 12 open; each call here is mine, for this experiment, and none is written
into the generator spec.

1. Scope. Stage 4 runs publish, build, deploy and download. Placing the app on the dashboard,
   the permission step, the dashboard apps' key and per-app permission files, and the listing
   wait for stage 5's panes and arrangement record. Until then the dialog shows only the steps
   that run, and the build's words drop the dashboard: "The app will be built." and "Build the
   app"; the finished result shows the address alone. The button still reads Update from the
   end of the build step. Passed over: drawing the dashboard steps as disabled, which promises
   what isn't there.
2. Item 2, the parts. One file per view and per component. `list`, `table`, `card` and
   `checklist` show the bound type's records; `form` adds one (and edits one when its view is
   opened with a record); `detail` shows the record its view is opened with; `menu`,
   `forward-back` and `direct` move between views; `text` is its words; `group` shows its
   children in order; `open` is a placeholder naming the component and its description. An
   Inlay component is compiled with the old builder's Inlay compiler if it fits the piece,
   otherwise a placeholder. Reads of the person's own records go to their repo; reads from the
   network show a placeholder ("Not built in this version"), there being no app view yet.
   Each view lays out by its layout tree, the three sizes switched by width (entry 1).
3. Item 3. The generator runs in the browser, as the old one did and as § 1 point 1's Sucrase
   stripping already assumes. Passed over: a build service.
4. Item 4. The ZIP holds § 1 point 2's source project and runs on any static host after
   `npm install && npm run build`; its sign-in derives its client from the page's origin as
   the wizard's does, the loopback client in development. Written with JSZip, as the old
   exporter.
5. Item 5. Deployed files go in a Cloudflare R2 bucket (`appspec-apps`, bound to the worker
   as `APPS`; the free tier's 10 GB is ample) under `apps/{handle}/{slug}/`, the slug the
   app's name in lowercase with hyphens. The app's id is its working record's key; a small
   `app.json` beside the files holds the id, the author's DID and the sign-in scope. An Update
   writes the new files and then deletes the ones no longer listed. A slug already held by
   another of the author's apps is refused: "Another of your apps already uses this name."
   The 12-month rule (§ 6 item 19) is not built; nothing records an opening yet. Passed over:
   Workers' static assets per app, which need a redeploy of the wizard; Pages projects per app.
6. Item 6. A deployed app signs in as a public browser client of its own: the worker serves
   its client metadata at `/apps/{handle}/{slug}/client-metadata.json` from `app.json`, its
   redirect the app's own address. Its scope is `atproto` plus `repo:` for each of its types.
   A private type is generated for everyone with its private features unavailable, using the
   ruled line "This copy of the app was made without private storage."; Spaces are not tried
   in this stage.
7. Item 7, what breaks records already written. Types are paired by id, fields by name. It
   breaks: a type removed, or its record type name changed (a handle change, or signing in
   after a placeholder); a field removed; a field's kind changed; a field made required; a
   choice removed from a field's list. It doesn't: a type or optional field added, a field
   made optional, a choice added, any change to components, views or reads.
8. Item 8. Progress is per step, as § 3 item 7 rules, with no streamed lines. Time limits:
   30 seconds for each lexicon, 60 for the build, 120 for the deploy.
9. Item 9. No GitHub export in this version.
10. Item 10. No design framework choice; the old generator's stylesheet is carried.
11. Item 11. Every replay fixture generates without error; for a set of them the output
    passes `tsc --noEmit`; one browser test serves a deployed copy locally and finds its
    sign-in screen. Signing in and writing a record is the user's check-in.
12. Item 12. Two waves: the generator, the comparison and record fields, the worker routes and
    the dialog in parallel against fixed interfaces; then the deployed copy and an integration
    agent that wires them and walks Generate end to end against local storage.

- Publishing (§ 3 item 6, carried from the old route). The worker writes each lexicon into
  `@starting.place`'s repo as a `com.atproto.lexicon.schema` record keyed by its name, with
  the account's app password as a secret, then makes the `_lexicon` TXT record for the name's
  authority through Cloudflare's DNS API with a token of its own. Both are skipped if already
  there, so a repeat is safe. The service-auth methods are `place.starting.publishLexicons`
  and `place.starting.deployApp`, addressed to `did:web:starting.place#wizard`; the wizard's
  sign-in asks for both, so people signed in before this asks once more.
- Needed from the user before a real deploy: the R2 bucket, the worker secrets (the app
  password, a DNS token for the `starting.place` zone). The worker serves the `did:web`
  document the audience names.

## 41. Stage 4's worker routes (G4) as built, 2026-11-30

- The caller check takes ES256K and ES256 keys (`@noble/curves`, since Workers lack
  secp256k1); the handle must resolve back by DNS-over-HTTPS or `/.well-known/atproto-did`.
- Publish signs in to `@starting.place` with the app password and skips a record or TXT
  record already there; a DNS failure fails the step, Retry being safe.
- Deploy refuses unsafe paths, a missing `index.html`, and a client-sent `app.json` or
  `client-metadata.json`. A deployed app's `client_name` is its slug, `app.json` holding no
  name. `/apps/*`, `/api/*` and `/.well-known/*` run the worker before the page's files.
- Words chosen for refusals: "Can't reach your PDS." · "Your PDS wouldn't vouch for you to
  the wizard. Sign out, sign in again, then retry." · "The wizard couldn't confirm who you
  are. Sign out, sign in again, then retry." · "Your handle doesn't point back to your
  account, so the wizard can't confirm it." · "This record type's name isn't under your
  handle, so it can't be published." · "The wizard's server couldn't read this request." ·
  "The wizard's server couldn't save the record type. Retry in a moment." · "The record type
  is saved, but its name couldn't be made findable yet. Retry in a moment." · "An app made by
  another account under your handle already uses this name." · "The wizard's server couldn't
  store the app's files. Retry in a moment." · "The wizard's server refused this (error N)."
- Left: an app renamed to a new slug leaves its old copy up; two deploys at once aren't
  guarded; tokens live the PDS's default 60 seconds; whether a PDS issues tokens to the
  broad-scope sign-in is unchecked.
- Before a real deploy the user creates the storage bucket and sets the worker's secrets
  (the one-time setup is kept privately, outside the repos).

## 42. Stage 4's generate dialog (G5) as built, 2026-11-30

Held on `stage4/g5` (1f4b6d9) for the integration, which replaces its stand-ins
(`src/generator/stand-ins.ts`) with G1's, G3's and G4's code and reconciles its
`src/net/generate.ts` with G4's.

- Time limits as entry 40, plus 60 seconds for making the download.
- Words chosen (none drawn): "Updating X", "X is updated", "X is updated, but not deployed",
  "Updating X failed", "You stopped updating X"; steps "Build the app", "Download the
  source"; "Couldn't build X", "Building X took too long", "Couldn't make the download",
  "Making the download took too long", the reason "not finished within the time limit";
  "The app is built. It is not at its address[, and the source has not downloaded]. Retry
  picks up at the deploy." and "The app is built. The source has not downloaded. Retry picks
  up from here."; scenes 4 and 8's "what stands" counted ("The first N lexicons are
  published…"); signed out with one type, "Not published: your new data type, since you are
  not signed in. Its name is a placeholder:"; the warning's ways out "Go back and undo this
  change, or" / "update anyway and fix those records by hand."; step states for screen
  readers "not started", "running", "done", "failed", "stopped".
- The finished card once built: "X is built." with the address row and no main button
  (stage 4 has no dashboard to open, and Update as its main button is rejected in the spec);
  changed since, "X has changed since it was built." with Update and "Update builds the app
  again." or, with an address, "The version at its address is the one you built before.
  Update builds the app again and replaces it."
- Calls: the button reads Update whenever the record has a build, signed-out builds
  included; a signed-out build that fails shows in the page's banner; with nothing new to
  publish there is no publish step; lexicons published before a failed build are remembered
  only while the page is open.
- Not done: scene 3's private-type line (the document has no private field yet).

## 43. Stage 4's comparison, record and placeholder (G3) as built, 2026-11-30

Held on `stage4/g3` (3c8877c) for the integration, beside G5, which overlaps it in the
record, the session and the places that open apps.

- The saved record is version 2 with `generated`; emit takes the description; the
  placeholder segment is `app.unpublishedSegment`, drawn once the app has a name, kept
  across Back, never for a signed-in person. To add to `schema/v0.md` at the end.
- Two additions to the brief: `breakingChanges` takes the last build's naming as a fourth
  argument, and the record's `generated` keeps the naming it was built with, so a type
  renamed by a handle change or by signing in after a placeholder is caught.
- Fields are compared only on types the app makes itself; an adopted type follows its own
  lexicon. Lists of smaller records are compared inside (`notes.line`).
- Words chosen: the warning sentences follow ui-02's pattern with "T records" for the
  mockup's "Items" ("…will not load in the updated app", "…will no longer show…", "The
  choice V was taken out of…", for a renamed type "T records are now stored under a new name.
  Records already written under the old name are left behind and will not show in the
  updated app."); the signed-out notice, in the existing banner, "You’re not signed in, so T
  will not be published, and the name its records are saved under is a placeholder." with
  "Signing in gives your new data types a published name under your own handle; records an
  earlier download wrote under the placeholder name are then left behind." and "Got it".
- Open: renaming a data type changes its record type name, so the comparison warns of
  records left behind. True as the names are made today, and worth the user's look: a
  rename after a first Generate strands every record. A changed reference target is not
  counted. The banner can only be reached by keys after pausing the dialog (as before).

## 44. Stage 4's generator (G1) as built, 2026-11-30

On `stage4/g1` (d86540f).

- Real code: content, list, form, checklist, detail, menu, forward-back, direct, group.
  Placeholders, "Not built in this version" with the component's short name: every `open`,
  the Inlay composite (its slotted components still shown), any component reading from the
  network, a set of repos or a derived read, and a reconcile form. Most of fixture 02 (a
  shared list) is placeholders; reading only the person's own repo would show it as if it
  weren't shared.
- Lexicons: objects become named definitions (`#<field>`, `#<field>Item`); a singleton's key
  is `literal:self`, a collection's `tid`; `com.atproto.repo.strongRef` ships beside them.
- Names: a type's segment keeps inner capitals as word breaks; a leading digit gets an "n";
  code names use the part before " — ", 40 characters at most, numbered on a clash; field
  labels split camelCase ("Created at").
- Sign-in: the app reads its own address; on 127.0.0.1 or localhost the loopback client,
  elsewhere client id `<folder>/client-metadata.json` and the return to that folder, in the
  query. The old broad-scope fallback is dropped (one metadata route, entry 40 point 6).
  Scope `atproto`, `repo:` per type, `blob:*/*` when a type holds a file.
- Views live in the address fragment (`#/<view>/<record>`), so the browser's back works; no
  back control on screen. A list on a view opened with a record shows the records pointing
  at it; a form fills that reference.
- Words chosen: Save, Delete, Add, Remove, Choose…, Saved., "Could not save: …", "Could not
  delete: …", "<Label> is required.", "Nothing here yet.", Yes/No, Back/Next for
  forward-back. Look: page width 960px; muted text #767676 and accent #0070d9 for contrast.
- Checks: all 18 fixtures generate signed in and out and pass `tsc --noEmit` (`erasableSyntaxOnly`
  on); every lexicon loads; Sucrase strips every file; fixture 01 builds with Vite, its tests
  pass and it loads in Chromium with no errors. Never signed in for real.
- Not done: search narrowing a list, typed and view inputs, several types bound without a
  union (the first is used).
- 2026-11-30, later: the user signed in on the hosted address. The first try's
  `invalid_client_metadata` cleared without a change to the file, so the old DNS was the
  likely cause. Saving an app there works too.

## 45. Stage 4's deployed copy (G2) as built, 2026-11-30

On `stage4/g2` (60c8c0c), from `stage4/g1`; merged after the integration.

- `deployedCopy` returns `index.html` (loading `./src/main.js` with the import map),
  `styles.css` and every source file as `.js`, stripped by Sucrase, fetched only at Generate.
- The packed libraries, `@atproto/api` (1.6 MB) and `@atproto/oauth-client-browser`
  (0.5 MB), are made by `npm run pack-libs` (part of `npm run build`) into `/gen-libs/` on
  the wizard's origin; every deployed app's import map points at those shared files, so
  the copy holds none. Not committed; `npm run dev` needs `npm run pack-libs` once first.
- Left: no library versions recorded, so a wizard rebuild with newer libraries changes them
  under every deployed app at once. The app finds its folder from its address, so a bare
  `/apps/h/slug` must be redirected to the slash, which the worker (entry 41) does.

## 46. Stage 4's integration, 2026-11-30

Merged into main as `6e54ef3`.

- One name source: the generator's signed-in prefix comes from the module the publish route
  checks with; a test passes every fixture's names through the route's check.
- The last build is kept in the session alone (G3's), the dialog reading and writing it there.
- Fixed between the pieces: the deploy's scope now comes from the generator (it had left out
  `blob:*/*`); the worker's full-URL address is shown as host and path; slugs drop accents
  and stop at 63 characters, which the worker requires; the handle in a deployed address is
  lowercased, as the worker does.
- The build makes `{ source, deployed }`: the deploy sends the stripped copy (entry 45), the
  download the source project.
- Two whole-app walks: signed in, a grocery list to Generate with deploy and download, every
  step done, the address shown, the deployed files the stripped copy, then a field's kind
  changed and Update's warning; signed out, the landing to the download under the
  placeholder name.
- Not yet run against live services: publish, deploy and a deployed app's sign-in.
- Three-browser run on main after the merge: 1040 of 1050 passed. The ten were the tests,
  not the wizard: Playwright's Firefox not wrapping Tab (entry 36), entry 14's Firefox crash
  while polling a page still adding steps after an axe scan (the walk without axe runs to the
  end, Sucrase, JSZip and the download included), and a WebKit test pressing Tab where Safari
  needs Option-Tab for a radio. Fixed in the four test files; all pass in three browsers.

## 47. Stage 4 hosted, 2026-11-30

- The user turned on R2, made the `appspec-apps` bucket and set the three secrets (entry 41).
  Wrangler's bucket command offered to add the binding itself and wrote a second one under
  another name; reverted.
- The first deploy broke sign-in: `run_worker_first` listed only `/apps/*`, `/api/*` and
  `/.well-known/*`, so `/client-metadata.json` came back as the page, and the www redirect
  and the lexicon-garden proxy were skipped too. Local tests run Vite's server, which
  doesn't follow this setting, so none caught it. Now `true`: the worker sees every request
  and hands the rest to the page's files. Redeployed within minutes; checked live: both
  metadata files with their scopes, www redirects, `/build` loads.
- `/gen-libs/@atproto/*.js` answers with a redirect to the `%40` spelling, then the file;
  browsers follow it for module imports. Worth watching at the first deployed app.

## 48. The handle box remembers and suggests (asked for by the user), 2026-11-30

The user found the sign-in box never remembered their handle, and asked for the suggestions
other atproto sign-ins show (Semble's was the example). The spec draws neither.

- The handles this browser signed in with are kept (up to five, latest first); the latest
  fills an empty box. A DID, kept when no handle was found, is not.
- Typing shows a list under the box: kept handles that start with what is typed, then up to
  six matches from Bluesky's public handle search (`app.bsky.actor.searchActorsTypeahead`),
  each with its picture, display name and @handle. Picking one fills the box; Sign in still
  starts the sign-in. Arrows move, Enter picks, Escape closes; the box is an ARIA combobox.
- What is typed goes to Bluesky's public service as it is typed; the wizard already asks it
  for the signed-in handle. Offline, only the kept handles show.
- Passed over: signing in on pick (a pick should be checkable first); the browser's own
  username memory (it never offered it here, and its list would sit over this one).
- Tests: the handle box is now found as a combobox in four test files; the fake repo answers
  the search with no one unless a test says otherwise.

## 49. An Inlay component's fields come from its template (ruled by the user), 2026-11-30

The user, picking an Inlay component for a profile, was asked which of the profile's fields
it uses, and expected the wizard to know. The spec asks: DQ-19 (2026-06-04) has the person
pick the fields of a published type a component uses, and DQ-56 (2026-08-14) carries that
pick on every realization that binds data, Inlay included. The user ruled to change it here
and bring the change back to the main repo.

- An Inlay template reads the record it shows through binding paths (`["record", "avatar"]`,
  or through the view prop). The definition handed in at T12 now carries `recordFields`, those
  names in first-read order. When the component binds one published type and some of the
  names are its fields, those are the pick, no card; the confirm says "It shows these fields
  of T, as its definition says: a, b and c." Names that aren't the type's fields are dropped.
- Asked as before when the template reads no field itself (danabra.mov's `Profile` hands the
  record on to `ProfileHeader` and others), when none of the names are the type's, or when the
  component binds more than one published type. Passed over: following the handed-on
  components to their own fields, which needs every definition fetched.
- Real examples: `AviHandle` reads avatar and displayName; `ProfileHeader` banner, avatar,
  displayName and description.
- Spec change to bring back to appspec-design: DQ-19 and DQ-56 (wizard-flow T12's
  "Existing-lexicon field projection") gain the exception above; ui-spec § 1 item 15's Inlay
  run loses the field card when the definition names the fields; `schema/v0.md`'s session
  note on Inlay definitions gains `recordFields`.

## 50. Firefox's password menu over the handle suggestions (found by the user), 2026-11-30

Firefox laid its "Manage Passwords" menu over the first suggestion. It takes a lone text box
in a form with a submit button for a sign-in form's username, and ignores
`autocomplete="off"` there. The sign-in card's box and button now sit in a div; Enter in the
box (unless it just picked a suggestion) and the button start the sign-in, as the form's
submit did. The box lost its `name`. Browser chrome can't be seen by the tests, so the user
checks it in Firefox. Passed over: `autocomplete="new-password"` and renaming the box, both
guesses Firefox may still see through.

## 51. Generated apps build Inlay components and read the person's own record (G6), 2026-11-30

The user's deployed List 3 showed "Not built in this version" for an Inlay `AviHandle` over
their profile: G1 had made every Inlay component a placeholder (against entry 40 point 2),
and any read beyond `self` too. Built on `stage4/g6` (750aa2b), merged as `5752b75`.

- Inlay: the old builder's compiler carried. A template made only of its primitives
  (org.atsui Stack, Row, Title, Heading, Text, Caption, Fill, Avatar, Cover, Link; at.inlay
  Maybe, Binding) compiles and is filled from the bound record at run time; anything else
  (another Inlay component inside, as danabra's `Profile`; Tabs; Loading) leaves the whole
  component a placeholder. A composite with slotted components stays a placeholder.
- The generator fetches each Inlay record the AppSpec names at Generate (DID lookup, then
  `getRecord` on the author's server), keeping "the generator gets the AppSpec and nothing
  else"; the session holds only slots and fields, not the template. A failed fetch leaves a
  placeholder. Passed over: carrying the template in the session or the document.
- Carried compiler changes: an image bound only to a DID is left empty (the Bluesky avatar
  lookup dropped); a link gets an address only for a web address (AviHandle links an
  `at://`); Maybe's hidden branch uses `hidden`; nested Maybes settle innermost first.
  Styles carried, caption #767676 for contrast, Avatar sizes 32px and 80px.
- Which record an Inlay component shows: as detail does, the record its view is opened
  with or the person's one record of a singleton type; "Nothing here yet." otherwise.
- The own-record rule (`ownRecordRead`): a read `from: "network"`, not derived, returning
  one record of a singleton type, with no inputs, scope, follow or row facet, is fetched
  from the person's own repo (`getRecord`, key `self`) through the signed-in agent; no new
  permission. Every singleton type now loads by `getRecord` instead of `listRecords`.
  Other people's records stay placeholders.
- Pictures: blob fields load by `com.atproto.sync.getBlob` from the person's server, in
  Inlay Avatar and Cover and in detail and card, alt text the field's label.
- Left: a deployed app asks `repo:` write permission for adopted types it only reads (entry
  40 point 6), so List 3 asks to write the profile; list and table show a file field as its
  kind, not an image.

## 52. A deployed app asks to write only what it saves (ruled by the user), 2026-11-30

Entry 40 point 6 gave a deployed app `repo:` for every type, so List 3 asked to write the
person's Bluesky profile while only showing it. Now `repo:` covers only the types a `form` or
`checklist` binds (the two kinds that write), and `blob:*/*` only when one of those holds a
file. An app that only shows records asks `atproto` alone. Reading needs no permission.

## 53. An unchanged app showed as changed since it was built (found by the user), 2026-11-30

List 3, unchanged, opened with "List 3 has changed since it was built." The comparison was
text: the page's emit against the last build saved in the record. A PDS stores a record as
DAG-CBOR, which sorts every object's keys, so the copy read back had its keys in another
order (checked on the user's own record: equal field by field, different as text). The
local tests never sent a record through a real PDS. Now both sides are written with sorted
keys (`sameText` in `src/ui/generated.ts`), as is the lexicon comparison that decides
whether a lexicon is already published; array order still counts. Worth a later look: other
places that compare JSON text of something read back from the repo (none found in the
saving path; `document-edits.ts` already sorts).

Checked live by the user: Firefox's password menu is gone (entry 50); List 3 updated, its
sign-in asked no write permission, and it showed the avatar and name (entries 51, 52).
After the deploy, the user confirmed List 3 opens without the changed message.

## 54. Each deployed app on its own subdomain (ruled by the user), 2026-11-30

Found live: the user's Grocery Test couldn't save ("Missing required scope
repo:…temp.list?action=create"). Every deployed app ran on the wizard's own origin, and the
atproto browser OAuth library keeps one session per account per origin under a fixed name, so
Grocery Test reused List 3's sign-in (no write permission). Worse, any app's code could read
the wizard's and every other app's tokens. My call in entry 40 point 5, following § 7 item 5's
address, missed this.

The user ruled: each app on its own subdomain, `{slug}--{first label of the handle}.starting.place`
(e.g. `grocery-test--anotherjonwilson.starting.place`), the worker keeping who owns each
address; a clash with another account adds four characters from that account's DID; an
address never changes once taken. Old `/apps/{handle}/{slug}/` addresses stop serving code.
Recommended over a second domain for apps: the hole is shared sign-ins, which any separate
origin closes; a second domain adds cookie and look-alike protection, worth it before a
public launch. Built on `stage4/g7` (entry to follow).

## 55. Subdomains as built (G7), 2026-11-30

On `stage4/g7` (ffc93cc), merged as `8acffe3`. One address module (`src/net/app-address.ts`)
shared by the worker and the wizard.

- Label: `{slug}--{handle's first label}`, lowercase. Over 63 characters, the slug is cut
  first (never under 6), then the handle part; a cut's trailing hyphen dropped. A slug under 3
  characters gets `-app` (`go-app--alice`), so `--` never lands in places 3–4 (reserved for
  internationalized names). Passed over: refusing short names, which are real app names.
- Clash: SHA-256 of the author's DID in base32, 4 characters, then 8, 12, 16 while each is
  held by another account; all held, refused: "Apps by other accounts already hold every
  address this name could have. Rename the app, then retry."
- An app keeps its first label for good, tied to its app id, through renames and handle
  changes. Left: a renamed app still holds its old label, so a new app of the same author
  with the old name is refused.
- R2: `sites/{label}.json` (owner, slug, app id, scope), `files/{label}/…`,
  `owners/{did}/{appId}.json`, `paths/{handle}/{slug}.json` for redirects. The claim is
  written before the files, so Retry goes to the same place. `app.json` is gone.
- The worker routes by host: an app host (one level under `starting.place` or `localhost`)
  serves only its files and its client metadata; POST refused; nothing of the wizard. Old
  `/apps/{handle}/{slug}/…` addresses redirect (301) when known, else 404; app code is never
  served from the wizard's origin. `/gen-libs/*` sends `Access-Control-Allow-Origin: *`.
- The generated app reads its base from `document.baseURI`; the deployed `index.html`
  carries `<base href="/">`, so the downloaded project still works in a subfolder. The
  import map points at the wizard's origin, absolute.
- An old-style address saved in a record counts as none: the finished card shows no address
  row until the next Update. The dialog predicts the address without a suffix; the worker's
  answer replaces it.
- `wrangler.jsonc`: route `*.starting.place/*` beside the two custom domains.
- Browser tests run the real worker code inside Playwright routes over an in-memory bucket.
  Left: an app on `*.localhost` can't really sign in (atproto's loopback client needs a bare
  loopback host); two deploys at once still unguarded.
- The \_lexicon TXT record's content is now quoted, as Cloudflare asks (seen by the user as a
  warning; the record worked). The publish step itself worked live: Grocery Test's two types
  went up and their name record was made.

Checked live by the user after the deploy: Grocery Test updated to its subdomain, its
sign-in asked for its own two types, and adding a list worked. Stage 4 is done.

## 56. Design previews online for the user's conference proposal, 2026-11-30

The user's Atmosphere 2027 session proposal links to the working wizard and to the two tours
as previews of where it's headed. Hosted at https://starting.place/preview/: an index page,
`landing-tour` (mockup 17, the ruled landing) and `builder-tour` (mockup 23), made by
`scripts/make-previews.py` from appspec-design's mockups with the mockup heading, intro and
design notes removed and a plain "Design preview" header added, saying they are clickable
drawings and that Maya, Tomas and their apps are made up. The mockups' own scene and state
buttons are kept. Mockup 08 (the older workspace tour) passed over: ui-spec § 1 item 1 names
mockup 17 the landing. Rerun the script after a mockup changes.

## 57. The code open-sourced, 2026-11-30

At the user's word: `../appspec-wizard-deploy` is public at
https://github.com/YetAnotherJonWilson/starting-place under the MIT license ("Copyright (c)
2026 Jon Wilson"), as one fresh commit (`e0e6e8a`) authored with GitHub's private address.
The 239 earlier commits stay local on `history-before-public`; the hashes this log cites are
there. The repo's git email is now the private address. A scan of the history found no
secrets (the worker's live in Cloudflare, the app password in the home folder). New README;
`package.json` named `starting-place`; the user's handle in two code examples replaced with
a made-up one. The design repos stay private; the README says the notes the code cites
aren't public yet. Next, with the user: deploy from GitHub to Cloudflare automatically.

## 58. Deploying from GitHub, 2026-11-30

The worker is connected to the GitHub repo through Cloudflare's Workers Builds (the user gave
the Cloudflare GitHub app access to `starting-place`). Each push to `main` runs
`npm run typecheck && npm test && npm run build`, then `npx wrangler deploy`; other branches
don't build. Node pinned by `.node-version` (22.15.0). The first build (3fc0b99) succeeded and
deployed; the site checked live. The browser tests don't run there: run them here before a
push. `npm run deploy` from this machine still works but is no longer the way.

## 59. A component in a view drawn as its old look (triage B1, found by the user), 2026-12-03

The views drew each component with the first four sketches only (form, list, menu, plain), so
a list changed to a table still looked like a list there, and detail, card and the rest showed
an empty box. The Components column had since grown a sketch for every kind. Call: one picture
for both, the Components column's (`componentPicture` in `src/ui/map/components.ts`), used by
the views and the layout editor. New browser test in `e2e/e-change.spec.ts`. Code commit
885e5e8.

## 60. The lexicon publishing script no longer names the password file (triage F9), 2026-12-03

At the user's word: `scripts/publish-lexicons.mjs` reads the app password from the file a
setting names when it runs, instead of a fixed path in the public code. How to run it is
kept privately with the rest of the hosting setup.

## 61. Built apps take daisyUI's look (triage F2), 2026-12-03

The user looked at the before and after screenshots and approved. Built apps now use
daisyUI's ready-made stylesheet with no Tailwind build: each app carries its own trimmed
`daisyui.css` (25 KB compressed, all 35 themes), its theme named on the page. Buttons, inputs,
lists, tables, cards, the menu and messages take daisyUI's classes; `styles.css` keeps layout
and takes its colors from the theme. The default theme is light. Two changes the user
approved from screenshots: placeholders get a darker dashed border than daisyUI's, and Sign
Out is an outlined small button. Some themes (cupcake) have pale links and checkboxes, so a
theme picker is its own triage row (F10), offering only themes that pass a contrast check.
Trial commit dd39e7d, copied onto main.

## 62. A created date on every new data type (triage F5), 2026-12-04

Ruled by the user. Every data type made in the wizard gets a `createdAt` field the moment
it is named; a type adopted from the network does not. Types already saved in older apps are
left alone, since adding a required field to a published type would break its existing
records. In the wizard the field shows in the type's field list from the start as "Created
at", noted as filled in automatically, with no edit or delete, and it counts in the type's
field total. People cannot name a field of their own `createdAt`. In the AppSpec it is a new
field kind the wizard adds itself, like `id`. In built apps the add and edit forms leave it
out: it is set when a record is first saved and kept on later edits, and a record's page
shows it like any other field. Backed by the 2026-09-04 ordering ruling (DQ-69 item 6) and
the HappyView trial, where "newest first" came out wrong without it.

## 63. The first new built-in components (triage F1), 2026-12-04

Ruled by the user. Of six proposed kinds, four come first, in this order: image (one
record's picture large, and a gallery of every record's picture; triage B2, list and table
showing a file field as its kind, is fixed in the same piece), search box (type words, a
list below shows the person's own records that match), filter (pick one value of a choice
field, the list shows only those records), calendar (records with a date on a month grid).
Each needs its own option in the wizard, with a short description and a sketch. Waiting:
media player (only apps with audio or video; video links mean embedding other sites) and
timer (stores nothing; seldom needed). The proposal grouped today's placeholders by cause:
other people's records (F3, F6), combinations (F4), and components described in the
person's own words, the ones new kinds reduce.

## 64. How the image and gallery components work (triage F1, B2), 2026-12-04

Ruled by the user, as proposed. Two new built-in kinds, each its own tile in the wizard:
"Image", one record's picture, large; "Gallery", every record's picture, in a grid. Both
tiles are grayed out with "needs a picture field" when the bound data type has no file field
that can hold an image, as checklist is. Choosing either brings a short card: which field is
the picture (asked only when there is more than one), and an optional caption, a text field
shown under the picture that is also its description for screen readers; without one, the
field's name is the description, as today. In built apps, Image shows the record its view is
opened with, as detail does; Gallery shows the person's own records as a grid of square
thumbnails, leaving out records with no picture. In the same piece, list and table show a
small thumbnail instead of the word "image" (B2). Tile sketches: a framed picture for Image,
a 3×2 grid of squares for Gallery.

As built, the calls the ruling left open:

- The two tiles sit after Card, before Menu. A field "can hold a picture" when it is a file
  field with no list of allowed kinds, or one that allows an image kind or any kind.
- The card's prompt is "Which picture does … show?" when it asks for the field, "Does … show
  a caption?" otherwise; the caption choice lists "No caption" first. The setting is stored as
  `imageField` and `captionField` (schema rules 114 to 116). A missing setting is not a hole:
  the built app takes the type's first field that can hold a picture. Renaming either field
  carries over; deleting one is reported as a gone field.
- In the gallery the caption shows under each square too, and a square opens the record's
  page when the gallery opens one, as a list row's name does.
- In a list, the record's first picture sits at the start of the row, 48 pixels square, and
  the line under the name no longer names the picture's kind; a table's picture column shows
  the same small picture.
- Tile sketches: a framed picture with a sun over a hill; six small squares.

## 65. Image and checklist over an adopted type (found by the user's profile test), 2026-12-04

The wizard asks which of an adopted type's published fields to use only after the kind is
picked, so for a type adopted just now (the Bluesky profile) Image and Gallery were grayed
out as having no picture field, and Checklist as having no text and yes-or-no fields. Fixed,
as the user asked, for all three: the kind tiles and the setting card count the published
fields not picked yet, and a field the setting names joins the picked fields, so the setting
never names a field the type lacks. The user checked it live: an Image of their Bluesky avatar,
captioned with the display name, shows in a built app.

## 66. How the search box works (triage F1), 2026-12-05

Ruled by the user, as proposed. A new built-in kind, "Search box" ("type words to narrow a
list"), for a piece that shows no data: a control. It has no setting card; the wizard's
existing question then asks which list, table, gallery or checklist it narrows. In built apps
it is a text box; the component it narrows keeps only the records whose text fields together
contain every word typed, case ignored, from the person's own records already loaded, so
nothing new is fetched. With records but no match it says "No matches."; an empty box shows
everything. Tile sketch: a rounded box with a magnifying glass. The two choices put to the
user, which fields it searches and whether it holds its own list, were settled as leaned:
every text field, and a separate component linked to a list.

As built, the calls the ruling left open:

- The tile sits after Checklist, before Forward / back. It is grayed out with "for a piece
  that shows no data" when the piece is bound to a data type. That limit is the wizard's only:
  the schema adds `search` to the kinds and no rule of its own.
- The linking question offers only list, table, gallery and checklist components for a search
  box; when there are none yet it offers every component, and the search box then builds as a
  placeholder, as it does when linked to anything else or to nothing. Components are not
  limited to the same page, as pages are made later in the wizard.
- In built apps the box and the component it narrows share the typed words; the words clear
  when the page opens and when it is left. The box is labeled "Search <name>" for screen
  readers. A gallery whose matching records have no picture also says "No matches."
- Examples 06 and 09 now realize their search controls as search boxes. 09 builds a working
  one; 06's list reads other people's records, so it stays a placeholder until F6.
- Checks: typecheck clean; 1412 unit tests passed, 0 failed; the components browser test 18
  passed, 0 failed in three browsers.

## 67. How the filter works (triage F1), 2026-12-06

Ruled by the user, as proposed, choosing the route DQ-69 + DQ-70 already rule over the search
box's: a filter by a field value is a typed input that the control fills, not rows hidden on
screen. A new built-in kind, "Filter" ("pick a value to narrow a list"), for a piece that shows
no data. One card asks which choice field it filters by; the wizard's existing linking question
then asks which list, table, gallery or checklist it narrows, and the wizard adds the matching
setting to that component itself, with no question about it. In built apps it is a row of
buttons, "All" and then each value, "All" picked when the page opens; a narrowed component with
records but no match says "No matches.". Tile sketch: a row of three pills, the first filled.

As built, the calls the ruling left open:

- The setting goes on the narrowed component's own `inputs`, not on a new `reads[]` entry: a
  list of the person's own records has no read entry, and a component may declare typed inputs
  that its `parameterizes` edge fills (DQ-69 + DQ-70). Its name is the filter's own, numbered
  on a clash; a component that already has an input of the same type is linked to that one.
- The tile sits after Search box, before Forward / back. It is grayed out with "for a piece
  that shows no data" when the piece is bound to a data type, and with "needs a choice field"
  when no data type of the app has one: the list it will narrow may not be made yet. The card
  lists every choice field as "Type · field", with its values under it, and is skipped when
  there is only one. The filter's own input is one value of that field.
- The linking question offers the lists, tables, galleries and checklists that show the
  field's type; when there are none it falls back as the search box's does, and the filter
  then builds as a placeholder, as it does when linked to anything else or to nothing.
- In built apps a record matches when its field holds the value picked exactly. The value
  clears when the page is left. The buttons are a labeled group ("Filter <name> by <field>"),
  each with `aria-pressed`. A list can have both a search box and a filter; a record then has
  to match both.
- Checks: typecheck clean; 1424 unit tests passed, 0 failed; the components browser test 18
  passed, 0 failed in three browsers.

## 68. How the calendar works (triage F1), 2026-12-07

Ruled by the user, as proposed, all three leans taken; to be built once staging is up
(entry 69). A new built-in kind, "Calendar" ("records on a month grid"), for a piece bound to
a data type with a date field; grayed out with "needs a date field" otherwise (every new type
has its created date, entry 62, so only an adopted type can lack one). One card asks "Which
date puts each … on the calendar?", listing the type's date fields, the created date
included, skipped when there is only one; when the type has a text field, it can also ask which
one labels each entry, the record's name otherwise, as a list row's. In built apps it opens on
the current month with Previous, Next and Today; each day lists its records' labels, the first
few then "+ N more"; dates fall on days by the viewer's local time; an entry opens the record's
page when the calendar opens one, as a gallery square does; a month with no records says
"Nothing this month."; on a narrow screen the grid becomes a list of the days with records.
Tile sketch: a small month grid with two days marked. The three choices: one data type only
(several types, DQ-31's union render, stay a placeholder); the search box and the filter can
narrow a calendar; month only, no week or agenda view.

As built, 2026-12-09, the calls the ruling left open:

- The tile sits after Filter, before Forward / back. It is grayed out with "needs a date field"
  for any piece whose types have no date field, a piece with no data included.
- The card asks which text field labels each entry only when the type has two or more; with
  one, it is the record's name anyway. The date choice lists the created date last ("the date
  it was created"), as a date the person added is the likelier pick. The date field is always
  saved, filled in when there is only one.
- "One data type only": the built app shows a placeholder for a calendar merging several types.
  A calendar bound to two types without merging them shows the first, as every other kind does.
- The wizard asks "what does selecting an item open?" only of lists, so, as with the gallery, a
  calendar's entries open a page only when the calendar is linked to one.
- In built apps: weeks start on Sunday; month and day names are in US English, like the app's
  other dates; "+ N more" is a button that shows the rest of that day; entries within a day
  are in time order; today's box is outlined and marked for screen readers; each day carries
  its full date for screen readers, which is what the narrow list shows as its headings. With no
  records that month, "Nothing this month." shows above the empty grid, so Previous and Next
  still work; narrowed by a search box or filter, a month with records but no match says
  "No matches.". Each visit opens on the current month.
- Checks: typecheck clean; 1443 unit tests passed, 0 failed; the components browser test 18
  passed, 0 failed in three browsers. A built calendar, signed in with a stand-in and fed
  records, was drawn at wide and narrow widths: entries on their days, "+ 2 more" showing the
  rest, Next reaching "Nothing this month.", Today coming back.
- Tested by the user on staging, 2026-12-10, and pushed live the same day.

## 69. A staging copy of the website (ruled by the user), 2026-12-07

Why: a built app run on this machine can't sign in (atproto's loopback client needs a bare
loopback host, entry 55), so it can't publish its types or save records; the search box and
the filter were pushed to the live site untested for that reason. Every item left on the
triage list needs the same live test.

Ruled:

- A second copy of the worker, `appspec-wizard-staging`, at `staging.starting.place`,
  deployed by Workers Builds from a `staging` branch; `main` still deploys the live site.
  Each change goes to `staging` first, the user tests it there, then it goes to `main`.
- Only the user can open the staging wizard: Cloudflare Access (free up to 50 people) asks
  for a code sent to their email. Left open, because others' servers or the apps fetch them:
  `/client-metadata.json` and `/client-metadata-compat.json` (Bluesky's sign-in reads them),
  `/.well-known/did.json`, and `/gen-libs/*` (the test apps load their libraries from there).
- Test apps stay open, on one-level addresses under `starting.place`, so the free
  certificate covers them; not under `staging.starting.place`, whose subdomains need a paid
  add-on. Staging serves them with its own code from its own bucket, so changes to how the
  site serves apps (B3, B5, B6) are tested before they go live.
- Staging shares the live publishing account (`@starting.place`) and its DNS token: a type's
  name comes from the signed-in handle (`place.starting.<handle reversed>.temp.<name>`), every
  published type is already marked temporary, and a type made on staging stays reusable by
  live apps. Passed over: a separate staging prefix and account; it blocks reuse and adds
  setup. Left: a staging bug in the publishing code could write into the live account.
- The user signs in to staging with their own account. Passed over: a test account.
- Passed over: the staging wizard deploying to the live site. Only the built app's own code
  would be tested, test apps would take live names, and a staging bug could write into the
  live bucket.

Proposed; the first two accepted by the user as written, the rest the setup plan:

- The address: the live label plus `--stg`, as in
  `recipes--anotherjonwilson--stg.starting.place`. `recipes--staging` was dropped: live labels
  are already `{slug}--{handle's first label}`, so it is the address of an app named "recipes"
  by a handle starting "staging". The live site counts any label ending in `--stg` as taken, so
  its clash rule (entry 54) adds four characters for a handle starting "stg"; staging's label
  builder leaves five characters of the 63 for the tail.
- Getting those addresses to staging (checked in setup, 2026-12-08): two routes on the staging
  worker, `staging.starting.place/*` and `*--stg.starting.place/*`, beside the live
  `*.starting.place/*`; Cloudflare sends a request to the more specific route. A custom domain
  for `staging.starting.place` did not work: the live wildcard route kept answering it.
- Code (written 2026-12-07): one switch, `CLOUDFLARE_ENV=staging` at build. It picks
  `wrangler.jsonc`'s `env.staging` (its own name, two routes, bucket, and a `STAGE`
  setting the worker reads), and `vite.config.ts` hands the same stage to the page. In
  `src/net/app-address.ts`, on staging `appLabel` adds the `--stg` tail, `appHost` puts apps
  from `staging.starting.place` under `starting.place`, and `appLabelOfHost` takes only `--stg`
  labels; on live it refuses them, and the deploy skips a `--stg` label as taken. The client
  metadata and the did:web document are already built from the request's host, so they need
  no change.
- By the user, in one session: make the bucket `appspec-apps-staging`; give the staging worker
  the three settings the live one has (the publishing account's app password, the DNS token,
  the zone id); connect the staging worker to the repo in Workers Builds (branch `staging`;
  build `npm run typecheck && npm test && CLOUDFLARE_ENV=staging npm run build`; deploy
  `npx wrangler deploy`: the Cloudflare build plugin chooses the section at build, and deploy
  ignores `--env`, so a build without `CLOUDFLARE_ENV=staging` would ship the live
  configuration); set up the Access application with their email and the open
  paths above.
- Cost: nothing new expected. Access is free; the second worker and bucket fit the current
  plan; no new domain or certificate.
- Set up with the user, 2026-12-08 and 09. Where it differed from the plan:
  - The @starting.place app password on file no longer signed in (the user reset the
    account's password). Two new app passwords, "live site" and "staging", one per worker; the
    laptop's saved copy is the live one. Staging has its own DNS token too, "starting.place
    staging DNS", so either can be revoked alone.
  - A secret can't be set by a `!` command here: wrangler's prompt gets no input and stores an
    empty value. The user set them in their own Terminal; the zone id was piped in.
  - The lock's rule is Include, Emails, the user's address. An "Authentication Method" rule let
    no one in: the email code reports no method, and no code is sent to an address the rule
    refuses. The bypass is a second Access application, "Everyone", on the four open paths.

## 70. A search box and a filter on one list (triage B7), 2026-12-11

Ruled by the user (`notes/decisions.md`, 2026-12-11): a search box's plain link to a list,
table, gallery, checklist or calendar is complete whatever inputs that component has, so a
filter linked to the same component no longer leaves the search box unfinished. The rule that
asked a plain link again when its component gained an input, never built, is dropped too.

As built, on `staging`:

- The engine no longer reports the plain link as unfinished; the unfinished items 9 to 15 are
  now 8 to 14. The linking answer accepts a plain link to a component that has inputs, and the
  linking card no longer asks a search box which input it fills (with the filter linked
  first, it had offered only the filter's "kind").
- The built app was already right: a component narrowed by both keeps only records matching
  both.
- Checks: typecheck clean; 1445 unit tests passed, 0 failed. A new test walks the planner
  through the wizard's cards with the search box linked first and with the filter first: no
  unfinished items, the search box's link plain, the filter's naming `kind`, and the built
  calendar narrowed by both. It fails without the fix. Browser tests not run: none covers the
  removed item or card.
- Tested by the user on staging, 2026-12-11: a Plans calendar with the filter added after the
  search box, and another with the search box added after the filter. Neither blocked
  generating, and in both deployed apps search and filter worked together. `main`
  fast-forwarded to `staging` and pushed (e6ee147 live).

## 71. Deleting an app frees its address (triage B10), 2026-12-12

Ruled by the user, 2026-12-12. Deleting an app from the dashboard already said "it will stop
working here" (`builder/ui-spec.md` § 7 item 13 point 5), but the server had no way to take a
deployed app down: its files kept serving and its address kept its name, so a new app of the
same name was refused ("Another of your apps already uses this name").

1. Delete takes the deployed copy down first, then deletes the design. If the take-down fails,
   nothing is deleted and the confirm says why; pressing Delete again retries. Rejected:
   deleting the design anyway, as a failed permission revoke does, since with the design gone
   nothing could free the address later.
2. The take-down uses the token the person's PDS already gives for deploying. Rejected: a token
   of its own, which would make everyone signed in approve the wizard again.
3. A deploy that finds the name held by another of the person's apps asks their PDS whether
   that app's design still exists. If the PDS answers that it doesn't, the old app is taken
   down and the address given to the new one; any other answer, or none, refuses as before.
   This frees names held by apps deleted before this fix, such as "Plans" on staging.

As built, on `staging`:

- `POST /api/undeploy` takes `{ appId }` with the deploy token and deletes the app's files, its
  claim, its owner lookup and its old-style address; it answers `{ removed }`, false for an
  app never deployed or another account's app.
- The confirm's failure line is "Nothing was deleted." followed by the reason; the server's
  storage failure reads "The wizard's server couldn't take the app's address down. Retry in a
  moment." Both chosen here, open to review.
- Found while testing: deleting files while paging through their list skipped some; the
  take-down now lists them all first.
- Not changed: B5, a renamed app keeping its old name. Collected apps, which the ruling of
  2026-11-18 keeps running after their author deletes them, aren't built yet.
- Tested by the user on staging, 2026-12-13: a new "Plans" deployed past the old deleted one,
  was deleted, and its name was free for another "Plans". `main` fast-forwarded to `staging` and
  pushed (e6a7a59 live).

## 72. Each deploy into a folder of its own (triage B3, B6), 2026-12-15

Ruled by the user, 2026-12-15. Triage B3 said a double click on Deploy could start two
deploys. It can't: the dialog swaps the button for Stop the moment it is clicked. Two deploys
of one app can still overlap: Stop, or the wizard giving up at its time limit, only stops the
wizard waiting, and the server keeps copying files, so Continue or Retry starts a second copy
over the first; two tabs do the same (B6). And with no overlap at all, a deploy that failed
partway left the app half old, half new, since files were copied one by one over the live
ones.

Ruled: each deploy copies its files into a new folder, then switches the app over to it in one
step and deletes the folder it replaced. A visitor always gets one whole version. Passed over:
a lock on the Deploy button, which the dialog already has in effect and which covers neither
two tabs nor a failure partway. Not changed: a quick second click can land on Stop (the user,
2026-12-15: leave for now).

As built, on `staging`:

- The folder's name goes in the app's claim (`sites/{label}.json`, field `version`), which the
  server already reads for every page of the app, so serving costs no extra lookup.
- A deploy keeps the claim as it is until its files are all written, then writes it once with
  the new folder. When two deploys overlap, whichever switches last is served; each deletes
  only the folder it replaced, never a newer one another deploy may still be writing.
- A folder left behind by a deploy that failed or stopped before switching is deleted by the
  next deploy once it is an hour old.
- Apps deployed before this keep their files where they were and are served from there until
  their next deploy, which moves them into a folder and deletes the old files.
- Left: two first-ever deploys of one app overlapping, where the second fails after the first
  finished, leave the address serving nothing until the next deploy.
- Tested by the user on staging, 2026-12-15: an app deployed before the fix redeployed into a
  folder, and Stop then Continue during a deploy left the app whole. `main` fast-forwarded to
  `staging` and pushed (eeb7c2d live).

## 73. One Text tile for written content (triage B11), 2026-12-15

Ruled by the user, 2026-12-15. The card "How should … be shown?" offered two ways to put words
on a page: the "Text" tile under Built in, and a "Written content" row under the Inlay
components heading, though it is no Inlay component. The Written content row asked for the
blocks (headings, paragraphs, pictures, media) in order. The Text tile asked nothing and saved
only the kind "text", which the generator built as an empty block. It was also offered for a
piece that shows saved data, where written content is not (DQ-46).

Ruled: one choice, the Text tile, which asks for the blocks as Written content did. The
Written content row is gone. A Text piece is saved as its list of blocks, with no kind named,
so "text" is no longer one of the built-in kinds in the schema.

As built, on `staging`:

- The Text tile's second line is "headings, paragraphs, pictures and media". For a piece bound
  to a data type it is grayed out with "for a piece that shows no data", as Search box and
  Filter are. Its confirm reads "“X” will be text: 3 blocks." All three wordings chosen here,
  open to review.
- The map reads a piece of blocks out as "text", where it said "written content".
- Saved designs move to record version 3. A piece saved with the kind "text" held no words, so
  the upgrade takes the kind off: the incomplete list then says how it shows is not chosen,
  and its fix asks again. A file exported before the change opens the same way. Chosen here,
  open to review; the other way, an empty list of blocks, would keep building an empty piece.
- Not changed: `mockups/ui-09-question-cards.html` still draws a Text tile reading "a written
  block"; the ui-09 thread is paused.
- Tested by the user on staging, 2026-12-15. `main` fast-forwarded to `staging` and pushed
  (1c9dded live).

## 74. Why Inlay components work while inlay.at is down (triage F8), 2026-12-16

A finding, not a call. inlay.at answers "not found", yet the wizard still lists Inlay
components and built apps still show them. Neither ever contacts inlay.at:

- The wizard lists components straight from each known author's own server (danabra.mov on
  eurosky.social, dansshadow.bsky.social on a Bluesky host), found through the PLC directory.
- At Generate, the generator fetches each chosen component record the same way and builds its
  template into the app. A built app makes no request for the component at run time.

Checked 2026-12-16: inlay.at answered 404; the authors' servers returned 16 and 4 component
records. So Inlay components depend on those authors' servers and the PLC directory, not on
inlay.at. A built app depends on neither once it is generated.

## 75. The browser tests see a built app's real stylesheet (triage B12), 2026-12-17

The first part of F20's piece 1, fixed before the switch to Basecoat so the tests check the new
look as people will see it. The generator reads a built app's stylesheet with a `?raw` import,
which the wizard's build and the unit tests load as the file's text. The browser tests' own
process loads it through Playwright, which turns every stylesheet into an empty object. Each
deployed copy in `e2e/` served an empty `daisyui.css`, so its accessibility scans, contrast
included, never saw the app's look.

Chosen here, open to review: the fix is in the tests, not the generator. `playwright.config.ts`
adds a loader step (`e2e/support/raw-imports.ts`) that loads a `?raw` import as the file's text,
as the wizard's build does. The generator is unchanged, and the Basecoat stylesheet will load
the same way. The other way, writing the stylesheet into a code file the generator imports,
would change the generator only for the tests' sake.

As built, on `staging` (0b18940):

- `e2e/g2-deployed-copy.spec.ts` now checks that the deployed copy's `daisyui.css` is daisyUI's
  file. It failed before the fix ("[object Object]") and passes after.
- With the real stylesheet, every accessibility scan passes: 1,086 browser tests pass in
  Chromium, Firefox and WebKit, as do the 1,457 unit tests, the type check and the import check.
- Nothing changes for built apps or the live site.

## 76. Built apps take Basecoat's look, from design tokens (triage F20, piece 1), 2026-12-18

F20's piece 1: daisyUI is gone from built apps (`notes/component-builder.md`, "Building it").
The user reviewed it on 2026-12-18. The code went to `main` the same day.

As built:

- `npm run basecoat` (`scripts/build-basecoat.mjs`) compiles Basecoat's Vega style with Tailwind
  and keeps only the pieces the built-ins use, listed at the top of the script. The result,
  `src/generator/templates/basecoat.css`, is committed, as daisyUI's file was. Run it when Basecoat
  is updated or a built-in starts using another piece. It is 13 KB compressed; daisyUI's was 25.
- `src/generator/tokens/default.tokens.json` is the default theme, a DTCG file. Generate writes
  each app's `theme.css` from it (`src/generator/theme.ts`).
- Every built-in uses Basecoat's markup. `styles.css` keeps the layout and the few things Basecoat
  leaves out: the loading spinner, the menu row, link color, and the lines between list rows.
- Inlay components' info box, banner and picture backgrounds take the theme's colors too.

Choices made here:

- The page menu stays a row of links for now. The trial made it a dropdown.
- Built apps carry none of Basecoat's scripts; no built-in needs one yet.
- The colors are in a file of their own, so `basecoat.css` is the same in every app.

Found while testing, then ruled by the user (decisions.md, both 2026-12-18 entries): quieter text
is slate-600, and control outlines are slate-500. A switch that is off is filled with the same
slate-500; no built-in uses a switch yet, so look at it when one does.

Tested:

- The type check, the import check and all 1,461 unit tests pass on the finished code.
- The full browser run, made before the two color changes, had 12 failures out of 1,086, all the
  quieter text's contrast. With slate-600 those 12 pass in all three browsers.
- With slate-500 outlines too, the deployed-copy tests pass in Chromium.
- The full browser run on the finished code passed on GitHub (entry 77).
- The user tried it on staging, 2026-12-18: it works, and the generated app looks good.

## 77. The full browser tests run on GitHub, 2026-12-18

Planned with the user, 2026-12-18: here the full set takes about 13 minutes and overheats the
user's computer. GitHub runs it free, because the website repo is public.

As built, in the website repo:

- `.github/workflows/browser-tests.yml` runs all 1,086 tests on each push to `staging`, split across
  12 machines: five for Firefox, four for WebKit, three for Chromium, matching the browser time each
  took in the last full run here (30, 26 and 17 minutes). Two tests run at a time on each machine.
  A newer push stops the run before it.
- A failed test is tried up to twice more. What failed tests recorded is kept on the run's page for
  7 days.
- Video and trace are recorded only on a failed test's first retry, so never in runs here, which
  don't retry (about 30% less processor time in a 64-test trial). A failure here still saves a
  screenshot; `--trace=on` records the trace.

Passed over: testing the built site instead of the dev server. It was little faster, and 21 of 64
tests failed, since many load the source files directly.

Tested here: the type check; the 12 parts add up to all 1,086 tests; a test made to fail recorded
only on its retry; 48 tests pass in the three browsers with GitHub's settings.

First run on GitHub, 2026-12-18 (3a0a73d, with piece 1): all 1,086 tests passed, in 7 minutes. Four
passed only on a second try. Two of the three tests behind them also fail here with recording off
and pass with it on, because recording slows a test enough to hide the problem:

- Three were entry 14's crash in Playwright's Firefox, in two tests. Both now wait inside the page
  for the card before checking it, as other tests do. One crashed every time here and now passes 16
  of 16 in Firefox. The other never crashed here, so only GitHub's runs can show that it is fixed.
- One, in WebKit, pressed Tab 40 times in the quarter second after Pause when the map cannot be used
  yet, as designed. The test now waits for the map. It failed 19 of 30 times here and now passes 30
  of 30.

Second run, 2026-12-18 (ea46678, with those fixes): all 1,086 passed, in 6 minutes, and the three
fixed tests passed first time. One other test passed only on a second try: entry 14's Firefox crash
again, during the accessibility scan after signing out (`z-stage3-walks.spec.ts`, walk (e), 1440px).
It passes 16 of 16 in Firefox here, so it is left as it is.

## 78. List and Table are not offered for a type a person keeps only one of (triage B4), 2026-12-22

The card "How should … be shown?" offered List and Table for a piece whose data type a person
keeps only one of, such as settings or a profile. Such a piece could never show more than one
row.

As built:

- On that card the List and Table tiles are grayed out with "for a type a person keeps several
  of", as other tiles are when they don't fit (`src/templates/t12-realization.ts`). When the
  piece shows several data types, the tiles are grayed out only if a person keeps one of each.
- The exception: a piece that shows other people's records keeps both tiles, since a list of
  everyone's profile has many rows.
- Not changed: Gallery, Calendar and Checklist, which also show many records, are still offered
  for such a type. Designs saved before the change keep any list or table they have.

Leaving the other three kinds alone was ruled by the user, 2026-12-22. The wording and the
exception were chosen here, open to review.

Tested here: the type check; all 1,463 unit tests, two of them new; the 36 browser tests in
`b4-components-forming-and-realizing.spec.ts` and `d-inlay-use-a-published-component.spec.ts`.

Tested by the user on staging, 2026-12-23, after the full browser run passed on GitHub. `main`
fast-forwarded to `staging` and pushed (f5e0b2c live).

## 79. A script takes pictures of the site, for the project dashboard, 2026-12-27

Stage 3 of the project dashboard (roadmap H). `npm run shots` runs the site here with the fake
account, walks to each of 32 screens the way a person would, and saves a picture of each at 1360
and 390 pixels wide, the widths the dashboard shows a drawing at. It takes about 20 seconds.

As built, in the website repo:

- `e2e/shots/shots.ts` lists the pictures. Each entry checks that it reached the right screen, so
  a screen that breaks gives a failure, not a wrong picture.
- The pictures and a record of them (`shots.json`: when, from which commit, and why one failed) go
  in `shots/`, which git ignores.
- It has its own Playwright config (`playwright.shots.config.ts`), so the browser tests here and on
  GitHub do not run it.
- The dashboard-opening helper in `e2e/n6-dashboard.spec.ts` moved to `e2e/support/dashboard.ts`, so
  both can use it.

Chosen here, open to review:

- In `notes/scenarios.md` the Picture column replaces Built. A step names its picture, or says
  `planned`, or `no picture` for the two steps at the person's own server.
- A step whose picture fails is marked "Not confirmed", not planned, since a failure can be the
  script's own fault.

Tested here: the type check; the import check; the 48 dashboard browser tests in the three browsers;
the full set still counts 1,086 tests. With one picture broken on purpose, the four steps that use
it were marked "Not confirmed", and built again once it was put back.

Pushed to `staging` (5167001), where the full browser tests passed on GitHub, 2026-12-28. Not yet on
`main`; nothing on the live site changes with it.

## 80. A write-up of how the site is built, checked against the code, 2026-12-29

Stage 4 of the project dashboard (roadmap H). `docs/architecture.md` in the website repo describes the
code as it is, with nine diagrams: what the worker does with a request, the folders and which may use
which, where things are kept, the pages, what happens at an answer, a sign-in, a save and Generate, and
the patterns that repeat, one example file each. For reasons it points to `builder/ui-spec.md` § 3.

As built:

- `npm run check:docs` in the website repo, now part of `npm run check`, fails when the write-up names a
  file or folder that doesn't exist, or when its table of addresses differs from what `src/ui/routes.ts`
  does. Tested on a copy: a renamed file, a changed address, a new page and a missing table each fail it.
- The dashboard's "How it's built" page draws the write-up. A box or a file's name opens that file.
- Each item in `notes/build-plan.md`, _In flight_, has a "Touches:" line naming the parts of the website it
  changes, and the page marks those parts. It warns when a line names something the website doesn't have.
- The dashboard now has two packages, `marked` for the text and `mermaid` for the diagrams, at fixed
  versions. Only this page needs them; without them it says to run `npm install`.

Chosen here, open to review: the "Touches:" lines for work not yet built (F6, and F20's starter set) are
a reading of the notes and the trials, not of finished code.

Where the code and `builder/ui-spec.md` § 3 disagree, both left as they are:

1. Item 9 puts built apps at `/apps/{handle}/{app}` on the wizard's own address, with their
   client-metadata documents there too. Each app has a subdomain of its own and serves its own document
   (entry 54).
2. Items 1 and 9 give the worker three routes. It also deploys and takes down apps, serves them, gives
   the site's identity document and the shared libraries, and redirects old app addresses.
3. Item 9 rejects a staging mode. There is a staging copy, with a setting that says so (entry 69).
4. Item 7 lists seven steps for Generate. Four run: publish, build, deploy, download. Permission, placing
   on the dashboard and listing wait for the personal page and the library (entry 40 point 1).
5. Item 7 says the finished AppSpec is all the generator receives. It is also told how to name new
   lexicons, and it fetches the definitions of Inlay components itself.
6. Not built: the public page at `/@handle` (item 9), and signing for the dashboard's apps (item 6).

Two comments in the code are out of date: `worker/env.ts` says the README lists the worker's settings, and
`src/ui/lookups/lexicon-garden.ts` says the worker's matching route is still to come.

Pushed to `staging` (1d84ac2), where the full browser tests passed on GitHub, 2026-12-29. Not yet on
`main`; it changes nothing on the live site.

## 81. The site counts page loads, 2026-12-30

Stage 5 of the project dashboard (roadmap H), first part. The worker counts page loads of the site and of
built apps, and calls to publish, deploy and undeploy with the status each got (`worker/count.ts` in the
website repo). The counts go to Cloudflare's count store, one for the live site and one for staging, kept
three months. No cookie and no script in the page. If counting fails, the page is served as usual.

A page load is a request the browser marks as opening a page, which leaves out most bots. It isn't a count
of people, and coming back from signing in is one more load.

Chosen here, open to review:

- A built app's load is counted without the app's name, since its address holds its author's handle. So the
  dashboard can show loads of built apps together, not app by app.
- The sending site is named only when it is on a short list (Bluesky, Google, GitHub and the like);
  any other counts as "other". A person coming back from signing in can arrive with their own server's
  address, which may be theirs alone. Passed over: naming every sending site, which would show blogs that
  link here.
- Country is kept for page loads, not for the three calls, which only a signed-in person makes.
- A builder page counts as one, without the app's key. The landing and the dashboard count together: they
  share an address, and the worker isn't told who is signed in.

Tested here: the type check; all 1,470 unit tests, seven of them new; the write-up and import checks; the
worker run locally.

Pushed to `staging` (d4e2c8e), where the full browser tests passed on GitHub, 2026-12-30. The user opened the landing, two builder pages and a built app
there, and each was counted with the right page, sender and country. On 2026-12-31 the user generated a small
app there and deleted it: the publish, deploy and undeploy calls were each counted once, with status 200.
Not on `main`: counting on the live site waits for the user's go-ahead.

## 82. Nothing kept that could point to a person (asked for by the user), 2026-12-31

Changed in the website repo:

- **Only daily totals are counted** (`worker/count.ts`): loads of each page, loads of built apps together,
  and each call by its status. No row for a visit, no time of day, no country, no sending site. They are in a small
  Cloudflare database (D1).
- **Requests are not logged** (`wrangler.jsonc`). Cloudflare's request logs turned off. Errors are logged, without the handle, app or type name the code used to add.
- **The sign-in box no longer remembers handles** (entry 48's list of the last five), and clears the list earlier versions kept. Suggestions while typing stay. A "remember me" tick box could bring it back.

Chosen here, open to review: dropping the remembered handles rather than adding a tick box; making the
database's table from the worker, so there is no setup step to forget.

`notes/privacy-page.md` is a draft of a privacy page.

Tested here: the type check; all 1,469 unit tests; the write-up and import checks; the 98 browser tests of
sign-in, the header and generating, in Chromium; the built worker run locally, where five requests gave the right totals.
Pushed to `staging` (3cd3c36), with its own database, `appspec-counts-staging`.
The full browser tests passed on GitHub at a1ae831, which fixes the sign-in box's test in Firefox.
After the user opened staging, its database held two totals for the day and nothing else: 3 loads of `/`, 1 of a built app.
No request was logged there.

What an error log holds was checked on a temporary worker with the same settings, since deleted: the
message, the time, the method and the address asked for, without its query. No IP address, country or
headers. Since an address can hold an app's key or its author's handle, a count that fails is no longer
logged at all.

The privacy page is built at `/privacy` (`src/ui/privacy.ts`, its words in `src/templates/privacy-words.ts`), the
same for everyone and shown without asking who is signed in. Chosen here, open to review: a small "Privacy"
link under the opening card and the sign-in card, and an entry in both menus, last in ☰ and above Sign out
in the handle's; each opens a new tab, so nothing half typed is lost. Loads of it are counted by name.
`builder/ui-spec.md` doesn't name the page or its links yet.
Pushed to `staging` with the change above (590b523, cdb7f69, 72c2073), where the full browser tests passed on
GitHub, 2027-01-01.

Before the live site: the user looks at staging.starting.place/privacy; make the live database and put its id
in `wrangler.jsonc`; set the page's "Last changed" date; then everything on `staging` goes together. Nothing goes to `main` without 3cd3c36: its
setting is what keeps request logs off at each deploy.
