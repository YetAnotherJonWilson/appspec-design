// Reads the "Current status" section of README.md: the next action and what blocks it.

import { ReadProblem, joinWrapped, splitLines } from './markdown.mjs';

/**
 * Each paragraph comes back as its statements. The section starts each statement on a new
 * line, so a line that ends in a full stop ends a statement; other line ends are wrapping.
 *
 * @returns {{ updated: string | null, paragraphs: string[][], line: number }}
 */
export function parseStatus(text) {
  const lines = splitLines(text);
  const startAt = lines.findIndex((line) => /^## Current status\s*$/.test(line));
  if (startAt === -1) throw new ReadProblem('no "## Current status" heading was found');

  let updated = null;
  const paragraphs = [];
  let paragraph = [];
  const endParagraph = () => {
    if (paragraph.length > 0) paragraphs.push(statementsOf(paragraph));
    paragraph = [];
  };

  for (let i = startAt + 1; i < lines.length && !lines[i].startsWith('## '); i++) {
    const line = lines[i];
    const date = /^_Updated (\d{4}-\d{2}-\d{2})\._$/.exec(line.trim());
    if (date) updated = date[1];
    else if (line.trim() === '') endParagraph();
    else paragraph.push(line);
  }
  endParagraph();

  if (paragraphs.length === 0) throw new ReadProblem('the "Current status" section is empty');
  return { updated, paragraphs, line: startAt + 1 };
}

function statementsOf(lines) {
  const statements = [];
  let statement = [];
  for (const line of lines) {
    statement.push(line);
    if (/\.["”)*_]*$/.test(line.trimEnd())) {
      statements.push(joinWrapped(statement));
      statement = [];
    }
  }
  if (statement.length > 0) statements.push(joinWrapped(statement));
  return statements;
}
