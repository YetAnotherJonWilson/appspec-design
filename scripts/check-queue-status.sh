#!/bin/sh
# Queue-status drift check — the coordinator step for parallel sessions (examples/ideas/README.md).
# Working sessions write only their own app files; each app file's first "Status: `token`" line is
# the truth. This script compares that token with the example's status cell in examples/queue.md
# and lists every mismatch, so the wrap-up session fixes the rows by hand. Read-only.
# Idea files (examples/ideas/NN-*.md) with no co-spec yet are listed as `idea`, so the coordinator
# sees intake that has not reached the queue.

cd "$(dirname "$0")/.." || exit 1
drift=0
for f in examples/apps/[0-9]*.md; do
  n=$(basename "$f" | sed 's/^0*\([0-9]*\)-.*/\1/')
  tok=$(grep -m1 'Status:' "$f" | sed -E 's/.*Status:\**[[:space:]]*`?([A-Za-z-]+( [a-z-]+)?)`?.*/\1/' | tr 'A-Z' 'a-z')
  [ -n "$tok" ] || { echo "NO-STATUS: $f has no parseable 'Status: \`token\`' line"; drift=1; continue; }
  row=$(grep -m1 "^| $n |" examples/queue.md)
  if [ -z "$row" ]; then
    case "$tok" in
      "draft proposal"|idea) echo "UNQUEUED: #$n is \`$tok\` — no queue row yet, as expected";;
      *) echo "NO-ROW: #$n ($tok) — $f has no row in examples/queue.md"; drift=1;;
    esac
    continue
  fi
  cell=$(echo "$row" | awk -F'|' '{print $5}' | grep -o '`[a-z-]*`' | head -1 | tr -d '`')
  [ "$tok" = "$cell" ] || { echo "DRIFT: #$n — file says \`$tok\`, queue row says \`$cell\`"; drift=1; }
done
for f in examples/ideas/[0-9]*.md; do
  n=$(basename "$f" | sed 's/^0*\([0-9]*\)-.*/\1/')
  ls examples/apps/[0-9]*.md 2>/dev/null | grep -q "/0*$n-" || echo "IDEA: #$n has an idea file and no co-spec yet ($f)"
done
[ "$drift" -eq 0 ] && echo "OK: every co-spec's status token matches its queue row"
exit $drift
