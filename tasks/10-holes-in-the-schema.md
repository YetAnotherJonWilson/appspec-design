# Task 10 — Write what makes a document unfinished into the schema

Status: done 2026-11-25 (with reservations)
Serves: roadmap C4, big-picture parts 4.1 "The AppSpec document (the schema)" and 4.11 "Validation and completeness"

## Work

Background. A hole is something a working document still lacks before the engine will write
the finished AppSpec. The engine in `../appspec-wizard` lists holes today as plain sentences
for a developer, such as "app metadata is unset (T1)" (`Engine.holes` in
`src/engine/engine.ts`). `builder/ui-spec.md` § 3 item 2 (ruled 2026-11-07) rules that each
hole becomes a record naming the item and what is missing, so the UI can show it on the item
and lead the person to it. § 3 item 8 gives the record's shape: a path in the document and a
sentence for a person. § 5 item 10 point 2 rules the documents are written first. This task
is the document half. Change no code.

Task 08 has added `## Validity` to `schema/v0.md`, with a one-sentence subsection
`### The finished AppSpec`. Fill that subsection in, in this order:

1. Keep its sentence: the finished document passes every rule of the working document and
   has no holes.
2. Say what a hole's record holds: the path to the item or slot, and one sentence for a
   person saying what is missing.
3. List fifteen holes, one numbered line each. Four the engine reports today: the app has no
   name (`app`); the app has no kind (`archetype`); a data type has no `cardinality`; a data
   type the app writes and reads from beyond the person's own records has no
   `mergeIdentity`. Four ruled 2026-11-24 (`notes/decisions.md`, the fourth entry of that
   day; `### The working document` lists them as what its check does not require): a
   component has none of `componentType`, `inlayComponentRef` and `contentNodes`; an `enum`
   field's `values` is an empty list; an `object-list` field's nested `fields` is an empty
   list; a bare `parameterizes` edge points at a component that declares an input, its own
   or a bound read's. One ruled 2026-11-25 (`notes/decisions.md`, the fourth entry of that
   day): a component whose `componentType` is `"open"` has no `acceptedAsTerminal`; `## Shape`
   already calls that a blocking hole. One ruled 2026-11-25 (the fifth entry of that day):
   a requirement whose `type` is `do-data` or `read` has neither `dataTypeIds` nor `readIds`
   and no `realization: "implicit"`; `## Shape` calls both types always data-bound and says an
   implicit-marked requirement may stay bare. One ruled 2026-11-25 (the sixth entry of that
   day): a data type's `fields` is an empty list, whether the type is new or adopted. Four
   ruled 2026-11-25 (the seventh entry of that day): a data type's `origin.onConflict` is
   `"ask-user"` and no data type has a `record-snapshot` field whose `snapshotOf` names it; a
   component whose `componentType` is `"checklist"` has no `componentConfig`; a view's
   `componentIds` is an empty list; `answers` is an empty list. For each give the path, the condition in the words `## Shape` uses for
   that slot, and a drafted sentence for a person. The condition for the fourth is the one
   `Engine.holes` and the comment on `mergeIdentity` in `## Shape` already state; copy it,
   do not restate it differently. Write the sentences in the plain style of
   `builder/ui-spec.md` § 1, with no template numbers; they are drafts for the user to
   accept or reword.

## Needs

nobody

## After

task 08

## Reading

The fifteen drafted sentences and the two lines above them: about 390 words.

## Cost

Estimated: 15 minutes, 120k tokens. Actual: 11 minutes; tokens to be filled in by the session from the run ledger.

## Done check

A checklist at `tasks/checks/10.md`, each line yes or no:

- Does `### The finished AppSpec` in `schema/v0.md` say a hole's record holds a path and a
  sentence?
- Does it list exactly fifteen holes: `app`, `archetype`, `cardinality`, `mergeIdentity`, a
  component with no realization, an `enum` field with no values, an `object-list` field with
  no fields, a bare `parameterizes` edge to a component that declares an input, an
  `"open"` component with no `acceptedAsTerminal`, a `do-data` or `read` requirement
  with no data attached and no implicit mark, a data type with no fields, an `"ask-user"`
  data type no `record-snapshot` field names, a `"checklist"` component with no
  `componentConfig`, a view with no components, and an empty `answers`?
- Does each of the fifteen lines give a path, a condition and a sentence, and is each sentence
  free of template numbers (no "T1", "T7", "T14")?
- Does `git diff --stat` show only `schema/v0.md` changed, and only inside
  `### The finished AppSpec`?
- Does `sh scripts/check-lexicon-ledger.sh` still pass?

## Scope

`schema/v0.md`: the subsection `### The finished AppSpec` under `## Validity` only.

## Must not

Do not add any other entry. The three cases the generation gate asks about, the items a
deletion leaves pointing at nothing, an answer with no requirement, and a list that uses a
field that is gone all belong to `builder/ui-spec.md` § 3 item 3, a later piece of § 5
item 10. Do not add a "fix offered" part to the record; § 3 item 3 adds it, in that later
piece. Do not change when `mergeIdentity` is required. Do not edit `### The working document`,
`### The name rule`, `## Shape`, `notes/wizard-flow.md`, `notes/decisions.md`,
`notes/open-questions.md`, `notes/roadmap.md`, `builder/ui-spec.md`, or anything under
`../appspec-wizard`.
