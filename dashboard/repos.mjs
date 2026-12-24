// Where the two repos are on this machine.

import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const designRepo = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** The folder names the website's code has gone by, beside this repo. */
const WEBSITE_FOLDERS = ['appspec-wizard-deploy', 'starting-place'];

/** The website repo's folder, or null. Set WEBSITE_REPO to point somewhere else. */
export function findWebsiteRepo() {
  const places = process.env.WEBSITE_REPO
    ? [resolve(process.env.WEBSITE_REPO)]
    : WEBSITE_FOLDERS.map((name) => resolve(designRepo, '..', name));
  return places.find((place) => existsSync(resolve(place, '.git'))) ?? null;
}

export const websiteNotFound =
  `the website's code was not found beside this repo (looked for ` +
  `${WEBSITE_FOLDERS.map((name) => `../${name}`).join(' and ')}); ` +
  `set WEBSITE_REPO to its folder`;
