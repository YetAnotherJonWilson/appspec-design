# Idea #24 — "Demand" sites — people register that they want something, so the maker can see the demand

**Status: `idea` (cleaned up and reviewed with the user 2026-08-29)** — the raw note is three
lines; the rest was settled in one round of questions. Remaining small guesses are marked
`[guess]` and are proposed-with-alternative in the co-spec draft rather than asked again. Not yet a co-spec; nothing here is agreed for a
run. When a co-spec is drafted from this file it lands in `examples/apps/`, and this file is not
edited afterwards — it stays the "as found" record.

## What it is

A place where people say "I want this to exist / to happen," and others who want the same thing
add themselves to the request, so the person who could make it happen can see how much demand
there is. **One app, three kinds of request** (confirmed 2026-08-29): asking a **performer(s)** to
come and perform — comedian, musician/band, magician, other — asking for an **app** to be built,
and asking for a **product** to be made or offered. The shape is the same in each: a request, a
growing count of people behind it, and a maker or performer on the other side who may respond.

## A person using it

Someone opens the site — on the kind they have chosen as their default, if they set one — and
either searches for an existing request
("has anyone already asked for this comedian to come to Minneapolis?") or posts a new one. If they
find it, they add themselves — "me too" — and, for a performer request, say where they are (a
comedian wants to know there are 300 people in Minneapolis, not 300 people somewhere). Requests are
listed with their
count, so the popular ones rise. The person who **posted** a request owns it and is the one who
updates it ("update: she announced a date!"). The comedian (or developer, or maker) has no special
role — it is a public board they may look at; any response happens outside the app unless they
join it as an ordinary user. If they do, or if someone else has posted a **similar request**, two
things should be possible: the owner of one request can be **asked to merge** the two into one (so
the supporters combine), and someone — typically the actual performer/developer/maker who has not
posted their own — can **ask for ownership or co-ownership** of an existing request. The owner
decides.

## What it keeps track of

`[guess]` Requests (what is wanted, which of the three kinds, who owns it), the people behind
each request (who joined, and where they are — performer requests only), owner updates, and the merge / ownership
asks between users. No separate record of the performers/developers/makers themselves — a request
names its target in plain text.

## Who can see it

Everything is **public** — requests, who joined them, updates, asks, grants, and each person's
remembered default kind. Confirmed 2026-08-29 (who-joined public, co-spec decision 4). Not a
Spaces test app.

## Already decided / explicitly not wanted

Confirmed 2026-08-29, in conversation:

- The core mechanic: post a request, others join it, the count is the demand, the target can
  respond.
- **One app**, not three sites, with three kinds of request: **performer(s)**, **app**,
  **product**. Performer(s) breaks down into comedian, musician/band, magician, …, and **other**.
- New kinds must be addable later without breaking existing requests. The user chose to model this
  as **one Request record with a "kind" field** (values performer(s) / app / product) rather than a
  separate record type per kind — knowing that adding a value later means editing an existing
  field's value list, which the wizard has not yet ratified as an evolution step (only adding a
  field is, DQ-52). Chosen in the spirit of roadmap B: let the run find that gap.
- A **remembered default kind**: a person who mainly uses the app for performers opens it on the
  performers view every time without re-choosing. Ordinary per-user settings data (DQ-32).
- **Public board only.** The target (performer/developer/maker) has no special role in the app;
  the poster owns the request and its updates. **Wanted, if possible:** merging two similar
  requests (by asking the owner), and granting ownership or co-ownership of a request to another
  user, e.g. the actual performer. Both are asks the owner decides. Honest note for the co-spec: in
  atproto a record lives in its poster's repo, so "transferring ownership" and "merging" are not
  literal moves — they will need to be expressed as links between records plus something that
  says who may update; expect this to be a pressure point in the run.
- **Location only for performer requests.** Supporters of a performer request say where they are;
  supporters of an app or product request just add themselves.

## Why I wanted it

For performers: a way to see, and to demonstrate, their demand in a particular place — to help plan
a tour, or to show a venue owner "I am in demand here." For apps and products: builders often have
no idea whether the thing they want to make has any demand, and knowing would be very useful. The
kinds belong in one app because they are the same act — people collectively saying "I want this,
and I would pay for it / attend it / use it."

The last phrase is worth keeping in view for the co-spec: a "me too" may be more than a count — it
is a statement of what the person would do (attend, pay, use).

## Original note (verbatim)

```
# "Demand" sites

1.  request comedian
2.  request app
3.  request product(s)
```
