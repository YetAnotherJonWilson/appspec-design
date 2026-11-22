#!/bin/sh
# Mockup ledger check — holds Appendix B's third table (builder/ui-spec.md) to the files in
# mockups/. Run by scripts/check-accretion.sh; silent when nothing relevant changed.
#
#   scripts/check-mockup-ledger.sh [base-ref]
#
# "Changed in the session" means changed against base-ref (default HEAD: the uncommitted work).
# A session that committed part-way passes the commit it started from.
#
# Always: every file in mockups/ has a row; every file or `ui-NN` a row names exists.
# When a mockup or a row changed, every row the change could have touched — a changed
# mockup's own row, a row naming a changed mockup or a changed row's file, or a row for a
# file a changed row names — is either changed or marked checked in the top entry of
# archive/status-log.md, as a line like:
#   Mockup rows: `ui-14` checked; `ui-12` checked.
# A row says what stands now and carries no account of changes (Appendix B item 7), so a
# mockup may change and leave its row true as written; the mark says the row was read
# against the changed file. A row that needed changing is simply changed; the diff is its
# trail, and the rows around it join the review set on the next run, so the review follows
# edits as far as they go and no further.

cd "$(dirname "$0")/.." || exit 1
base=${1:-HEAD}
spec=builder/ui-spec.md
log=archive/status-log.md
fail=0
flag() { echo "FAIL: $1"; fail=1; }
tmp=$(mktemp -d) || exit 1
trap 'rm -rf "$tmp"' EXIT

appendix() { awk '/^## Appendix B/{f=1} f' "$1"; }
rows() { appendix "$1" | grep '^| `[^`]*\.html`'; }
key() { b=$(basename "$1" .html); case "$b" in ui-[0-9][0-9]-*) echo "${b%%-[a-z]*}" ;; *) echo "$b" ;; esac; }

# the files, their keys, and the rows as they stand
(cd mockups && find . -name '*.html' | sed 's|^\./||' | sort) > "$tmp/files"
appendix "$spec" > "$tmp/app"
rows "$spec" > "$tmp/rows"

# (a) every file has a row
while read -r f; do
  grep -q "^| .*\`$f\`" "$tmp/rows" || flag "mockups/$f has no row in Appendix B's third table"
done < "$tmp/files"
# (b) every file a row names exists, in full or as a short `ui-NN`
grep -o '`[a-z0-9/_.-]*\.html`' "$tmp/app" | tr -d '`' | sort -u | while read -r f; do
  [ -f "mockups/$f" ] || echo "Appendix B names mockups/$f, which does not exist"
done > "$tmp/missing"
grep -o '`ui-[0-9][0-9]`' "$tmp/app" | tr -d '`' | sort -u | while read -r k; do
  ls mockups/"$k"-*.html >/dev/null 2>&1 || echo "Appendix B names $k, and no mockups/$k-*.html exists"
done >> "$tmp/missing"
while read -r m; do [ -n "$m" ] && flag "$m"; done < "$tmp/missing"

# what changed against the base
{ git diff --name-only "$base" -- mockups; git ls-files --others --exclude-standard mockups; } \
  | sed 's|^mockups/||' | sort -u > "$tmp/changed"
if git show "$base:$spec" > "$tmp/spec.base" 2>/dev/null; then rows "$tmp/spec.base" > "$tmp/rows.base"; else : > "$tmp/rows.base"; fi
# changed rows: present now and absent, or different, at the base
grep -vxF -f "$tmp/rows.base" "$tmp/rows" > "$tmp/rows.changed" || true

if [ ! -s "$tmp/changed" ] && [ ! -s "$tmp/rows.changed" ]; then
  [ "$fail" -eq 0 ] && exit 0
  exit 1
fi

# the changed mockups whose own row did not change, by key, for the message below
while read -r f; do
  grep -q "^| .*\`$f\`" "$tmp/rows.changed" || grep "^| .*\`$f\`" "$tmp/rows" | grep -o '^| `[^`]*\.html`' | sed 's/^| `//; s/`$//' | while read -r r; do key "$r"; done
done < "$tmp/changed" | sort -u > "$tmp/own"

# the review set: rows the change could have touched, minus the rows that changed
: > "$tmp/seeds"
while read -r f; do key "$f"; done < "$tmp/changed" >> "$tmp/seeds"
grep -o '^| `[^`]*\.html`' "$tmp/rows.changed" | sed 's/^| `//; s/`$//' | while read -r f; do key "$f"; done >> "$tmp/seeds"
sort -u "$tmp/seeds" -o "$tmp/seeds"
# every key a changed row names
grep -o '`[a-z0-9/_.-]*`' "$tmp/rows.changed" | tr -d '`' | grep -i 'ui-\|look' | while read -r t; do key "$t"; done | sort -u > "$tmp/named"
: > "$tmp/review"
while read -r line; do
  first=$(printf '%s\n' "$line" | grep -o '^| `[^`]*\.html`' | sed 's/^| `//; s/`$//')
  k=$(key "$first")
  grep -qxF "$line" "$tmp/rows.changed" && continue
  hit=0
  while read -r s; do
    case "$line" in *"\`$s"*|*"/$s"*) hit=1 ;; esac
  done < "$tmp/seeds"
  grep -qx "$k" "$tmp/named" && hit=1
  [ "$hit" -eq 1 ] && echo "$k"
done < "$tmp/rows" | sort -u > "$tmp/review"

# the top status-log entry must mark each row in the review set as checked
awk '/^### /{n++} n==1' "$log" | tr '\n' ' ' > "$tmp/entry"
while read -r k; do
  grep -q "\`$k\`[^;.]*checked" "$tmp/entry" && continue
  if grep -qx "$k" "$tmp/own"; then
    flag "the mockup behind Appendix B row \`$k\` changed and the row did not — read the row against the file, change it if it no longer says what stands, or mark it \"\`$k\` checked\" in the top status-log entry"
  else
    flag "Appendix B row \`$k\` may be stale after this session's mockup changes — read it, fix it or mark it \"\`$k\` checked\" in the top status-log entry"
  fi
done < "$tmp/review"

if [ "$fail" -eq 0 ]; then
  echo "OK: mockup ledger — $(wc -l < "$tmp/changed" | tr -d ' ') mockup(s) changed, $(wc -l < "$tmp/rows.changed" | tr -d ' ') row(s) changed, $(wc -l < "$tmp/review" | tr -d ' ') row(s) reviewed"
fi
exit $fail
