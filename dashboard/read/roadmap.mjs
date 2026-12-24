// Reads notes/roadmap.md: the bigger ideas, one heading each, with a status word in
// backticks after a dash and a "Blocked on:" line under the heading.

import { ReadProblem, joinWrapped, splitLines } from './markdown.mjs';

const HEADING = /^(##|###) ([A-Z]\d*)\. (.+)$/;
const STATUS = /^(.+?) — `([^`]+)`\s*(.*)$/;
const BLOCKED = /^\*\*Blocked on:\*\*\s*(.*)$/;

/**
 * @returns {{ items: Array<{ id: string, parent: string | null, title: string,
 *             status: string | null, note: string, blockedOn: string | null,
 *             free: boolean, line: number }>, warnings: string[] }}
 */
export function parseRoadmap(text) {
  const lines = splitLines(text);
  const items = [];
  const warnings = [];
  let section = null;

  lines.forEach((line, index) => {
    const heading = HEADING.exec(line);
    if (!heading) return;
    const [, marks, id, rest] = heading;
    const status = STATUS.exec(rest);
    const item = {
      id,
      parent: marks === '###' ? section : null,
      title: (status ? status[1] : rest).trim(),
      status: status ? status[2] : null,
      note: status ? status[3].trim() : '',
      blockedOn: null,
      free: false,
      line: index + 1,
    };
    if (marks === '##') section = id;

    const blocked = blockedOnAfter(lines, index + 1);
    if (blocked !== null) {
      item.blockedOn = blocked;
      item.free = /^nothing\b/i.test(blocked);
    } else if (item.status) {
      warnings.push(`${id} (line ${item.line}) has a status but no "Blocked on:" line`);
    }
    items.push(item);
  });

  if (items.length === 0) throw new ReadProblem('no heading like "## A. Title" was found');
  return { items, warnings };
}

/** The "Blocked on:" paragraph between this heading and the next, or null. */
function blockedOnAfter(lines, from) {
  for (let i = from; i < lines.length; i++) {
    if (/^#{1,3} /.test(lines[i])) return null;
    const blocked = BLOCKED.exec(lines[i]);
    if (!blocked) continue;
    const paragraph = [blocked[1]];
    for (let j = i + 1; j < lines.length && lines[j].trim() !== ''; j++) paragraph.push(lines[j]);
    return joinWrapped(paragraph);
  }
  return null;
}
