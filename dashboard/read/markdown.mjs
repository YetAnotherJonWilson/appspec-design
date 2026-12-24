// Helpers the readers share. A reader takes one note's text and returns plain data.

/**
 * Thrown when a note no longer has the shape its reader expects. The page shows the message
 * in the place where that note's content would have been.
 */
export class ReadProblem extends Error {}

export const splitLines = (text) => text.split(/\r?\n/);

export const isTableRow = (line) => line.trimStart().startsWith('|');

/** The cells of one table row. A pipe written as `\|` belongs to its cell. */
export function splitRow(line) {
  const cells = [];
  let cell = '';
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '\\' && line[i + 1] === '|') {
      cell += '|';
      i++;
    } else if (ch === '|') {
      cells.push(cell.trim());
      cell = '';
    } else {
      cell += ch;
    }
  }
  cells.push(cell.trim());
  // A row starts and ends with a pipe, which leaves an empty cell at each end.
  if (cells[0] === '') cells.shift();
  if (cells.at(-1) === '') cells.pop();
  return cells;
}

/** The row of dashes under a table's column names. */
export const isDividerRow = (cells) =>
  cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));

/**
 * The first sentence of a description, for use as a short title. A full stop inside
 * brackets or inside a code span does not end the sentence.
 */
export function firstSentence(text, max = 150) {
  let depth = 0;
  let inCode = false;
  let end = text.length;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '`') inCode = !inCode;
    if (inCode) continue;
    if (ch === '(') depth++;
    if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === '.' && depth === 0 && i > 20 && (i === text.length - 1 || text[i + 1] === ' ')) {
      end = i + 1;
      break;
    }
  }
  const sentence = text.slice(0, end).trim();
  if (sentence.length <= max) return sentence;
  const cut = sentence.lastIndexOf(' ', max);
  return `${sentence.slice(0, cut > 0 ? cut : max)}…`;
}

/** The lines of a wrapped paragraph as one line. */
export const joinWrapped = (lines) =>
  lines
    .map((line) => line.trim())
    .filter(Boolean)
    .join(' ');
