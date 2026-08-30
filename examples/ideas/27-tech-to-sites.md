# Idea #27 — Tech ↔ sites table — programmers record which technologies which websites use, readable both ways

**Status: `idea` (drafted from a short note 2026-08-29; guesses not yet reviewed)** — the raw note
gives the table's two directions and its purpose; everything else below is the session's guess,
marked `[guess]`. Not yet a co-spec; nothing here is agreed for a run. When a co-spec is drafted
from this file it lands in `examples/apps/`, and this file is not edited afterwards — it stays the
"as found" record.

## What it is

A table, built by programmers, that maps **technologies** to the **websites** that use them —
readable from either side: pick React and see Airbnb and every other site known to use it; pick
Airbnb and see React and everything else in its stack. The point is to see **how popular** a
technology is (how many sites, which ones) and **how it is being used** there.

## A person using it

`[guess]` A programmer opens the app and sees the technologies, each with a count of sites, most
used first. They pick one and see the sites, each with a short note on how the technology is used
there ("the booking flow", "the whole front end", "server-side only"). Or they start from the sites
list, pick Airbnb, and see its stack. When they notice a site using something, they add a row:
which site, which technology, how it is used — and `[guess]` a link to where they saw it (a job
post, a talk, the page source). Anyone can add rows; a technology or a site is a thing to be
picked from a list, or added if missing `[guess]`.

## What it keeps track of

Technologies, websites, the "this site uses this technology" rows with a note on how
`[guess: and where the fact came from]`, who added each row.

## Who can see it

**Public** — everything. Nothing here is personal.

## Already decided / explicitly not wanted

- The table reads both ways: technology → sites, and site → technologies (note).
- The purpose is popularity (how many, which) and how the technology is used (note).
- `[guess]` No voting, no disputing a row; a wrong row is simply deleted by the person who added it.

## Why I wanted it

(From the note: "to see what tech is being used (how popular it is), how it's being used.")

## Original note (verbatim)

```
# (For programmers) table mapping technologies to websites

For example: 
 React: AirBNB, etc etc
 or

 AirBNB: React, etc etc

Purpose: to see what tech is being used (how popular it is), how it's being used.
```
