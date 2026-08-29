# Ideas — the app-list phase (roadmap B)

Each file here is one real app idea from the user's long-standing list, cleaned up so that a
stranger can read it, in the shape of `TEMPLATE.md`. Files are numbered `NN-slug.md`; numbering
continues the example series in `examples/apps/` so an idea and its co-spec share a number.

**How an idea becomes a run:**

1. **Clean up** — the user rewrites the raw note under the template's headings (or pastes it raw and
   the session drafts the clean version, marking every guess for correction). Status `idea`.
2. **Draft the co-spec** — the session drafts `examples/apps/NN-slug.md` from the idea file in the
   #23 style: every decision written as a proposal with the alternative it did not pick, and a short
   list at the top of what the idea file did not answer. B-phase co-specs stay thin: an intent
   paragraph, the few decisions that matter, a rough data sketch. If the idea file leaves open which
   of two very different apps this is, ask before drafting.
3. **One reply** — the user accepts, flips, or answers each point; the co-spec becomes agreed,
   gets a row in `examples/queue.md`, and runs under the usual block-on-Red protocol.
4. The idea file is never edited after step 2; it is the "as found" record used to judge later
   whether the system served the idea or bent it (roadmap B, goal 3).

## Running several sessions at once (agreed 2026-08-29)

The app list is long and the loop above is fast only if the user is never waiting on a session
that is thinking. So sessions run in parallel, in two roles, on one working tree:

- **Intake session** — fast turn-taking with the user: raw notes in, idea files and co-spec
  drafts out. Batches: the user may paste several raw notes at once and gets every idea file and
  its co-spec draft (built on marked guesses) back in one turn, so one careful reply per app
  corrects both. Numbers are assigned here, consecutively, from the last row of the queue table.
- **Driving session** — long and autonomous: one agreed app at a time through the headless driver.
  The user is needed only at a wall.

**The conflict rule — per-app files are the truth; shared surfaces have one writer.**

1. A working session (either role) writes **only its app's files**: `ideas/NN-*.md`,
   `apps/NN-*.md`, and the run record appended to the co-spec — including any wall, verbatim,
   with the transcript. Its first `Status:` line is the truth about that app.
2. It never touches the shared surfaces: `examples/queue.md`, `README.md`, `notes/decisions-queue.md`,
   `notes/coverage-matrix.md`, `notes/roadmap.md`, the `archive/` logs, or the schema/flow pair.
3. **`/wrap-up`, run in one session when the others are idle, is the only writer of the shared
   surfaces.** It runs `scripts/check-queue-status.sh` (every co-spec's status token against its
   queue row; idea files with no co-spec yet) and fixes the rows, writes *Next up* and the README
   status, and promotes any wall recorded in an app file into `notes/decisions-queue.md` — decision
   numbers are assigned there, never at the moment of the wall.
4. No per-session git worktrees for this repo: the files are disjoint, so a worktree would add
   merges for no protection. The user commits whenever; a commit sweeps every session's work.
   (The engine repo keeps its existing pattern — a driving session only reads it; option trials
   use worktrees.)
