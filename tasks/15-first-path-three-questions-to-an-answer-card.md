# Task 15 — The first path: three questions answered, ending on an answer card

Status: done 2026-11-27 (with reservations)
Serves: roadmap C4, big-picture part 4.4 "The wizard's user interface"; build step "the first path" (a path step), last task

## Work

Background. This is the first time the engine and the UI work together in a browser
(`builder/ui-spec.md` § 5 item 5 points 2 and 3). The page opens straight on the workspace,
with no landing tour, sign-in or saving. The real engine asks its first three questions as
they stand, each on a dialog card, and the person answers them. The path ends when the third
answer shows as a card in the left box. Read § 5 items 2, 4, 5, 7 and 8, § 1 items 4, 5, 14
and 15, § 3 items 2 and 4, and § 4 items 3 to 6 first. The page, the theme, the run command
and `npm run check` exist (task 13). The browser session exists (task 14): it gives the
question now asked, takes an answer and returns accepted or the refusal's records, and gives
a fresh snapshot.

What is built, and nothing more: the workspace's two regions, the dialog card, a control for
a choice from a short list, a control for one line of text, a box for a sentence of text,
Next, and the left box with its answer cards.

1. The workspace. The mockup is `mockups/ui-04-layout-d.html`, which Appendix B names as
   current for § 1 item 4: the left box, with its Answers heading and list above its
   Requirements heading and list, and the region for the app diagram beside it. The diagram's
   region is there and empty. The page is drawn from the session's snapshot after every
   step (§ 3 item 4).
2. The dialog card. The mockup is `mockups/ui-09-question-cards.html`, which Appendix B
   names as current for § 1 items 5 and 15. The first two questions are centered cards over
   the muted workspace, as scenario F draws them, without the line "Your answer, waiting",
   since no answer is held (§ 1 item 15). The third sits beside the Answers list with its
   arrow pointing at it, as scenario A draws a small card beside a region (§ 1 items 5 and
   15). While a card is open it holds focus and nothing else on the page can be operated
   (§ 1 item 5, § 4 item 4 point 2).
3. The words. Every word of a question on a card comes from the question the session gives:
   its title, its prompt, its hint when it has one, and each choice's label and second line
   (the one list of choices task 22 gave the engine). None is typed into the UI's code. An
   answer is the picked choice's `value` with what the person typed added to it; the UI's
   code names no part of an answer that a choice settles.
4. The three questions, in their finished words (`builder/ui-spec.md` § 5 item 5 point 2),
   which the engine holds once task 20 is done.
   First, how central repo data is to the app: the choices as option rows (scenario F, and
   the option rows of `ui-04`), and Next.
   Second, the kind of app and its name: the choices as option rows, one line of text
   labeled as the name, and the button, which reads "Open the workspace", the label the
   question gives. Both are needed before the button can be used.
   Third, what the app should do: a box for a sentence of text, in the look of the text box
   in scenario D, and Next.
5. The answer card. When the third answer is accepted, a card with the typed sentence joins
   the Answers list, in the look of the answer cards in `ui-04`, arriving as § 1 item 14
   rules: it slides in, and with reduced motion on it fades in in place (§ 4 item 4
   point 4).
   On the first and third cards Next cannot be used until an option is chosen or something
   other than spaces is typed, and no option is chosen in advance.
   After the third answer the dialog shows no card, though the engine has a fourth
   question ready. This holds only until the build step that adds that question's control;
   it is not how the finished wizard behaves (§ 5 item 5 point 2).
6. Keys. Tab reaches every control, Enter or Space operates it, and focus shows the 2px
   accent outline with a 2px gap (§ 4 item 4 point 1). Each control is the browser's own
   button or form field, with a label (§ 4 item 4 point 2).
7. At 360px only this is required: the path can be finished and the page does not scroll
   sideways (§ 5 item 5 point 2).
8. The hidden heading. Task 13 left the page a main region holding one top-level heading,
   "App Wizard", read by a screen reader and not drawn, so that the empty page passes the
   scan (kept as built, ruled 2026-11-26). If the workspace brings a top-level heading of its
   own, remove the hidden one, so the page has one top-level heading; if it brings none, the
   hidden one stays.

Take sizes, spacing and layout from the two mockups' CSS, each raw value replaced by a theme
token; write the markup fresh; copy neither mockup's script nor its knobs bar (§ 5 item 7).

## Needs

nobody

## After

task 14, task 20, task 22

## Reading

The _To look at_ entry the reviewer writes, and any _visible choice_ lines: about 150 words.
Then the user's own look at the running page.

## Cost

Estimated: 120 minutes, 1.5M tokens. Actual: about 19 minutes wall time, 289k tokens (the worker reported 55 minutes).

## Done check

In `../appspec-wizard`, `npm run check` exits 0, in Chromium, Firefox and WebKit. The browser
tests for this task answer the three questions through the page from a fresh start, by keys
alone, at 1440px and at 360px, and check:

- the page opens with a dialog card showing the prompt of the engine's first question, and
  focus is inside the card;
- each choice the engine's question gives is on the card as an option, found by role and
  label;
- on the second card, Next cannot be used until a kind is chosen and a name is typed;
- after Next on the second card, the third card shows the prompt of the engine's third
  question, with a text box found by role and label;
- after a sentence is typed and Next is pressed, a card in the Answers list shows that
  sentence, word for word;
- the axe scan reports nothing at each of the four states: the three cards and the end;
- the same walk with reduced motion on reaches the same end;
- at 360px the page does not scroll sideways at any of the four states;
- the document in the session's snapshot at the end equals the document a `DriverSession`
  (`src/driver/driver.ts`) holds after the same three answers. How the test reads the
  snapshot from the page is the test-writer's and the worker's to arrange, with nothing
  added that a person can see.

## Scope

In `../appspec-wizard`: files in the UI's folder; the page's HTML; new browser tests in the
browser tests' folder. Nothing else.

## Must not

Do not build Back, Skip for now, pause, the exit into the manual workflow, the step counter,
the header, the Generate button, the device toggle, anything inside the diagram's region,
the incomplete mark on an item, the failure strip, or the phone layout (§ 5 item 5 point 2;
each is a later build step under § 5 item 6). Do not build a control for the engine's fourth
question. Do not type a question's words, a hint or a choice's label into the UI's code, and
do not translate a choice's value into other words. Do not add the optional description box
scenario F draws on the second card; § 5 item 5 point 2 names a choice and one line of text.
Do not edit any file under `src/engine/`, `src/templates/`, `src/types/` or `src/driver/`,
or the session's files from task 14 beyond calling them; anything the engine or the session
lacks is a wall to report (§ 4 item 6 point 2). Do not add a package. Do not compare
screenshots (§ 5 item 2 point 2).
