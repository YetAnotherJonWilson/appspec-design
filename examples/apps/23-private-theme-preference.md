# Example #23 — Private theme preference (one secret per-user value) — DRAFT PROPOSAL

**Status: `draft proposal` — NOT agreed. Written 2026-08-26 for the user to react to, before
it is queued or run.** This file is not yet in `examples/queue.md` and has no status row there.
Nothing in it is settled: every "decision" below is a proposal with the alternative it did not
pick, so each one can be accepted or flipped in a reply. Once the user has reacted and the
wording reflects what was agreed, the status line changes to `pre-spec`, the app gets a row in
`examples/queue.md`, and it runs.

**Why this example exists.** Roadmap item C6 (`notes/roadmap.md`) wants generated apps to be able
to keep one small per-user value secret — a light-or-dark preference — while everything else the
app stores stays public as today. This repo's method does not add a construct to the schema
because a roadmap item wants one; it adds a construct only when a worked example, run through the
real interview, hits a wall that no existing vocabulary can express. So C6's first step is to
co-specify a tiny app whose intent *requires* one secret value, run it under **block-on-Red** (the
rule that a run stops the moment it meets a question the design has no honest answer for, and
hands that question to the user instead of guessing), and let the wall that surfaces decide what
the construct is. This file is that co-spec, in proposal form.

Like #22, this is a **driven** example: it goes through the real engine in `../appspec-wizard` via
the headless driver, not through a hand-run of the templates. There is no fixture and no target
coverage. The run's outcome (emitted / wall / abandoned) is the deliverable either way, and the
**expected outcome is a wall** — that is the point.

## Definition (proposed intent)

A **tiny notes app with one private setting**. A logged-in user writes short **notes** — a title
and a body — and they are public, like any ordinary record the apps in this repo store on the
user's own PDS (their personal data server). Anyone who knows the user's identity can read them.
That is the *control*: something ordinary and public, so the run has a public thing to compare the
private thing against.

The user also chooses a **theme preference: light or dark**. That one value is **secret**: nobody
but the user can ever read it — not other users, not a visitor who knows the user's identity, not
an unauthenticated fetch against the user's repo. The app shows the user their current choice and
lets them change it. Whether the page actually turns dark is *not* part of this app: the modes
need not be implemented (C6's own framing). The preference being stored, readable back by its
owner, and invisible to everyone else is the whole proof of concept.

Stated the way a builder would say it to the wizard, the intent is two sentences: *"I write notes
that anyone can read."* and *"I pick light or dark for the app, and that choice is mine alone —
nobody else can ever see it."*

## Settled product decisions — PROPOSED (numbered so each can be accepted or flipped)

1. **The public control is a Note (title + body), a brand-new type.** Chosen because it is the
   most ordinary thing possible: a collection (the user keeps several), written only by its owner,
   added by hand — the exact shape of #1's grocery items and #6's reviews, which the flow has
   handled many times. *Alternative not picked:* adopt an existing published record type (a
   Bluesky post, say) as the control. Rejected because adopting an existing lexicon brings in its
   own question path (DQ-19, the "already out on the network" branch) and would make it harder to
   say which factor a wall belongs to.

2. **The preference is a singleton — one record per user, not a list.** When the wizard asks
   "Is this a thing you keep several of?" the answer is no. *Alternative not picked:* a collection
   of settings entries, each with a name and a value. Rejected because the point is one secret
   value, and #8's Settings record already established that a per-user preferences record is a
   singleton (DQ-32).

3. **The preference type has exactly one field: `theme`, a closed choice of `light` or `dark`,
   required.** *Alternative not picked:* a yes-no field named `darkMode`. Rejected because a
   closed-choice field reads the way a real theme setting reads, and a future third value
   ("follow the system") would be an additive change to the value list rather than a change of
   field type. This one is a coin flip; flip it freely.

4. **Secrecy applies to the whole preference type, not to one field of a public type.** The
   preference lives in its own data type; the Note type has no private field. *Alternative not
   picked:* a single Profile-style record carrying both public fields and a private `theme` field.
   Deliberately not picked: C6's lean is that a Space is a whole-record boundary, so a record type
   mixing public and private fields should be rejected or split at the schema level. This example
   should force the simplest case first and leave the mixed-field case for later (C6 step 6).

5. **The secrecy is said out loud in the intent sentence.** The builder's second intent sentence
   includes "nobody else can ever see it" explicitly, so the interview has to put that fact
   *somewhere* or admit it cannot. *Alternative not picked:* leave secrecy implicit and rely on the
   preference "obviously" being private. Rejected because an implicit reading produces no wall at
   all — the run would emit an ordinary public settings record, which is exactly what #8 already
   emitted, and would prove nothing.

6. **One view. No separate settings page, no drill-down.** The notes list, the add-note form, the
   current-theme display, and the theme form all sit on one page. *Alternative not picked:* a
   Settings page reached from a menu. Rejected for this run because the navigation question
   (T10) fires as soon as an app has two or more views, and that question is the one #22 walled on
   (DQ-66, still open). Keeping this app to one view means any wall it hits is attributable to
   privacy alone, not to navigation. A settings page can be added in a later iteration once
   DQ-66 is ruled.

7. **The modes are not implemented; the app only stores and shows the choice.** The page does not
   actually change colour. *Alternative not picked:* have the whole page switch to dark. Not
   picked because a setting changing how components render is implementation beneath the spec's
   altitude (the boundary DQ-32 drew for settings that configure other components), so the
   wizard would never ask about it anyway — and C6 says the modes need not be implemented.

8. **Both types are brand-new lexicons; nothing private is adopted from the network.** *Alternative
   not picked:* declare the preference as an existing private record type someone else published.
   Rejected: C6 names "a private *existing* type" as a further, separate question, and no such
   published type is known to exist today.

9. **Drive it whole, expect a wall, and stop there.** No trimming: both intents go into one driven
   session. The run is not expected to emit an AppSpec; it is expected to stop at the first
   question the flow cannot answer honestly. If, against expectation, it emits, that is a finding
   too — it would mean the existing vocabulary already lets secrecy be said, and the run record
   must show where.

## Data sketch (proposed fields — part of the sign-off)

Types are from the schema's closed field-type set (`text` / `number` / `yes-no` / `date` /
`reference` / `enum` / `blob` / `object-list` / `external-id`; the framework-owned kinds are not
authored by hand). `!` means required, `?` optional.

- **Note** — `title:text!`, `body:text!`. A collection; written only by its owner; added by hand;
  public. Deliberately two plain text fields and nothing else.
- **Theme preference** — `theme:enum(light | dark)!`. A singleton; written only by its owner; added
  by hand; **owner-only readable** — and *how the document says that last part is exactly what
  the run is meant to find out.* No other field. No blob, no reference, no list.

What is *not* in the sketch, on purpose: no field marked private on the Note; no second private
type; no file upload; no reference between the two types.

## Provisional model sketch — pre-interview, NOT decided; the engine leads

*(Orientation only. Driving rules apply: do not plan the question order; answer each question as
it comes, from this co-spec. Ids illustrative.)*

Plain glossary for what follows: a **requirement** is one thing the app must let a person do or
see; a **data type** is one kind of record the app stores; a **component** is one piece of the
page that fulfils a requirement (a list, a form, a detail panel); a **view** is one page holding
components.

- **Requirements, roughly:** write a note (a user action on data); see my notes (the app reads
  and displays data); set my theme (a user action on data); see my current theme (the app reads
  and displays data). Four small requirements from two intent sentences, if the builder breaks
  each sentence into its write half and its read half.
- **Data types:** `dt-note` (collection, written only by its owner, records added by hand) and
  `dt-theme-preference` (singleton, written only by its owner, records added by hand). Where the
  document records that the second type is owner-only *readable* is the open question; the
  sketch deliberately does not pre-draw it.
- **Components:** a form for notes, a list of notes, a form for the theme, a detail panel showing
  the current theme. All four are ordinary closed-set realizations the flow has produced before
  (#8's Settings singleton was edited by a form and is the direct precedent).
- **Views:** one view holding all four components (decision 6). No navigation, no drill-down.
- **Nothing to aggregate, nothing to compute:** no cross-user reads, so no query methods.

Everything the *generator* would later do with a private type — emit a Space type declaration
lexicon, request a `space:` OAuth scope, write through `com.atproto.space.putRecord` instead of
the public repo calls — is C6 steps 2 to 4 and is **hypothetical** until the Red is ratified.
None of it happens in this run; the wizard run produces (or fails to produce) a document, not a
running app.

## Anticipated pressure points (candidate walls — report, never resolve mid-run)

### 1. Where does "nobody else can ever see it" go? — THE EXPECTED RED

The walk-up, told from the builder's seat. The builder types the second intent sentence: *"I
pick light or dark for the app, and that choice is mine alone — nobody else can ever see it."*
The classification questions (T3) ask whether this involves stored data (yes) and whether the
user or the app is the actor (the user), so it becomes a user-action-on-data requirement. The
attach question ("What thing in the app does this involve?", T6) gets the answer "something
new", and the data-modeling questions begin: not a thing you keep several of (T7 — singleton);
called "Theme preference" (T8); one field, `theme`, a closed choice of light or dark, required
(T9 and its enum sub-step). So far every answer is ordinary.

Then comes **the topology question (T13)**, whose prompt is "Who writes this data?" and whose
three options are: *just me, in my own repo* (`single-writer`); *a known set of people, each in
their own repo, merged on the client* (`multi-writer-merge`); *read from someone else's appview*
(`read-appview`). The honest answer is *just me, in my own repo* — and that answer is **true but
incomplete**. It says who *writes*. It says nothing about who can *read*, and a single-writer
record in a public repo is readable by anyone; every earlier example (#8's Settings included)
relied on exactly that. Nothing in the question as presented lets the builder say "and only I
can read it back."

After that, **the origin question (T17)** — "Where do this type's records come from?" — takes
the default *I add them myself* and moves on. The component questions produce a form and a
detail panel. The view question produces one page. The engine goes quiet, and the secrecy the
builder said out loud has not landed anywhere in the document.

**How the wall will most likely be declared.** Two shapes are possible, and the driver should
take whichever the questions as presented honestly support:

- If the driver judges that the topology question is the natural home for the need — that a
  builder reading "Who writes this data?" would expect to be able to say "and nobody else
  reads it" right there — then the wall is **`no-legal-answer` at T13**, declared verbatim with
  the question on the floor.
- If the driver answers T13 honestly with `single-writer` (because the options do express who
  writes) and carries on, the wall is **`no-question-applies` at quiescence**: the engine has
  gone quiet, part of the intent is unexpressed, and no builder event opens a door to it.

The proposal's expectation is the second shape, because T13's options are not *wrong*, they are
*silent* — but the driver decides on the floor, and either is a valid wall. What matters is
that the wall's prose names the need plainly: *the document has no place to say that a record
type is readable only by its owner.*

**What the queued Red would offer as options (a lean, not a decision — C6's words).** C6 leans
toward a **posture on the data type**: a data type declared owner-only (a `private` posture,
*if ratified*), which the framework would realize as a personal Space on the user's own PDS and
which the generator would write and read through the Space calls instead of the public repo
calls. The alternatives the Red should lay out beside it:

- **Per data type** (the lean): one attribute on the type, set in the data-modeling sub-flow
  near the topology question. Simplest; matches a Space being a whole-record boundary.
- **Per field:** a privacy mark on individual fields. C6 argues against it because a Space
  cannot hide one field of a record; a type with mixed fields would have to be split anyway.
- **Per requirement:** a mark on the "set my theme" and "see my theme" requirements rather
  than on the type — privacy as a property of what the user is doing, not of the data. This
  is the `know`/`do` attribute reading C6 explicitly leaves for the Red to settle.
- **Both type and requirement**, if a read of a private type turns out to need its own mark.

Where the posture is *asked* is part of the same ruling: C6 expects it near data-type
classification — the neighbourhood of the attach question (T6) and the topology question
(T13) — but the interviewer must not invent that question mid-run.

### 2. The read-back half: "see my current theme" — a second facet of the same Red, probably not a separate wall

The builder's read requirement ("show me which theme I chose") attaches the same singleton and,
at the read-serving follow-up on the attach question (T6), answers *direct* — read straight from
the record. That is Green as far as the flow is concerned. But note what DQ-36 ruled: a view's
audience (owner versus visitor) is *emergent* — a page holding a write affordance over
single-writer data is the owner's page, and a read-only page is public. A read-only display of
the theme, by that rule, would be a **public** display of the secret. DQ-36 reserved "a declared
visibility construct for the unforced private-*read* case, if an app ever needs it" — this is
that case. The driver should not declare a second wall for it; it should make sure the first
wall's prose mentions that the read side is affected too, so the Red covers both.

### 3. The fit framing (T0) — expected Green

The opening question asks whether working with PDS data is the core of the app or a side
feature. For this app the data *is* the app: two record types and four small requirements.
Answer *core*. Not a wall.

### 4. Realizations (T12) and view formation (T20) — expected Green

A form over a singleton and a detail panel over a singleton both exist in #8's emitted document.
The notes list and note form are the #1 shape. The view question's default — one page holding
everything — is exactly decision 6. If the engine offers a drill-down (a note's own detail page)
at the parameter-edge question (T11), decline it: a second view would trip the navigation
question and re-hit DQ-66, which is already queued. **A DQ-66 recurrence is not a new finding**
and must not be queued as one; note it in the run record and stop.

### 5. What a run must NOT do

Never answer the topology question with a value that is not true (no "pretend it is
multi-writer-merge with zero members"); never bolt the preference onto the Note type to get past
the question; never answer *skip for now* at the attach question to avoid the modeling sub-flow.
*A state no honest session reaches is a Red, not a driving puzzle* (`driving.md`).

## Run protocol

Per `../appspec-wizard/docs/driving.md`, the same protocol #22 used: a file-backed CLI session
(`npm run wizard -- start sessions/23-private-theme-preference.json`, then one `question` /
`answer` step per invocation), one question at a time, answers only from this co-spec once it is
agreed — a choice this document does not settle is a **co-spec gap: stop and ask the user**,
never the dice. Consultation beyond the driving page and the answer-shape catalog is allowed but
logged, each entry a legibility finding. Outcome is exactly one of **emitted** (`.appspec.json`
plus a run record in this file), **wall** (structured outcome plus a `notes/decisions-queue.md`
entry with the transcript), or **abandoned**. Update `examples/queue.md`'s row and this status
header as the run proceeds.

The run touches no PDS and no alpha server. Proving secrecy for real — fetching the preference
unauthenticated and through the public repo calls and seeing both miss while the notes still
resolve — is C6 step 5, a later engineering step against the generated app, not part of this
example's interview.

## Factors isolated

**What this example forces that no earlier example did:** a record type whose *readers* are
restricted, not just its writers. Every prior data type in the slate is publicly readable. #8's
Settings singleton is the nearest precedent and it is public; #10's owner-versus-visitor split
was decided purely by who holds a write affordance (DQ-36), never by hiding data. This is the
private-*read* case DQ-36 reserved and no app has forced until now.

**What it deliberately does NOT try** (each is C6 step 6, "then widen", or a named further
question):

- **Many private records.** The preference is a singleton; a private *collection* waits.
- **Blobs in a Space.** No file or media field anywhere in the app.
- **Mixed public and private fields on one type.** The Note has no private field; the preference
  has no public one (decision 4).
- **Adopting an existing private lexicon.** Both types are new (decision 8); C6 names a private
  *existing* type as a separate question on top of DQ-19.
- **Shared Spaces** (a group's private data under a dedicated identity, member lists, the
  credential chain). C6 calls this "a separate, bigger idea"; nothing here touches it.
- **Navigation.** One view (decision 6), so the open DQ-66 wall is not in play.

If the run walls where this file expects, the Red it queues should be answerable in one ruling:
*one owner-only value, one type, one place in the document to say so.*
