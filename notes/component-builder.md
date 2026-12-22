# A place to find, build and combine components (triage F20)

## Why this note exists

People who build an app with the wizard need more components than our built-ins. They need a way to
find components other people made, to build new ones, and to combine existing ones. We had counted
on Inlay for this. While answering triage F8 (build-log entry 74) we found that inlay.at is offline.
This note gathers what we learned on 2026-12-16 and what was proposed. All seven decisions were
ruled on 2026-12-17 (decisions.md).

A correction to what was said in the session that found F8: inlay.at did have a code editor and a
page for browsing components (see "Inlay" below). It had no visual editor.

## What we have today

Today:

- A built app is plain TypeScript with no framework. Its components build the page by hand
  (`appspec-wizard-deploy/src/generator/templates/components.ts`). It is styled with a trimmed copy
  of daisyUI 5 that includes all of daisyUI's themes, with no Tailwind build and the theme fixed to
  "light" (`templates/daisyui.css`, `templates/page.ts`).
- The generator writes every file. For the live copy, an in-browser tool called Sucrase strips the
  types. Nothing is installed or built after Generate (decisions.md, 2026-11-26, eighth and ninth
  entries).
- Components come from two places (DQ-7, DQ-35):
  - our built-in kinds (list, detail, form, table and the rest)
  - Inlay components, referenced by their address (an AT-URI)
- The wizard finds Inlay components from two authors it knows by name. The generator fetches each
  chosen one at Generate and builds its template into the app. A template that uses anything beyond
  Inlay's basic building blocks stays a placeholder (build-log entry 51).
- DQ-49 (2026-07-04) kept the building of components out of the wizard: "authoring belongs to
  Inlay tools".

## What we learned (2026-12-16)

### The approach in agentic-todos

The user's course project `~/learnspace/agentic-todos` makes components through a chain of layers:

1. A token generator (https://stevekinney.com/experiments/design-tokens) makes a whole theme, light
   and dark, from one brand color.
2. It writes the theme as design tokens in the DTCG format, a shared JSON format for design values
   (`design/tokens/`). DTCG reached its first stable version in October 2025
   (https://w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/).
3. The same values go into `app/app.css` as CSS variables. A test checks that the two match.
4. Tailwind turns those variables into class names, such as `bg-primary`.
5. shadcn components, made of those classes, sit on Base UI, which gives them keyboard and focus
   behavior.
6. The app's own components are put together from those pieces.

Only Base UI, the shadcn component files and the app's components are React. The tokens, the CSS,
the Tailwind classes and shadcn's look (which is only class names) work without any framework.

### Keeping built apps plain TypeScript

- Base UI is React-only, and its maintainers have said they will stay that way
  (https://github.com/mui/base-ui/issues/2200).
- Basecoat (https://github.com/hunvreus/basecoat, MIT) is shadcn's design system built in plain
  HTML, Tailwind and a little JavaScript, with no React.
  - It has 56 styled pieces. 21 of them have scripts: combobox, select, dropdown menu, tabs,
    toast, popover, date picker and others.
  - Browser tests check its pieces in Chromium, Firefox and WebKit.
  - It works with shadcn themes, so the token generator's output fits as it is. It has a Nova
    style pack, the style agentic-todos uses.
  - Its newest release is 1.4.6 (2026-12-14). It is mostly one person's work (322 of about 350
    commits).
- Zag.js has an official plain-JavaScript package, `@zag-js/vanilla` (1.49.3, 2026-12-15). It is
  the same accessible-behavior engine Ark UI uses for React, Vue, Svelte and Solid, and it could
  cover anything Basecoat lacks.
- Outside React, the closest equivalents of Base UI with shadcn are Vue (Reka UI and shadcn-vue)
  and Svelte (Bits UI and shadcn-svelte). Both need a compile step of their own.

### Inlay

- **The code** (https://tangled.org/danabra.mov/inlay) is MIT-licensed according to its README. It
  is not tied to React. Its renderer depends only on atproto packages, and the host supplies four
  lookup functions.
- **Activity:** its author, danabra.mov, made all 57 commits, the last on 2026-04-08. On 2026-04-05
  they called Inlay "more a toy prototype than something one could use seriously"
  (https://bsky.app/profile/danabra.mov/post/3mirk7e2jn223).
- **inlay.at** answers "Application not found". The site's code is the repo's `app/` folder. It
  had:
  - a code editor for writing components as JSX or JSON, with live preview, a list of building
    blocks, and publishing to your own account
  - a page for browsing components by the record type they show

  Running it needs a pre-release Next.js, Postgres, Redis and a service that reads the network's
  live stream of records.

- **The other host,** inlay-proto.up.railway.app, runs older code. Its home page asks for a
  component that no longer exists, and it can't draw newer building blocks such as Cluster.
- **Who publishes:** 15 accounts publish `at.inlay.component` records, according to a relay
  (https://relay1.us-east.bsky.network/xrpc/com.atproto.sync.listReposByCollection?collection=at.inlay.component&limit=1000).
  Two of them hold only the building-block declarations. We saw about 40 other components. There is
  no public search.
- **What the format can't do:** a component has no state, no events and no writes. It can't loop
  over a list on its own, and it has no computed values. Conditions exist only through `Maybe`.
  It suits display cards, not forms. Actions are only an early sketch
  (https://tangled.org/danabra.mov/inlay/raw/main/docs/rfcs/stage-0/028-actions.md).
- **Combining:** a component always takes its author's latest record, with no version pinning
  (https://bsky.app/profile/danabra.mov/post/3mfoojaq37c2u). Its imports name whole accounts, not
  single components.
- **What it got right:** a component is data, drawn only by the host's own building blocks, so
  sharing one never means running a stranger's code
  (https://tangled.org/danabra.mov/inlay/raw/main/docs/rfcs/stage-5/003-no-third-party-client-code.md).
  `view.accepts` says which record type a component shows.

### Others who save user-built screens as data

Several projects store a screen as a tree of building blocks in JSON, drawn by a separate
program:

- json-render (https://github.com/vercel-labs/json-render, Apache-2.0, with ready-made shadcn sets)
- A2UI from Google, version 1.0 on 2026-11-11, not tied to any framework
  (https://developers.googleblog.com/a2ui-10-build-delightful-fast-reliable-agentic-experiences/)
- Puck (MIT, React)

They confirm the shape proposed below.

## The plan (ruled 2026-12-17)

1. **Two layers.**
   - **Building blocks:** code we write, in plain TypeScript.
     - The look is shadcn's, through Basecoat.
     - Colors and sizes are design tokens. A DTCG JSON file is the master copy of an app's
       theme, and the generator writes the app's CSS variables from it at Generate, taking only
       the token names the building blocks read (D7).
     - Behavior comes from native HTML elements where they are enough (button, checkbox, dialog,
       popover), Basecoat's scripts for harder pieces, and Zag.js for anything Basecoat lacks.

     Today's built-ins are rebuilt from these pieces, and people build with them.

   - **People's components:** data anyone writes. Each is a tree of our building blocks, with
     values tied to record fields and named slots for other components, saved as a record in the
     author's own account. A component is never code: a stranger's code running in your signed-in
     app could act as you, but data drawn by our building blocks can't.

2. **No React.** Built apps stay plain TypeScript, and the 2026-11-26 ruling holds.
   - The building blocks' CSS is compiled once per wizard release, as the trimmed daisyUI is
     today. A theme only swaps token values.
   - People's components pick from fixed options (variant, size, spacing), never raw class names,
     so no app needs its own CSS build.
3. **No Inlay** (ruled 2026-12-17): Inlay's site is offline, and hosting a version ourselves is
   ruled out, so we'll discontinue use of its code and components, and replace those with this
   new plan.
4. **Our own record type** for people's components, `place.starting.component` (ruled
   2026-12-17), modeled on `at.inlay.component`. It adds declared slots, lists, forms and
   actions, and version pinning.
5. **Library and search:** an index of `place.starting.component` records from across the
   network, showing those their authors chose to list (ruled 2026-12-21), with a preview of each
   drawn with our building blocks. It would be built on the service being set up for F6
   (self-hosted HappyView, `notes/happyview.md`), if that service can index these records.
6. **Combining:** a component holds other components, fixed in place or in named slots (ruled
   2026-12-21), our own components only (D6, ruled 2026-12-17).
7. **The builder lives in the wizard.** Its preview runs the built-app code inside a frame, so the
   wizard's own screens don't change how they are built.
8. **Theming:** a theme picker for built apps, offering only themes that pass a contrast check,
   read from each theme's color tokens. daisyUI's cupcake theme showed the need: its links and
   checkboxes were too pale. The AppSpec names an app's theme in an optional field (ruled
   2026-12-17).
   - **Trials** answer where a theme comes from and where it is saved, as part of this work
     (ruled 2026-12-17). Possible answers to try: a theme made in the wizard from a brand color,
     pasted from a generator, or picked from ready-made themes; saved in the AppSpec's field
     itself, or as a record in the person's account that the field points to.

### The decisions

- D1 (ruled 2026-12-17): Basecoat and tokens as the building blocks, in place of daisyUI.
- D2 (ruled 2026-12-17): people's components are saved as data, never as code.
- D3 (ruled 2026-12-17): our own record type, `place.starting.component`.
- D4 (ruled 2026-12-17): the builder in the wizard, with its preview in a frame.
- D5 (ruled 2026-12-17): the library's index planned on F6's service.
- D6 (ruled 2026-12-17): an Inlay component that holds other Inlay components is not drawn.
- D7 (ruled 2026-12-17): design tokens as the source of a built app's look, kept as a DTCG JSON
  file.

### Building it (order ruled 2026-12-17)

Six pieces, in this order. Each is built on `staging`, tested there by the user, then goes live,
with a build-log entry, as F1's components were. The trial copy is a guide only: each piece is
written afresh on `staging`. The wizard keeps offering Inlay components until piece 4 replaces
them.

1. **Basecoat and design tokens in place of daisyUI.** Done, and live since 2026-12-18 (build-log
   entry 76). B12 is fixed first, so the browser
   tests' contrast checks see the real stylesheet. Then:
   - Basecoat's stylesheet is compiled once per wizard release, trimmed to the pieces we use.
   - Every built-in is rebuilt with Basecoat's markup.
     The page menu is a row of links for now, as it was with daisyUI; a dropdown is the other
     option. This is a starting point, not a ruling: change it whenever.
   - The wizard keeps one default token file, and Generate writes the app's colors and sizes from
     it.
   - Apps deployed before this keep daisyUI until they are deployed again.
   - The default theme (ruled 2026-12-17) is Basecoat's Vega style with shadcn's Slate grays,
     turned toward navy. Its light colors, by Tailwind palette name:
     - page, cards and menus: white; their text: slate-950
     - main buttons, badges, checkboxes and switches: blue-900, text on them blue-50
     - secondary buttons, tabs and pale surfaces: blue-50, text on them blue-900
     - quieter text: slate-600 (ruled 2026-12-18, for contrast on the pale surfaces)
     - borders of boxes and lines between rows: blue-100; focus ring: blue-600
     - outlines of text fields, dropdowns and checkboxes: slate-500 (ruled 2026-12-18, so an empty
       control can be seen)
     - destructive: red-600
   - Built apps stay light, as they do today, and do not follow the device's dark mode (ruled
     2026-12-17, for now).
2. **The `place.starting.component` record type.** This piece is design work in this repo,
   ruled item by item, then published. What it has to settle, in order (list agreed 2026-12-18):
   1. **Building blocks:** which ones a component can use, the options each has, and how they nest.
      Ruled 2026-12-18; see "The building blocks" below.
   2. **Record type:** which type or types of record a component can show, and what happens when a
      person's own type has similar fields under different names. Ruled 2026-12-20; several types
      allowed 2026-12-21; see "What a component can show" and "How groups of inputs are connected"
      below.
   3. **Values from records:** how a block takes its text, picture, date or link from a field.
      Ruled 2026-12-20; see "How a building block gets its values" below.
   4. **Missing values:** what shows when a field is empty, and whether a block can be hidden then.
      Ruled 2026-12-20; see "When a value is empty" below.
   5. **Lists:** how a component repeats a block for each record. Ruled 2026-12-20; see "Lists"
      below.
   6. **Forms and actions:** how a component asks the app to save, change or delete something. A
      component never does these itself (roadmap C5, 2026-09-17).
      Ruled 2026-12-20; see "Forms and actions" below.
   7. **Slots:** how a component marks a place for another component, and what can go there.
      Ruled 2026-12-21; see "A component inside another" below.
   8. **Settings:** what a person can change when they add the component to their app, such as a
      heading's words. Ruled 2026-12-21; see "What a person can change when adding a component" below.
   9. **Name and description:** what the library needs to list and search for components.
      Ruled 2026-12-21; see "Name, description and listing" below.
   10. **Versions:** how an app stays on the version it chose, and what an update does.
       Ruled 2026-12-21; see "Versions and updates" below.
   11. **The AppSpec:** how it points to a component, a third choice beside a built-in kind and an
       Inlay component, and how it stores the component's settings and slot contents.
       Ruled 2026-12-21; see "How the AppSpec stores a component" below.

   All 11 are ruled. The record type's definition is written and accepted (2026-12-21):
   `schema/place.starting.component.json`, explained in `schema/component.md`, with the additions to the
   AppSpec in `schema/v0.md`. A review the same day changed it before publishing (`decisions.md`,
   2026-12-21, sixteenth entry). It is published at the end of piece 3 (ruled 2026-12-21).
   - After any change, run `node scripts/check-component-definition.mjs` again, and copy the definition
     again to `../appspec-wizard-deploy/lexicons/place/starting/component.json`, uncommitted there for now.
   - The user publishes it with that repo's `scripts/publish-lexicons.mjs`. A trial run on 2026-12-21
     listed it as the only thing to publish.

   Each answer is tested against two examples: a profile card, which only shows things, and a
   checklist, which has a list, a form and actions.

   Already ruled:
   - A built app gets a copy of each component, built into its code at Generate (ruled
     2026-12-18) from the copy the wizard saved when the component was added (ruled 2026-12-21).
     The app never reads the component's record while it runs.
3. **A starter set.** We write components with Basecoat's look, saved as
   `place.starting.component` records in starting.place's own account, and the generator
   learns to build them into an app.
   - The set is written before the record type is published, since an account accepts records whose
     definition isn't, so any problem the set finds is still free to fix. The user publishes the
     definition (piece 2) just before the wizard offers the set to anyone (ruled 2026-12-21).
   - To decide: which of the 20 Inlay components the wizard lists today the set replaces, and
     what else it holds.
   - To decide: what a label, a button's words or a List's words for when it is empty show when a
     value in them is empty (`schema/component.md`, "Still to settle").
   - The built-ins stay (ruled 2026-12-21). Once the set exists, look again at whether its checklist,
     picture and gallery are good enough to retire those three built-ins.
4. **The swap.** In one change, the wizard lists the starter set where it listed Inlay
   components, and stops offering Inlay components. AppSpecs that already hold one still open,
   check and Generate.
   - To decide: what the card "How should … be shown?" shows when someone opens it again for a
     piece that already holds an Inlay component.
   - To decide: which List a page's search box narrows, beside a component with several.
5. **Themes.** The trials come first, answering where a theme comes from and where it is saved.
   Then the theme picker with its contrast check, and the AppSpec's optional theme field, in
   `schema/v0.md` and the code.
   - To decide: what the trials find.
6. **The builder, then the library.**
   - The builder begins with mockups and their rulings. Its preview runs the built-app code inside
     a frame, saving writes the record to the person's own account, and slots are filled with
     other components. The wizard then offers a person their own components beside the starter
     set.
   - A person can also start from an existing component, their own or someone else's: open it, add,
     change or remove building blocks, and save the result to their own account as a new component.
     The original doesn't change (ruled 2026-12-21).
     - The copy names the original and its author, as "Make my own copy" does for whole apps
       (`builder/ui-spec.md` § 7 item 11); see "Name, description and listing".
   - The library waits for F6's self-hosted HappyView. It indexes `place.starting.component`
     records from across the network and shows a preview of each one its author listed, drawn with
     our building blocks.
     The wizard searches it in place of the starter set's fixed list.
   - To decide: how the builder walks a person through making a component. An idea, not ruled: a few
     questions first (what it shows, one record or many, how the records are connected), then arranging
     blocks beside the live preview, with each block's settings on the block.
   - To decide: how someone adds a component that isn't listed, and the order the library lists
     components in.

Pieces 1 and 2 don't depend on each other. Piece 3 needs both; piece 4 needs piece 3. Themes need
piece 1. The builder needs pieces 1 and 2; the library needs the builder and F6. Zag.js comes in
only when a piece needs something Basecoat lacks.

### The building blocks (ruled 2026-12-18; List and Form added 2026-12-20, Slot and Toggle 2026-12-21)

The 23 blocks a person's component is made of. Every option is a fixed choice, except the words a
List shows when it is empty, a Slot's name and what it is for, and a Toggle's words.

| Group    | Block                          | Options                                              |
| -------- | ------------------------------ | ---------------------------------------------------- |
| Layout   | Stack (top to bottom)          | spacing, alignment                                   |
|          | Row (side by side)             | spacing, alignment, wrap or not                      |
|          | Grid                           | small, medium or large cells                         |
|          | Card (a bordered box)          | spacing inside                                       |
|          | List (one row, repeated)       | layout, spacing, lines between rows, words when empty |
|          | Divider                        | none                                                 |
|          | Slot (a place for a component) | name, what it is for, one or several, a starting component |
| Text     | Heading                        | large, medium, small                                 |
|          | Text                           | normal, quieter, bold                                |
|          | Badge (a small label)          | filled, pale, outlined                               |
|          | Date                           | date, date and time, "3 days ago"                    |
|          | Link                           | none                                                 |
|          | Notice (a highlighted message) | info, error                                          |
| Media    | Picture                        | original shape, square, wide                         |
|          | Avatar (a round picture)       | small, medium, large                                 |
|          | Player                         | video, audio                                         |
| Controls | Form                           | adds a new record, or changes the one shown          |
|          | Button                         | main, secondary, outlined, plain, delete             |
|          | Toggle (a button, on or off)   | words for on and for off, the same looks as a Button except delete |
|          | Text field                     | one line, several lines, number, date, web address   |
|          | Checkbox                       | none                                                 |
|          | Dropdown                       | none                                                 |
|          | File picker                    | pictures, any file                                   |

How they nest:
- A component has one outermost block.
- Stack, Row, Grid, Card, List, Form and Link can hold other blocks. The rest can't.
- A whole component can go wherever a block can, except inside a Link or a Form. So can a Slot. See
  "A component inside another".
- Outside a Form, the only fields allowed are a Checkbox and a Dropdown.
- A Link can't contain another Link or a control, because clicks and screen readers can't tell them
  apart.
- Every field needs a label, and every picture a description.
- A Text field or File picker matches its input, such as a date box for a date. For a text input, its
  author picks one line or several; a File picker for a file input can be limited to pictures (ruled
  2026-12-21).

Left out: tabs, tables, pop-ups and menus, which can be added later without affecting apps already
built; loading messages, which the app shows, since it fetches the records; and the calendar,
search box and filter, which stay whole built-in components and can sit inside a person's
component.

### What a component can show (ruled 2026-12-20; several types allowed 2026-12-21)

- A component lists the inputs it needs, each with a plain name and a kind: text, number, picture,
  file, date, web address, yes-or-no, a choice, or a list. An input can be optional. Its building
  blocks read the inputs, never a field name.
- A component can show several types of record. Its inputs are grouped by record, each group with a
  plain name, such as "Person" and "Posts".
- The component's author marks each group as one record or many. A group of many is shown by a List.
- When a person adds it to their app, each group is matched to one of their record types, or to several
  (see "Lists"), and each of its inputs is linked to a field of each type. The wizard fills in a link
  when only one field fits and says so in a line; it asks only when there is a real choice. The
  built-in checklist, picture and calendar settings already work this way.
- A component may list the record types it was made for. For those the wizard links the fields
  without asking, and the library can list such components first.

The examples: a profile card needs a picture, a name and an optional bio, and can show the person's
posts as a second group; a checklist needs row text and a checkbox, filled by a yes-or-no field or a
choice field with two values.

### How groups of inputs are connected (ruled 2026-12-21)

For each group except the main one (see "Lists"), the component's author picks another group and how the
two are connected. When every group is of many, the first is the exception.

| Connection              | Example                                                      | What the group shows                |
| ----------------------- | ------------------------------------------------------------ | ----------------------------------- |
| linked                  | a post and its comments; a recipe and its cookbook           | the records with a link between them |
| made by the same person | a post and its author's profile; a profile and their posts   | that person's records               |
| not connected           | a profile beside a list of news                              | the app's records of that type      |

- **Which way a link goes:** the author doesn't say, since a comment may link to its post, or a post may
  list its comments. The wizard finds the link field when the component is added, and asks only when
  there is more than one. With none, it says the type doesn't fit the group.
- **How many:** a group of many shows every match; a group of one shows the first.
- **Lists inside Lists:** a List of one group can sit in the row of another's, and shows the records
  connected to that row's record, such as each post's comments.
- **Adding a linked record:** when a Form adds one, the app fills in the link. When the link is kept on
  the other record, the app updates that record, which only works when it is the person's own.
- A component shows only records the app can read. Those from anyone on the network wait for F6.

### How a building block gets its values (ruled 2026-12-20; a type's name, counts, labels, button words and a List's empty words added 2026-12-21)

Each value a building block shows comes from words typed into the component or from one of the
component's inputs. Words can also include the name of the record's type, such as "Event", or how many
records a group of many has, such as "12 likes".

| Where                                   | What can fill it                                     |
| --------------------------------------- | ---------------------------------------------------- |
| Words of a Heading, Text, Badge, Notice, Button or Toggle, a field's label, and a List's words when empty | typed words, a text, number or choice input, the type's name, a count, or a mix |
| Date                                    | a date input (a date field or the created time)      |
| Link's address                          | a web-address or file input, a typed address starting with `http://` or `https://`, or a page of the app |
| Picture or Avatar                       | a picture input                                      |
| Description of a Picture or Avatar      | words, as in the first row                           |
| Player's address                        | a web-address input                                  |

- A count covers only records the app can read. Those from anyone on the network wait for F6.
- A mix is any of these in a row, such as "By " followed by the name.
- A choice shows its value as stored.
- A yes-or-no input shows nothing by itself; it is for checkboxes (item 6) and hiding a building
  block (item 4).
- The AppSpec has no web-address kind of field, so a text field can fill a web-address input. The
  built app makes a link only when the value is a web address.

### When a value is empty (ruled 2026-12-20; the handle and hidden Form fields added 2026-12-21)

Empty means no value, blank text, or an input never linked to a field. Zero is not empty. An unset
yes-or-no counts as no.

| Building block                          | When its value is empty                              |
| --------------------------------------- | ---------------------------------------------------- |
| Heading, Text, Badge, Notice            | hidden, if any input in its words is empty           |
| Date, Picture, Player                   | hidden                                               |
| Avatar                                  | a plain gray circle                                  |
| Description of a Picture or Avatar      | the picture input's name                             |
| Link with no usable address             | its contents show, not as a link                     |
| Stack, Row, Grid, Card                  | hidden when everything inside is; a Divider alone doesn't keep it showing |
| List                                    | the words for an empty List; see "Lists"            |
| Slot                                    | nothing shows                                        |
| A field in a Form                       | shown, so it can be filled in; hidden when nothing in the type the Form saves fills its input |
| A Checkbox or Dropdown outside a Form   | hidden on rows whose type has nothing linked to it   |

A text input's author can mark it to hold the handle of the person who made the record when it is empty,
so a name never goes blank (ruled 2026-12-21). In a group made by the same person as another, the handle
shows even when that person has no record of the group's type.

Any building block can also have one condition set by the component's author, "show only when":
- an input has a value, or is empty
- a yes-or-no input is yes, or is no
- a group has any records, or has none (ruled 2026-12-21), so a count or a "Comments" heading can go at
  zero

On a Stack, Row, Grid, Card or List, the condition covers everything inside. There are no conditions
on a choice's value, since each person's type has its own choices.

### Lists (ruled 2026-12-20; one per group, mixed types, and one record or many, 2026-12-21)

A List holds one row's building blocks and draws them once for each record, or for each entry of a
list inside one record, such as a recipe's ingredients.

- Its layout is stacked, side by side, or a grid with small, medium or large cells.
- **A List of records:** each group of many has one.
  - Building blocks inside it read that group's inputs from their own row's record. Those outside it
    are drawn once and can't read that group's inputs, or show anything of a group connected to it, such
    as each post's likes (ruled 2026-12-21).
  - The app picks, orders and narrows the records; the component only draws them.
  - With no records, it shows the author's words, or "Nothing here yet."; what is outside it still
    shows. The author's words can include values from outside the List, such as "Ben hasn't posted
    yet." (ruled 2026-12-21). When a search or filter finds nothing, it says "No matches."
- **Several types in one List:** whoever adds the component can match one group to several of their
  types, such as events, deadlines and to-dos. The component's author does nothing extra.
  - Every row uses the same design. What a type has nothing for is hidden on its rows, so only to-dos
    show a checkbox. An Avatar keeps its gray circle, as in "When a value is empty".
  - The app sorts by an input that is linked for every type, such as the date.
  - If the group is connected to another, each type needs its own link, which the wizard finds.
  - A Form that adds a record adds one type, picked by whoever adds the component. Changing or deleting
    acts on the row's own record. The page a row opens is picked for each type.
- **A list inside a record:** a list input names what it needs from each entry, such as an
  ingredient's name and amount. Its List can sit inside a List of records. Empty, it is hidden,
  unless the author typed words for that.
- **Repeating the whole component:** the app does it, outside the component, which receives one record
  for each group of one.
  - Where the app shows several records, it draws the component once for each record of the main group.
    The person adding it picks stacked or a grid.
  - The main group is the only group of one, or, when there are several, the one the author marks.
  - A main group matched to several types gives one for each record of any of them, sorted as in a mixed
    List.
  - A component with only groups of many is drawn once. So is a component with no groups, such as a
    welcome banner (ruled 2026-12-21).

| Component    | Groups                       | On a page with several records                  |
| ------------ | ---------------------------- | ----------------------------------------------- |
| Profile card | one person, many posts       | one card per person, each with that person's posts |
| Post card    | one post (main), one author  | one card per post, each with its author         |
| Checklist    | many items                   | one checklist, its List showing every item      |

### Forms and actions (ruled 2026-12-20; several types allowed 2026-12-21)

A component can ask the app for four things: add a record, change one, delete one, or open a page. The
app does each; the component never does.

- **Form:** holds fields and one Save button. Its author chooses whether it adds a new record or changes
  the one shown. It doesn't add the record the whole component is drawn for, since with none yet it would
  never appear (ruled 2026-12-21). The app saves and shows the message.
- **Fields:** each fills an input. A Dropdown's choices come from the person's own type. When a type
  requires something the form doesn't ask for, the wizard says so when the component is added. In a
  Form, a field shows even when empty, but is hidden when nothing in the type the Form saves fills its
  input, since what someone typed there would be lost (ruled 2026-12-21).
- **Outside a Form:** a Checkbox or Dropdown saves as soon as it is changed. If saving fails, it goes
  back and says why.
- **Button:** saves its Form, deletes the record shown, or opens a page.
- **Toggle:** a button that is on or off, for likes, bookmarks and "I'm going" (ruled 2026-12-21).
  - Pressing it on adds the person's own record, linked to the one shown. Pressing it off deletes
    theirs, and never touches anyone else's. It is on when they have one.
  - It works with types whose only required fields are the link and the date, such as Bluesky's like
    once triage B13 is fixed (ruled 2026-12-21). Pressing it on fills only those two. For any other type,
    the wizard says it doesn't fit.
  - It doesn't cover a Bluesky follow, which names a person's account rather than linking to a record.
- **Deleting always asks first,** except with a Toggle, in the app's own question, naming the record. A
  component may come from a stranger, whose "Next" button could delete.
- **Opening a page:** a Button or a Link can do it. The person adding the component picks the page,
  which opens with that record. A record of a group of many is opened only from inside that group's List
  (ruled 2026-12-21). Generate waits until they pick one or leave the button or link out.
- **Whose records:** controls that change or delete are hidden on anyone else's record.
- **When a component is added,** the wizard lists what it can do, and the person can leave any of it
  out. Where the app only shows information, forms, fields and delete buttons are left out.
  - Leaving out a Link keeps what is inside it, which still shows but is no longer a link.
- **A list inside a record:** in a Form, its List gets buttons to add and remove entries.

A component can act on any type of record it shows, so a post card can hold its own like button. Each
Form saves one type of record.

### A component inside another (ruled 2026-12-21)

There are two ways for a component to hold another.

- **Fixed in place:** the author puts a whole component inside theirs, such as a Post card in each row
  of a profile card's posts List.
  - The author matches each of its groups of inputs to one of their own, or adds it as a new group.
    Whoever adds the outer component sees one set of groups to match.
  - The outer component holds its own copy of the inner one; see "Versions and updates".
  - Whoever adds the outer component can change the inner one's words, as in "What a person can change
    when adding a component". To change anything else about it, a person makes their own copy of the
    outer component and edits that.
  - The author can change the inner one's words and leave out what it can do, and still be offered its
    new versions. Any other change makes it the author's own edited copy, with no new versions.
    The edited inner one is kept inside that copy, not saved as a separate component: one new component
    is saved, and neither original changes.
- **A Slot:** for when the author wants the person using the component to choose what goes there.
  - The author names it, says what it is for, and chooses whether it holds one component or several in
    order. It starts empty, or with a component the person can swap or remove. The record keeps the
    starting component in a list, which holds one for now (ruled 2026-12-21).
  - A starting component the person keeps counts as their own choice; see "Versions and updates".
  - The person matches the chosen component's groups to their types. A group whose type is the same as
    the record around the Slot gets that record. Any other uses the connections in "How groups of
    inputs are connected"; the wizard asks only when more than one fits.
  - An empty Slot shows nothing and doesn't block Generate.

For both:
- They hold anyone's component or a built-in, but not the page menu or an Inlay component.
- Inside a List, they are drawn once per row.
- A fixed search box or filter narrows one of the outer component's Lists, chosen by its author.
- The wizard's list of what a component can do includes what its inner components can do.
- An inner component can have Slots. The outer author fills them, even one in a component the inner one
  holds (ruled 2026-12-21), or leaves them for the person.
- A component can't contain itself, directly or through another.

The examples: a profile card with a fixed Post card in each row and an empty Slot under the bio; a
checklist with a fixed search box above its List.

### What a person can change when adding a component (ruled 2026-12-21)

The person can change any words the author typed, without making a copy:
- the words of a Heading, Text, Badge or Notice, a Button or a Toggle
- field labels and picture descriptions
- the words for an empty List
- typed link addresses, which still start with `http://` or `https://`

How it works:
- The wizard shows the author's words already filled in, so a person can skip this.
- In a mix, only the typed part changes, such as the "By " in "By " followed by the name.
- Clearing a Heading, Text, Badge or Notice hides it. The words of a Button or Toggle, field labels and
  picture descriptions can't be left blank.
- The author marks nothing as changeable.
- This covers the words of a component fixed inside the one being added.
- Looks, such as sizes, spacing and button styles, take a copy ("Building it", piece 6).

The other choices made when adding a component are in the sections above: matching groups to types,
picking the pages that open, leaving out actions, filling Slots, and stacked or a grid when it repeats.

The examples: on a profile card, "About" becomes "Bio"; on a checklist, "To do" becomes "Groceries" and
"Add item" becomes "Add food".

### Name, description and listing (ruled 2026-12-21)

Most of this follows the library of apps (`builder/ui-spec.md` § 7 items 11 and 17).

- **Name:** required, in plain words. Two components can share one, since the author's handle shows
  beside it.
- **Description:** optional, written by the author. The wizard's own account of what the component shows
  and can do appears separately, and the author can't edit it.
- **Listing:** the author chooses whether the library lists the component. It starts off. Anyone can
  still read an unlisted component's record, since everything saved in a person's account is public.
- **Search:** covers the name, the description, the author, the names of the groups of inputs, and the
  record types the component was made for. No categories yet.
- **Preview:** drawn with stand-in content made from the names of the inputs, such as "Name" and a gray
  picture. The author supplies nothing.
- **Copies:** a copy records the original's author, address and version, and shows them, such as "Made
  from Profile card by @ana". It doesn't follow later changes to the original. It starts with the
  original's name and description, both editable, and starts unlisted.
- **A component edited inside a copy** records and shows its own original in the same way.

The examples: a search for "posts" finds a profile card with a "Posts" group; a checklist's preview shows
a few rows reading "Item", each with a checkbox.

### Versions and updates (ruled 2026-12-21)

An account keeps only the latest version of a record, so staying on a version means keeping a copy of it.

- **Staying on a version:** when a person adds a component, the wizard saves a copy of it with their
  app's design. Generate uses that copy, so the component changes only when they say so. It keeps working
  if the author deletes the original.
- **A new version:** when the app is open in the wizard, the component is marked "New version". The
  person sees the old and new side by side, plus anything new it can do, then takes it or leaves it.
- **Taking it:** field matches, changed words, page choices and Slot contents carry over. The wizard asks
  only about something new that it can't fill in. Choices for removed parts are dropped. The live app
  changes at its next update. The old version isn't kept, so there is no going back to it.
- **A component fixed inside another:** the outer component holds its own copy of the inner one. Its
  author decides when to take a new version, and app owners get it as part of the outer component's next
  version. The words the author changed and the actions they left out carry over.
- **A Slot's starting component:** once the outer component is added, it is a piece of the person's app
  like any other, with its own saved copy and its own "New version" mark. A new version of the outer
  component doesn't change it, even if its author now starts the Slot with something else.
  - The person first gets the version the outer component's author chose, marked "New version" if there is
    a newer one. The outer component holds a copy of it, so this works even if the original is deleted.
- Each copy counts toward the 500 KB limit on an app's saved design (`builder/ui-spec.md` § 1 item 10).

The examples: a profile card's author adds a "Website" input; the owner takes the new version, their
"Bio" heading stays, and the wizard links the one field that fits. A checklist's author adds a delete
button; the owner sees that before taking the new version, and can leave it out.

### How the AppSpec stores a component (ruled 2026-12-21)

A piece of an app can be a person's component, beside a built-in, an Inlay component or typed text. The
AppSpec stores two things for it.

- **The saved copy:** in a new list in the AppSpec, with the component's address and version. It goes
  wherever the design goes, including a download or someone's own copy of the app.
- **The person's choices,** on the piece itself:
  - which record types fill each group, and which field fills each input
  - the fields that connect groups
  - changed words, with unchanged words left to the copy
  - pages that open, actions left out, and stacked or a grid

How it works:
- **Slots:** as Inlay components' slots do today. Each component in a Slot is a piece of its own, and the
  Slot lists which pieces it holds.
- **Used twice in one app:** both pieces share one saved copy but have their own choices, so taking a new
  version updates both. The wizard shows both before the person decides.
- **Unfinished choices:** a required input with no field stops Generate, as unfinished pieces do today. So
  does a button or link that opens a page when no page is picked and it isn't left out, and a Toggle or
  Form whose group is matched to no type and isn't left out (ruled 2026-12-21). An optional input with no
  field doesn't.
- **Existing apps:** AppSpecs already saved stay valid.

`schema/component.md` shows a checklist's piece written out. A profile card has two groups, "Person" and
"Posts", and lists a piece for its Slot if one is filled.

### Rulings this touches

- **Nothing installed or built after Generate** (2026-11-26): kept.
- **Two registers, with a path for a popular community component to become a built-in**
  (DQ-7, 2026-05-27): kept.
- **DQ-35** (2026-06-21): the community register is "author an Inlay component, reference it by
  `inlayComponentRef`". Replaced for people's components by `place.starting.component`
  (2026-12-17).
- **DQ-49** (2026-07-04): building components "belongs to Inlay tools". Replaced by D4
  (2026-12-17). Its rule that a slot's author can limit what goes in it isn't used for our own
  components, whose author only describes it (2026-12-21). Its rule that a component's definition is never
  stored in the AppSpec, only its address, stays for Inlay components; our own are stored as a copy
  (2026-12-21).
- **daisyUI for built apps** (approved 2026-12-03, build-log entry 61): replaced by D1
  (2026-12-17).
- **The component contract in roadmap C5** (2026-09-17): a component "receives records; it never
  fetches them". This fits the proposal: the program drawing the tree fetches, and the tree only
  binds.
- **Design kept out of the AppSpec** (2026-05-31): "if themes are added later, they enter the
  graph through their own slot." The optional theme field is that slot (2026-12-17).

## The trial (2026-12-16)

The trial checked whether Basecoat and tokens can replace daisyUI in a built app, with nothing
installed or built after Generate. It ran on a throwaway copy of the website code that is
never merged:

- the branch `basecoat-trial`, in `../worktrees/basecoat-trial`, with its changes uncommitted
- an untouched baseline, detached at `staging`, in `../worktrees/basecoat-baseline`

### What changed in the trial copy

- `design/kit.css` combines Tailwind 4, Basecoat's Nova style, and the light and dark theme from
  agentic-todos. `npm run kit-css` compiles it once, during the wizard's own build, into
  `src/generator/templates/kit.css`, which replaces `daisyui.css`.
- Each built app gets `kit.css`, `basecoat.js` (Basecoat's core and dropdown-menu scripts) and
  its `styles.css`. The colors in `styles.css` now use the token names.
- Every built-in switched to Basecoat's markup. The menu became a dropdown menu, run by
  Basecoat's script.

### Where it differed from the plan

- The whole app switched, not just two pieces. Basecoat and daisyUI use the same class names
  (`btn`, `card`, `input`, `table`), so they can't share one page.
- Basecoat's scripts ship as a file in each app, not through the import map. They are plain
  scripts, not modules.
- The Inlay card needed no new renderer. Today's compiler already draws it with our own styles,
  so the trial only pointed its colors at the tokens. A program that draws people's components
  when the page runs is still to be written (D2 to D4).

### Results

- **Unit tests:** all 1,457 pass. One test changed, the one that lists a deployed copy's files.
- **Deployed-copy browser test** (`e2e/g2-deployed-copy.spec.ts`): 18 of 18 pass, in Chromium,
  Firefox and WebKit at 360px and 1440px. This includes the accessibility scan and the
  AviHandle card.
- **A signed-in app with a menu, checklist, form, cards and the AviHandle card**, checked in
  Chromium with a stand-in sign-in (`e2e/zz-basecoat-trial.spec.ts`, trial copy only):
  - Both pages pass the accessibility scan in light mode, contrast included, with no console
    errors. The daisyUI baseline also passes.
  - Keyboard: Enter opens the menu, the arrow keys move its highlight, and Escape closes it and
    returns focus to its button. Space on a checkbox saves the record.
  - Dark mode is one class on the page, and the token theme stays readable. daisyUI's dark theme
    left the inactive menu link and Sign Out nearly invisible, but live apps don't use dark
    mode today.
- **Problems found and fixed in the trial:**
  - The menu's links could be reached by Tab while the menu was closed. They now take
    `tabindex="-1"`, as in Basecoat's own template.
  - Basecoat paints the page body white, which left a white band down the middle.
  - Basecoat's spacing between list rows clashed with our row dividers.
- **Screenshots** of both versions, light and dark, at both widths, are in
  `../worktrees/basecoat-trial/trial-screenshots/` (the daisyUI ones start with `daisyui-`).

### Size (compressed, with uncompressed in brackets)

| File               | daisyUI today                  | Basecoat trial               |
| ------------------ | ------------------------------ | ---------------------------- |
| Stylesheet         | `daisyui.css` 25.3 KB (376 KB) | `kit.css` 33.8 KB (322 KB)   |
| Basecoat's scripts | none                           | `basecoat.js` 3.8 KB (11 KB) |
| The app's own code | 18.9 KB                        | 19.1 KB                      |

That is 12 KB more per app. `kit.css` holds all 56 Basecoat pieces; importing only the pieces
used would shrink it. Load time, served locally, was about the same (149 ms and 142 ms).

### Found along the way

The browser tests run built apps with no stylesheet at all. Under the test runner, the
generator's `.css?raw` import comes back as an empty object, so the deployed copy in every
`e2e/` test serves an empty `daisyui.css`. Their accessibility scans have never checked
daisyUI's look. This is now triage B12. The trial's own check reads the stylesheet from disk.

### On staging

The trial went to staging on 2026-12-16, deployed by hand from the trial copy with no commit or
push: `CLOUDFLARE_ENV=staging npm run build`, then `npx wrangler deploy`, under Node 24. A build
without `CLOUDFLARE_ENV=staging` would ship the live configuration (build-log entry 69). The user
made and deployed an app there and signed in to it with a real account: sign-in worked. Staging
goes back to normal at the next push to the `staging` branch. An app deployed on staging before
the trial keeps daisyUI until it is deployed again.

## Open questions

1. What does the AppSpec's theme field hold: the token values themselves, or a pointer to a theme
   saved elsewhere? It depends on where a theme is saved, which the trials answer.

Apps already built with an Inlay component keep working (ruled 2026-12-17): a deployed app holds
the component's template, and an Update still fetches and builds it at Generate while its
author's server returns the record.
