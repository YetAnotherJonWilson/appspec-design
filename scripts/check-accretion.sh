#!/bin/sh
# Accretion check for the standing resume surfaces — run by /wrap-up's final gate.
# Exits non-zero listing any surface that has started re-accreting history.
# Ceilings are generous bounds, not targets; raise one only as a deliberate decision.

cd "$(dirname "$0")/.." || exit 1
fail=0
flag() { echo "FAIL: $1"; fail=1; }

# README: current state only — no dated session entries, bounded size.
n=$(grep -c '^\*\*20[0-9][0-9]-' README.md)
[ "$n" -eq 0 ] || flag "README.md holds $n dated session entrie(s) — they belong at the top of archive/status-log.md"
w=$(awk '/^## Current status/{f=1;next} /^## /{f=0} f' README.md | wc -w | tr -d ' ')
[ "$w" -le 180 ] || flag "README.md Current status is $w words (ceiling 180) — next action, blockers, uncommitted, one pointer per thread; detail goes in the work's own file"

# examples/queue.md 'Next up': example-run state only, short.
nu=$(awk '/^## Next up/{f=1;next} /^## /{f=0} f' examples/queue.md | wc -w | tr -d ' ')
[ "$nu" -le 140 ] || flag "examples/queue.md 'Next up' is $nu words (ceiling 140) — run state only; the next action lives in README.md, history in archive/status-log.md"

# decisions-queue: no resolved index (that is decisions.md's index and the archive), short preamble.
grep -q '^## Resolved' notes/decisions-queue.md && flag "notes/decisions-queue.md has a Resolved index — delete it; archive/decisions-queue-resolved.md and notes/decisions.md's index already hold it"
pre=$(awk '/^## Queue/{exit} {print}' notes/decisions-queue.md | wc -w | tr -d ' ')
[ "$pre" -le 320 ] || flag "notes/decisions-queue.md preamble is $pre words (ceiling 320) — the triage bar lives in the wizard-interviewer agent, not here"

# examples/queue.md Slate table: one line per example — a status cell holds the status
# token plus at most a short current-state note; run history retires to the example's
# row in archive/slate-history.md.
sc=$(awk -F'|' '/^## Slate/{f=1} /^## /{if(!/^## Slate/)f=0} f && $2 ~ /[0-9]/ {gsub(/^[ \t]+|[ \t]+$/,"",$5); if (length($5) > 100) n++} END{print n+0}' examples/queue.md)
[ "$sc" -eq 0 ] || flag "examples/queue.md Slate table has $sc status cell(s) over 100 chars — move the run history to that example's row in archive/slate-history.md"

# decisions-queue: resolved entry bodies live in the archive, not the Queue section.
r=$(awk '/^## Queue/{f=1} f' notes/decisions-queue.md | grep -c 'Status:.*\(promoted\|dropped\)')
[ "$r" -eq 0 ] || flag "notes/decisions-queue.md holds $r resolved entry bod(ies) — move verbatim to archive/decisions-queue-resolved.md, leave an index line"

# open-questions: resolved bodies live in the archive, not the Open section.
o=$(awk '/^## Open$/{f=1} /^## Resolved/{f=0} f' notes/open-questions.md | grep -c 'RESOLVED')
[ "$o" -eq 0 ] || flag "notes/open-questions.md Open section holds $o RESOLVED bod(ies) — move verbatim to archive/open-questions-resolved.md, leave an index line"

# decisions.md: every entry has an index line at the top.
idx=$(grep -c '^- 20' notes/decisions.md)
ent=$(grep -c '^## 20' notes/decisions.md)
[ "$idx" -eq "$ent" ] || flag "notes/decisions.md index has $idx line(s) for $ent entrie(s) — add the missing index line(s)"

# mockups: Appendix B's third table in builder/ui-spec.md is the ledger of what stands;
# silent unless a mockup or a row changed this session (see the script for the rule).
sh scripts/check-mockup-ledger.sh || fail=1

[ "$fail" -eq 0 ] && echo "OK: no accretion on the resume surfaces (Current status ${w}w; Next up ${nu}w; DQ preamble ${pre}w; Slate cells short; queue/OQ clean; decisions index ${idx}/${ent})"
exit $fail
