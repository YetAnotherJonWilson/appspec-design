# Example #19 — Event watch with notifications (subscriptions / notifications)

**Status: `out-of-scope` (terminal)** — co-specified 2026-06-27; first run 2026-07-01 built the full Green prefix
and blocked on **DQ-44** at requirement typing (T3), as designed. **DQ-44 ratified 2026-07-03 as a boundary
ruling** (`decisions.md`): subscriptions/notifications are **out of the framework's declarative scope** under the
**client-realizable-floor test** — no completion run, no AppSpec, no coverage axis. #19 retires as the T0 fit
framing's second canonical example; its Green prefix below stands as the boundary's evidence (the data fits; the
app's reason for existing has no client floor). Post-slate forcing example reopening **OQ7** — this is OQ7's
**original** question (`notes/open-questions.md` OQ7, raised 2026-05-24 from #8's calendar: "subscribes to
updates … via notifications from the source"). Third and last of the three sequenced OQ7 forcing examples (#17
provenance → #18 re-sync → **#19 subscriptions**). It is the **most divergent** from the current model and the
**biggest move** — deliberately last.

**WILL block on Red — by design, and likely the deepest block of the three.** The current model is **UI + data
+ user-initiated interaction**: requirements are the closed-top four `show` / `do-ui` / `do-data` / `read`
(2026-05-31 refactor), every one of which is **user-initiated** and **outputs to a view**. #19 introduces two
things that fit neither: a **subscription** (a *standing* trigger that fires over time **without the user
acting**) and a **notification** (an output channel **beyond the UI** — it reaches the user when the app is
closed). `schema/v0.md` (`origin.source` comment, ~`:159`) and OQ7 both record this as unbuilt. So the run is
**expected to stop and queue a Red** (prospective **DQ-44**) — possibly **two** entangled Reds (the standing
trigger; the out-of-UI output) — not invent the constructs. This file is the co-spec the run is delegated over;
it deliberately does **not** pre-decide the shape.

## Definition (co-spec draft)

An **event watcher** — the user **subscribes to a topic** (events matching their interests on the open network
— "live music in Brooklyn," "ATProto meetups") and is **notified when a new matching event is published**, even
when the app isn't open. The value of the app **is the alert**: the user sets up what to watch, then the app
**runs in the background over time** and **pushes a notification** when something matches; opening the app shows
a list of past alerts.

Two things here have no home in the current model:

- **The subscription is a standing watch.** It is not a `read` the user triggers by opening a view — it fires
  **on the source producing a new match**, with **no user action**, indefinitely, in the background.
- **The notification is an output beyond the UI.** Every existing requirement outputs to a view; a notification
  reaches the user **when the app is closed** (push / email / an out-of-band inbox). That out-of-UI channel is
  genuinely new surface.

(Swap the domain freely — a price-drop watch, a restock alert, a "someone replied to my post" notifier — the
point is "a standing background watch over a source that emits an out-of-UI alert on a matching change.")

**The new things vs. everything prior.** #8/#18 ingest source records *into an owned collection the user
browses* (still a `read` of owned data, user-initiated). #19's subscription **does not materialize a browsable
collection as its purpose** — its purpose is **to fire**. And its output is **not a view** — it is a push. The
watch *criteria* are ordinary owned data (like #8's `Settings` singleton or #6's place selection — settled);
the genuinely-new constructs are **(1) the standing subscription that consumes the criteria** and **(2) the
notification output channel**. The polling/delivery *logic* is implementation (meta-pattern); the **declared
shape** of "subscribe to X; notify on match" is the Red.

## The forcing question (what this example exists to surface)

> How does the spec express **background behavior over time** (a subscription that fires without the user
> acting) and an **output channel beyond the UI** (a notification), keeping the polling/delivery **logic** out
> of scope (meta-pattern)? Does this **decompose** into existing constructs, or does it need **new** ones — and
> if new, a **fifth requirement type**, a **subscription/notification node**, or a **method/origin facet**?

The natural candidates — **not to be assumed by the run** — span the real options, smallest move to largest:

- **(smallest) An origin/method facet** — a flag on the source: `origin.notify?: true` ("when this source
  emits a new matching record, notify"), or a `methods[].kind:"subscription"` (ATProto has a native
  `subscription` lexicon type — event streams; the inherited wizard's method family is Query/Procedure, and a
  subscription is the third native shape). Minimal; keeps the closed-top requirement set intact.
- **(middle) A notification output target** — a first-class output channel construct (an out-of-UI sink the
  way a view is the in-UI sink), bound by a subscription. The current model has exactly one output (views); this
  adds a second. The novelty (out-of-UI output) gets its own construct, the trigger rides a method/origin.
- **(largest) A fifth requirement type** — the closed-top four (`show`/`do-ui`/`do-data`/`read`) is broken open
  for a `watch`/`notify` type (app-actor, over-time, out-of-UI substrate). This is a **major** move (the
  2026-05-31 refactor closed that set deliberately); the run must **surface** it, not make it.

Sub-questions the Red should carry (context only, **not** pre-decided):

- **One construct or two?** The subscription (trigger) and the notification (output) are separable — a
  subscription could feed a view instead of a push; a notification could be fired by a `do-data` write instead
  of a watch. The run may surface **two** Reds (standing trigger; out-of-UI output) or one paired construct.
- **Does it break the closed-top requirement set?** The 2026-05-31 refactor factored requirements by actor ×
  substrate into a *closed* four. A subscription is **app-actor, over-time**; a notification is an **out-of-UI
  substrate**. Neither fits the existing cells — so either the model decomposes them onto methods/origins
  (set stays closed) or it needs a new cell (set opens). This is the load-bearing sub-question.
- **Where the trigger logic lives** — the meta-pattern says polling/matching/delivery is implementation. The
  declared shape is *what* is watched (the criteria, which are owned data) and *that* it notifies — never *how
  often* or *by what channel mechanics*. Confirm the Red stays on shape.
- **Relation to #18's recurrence** — #18's recurring seed also "watches a source over time," but its output is
  a **materialized owned collection** (still a `read`); #19's output is a **push** (out-of-UI). They share the
  over-time character; they differ on output. The Red should note the link without conflating them.

## Target coverage

#19's job is OQ7's original subscription/notification sliver:

- **`subscription` (standing background trigger) — first exercise** (prospective new construct, opened by the
  ratifying decision) — a watch that fires on a source change with no user action.
- **`notification` (out-of-UI output channel) — first exercise** (prospective new construct) — output that
  reaches the user when the app is closed; the second output sink alongside views.

(These may resolve to one paired construct or two — the coverage axis/axes follow the ratified shape.)

**Cleanest isolation available (acknowledging this one is inherently less clean).** #19 is built down to the
*watch criteria as ordinary owned data* (settled — the #8 `Settings` / #6 selection precedent) so that the
**only** genuinely-new things under test are the subscription and the notification. Deliberately
**single-writer, minimal owned data (the criteria), `view:single`** for the alert history. But unlike #17/#18 —
each a clean one-factor delta over an existing example — #19 forces **two** new constructs at once because they
are intrinsically paired (a subscription's purpose is to notify); the co-spec keeps everything *else* settled so
the pairing is the sole novelty.

**Not #19's job (already covered; fine if they fall out, do not contrive):** `req:do-data` (set the watch
criteria — #1/#8), `req:read` (browse alert history — #1/#8), `arch:do-led`/`know-led` (per how it resolves),
`data:new-lexicon` (#1/#8), `topology:single-writer` (#1/#8), `cardinality:singleton` if the criteria are a
singleton (#8/#10). `view:multi` / nav is **not** exercised (single view). **No re-sync** (that is #18 — and
#19's output is a push, not a materialized collection).

## The honesty guardrails — THREE lines to hold for #19

1. **Declare the subscription + notification shape, never the delivery logic (meta-pattern, the headline).**
   The spec declares *what is watched* (criteria = owned data) and *that it notifies* — and **nothing** about
   *how*: no polling interval, no push provider, no schedule, no matching algorithm, no delivery channel
   mechanics. If the run reaches for a `pollEvery` / provider / channel-config field, the framing has drifted —
   stop. The Red is the *declared shape*, not the machinery.
2. **A notification is not a view / `show` / `read` (the out-of-UI novelty — the headline distinction).** A
   notification reaches the user **when the app is closed** — an output channel *beyond* the UI. The current
   model's only output is the view; modeling the alert as "just another view/`show` component" **erases the one
   genuinely-new thing** #19 exists to surface. If the run lands the notification as a view, the example has
   failed its job — the out-of-UI output is the legitimate Red.
3. **A subscription is not a `read` (the over-time novelty).** A `read` is **user-initiated** (the user opens a
   view; the read fires). A subscription is **standing** — it fires on the source changing, **no user action**,
   indefinitely. Do not collapse the watch into "a `read` that runs on a timer" — the trigger semantics
   (source-driven, background, no user in the loop) are the distinction, and part of the legitimate Red.

## Provisional model sketch — pre-interview, NOT decided

- **Archetype:** ambiguous on purpose — the watch/notify is neither a standing browsable read nor pure CRUD.
  Provisionally `do-led` (the user sets up and owns a watch), but the archetype fit is itself a small open
  question the run may surface (the value is an *event*, not a screen).
- **Data type (the criteria — ordinary owned data, settled, NOT the new factor):**
  - `dt-watch` — `Watch { topic:text, area?:text }` (the watch criteria the user configures), `source:"new"`,
    `topology:"single-writer"`, `cardinality:"collection"` (or `singleton` if one watch). Plain manual owned
    data — the #8 `Settings` / #6 place-selection precedent. **This is not the Red.**
  - _(Optional)_ `dt-alert` — `Alert { eventTitle:text, eventDate:date, seenAt:date }`, an owned log of past
    alerts so the app has something to *show* on open. Also ordinary owned data — included only so `r3`'s read
    has a target; **not the Red**. (If the notification construct subsumes a history, this may fold away — a
    sub-question for the run.)
- **Answers:**
  - `a1` — intent: "an app where I set up what kinds of events to watch for, and it notifies me when a new
    matching event is published — even when the app's closed — and I can review past alerts."
- **Requirements:**
  - `r1` `do-data` — "set up and edit what I'm watching for" (the criteria — ordinary owned-data CRUD, **Green**).
  - `r2` = the **SUBSCRIPTION** — "watch the source for new matching events" (a **standing background trigger**;
    fits none of the four closed-top types — **the Red**).
  - `r3` = the **NOTIFICATION** — "notify me when a match appears" (an **out-of-UI output channel** — **the
    Red**; may be the same Red as `r2` or a paired one).
  - `r4` `read` — "review past alerts" (ordinary read of `dt-alert` — **Green**; gives the single view content).
- **Components (`first-party` where they resolve):**
  - `c-watch-form` — `form`, configure the watch criteria. Binds `r1`. **Green.**
  - `c-subscription` / `c-notify` — the subscription + notification affordances. Bind `r2`/`r3`. **Realization
    unknown — the Red** (no `componentType` covers a standing watch or an out-of-UI sink; the closest prior
    move was `componentType:"open"` for novel affordances, but a notification is an *output channel*, not a
    UI widget, so even `open` may not fit — surface it).
  - `c-alert-list` — `list`, shows past alerts. Binds `r4`. **Green.**
- **View:**
  - `v-watch` (`view:single`) — holds `c-watch-form` and `c-alert-list` (the in-UI surface). The notification
    output is **not** in this view (that is the whole point — guardrail 2). No view-to-view nav → no chrome, no
    `parameterizes`.

## Where a run will block (anticipated)

**Primary expectation: ONE or TWO Reds (prospective DQ-44) — the standing subscription and the out-of-UI
notification.** The run lays the Green prefix unproblematically — `dt-watch` (manual owned criteria, the #8/#6
base), `dt-alert` (owned log), `r1`/`r4` (`do-data`/`read`), `c-watch-form`/`c-alert-list`, the single view —
and **blocks at requirement typing (T3/T4)** when it tries to classify "watch the source over time" and "notify
me": neither fits the closed-top `show`/`do-ui`/`do-data`/`read` set, and there is no
subscription/notification construct (`schema/v0.md` / OQ7). The run **stops and queues the Red** with the full
forcing question above (decompose vs. new construct; fifth requirement type vs. method/origin facet vs.
notification output target; one paired construct or two; logic stays implementation), **proposing nothing** —
the #16 first-run posture. This is the **deepest** of the three blocks: it potentially reaches the **closed-top
requirement set** itself, so the queued Red must flag that the resolution may be a *structural* change, not a new
leaf field — and must **not** crack the requirement set open on its own.

Latent micro-Reds the co-spec steers clear of — do **not** open these unless genuinely and separately blocked:

- **Delivery logic as a schema construct (the main implementation risk).** Polling cadence, push provider,
  channel mechanics, matching algorithm — all implementation (meta-pattern, guardrail 1). No queue entry; hold.
- **Modeling the notification as a view/`show` (the main honesty risk).** That erases the out-of-UI novelty
  (guardrail 2). The legitimate Red is the out-of-UI output channel — do not let the run "solve" it with a view.
- **Modeling the subscription as a `read`-on-a-timer.** Erases the over-time/no-user-action novelty (guardrail
  3). The trigger is source-driven and background.
- **Conflating with #18's recurrence.** #18's over-time output is a materialized owned collection (a `read`);
  #19's is a push (out-of-UI). Note the shared over-time character; do not merge the constructs.
- **The archetype micro-question.** If the archetype fit feels off (the value is an event, not a screen), note
  it as context on the main Red, not a separate block.

## Notes for running the interview

- **Expect to BLOCK — the deepest of the three (the #16 first-run posture, reaching toward the requirement
  set).** The constructs it forces are **not** authored-ahead (OQ7's original, unbuilt question), so the honest
  outcome is a queued Red (prospective DQ-44), status `blocked`. Closest precedent for the posture: #16; but #19
  may reach the **closed-top requirement set** itself — flag that the fix could be structural.
- **Build the full Green prefix first, then stop cleanly at the subscription/notification.** The watch criteria
  and the alert log are ordinary owned data (settled) — author them (so the queued Red carries a concrete,
  mostly-built graph), then block at requirement typing on the standing watch + out-of-UI notify. Queue the Red
  with the forcing question; do **not** invent a fifth requirement type, a notification node, or any construct.
- **Hold ALL THREE honesty lines** — most importantly that a notification is **not** a view (the out-of-UI
  output is the genuinely-new surface) and a subscription is **not** a user-initiated `read`.
- **Keep everything else settled and minimal** — single-writer owned criteria + alert log, one view, no nav; the
  subscription + notification pairing is the only thing under test. Resist the pull to also model re-sync (#18)
  or a live community read.
- **On ratification:** if the Red resolves to a subscription/notification construct (whatever shape — facet,
  output target, or new requirement type — the user ratifies), a completion run authors the graph, emits
  `examples/apps/19-event-watch-notify.appspec.json`, and the new coverage axis/axes (subscription;
  notification) are opened and ticked in `notes/coverage-matrix.md`. This closes OQ7's last and original sliver
  — at which point OQ7 is fully resolved (provenance #17, re-sync #18, subscriptions/notifications #19).

## Established (run output)

**First run 2026-07-01 — full Green prefix built; blocked on ONE paired Red (DQ-44) at requirement typing
(T3), exactly as anticipated.** Graph: 1 answer · 2 requirements (+ 2 unclassifiable sub-intents — the Red) ·
2 data types · 0 methods · 2 components · 1 view.

- **Archetype:** `do-led` (T1 — the co-spec's provisional read: the user sets up and owns a watch). The
  archetype-fit micro-question (the value is an *event*, not a screen) is carried as context on DQ-44, not a
  separate block.
- **a1** (T2, verbatim from the co-spec): "an app where I set up what kinds of events to watch for, and it
  notifies me when a new matching event is published — even when the app's closed — and I can review past
  alerts."
- **T3 / T3.5 — a1 breaks down into four sub-intents** (`card:answer-fanout`):
  - **r1 `do-data`** — "set up and edit what I'm watching for" (T3: substrate data — the criteria are stored;
    actor user). **Green.**
  - **r2 — BLOCKED at T3.** "watch the source for new matching events." Fits no cell of the actor × substrate
    table: app-actor, but not display/read-on-view-open — a **standing trigger** that fires on the source
    producing a match, over time, with **no user action**. No legal `type`, so no requirement node is
    authored; the id `r2` is reserved. **The Red (DQ-44).**
  - **r3 — BLOCKED at T3.** "notify me when a match appears." An **output beyond the UI** — every existing
    requirement type outputs to a view; a notification reaches the user when the app is closed. No legal
    `type`, so no requirement node is authored; the id `r3` is reserved. **The Red (DQ-44 — the paired half;
    one-construct-or-two is an undecided sub-question carried on the Red).**
  - **r4 `read`** — "review past alerts" (T3: substrate data — the alert log; actor app). **Green.**
- **dt-watch** — `Watch`: `cardinality:"collection"` (T7 — several watches: "live music in Brooklyn," "ATProto
  meetups"), `source:"new"`, `topology:"single-writer"` (T13), **no `origin`** (manual — the user types the
  criteria; T17 not fired). Fields (T9): `topic:text` required, `area:text` optional. Ordinary owned data (the
  #8 `Settings` / #6 selection precedent) — not the Red.
- **dt-alert** — `Alert`: `cardinality:"collection"`, `source:"new"`, `topology:"single-writer"` (T13),
  **no `origin`** (per the co-spec: an ordinary owned log, included so r4's read has a target). Fields (T9):
  `eventTitle:text`, `eventDate:date`, `seenAt:date` (all required). NB *what writes an Alert* (the
  subscription firing) is deliberately **not** declared here — its populating write, and whether a notification
  construct subsumes the history entirely (folding dt-alert away), are sub-questions carried on DQ-44.
- **Components** (T15 default one-per-requirement; realized at T12):
  - **c-watch-form** — `form`, binds r1 + dt-watch, `origin:"first-party"`. **Green.**
  - **c-alert-list** — `list`, binds r4 + dt-alert, `origin:"first-party"`. T11 (species A) on the list:
    selecting an alert opens nothing (single view, no detail — co-spec). **Green.**
  - **c-subscription / c-notify — NOT authored (blocked).** No requirement to bind (r2/r3 have no type) and no
    realization covers them: a standing watch is not a UI widget, and an out-of-UI sink is not an in-view
    component — even `componentType:"open"` presumes an in-view widget. Surfaced on DQ-44.
- **View:** **v-watch** (`view:single`) — `componentIds: [c-watch-form, c-alert-list]`. The notification output
  is deliberately **not** in this view (guardrail 2). No nav (T10 not queued — one view), no `parameterizes`,
  no methods, no widgets.

**All three honesty guardrails held:** (1) no polling/schedule/provider/channel field anywhere — the run
declared only *what* is watched (criteria = owned data); (2) the notification was **not** landed as a
view/`show`/`read` — r3 blocked instead; (3) the subscription was **not** collapsed into a `read`-on-a-timer —
r2 blocked instead. None of the latent micro-Reds was opened: delivery logic (held), notification-as-view
(held), read-on-timer (held), #18 conflation (noted on DQ-44 as a link, not merged), archetype fit (context on
DQ-44 only).

## Resume here

**`out-of-scope` — terminal; nothing to resume.** DQ-44 was **ratified 2026-07-03 as a boundary ruling**
(`decisions.md` 2026-07-03): subscriptions/notifications fail the **client-realizable-floor test** — the
generated artifact is a static client-side app, and a standing watch is *spontaneous* (when no tab is open,
nothing anywhere can run; delivery needs a push channel), unlike appview/computed methods, which are *called* by
an open client and pass. No construct was adopted; the requirement set stays closed at four; r2/r3 are never
typed; no completion run, no AppSpec, no coverage axis. Open-tab alerting was explicitly parked out with the
ruling; the in-scope maximum of the underlying need is the on-open check ("what's new since my last visit" —
plain `read` freshness / `origin.refresh`, no new vocabulary). The recorded door: a future `servedBy`-shaped
watcher service by DID (the ATProto standing-service genre), not authored-ahead. #19's role is now
**pedagogical**: the T0 fit framing's second canonical example — everything fits except the app's reason for
existing. This ruling **closes OQ7 in full** (provenance #17, re-sync #18, subscriptions/notifications by
boundary).
