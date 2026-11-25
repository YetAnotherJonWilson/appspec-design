#!/bin/sh
# Trial-merge a task branch into main, and say who may merge it.
#
#   sh scripts/pre-merge.sh <branch> [--repo <path>] [--task <tasks/NN-*.md>] [--apply]
#
# Merges <branch> into main in a throwaway worktree, never touching the real checkout, and
# reports: the files the branch changes, whether the merge is clean, and the merge gate.
# The gate (notes/process-efficiency.md, "Merge gate"): a task merges automatically unless it
# touches a standing-rule file (notes/decisions.md, notes/wizard-flow.md), a process file
# (.claude/, notes/task-format.md, scripts/pre-merge.sh, scripts/task-worktree.sh), or its
# task file's Status line says "with reservations" (pass --task to check that). Then the user
# merges the branch. "Merge" here always means a branch into main; the status-line and index
# edits made in the main checkout are a separate act, a commit, and are always the user's.
#
# Exit codes: 0 clean and automatic; 3 clean but the user merges; 1 conflict (the conflicting
# files are listed; an agent describes them, this script does not); 2 usage or git error.
# --apply performs the merge on the real main checkout, only when the exit would be 0, only
# if the checkout is on main and the branch's files are unmodified there.
set -e
BRANCH=""; REPO="$(cd "$(dirname "$0")/.." && pwd)"; TASK=""; APPLY=0
while [ $# -gt 0 ]; do
  case "$1" in
    --repo) REPO="$2"; shift 2 ;;
    --task) TASK="$2"; shift 2 ;;
    --apply) APPLY=1; shift ;;
    -*) echo "unknown option $1" >&2; exit 2 ;;
    *) BRANCH="$1"; shift ;;
  esac
done
[ -n "$BRANCH" ] || { echo "usage: sh scripts/pre-merge.sh <branch> [--repo <path>] [--task <file>] [--apply]" >&2; exit 2; }
REPO="$(cd "$REPO" && pwd)"
# A relative --task path is relative to where the script was called from, not to --repo.
case "$TASK" in ""|/*) ;; *) TASK="$PWD/$TASK" ;; esac
cd "$REPO"
git show-ref --verify --quiet "refs/heads/$BRANCH" || { echo "no branch $BRANCH in $REPO" >&2; exit 2; }

echo "repo: $REPO"
echo "branch: $BRANCH ($(git rev-parse --short "$BRANCH")), main $(git rev-parse --short main)"
FILES="$(git diff --name-only "main...$BRANCH")"
echo "files changed:"
if [ -n "$FILES" ]; then echo "$FILES" | sed 's/^/  /'; else echo "  (none)"; fi

# Trial merge in a throwaway worktree.
TMP="$(mktemp -d "${TMPDIR:-/tmp}/pre-merge.XXXXXX")"
git worktree add --detach "$TMP/wt" main >/dev/null 2>&1
CONFLICT=0
if ! git -C "$TMP/wt" merge --no-commit --no-ff "$BRANCH" >/dev/null 2>&1; then
  CONFLICT=1
  CONFLICTS="$(git -C "$TMP/wt" diff --name-only --diff-filter=U)"
  git -C "$TMP/wt" merge --abort >/dev/null 2>&1 || true
fi
git worktree remove --force "$TMP/wt" >/dev/null 2>&1
rm -rf "$TMP"

if [ "$CONFLICT" = 1 ]; then
  echo "verdict: conflict"
  echo "conflicting files:"
  echo "$CONFLICTS" | sed 's/^/  /'
  exit 1
fi
echo "verdict: clean"

# The merge gate.
REASON=""
for f in $FILES; do
  case "$f" in
    notes/decisions.md|notes/wizard-flow.md) REASON="${REASON}${REASON:+; }standing rule: $f" ;;
    .claude/*|notes/task-format.md|scripts/pre-merge.sh|scripts/task-worktree.sh) REASON="${REASON}${REASON:+; }process: $f" ;;
  esac
done
if [ -n "$TASK" ]; then
  [ -f "$TASK" ] || { echo "no task file $TASK" >&2; exit 2; }
  if grep -q '^Status:.*with reservations' "$TASK"; then
    REASON="${REASON}${REASON:+; }review passed with reservations"
  fi
fi
if [ -n "$REASON" ]; then
  echo "gate: the user merges ($REASON)"
  exit 3
fi
echo "gate: automatic"

if [ "$APPLY" = 1 ]; then
  [ "$(git rev-parse --abbrev-ref HEAD)" = "main" ] || { echo "apply refused: checkout is not on main" >&2; exit 2; }
  DIRTY="$(git status --porcelain -- $FILES)"
  [ -z "$DIRTY" ] || { echo "apply refused: branch files are modified in the checkout:" >&2; echo "$DIRTY" >&2; exit 2; }
  git merge --no-ff "$BRANCH" -m "merge $BRANCH" >/dev/null
  echo "merged: $BRANCH into main ($(git rev-parse --short HEAD))"
fi
exit 0
