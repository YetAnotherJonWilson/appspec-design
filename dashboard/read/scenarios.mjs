// Reads notes/scenarios.md: one heading per walk through the site, and under it a table
// with one row per step.

import { mockupRow } from './appendix-b.mjs';
import { ReadProblem, isDividerRow, isTableRow, joinWrapped, splitLines, splitRow } from './markdown.mjs';

const COLUMNS = ['Step', 'What happens', 'Drawing', 'Spec', 'Picture'];
const DRAWING = /^`((?:looks\/)?[a-z0-9-]+\.html)(?:#([A-Za-z0-9-]+))?`$/;
const NOT_DRAWN = /^`?not drawn`?$/;
const PICTURE = /^`([a-z0-9]+(?:-[a-z0-9]+)*)`$/;
const SPEC = /^§ (\d+) item (\d+)\b/;

/** A scenario's title as it appears in an address: "Signing in" is "signing-in". */
export const idOf = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export function parseScenarios(text) {
  const lines = splitLines(text);
  const scenarios = [];
  const warnings = [];
  let scenario = null;
  let about = [];

  for (let at = 0; at < lines.length; at++) {
    const line = lines[at];
    const heading = /^## (.+)$/.exec(line);
    if (heading) {
      scenario = { id: idOf(heading[1]), title: heading[1].trim(), about: '', line: at + 1, steps: [] };
      scenarios.push(scenario);
      about = [];
      continue;
    }
    if (!scenario) continue;
    if (!isTableRow(line)) {
      if (scenario.steps.length === 0) about.push(line);
      continue;
    }

    // The table: its column names, the divider, then one row per step.
    const head = splitRow(line);
    if (head.join(' | ') !== COLUMNS.join(' | ')) {
      throw new ReadProblem(
        `the table under "${scenario.title}" (line ${at + 1}) has the columns "${head.join(' | ')}", not "${COLUMNS.join(' | ')}"`,
      );
    }
    scenario.about = joinWrapped(about);
    for (at++; at < lines.length && isTableRow(lines[at]); at++) {
      const cells = splitRow(lines[at]);
      if (isDividerRow(cells)) continue;
      scenario.steps.push(readStep(cells, at + 1, warnings));
    }
    at--;
  }

  if (scenarios.length === 0) throw new ReadProblem('no scenario heading ("## ...") was found');
  for (const each of scenarios) {
    if (each.steps.length === 0) warnings.push(`"${each.title}" (line ${each.line}) has no table of steps.`);
  }
  const repeated = scenarios.find((each, at) => scenarios.findIndex((other) => other.id === each.id) !== at);
  if (repeated) warnings.push(`Two scenarios are both named "${repeated.title}".`);
  return { scenarios, warnings };
}

function readStep(cells, line, warnings) {
  const [name = '', what = '', drawingText = '', specText = '', pictureText = ''] = cells;
  const drawing = DRAWING.exec(drawingText);
  if (!drawing && !NOT_DRAWN.test(drawingText)) {
    warnings.push(`Line ${line}, "${name}": the Drawing cell is "${drawingText}", neither \`file.html#tag\` nor "not drawn".`);
  }
  const spec = SPEC.exec(specText);
  if (specText && !spec) warnings.push(`Line ${line}, "${name}": the Spec cell is "${specText}", not of the form "§ 1 item 9".`);
  const picture = PICTURE.exec(pictureText)?.[1] ?? null;
  // Built steps name a picture, or say there is none to take; the rest are planned.
  const standing = picture || pictureText === 'no picture' ? 'built' : pictureText === 'planned' ? 'planned' : null;
  if (standing === null) {
    warnings.push(`Line ${line}, "${name}": the Picture cell is "${pictureText}", neither \`a-name\`, "no picture" nor "planned".`);
  }
  return {
    name,
    what,
    file: drawing ? drawing[1] : null,
    tag: drawing ? (drawing[2] ?? null) : null,
    spec: specText ? { text: specText, section: spec?.[1] ?? null, item: spec ? Number(spec[2]) : null } : null,
    picture,
    standing,
    line,
  };
}

/**
 * The steps checked against the mockup catalog. `problems` are steps that cannot be shown:
 * a drawing the catalog does not hold, or a spec item that does not exist. `cautions` are
 * steps that use a mockup the catalog calls replaced or rejected.
 */
export function checkScenarios({ scenarios }, catalog) {
  const problems = [];
  const cautions = [];
  for (const scenario of scenarios) {
    for (const step of scenario.steps) {
      const where = `"${scenario.title}", step "${step.name}" (line ${step.line})`;
      if (step.file) {
        const row = mockupRow(catalog, step.file);
        if (!row) problems.push(`${where} names mockups/${step.file}, which the catalog does not hold.`);
        else if (row.standing === 'replaced' || row.standing === 'rejected') {
          cautions.push(`${where} uses mockups/${step.file}, which the catalog marks ${row.standing}.`);
        }
      }
      // Only §§ 1 and 7 number their items in a way the catalog's reader finds.
      const known = step.spec?.section && Object.keys(catalog.items[step.spec.section] ?? {}).length > 0;
      if (known && !catalog.items[step.spec.section][step.spec.item]) {
        problems.push(`${where} cites § ${step.spec.section} item ${step.spec.item}, which the spec does not have.`);
      }
    }
  }
  return { problems, cautions };
}
