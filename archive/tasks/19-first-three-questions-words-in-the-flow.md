# Task 19 — Write the finished words of the first three questions into the flow

Status: done 2026-11-26
Serves: roadmap C4, big-picture part 4.3 "The engine"

## Work

Background. The flow document, `notes/wizard-flow.md`, gives every question placeholder words
marked _(phrasing TBD)_, and the engine copies them. `builder/ui-spec.md` § 1 item 15 rules
that each question's words are decided as its card is drawn, and § 5 item 5 point 2 (ruled
2026-11-25) rules that the first three questions' finished words go into the flow and then
the engine before the browser UI's first path is built. Two of the three cards are drawn and
accepted: scenario F of `mockups/ui-09-question-cards.html`. This task is the document half.
Change no code.

1. What a question's words are. In `## Template structure`, say that a question on a card
   has these words, each given by the template and none by the UI: a short title; the
   question; an explanation shown under it, when it has one; for each choice a label and,
   when it has one, a second line, both apart from the value that is stored; a label for
   each part of an answer that has more than one part; and the label of the card's button,
   when it is not Next (`builder/ui-spec.md` § 3 item 2).
2. The first question (T0). Replace the placeholder prompt and choices with scenario F's
   first card, word for word: the title "Before your first app", the question, the
   explanation, and the three choice labels, each against the value it stores (`core`,
   `one-of-several-parts`, `a-small-feature`).
3. The second question (T1). Scenario F's second card, word for word: the title "Name and
   kind", the question, the explanation, the part labels "Name", "One line about it
   (optional)" and "Kind", the three choice labels with their second lines, each against
   the value it stores (`do-led`, `know-led`, `mixed`), and the button's label, "Open the
   workspace".
4. The third question (T2), the first time it is asked on a card in the workspace. No card
   is drawn for it. The question has a wording for each kind of app (ruled 2026-11-25,
   `builder/ui-spec.md` § 5 item 5 point 2): one for `do-led`, one for `know-led`, one for
   `mixed`. Write a title, the three questions and an explanation as drafts for the user to
   accept or reword, in the plain style of `builder/ui-spec.md` § 1, and mark each
   _(draft)_. Leave the re-offer's words ("Is there anything else this app should do?") as
   they are.
5. Remove _(phrasing TBD)_ from the lines this task finishes, and from no other.
6. One dated entry in `archive/wizard-flow-updates.md`.

## Needs

nobody

## After

none

## Reading

The words written for the three questions: about 230 words. The third question's are drafts
to accept or reword.

## Cost

Estimated: 30 minutes, 0.3M tokens. Actual: about 5 minutes, 114k tokens (test-writer and worker; the review not counted).

## Done check

A checklist at `tasks/checks/19.md`, each line answered yes or no:

- Does `## Template structure` name the six kinds of words in item 1?
- Do T0's title, question, explanation and three choice labels match scenario F's first card
  character for character, each label beside its stored value?
- Do T1's title, question, explanation, three part labels, three choice labels with their
  second lines and the button's label match scenario F's second card character for
  character, each choice label beside its stored value?
- Does T2 hold, for its first asking, a title, a question for each of `do-led`, `know-led`
  and `mixed`, and an explanation, each marked _(draft)_, with the re-offer's words
  unchanged?
- Is _(phrasing TBD)_ gone from the finished lines of T0 and T1 and still present on every
  other template that had it?
- Does `git diff --stat` show only `notes/wizard-flow.md` and
  `archive/wizard-flow-updates.md` changed, and in the flow only `## Template structure`,
  T0, T1 and T2?

## Scope

`notes/wizard-flow.md`: `## Template structure` and the Prompt, Response mode and Options
bullets of T0, T1 and T2. `archive/wizard-flow-updates.md`: one entry. Nothing else.

## Must not

Do not change what a question does: its trigger, its mutation, what it queues, or a stored
value. Do not write finished words for any other question; each is decided as its card is
drawn (§ 1 item 15). Do not reword anything scenario F draws. Do not leave out the line
"Your answer here is only for you; nothing is recorded." Do not write the line "Your answer,
waiting"; it is the UI's, shown only when an answer is held (§ 1 item 15). Do not edit
`schema/v0.md`, `builder/ui-spec.md`, `notes/decisions.md`, a mockup, or anything under
`../appspec-wizard`. Do not write the landing's question, "What would you like to build?"
(§ 1 item 1), into T2; it is the landing's, asked before the kind is known.
