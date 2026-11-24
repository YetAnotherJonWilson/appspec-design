# Task 08 — Write the validity rules and the name rule into the schema and the flow

Status: done 2026-11-24 (with reservations)
Serves: roadmap C4, big-picture parts 4.1 "The AppSpec document (the schema)", 4.2 "The dialog flow (the templates)" and 4.11 "Validation and completeness"

## Work
Background. `builder/ui-spec.md` § 3 item 8 (ruled 2026-11-08) gives the engine one check of
the whole document, called the validator, and one rule for when two names count as the same.
`builder/ui-spec.md` § 5 item 10 point 2 rules that the documents are brought up to such a
ruling first and the engine is written from them afterwards. This task is the document half.
Read § 3 item 8 in full before starting; it is the source for every sentence below. Change
no code.

1. `schema/v0.md`: add a new section `## Validity`, placed between `## Shape` and
   `## Parked decisions (the Red holes)`, with these three subsections.

   `### The working document`. A numbered list of the rules a document must pass while it is
   being worked on. § 3 item 8 names six kinds: every item's required fields; ids unique
   across the document; the closed sets (a slot whose value must be one of a fixed list); a
   reference slot naming an item of the right kind, where that item exists; input names
   distinct on one node; a navigation component's pages drawn from its views. Under each
   kind, list every place in `## Shape` that states such a rule, one numbered line per rule,
   each line quoting the slot's name as `## Shape` writes it. The comments in `## Shape`
   marked `VALIDATION`, `VALIDATOR RULE`, `REQUIRED` or `REQUIREDNESS`, and the list headed
   "Constraints the types cannot express" at the top of
   `../appspec-wizard/src/types/appspec.ts`, are where to start; the markers are not used
   on every rule, so read the whole of `## Shape` for rules stated without one. Then
   state two limits in plain words. First: a reference slot that names an item which does
   not exist is accepted in a working document. Second: the slots the engine's working
   document may leave empty are not required here. Those are `app`, `archetype` and a data
   type's `cardinality`, as `WorkingAppSpec` in `../appspec-wizard/src/templates/support.ts`
   has them.

   `### The name rule`. Two names are the same when they agree after folding: trim, lowercase,
   drop every character that is not a letter or a digit. Give § 3 item 8's three example
   spellings. The spelling typed is kept as the label. A name that folds to nothing is
   refused. The rule holds within one kind and never across kinds; list the kinds as § 3
   item 8 lists them. Enum values and input names keep exact-match distinctness. Adopting the
   same published lexicon twice is refused.

   `### The finished AppSpec`. One sentence only: the finished document passes every rule of
   the working document and also has no holes. Task 10 fills this subsection in.

2. `notes/wizard-flow.md`: add one bullet, labeled `**Name already in use**`, to each of T1,
   T8, T9 and T20. Each bullet says which names the step compares under the schema's name
   rule (point to `schema/v0.md` § Validity, do not restate the folding), that the answer is
   refused, and the sentence shown under the box. For T8: data types, new and adopted
   together. For T9: the fields of the one data type; enum values keep exact match. For T20:
   views. For T1: § 3 item 8 lists the app name as a kind of its own and names nothing an
   app name could collide with, so the T1 bullet states only the refusal of a name that
   folds to nothing, and says so. Draft the sentences in the plain style of
   `builder/ui-spec.md` § 1; they are drafts for the user to accept or reword.

3. `notes/wizard-flow.md`, T6, the already-on-network option: add one bullet, labeled
   `**Proposed name**`. When the adopted lexicon's last name segment is the same as an
   existing data type's name, the card's pre-filled name is the second-to-last segment and
   the last, as words ("feed post"), which the person may change. If that is in use too, the
   name-already-in-use sentence shows. No other type is renamed. Adopting a lexicon the app
   has already adopted is refused, with a sentence naming the data type that has it; draft
   that sentence too.

End your report with a list headed "Not stated in the schema": any rule you expected under
one of the six kinds and could not find stated in `## Shape`. Add none of them to the section.

## Needs
nobody

## After
none

## Reading
The drafted sentences in `notes/wizard-flow.md` (five or six sentences), the name rule's
subsection, and the "Not stated in the schema" list: about 280 words. The numbered list of
rules is reference; the checklist covers it. The user merges this task because it edits
`notes/wizard-flow.md`.

## Cost
Estimated: 30 minutes, 250k tokens.   Actual: 25 minutes, 266k tokens (all three agents).

## Done check
A checklist at `tasks/checks/08.md`, each line yes or no:
- Does `schema/v0.md` have a `## Validity` heading after `## Shape` and before
  `## Parked decisions (the Red holes)`, with the three subsections named above?
- Does every numbered rule under `### The working document` quote a slot name that occurs
  verbatim in `## Shape`?
- Does every line of `## Shape` containing `VALIDATION`, `VALIDATOR RULE`, `REQUIRED` or
  `REQUIREDNESS` have a numbered rule naming the slot its comment belongs to?
- For each line of `## Shape` containing `refused`, `iff`, `must`, `exactly one`, `unique`,
  `distinct` or `cannot`: does it either have a numbered rule naming the slot its comment
  belongs to, or say something other than a condition a document must meet (design advice,
  history, what the engine does when asked)? Answer line by line; one line that is a
  condition on the document and has no rule makes this a no.
- Does the subsection say a reference to an item that does not exist is accepted, and that
  `app`, `archetype` and `cardinality` are not required?
- Does `### The name rule` give the three folding steps, the kinds, the two exact-match
  exceptions, the folds-to-nothing refusal and the duplicate-adoption refusal?
- Is `### The finished AppSpec` one sentence?
- Do T1, T8, T9 and T20 in `notes/wizard-flow.md` each have exactly one
  `**Name already in use**` bullet, and T6 exactly one `**Proposed name**` bullet?
- Does `git diff --stat` show only `schema/v0.md` and `notes/wizard-flow.md` changed, and is
  nothing inside `## Shape` changed?
- Does `sh scripts/check-lexicon-ledger.sh`, which reads `schema/v0.md`, still pass?

## Scope
`schema/v0.md`: the new `## Validity` section only. `notes/wizard-flow.md`: the five new
bullets under T1, T6, T8, T9 and T20 only.

## Must not
Do not add, drop or change a rule; this task collects what `## Shape` and § 3 item 8 already
state. A rule that seems missing goes in the report's list, not in the section. Do not edit
anything inside `## Shape`. Do not decide what an app's name is compared against; § 3 item 8
names nothing, so write nothing. Do not write the list of holes or the shape of a hole's
record; that is task 10. Do not write anything about the document handed in whole, deletion,
the saved record or its version number; those are later pieces of `builder/ui-spec.md` § 5
item 10. Do not reword any existing prompt in the flow. Do not edit `notes/decisions.md`,
`notes/open-questions.md`, `notes/roadmap.md`, `builder/ui-spec.md`, or anything under
`../appspec-wizard` or `../atproto-app-builder`.
