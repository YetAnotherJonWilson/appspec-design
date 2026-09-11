#!/bin/sh
# Lexicon-samples check — the done check for task 02 (roadmap D, soundness direction).
# For each notes/lexicon-samples/<kind>.json ({ lexicons: [docs], record: {...} }):
#   1. every lexicon document must parse as a valid lexicon document (parseLexiconDoc) and load
#      into a Lexicons instance;
#   2. the example record, converted from JSON to lex form (jsonToLex, which turns a JSON blob
#      ref into a BlobRef as a PDS does), must validate against the first document's id
#      (assertValidRecord).
# Both steps always run so a failing sample reports both outcomes. Exits non-zero with one line
# per failing sample and step, carrying the validator's message; exits 0 with one OK line
# otherwise. Uses the already-installed @atproto/lexicon in ../atproto-app-builder in place —
# nothing is installed or written there.

cd "$(dirname "$0")/.." || exit 1
validator=../atproto-app-builder/node_modules/@atproto/lexicon
samples=notes/lexicon-samples

[ -d "$validator" ] || { echo "FAIL: validator not found at $validator"; exit 1; }
[ -d "$samples" ] || { echo "FAIL: $samples is missing"; exit 1; }
command -v node >/dev/null 2>&1 || { echo "FAIL: node is not on PATH"; exit 1; }

VALIDATOR="$validator" SAMPLES="$samples" node - <<'JS'
const fs = require('fs');
const path = require('path');
const lex = require(path.resolve(process.env.VALIDATOR));
const { Lexicons, parseLexiconDoc, jsonToLex } = lex;
const dir = process.env.SAMPLES;

const oneLine = (e) => {
  if (e && Array.isArray(e.issues)) {
    return e.issues.slice(0, 3).map((i) => `${i.path.join('/') || '(root)'}: ${i.message}`).join('; ');
  }
  return String(e && e.message ? e.message : e).split('\n')[0];
};

const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
if (files.length === 0) { console.log(`FAIL: no sample files in ${dir}`); process.exit(1); }

const failures = [];
for (const f of files) {
  const kind = f.replace(/\.json$/, '');
  let sample;
  try {
    sample = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  } catch (e) {
    failures.push(`FAIL ${kind}: file: ${oneLine(e)}`); continue;
  }
  if (!Array.isArray(sample.lexicons) || sample.lexicons.length === 0 || !sample.record) {
    failures.push(`FAIL ${kind}: file: must have a non-empty "lexicons" array and a "record"`); continue;
  }
  const mainId = sample.lexicons[0].id;
  let failed = false;

  // Step 1: every document parses as a lexicon document.
  for (const doc of sample.lexicons) {
    try { parseLexiconDoc(JSON.parse(JSON.stringify(doc))); }
    catch (e) { failed = true; failures.push(`FAIL ${kind}: document ${doc.id}: ${oneLine(e)}`); }
  }

  // Step 2: load into a Lexicons instance and validate the record against the main id.
  try {
    const lexicons = new Lexicons(sample.lexicons);
    lexicons.assertValidRecord(mainId, jsonToLex(sample.record));
  } catch (e) { failed = true; failures.push(`FAIL ${kind}: record: ${oneLine(e)}`); }

}

if (failures.length) {
  for (const line of failures) console.log(line);
  const failedKinds = new Set(failures.map((l) => l.split(':')[0].replace(/^FAIL /, '')));
  console.log(`${failedKinds.size} of ${files.length} samples failed`);
  process.exit(1);
}
console.log(`OK: all ${files.length} lexicon samples parse as lexicon documents and their example records validate`);
JS
