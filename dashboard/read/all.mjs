// Runs every reader and gathers the answers for the page. Each part is read on its own:
// when one note cannot be read, that part carries the reason and the others still arrive.

import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

import { designRepo, findWebsiteRepo, websiteNotFound } from '../repos.mjs';
import { parseBuildLog } from './build-log.mjs';
import { parseInFlight } from './build-plan.mjs';
import { readDesignRepo, readWebsiteRepo } from './git.mjs';
import { ReadProblem } from './markdown.mjs';
import { parseStatus } from './readme-status.mjs';
import { parseRoadmap } from './roadmap.mjs';
import { parseTriage } from './triage.mjs';

/** The notes the page is drawn from, and the reader for each. */
export const NOTES = {
  status: { file: 'README.md', parse: parseStatus },
  inFlight: { file: 'notes/build-plan.md', parse: parseInFlight },
  triage: { file: 'notes/triage.md', parse: parseTriage },
  roadmap: { file: 'notes/roadmap.md', parse: parseRoadmap },
  buildLog: { file: 'notes/build-log.md', parse: parseBuildLog },
};

async function readNote({ file, parse }) {
  try {
    return { ok: true, file, data: parse(await readFile(resolve(designRepo, file), 'utf8')) };
  } catch (error) {
    return { ok: false, file, problem: reasonFor(error) };
  }
}

function reasonFor(error) {
  if (error instanceof ReadProblem) return error.message;
  if (error.code === 'ENOENT') return 'the file is missing';
  console.error(error); // a fault in a reader, not in the note
  return error.message;
}

async function attempt(read) {
  try {
    return { ok: true, data: await read() };
  } catch (error) {
    return { ok: false, problem: reasonFor(error) };
  }
}

// Git and GitHub answers are kept for a minute, since two of them go over the network.
const KEEP_MS = 60_000;
let kept = null;

async function readRepos() {
  if (kept && Date.now() - kept.at < KEEP_MS) return kept.answer;
  const website = findWebsiteRepo();
  const [design, site] = await Promise.all([
    attempt(() => readDesignRepo(designRepo)),
    website
      ? attempt(() => readWebsiteRepo(website))
      : Promise.resolve({ ok: false, problem: websiteNotFound }),
  ]);
  kept = { at: Date.now(), answer: { design, website: site } };
  return kept.answer;
}

export async function readAll() {
  const names = Object.keys(NOTES);
  const [notes, repos] = await Promise.all([
    Promise.all(names.map((name) => readNote(NOTES[name]))),
    readRepos(),
  ]);
  return {
    readAt: new Date().toISOString(),
    parts: { ...Object.fromEntries(names.map((name, at) => [name, notes[at]])), ...repos },
  };
}
