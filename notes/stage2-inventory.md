# Stage 2 inventory: the builder's other parts, and what each needs

Written 2026-11-28 for planning stage 2 of `builder/ui-spec.md` § 5 item 6 point 1 (lines
2109-2136): Back, Skip for now and pause; changing and deleting; the manual workflow; the
incomplete list; "Edit as text"; export and open a file; the phone layout; errors and notices.
Ahead of them, the engine catch-up § 5 item 10 point 1 names (lines 2194-2227), and the
carry-over fixes from stage 1 (`notes/experiment-log.md`, "Stage 1 status" and entry 10). Not
in stage 2: sign-in, saving to a repo and the header's saved mark (stage 3), the generate
dialog (stage 4), the personal page, tours and the landing.

Code paths are in `../appspec-wizard-deploy` (written `wizard:`); design paths are in this repo.
Line numbers are as of the two repos' heads on 2026-11-28 (engine `b675b95`, design `8ba0d13`).
A **Gap** is a place where no ruling and no drawing gives the words or the look; each is
listed again in part 4. None is decided here.

## 0. What the code has today, in one paragraph

The engine (`wizard:src/engine/engine.ts`) offers `nextQuestion`, `answer`, four out-of-loop
events (`newLineOfThought`, `revisitFields`, `revisitRead`, `combineComponents`, lines
384-505), `requestGeneration` (507), `save`/`load` of the snapshot (573-625), `holes` (630,
fifteen records) and `gateItems` (749, the gate's three cases, experiment-log entry 5). It has
no skip step, no door for a changed document, no deletion and no preview; its sweep (`sync`,
513-570) is private. The browser session (`wizard:src/ui/session.ts`, 75 lines) has the guard
that restores the engine on a refusal, and nothing else: no Back stack. The page
(`wizard:index.html`) has no header, no menu and no Generate button. `wizard:src/ui/workspace.ts`
draws the left box and the map from the snapshot after each answer and opens the card; Back
works only inside one question's run of cards (`given`, lines 98, 170-230), and a refused
answer leaves the card as it was with no message (188-193). `card.ts` draws Back and the
button, no Skip, no links (74-83). Nothing on the map can be selected, clicked or edited, and
no item carries an incomplete mark. No CSS rule changes the layout below 1024px. The view type
already carries the optional `layout` tree (`wizard:src/types/appspec.ts:829-853`) and the
validator checks it (`wizard:src/engine/validate.ts:1152-1200`); no code writes one.

## 1. Engine catch-up (§ 5 item 10: documents first, then the engine, each ahead of its UI)

### E1. The document door, the forgetting rule, deletion and its preview, the widened list

- **Spec.** § 3 item 3 (ui-spec lines 1390-1476), five parts: one door taking the whole
  document; nothing below a changed item touched; the engine forgets the questions asked about
  the edited item only; deletion performed by the engine with § 1 item 18's two cascade rules
  (an answer leaves every requirement it pointed at; a requirement goes with its last answer);
  a trial run on a copy that returns the new incomplete entries, for a deletion and for a
  changed item (2026-11-23); one incomplete list, each record naming the item, what is missing
  and the fix offered; the advanced panel's Apply as a by-id diff. § 3 item 4 (1477-1493): the
  UI takes the snapshot, applies one change, hands it in. § 5 item 10 point 3 (2219-2223): the
  table of which ledger entries each kind of edit clears is drafted in the task and shown to
  the user at task-ready.
- **Flow and decisions.** `notes/wizard-flow.md` T19 (lines 1315-1376) already holds the
  three gate cases and the four dangling cases with their choices. Owed to the flow (roadmap C4
  lines 146-156, 236-243): the resync and the forgetting rule under *Two layers* (line 45; not
  there); at T19, the entry for an answer not yet a requirement (2026-11-22), the entry for a
  list sorted, filtered or started from a removed field (2026-11-23), and the remove-or-fix-by-
  hand card. `schema/v0.md` § Validity already accepts a reference to a gone item in a working
  document (lines 1418-1423). Decisions: 2026-11-07 (later), line 8228; 2026-11-22 (third),
  10226; 2026-11-23 (second), 11086 (the check at Save, the renamed field carried into reads).
- **Code today.** `holes()` has the fifteen holes (`engine.ts:630-747`); `gateItems()` the
  three gate cases with sentences "Nothing in the app is built for this requirement yet." etc.
  (749-768). A record is `{ where, path, sentence }` (`wizard:src/engine/problems.ts`); it has
  no item kind and no fix. `validate.ts` is the one whole-document check the door needs.
- **Missing.** The door (validate, swap in, drop session state and the outstanding question
  naming a gone item, forget, sweep); delete with the cascade; the preview for a deletion and
  for a changed item; the dangling cases, the answer-with-no-requirement entry and the
  removed-field entry in the list; a fix on each record; the by-id diff; the field rename
  carried into reads. The ledger keys to forget are `askedKey(template, target)` in
  `session.asked`.
- **Gap.** The fix line of each record. ui-02 and ui-04 give five ("Decide whether this is
  something the app must do, or leave it as a note.", "Open the data type and choose.", "Bind
  it to a data type, or delete it; the Generate list will ask.", "Point it at a requirement, or
  delete it; …", "Build it again, remove it, or mark it covered; …", `ui-04` lines 728-745,
  `ui-02` lines 200-232). The fifteen holes' and the gate items' fix lines are unwritten.

### E2. One skip for every card

- **Spec.** § 1 item 5 (lines 228-244): Skip for now in the bottom row; the engine writes
  nothing and marks the question asked; it refuses a skip on the three cards that show none.
  § 3 item 2 (1375-1377): Back steps over a skip like an answer.
- **Flow and decisions.** wizard-flow lines 163-171; decisions 2026-11-28 (second and third),
  lines 12619-12675; roadmap C4 lines 205-210. T6 names T15 to follow a skip (flow line 459).
- **Code today.** T6 still takes `{choice:"skip"}` and keeps `session.skippedData`
  (`wizard:src/templates/t6-attach-data.ts:26, 191, 232, 278, 308`; note at 47-48).
- **Missing.** `Engine.skip()`, each template's list of what follows a skip, the refusal on
  T13/T16/T11 in the three named situations, T6's choice and `skippedData` retired, replays
  updated.
- **Gap.** T1's card shows no Skip (ui-spec line 653; wizard-flow line 236 "Neither can be
  skipped"), but the 2026-11-28 (third) ruling names only the three questions. Whether the
  engine refuses a skip on T1 would need that ruling extended.

### E3. The saved record's shape and version

- **Spec.** § 3 item 5 (lines 1494-1544): the whole snapshot as one record, the document under
  one field and the bookkeeping under another; a schema version number; the engine upgrades an
  older version on load step by step and refuses only a newer one; the record type's name is
  the build's. § 1 item 9 (307-329): export is the document alone.
- **Flow and decisions.** roadmap C4 lines 157-160 (`schema/v0.md`: the version number; not
  there). Decisions 2026-11-07 (§ 3 item 5).
- **Code today.** `EngineSnapshot` is `{ doc, session, worklist, current? }`
  (`engine.ts:261-266`). The document already carries `appspec: "0"`
  (`wizard:src/types/appspec.ts:78`). `Engine.load` takes a snapshot only (`engine.ts:600`).
- **Missing.** The record shape with its two fields and version; the upgrade chain (empty at
  version 0, with its test); refusal of a newer version as a record the UI can show; starting a
  session from a document alone (opening a file).
- **Gap.** Whether the version is the document's own `appspec` field or a field of the record.
- **Gap.** Opening a file hands the engine a document with no ledger. Answers the flow keeps
  only in the ledger then come back as questions: T17's "I add them myself" (flow lines
  766-767), T6's "Nothing else", the whose-records answer "only mine", a declined menu (T10).
  ui-04's knob note (line 297) expects a published copy to open with no marks and Generate
  enabled. Nothing rules what a file's document is asked again.

## 2. The UI pieces

### U1. Back across questions, Skip for now, pause, and the header

- **Spec.** § 1 item 5 (228-244): the bottom row Back, Skip for now, Next; under it two links,
  pause ("workflow: paused" in the header, Resume restores the dialog exactly) and exit into the
  manual workflow. § 3 item 2 *Back* (1365-1389): a stack of snapshots through the current run,
  a run ending at anything done outside a card; a pause alone does not end it; in memory only.
  § 1 item 7 (252-283): the finished card's Back, and Close pausing as Pause does. § 1 item 16
  (745-758): the header names the workflow, Resume beside it when paused.
- **Drawn.** `mockups/ui-09-question-cards.html` bottom row (line 256: Back, "Skip for now",
  Next; no Skip on F's name card, line 371); `ui-04-layout-d.html` header (lines 305-316:
  "workflow: dialog", Resume, "Switch to dialog workflow", ☰ titled "Save to PDS · Export · Open
  a file") and the card's links "Pause" and "Exit to manual" (line 439). Appendix B header row
  (line 3924).
- **Code today.** Back inside one run only (`workspace.ts:170-230`); the finished card has
  Close only (`wizard:src/ui/finished-card.ts`); no header element in `index.html`.
- **Missing.** The Back stack in `session.ts` (an entry before each card, the run's card
  answers kept with it so Back lands on the last card of the previous question); Skip on every
  card but T1 and the three; the two links; the header with the app name, the workflow name,
  Resume and the ☰ button; Back on the finished card.
- **Gap.** Back over a question that ran silent (T15 and T20 in the common case,
  experiment-log entry 4): whether Back steps over it to the last card shown.
- **Gap.** The header as built in this stage: "Untitled app" before T1 and the ☰ menu open with
  its entries are not drawn (Appendix B line 3924).

### U2. Changing an item: selecting, the inline forms, the data type's form

- **Spec.** § 1 item 17 (761-809): pause, click, edit, resume; an answer or requirement in the
  left box's inline form, a component or view in the diagram, a data type in its form; the same
  forms in the paused dialog and the manual workflow. The data type's form in full (783-809):
  480px panel with an arrow, Save/Cancel/Esc/×, the field rows, the name-in-use sentences, the
  "Working together" row, the check at Save ("Save anyway" / "Go back"), the adopted type's
  form. § 1 item 14 (581-590): trace lines for the selected item. § 4 item 4 point 2
  (1924-1939): each map item a keyboard stop that speaks its name, kind and connections.
- **Drawn.** `ui-04` paused knob (click an item, lines both ways; script 612-628);
  `ui-30-data-type-form.html` `#new`, `#adopted` and the moments `-ref`, `-list`, `-catalog`,
  `-dup`, `-warn`, `-closed`, `-shared`, `-nohover` (Appendix B line 3941).
- **Flow and decisions.** decisions 2026-11-23 (second), line 11086.
- **Code today.** No selection, no trace lines, no forms. The ten field kinds' words exist for
  the T9 card (`wizard:src/templates/t9-field.ts`), shareable as stage-1 inventory part 2
  noted.
- **Missing.** Everything above; each commit goes through E1's door, the form's Save through
  E1's preview first.
- **Gap.** The edit forms for an answer, a requirement, a component and a view: ui-04 draws
  only the two add forms ("Add answer", "Add requirement", lines 330 and 340); nothing draws
  renaming a component or view, or changing a component's look.
- **Gap.** The form's Private switch (ui-30, § 7 item 12) has no field in the schema (roadmap
  C11 line 689, "once C6 is adopted"). Build it, hide it, or wait.

### U3. Deleting an item

- **Spec.** § 1 item 18 (811-854): a × on hover (always without hover) on answer and
  requirement cards, data type cards, component tiles and view tabs, in paused or manual, never
  on the first answer; the Delete button in the data type's form; an inline Remove / Keep
  confirm naming what is left incomplete, second line "Marked incomplete:"; only the item goes,
  with the two cascade rules; the dangling marks and hover text.
- **Drawn.** `ui-04` (the ×, the confirm, the marks: script 692-751, words "Delete this
  answer and its 2 requirements (…)?", "Marked incomplete: …. Nothing else is removed.",
  "Nothing depends on it."); `ui-30` `#new-delete`; `ui-02` for the dangling component's row.
- **Code today.** None. **Missing.** All of it, on E1's delete and preview.
- **Gap.** The × always shown on a screen without hover is built from the words (Appendix B
  line 3942), not drawn.

### U4. The manual workflow and editing a view's layout

- **Spec.** § 1 item 16 (745-758): clicking a column widens it and shows the add/edit form
  under its items; a tile dragged into a view, reordered, moved across views; a view's layout
  edited; no data connection drawn by hand; switching back picks up from the document. § 1
  item 4 (184-226): the tree of rows and columns, "+ col" with its ghost and the text "…click it
  for one row; esc to cancel", "+ row", the slot × with its inline confirm, rows normalized
  afterwards; the device toggle and the lock band. § 1 item 12 (488-507) and § 4 item 4 point
  1 (1897-1922): moving a component by taps ("Place", "Move", "picked up", "Put it back", the
  24px strips) and by keys ("lands here", the spoken sentence). § 6 item 14 (2331) and item
  16 (2348). Roadmap C9 (lines 512-548) and C10 (550-575); experiment-log entry 1 (the tree,
  the breakpoints) and entry 12 (the schema wording not yet in `schema/v0.md`).
- **Drawn.** `ui-04` manual knob (tiles draggable, slots, "+ col", "+ row", ghost, slot ×,
  the "+" tab "Add a view", line 389; script 629-828); `ui-29-move-tile-taps-keys.html`
  frames A and B, `#rest`, `#selected`, `#picked`.
- **Code today.** `wizard:src/ui/map/views.ts` draws tabs, the toggle and each component as a
  full-width row (lines 1-11, 42-173); no lock, no editing. `components.ts` draws tiles only.
- **Missing.** The workflow switch; the add forms; drag, taps and keys; the layout editing
  writing `layout` through E1's door; the lock band (UI state only); a view's three trees
  written when first edited.
- **Gap.** Entry 1 says each of a view's three trees holds exactly the view's components, once.
  § 1 item 4 lets a person edit one size with the lock off, so removing a component's slot at
  desktop alone, or placing a component only on mobile, breaks that rule. Which gives way is
  unruled (entry 1 is my call; the spec is the user's).
- **Gap.** Adding by hand. A requirement must come from an answer (§ 1 item 18, lines
  836-838), but ui-04's form asks only "Name": which answer, and which kind (write, read,
  show, use), are not drawn. Nothing draws adding a component (and choosing its look), adding a
  data type in the manual workflow (ui-30 opens from an existing card), or naming a new view.
- **Gap.** The out-of-loop events have no control on the map: new line of thought (stage-1
  inventory 5.5), revisit a type's fields, revisit a read, combine two components.

### U5. The incomplete list, the marks and the Generate button

- **Spec.** § 1 item 6 (246-250): a large modal from the disabled Generate button, every
  incomplete item with detail, three actions: close, continue in the dialog, continue in the
  manual workflow. § 1 item 4 (217-224): the item mark (a dot and border in the warning
  color, hover text), the empty column's dashed note, Views opening with that note; Generate
  lower right. § 3 item 3 *One incomplete list* (1440-1465): one list feeds the modal and the
  marks; the gate's card offers remove or fix by hand, which opens the item's form. § 1 item 7:
  Generate enabled with the finished card.
- **Drawn.** `ui-02-incomplete.html` (on the builder as ui-04 draws it; not its five columns):
  the modal "Not ready to generate yet", "N things are still incomplete. Each one is listed
  under the column it lives in.", groups by column, "go to it →", the hint "Continuing in the
  dialog picks up at the first of these.", Close / "Continue in manual workflow" / "Continue in
  dialog workflow" (lines 256-280); the count "N things still incomplete" beside Generate (250).
- **Flow.** T19 (wizard-flow 1315-1376): the prompt is "*(phrasing TBD)*"; choices per case.
- **Code today.** `holes()` and `gateItems()` exist; `session.finished()` uses them
  (`session.ts:58-62`). No marks, no Generate button, no modal, no T19 card (T19 has no `run`).
- **Missing.** The marks on every map item and text card; the corner button and count; the
  modal; "go to it" selecting the item; "Continue in dialog" arming the gate (`requestGeneration`)
  and T19's cards; all on E1's records.
- **Gap.** T19's card: its words per case and its look (not drawn; stage-1 inventory row T19).
- **Gap.** What the enabled Generate button does before stage 4 builds the generate dialog.

### U6. "Edit as text"

- **Spec.** § 1 item 8 (285-305): from the ☰ menu; a panel over the workspace that pauses a
  running dialog; the document alone, pretty-printed, in a plain editable box; Apply (with a
  warning that a direct edit is for someone confident of its effects) and Cancel; on a failed
  Apply the errors listed above the text, each with its path; after Apply the panel closes and
  the map redraws. § 3 item 3 *The advanced panel* (1466-1472): Apply goes through the door as
  a by-id diff; removing the first answer brings back the opening question. § 3 item 8
  (1664-1700): one validator for both paths.
- **Drawn.** Nothing (Appendix B line 3932).
- **Code today.** The validator's records carry a path (`validate.ts`). **Missing.** The panel,
  the menu entry, Apply through E1.
- **Gap.** The panel's look and the warning's words; how a text that is not JSON at all is
  reported (no path to give).

### U7. Export and open a file

- **Spec.** § 1 item 9 (307-329): Export from the ☰ menu downloads the document alone as
  `<app>.appspec.json`, no dialog, at any time. Open a file: three doors; in this stage only the
  menu's (the shelf is stage 5, the opening card's link stage 6). A person not signed in holds
  one app, so opening from the menu replaces it after an inline confirm that offers Export
  first. § 1 item 13 (532-541): a file that will not open shows the reason in place, and the
  app already open is untouched.
- **Drawn.** Only the other doors (`ui-17` scene 9, `ui-13` form A). Not drawn: the replace
  confirm, the reason in place (Appendix B line 3933); decisions 2026-11-22 (ninth), line
  10530: the reason is built from the words.
- **Code today.** `main.ts` resumes from a snapshot handed to the page (lines 14-27), the same
  resume a file will use. **Missing.** Both menu entries, the download, the file picker,
  starting from a document (E3), the confirm, the reason.
- **Gap.** The file name for an app with no name, and how a name becomes a file name.
- **Gap.** The replace confirm's sentence (§ 6 item 17, line 2352, gives notice sentences to the
  worker; this one is listed for review).

### U8. The phone layout

- **Spec.** § 1 item 12 (474-507): below 1024px the workspace is an accordion of three panels
  (answers, requirements, the diagram) with Generate pinned below; the diagram stacked, the
  arrows run up and down, no trace lines; a card opens its panel with the card at the top; the
  toggle starts at mobile; drags work by touch; a slot's buttons show on a tap. § 7 item 19
  (3763): one line at 1024px for the whole wizard; above it the desktop layout folds its text
  column and scales its preview.
- **Drawn.** `ui-10-narrow.html` phone 2; `ui-24-builder-responsive.html` below 1024px;
  `ui-26-phone-slot-controls.html` phone B (Appendix B line 3936).
- **Code today.** No media query for the layout (`wizard:src/ui/styles/`: only reduced-motion
  rules). **Missing.** All of it; best built after U2-U5 so their forms and modal are styled
  once.
- **Gap.** The data type's form on a phone (ui-30, not drawn); the incomplete modal and the
  text panel at phone width (not drawn).

### U9. Errors and notices

- **Spec.** § 1 item 13 (509-577) and item 21 (872-927). For this stage: the engine refusing
  an answer or failing to produce a question (the card keeps its body and the answer, a failure
  strip under the body gives the reason as returned, Next becomes Retry, the map stands); a
  failure the page did not expect (the banner in the error color with Reload); the network gone
  (the banner "Can't reach the server" with Try now; with no saving yet it touches only the
  lookups, which already fail in their cards, experiment-log entry 13); a file that will not
  open (U7). Leaving the page: a person not signed in is never asked (lines 525-530), so
  nothing to build before stage 3. § 6 item 17 (2352): the worker writes each notice's
  sentences, listed at the merge.
- **Drawn.** `ui-11-notices.html` scenario A step 2 (the strip: "The wizard couldn't take
  this answer" / "Nothing has changed in your app. Retry sends it again; Back returns to the
  previous question." / the reason, line 237; Back and Retry, line 232), B step 3 (search
  failure), C (the banner, lines 267-268).
- **Code today.** Refusal records come back from `session.answer` (`session.ts:44-56`) and are
  dropped (`workspace.ts:188-193`); the lookup cards' failure block exists
  (`wizard:src/ui/styles/search.css:141-160`, `controls/inlay-search.ts:143`).
- **Missing.** The strip and Retry on the card; the banner element under the header and a
  page-wide catch for an unexpected error.
- **Gap.** What Retry does after a refusal that will refuse again (the reason is the
  person's answer, not a passing failure): the drawing shows Retry only for an engine fault.

## 3. Carry-over fixes from stage 1

| Fix | Where it is | Ruled by | Note |
|---|---|---|---|
| A type's field and read lines sit outside its box | `wizard:src/ui/map/data.ts:108-190`, `styles/map-data.css:78-100` | § 1 item 4; ui-04 lines 350-366 | Seen in screenshots (log, "Stage 1 status"). |
| An open card can cover the Components column | `placeCard`, `wizard:src/ui/card.ts:161-188` | § 1 item 5: overlap the neighboring region, never the active one | The "none" side (over the item with no arrow) is the likely cause. |
| Back across questions | U1 | § 3 item 2 | Belongs with U1, not a fix of its own. |
| T15's join and wire choices | `wizard:src/templates/t15-group.ts:24-45, 100-110` (the run offers one card only) | flow T15; DQ-53, DQ-62 | **Gap:** the cards' words (entry 3's practice: chosen and logged). |
| An existing page as the detail page | `wizard:src/templates/t11-parameterizes.ts:184-200` (accepts `detailViewId`; the run always makes a new page) | flow T11 | **Gap:** the card's words. |

## 4. Dependencies, a task split, and the gaps

### (a) What must land first

1. Prose before engine (§ 5 item 10 point 2): wizard-flow's resync and forgetting rule, the
   two new T19 entries and its card; `schema/v0.md`'s version number and the layout wording of
   entry 12. Small; one task in this repo, or done by me before the engine tasks start.
2. E1 before U2, U3, U4, U5 and U6: every edit, deletion, mark and Apply goes through its door,
   preview or records.
3. E3 before U7's Open a file (Export needs only the document, so Export can land early).
4. E2 before U1's Skip button; U1's Back stack needs nothing from the engine.
5. U1's header before U6 and U7 (their entries live in its ☰ menu) and before U9's banner (it
   sits under the header).
6. U8 last among the UI pieces, after the forms, modal and layout editing exist.
7. The carry-over fixes and the T15/T11 cards need nothing and can run in the first wave.

### (b) A suggested split into eight tasks, in three waves

| Task | Scope | Main files | Shared files it touches |
|---|---|---|---|
| **A. Engine door** (wave 1) | E1 whole, with the forgetting table for the user | new `wizard:src/engine/door.ts`, `problems.ts`, `holes`/`gateItems` in `engine.ts`, `t19-generation-gate.ts` | `engine.ts` (with B) |
| **B. Engine skip and record** (wave 1) | E2 and E3 | `support.ts`, `t6-attach-data.ts`, the replays, new `wizard:src/engine/record.ts` | `engine.ts` (with A: B keeps to `answer`/`save`/`load`, A to the new door and the lists) |
| **C. Card and header** (wave 1) | U1 and U9 (strip, Retry, banner) | `session.ts`, `card.ts`, `finished-card.ts`, new `wizard:src/ui/header.ts`, `index.html` | `workspace.ts`, `styles/card.css` |
| **D. Stage-1 leftovers** (wave 1) | section 3: the map's fit, the card's place, T15's join and wire, T11's existing page | `map/data.ts`, `map-data.css`, `t15-group.ts`, `t11-parameterizes.ts` | `card.ts` `placeCard` only (with C) |
| **E. Changing and deleting** (wave 2) | U2 and U3: selection, trace lines, inline forms, the data type's form, ×, confirm, dangling marks' hover text | new `wizard:src/ui/forms/`, `text-cards.ts`, `map/data.ts` | `workspace.ts`, `map/components.ts`, `map/views.ts` (the × on tiles and tabs) |
| **F. Manual workflow and layout** (wave 2) | U4: the switch, add forms in the diagram, drag/taps/keys, layout editing, lock band | `map/views.ts`, `map/components.ts`, new `wizard:src/ui/layout/` | `header.ts` (the workflow name), `workspace.ts` |
| **G. Incomplete list and text** (wave 2) | U5 and U6: marks, Generate button and count, modal, T19's cards, the text panel | new `wizard:src/ui/incomplete.ts`, `wizard:src/ui/text-panel.ts`, a T19 `run` | the map modules (a mark class on each item), `header.ts` (the menu entry) |
| **H. Files, then the phone** (wave 3) | U7, then U8 | new `wizard:src/ui/files.ts`, `main.ts`, a new phone stylesheet | `header.ts`, `workspace.ts`, every stylesheet |

E and F both add the × and selection to tiles and tabs: give selection and the × to E, and
the drag and layout controls to F, or run F after E. An integration task after wave 3 merges,
reconciles `workspace.ts`, and adds whole-app walks: pause, change, delete, finish by hand,
export and open the file again, all in three browsers and at phone width.

### (c) Gaps needing a design call

1. Opening a file with no ledger brings back the questions whose answers live only in the
   ledger (E3). The biggest: it decides whether a finished file opens finished.
2. The three layout trees each holding exactly the view's components, against editing one size
   with the lock off (U4). Entry 1 is my call and can change; say if the spec should.
3. Adding by hand: a requirement's answer and kind; adding a component, a data type in the
   manual workflow, a view's name (U4). None drawn.
4. Editing a component or a view: rename, change its look (U2). Not drawn.
5. The fix line of each incomplete record beyond ui-02's and ui-04's five; T19's card words
   and look (E1, U5).
6. Whether the engine refuses a skip on T1 (E2; would need the 2026-11-28 ruling extended).
7. Back over a silent question (U1).
8. The header in this stage: "Untitled app", the ☰ menu open; what an enabled Generate does
   before stage 4 (U1, U5).
9. The "Edit as text" panel's look and warning; a text that is not JSON (U6).
10. The record's version: the document's `appspec` field or the record's own (E3).
11. The Private switch with no schema field (U2).
12. The export file's name; the replace confirm's sentence (U7).
13. The out-of-loop events' controls on the map, new line of thought among them (U4).
14. Retry on a refusal caused by the answer itself (U9).
15. Undrawn at phone width: the data type's form, the modal, the text panel (U8).
16. The words of T15's join and wire cards and T11's existing-page choice (section 3).

Items 12, 14's sentence and 16 are the kind § 6 item 17 and experiment-log entry 3 let me
choose and log; items 1 to 5 change what the builder does and are worth the user's eye first.
