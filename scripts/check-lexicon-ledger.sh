#!/bin/sh
# Lexicon-ledger check — the done check for the lexicon ledger (roadmap D).
# Exits non-zero with one line per problem; prints one OK line otherwise.
# Checks: every listed construct has a row; every row's class is one of the four allowed;
# every "covered" row's backticked equivalent occurs verbatim in schema/v0.md; every
# "out of scope" row cites a `## 20YY-MM-DD` heading that exists in notes/decisions.md.

cd "$(dirname "$0")/.." || exit 1
ledger=notes/lexicon-ledger.md
schema=schema/v0.md
decisions=notes/decisions.md
fail=0
flag() { echo "FAIL: $1"; fail=1; }

for f in "$ledger" "$schema" "$decisions"; do
  [ -f "$f" ] || { echo "FAIL: $f is missing"; exit 1; }
done

# The constructs the ledger must hold, one per line, matched exactly against the Construct cell.
constructs='boolean
integer
string
bytes
cid-link
blob
array of object
array of ref to com.atproto.repo.strongRef
array of string
array of integer
array of boolean
array of blob
array of union
array of ref to a named definition
object
token
ref to com.atproto.repo.strongRef
ref to a named definition
union
unknown
format at-identifier
format at-uri
format cid
format datetime
format did
format handle
format nsid
format tid
format record-key
format uri
format language
boolean default
boolean const
integer minimum
integer maximum
integer enum
integer default
integer const
string format
string maxLength
string minLength
string maxGraphemes
string minGraphemes
string knownValues
string enum
string default
string const
bytes minLength
bytes maxLength
blob accept
blob maxSize
array minLength
array maxLength
object properties
object required
object nullable
union refs
union closed
union open
record key tid
record key nsid
record key literal
record key any
named definitions other than main
$type field'

# Table rows under "## Lexicon to AppSpec", one per line as: construct<TAB>equivalent<TAB>class<TAB>note.
# Header and separator rows are skipped.
rows=$(awk -F'|' '
  /^## Lexicon to AppSpec/ { f=1; next }
  /^## / { f=0 }
  f && /^\|/ {
    for (i=2; i<=6; i++) { gsub(/^[ \t]+|[ \t]+$/, "", $i) }
    if ($2 == "Construct" || $2 ~ /^-+$/) next
    print $2 "\t" $4 "\t" $5 "\t" $6
  }' "$ledger")

[ -n "$rows" ] || flag "$ledger has no table rows under '## Lexicon to AppSpec'"

# 1. Every listed construct has exactly one row.
check_constructs() {
  printf '%s\n' "$constructs" | while IFS= read -r c; do
    n=$(printf '%s\n' "$rows" | awk -F'\t' -v c="$c" '$1 == c' | wc -l | tr -d ' ')
    [ "$n" -eq 1 ] || echo "FAIL: construct '$c' has $n row(s) under '## Lexicon to AppSpec' (need exactly 1)"
  done
}

# 2. Every row's class is one of the four allowed.
# 3. Every "covered" row's backticked equivalent(s) occur verbatim in schema/v0.md.
# 4. Every "out of scope" row cites a `## 20YY-MM-DD` heading present in notes/decisions.md.
check_rows() {
  tab=$(printf '\t')
  printf '%s\n' "$rows" | while IFS="$tab" read -r construct equiv class note; do
    case "$class" in
      covered|"not yet forced"|"candidate for out of scope"|"out of scope") ;;
      *) echo "FAIL: row '$construct' has class '$class' — must be covered / not yet forced / candidate for out of scope / out of scope" ;;
    esac
    if [ "$class" = "covered" ]; then
      lits=$(printf '%s\n' "$equiv" | grep -o '`[^`]*`' | tr -d '`')
      [ -n "$lits" ] || echo "FAIL: covered row '$construct' names no backticked equivalent"
      printf '%s\n' "$lits" | while IFS= read -r lit; do
        [ -z "$lit" ] && continue
        grep -qF -- "$lit" "$schema" || echo "FAIL: covered row '$construct' cites '$lit', which does not occur in $schema"
      done
    fi
    if [ "$class" = "out of scope" ]; then
      dates=$(printf '%s\n' "$note" | grep -o '20[0-9][0-9]-[0-9][0-9]-[0-9][0-9]')
      [ -n "$dates" ] || echo "FAIL: out-of-scope row '$construct' cites no ## 20YY-MM-DD heading from $decisions"
      printf '%s\n' "$dates" | while IFS= read -r d; do
        [ -z "$d" ] && continue
        grep -q "^## $d" "$decisions" || echo "FAIL: out-of-scope row '$construct' cites $d, but $decisions has no '## $d' heading"
      done
    fi
  done
}

out=$(check_constructs)
[ -z "$out" ] || { echo "$out"; fail=1; }
out=$(check_rows)
[ -z "$out" ] || { echo "$out"; fail=1; }

if [ "$fail" -eq 0 ]; then
  total=$(printf '%s\n' "$rows" | wc -l | tr -d ' ')
  cov=$(printf '%s\n' "$rows" | awk -F'\t' '$3 == "covered"' | wc -l | tr -d ' ')
  nyf=$(printf '%s\n' "$rows" | awk -F'\t' '$3 == "not yet forced"' | wc -l | tr -d ' ')
  cand=$(printf '%s\n' "$rows" | awk -F'\t' '$3 == "candidate for out of scope"' | wc -l | tr -d ' ')
  oos=$(printf '%s\n' "$rows" | awk -F'\t' '$3 == "out of scope"' | wc -l | tr -d ' ')
  echo "OK: lexicon ledger holds all listed constructs ($total rows: $cov covered, $nyf not yet forced, $cand candidate for out of scope, $oos out of scope); every covered equivalent occurs in $schema"
fi
exit $fail
