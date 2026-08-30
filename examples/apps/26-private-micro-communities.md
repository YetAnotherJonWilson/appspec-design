# Example #26 — Private micro-communities (a Spaces test app: anyone starts a private group and invites people) — DRAFT PROPOSAL

**Status: `draft proposal` — NOT agreed. Drafted 2026-08-29 from `examples/ideas/26-private-micro-communities.md`
for the user to react to, before it is queued or run.** Not in `examples/queue.md` yet. Every
decision below is a proposal with the alternative it did not pick; accept or flip each in one reply.

**This is the first *group* Spaces app** (roadmap C6; protocol facts in `notes/atproto-spaces.md`).
#23 — one secret value per person — is the drafted first Spaces slice and is designed to wall
where the flow has no way to say "this is private." This app walls at the same place, one step
later, and needs more besides (a group, membership, several communities per person). Two ways to
sequence it, for the user to pick: **(a)** run #23 first as the small forcing example, rule on
the wall, then run #26 on the ratified vocabulary; or **(b)** skip #23 and let #26 be the forcing
example, accepting a bigger transcript at the wall. This draft assumes **(a)**.

**Moved in from #25 (user, 2026-08-29):** invites. The user wanted an invite to be *private,
user-to-user* — click a name, send one, perhaps over Bluesky DMs — and took them out of the public
app because a private invite has no honest home there. So this app carries the whole invite story:
in the draft below, inviting *is* the founder adding a member (decision 2), which is private by
construction but does not *tell* the invitee; whether to add a nudge to a non-member (a Bluesky DM
would be a procedure served by an outside engine — a slot the vocabulary names but no example has
exercised) is a question for the walkthrough, not settled here.

**What the idea file did not answer** (guessed below and marked): who besides the founder can
change membership; what an admin can do; whether a community's existence is itself private;
whether the content types are the same as #25's; whether invites are records or just the act of
adding someone.

## Definition (agreed intent, from the idea file)

Anyone can start a private micro-community around a mental-health concern and invite people into
it. Members share resources and ideas with each other and comment; nobody outside sees anything.
A community has an owner and can have admins; either can invite people (invites moved here from #25).

Stated to the wizard: *"I can start a private community, name it, and invite people; only its
members can ever see anything inside it."* — *"Inside a community, members share resources and
ideas and comment on them."* — *"I can make another member an admin."*

## Proposed decisions (each with the alternative not picked)

1. **A community is a Space whose authority is its founder's own identity** (one Space per
   community, keyed by an id; the founder's PDS creates it). *Alternative not picked:* a dedicated
   identity per community, so ownership can move and the group outlives the founder. Not picked
   as the first cut: it means minting and holding a key per community, and #24's "grant, never
   move" precedent covers the ownership question more cheaply.

2. **Membership is the Space's member list, changed by the founder only** (the protocol's
   `memberListPolicy`; `addMember` / `removeMember` by the authority). "Invite someone" *is* adding
   them; there is no invite record. *Alternative not picked:* an `Invite` record the invitee
   accepts. Not picked because an invite record in a public repo leaks the community's existence,
   and inside the Space the invitee cannot read it yet.

3. **Admins are a grant record inside the Space, written by the founder, naming a member; what
   an admin can do is app-level** (behavior by reference, as #24's `OwnershipGrant`). In the
   first cut an admin can remove posts `[guess]`; an admin **cannot**
   change membership (and so cannot invite — the point the user's "admins or owners" wording
   pulls against), because as far as the research says only the Space's authority can. *Alternative
   not picked:* admins who can add members. Not picked because the protocol (per the current notes)
   does not allow it without a managing-app policy, which is a different, heavier design.

4. **The content types are the same three shapes as #25 — Resource, Idea, Comment — but kept
   inside the Space, as brand-new lexicons of this app.** *Alternative not picked:* adopt #25's
   lexicons so a post could in principle be moved between the public and private apps. Not picked
   because the C6 lean is that a Space is a whole-record boundary and mixing public and private
   homes for one type is the case to leave for later.

5. **A community's existence is private too.** Its name and description are a `Community` record
   inside its own Space, written by the founder; there is no public trace at all (#25 no longer
   carries invites). *Alternative not picked:* a public `Community` record (name,
   about) with private contents. Not picked because "private" in the note reads as the whole
   thing, and a public directory was rejected along with #25's invites.

6. **The secrecy is said out loud in the intent** (#23's decision 5): "only its members can ever
   see anything inside it." Without it the run would emit an ordinary public app and prove nothing.

7. **Views: my communities → community page (resources, ideas, newest first; the two post forms;
   the member list) → post page (comments, comment form); new-community form; members/admin page
   (founder: add or remove members, grant admin).** Menu chrome. *Alternative not picked:* fold
   members into the community page. Not picked to keep the founder-only actions in one place.

8. **Drive whole, expect a wall at the privacy statement, stop there.** The transcript up to the
   wall is the deliverable. If sequencing (a) is chosen and #23's ruling gives the flow a way to
   say "private," this expectation changes to *aim to emit* and the pressure points below come
   into play.

## Data sketch (proposed fields — part of the sign-off)

Field types from the schema's closed set. `!` required, `?` optional. Every type is a brand-new
lexicon. **Every record below lives inside the community's Space**, in its author's per-Space
repo.

- **Community** — `name:text!`, `about:text?`. One per Space, written by the founder.
- **AdminGrant** — `member:<identity>!`. Written by the founder.
- **Resource** — `title:text!`, `link:text?`, `why:text?`.
- **Idea** — `body:text!`.
- **Comment** — `resource:reference(Resource)?`, `idea:reference(Idea)?` (exactly one), `body:text!`.

Not a record: membership (the Space's member list, managed through the protocol's space calls, not
a lexicon) — see pressure point 2.

## Anticipated pressure points (candidate walls — report, never resolve mid-run)

1. **Saying "private to a group" at all** — #23's wall, generalized from "private to me" to "shared
   with these members." Expected wall.
2. **Membership is not a record.** The member list is protocol state on the Space, not a lexicon
   in a repo; "add a member" is a call, not a write. The flow's do-data vocabulary writes records —
   whether there is any honest slot for "change the Space's member list" is a finding.
3. **Many Spaces per person, one per community.** #23 has one Space (`self`). "My communities" is
   "the Spaces I am a member of" — a read the flow has no name for.
4. **Reaching a non-member.** Adding someone to the member list does not tell them. A nudge — a
   Bluesky DM, say — would be a procedure served by an outside engine, a slot the vocabulary names
   but no example has exercised (and no such published engine exists). Whether to want it is a
   walkthrough question; if wanted, it is a candidate wall.
5. **Admin as behavior by reference** — the grant's *purpose* has nowhere to go in the spec (a fit
   finding, as #24's pressure point 5).

## Run protocol

As #23: driven through the headless driver, block-on-Red, consultation allowed-but-logged. One
session; expect a wall; the transcript up to it is the deliverable. Run records append below this
line.
