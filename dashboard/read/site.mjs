// Reads the website's own write-up, `docs/architecture.md` in the website repo, for the page
// to draw, and holds the work in flight to it: each part of the site that work names must be
// there. That every file the write-up names exists is checked in the website repo itself, by
// `npm run check:docs`.

import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

import { ReadProblem, splitLines } from './markdown.mjs';

export const WRITE_UP = 'docs/architecture.md';

/** @returns {{ title: string, body: string, diagrams: number, warnings: string[] }} */
export function parseSite(text) {
  const lines = splitLines(text);
  const titleAt = lines.findIndex((line) => line.startsWith('# '));
  if (titleAt === -1) throw new ReadProblem('it has no title');
  const diagrams = lines.filter((line) => /^```mermaid\s*$/.test(line)).length;
  if (diagrams === 0) throw new ReadProblem('it has no diagrams');
  if (lines.filter((line) => line.startsWith('```')).length % 2 !== 0) {
    throw new ReadProblem('one of its diagrams has no closing line');
  }
  return { title: lines[titleAt].slice(2).trim(), body: lines.slice(titleAt + 1).join('\n'), diagrams, warnings: [] };
}

export const readSite = async (website) => parseSite(await readFile(resolve(website, WRITE_UP), 'utf8'));

/** One line for each part of the site that work in flight names and the website repo does not have. */
export function checkTouches({ items }, website) {
  return items.flatMap((item) =>
    item.touches
      .filter((path) => !existsSync(resolve(website, path)))
      .map((path) => `${item.id ?? item.label} says it touches ${path}, which is not in the website repo.`),
  );
}
