# The component record, `place.starting.component`

Written and accepted by the user 2026-12-21; not published yet. It writes down the rulings in
`notes/component-builder.md` as a record definition.

- **The definition:** `place.starting.component.json`, in this folder. Each part's meaning is described
  there.
- **Three examples:** `component-examples/`. A post card with a like button, a profile card that holds
  the post card, reworded and without its like button, and an empty Slot, and a checklist with a search
  box.
- **In an app's design:** `v0.md`, `savedComponents` and a component's `choices`.
- **A check:** `node scripts/check-component-definition.mjs` tries the definition and the examples against
  most of the rules below.

Once it is published, options can be added but nothing can be removed, renamed or made required, and
length limits can't be added or changed (https://atproto.com/specs/lexicon). So the definition requires
little, its lists of options can grow, and it sets no length limits. The wizard checks the rest, using
the rules below.

## How a component is laid out

- `groups` holds the inputs, one group for each kind of record it shows.
- `blocks` is one flat list of every building block. A block that holds others names them by id, and
  `outermost` names the one that holds everything.
  - Blocks aren't written inside each other because Bluesky's Go code for atproto names a limit of 32
    levels, not enforced yet
    (https://raw.githubusercontent.com/bluesky-social/indigo/main/atproto/atdata/const.go). Each block
    written inside another would use two.
- `copies` holds the components inside this one. A copy used twice is saved once.

## Telling what is the same from one version to the next

Every group, input, block, piece of typed words and held copy has an id.

- The builder makes the id when the thing is created. Renaming, moving or changing the thing keeps it.
  An id is never given to something else.
- A person's choices name these ids. When they take a new version, a choice carries over if its id is
  still there and the choice still follows the rules in `v0.md`. Otherwise it is dropped, and the wizard
  asks again if one is needed.
- Something inside a held component is named by the held block's id, a slash, and its own id:
  `postCard/likeIt`.

An app's component is marked "New version" only when the author's `contents` differ from the saved copy.
Changing the name, the description or the listing marks nothing.

## Changing a held component

An author can change the words of a component they hold, and leave out what it can do, without editing
its copy. The changes are saved on the block that holds it, as `words` and `leftOut`, so the copy stays
exact and its new versions are still offered. When the author takes one, their changes carry over by id,
as a person's choices do.

- Whoever adds the outer component starts from the author's changes. They can change the words again. What
  the author left out isn't offered to them.
- When the held component starts a Slot, the author's changes become the piece's own `choices` in the app.
- Any other change is an edit to the copy, which then gets no new versions.

## A built-in inside a component

Today a built-in's settings name fields, such as a checklist's `labelField`. A component's author doesn't
know the person's fields, so here the settings name inputs: `labelInput`. When the component is added to
an app, each input's field takes its place.

- A built-in shows what it shows on a page. A table, for example, has a column for every field of the
  matched type.
- A checklist's checked and unchecked values, when a choice field fills its checkbox input, come from the
  person's match.
- A built-in that starts a Slot becomes a piece of the app, with ordinary `componentConfig` settings.

## Rules the definition can't state

Ids:
1. Every id in one `contents` is different, and uses only letters, digits and hyphens.
2. Every id named exists, and is the kind of thing the slot asks for.

Groups:
3. With several groups of one record, exactly one is `main`. With only one, that is the main group and
   needs no mark. A group of many is never `main`.
4. Every group has a `connection` except the main group, or the first group when every group is many.
   Following connections from any group leads to that one.
5. `entry` is on list inputs only, and holds no list input.

Blocks:
6. Every block but the outermost is held by exactly one other block, a Slot's `startsWith` or a
   `slotFill`. No block holds itself, directly or through another.
7. A List names a group of many or a list input, not both. Each group of many has at most one List.
8. A block reads the inputs of a group of many only inside that group's List, or, for a field, inside a
   Form that saves that group. A list input's `entry` is read only inside that input's List.
9. A Link holds no Link, control, Slot, component or built-in. A Form holds no Form, Slot, component or
   built-in.
10. A Text field and a File picker sit inside a Form. A Checkbox and a Dropdown can sit anywhere but a Link.
11. A field in a Form fills an input of the Form's own group.
12. A Button that saves sits inside a Form. A Button that deletes, and a Form that changes, names a group
    whose record is shown there.
13. A Toggle's group is linked to a group whose record is shown.
14. Each block takes the kinds of input its description names. Words take text, number and choice inputs.

Held components:
15. A component fixed in place has every group matched, and every required input. An input is matched to
    one of the same kind.
16. A held group of one is matched to a group of one, or to a group of many inside that group's List. A
    held group of many is matched to a group of many. Two held groups that are connected are matched to
    groups connected the same way.
17. A copy has `source`, or has been edited here and has `madeFrom`.
18. A component never holds itself, directly or through another.
19. A component that starts a Slot may leave groups unmatched, for the person to match.
20. Each id in `words` is typed words of the held component, or a path to some in a component it holds. The
    words of a Button or Toggle, a field's label and a picture's description are not blank.
21. Each id in `leftOut` is a Form, Button, Toggle, Checkbox, Dropdown, Link or built-in of the held
    component, or a path to one in a component it holds.

## A piece of an app that uses one

The checklist example, matched to a grocery type, with its heading and Add button reworded, its rows
opening page `v2`, and its Delete button left out:

```json
{
  "id": "c3",
  "name": "Groceries",
  "bindings": { "requirementIds": ["r1"], "dataTypeIds": ["dt1"] },
  "savedComponent": "sc1",
  "choices": {
    "groups": { "items": [{ "dataTypeId": "dt1", "fields": { "item": "title", "done": "bought" } }] },
    "words": { "titleWords": "Groceries", "addWords": "Add food" },
    "pages": { "open": "v2" },
    "leftOut": ["remove"]
  }
}
```

## Smaller choices

Made while writing the definition, and accepted by the user 2026-12-21.

- **Option values:** spacing is none, small, medium or large. A Stack aligns left, center or right. A Row
  adds "apart", which pushes its blocks to the two ends, as a checklist row needs for its Delete button.
- **What an option is when the author picks nothing:** the `default` in the definition.
- **Built-ins offered:** list, detail, form, table, card, checklist, image, gallery, calendar, search and
  filter. The page menu is ruled out. The two other page-navigation pieces, `forward-back` and `direct`,
  are left out too, since they name pages of an app. So is `group`, since a Stack does the same.
- **A page with no record:** a Button or Link outside any List may open a page without a record.
- **Clearing part of a mix:** clearing the typed "By " in "By " and a name leaves the name. A Heading,
  Text, Badge or Notice is hidden when nothing is left.

## Leaving something out

Leaving out a Link keeps what is inside it, which still shows but is no longer a link. Leaving out a Form
or another block removes all of it. This holds for the person adding a component and for an author holding
one.

## Still to settle

- **A search box on the page, beside a component with several Lists:** which List it narrows. This can
  wait for piece 4.
