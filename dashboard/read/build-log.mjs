// Reads notes/build-log.md: numbered entries, oldest first, each headed
// "## 12. A title, 2026-12-01".

import { ReadProblem, joinWrapped, splitLines } from './markdown.mjs';

const ENTRY = /^## (\d+)\. (.+), (\d{4}-\d{2}-\d{2})$/;

/**
 * @returns {{ entries: Array<{ number: number, title: string, date: string,
 *             summary: string, line: number }>, warnings: string[] }}
 */
export function parseBuildLog(text) {
  const lines = splitLines(text);
  const entries = [];
  const warnings = [];

  lines.forEach((line, index) => {
    if (!line.startsWith('## ')) return;
    const entry = ENTRY.exec(line);
    if (!entry) {
      // The three "Stage N status" headings are not entries.
      if (!/^## Stage \d+ status, \d{4}-\d{2}-\d{2}$/.test(line)) {
        warnings.push(`line ${index + 1}: the heading "${line.slice(3)}" is not a numbered entry`);
      }
      return;
    }
    entries.push({
      number: Number(entry[1]),
      title: entry[2],
      date: entry[3],
      summary: firstParagraphAfter(lines, index + 1),
      line: index + 1,
    });
  });

  if (entries.length === 0) {
    throw new ReadProblem('no heading like "## 12. A title, 2026-12-01" was found');
  }
  entries.forEach((entry, at) => {
    if (at > 0 && entry.number !== entries[at - 1].number + 1) {
      warnings.push(`entry ${entry.number} follows entry ${entries[at - 1].number}`);
    }
  });
  return { entries, warnings };
}

function firstParagraphAfter(lines, from) {
  let start = from;
  while (start < lines.length && lines[start].trim() === '') start++;
  const paragraph = [];
  for (let i = start; i < lines.length; i++) {
    if (lines[i].trim() === '' || lines[i].startsWith('## ')) break;
    paragraph.push(lines[i]);
  }
  return joinWrapped(paragraph);
}
