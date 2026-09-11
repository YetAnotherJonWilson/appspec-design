#!/bin/sh
# Published-lexicons check — the done check for task 03 (roadmap D).
# Exits non-zero with one line per problem; prints one OK line otherwise.
# Checks, against notes/lexicon-ledger.md § "Published lexicons sampled" and
# notes/lexicon-published-fields.md: the section has a commit hash line (a full 40-hex hash);
# every sampled NSID (every NSID in the per-field file) has a summary row; every summary row's
# Fields count equals that NSID's row count in the per-field file, and its per-class counts
# match too; every per-field Class is one of the five allowed; every "no row" construct appears
# in the section's closing list.

cd "$(dirname "$0")/.." || exit 1
ledger=notes/lexicon-ledger.md
fields=notes/lexicon-published-fields.md
fail=0
tab=$(printf '\t')

for f in "$ledger" "$fields"; do
  [ -f "$f" ] || { echo "FAIL: $f is missing"; exit 1; }
done

# The section, from its heading to the next "## " heading or end of file.
section=$(awk '/^## Published lexicons sampled/ { f=1 } /^## / && !/^## Published lexicons sampled/ { f=0 } f' "$ledger")
[ -n "$section" ] || { echo "FAIL: $ledger has no '## Published lexicons sampled' section"; exit 1; }

# 1. A commit hash line: a line starting "**Commit:**" that carries a 40-character hex hash.
printf '%s\n' "$section" | grep -E '^\*\*Commit:\*\* `[0-9a-f]{40}`' >/dev/null \
  || { echo "FAIL: section lacks a '**Commit:** \`<40-hex-hash>\`' line"; fail=1; }

# Per-field rows: nsid<TAB>field<TAB>construct<TAB>row<TAB>class.
prows=$(awk -F'|' '
  /^\| app\.bsky\./ {
    for (i=2; i<=6; i++) { gsub(/^[ \t]+|[ \t]+$/, "", $i) }
    print $2 "\t" $3 "\t" $4 "\t" $5 "\t" $6
  }' "$fields")
[ -n "$prows" ] || { echo "FAIL: $fields has no per-field rows"; fail=1; }

# Summary rows: nsid<TAB>fields<TAB>covered<TAB>not yet forced<TAB>candidate<TAB>no row.
srows=$(printf '%s\n' "$section" | awk -F'|' '
  /^\| app\.bsky\./ {
    for (i=2; i<=7; i++) { gsub(/^[ \t]+|[ \t]+$/, "", $i) }
    print $2 "\t" $3 "\t" $4 "\t" $5 "\t" $6 "\t" $7
  }')

# 2. Every per-field Class is one of the five allowed.
check_classes() {
  printf '%s\n' "$prows" | while IFS="$tab" read -r nsid field con row cls; do
    case "$cls" in
      covered|"not yet forced"|"candidate for out of scope"|"out of scope"|"no row") ;;
      *) echo "FAIL: $fields row '$nsid $field' has class '$cls' — must be covered / not yet forced / candidate for out of scope / out of scope / no row" ;;
    esac
    if [ "$cls" = "no row" ] && [ "$row" != "none" ]; then
      echo "FAIL: $fields row '$nsid $field' is classed 'no row' but names ledger row '$row' (must be 'none')"
    fi
  done
}

# 3. Every sampled NSID has exactly one summary row whose counts match the per-field file.
check_summary() {
  printf '%s\n' "$prows" | cut -f1 | sort -u | while IFS= read -r nsid; do
    n=$(printf '%s\n' "$srows" | awk -F'\t' -v n="$nsid" '$1 == n' | wc -l | tr -d ' ')
    if [ "$n" -ne 1 ]; then
      echo "FAIL: sampled NSID '$nsid' has $n summary row(s) in the section (need exactly 1)"
      continue
    fi
    line=$(printf '%s\n' "$srows" | awk -F'\t' -v n="$nsid" '$1 == n')
    sf=$(printf '%s\n' "$line" | cut -f2)
    sc=$(printf '%s\n' "$line" | cut -f3)
    sn=$(printf '%s\n' "$line" | cut -f4)
    sa=$(printf '%s\n' "$line" | cut -f5)
    sr=$(printf '%s\n' "$line" | cut -f6)
    pf=$(printf '%s\n' "$prows" | awk -F'\t' -v n="$nsid" '$1 == n' | wc -l | tr -d ' ')
    pc=$(printf '%s\n' "$prows" | awk -F'\t' -v n="$nsid" '$1 == n && $5 == "covered"' | wc -l | tr -d ' ')
    pn=$(printf '%s\n' "$prows" | awk -F'\t' -v n="$nsid" '$1 == n && $5 == "not yet forced"' | wc -l | tr -d ' ')
    pa=$(printf '%s\n' "$prows" | awk -F'\t' -v n="$nsid" '$1 == n && $5 == "candidate for out of scope"' | wc -l | tr -d ' ')
    pr=$(printf '%s\n' "$prows" | awk -F'\t' -v n="$nsid" '$1 == n && $5 == "no row"' | wc -l | tr -d ' ')
    [ "$sf" = "$pf" ] || echo "FAIL: '$nsid' summary says $sf fields; $fields has $pf rows"
    [ "$sc" = "$pc" ] || echo "FAIL: '$nsid' summary says $sc covered; $fields has $pc"
    [ "$sn" = "$pn" ] || echo "FAIL: '$nsid' summary says $sn not yet forced; $fields has $pn"
    [ "$sa" = "$pa" ] || echo "FAIL: '$nsid' summary says $sa candidate; $fields has $pa"
    [ "$sr" = "$pr" ] || echo "FAIL: '$nsid' summary says $sr no row; $fields has $pr"
  done
  # A summary row for an NSID that the per-field file does not have.
  printf '%s\n' "$srows" | cut -f1 | while IFS= read -r nsid; do
    [ -z "$nsid" ] && continue
    printf '%s\n' "$prows" | awk -F'\t' -v n="$nsid" '$1 == n' | grep -q . \
      || echo "FAIL: summary row '$nsid' has no rows in $fields"
  done
}

# 4. Every "no row" construct appears in the closing list (bullet lines after
#    "Constructs with no ledger row").
check_norow() {
  closing=$(printf '%s\n' "$section" | awk '/^Constructs with no ledger row/ { f=1; next } f && /^- / { sub(/^- /, ""); print }')
  printf '%s\n' "$prows" | awk -F'\t' '$5 == "no row" { print $3 }' | sort -u | while IFS= read -r con; do
    [ -z "$con" ] && continue
    printf '%s\n' "$closing" | grep -qxF -- "$con" \
      || echo "FAIL: 'no row' construct '$con' is missing from the section's closing list"
  done
}

out=$(check_classes); [ -z "$out" ] || { echo "$out"; fail=1; }
out=$(check_summary); [ -z "$out" ] || { echo "$out"; fail=1; }
out=$(check_norow);   [ -z "$out" ] || { echo "$out"; fail=1; }

if [ "$fail" -eq 0 ]; then
  nn=$(printf '%s\n' "$prows" | cut -f1 | sort -u | wc -l | tr -d ' ')
  nf=$(printf '%s\n' "$prows" | wc -l | tr -d ' ')
  nr=$(printf '%s\n' "$prows" | awk -F'\t' '$5 == "no row"' | wc -l | tr -d ' ')
  echo "OK: published-lexicon sample is consistent ($nn NSIDs, $nf fields, $nr 'no row'); commit hash present; every summary row matches $fields"
fi
exit $fail
