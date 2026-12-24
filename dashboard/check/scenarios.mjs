// Checks notes/scenarios.md against the mockup catalog. Run by scripts/check-scenarios.sh.
// Fails when a step cannot be read, names a mockup the catalog does not hold, or cites a spec
// item that does not exist. A step on a replaced or rejected mockup is reported and passes.

import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

import { compareWithFolder, parseCatalog } from '../read/appendix-b.mjs';
import { checkScenarios, parseScenarios } from '../read/scenarios.mjs';
import { designRepo, listMockups } from '../repos.mjs';

const read = (file) => readFile(resolve(designRepo, file), 'utf8');

let failures = [];
let cautions = [];
let steps = 0;
let count = 0;
try {
  const catalog = parseCatalog(await read('builder/ui-spec.md'));
  const scenarios = parseScenarios(await read('notes/scenarios.md'));
  const findings = checkScenarios(scenarios, catalog);
  const onDisk = new Set(await listMockups());
  const missing = scenarios.scenarios
    .flatMap((scenario) => scenario.steps)
    .filter((step) => step.file && !onDisk.has(step.file))
    .map((step) => `Line ${step.line}: mockups/${step.file} does not exist.`);
  failures = [...scenarios.warnings, ...findings.problems, ...new Set(missing)];
  cautions = [...findings.cautions, ...catalog.warnings, ...compareWithFolder(catalog, [...onDisk])];
  count = scenarios.scenarios.length;
  steps = scenarios.scenarios.reduce((sum, scenario) => sum + scenario.steps.length, 0);
} catch (error) {
  failures = [error.message];
}

for (const caution of cautions) console.log(`NOTE: ${caution}`);
for (const failure of failures) console.log(`FAIL: ${failure}`);
if (failures.length === 0) console.log(`OK: scenarios — ${count} scenarios, ${steps} steps, every drawing in the catalog`);
process.exit(failures.length === 0 ? 0 : 1);
