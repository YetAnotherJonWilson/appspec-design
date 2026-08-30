# Idea #26 — Private micro-communities — anyone starts a small private group about a mental-health concern and invites people into it

**Status: `idea` (drafted from a one-line note and one round of answers, 2026-08-29)** — the raw
note was one line; the user split it into two apps in one reply: #25 (public, large, with
divisions) and this one. **This is a Spaces test app** (roadmap C6): every micro-community is shared
with a limited group and nobody else. Everything not in the note or the reply is marked `[guess]`.
Not yet a co-spec; nothing here is agreed for a run. When a co-spec is drafted from this file it
lands in `examples/apps/`, and this file is not edited afterwards — it stays the "as found" record.

## What it is

An app where **anyone can start their own micro-community** — a small, private group around a
mental-health concern — and **invite people** into it. Inside a community, members share
**resources** (links, books, practices, therapists, articles) and **ideas** (a thought, a thing that
helped, a question) with each other. Nothing inside is visible to anyone who is not a member. The
public counterpart, #25, is where a community's owner or admin can advertise it to strangers.

## A person using it

`[guess]` Someone opens the app and sees the communities they belong to. They pick one and see
what its members have shared lately, add a resource or an idea, and comment on others'. Someone who
wants to start a group taps "new community," names it and says what it is about, and invites
people — by their handle. Once invited, the person sees the new community in their list the next
time they open the app. The person who started the community can name other members **admins**
`[guess at what an admin can do: invite people, remove posts]`. The founder — and `[guess]` admins
— can also post an invite over in #25.

## What it keeps track of

Communities, their members (and who is an admin), resources, ideas, comments `[guess]`.

## Who can see it

- **Communities' contents** (resources, ideas, comments, the member list): **shared with a limited
  group** — the community's members, and nobody else. The group is decided by the community's
  founder `[guess: and its admins]`.
- **That a community exists** and what it is about: `[guess]` private too, except where its owner
  chooses to advertise it in #25.

This is a **Spaces test app**: the private kind of visibility needs atproto Spaces (roadmap C6,
`notes/atproto-spaces.md`); #23 is the drafted-but-unagreed first Spaces slice (one secret value
per person). This app is the first *group* Spaces slice.

## Already decided / explicitly not wanted

- Private; anyone can start their own micro-community and invite people (user, 2026-08-29).
- A community has owners and admins, either of whom can post invites in #25 (user, 2026-08-29).
- Who can change a community's membership and settings — the founder only, or admins too — is
  the question that shapes the design most (a record lives in its maker's repo). `[guess]` Founder
  only, in the first cut.

## Why I wanted it

(Nothing in the note. Blank until the user adds it.)

## Original note (verbatim)

```
# A mental health micro-community for sharing resources and ideas
```

The user's split (reply, 2026-08-29): "one public, large community with divisions for different
types of mental health concerns, and one private app where anyone can start their own
micro-community and invite people. The first app should have a way for users who are admins or
owners of a private community to send invites to their private communities."
