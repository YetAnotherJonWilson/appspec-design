// Runs every reader and gathers the answers for the page. Each part is read on its own:
// when one note cannot be read, that part carries the reason and the others still arrive.

import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

import { designRepo, findWebsiteRepo, listMockups, websiteNotFound } from '../repos.mjs';
import { compareWithFolder, parseCatalog } from './appendix-b.mjs';
import { parseBuildLog } from './build-log.mjs';
import { parseInFlight } from './build-plan.mjs';
import { readDesignRepo, readWebsiteRepo } from './git.mjs';
import { ReadProblem } from './markdown.mjs';
import { parseStatus } from './readme-status.mjs';
import { parseRoadmap } from './roadmap.mjs';
import { checkScenarios, parseScenarios } from './scenarios.mjs';
import { addPictures, readShots } from './shots.mjs';
import { WRITE_UP, checkTouches, readSite } from './site.mjs';
import { parseTriage } from './triage.mjs';

/** The notes the page is drawn from, and the reader for each. */
export const NOTES = {
  status: { file: 'README.md', parse: parseStatus },
  inFlight: { file: 'notes/build-plan.md', parse: parseInFlight },
  triage: { file: 'notes/triage.md', parse: parseTriage },
  roadmap: { file: 'notes/roadmap.md', parse: parseRoadmap },
  buildLog: { file: 'notes/build-log.md', parse: parseBuildLog },
  catalog: { file: 'builder/ui-spec.md', parse: parseCatalog },
  scenarios: { file: 'notes/scenarios.md', parse: parseScenarios },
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
  const website = findWebsiteRepo();
  const [notes, repos, shots, site] = await Promise.all([
    Promise.all(names.map((name) => readNote(NOTES[name]))),
    readRepos(),
    website ? attempt(() => readShots(website)) : { ok: false, problem: websiteNotFound },
    website ? attempt(() => readSite(website)) : { ok: false, problem: websiteNotFound },
  ]);
  const parts = { ...Object.fromEntries(names.map((name, at) => [name, notes[at]])), ...repos, shots, site: { ...site, file: WRITE_UP } };
  await crossCheck(parts);
  return { readAt: new Date().toISOString(), parts };
}

/** What only shows when two sources are held side by side: the catalog, the folder, the scenarios, the pictures, the work in flight. */
async function crossCheck({ catalog, scenarios, shots, site, inFlight }) {
  if (site.ok && inFlight.ok) site.data.warnings.push(...checkTouches(inFlight.data, findWebsiteRepo()));
  if (scenarios.ok && shots.ok) scenarios.data.warnings.push(...addPictures(scenarios.data, shots.data));
  if (!catalog.ok) return;
  try {
    catalog.data.warnings.push(...compareWithFolder(catalog.data, await listMockups()));
  } catch (error) {
    catalog.data.warnings.push(`The mockups folder could not be listed: ${error.message}.`);
  }
  if (scenarios.ok) scenarios.data.findings = checkScenarios(scenarios.data, catalog.data);
}
