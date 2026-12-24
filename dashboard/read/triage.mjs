// Reads notes/triage.md: the ordered list of what to do next, as tables of bugs and features.

import {
  ReadProblem,
  firstSentence,
  isDividerRow,
  isTableRow,
  joinWrapped,
  splitLines,
  splitRow,
} from './markdown.mjs';

const COLUMNS = ['#', 'Description', 'Priority', 'Status'];

/**
 * @returns {{ sections: Array<{ title: string, line: number, rows: object[], notes: string[] }>,
 *             warnings: string[] }}
 */
export function parseTriage(text) {
  const sections = [];
  const warnings = [];
  let section = null;
  let columns = null;
  let paragraph = [];

  const endParagraph = () => {
    if (section && paragraph.length > 0) section.notes.push(joinWrapped(paragraph));
    paragraph = [];
  };

  splitLines(text).forEach((line, index) => {
    const lineNumber = index + 1;
    const heading = /^## (.+)$/.exec(line);
    if (heading) {
      endParagraph();
      section = { title: heading[1].trim(), line: lineNumber, rows: [], notes: [] };
      sections.push(section);
      columns = null;
      return;
    }
    if (!section) return;

    if (!isTableRow(line)) {
      columns = null;
      if (line.trim() === '') endParagraph();
      else paragraph.push(line);
      return;
    }

    endParagraph();
    const cells = splitRow(line);
    if (!columns) {
      if (COLUMNS.some((name, at) => cells[at] !== name)) {
        throw new ReadProblem(
          `the table under "${section.title}" (line ${lineNumber}) has the columns ` +
            `${cells.join(', ')}; expected ${COLUMNS.join(', ')}`,
        );
      }
      columns = cells;
      return;
    }
    if (isDividerRow(cells)) return;
    if (cells.length !== COLUMNS.length) {
      warnings.push(`line ${lineNumber} has ${cells.length} cells, not ${COLUMNS.length}; skipped`);
      return;
    }
    section.rows.push(rowFrom(cells, lineNumber, warnings));
  });
  endParagraph();

  const tables = sections.filter((each) => each.rows.length > 0);
  if (tables.length === 0) throw new ReadProblem('no table of items was found');
  return { sections: tables, warnings };
}

function rowFrom([id, description, priorityText, statusText], line, warnings) {
  if (!/^[BF]\d+$/.test(id)) warnings.push(`line ${line}: "${id}" is not an id like B8 or F20`);

  const priority = /^(1|2|3|back burner)(\s*\(proposed\))?$/i.exec(priorityText);
  if (!priority) warnings.push(`line ${line}: the priority "${priorityText}" was not understood`);

  let state = 'note';
  if (/^open$/i.test(statusText)) state = 'open';
  else if (/^(done|fixed)\b/i.test(statusText)) state = 'done';

  return {
    id,
    kind: id.startsWith('B') ? 'bug' : 'feature',
    title: firstSentence(description),
    description,
    priority: priority ? priority[1].toLowerCase() : null,
    proposed: Boolean(priority?.[2]),
    priorityText,
    state,
    statusText,
    line,
  };
}
