// Run with: node --test "dashboard/**/*.test.mjs"
//
// Each reader is tested twice: on a small sample that shows the shape it expects, and on
// the real note, so that a note drifting out of shape fails here before it fails on the page.

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { describe, test } from 'node:test';

import { designRepo, findWebsiteRepo, listMockups } from '../repos.mjs';
import { NOTES } from './all.mjs';
import { compareWithFolder, mockupRow, parseCatalog, standingOf } from './appendix-b.mjs';
import { parseBuildLog } from './build-log.mjs';
import { parseInFlight } from './build-plan.mjs';
import { ReadProblem, firstSentence, splitRow } from './markdown.mjs';
import { parseStatus } from './readme-status.mjs';
import { parseRoadmap } from './roadmap.mjs';
import { checkScenarios, parseScenarios } from './scenarios.mjs';
import { addPictures, parseShots, readShots } from './shots.mjs';
import { checkTouches, parseSite, readSite } from './site.mjs';
import { parseTriage } from './triage.mjs';

const realNote = (name) => readFile(resolve(designRepo, NOTES[name].file), 'utf8');

describe('table rows and sentences', () => {
  test('a row splits on its pipes, and an escaped pipe stays in its cell', () => {
    assert.deepEqual(splitRow('| F1 | either `a\\|b` | 2 | open |'), ['F1', 'either `a|b`', '2', 'open']);
  });

  test('a full stop inside brackets or code does not end the first sentence', () => {
    assert.equal(
      firstSentence('Show the page (ruled 2026-12-01. See `notes/x.md`). Then the rest.'),
      'Show the page (ruled 2026-12-01. See `notes/x.md`).',
    );
  });

  test('a long first sentence is cut at a word', () => {
    const cut = firstSentence(`${'word '.repeat(60)}end.`, 40);
    assert.ok(cut.length <= 41 && cut.endsWith('…'));
  });
});

describe('the triage list', () => {
  const sample = [
    '# Triage list',
    '',
    '## Bugs',
    '',
    '| #   | Description | Priority     | Status |',
    '| --- | ----------- | ------------ | ------ |',
    '| B8  | A choice field comes back as plain text. More follows. | 2 (proposed) | open   |',
    '| B5  | A renamed app keeps its old address. | 3 | fixed, live 2026-12-18 |',
    '| B6  | too | few |',
    '',
    'Decided, not to build: a made-up',
    'example.',
    '',
    '## Features',
    '',
    '| # | Description | Priority | Status |',
    '| --- | --- | --- | --- |',
    '| F6 | Show records from anyone. | 1 | hosting it ourselves |',
  ].join('\n');

  test('reads each row with its priority, state and line', () => {
    const { sections, warnings } = parseTriage(sample);
    assert.deepEqual(sections.map((each) => [each.title, each.rows.length]), [['Bugs', 2], ['Features', 1]]);
    const [b8, b5] = sections[0].rows;
    assert.deepEqual(
      { id: b8.id, kind: b8.kind, priority: b8.priority, proposed: b8.proposed, state: b8.state, line: b8.line },
      { id: 'B8', kind: 'bug', priority: '2', proposed: true, state: 'open', line: 7 },
    );
    assert.equal(b8.title, 'A choice field comes back as plain text.');
    assert.equal(b5.state, 'done');
    assert.equal(sections[1].rows[0].state, 'note');
    assert.deepEqual(sections[0].notes, ['Decided, not to build: a made-up example.']);
    assert.deepEqual(warnings, ['line 9 has 3 cells, not 4; skipped']);
  });

  test('says so when a table has other columns', () => {
    assert.throws(() => parseTriage('## Bugs\n\n| # | What | Priority | Status |\n'), ReadProblem);
  });

  test('says so when there is no table', () => {
    assert.throws(() => parseTriage('# Triage list\n\nNothing here.\n'), ReadProblem);
  });

  test('the real note reads cleanly', async () => {
    const { sections, warnings } = parseTriage(await realNote('triage'));
    assert.deepEqual(warnings, []);
    const rows = sections.flatMap((each) => each.rows);
    assert.ok(rows.length > 0);
    assert.equal(new Set(rows.map((row) => row.id)).size, rows.length, 'no id is used twice');
  });
});

describe('the roadmap', () => {
  const sample = [
    '# Roadmap',
    '',
    '**Blocked on (added 2026-08-26).** Every item carries a line.',
    '',
    '## A. Process: a pipeline — `active` (built 2026-08-26)',
    '',
    '**Blocked on:** nothing. More may',
    'follow here.',
    '',
    '## C. Product directions',
    '',
    '### C6. Private data — first slice: a preference — `idea` (captured 2026-08-23)',
    '',
    '**Blocked on:** a co-spec agreed with the user.',
    '',
    '### C7. No line under this one — `idea`',
    '',
    'Body text.',
  ].join('\n');

  test('reads each heading with its status and what blocks it', () => {
    const { items, warnings } = parseRoadmap(sample);
    assert.deepEqual(
      items.map(({ id, parent, title, status, free }) => ({ id, parent, title, status, free })),
      [
        { id: 'A', parent: null, title: 'Process: a pipeline', status: 'active', free: true },
        { id: 'C', parent: null, title: 'Product directions', status: null, free: false },
        { id: 'C6', parent: 'C', title: 'Private data — first slice: a preference', status: 'idea', free: false },
        { id: 'C7', parent: 'C', title: 'No line under this one', status: 'idea', free: false },
      ],
    );
    assert.equal(items[0].note, '(built 2026-08-26)');
    assert.equal(items[0].blockedOn, 'nothing. More may follow here.');
    assert.equal(items[1].blockedOn, null);
    assert.deepEqual(warnings, ['C7 (line 16) has a status but no "Blocked on:" line']);
  });

  test('the real note reads cleanly', async () => {
    const { items, warnings } = parseRoadmap(await realNote('roadmap'));
    assert.deepEqual(warnings, []);
    assert.ok(items.some((item) => item.status === 'active'));
  });
});

describe('the build log', () => {
  const sample = [
    '# Build log',
    '',
    '## 1. The layout tree (roadmap C9, C10), 2026-11-28',
    '',
    'The first paragraph',
    'of entry one.',
    '',
    'A second paragraph.',
    '',
    '## Stage 1 status, 2026-11-28',
    '',
    '## 3. A staging copy, ruled by the user, 2026-12-07',
    'Straight after the heading.',
    '',
    '## Something else',
  ].join('\n');

  test('reads numbered entries and notes what does not fit', () => {
    const { entries, warnings } = parseBuildLog(sample);
    assert.deepEqual(
      entries.map(({ number, title, date, summary, line }) => ({ number, title, date, summary, line })),
      [
        { number: 1, title: 'The layout tree (roadmap C9, C10)', date: '2026-11-28', summary: 'The first paragraph of entry one.', line: 3 },
        { number: 3, title: 'A staging copy, ruled by the user', date: '2026-12-07', summary: 'Straight after the heading.', line: 12 },
      ],
    );
    assert.deepEqual(warnings, [
      'line 15: the heading "Something else" is not a numbered entry',
      'entry 3 follows entry 1',
    ]);
  });

  test('the real note reads cleanly, numbered from 1 with no gap', async () => {
    const { entries, warnings } = parseBuildLog(await realNote('buildLog'));
    assert.deepEqual(warnings, []);
    assert.equal(entries[0].number, 1);
    assert.equal(entries.at(-1).number, entries.length);
  });
});

describe('the "In flight" list', () => {
  const sample = [
    'Next: the order is set by triage.',
    '',
    'In flight (2026-12-16):',
    '- F6, records from anyone: the trial worked',
    '  (`notes/happyview.md`).',
    '- The full tests run on GitHub.',
    '  - Nothing moves until that run passes,',
    '    not even small things.',
    '  - Run only the affected tests.',
    '- F15, staging: set up.',
    '  - Touches: `wrangler.jsonc`,',
    '    `src/net/`.',
    '',
    'The working method:',
    '- not part of the list',
  ].join('\n');

  test('reads each bullet with its id, label, body, points and the parts it touches', () => {
    const { date, line, items } = parseInFlight(sample);
    assert.equal(date, '2026-12-16');
    assert.equal(line, 3);
    assert.deepEqual(items, [
      { id: 'F6', label: 'F6, records from anyone', body: 'the trial worked (`notes/happyview.md`).', points: [], touches: [], line: 4 },
      {
        id: null,
        label: 'The full tests run on GitHub.',
        body: '',
        points: ['Nothing moves until that run passes, not even small things.', 'Run only the affected tests.'],
        touches: [],
        line: 6,
      },
      { id: 'F15', label: 'F15, staging', body: 'set up.', points: [], touches: ['wrangler.jsonc', 'src/net/'], line: 10 },
    ]);
  });

  test('says so when the list is gone', () => {
    assert.throws(() => parseInFlight('Nothing is in flight.\n'), ReadProblem);
  });

  test('the real note has a list', async () => {
    assert.ok(parseInFlight(await realNote('inFlight')).items.length > 0);
  });
});

describe("the website's write-up", () => {
  const sample = ['# How it is built', '', 'Words.', '', '```mermaid', 'flowchart LR', '```', ''].join('\n');

  test('reads the title, the text under it and how many diagrams there are', () => {
    assert.deepEqual(parseSite(sample), {
      title: 'How it is built',
      body: '\nWords.\n\n```mermaid\nflowchart LR\n```\n',
      diagrams: 1,
      warnings: [],
    });
  });

  test('says so when it has no title, no diagrams, or a diagram left open', () => {
    assert.throws(() => parseSite('Words.\n'), ReadProblem);
    assert.throws(() => parseSite('# How it is built\n\nWords.\n'), ReadProblem);
    assert.throws(() => parseSite('# How it is built\n\n```mermaid\nflowchart LR\n'), ReadProblem);
  });

  test('names each part that work in flight touches and the website does not have', () => {
    const items = [
      { id: 'F6', label: 'F6, records', touches: ['README.md', 'notes/', 'worker/gone.ts'] },
      { id: null, label: 'The tests', touches: ['gone/'] },
    ];
    assert.deepEqual(checkTouches({ items }, designRepo), [
      'F6 says it touches worker/gone.ts, which is not in the website repo.',
      'The tests says it touches gone/, which is not in the website repo.',
    ]);
  });

  const website = findWebsiteRepo();
  test('the real write-up reads, and has every part the work in flight names', { skip: !website }, async () => {
    assert.ok((await readSite(website)).diagrams > 0);
    assert.deepEqual(checkTouches(parseInFlight(await realNote('inFlight')), website), []);
  });
});

describe("the README's current status", () => {
  const sample = [
    '# appspec-design',
    '',
    '## Current status',
    '',
    '_Updated 2026-12-23._',
    '',
    '**Next action:** the starter set, which is a long line that wraps',
    'onto a second line.',
    'Nothing goes to `main` first.',
    '',
    'A second paragraph.',
    '',
    '## To resume',
    '',
    'Not part of the status.',
  ].join('\n');

  test('reads the date and each paragraph as its statements', () => {
    assert.deepEqual(parseStatus(sample), {
      updated: '2026-12-23',
      paragraphs: [
        ['**Next action:** the starter set, which is a long line that wraps onto a second line.', 'Nothing goes to `main` first.'],
        ['A second paragraph.'],
      ],
      line: 3,
    });
  });

  test('says so when the section is gone', () => {
    assert.throws(() => parseStatus('# appspec-design\n\n## Structure\n'), ReadProblem);
  });

  test('the real README has a dated status', async () => {
    const { updated, paragraphs } = parseStatus(await realNote('status'));
    assert.match(updated, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(paragraphs.length > 0);
  });
});

describe('the mockup catalog', () => {
  const sample = [
    '## 1. What a user sees — `settled` (2026-09-26)',
    '',
    '**1. Landing — ruled.** A tour.',
    '',
    '**2. Sign-in — ruled.** One card.',
    '',
    '## 7. The personal page — `settled`',
    '',
    '**1. Home — ruled.** The dashboard.',
    '',
    '## Appendix B. Where each screen is drawn — `settled`',
    '',
    '| § 1 item | Current drawing | Where on the page | Replaced |',
    '|---|---|---|---|',
    '| Across every screen: the header | `ui-04-layout-d.html` | the header | |',
    '| 1 Landing | `ui-17-tour.html` (replacing `ui-14`) | scenes 1 to 9, `#s1` to `#s9` | `ui-08` scenes 1 to 8 |',
    '| 2 Sign-in | not drawn | | |',
    '',
    '| § 7 item | Current drawing | Where on the page | Replaced |',
    '|---|---|---|---|',
    '| 1 Home | `ui-04-layout-d.html` for the way back | the arrow | |',
    '',
    '| Mockup | What it holds | What stands |',
    '|---|---|---|',
    '| `ui-04-layout-d.html` | layout D | current (item 4) |',
    '| `ui-08-landing-tour.html` | the tour | scenes 1 to 8 replaced; scenes 9 to 12 current |',
    '| `ui-14-picture.html` | the picture background | replaced by `ui-17` |',
    '| `ui-17-tour.html` | the landing tour | current (§ 1 item 1), replacing `ui-14` |',
    '| `looks/look-a.html`, `looks/look-b.html` | two looks | A chosen and folded into `ui-17`; B rejected |',
    '| `ui-18-two-bars.html` | the tour a third way | rejected (§ 7 item 2); kept as the record |',
  ].join('\n');

  test('what stands is read from the words of the cell', () => {
    assert.deepEqual(standingOf('current (item 4)'), { standing: 'current', inPart: false });
    assert.deepEqual(standingOf('phone 2 current; phones 1 and 3 rejected'), { standing: 'current', inPart: true });
    assert.deepEqual(standingOf('current, replacing `ui-14`'), { standing: 'current', inPart: false });
    assert.deepEqual(standingOf('D chosen and drawn as `ui-04`; A to C rejected'), { standing: 'replaced', inPart: false });
    assert.deepEqual(standingOf('rejected; kept as the record'), { standing: 'rejected', inPart: false });
    assert.deepEqual(standingOf('to be decided'), { standing: null, inPart: false });
  });

  test('reads each mockup row, with every file a row names', () => {
    const { mockups, warnings } = parseCatalog(sample);
    assert.deepEqual(warnings, []);
    assert.deepEqual(
      mockups.map((row) => [row.files.join(' + '), row.standing, row.inPart]),
      [
        ['ui-04-layout-d.html', 'current', false],
        ['ui-08-landing-tour.html', 'current', true],
        ['ui-14-picture.html', 'replaced', false],
        ['ui-17-tour.html', 'current', false],
        ['looks/look-a.html + looks/look-b.html', 'replaced', false],
        ['ui-18-two-bars.html', 'rejected', false],
      ],
    );
    assert.equal(mockups[0].holds, 'layout D');
    assert.equal(mockups[0].line, 25);
  });

  test('reads each screen row, its drawings in full and the line of its item in the spec', () => {
    const { screens, items } = parseCatalog(sample);
    assert.deepEqual(items, { 1: { 1: 3, 2: 5 }, 7: { 1: 9 } });
    assert.deepEqual(
      screens.map((screen) => [screen.section, screen.item, screen.title, screen.drawings, screen.specLine]),
      [
        ['1', null, 'Across every screen: the header', ['ui-04-layout-d.html'], null],
        ['1', 1, 'Landing', ['ui-17-tour.html', 'ui-14-picture.html'], 3],
        ['1', 2, 'Sign-in', [], 5],
        ['7', 1, 'Home', ['ui-04-layout-d.html'], 9],
      ],
    );
  });

  test('says so when the appendix or its mockups table is gone, or the columns change', () => {
    assert.throws(() => parseCatalog('## 1. Screens\n'), ReadProblem);
    assert.throws(() => parseCatalog('## Appendix B. Drawings\n\nNo table.\n'), ReadProblem);
    assert.throws(() => parseCatalog(sample.replace('| What stands |', '| Verdict |')), ReadProblem);
  });

  test('the folder and the catalog are held against each other', () => {
    const catalog = parseCatalog(sample);
    const listed = catalog.mockups.flatMap((row) => row.files);
    assert.deepEqual(compareWithFolder(catalog, listed), []);
    assert.deepEqual(compareWithFolder(catalog, [...listed.slice(1), 'ui-99-new.html']), [
      'mockups/ui-99-new.html has no row in the catalog.',
      'The catalog names mockups/ui-04-layout-d.html, which does not exist.',
    ]);
  });

  test('the real catalog has a row for every file in mockups/, each with a standing', async () => {
    const catalog = parseCatalog(await realNote('catalog'));
    assert.deepEqual(catalog.warnings, []);
    assert.deepEqual(compareWithFolder(catalog, await listMockups()), []);
    assert.ok(catalog.mockups.every((row) => row.standing));
    assert.ok(catalog.screens.filter((screen) => screen.item).every((screen) => screen.specLine));
  });
});

describe('the scenarios', () => {
  const sample = [
    '# Scenarios',
    '',
    'Walks through the site.',
    '',
    '## Signing in',
    '',
    'The site asks only',
    'for a handle.',
    '',
    '| Step | What happens | Drawing | Spec | Picture |',
    '|---|---|---|---|---|',
    '| The card | One box for the handle. | `ui-17-tour.html#qsignpage` | § 1 item 2 | `sign-in-page` |',
    '| At the server | The server shows its own screen. | not drawn | § 1 item 2 | no picture |',
    '| The dashboard | It opens. | `ui-04-layout-d.html` | § 7 item 1 point 3 | planned |',
    '',
    '## Looking back',
    '',
    '| Step | What happens | Drawing | Spec | Picture |',
    '|---|---|---|---|---|',
    '| The old picture | As first drawn. | `ui-14-picture.html#s4` | § 1 item 9 | planned |',
    '| A lost drawing | Nowhere. | `ui-55-gone.html` | | planned |',
  ].join('\n');

  test('reads each scenario and its steps', () => {
    const { scenarios, warnings } = parseScenarios(sample);
    assert.deepEqual(warnings, []);
    assert.deepEqual(
      scenarios.map((each) => [each.id, each.title, each.about, each.line, each.steps.length]),
      [
        ['signing-in', 'Signing in', 'The site asks only for a handle.', 5, 3],
        ['looking-back', 'Looking back', '', 16, 2],
      ],
    );
    assert.deepEqual(scenarios[0].steps[0], {
      name: 'The card',
      what: 'One box for the handle.',
      file: 'ui-17-tour.html',
      tag: 'qsignpage',
      spec: { text: '§ 1 item 2', section: '1', item: 2 },
      picture: 'sign-in-page',
      standing: 'built',
      line: 12,
    });
    assert.deepEqual(
      scenarios[0].steps.map((step) => [step.file, step.tag, step.picture, step.standing]),
      [
        ['ui-17-tour.html', 'qsignpage', 'sign-in-page', 'built'],
        [null, null, null, 'built'],
        ['ui-04-layout-d.html', null, null, 'planned'],
      ],
    );
    assert.equal(scenarios[1].steps[1].spec, null);
  });

  test('a cell it cannot read is reported, and the step is kept', () => {
    const { scenarios, warnings } = parseScenarios(
      sample.replace('`ui-17-tour.html#qsignpage` | § 1 item 2 | `sign-in-page`', 'mockup 17 | item 2 | done'),
    );
    assert.equal(scenarios[0].steps.length, 3);
    assert.equal(warnings.length, 3);
    assert.match(warnings[0], /^Line 12, "The card": the Drawing cell/);
    assert.match(warnings[1], /the Spec cell/);
    assert.match(warnings[2], /the Picture cell/);
  });

  test('says so when there is no scenario, or a table has other columns', () => {
    assert.throws(() => parseScenarios('# Scenarios\n\nNone yet.\n'), ReadProblem);
    assert.throws(() => parseScenarios(sample.replace('| Spec | Picture |', '| Picture |')), ReadProblem);
  });

  test('a step is held to the catalog: its mockup, that mockup\'s standing, and its spec item', () => {
    const catalog = parseCatalog(
      [
        '## 1. Screens',
        '',
        '**2. Sign-in — ruled.**',
        '',
        '## 7. The page',
        '',
        '**1. Home — ruled.**',
        '',
        '## Appendix B. Drawings',
        '',
        '| Mockup | What it holds | What stands |',
        '|---|---|---|',
        '| `ui-04-layout-d.html` | layout D | current |',
        '| `ui-14-picture.html` | the picture | replaced by `ui-17` |',
        '| `ui-17-tour.html` | the tour | current |',
      ].join('\n'),
    );
    assert.equal(mockupRow(catalog, 'ui-17-tour.html').standing, 'current');
    assert.deepEqual(checkScenarios(parseScenarios(sample), catalog), {
      problems: [
        '"Looking back", step "The old picture" (line 20) cites § 1 item 9, which the spec does not have.',
        '"Looking back", step "A lost drawing" (line 21) names mockups/ui-55-gone.html, which the catalog does not hold.',
      ],
      cautions: ['"Looking back", step "The old picture" (line 20) uses mockups/ui-14-picture.html, which the catalog marks replaced.'],
    });
  });

  test('the real scenarios read cleanly and every step stands up against the real catalog', async () => {
    const scenarios = parseScenarios(await realNote('scenarios'));
    assert.deepEqual(scenarios.warnings, []);
    assert.ok(scenarios.scenarios.every((each) => each.about && each.steps.length > 0));
    const { problems } = checkScenarios(scenarios, parseCatalog(await realNote('catalog')));
    assert.deepEqual(problems, []);
  });

  const taken = (file, at = '2026-12-27T10:00:00.000Z') => ({ file, at, commit: 'abc', changed: false });
  const shotsWith = (narrow) =>
    parseShots(
      JSON.stringify({
        pictures: { 'sign-in-page': { shows: 'The card.', wide: taken('sign-in-page-wide.png'), narrow } },
      }),
    );

  test('a step shows its picture, and stays built when both sizes were taken', () => {
    const read = parseScenarios(sample);
    const shots = shotsWith(taken('sign-in-page-narrow.png', '2026-12-27T11:00:00.000Z'));
    assert.deepEqual(addPictures(read, shots), []);
    const [card, atServer] = read.scenarios[0].steps;
    assert.equal(card.standing, 'built');
    assert.equal(card.shown.wide.file, 'sign-in-page-wide.png');
    assert.deepEqual([atServer.standing, atServer.shown], ['built', undefined]);
    assert.equal(shots.latest.at, '2026-12-27T11:00:00.000Z');
  });

  test('a step whose picture failed, or is not on the website\'s list, is not confirmed', () => {
    const failed = parseScenarios(sample);
    const problem = { problem: 'the card never came', at: '2026-12-27T10:00:00.000Z', commit: 'abc', changed: false };
    assert.deepEqual(addPictures(failed, shotsWith(problem)), [
      '"Signing in", step "The card" (line 12): "sign-in-page" could not be taken (narrow): the card never came.',
    ]);
    assert.equal(failed.scenarios[0].steps[0].standing, 'unconfirmed');

    const unknown = parseScenarios(sample.replace('`sign-in-page`', '`sign-in`'));
    assert.match(addPictures(unknown, shotsWith(taken('x.png')))[0], /the website's list of pictures has no "sign-in"/);
  });

  test('before any pictures are taken, a step\'s own word stands', async () => {
    const read = parseScenarios(sample);
    assert.deepEqual(addPictures(read, await readShots('/no/such/folder')), []);
    assert.equal(read.scenarios[0].steps[0].standing, 'built');
    assert.throws(() => parseShots('{}'), ReadProblem);
  });

  test('the real scenarios name only pictures the website could take', async (t) => {
    const website = findWebsiteRepo();
    const shots = website && (await readShots(website));
    if (!shots?.taken) return t.skip('no pictures have been taken on this machine');
    const read = parseScenarios(await realNote('scenarios'));
    assert.deepEqual(addPictures(read, shots), []);
    const named = new Set(read.scenarios.flatMap((each) => each.steps.map((step) => step.picture)));
    assert.deepEqual(Object.keys(shots.pictures).filter((name) => !named.has(name)), [], 'pictures no step names');
  });
});
