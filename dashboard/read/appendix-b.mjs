// Reads the mockup catalog from builder/ui-spec.md: Appendix B's three tables, and the line
// each numbered item of the spec starts on. Appendix B is where the spec says which mockup
// draws each screen and whether each mockup is current, replaced or rejected, so nothing
// about a mockup's standing is written anywhere in the dashboard.

import { ReadProblem, isDividerRow, isTableRow, splitLines, splitRow } from './markdown.mjs';

const SECTION = /^## (\d+)\. (.+?)(?: — .*)?$/;
const ITEM = /^\*\*(\d+)\. /;
const APPENDIX_B = /^## Appendix B\b/;
const NEXT_SECTION = /^## /;

/** A mockup named in full, or by its short form `ui-17`. */
const FULL_NAME = /^(?:looks\/)?[a-z0-9-]+\.html$/;
const SHORT_NAME = /^ui-\d\d$/;

const hasWord = (text, word) => new RegExp(`\\b${word}\\b`).test(text);

/**
 * What stands for a mockup, from the words of its "What stands" cell. A mockup any part of
 * which is current counts as current; `inPart` says the cell also names a part as replaced
 * or rejected. A mockup that only records a choice ("D chosen and drawn as ...") counts as
 * replaced, since another drawing carries what was chosen.
 */
export function standingOf(stands) {
  const current = hasWord(stands, 'current');
  const replaced = hasWord(stands, 'replaced') || hasWord(stands, 'chosen');
  const rejected = hasWord(stands, 'rejected');
  if (current) return { standing: 'current', inPart: replaced || rejected };
  if (replaced) return { standing: 'replaced', inPart: false };
  if (rejected) return { standing: 'rejected', inPart: false };
  return { standing: null, inPart: false };
}

const codeSpans = (text) => [...text.matchAll(/`([^`]+)`/g)].map((match) => match[1]);

export function parseCatalog(text) {
  const lines = splitLines(text);
  const warnings = [];

  // The line each numbered item starts on, by section: items['7'][17] is § 7 item 17.
  const sections = [];
  const items = {};
  let section = null;
  let appendixAt = -1;
  let appendixEnd = lines.length;
  lines.forEach((line, at) => {
    if (NEXT_SECTION.test(line)) {
      if (appendixAt >= 0 && appendixEnd === lines.length && at > appendixAt) appendixEnd = at;
      const numbered = SECTION.exec(line);
      section = numbered ? numbered[1] : null;
      if (numbered) {
        sections.push({ number: numbered[1], title: numbered[2], line: at + 1 });
        items[section] = {};
      }
      if (APPENDIX_B.test(line)) appendixAt = at;
      return;
    }
    const item = section && ITEM.exec(line);
    if (item) items[section][Number(item[1])] ??= at + 1;
  });
  if (appendixAt < 0) throw new ReadProblem('no "Appendix B" heading was found');

  // The appendix's tables, each told by the name of its first column.
  const tables = {};
  for (let at = appendixAt; at < appendixEnd; at++) {
    if (!isTableRow(lines[at])) continue;
    const head = splitRow(lines[at]);
    const rows = [];
    let next = at + 1;
    for (; next < appendixEnd && isTableRow(lines[next]); next++) {
      const cells = splitRow(lines[next]);
      if (!isDividerRow(cells)) rows.push({ cells, line: next + 1 });
    }
    tables[head[0]] = { head, rows };
    at = next;
  }

  const mockupTable = tables.Mockup;
  if (!mockupTable) throw new ReadProblem('Appendix B has no table whose first column is "Mockup"');
  if (mockupTable.head.join(' | ') !== 'Mockup | What it holds | What stands') {
    throw new ReadProblem(
      `the mockups table's columns are "${mockupTable.head.join(' | ')}", not "Mockup | What it holds | What stands"`,
    );
  }

  const mockups = [];
  for (const { cells, line } of mockupTable.rows) {
    const files = codeSpans(cells[0] ?? '').filter((name) => FULL_NAME.test(name));
    if (files.length === 0 || cells.length < 3) {
      warnings.push(`Line ${line} of the mockups table could not be read as a mockup row.`);
      continue;
    }
    const stands = cells[2];
    const { standing, inPart } = standingOf(stands);
    if (!standing) {
      warnings.push(`Line ${line}: "What stands" for ${files[0]} says none of current, replaced, chosen or rejected.`);
    }
    mockups.push({ files, holds: cells[1], stands, standing, inPart, line });
  }

  const allFiles = mockups.flatMap((mockup) => mockup.files);
  const fileOf = (name) => {
    if (FULL_NAME.test(name)) return allFiles.includes(name) ? name : null;
    if (SHORT_NAME.test(name)) return allFiles.find((file) => file.startsWith(`${name}-`)) ?? null;
    return null;
  };

  const screens = [];
  for (const number of ['1', '7']) {
    const table = tables[`§ ${number} item`];
    if (!table) {
      warnings.push(`Appendix B has no table whose first column is "§ ${number} item".`);
      continue;
    }
    for (const { cells, line } of table.rows) {
      const [name = '', drawing = '', where = '', replaced = ''] = cells;
      const numbered = /^(\d+) (.+)$/.exec(name);
      const item = numbered ? Number(numbered[1]) : null;
      const drawings = [...new Set(codeSpans(drawing).map(fileOf).filter(Boolean))];
      screens.push({
        section: number,
        item,
        title: numbered ? numbered[2] : name,
        drawing,
        drawings,
        where,
        replaced,
        line,
        specLine: item ? (items[number]?.[item] ?? null) : null,
      });
    }
  }

  return { sections, items, mockups, screens, warnings };
}

/** The catalog row that holds `file`, or undefined. */
export const mockupRow = (catalog, file) => catalog.mockups.find((mockup) => mockup.files.includes(file));

/**
 * What the catalog and the folder disagree on: a file with no row, or a row naming a file
 * that is not there. `scripts/check-mockup-ledger.sh` fails on the same two things.
 */
export function compareWithFolder(catalog, filesOnDisk) {
  const listed = new Set(catalog.mockups.flatMap((mockup) => mockup.files));
  const onDisk = new Set(filesOnDisk);
  return [
    ...filesOnDisk.filter((file) => !listed.has(file)).map((file) => `mockups/${file} has no row in the catalog.`),
    ...[...listed].filter((file) => !onDisk.has(file)).map((file) => `The catalog names mockups/${file}, which does not exist.`),
  ];
}
