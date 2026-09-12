#!/bin/sh
# Create (or report) the branch and worktree a task runs in.
#
#   sh scripts/task-worktree.sh <NN> [repo-path]
#
# NN is the task number (two digits). repo-path is the repo the task's Scope lives in:
# default is this repo (appspec-design); pass ../appspec-wizard for engine work.
# Creates branch task/NN from main and a worktree at ../worktrees/task-NN-<repo name>,
# a sibling of both repos. If the repo has a package.json, node_modules is symlinked from
# the main checkout so tests run without a reinstall. Prints the worktree path on the last
# line. Safe to re-run: an existing branch or worktree is reused, not recreated.
set -e
NN="$1"
REPO="${2:-$(cd "$(dirname "$0")/.." && pwd)}"
[ -n "$NN" ] || { echo "usage: sh scripts/task-worktree.sh <NN> [repo-path]" >&2; exit 2; }
REPO="$(cd "$REPO" && pwd)"
NAME="$(basename "$REPO")"
BRANCH="task/$NN"
WT="$(dirname "$REPO")/worktrees/task-$NN-$NAME"
mkdir -p "$(dirname "$WT")"
cd "$REPO"
if ! git show-ref --verify --quiet "refs/heads/$BRANCH"; then
  git branch "$BRANCH" main
  echo "created branch $BRANCH from main ($(git rev-parse --short main))"
else
  echo "branch $BRANCH exists"
fi
if [ ! -d "$WT" ]; then
  git worktree add "$WT" "$BRANCH" >/dev/null
  echo "created worktree"
else
  echo "worktree exists"
fi
if [ -f "$REPO/package.json" ] && [ -d "$REPO/node_modules" ] && [ ! -e "$WT/node_modules" ]; then
  ln -s "$REPO/node_modules" "$WT/node_modules"
  echo "linked node_modules"
fi
echo "$WT"
