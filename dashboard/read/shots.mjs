// Reads the record the website's `npm run shots` leaves beside its pictures of the real site
// (`shots/shots.json`, written by `e2e/shots/record.ts` in the website repo), and holds the
// scenarios to it: a step that names a picture counts as built when the picture could be taken.

import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

import { ReadProblem } from './markdown.mjs';

export const SHOTS_FOLDER = 'shots';
const SIZES = ['wide', 'narrow'];

/** The record as plain data: the pictures by name, and the latest try of any. */
export function parseShots(text) {
  let record;
  try {
    record = JSON.parse(text);
  } catch {
    throw new ReadProblem('the record of the pictures is not JSON');
  }
  if (typeof record?.pictures !== 'object' || record.pictures === null) {
    throw new ReadProblem('the record of the pictures holds no pictures');
  }
  const tries = Object.values(record.pictures).flatMap((each) => SIZES.map((size) => each[size]).filter(Boolean));
  const latest = tries.reduce((last, each) => (last === null || each.at > last.at ? each : last), null);
  return { taken: true, pictures: record.pictures, latest };
}

/** What the website repo holds now, or `taken: false` when no pictures have been taken there. */
export async function readShots(website) {
  try {
    return parseShots(await readFile(resolve(website, SHOTS_FOLDER, 'shots.json'), 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return { taken: false, pictures: {}, latest: null };
    throw error;
  }
}

/** Why a named picture cannot be shown, or null when it was taken at both sizes. */
function problemWith(name, picture) {
  if (!picture) return `the website's list of pictures has no "${name}"`;
  const failed = SIZES.find((size) => !picture[size]?.file);
  if (!failed) return null;
  return picture[failed] ? `"${name}" could not be taken (${failed}): ${picture[failed].problem}` : `"${name}" has not been taken (${failed})`;
}

/**
 * Gives each step that names a picture its picture, and marks a step whose picture could not
 * be taken as `unconfirmed`. Before any pictures are taken there is nothing to hold a step to,
 * so its own word stands. Returns what is wrong, one line per step.
 */
export function addPictures({ scenarios }, shots) {
  const problems = [];
  for (const scenario of scenarios) {
    for (const step of scenario.steps) {
      if (!step.picture || !shots.taken) continue;
      const picture = shots.pictures[step.picture];
      const problem = problemWith(step.picture, picture);
      if (problem) {
        step.standing = 'unconfirmed';
        problems.push(`"${scenario.title}", step "${step.name}" (line ${step.line}): ${problem}.`);
      }
      if (picture) step.shown = picture;
    }
  }
  return problems;
}
