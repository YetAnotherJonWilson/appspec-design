# Stage 1 inventory: every question the engine asks, and what the UI needs to answer it

Written 2026-11-28 for planning stage 1 of `builder/ui-spec.md` § 5 item 6 point 1: the rest of
the builder's question path, from the opening question to the finished card (§ 1 item 7), the
diagram filling in along the way. Not in stage 1: Back, Skip for now, pause, changing and
deleting, the manual workflow, the incomplete list, "Edit as text", export and open a file, the
phone layout, errors and notices, sign-in, saving, Generate, the personal page, tours and the
landing.

Code paths are in `../appspec-wizard-deploy` (written `wizard:`); design paths are in this repo.
Line numbers are as of the two repos' heads on 2026-11-28 (engine `caa0667`, design `2f3011f`).

How a question reaches the UI. `Engine.nextQuestion()` returns an `AskedQuestion`
(`wizard:src/engine/engine.ts:190-226`), built by `present()` (`engine.ts:749-791`): `templateId`,
`target`, `note`, `answerId`, `title`, `prompt`, `guidance`, and, where a template has finished
words, `explanation`, `partLabels`, `buttonLabel`, `exitLabel`; then `responseMode` (one mode or a
list, `wizard:src/templates/support.ts:173`), `choices` (each `{ label, secondLine?, value? }`,
`support.ts:190-195`), `groups` (headers over choices by label) and `proposal` (T10 only). Only T0,
T1 and T2 carry finished words in the engine (`support.ts:12-14`); every other template's `title`
is its internal title and its `prompt` a placeholder, several still holding literal
`<placeholders>` (T9, T11, T14, T15, T19). The answer goes in through `answer(payload)`
(`engine.ts:303-353`), checked by the template's `checks`, written by `mutate`, then checked whole
by `validate`. Payload shapes are catalogued in `wizard:docs/replay-authoring.md:101-400`.

The browser UI today (`wizard:src/ui/`): `card.ts` draws a card only for T0, T1 and T2
(`card.ts:26`), and only from three controls: a radio list whose every choice has a `value`, one
line of text keyed `name`, and a sentence box keyed `text` (`card.ts:44-58`, `190-192`).
`workspace.ts` draws only the Answers list (`workspace.ts:37-59`); the Requirements list and the
diagram are empty elements in `wizard:index.html`. After the first T2 answer the next question is
T3, `cardFor` returns nothing, and no card opens.

## 1. One row per template

"Values" means every choice carries a `value` the UI can send; "labels only" means the choices are
draft phrases and the UI must build the payload from the answer shape (DQ-78, roadmap C4: T3, T8,
T9-enum, T10, T11, T13, T15, T16). "Place" is § 1 item 15's rule: beside the region the card
changes, or beside the column the item will land in; centered for the two questions before any
item and for the finished card. A place in *italics* is not drawn anywhere; it is my reading of
the rule, not a ruling.

| Template | AskedQuestion as presented | Answer the engine accepts | Card drawn in, and where it sits | UI today | What the map shows after |
|---|---|---|---|---|---|
| **T0** Before your first app (fit) | `closed-choice`; 4 choices with values `{fit}` (`t0-fit-framing.ts:10-15`); finished title and explanation (`:37-41`). | `{fit: "core"\|"one-of-several-parts"\|"a-small-feature"\|"no-data"}` or `{}` (`:5-7`, `:46-51`). Sessions: `{"fit":"core"}` (`sessions/22-if-you-like.json` step 1). | ui-09 scenario F step 1; centered. | Yes (`card.ts:26`). | Nothing (writes nothing, `:52-55`). |
| **T1** Name and kind | `["closed-choice","free-text"]`; 3 choices with values `{archetype}` and second lines (`t1-archetype.ts:13-17`); `partLabels` `{name, description, archetype}`, `buttonLabel` "Open the workspace" (`:31-38`). | `{archetype, name, description?}` (`:5-10`). Sessions: 22-if-you-like step 2. | ui-09 F step 2; centered; no skip. | Partly: the optional `description` line is not drawn (`card.ts:53` draws only `name`). | Header name changes from "Untitled app" (not built yet); nothing in the diagram. |
| **T2** The first thing / Another thing / Anything else | `["free-text","closed-choice"]`; no choices; words differ by asking (`t2-intent.ts:45-76`); the re-offer carries `exitLabel` "That's everything". | `{id?, text}` or `{done: true}` (`:6-17`). Sessions: `{"id":"a1","text":…}`, `{"done":true}` (22-if-you-like steps 3, 86). | First asking drawn by `ui-17` scene 9's text card (landing, not stage 1) and placed beside Answers; the re-offer has no drawing of its own: *beside Answers*. | First asking yes; re-offer **no**: `exitLabel` has no control (`card.ts` never reads it), so a person cannot end intake. "New line of thought" event has no control. | A new answer card slides into Answers (`workspace.ts:37-59`). `{done}` changes nothing. |
| **T3** Sort the answer | `closed-choice`; 4 labels only (`t3-classify.ts:42-50`); placeholder prompt. | `{substrate: "data"\|"non-data", actor: "user"\|"app"}` or `{fanOut: RequirementType[]}` or `{answerZero: true}` (`:18-21`). Sessions: `{"substrate":"data","actor":"app"}` (22 step 4); `{"fanOut":["do-data","read"]}` (24-attempt1 step 4). Both escape = `{fanOut:["read","do-ui"]}` (`:83`). | ui-09 scenario H: two small cards "About this answer", 1 of 2 and 2 of 2, beside the answer in Answers; the second card's second lines depend on the first card's answer; two ways out end it on card 1. Words ruled in ui-spec § 1 item 15 (lines 673-690). | No. | Nothing in the document (session only, `:64-77`). An answer kept as a note (`answerZero`) stays in Answers. |
| **T3.5** One requirement or several | `["closed-choice","select-from-prior-text"]`; 2 choices with values `{mode}`, labels "keep-as-one"/"break-down" (`t3-5-granularity.ts:39-42`). | `{mode, requirements: [{id?, type?, description?}], attachRequirementIds?}` (`:6-30`). Keep-as-one: one entry per T3 cell, description defaults to the answer text (`:89-97`). Sessions: 22 step 5 (break-down), 24-refactor step 145 (keep-as-one). | ui-09 scenario I: card "From this answer" beside the answer, then for Several the pieces card (a repeating entry: box pre-filled with the sentence + kind dropdown + Add, a pick of an existing requirement + Add, "No more pieces"). | No. | Requirement cards appear in Requirements; the answer's line changes ("answer · 2 requirements", ui-04 line 326); an attached requirement gains a "came from" link (trace lines, stage 2). |
| **T4** Word an action | `["select-from-prior-text","free-text"]`; no choices; placeholder prompt (`t4-user-action.ts:25-27`). | `{description}` (`:4-7`). Sessions: 22 step 117. | ui-09 scenario D, beside the new requirement in Requirements; answer quoted above a pre-filled box. | No. | The requirement card's text changes. |
| **T5** Word what the app shows | `["free-text","select-from-prior-text"]`; no choices (`t5-display.ts:18-19`). | `{description}` (`:4-7`). Sessions: 22 step 6. | ui-09 scenario J (two explanations: saved information / nothing saved), beside the requirement. | No. | The requirement card's text changes. |
| **T6** Attach saved information (+ whose records) | `closed-choice`; computed choices with values: "nothing else" first on a re-offer, each data type by name `{choice:"existing", dataTypeId}`, "new", "already out on the network", "skip for now" (`t6-attach-data.ts:33-43`); no groups, no second lines. | `{choice:"existing", dataTypeId}` · `{choice:"new"}` · `{choice:"already-on-network", typeId?, name, nsid}` · `{choice:"skip"}` · `{choice:"nothing-else", readFrom?: "self"\|"set"\|"network"\|"derived"}` (`:7-27`). Sessions: all five forms (22 steps 12, 123, 129; trial-composer step 7; 24-refactor step 34 `{"choice":"nothing-else","readFrom":"network"}`). | ui-09 scenario K (headers "Already in this app" / "Or", second lines, re-offer leads with "Nothing else", an attached type greyed), beside the requirement; "Something already out on the network" opens scenario C (wide lexicon search card, then preview with "Adopt this type"), beside Data. The whose-records part is a card of its own: ui-09 scenario A step 1, beside the requirement, asked only of a read, on the "Nothing else" answer. | No. | existing: the requirement gains an edge to the type (no arrow yet; arrows follow components). new: nothing yet (a draft in the session). already-on-network: a data type card appears with no fields and "<nsid> · read only" (ui-04 line 362). whose-records: nothing for self; set/network/derived queue T13/T16. |
| **T7** Several or one | `closed-choice`; "yes"/"no" with values `{several}` (`t7-cardinality.ts:9-12`). | `{several: boolean}` (`:4-6`). Sessions: 22 step 13. | Not drawn (roadmap C4, second path step, card 7). Place ruled in words: beside Data, where the type will land (§ 1 item 15, line 647). | No. | Nothing (session draft). |
| **T8** Name the data type | `["closed-choice","select-from-prior-text","free-text"]`; labels "yes"/"no" only (`t8-name.ts:30-31`). | `{id?, name}` (`:5-9`); the yes/no has no payload. Sessions: 22 step 14. | Not drawn; choices owed (C4 card 8). *Beside Data.* Name-in-use sentence under the box (§ 1 item 15, § 2 item 5). | No. | A data type card appears in "App user's repo (PDS)", "record · 0 fields" (ui-04 lines 350-358). |
| **T9** Add a field | `["select-from-prior-text","free-text","closed-choice"]`; computed choices with values: 8 kinds `{fieldType}`, then per data type "reference to X" and "a list of references to X" `{fieldType, refTarget}` (`t9-field.ts:25-45`). No exit label for the loop's end. | `{fieldName, required, fieldType}` (+ `refTarget` for `reference` / `list-of-reference`) or `{done: true}` (`:12-17`). Sessions: text, number, date, enum, external-id, reference, list-of-reference, done (22 steps 15-22, 205; 24-refactor step 23). | ui-09 scenario E, beside the data type: four cards (name with "No more fields", the ten-row kind menu, "which type" for the two reference kinds, required or optional). Note the menu is ten fixed rows; the engine's list grows two rows per type. | No. | The field shows in the type's fields line and its count ("record · 3 fields", ui-04 lines 354-356). enum / object-list / external-id fields appear at once; a file field appears only after T9-media. |
| **T9-enum** Choices of a fixed-set field | `["free-text","closed-choice"]`; labels "<each authored value>"/"none" only (`t9-enum.ts:37-40`). | `{values: string[], tombstoneValue?}` (`:5-10`); the tombstone kept only when the type merges (`:55-58`). Sessions: 24-attempt1 step 18; replay `replay-02.test.ts:260` with tombstone. | Not drawn; choices owed (C4 card 10). § 1 item 15: a repeating entry with "add another" (scenario A step 4 is the pattern); the removal disclosure shown, not gating. *Beside the data type.* | No. | The field's values (not shown on the ui-04 card; only field names are). |
| **T9-media** File: upload or link | `closed-choice`; 2 choices with values `{storage}` (`t9-media.ts:9-12`). Target is the field name, not `type.field` (`:26`). | `{storage:"upload", accept?, maxSize?}` or `{storage:"external-link"}` (`:4-6`). No session uses it; `replay-03.test.ts:239`. | Not drawn (C4 card 11). *Beside the data type.* Upload's `accept`/`maxSize` have no drawn control. | No. | The file field appears now (blob, or text holding a URL). |
| **T9-object** Fields of a list of smaller records | `sub-flow`; no choices (`t9-object.ts:31`). | `{fields: SubField[]}` in one answer, each `{name, type, required, …}` minus object-list and the reserved kinds (`:5-12`; type at `src/types/appspec.ts:248-251`). `replay-03.test.ts:262-268`. | Not drawn (C4 card 12). Needs a repeating list of fields, each with the T9 kind menu minus "a list of …". *Beside the data type.* | No. | The sub-fields (the ui-04 card shows none; a line under the kind in ui-30 is the nearest drawing). |
| **T9-external-id** Outside catalogs | `free-text`; no choices (`t9-external-id.ts:28-29`). Queued only by T9. | `{authorities?: string[]}`; `{}` accepted (`:5-8`, `:30-34`). Sessions: `{"authorities":["tmdb"]}` (22 step 21). | Not drawn (C4 card 13). A repeating one-line entry. *Beside the data type.* | No. | Nothing visible on the ui-04 card. |
| **T17** Where a type's records come from | `["closed-choice","free-text"]`; 4 choices with values `{kind}` (`t17-origin.ts:24-29`); one long prompt holding four follow-ups (`:52-53`). | `{kind:"manual"}` or `{kind, sourceName, sourceRef?, derivesFrom?, provenance?, refresh?, onConflict?}` (`:5-21`). Sessions: manual (22 step 17), seeded (22 step 167); full form `replay-18.test.ts:127-129`. | Not drawn (C4 card 14). Needs a run of cards for a non-manual kind: name and reference of the source, owned types it reads (multi-select), per-record credit, once or recurring, on conflict. *Beside the data type.* | No. | Nothing for manual. Non-manual: `importedFrom` and `userEdited` fields appear on the type (`:79-86`). |
| **T18** Review of changed records | `["closed-choice","free-text"]`; no choices; prompt quotes two pre-filled sentences (`t18-conflict-review.ts:69-71`). | 12 keys: `{typeId?, typeName, referenceFieldName, snapshotFieldName, inboxRequirementId?, inboxRequirementDescription, inboxComponentId?, inboxComponentName, resolverRequirementId?, resolverRequirementDescription, resolverComponentId?, resolverComponentName}` (`:9-32`). `replay-18.test.ts:145-160`. | Not drawn (C4 card 15). § 1 item 15: pre-filled text to confirm or edit. *Beside Data.* | No. | At once: a new data type, two requirements, two component tiles (`:97-142`). |
| **T13** Which set of people | `["closed-choice","free-text","select-from-prior-text"]`; 3 labels only (`t13-read-set.ts:50-58`). | `{readId, returns: {dataTypeId, list} \| {dataTypeIds, list:true}, inputs?: TypedInput[], set: string[] \| "configured" \| {of:"input", input?, field}}` (`:16-22`; `ReadSet` at `appspec.ts:370`). `replay-02.test.ts:162-163` (`set:"configured"`). | Not drawn; choices owed (C4 card 17). No skip after the whose-records answer (§ 1 item 5). *Beside the read's data type in Data.* | No. | A `reads[]` entry; the requirement and its component gain `readIds`. No drawing says how a read shows on the map (gap 5.9). |
| **T16** Read from the network, or worked out | `["free-text","closed-choice","select-from-prior-text"]`; computed labels only: prior reads, "new", the answered-by and derived phrases, then typed-input, scope and follow entries, with `groups` headers (`t16-read-declaration.ts:330-345`, headers `:177-252`). Revisit door has its own prompt (`:324-329`). | Three arms: new `{readId?, name?, description?, returns?, inputs?, rowFacet?, orderBy?, derived?, derivesFrom?, answeredBy, scope?, inputFollows?}`; existing `{arm:"existing", readId}`; fill `{arm:"fill", inputs?, starts?, inputFollows?, description?}` (`:33-131`). Sessions: 24-typed-inputs step 40, 25-typed-inputs step 46 (multi-type, rowFacet, orderBy), trial-composer step 15 (external), 24-refactor steps 128, 130, 139. | ui-09 scenario A steps 2-6 ("Who answers", "What it returns", "Inputs", "Sort", "Scope"), beside the read in Data. Not drawn: derived reads, per-row facet, the follow, an outside service's DID and method entry, the read's name and description. No skip after the whose-records answer. | No. | A `reads[]` entry and `readIds` edges; a network read implies a container other than the user's repo (gap 5.9). |
| **T14** Working together on records | `closed-choice`; 2 choices with values `{collaborate}` (`t14-merge-identity.ts:10-13`). | `{collaborate: boolean}` (`:4-7`). Sessions: 24-refactor step 39. | Not drawn (C4 card 19). Disclosure after the answer (§ 1 item 15). *Beside the data type.* | No. | The "working together: not chosen yet" warning line goes (ui-04 line 356); on yes an `id` field appears. |
| **T15** Group requirements into components | `closed-choice`; 4 labels only (`t15-group.ts:81-90`); placeholder prompt with `<this input>`. | `{groups: [{componentId?, name, requirementIds, dataTypeIds?}], joins?: [{componentId, requirementIds}], wire?: {inputComponentId}}` (`:6-44`). Sessions: plain groups (22 step 87), groups + joins (24-refactor 133), groups + wire (24-refactor 156). | Not drawn. Not in C4's second-step card list (beyond the second path step). *Beside Components.* The flow says the common case is silent (gap 5.6). | No. | Component tiles appear in the Components column, named, with no picture yet; arrows between data and component appear from the bound requirements (§ 1 item 14). |
| **T12** How a component looks and works | `["closed-choice","select-from-prior-text","free-text"]`; 13 choices with values: 10 building blocks `{realization:"componentType", componentType}`, then inlay, contentNodes, open `{realization}` (`t12-realization.ts:83-91`); guidance. | componentType `{…, componentConfig?, union?, lexiconFieldPicks?, inputs?}` · inlay `{inlayComponentRef, slots?, lexiconFieldPicks?, inputs?}` · contentNodes `{contentNodes: ContentNode[]}` · open `{description, acceptAsTerminal, lexiconFieldPicks?, inputs?}` (`:43-77`). Sessions: list (22 step 93), open (22 step 180), open + inputs (25 step 102), list + union (25 step 70), form + lexiconFieldPicks (trial-composer 18); inlay + slots `replay-20.test.ts:226-235`; contentNodes `replay-11.test.ts:95-101`; checklist config `replay-02.test.ts:291`. | ui-09 scenario B (wide card: filter, ten built-in tiles, Inlay list, "Something not covered yet"; then the slots card; then a fit confirm), beside Components. Not drawn: composed content blocks, the checklist's settings (owed, roadmap C4), the union render, a component's own inputs, the lexicon field pick, accepting an open component. | No. | The tile gets its picture by kind (ui-04 `.pic` p-form, p-list, p-badge, p-button); slotted children leave the view's top level. A list queues T11. |
| **T11** What selecting opens / which list a control drives | `["closed-choice","select-from-prior-text"]`; labels "open a detail view"/"nothing" only (`t11-parameterizes.ts:50-51`); one prompt for both species, `note` tells them apart ("drill-down"). | `{species:"drill-down", open:false}` · `{species:"drill-down", open:true, detailViewId?, detailViewName?}` · `{species:"input-to-read", readComponentId, input?}` (`:6-21`). Sessions: all four forms (22 steps 99, 181; 24 step 95; 25 step 103; 24-refactor 158). | Not drawn. No skip for input-to-read after two linked components (§ 1 item 5). *Beside Components* (or beside the view for a new detail page). | No. | Drill-down: a new view tab (the detail page). Both: a `parameterizes` edge, which no drawing shows on the map. |
| **T20** Pages and placement | `["closed-choice","free-text","select-from-prior-text"]`; 2 choices with values `{decision}` (`t20-views.ts:36-39`); asked once per realized, unplaced component. | `{decision:"keep-default", viewId?, viewName}` (viewName required even when adding to an existing view, `:72-74`) or `{decision:"split", views:[{id?, name, componentIds, inputs?}]}` (`:19-22`). `replay-05.test.ts:75`; sessions 22 step 105 (split with no views, the replay "defer" idiom). | Not drawn. § 1 item 15: "the one-view default" is a pre-filled text to confirm or edit. *Beside the view region.* | No. | A view tab appears (first: the one page) and the tile shows inside the view's picture as its own full-width row (§ 1 item 4; `notes/experiment-log.md` entry 1). |
| **T10** Navigation menu | `["closed-choice","select-from-prior-text"]`; labels only "menu"/"forward-back"/"direct" (`t10-nav.ts:130-131`); prompt names the pages; `proposal` is the proposed `NavConfig` (`:132`). | `{decision:"decline"\|"remove"}` · `{decision:"keep-default", componentId?, name?, nav?}` · `{decision:"customize", componentId?, name?, nav}` (`:10-14`; `NavConfig` at `appspec.ts:737`). Sessions: keep-default bare (24-refactor 160), keep-default with name (25 step 73), customize menu (22 step 111); forward-back `replay-12.test.ts:200`, direct `replay-13.test.ts:183`. | Not drawn. § 1 item 15: "the default menu" is a pre-filled text to confirm or edit. *Beside the view region.* | No. | A menu tile appears in Components and on every view (`:179-199`); T20 then asks to place it the first time. |
| **T19** Generation gate | `closed-choice`; computed choices with values by subject (`t19-generation-gate.ts:56-77`); placeholder prompt. Fires only after `requestGeneration()` (`:84`, `engine.ts:487-490`). | `{subject:"requirement", action:"build"\|"remove"\|"already-covered"}` · `{subject:"component", action:"place"\|"remove"}` · `{subject:"view", action:"link"\|"remove"}` (`:15-18`). `replay-20.test.ts:271-272`. | Not drawn. The incomplete list (`ui-02`) is stage 2. | No. | Removes an item, or marks a requirement covered. Probably not reached in stage 1 (gap 5.4). |
| **Finished card** | `nextQuestion()` returns `undefined` (`engine.ts:287-291`) and `holes()` is empty (`engine.ts:602-712`). | No answer; three actions. | `ui-28` scene 1 (`#s1`); centered, no arrow, everything behind dimmed. | No. | Nothing new; Generate in the corner enabled (stage 4 builds what it does). |

Payloads in the session files are older in places and are not all accepted today: 22-if-you-like's
T16 uses `methodId`/`kind`/`served` and its T6 `readServing` (pre-refactor), and its T13 is the
old `{topology}` form. The `*.typed-inputs.json` and `*.refactor.json` sessions and the replay
tests hold the current shapes.

## 2. The control kinds, for slicing tasks

Each kind with every template that needs it and where it is drawn. A task per kind, each with its
first template, is one way to slice; the multi-card runs (kind 11) cut across the others.

| # | Control | Used by | Drawn in |
|---|---|---|---|
| 1 | Short list of choices, one pick, each with a value (radio rows, optional second line) | T0, T1 kind, T3 each card, T3.5 first card, T6, T7, T8 yes/no, T9 kind and which type and required, T9-media, T11 open/nothing, T12 building blocks, T14, T15, T17 kind and its follow-ups, T19, T20, T10 kind, T13 the three forms, T16 who answers | ui-09 F, H, I, K, E, A; option rows of `ui-04` | **Built** (`card.ts:145-168`) |
| 2 | Choice list with headers and greyed rows ("Already in this app" / "Or"; "already attached") | T6, T9 which type, T16 returns and scope, T15 attach-to-existing | ui-09 K step 3, A step 6 | No (engine sends `groups` only for T16) |
| 3 | Way out drawn dashed beside the options ("Nothing else", "No more fields", "No more pieces", "That's everything", "Both", "None of these") | T2 re-offer, T3, T3.5 pieces, T6 re-offer, T9 loop end, T16 "No sort" / "No more inputs" | ui-09 H, I, K, E, A | No (`exitLabel` unread) |
| 4 | One line of text, with the name-in-use sentence and Next disabled | T1 name and description, T8 name, T9 field name, T15 component name, T11 detail view name, T20 view name, T10 component name, T17 source name and reference, T18 type and field names, T16 read name | ui-09 F, E | Partly: `name` only, no name-in-use sentence (`card.ts:122-131`) |
| 5 | Sentence box | T2, T12 open description | ui-17 scene 9 (text card) | **Built** (`card.ts:133-143`) |
| 6 | Pre-filled sentence box with the answer quoted above (words picked from the person's own text) | T4, T5, T3.5 pieces, T18 two descriptions, T16 description | ui-09 D, J, I step 3 | No |
| 7 | Repeating entry with "add another", the list so far above the entry row | T3.5 pieces (box + kind dropdown + Add; or pick an existing requirement), T9-enum values, T9-external-id authorities, T9-object sub-fields, T16 and T13 inputs, T20 views, T10 menu items, T15 groups, T17 corpus types | ui-09 A step 4, I steps 3-4 | No |
| 8 | Pre-filled structure to confirm or edit | T10 proposed menu (`proposal`), T20 the one-view default, T18 pre-filled descriptions | not drawn | No |
| 9 | Search with preview: lexicon search (two tabs, suggestions, browse by category and sort, type an NSID, preview, "Adopt this type") | T6 already out on the network | ui-09 C | No |
| 10 | Inlay list: one filtered list, compatible first, "show incompatible" toggle, then the slots card | T12 inlay | ui-09 B (drawn as tiles; the ruled list form not drawn, App. B row 15) | No |
| 11 | A run of small cards for one answer, with a step counter, the engine taking the whole answer once | T3 (2 cards), T3.5 (1-2), T6 + whose-records, T9 (3-4), T12 (realization, slots, confirm), T16 (up to 5), T17, T13 | ui-09 A, B, E, H, I | No |
| 12 | Wide card with tiles and a filter | T12 realization menu | ui-09 B | No |
| 13 | Multi-select over items of one kind (requirements, components, data types, views) | T15 requirementIds and joins, T20 componentIds per view, T17 derivesFrom, T12 slot fills (ordered chips), T10 items, T16 `dataTypeIds` multi-type return | ui-09 B step 2 (chips) | No |
| 14 | Small typed-value form: a typed input (`{name, type, startsFrom?}`), a sort (field + direction), a scope (by + in), a follow | T16, T13 inputs, T12 own inputs, T20 view inputs | ui-09 A steps 4-6 | No |
| 15 | Content-block composer (heading, paragraph, infoBox, image, external media, in order) | T12 contentNodes | not drawn, not named in § 1 item 15's list | No |
| 16 | Field-role picker (which field is the label, which the checkbox; checked and unchecked values; the reconcile snapshot field; the union's render field) | T12 checklist `componentConfig`, reconcile form, `union` | not drawn (owed, roadmap C4 "A checklist's setting") | No |
| 17 | Lexicon field pick (which published fields this component uses) | T12 on an adopted type (`lexiconFieldPicks`) | ui-09 C step 3 says it happens; not drawn | No |
| 18 | Finished card (heading, sentence, Back, "Change something", Generate, Close link) | after the last question | ui-28 scene 1 | No |

The data-type form of `ui-30` is the manual workflow's (stage 2), but its kind words
(`ui-30-data-type-form.html:329`) are the same ten rows as scenario E and can be shared.

## 3. The diagram ("map")

Drawn in `mockups/ui-04-layout-d.html`; ruled in § 1 item 4 (ui-spec lines 186-219) and item 14
(lines 581-590). Stage 1 needs it to fill in as answers land; editing it is stage 2.

| Part | What it shows | Fed by |
|---|---|---|
| Left box: Answers | One text card per answer, a line under it ("answer · 2 requirements", "answer · not yet a requirement") (ui-04 lines 326-329) | `answers[]`; the count from `requirements[].answerIds` |
| Left box: Requirements | One text card per requirement, with "write · from answer 1" or "read · from answer 1" (ui-04 lines 337-339) | `requirements[]` (`type`, `description`, `answerIds`). The words for `do-ui` and `show` are not drawn. |
| Data containers | Boxes named for whose data they hold, "App user's repo (PDS)", "Bluesky appview" (ui-04 lines 350-366); each data type a card: name, "record · 3 fields" or "<nsid> · read only", the field names on a line, a warning line such as "working together: not chosen yet" | `dataTypes[]` (`name`, `source`, `lexicon.nsid`, `fields`, `mergeIdentity`); which container from `source` and the reads' `from`/`answeredBy` (not ruled, gap 5.9) |
| Arrows lane | Wide labeled arrows: from component to data type for an action that creates, updates or deletes; from data type to component for a read, labeled `list` for a list, else the thing fed (`profile`), else `get` (§ 1 item 14; ui-04 lines 455-461, where the push arrow is labeled "create") | components' `bindings.dataTypeIds` and `readIds`, and the `type` of the requirements they bind (`do-data` push, `read` pull); `componentType` for the `list` label |
| Components column | Drawn tiles, a small picture per kind with the name (ui-04 lines 374-377), its width set by the device mode | `components[]` (`name`, `componentType`, `inlayComponentRef`, `contentNodes`, `bindings.nav`) |
| Views lane | One view as a picture of itself, others as tabs (ui-04 lines 385-388); a device toggle (desktop, tablet default, mobile) and a lock band (lines 391-398); the view as rows of slots (lines 401-420) | `views[]` (`name`, `componentIds` order); the layout tree (absent in stage 1, so a stack: `notes/experiment-log.md` entry 1) |
| Marks | A dot and border in the warning color on an unfinished item, hover saying what is missing; a dashed note in an empty column; "Views" opens with that note on a new project (§ 1 item 4, lines 213-217) | `holes()` (`engine.ts:602-712`) plus the gate's cases, which `holes()` lacks (gap 5.4) |
| Trace lines | Thin "came from" lines for the selected item, through a gutter in the left box (§ 1 item 14) | `answerIds`, `requirementIds`, bindings. Shown only on selection, so likely stage 2. |
| Generate button | Lower-right corner, disabled until legally finished (§ 1 item 4) | `holes()` empty |

How the map changes (§ 1 item 14). While a card is open its region is lit and the others muted;
`workspace.ts:67-98` already lights the region and makes the rest inert. When an answer changes
the map the changed item slides in, under a second, and the next card opens when the slide ends;
`workspace.ts:37-59` does this for answer cards only, waiting on their animations (lines 75-82).
The map is drawn from the snapshot after every step and the UI keeps no copy (§ 3 item 4), so each
part above is a function of `session.snapshot().doc`. Per-template changes are the last column of
table 1.

## 4. The finished card

§ 1 item 7 (ui-spec lines 252-282) and `mockups/ui-28-finished-card.html` scene 1 (`#s1`), ruled
as drawn 2026-11-23. When the description is complete:

- Heading "<app name> is ready to generate." and the sentence "Every question is answered and
  nothing on the map is left incomplete. Generate builds the app and puts it on your dashboard."
  (`ui-28` lines 260, 305, 310).
- Actions: Back (as every card has); "Change something", a button, into the manual workflow;
  "Close", a link where other cards have Pause, which pauses the dialog; "Generate", the main
  button, which opens the generate dialog. Generate in the corner is enabled at the same time.
- Centered, no arrow; everything behind it dimmed, the Generate button with the map, none of it
  clickable (`ui-28` lines 66, 258-259).
- The built and changed-since-built states (scene 2, `-changed`) and the 420px built card belong to
  stage 4.

In stage 1, Back, "Change something", Close and Generate all lead into later stages; the card can
show them with nothing behind them, or show only what works. That is a call for the stage-1 task.

## 5. Gaps

### 5.1 The engine's presentation does not describe the cards

- **Steps.** § 1 item 15 makes a question "a run of small cards, one step per card", and the engine
  takes "the whole answer once" (T3, T3.5, ui-spec lines 673-713). `AskedQuestion` has no notion of
  steps (`engine.ts:190-226`): one prompt, one `choices` list, one `responseMode`. Which choices sit
  on which card, which steps apply (T6's whose-records only for a `read`, T9's "which type" only for
  the reference kinds, T9-enum's removal value only when the type merges, T17's follow-ups only for
  a non-manual kind, T16's scope only on a declared network read), and second lines that change with
  an earlier step (H's second card) are all unsaid. Either the engine grows a description of its
  steps, or the UI knows each template's run, recomputing engine conditions such as
  `clientMergedTypeIds` (`support.ts:541-552`) from the snapshot.
- **Finished words.** Only T0-T2 carry words in the engine (`support.ts:12-14`). Words ruled since
  are in ui-spec § 1 item 15 and not in the engine: T3 (scenario H), T3.5 (I), T4 (D), T5 (J),
  T6 (K). `notes/wizard-flow.md` has T4, T5 and T6's questions but not T3's or T3.5's ruled card
  words (T3.5's prompt still marked "phrasing TBD", line 369; roadmap C4 lists T3's words into
  the flow as owed). Every template from T7 on has no drawn card and no finished words (roadmap C4
  "The second path step's cards", items 7-19; T15, T12's undrawn parts, T11, T20, T10 and T19 are
  past that list). The UI types none of these itself (wizard-flow line 149), so each card waits on
  its words.
- **Choices with no value (DQ-78).** T3, T8, T9-enum, T10, T11, T13, T15 and T16 list labels only;
  `card.ts:48` refuses to draw such a question. Owed with each card (roadmap C4).
- **Placeholders in prompts.** T9, T11, T12, T14, T15, T19 prompts hold literal `<type name>`,
  `<this list>`, `<this input>`, `<description>` (e.g. `t9-field.ts:68-69`, `t15-group.ts:76-77`).
- **Engine labels differ from the drawn ones.** T6's "new" / "already out on the network" vs K's
  "Something new" / "Something already out on the network" with second lines and headers; T9's
  "yes-no", "a list of …" and a growing per-type list vs E's ten fixed rows and a second card.

### 5.2 Engine behavior behind the ruled flow

- **Break-down pieces skip T4/T5** (wizard-flow lines 395-397, ruled 2026-11-27): the engine still
  queues T4 or T5 for every created requirement (`t3-5-granularity.ts:109-114`), and T4/T5's
  triggers fire on any `do-*`/`show`/`read` requirement not yet asked (`t4-user-action.ts:19-24`).
- **A break-down with fewer than two pieces or no new piece is refused** (wizard-flow lines
  378-381): no such check in `t3-5-granularity.ts:70-82`.
- **T6 must not offer a type already attached** (roadmap C4, second path step, card 5): `t6Choices`
  lists every type (`t6-attach-data.ts:38`).
- **Skip is one step of its own, T6's `skip` choice retired** (wizard-flow lines 162-170, ruled
  2026-11-28): the engine has no skip step and T6 still lists "skip for now". Skip is stage 2, but
  the T6 card in stage 1 must not show the retired choice.
- **The proposed name for an adopted type** whose last segment is already a type's name
  (wizard-flow lines 460-466): not computed anywhere yet.
- **Field names the wizard keeps** (`id`, `importedFrom`, `userEdited`; roadmap C4): not refused.
- **A new type made by a person not signed in** is named `place.starting.<random>.unpublished.<name>`
  (§ 6 item 15; roadmap C4): no part of the flow, schema or engine holds it. Stage 1 runs without
  sign-in, so every new type it makes meets this.
- **When T17 is asked of an adopted type** (roadmap C4, the DQ-73 entry): unruled; today it is
  asked only of `source:"new"` types (`t17-origin.ts:47-51`).
- **T15 is asked for every requirement.** The flow says the common case is silent, one component per
  requirement, with the one-vs-two question only for a `do-ui` input feeding a `read`
  (wizard-flow lines 1066-1080). The engine fires T15 on every unbound requirement
  (`t15-group.ts:70-75`) and its answer needs a component name. Either the UI answers the common
  case itself (and must name the component) or the engine gains a silent default; neither is ruled.
- **T20 is asked once per realized component**, each answer needing `viewName` even when adding to an
  existing view (`t20-views.ts:56-61`, `72-74`). The flow's default is one view holding everything;
  the replays use a "defer, then place all at the end" idiom (`replay-authoring.md` T20 entry) that
  a person would not.

### 5.3 § 3 and § 5 item 10 pieces stage 1 meets

- **The composite definition in the answer** (§ 3 item 6, ui-spec lines 1561-1566; § 5 item 10
  point 1, "ahead of the path step that reaches that question"): T12's inlay answer has no key for
  the definition (`t12-realization.ts:58-64`), and the validator checks slot names only for a
  `group` because "a published definition is not at hand" (`validate.ts:950-955`). Needs a prose
  task (flow T12 note) then an engine task before the T12 inlay card.
- **The lexicon field pick** (`lexiconFieldPicks`, `t12-realization.ts:19-28`): the engine takes the
  fields and the cardinality as given; the UI must derive them from the adopted lexicon (its record
  key: `literal:self` means one). No card and no ruled mapping from lexicon field types to the v0
  kinds.
- **The document door, deletion and the forgetting rule** (§ 3 item 3): stage 2, not needed here.
- **Routes and the environment switch** (§ 3 item 9): ahead of stage 3, not needed here.
- **The saved record's shape** (§ 3 item 5): ahead of the first save or export, not needed here.

### 5.4 When is the description "complete"?

The finished card shows when "every question is answered and nothing on the map is left
incomplete". `holes()` (`engine.ts:602-712`) lists the fifteen holes of `schema/v0.md` § Validity
(lines 1503-1560) but not the gate's cases: an unbound requirement, a component on no view, an
unreachable view (`t19-generation-gate.ts:83-96`), which ui-04 marks on the map ("Not in any view",
line 374). Those surface only after `requestGeneration()` arms T19. Stage 1 needs a rule: show the
finished card when `nextQuestion()` is undefined and `holes()` is empty, or also require the gate's
items to be empty (which needs the engine to report them without arming T19, as roadmap C4's
§ 3 item 3 entry already wants: "the incomplete list widened to the gate's three cases"). Without
Skip, a normal stage-1 path should leave no gate item except an unreachable view after a declined
T10.

### 5.5 Intake control

T2's re-offer exit ("That's everything") has no control (`card.ts` ignores `exitLabel`), so a
stage-1 session cannot leave intake. The "new line of thought" event (`engine.ts:364-366`) has no
drawn control; after the exit it is the only way to add an intent, and the UI withholds it while a
re-offer waits (decisions 2026-11-26). Not needed to finish an app, but its absence is a dead end
for a person who closed intake early.

### 5.6 Map drawing not ruled

- Which container a data type sits in. Only the two examples exist ("App user's repo (PDS)",
  "Bluesky appview"); nothing maps `source`, `reads[].from` (self / set / network) and
  `answeredBy` (declared / external) to a container name. A read's `reads[]` entry has no drawing.
- The tile picture for each realization: ui-04 draws four (`p-form`, `p-list`, `p-badge`,
  `p-button`); the engine has ten building blocks, inlay, composed content, open, group and the
  three nav kinds.
- The requirement line words for `do-ui` and `show` (ui-04 shows only "write" and "read"), and the
  push arrow's label (§ 1 item 14 gives none; ui-04 says "create").
- Whether the incomplete marks belong to stage 1 (they are part of the workspace, § 1 item 4) or to
  stage 2's incomplete list.
- The `parameterizes` edge (drill-down and input-to-read): no drawing on the map.

### 5.7 Undrawn cards

Every row of table 1 whose "Card drawn in" says "Not drawn". Per § 5 item 7 point 3 a new look is
drawn in a mockup and ruled there first, so each needs a mockup scenario before its task (or a
call recorded in `notes/experiment-log.md`, the experiment's practice). Counted: T7, T8, T9-enum,
T9-media, T9-object, T9-external-id, T17, T18, T13, T16 derived and its other undrawn parts, T14,
T15, T12's five undrawn parts, T11, T20, T10, T19, plus the Inlay list form and the name-in-use
sentence (App. B row 15).

### 5.8 The view layout tree (roadmap C9, C10)

§ 5 item 6 point 2: the view's tree with its device sizes is specified and built into the schema
and engine during stage 1, before the step that draws the view. The dialog path never asks about
layout (C9 point 3, ruled, roadmap lines 538-540). `notes/experiment-log.md` entry 1 (2026-11-28) makes
the call: `componentIds` stays; an optional `layout` with three whole trees (`desktop`, `tablet`,
`mobile`); absent means all three are the stack in `componentIds` order; breakpoints mobile below
640px, tablet 640-1023px, desktop 1024px up. So stage 1 depends on C9 only to draw each view as a
stack of full-width rows (§ 6 item 14) with the device toggle as a preview; if `layout` lands in
the schema in stage 1, the validator rule (each tree holds exactly the view's components, once) is
the only engine change, and no template writes it.

## 6. Lookups

The engine never calls the network; every lookup is the UI's own code, and what it fetches enters
the engine only inside an answer (§ 3 item 1, item 6, ui-spec lines 1545-1556). The engine has no
lookup stubs or fixtures today: a grep of `src/engine` and `src/templates` finds none, and T12's
note "definition fetching is stubbed with fixtures in v1" (`t12-realization.ts:217`) describes a
stub that does not exist; the engine simply trusts what the answer carries.

| Question | Lookup | How the engine gets it now | Code to carry (§ 2 item 4, ui-spec lines 1011-1068) | Tests (§ 5 item 9 point 1) |
|---|---|---|---|---|
| T6 "already out on the network": search | Lexicon Garden name suggestions (through the worker's proxy, it sends no cross-origin headers) plus the LexiStats catalog, merged, de-duplicated | The answer carries `name` and `nsid` (`t6-attach-data.ts:11`); the duplicate-adoption check is local (`name-collision.ts`) | `../atproto-app-builder/src/app/services/LexiconDiscovery.ts`, `LexiStats.ts`, the search routine from `views/panels/DataPanel.ts` (`handleSearch`); the worker's and dev server's proxy route | Browser test catches each request and answers with a stored response recorded once |
| T6: browse popular | LexiStats catalog, cached per session, by category and sort | Same | `LexiStats.ts` (its test `tests/services/LexiStats.test.ts` carries) | Same |
| T6: preview before adopting | Lexicon Garden full schema of one type | Not used by the engine at T6 (fields stay empty, `t6-attach-data.ts:139-145`) | `LexiconDiscovery.ts` | Same |
| T12 on an adopted type: field pick and cardinality | The same lexicon schema (fields, record key) | `lexiconFieldPicks` in the answer, trusted (`t12-realization.ts:197-207`) | `LexiconDiscovery.ts`; the mapping of lexicon types to v0 kinds is not carried or ruled | Same |
| T12 inlay: the component list | Inlay discovery: component records of two known authors, each author's server found through the PLC directory | `inlayComponentRef` in the answer, any AT-URI (`t12-realization.ts:126`) | `../atproto-app-builder/src/inlay/discovery.ts` (its test `tests/inlay/discovery.test.ts` carries); the picker dialog carries as an idea only | Same |
| T12 inlay: the composite's definition (slot contract) | One record fetched by its address with the same module | Nothing: `slots` taken verbatim, slot names unchecked except for `group` (`validate.ts:950-955`); the definition key does not exist yet (gap 5.3) | `discovery.ts` | Same |
| T16 external contract | None ruled: the service DID and method are typed (`answeredBy.servedBy`, `.method`) | In the answer | none | none |
| T17 seeded/community source | None ruled: `sourceRef` (feed, URI or NSID) is typed | In the answer | none | none |
| T9-external-id authorities | None: free text (DQ-25: the lookup mechanism is implementation) | In the answer | none | none |

Failure of a lookup shows in its card with Retry (§ 1 item 13), which is stage 2; stage 1's lookup
cards can assume success. Publishing new lexicons is Generate's (stage 4).
