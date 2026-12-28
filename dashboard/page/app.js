// The dashboard's page. It asks the local server what the notes say right now and draws
// that. Nothing is kept between reads: every view is drawn again from the latest answer.

import { mockupAddress, mockupFrame } from './frame.js';

const main = document.getElementById('main');
const nav = document.getElementById('nav');
const readAt = document.getElementById('read-at');

/** The server's latest answer, and the same answer as text, to tell when it has changed. */
let latest = null;
let latestText = '';
let lastReadAt = 0;

/** Which rows the triage view shows: 'all', a priority, or 'proposed'. */
let triageShown = 'all';

/** Whether mockups are shown at a phone's width, and how the mockups view is grouped. */
let frameNarrow = false;
let mockupsBy = 'standing';

// ---------------------------------------------------------------------------------------
// Building elements

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (name === 'class') node.className = value;
    else if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
    else node.setAttribute(name, value === true ? '' : value);
  }
  node.append(...children.flat().filter((child) => child != null && child !== false));
  return node;
}

const REPO_PATH =
  /^(README\.md|(?:notes|builder|schema|archive|examples|tasks|scripts|mockups|dashboard)\/[\w./-]+\.\w+)$/;

const INLINE = new RegExp(
  [
    '(?<code>`[^`]+`)',
    '(?<bold>\\*\\*.+?\\*\\*)',
    '(?<link>\\[[^\\]]+\\]\\(https?://[^)\\s]+\\))',
    '(?<url>https?://[^\\s)<>`]*[^\\s)<>`.,;:])',
    '(?<em>(?<![\\w*])\\*[^*\\s](?:[^*]*[^*\\s])?\\*(?![\\w*]))',
    '(?<id>\\b[BF]\\d{1,3}\\b)',
    '(?<entry>\\bentr(?:y|ies) \\d{1,3}\\b)',
  ].join('|'),
  'g',
);

/**
 * A note's text with its markdown drawn: code, bold, emphasis and links. A triage id
 * (F20), a build-log entry ("entry 77") and a file path each become a link to that thing.
 */
function rich(text, { links = true, drawing = null } = {}) {
  const out = document.createDocumentFragment();
  let from = 0;
  for (const match of text.matchAll(INLINE)) {
    if (drawing) Object.assign(drawing, { text, at: match.index });
    out.append(text.slice(from, match.index), drawToken(match.groups, links, drawing));
    from = match.index + match[0].length;
  }
  out.append(text.slice(from));
  return out;
}

/**
 * The same for text out of the mockup catalog, where a tag such as `#s9` means a screen of
 * the mockup named just before it: each tag becomes a link that opens that mockup at that
 * screen. An ending such as `-back` is added to the tag before it, but only within the same
 * clause, since further on it may belong to some other tag. `file` is the mockup the text
 * is about before it names another.
 */
const richDrawing = (text, file) => rich(text, { drawing: { file, tag: null } });

/** The same, with no links in it, for text that already sits inside a link or a row's opener. */
const plain = (text) => rich(text, { links: false });

function drawToken({ code, bold, link, url, em, id, entry }, links, drawing) {
  if (code) {
    const inner = code.slice(1, -1);
    const shown = el('code', {}, inner);
    if (!links) return shown;
    const mockup = mockupNamed(inner);
    if (mockup) {
      if (drawing) Object.assign(drawing, { file: mockup, tag: null, tagIn: null });
      return el('a', { href: mockupHref(mockup) }, shown);
    }
    if (drawing?.file && /^#[A-Za-z0-9-]+$/.test(inner)) {
      Object.assign(drawing, { tag: inner.slice(1), tagIn: drawing.text, tagEnd: drawing.at + code.length });
      return el('a', { href: mockupHref(drawing.file, drawing.tag) }, shown);
    }
    if (drawing?.tag && /^-[a-z0-9-]+$/.test(inner)) {
      const sameClause = drawing.tagIn === drawing.text && !/[;.]/.test(drawing.text.slice(drawing.tagEnd, drawing.at));
      if (sameClause) return el('a', { href: mockupHref(drawing.file, drawing.tag + inner) }, shown);
    }
    return REPO_PATH.test(inner) ? el('a', { href: sourceHref(inner) }, shown) : shown;
  }
  if (bold) return el('strong', {}, rich(bold.slice(2, -2), { links, drawing }));
  if (em) return el('em', {}, rich(em.slice(1, -1), { links, drawing }));
  if (link) {
    const [, words, href] = /^\[(.+)\]\((.+)\)$/.exec(link);
    return links ? el('a', { href, target: '_blank', rel: 'noopener' }, words) : words;
  }
  if (!links) return url ?? id ?? entry;
  if (url) return el('a', { href: url, target: '_blank', rel: 'noopener' }, url);
  if (id) return triageRow(id) ? el('a', { href: `#/triage/${id}` }, id) : id;
  const number = Number(/\d+/.exec(entry)[0]);
  return logEntry(number) ? el('a', { href: `#/log/${number}` }, entry) : entry;
}

const sourceHref = (file, line) => `#/source/design/${file}${line ? `:${line}` : ''}`;

// The mockup catalog, read from the spec's Appendix B.

const catalog = () => (latest.parts.catalog.ok ? latest.parts.catalog.data : null);
const catalogRow = (file) => catalog()?.mockups.find((row) => row.files.includes(file));
const mockupHref = (file, tag) => `#/mockups/${file}${tag ? `/${tag}` : ''}`;

/** The mockup a name stands for: its file name, with or without `mockups/`, or the short `ui-17`. */
function mockupNamed(name) {
  const files = catalog()?.mockups.flatMap((row) => row.files) ?? [];
  const bare = name.replace(/^mockups\//, '');
  if (files.includes(bare)) return bare;
  return /^ui-\d\d$/.test(bare) ? (files.find((file) => file.startsWith(`${bare}-`)) ?? null) : null;
}

/** A link to the place in the spec that rules something: "§ 7 item 17". */
function specLink(spec) {
  const line = spec.section && catalog()?.items[spec.section]?.[spec.item];
  return line ? el('a', { class: 'src', href: sourceHref('builder/ui-spec.md', line) }, spec.text) : el('span', { class: 'src' }, spec.text);
}

const STANDING_WORDS = { current: 'Current', replaced: 'Replaced', rejected: 'Rejected' };

function standingChip(row) {
  if (!row?.standing) return chip('Standing not read', 'unknown');
  return chip(row.inPart ? 'Current in part' : STANDING_WORDS[row.standing], `m-${row.standing}`);
}

/** Where a step stands: `unconfirmed` is one whose picture of the site could not be taken. */
const STEP_WORDS = { built: 'Built', planned: 'Planned', unconfirmed: 'Not confirmed' };
const stepWords = (step) => STEP_WORDS[step.standing] ?? 'Not marked';
const stepKind = (step) => step.standing ?? 'unknown';
const stepChip = (step) => chip(stepWords(step), stepKind(step));

/** A small link to the place in a note that something was read from. */
const sourceLink = (file, line, words = line ? `${file}, line ${line}` : file) =>
  el('a', { class: 'src', href: sourceHref(file, line) }, words);

const triageRows = () =>
  latest.parts.triage.ok ? latest.parts.triage.data.sections.flatMap((each) => each.rows) : [];
const triageRow = (id) => triageRows().find((row) => row.id === id);
const logEntry = (number) =>
  latest.parts.buildLog.ok &&
  latest.parts.buildLog.data.entries.find((entry) => entry.number === number);

/** "today", "yesterday" or "5 days ago", for a date written 2026-12-18. */
function ago(date) {
  const [year, month, day] = date.split('-').map(Number);
  const now = new Date();
  const days = Math.round(
    (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(year, month - 1, day)) /
      86_400_000,
  );
  if (days <= 0) return 'today';
  return days === 1 ? 'yesterday' : `${days} days ago`;
}

/** The day of a moment written in full, on this machine's clock: 2026-12-18. */
function localDate(moment) {
  const at = new Date(moment);
  return [at.getFullYear(), at.getMonth() + 1, at.getDate()].map((part) => String(part).padStart(2, '0')).join('-');
}

const dated = (date) => el('time', { datetime: date, title: date }, `${date} (${ago(date)})`);

const count = (number, one, many = `${one}s`) => `${number} ${number === 1 ? one : many}`;

function chip(words, kind) {
  return el('span', { class: `chip ${kind ?? ''}` }, words);
}

function priorityChip(row) {
  if (!row.priority) return chip(row.priorityText, 'unknown');
  const words = row.priority === 'back burner' ? 'Back burner' : `Priority ${row.priority}`;
  return chip(row.proposed ? `${words}, proposed` : words, `p${row.priority[0]}${row.proposed ? ' proposed' : ''}`);
}

/** What a part shows when its note could not be read. */
const problem = (part) =>
  el(
    'p',
    { class: 'problem', role: 'alert' },
    `Could not read ${part.file ?? 'this'}: ${part.problem}.`,
  );

/** Notes on lines a reader had to skip, shown above the part they belong to. */
const warnings = (list) =>
  list.length > 0 &&
  el('ul', { class: 'problem' }, list.map((warning) => el('li', {}, warning)));

/** One titled box. `draw` gets the part's data; a part that failed shows why instead. */
function card(title, part, draw, { wide = false, aside = null } = {}) {
  return el(
    'section',
    { class: `card${wide ? ' wide' : ''}` },
    el('header', {}, el('h2', {}, title), aside, part.file && sourceLink(part.file)),
    part.ok ? draw(part.data) : problem(part),
  );
}

// ---------------------------------------------------------------------------------------
// Where things stand

function drawHome() {
  const { status, inFlight, triage, buildLog, roadmap } = latest.parts;
  return el(
    'div',
    { class: 'home' },
    card('Current status', status, drawStatus, {
      wide: true,
      aside: status.ok && status.data.updated && el('span', { class: 'when' }, 'updated ', dated(status.data.updated)),
    }),
    drawPipeline(),
    card('In flight', inFlight, drawInFlight, {
      aside: inFlight.ok && el('span', { class: 'when' }, 'as of ', dated(inFlight.data.date)),
    }),
    el(
      'div',
      { class: 'column' },
      card('Priority 1', triage, () =>
        drawShortRows(
          triageRows().filter((row) => row.priority === '1' && !row.proposed),
          'No row has priority 1.',
        ),
      ),
      card('Priorities proposed, waiting for your ruling', triage, () =>
        drawShortRows(
          triageRows().filter((row) => row.proposed),
          'No proposed priority is waiting.',
        ),
      ),
    ),
    card('Latest design calls', buildLog, drawLatestCalls),
    el(
      'div',
      { class: 'column' },
      card('Triage at a glance', triage, drawTriageCounts),
      card('Roadmap at a glance', roadmap, drawRoadmapCounts),
    ),
    card('Scenarios: how much of each walk is built', latest.parts.scenarios, drawWalkRows, { wide: true }),
  );
}

function drawWalkRows({ scenarios }) {
  return el(
    'ul',
    { class: 'rows' },
    scenarios.map((scenario) =>
      el(
        'li',
        {},
        el(
          'a',
          { class: 'row', href: `#/scenarios/${scenario.id}/1` },
          el('span', { class: 'title' }, scenario.title),
          builtMeter(scenario),
        ),
      ),
    ),
  );
}

/** One small square per step, filled where the website has the step. */
function builtMeter(scenario) {
  const built = scenario.steps.filter((step) => step.standing === 'built').length;
  return el(
    'span',
    { class: 'meter', role: 'img', 'aria-label': `${built} of ${count(scenario.steps.length, 'step')} built` },
    scenario.steps.map((step) => el('i', { class: stepKind(step) })),
    el('span', { class: 'n' }, ` ${built} of ${scenario.steps.length} built`),
  );
}

function drawStatus({ paragraphs }) {
  const [[next, ...rest], ...others] = paragraphs;
  return el(
    'div',
    { class: 'status' },
    el('p', { class: 'next' }, rich(next)),
    rest.length > 0 && el('ul', {}, rest.map((statement) => el('li', {}, rich(statement)))),
    others.map((statements) => el('p', { class: 'rest' }, rich(statements.join(' ')))),
  );
}

function drawInFlight({ items }) {
  return el(
    'ul',
    { class: 'rows' },
    items.map((item) => {
      const label = item.id ? item.label.replace(new RegExp(`^${item.id},\\s*`), '') : item.label;
      const head = [
        item.id && el('a', { class: 'id', href: `#/triage/${item.id}` }, item.id),
        el('span', { class: 'title' }, plain(label.charAt(0).toUpperCase() + label.slice(1))),
      ];
      if (!item.body && item.points.length === 0) return el('li', {}, el('div', { class: 'row' }, head));
      return el(
        'li',
        {},
        el(
          'details',
          {},
          el('summary', { class: 'row' }, head),
          el(
            'div',
            { class: 'detail' },
            item.body && el('p', {}, rich(item.body)),
            item.points.length > 0 && el('ul', {}, item.points.map((point) => el('li', {}, rich(point)))),
          ),
        ),
      );
    }),
  );
}

function drawShortRows(rows, none) {
  if (rows.length === 0) return el('p', { class: 'none' }, none);
  return el(
    'ul',
    { class: 'rows' },
    rows.map((row) =>
      el(
        'li',
        {},
        el(
          'a',
          { class: 'row', href: `#/triage/${row.id}` },
          el('span', { class: 'id' }, row.id),
          el('span', { class: 'title' }, plain(row.title)),
          row.state !== 'open' && chip(row.state === 'done' ? 'Done' : 'See status', row.state),
        ),
      ),
    ),
  );
}

function drawLatestCalls({ entries }) {
  return el(
    'div',
    {},
    el(
      'ul',
      { class: 'rows' },
      entries
        .slice(-6)
        .reverse()
        .map((entry) =>
          el(
            'li',
            {},
            el(
              'a',
              { class: 'row', href: `#/log/${entry.number}` },
              el('span', { class: 'id' }, String(entry.number)),
              el('span', { class: 'title' }, plain(entry.title)),
              el('time', { class: 'when', datetime: entry.date }, entry.date),
            ),
          ),
        ),
    ),
    el('p', { class: 'onward' }, el('a', { href: '#/log' }, `All ${entries.length} entries`)),
  );
}

/** One bar cut into parts, with what each part counts written under it. */
function shareBar(parts, label) {
  const shown = parts.filter((part) => part.count > 0);
  const total = shown.reduce((sum, part) => sum + part.count, 0);
  return el(
    'div',
    { class: 'share' },
    el(
      'div',
      { class: 'bar', role: 'img', 'aria-label': `${label}: ${shown.map((part) => `${part.count} ${part.words}`).join(', ')}` },
      shown.map((part) => el('span', { class: part.kind, style: `flex: ${part.count}` })),
    ),
    el(
      'ul',
      { class: 'key' },
      shown.map((part) =>
        el('li', {}, el('span', { class: `dot ${part.kind}` }), el('b', {}, String(part.count)), ` ${part.words}`),
      ),
    ),
    el('p', { class: 'onward' }, el('a', { href: label === 'Triage' ? '#/triage' : '#/roadmap' }, `All ${total}`)),
  );
}

function drawTriageCounts() {
  const rows = triageRows();
  const settled = (priority) => rows.filter((row) => row.priority === priority && !row.proposed).length;
  return shareBar(
    [
      { count: settled('1'), words: 'priority 1', kind: 'p1' },
      { count: settled('2'), words: 'priority 2', kind: 'p2' },
      { count: settled('3'), words: 'priority 3', kind: 'p3' },
      { count: settled('back burner'), words: 'back burner', kind: 'pb' },
      { count: rows.filter((row) => row.proposed).length, words: 'proposed', kind: 'proposed' },
    ],
    'Triage',
  );
}

const ROADMAP_STATUSES = ['active', 'exploring', 'idea', 'standing ledger', 'done', 'dropped'];
const statusKind = (status) => `s-${status.replace(/\W+/g, '-')}`;

function drawRoadmapCounts({ items }) {
  const withStatus = items.filter((item) => item.status);
  const known = ROADMAP_STATUSES.map((status) => ({
    count: withStatus.filter((item) => item.status === status).length,
    words: status,
    kind: statusKind(status),
  }));
  const other = withStatus.filter((item) => !ROADMAP_STATUSES.includes(item.status)).length;
  return shareBar([...known, { count: other, words: 'other', kind: 's-other' }], 'Roadmap');
}

// The website's path to the live site, drawn as four stops.

function drawPipeline() {
  const { website, design } = latest.parts;
  return el(
    'section',
    { class: 'card wide' },
    el('header', {}, el('h2', {}, 'The website: what is live and what is waiting')),
    website.ok ? drawStops(website.data) : problem({ ...website, file: 'the website repo' }),
    el('h3', {}, 'This design repo'),
    design.ok ? drawRepoLine(design.data) : problem({ ...design, file: 'this repo' }),
  );
}

function drawStops(site) {
  const behind = site.behindGitHub && (site.behindGitHub.staging || site.behindGitHub.main);
  return el(
    'div',
    {},
    behind &&
      el(
        'p',
        { class: 'problem' },
        'GitHub has commits this copy has not fetched, so the stops below are behind. Run ',
        el('code', {}, 'git fetch'),
        ' in the website repo.',
      ),
    el(
      'ol',
      { class: 'stops' },
      stop('On this machine', `branch ${site.branch}`, [
        site.uncommitted === 0 ? 'Everything is committed.' : `${count(site.uncommitted, 'file')} not committed.`,
        site.unpushed === null
          ? null
          : site.unpushed === 0
            ? 'Nothing waits to be pushed.'
            : `${count(site.unpushed, 'commit')} not pushed.`,
      ]),
      stop('Staging', 'staging.starting.place', [commitLine(site.staging), waitingList(site.waiting)]),
      stop('Browser tests', 'on GitHub', [testsLine(site.tests)], testsKind(site.tests)),
      stop('Live', 'starting.place', [commitLine(site.live)]),
    ),
  );
}

function stop(name, where, lines, kind = '') {
  return el(
    'li',
    { class: `stop ${kind}` },
    el('h3', {}, name),
    el('p', { class: 'where' }, where),
    lines.filter(Boolean).map((line) => (typeof line === 'string' ? el('p', {}, line) : line)),
  );
}

const commitLine = (commit) =>
  commit
    ? el('p', {}, el('span', { class: 'subject' }, commit.subject), ' ', el('span', { class: 'when' }, dated(commit.date)))
    : el('p', { class: 'none' }, 'No such branch in this copy.');

function waitingList(waiting) {
  if (waiting.length === 0) return el('p', { class: 'calm' }, 'Nothing is waiting to go live.');
  return el(
    'details',
    { class: 'waiting' },
    el('summary', {}, `${count(waiting.length, 'commit')} waiting to go live`),
    el('ul', {}, waiting.map((commit) => el('li', {}, commit.subject, ' ', el('span', { class: 'when' }, commit.date)))),
  );
}

const testsKind = (tests) =>
  !tests || tests.status !== 'completed' ? '' : tests.conclusion === 'success' ? 'good' : 'bad';

function testsLine(tests) {
  if (!tests) return el('p', { class: 'none' }, 'GitHub could not be asked (is gh installed and signed in?).');
  const outcome =
    tests.status !== 'completed' ? 'Running now' : tests.conclusion === 'success' ? 'Passed' : `Ended: ${tests.conclusion}`;
  return el(
    'p',
    {},
    el('a', { href: tests.url, target: '_blank', rel: 'noopener' }, outcome),
    ' ',
    el('span', { class: 'when' }, dated(tests.date)),
    el('br'),
    tests.onCurrentStaging ? 'This run was of the commit now on staging.' : 'This run was of an older commit than staging has now.',
  );
}

function drawRepoLine(repo) {
  const latestCommit = repo.recent[0];
  return el(
    'p',
    { class: 'repo-line' },
    `On ${repo.branch}. `,
    repo.uncommitted === 0 ? 'Everything is committed. ' : `${count(repo.uncommitted, 'file')} not committed. `,
    repo.unpushed ? `${count(repo.unpushed, 'commit')} not pushed. ` : '',
    latestCommit && ['Latest commit: ', el('span', { class: 'subject' }, latestCommit.subject), ' ', el('span', { class: 'when' }, dated(latestCommit.date))],
  );
}

// ---------------------------------------------------------------------------------------
// Triage

function drawTriage(wantedId) {
  const part = latest.parts.triage;
  const head = viewHead('Triage', 'The one ordered list of what to do next: bugs and features found while using the website.', part.file);
  if (!part.ok) return el('div', {}, head, problem(part));

  const rows = triageRows();
  const wanted = wantedId && triageRow(wantedId);
  if (wanted && !shows(wanted)) triageShown = 'all';

  const choices = [
    ['all', 'All', rows.length],
    ...['1', '2', '3', 'back burner'].map((priority) => [
      priority,
      priority === 'back burner' ? 'Back burner' : `Priority ${priority}`,
      rows.filter((row) => row.priority === priority && !row.proposed).length,
    ]),
    ['proposed', 'Proposed', rows.filter((row) => row.proposed).length],
  ].filter(([key, , number]) => key === 'all' || number > 0);

  return el(
    'div',
    {},
    head,
    warnings(part.data.warnings),
    el(
      'div',
      { class: 'choices', role: 'group', 'aria-label': 'Which rows to show' },
      choices.map(([key, words, number]) =>
        el(
          'button',
          { type: 'button', 'aria-pressed': String(triageShown === key), onclick: () => { triageShown = key; draw(); } },
          `${words} `,
          el('span', { class: 'n' }, String(number)),
        ),
      ),
    ),
    part.data.sections.map((section) => {
      const shown = section.rows.filter(shows);
      return el(
        'section',
        { class: 'group' },
        el('h2', {}, section.title, ' ', el('span', { class: 'n' }, `${shown.length} of ${section.rows.length}`)),
        shown.length === 0
          ? el('p', { class: 'none' }, 'No row here fits what is chosen above.')
          : el('ul', { class: 'items' }, shown.map((row) => drawTriageRow(row, part.file, row === wanted))),
        section.notes.map((note) => el('p', { class: 'note' }, rich(note))),
      );
    }),
  );
}

function shows(row) {
  if (triageShown === 'all') return true;
  if (triageShown === 'proposed') return row.proposed;
  return row.priority === triageShown && !row.proposed;
}

function drawTriageRow(row, file, wanted) {
  return el(
    'li',
    {},
    el(
      'details',
      { id: `row-${row.id}`, open: wanted, 'data-wanted': wanted },
      el(
        'summary',
        { class: 'row' },
        el('span', { class: 'id' }, row.id),
        el('span', { class: 'title' }, plain(row.title)),
        priorityChip(row),
        row.state !== 'open' && chip(row.state === 'done' ? 'Done' : 'See status', row.state),
      ),
      el(
        'div',
        { class: 'detail' },
        el('p', {}, rich(row.description)),
        el('p', {}, el('b', {}, 'Status: '), rich(row.statusText)),
        sourceLink(file, row.line),
      ),
    ),
  );
}

// ---------------------------------------------------------------------------------------
// Roadmap

function drawRoadmap(wantedId) {
  const part = latest.parts.roadmap;
  const head = viewHead('Roadmap', 'Bigger ideas, in no order. What to do next, in order, is the triage list.', part.file);
  if (!part.ok) return el('div', {}, head, problem(part));

  const { items } = part.data;
  return el(
    'div',
    {},
    head,
    warnings(part.data.warnings),
    items
      .filter((item) => !item.parent)
      .map((section) => {
        const children = items.filter((item) => item.parent === section.id);
        return el(
          'section',
          { class: 'group' },
          el('ul', { class: 'items' }, drawRoadmapItem(section, part.file, section.id === wantedId, 'h2')),
          children.length > 0 &&
            el('ul', { class: 'items inner' }, children.map((item) => drawRoadmapItem(item, part.file, item.id === wantedId, 'h3'))),
        );
      }),
  );
}

function drawRoadmapItem(item, file, wanted, heading) {
  return el(
    'li',
    { id: `item-${item.id}`, class: 'idea', 'data-wanted': wanted },
    el(
      'div',
      { class: 'row' },
      el('span', { class: 'id' }, item.id),
      el(heading, { class: 'title' }, rich(item.title)),
      item.status && chip(item.status, statusKind(item.status)),
    ),
    item.note && el('p', { class: 'note' }, rich(item.note)),
    item.blockedOn !== null &&
      el(
        'p',
        { class: item.free ? 'blocked free' : 'blocked' },
        el('b', {}, item.free ? 'Not blocked. ' : 'Blocked on: '),
        rich(item.free ? item.blockedOn.replace(/^nothing\b[.,;:—\s-]*/i, '') : item.blockedOn),
      ),
    sourceLink(file, item.line),
  );
}

// ---------------------------------------------------------------------------------------
// Build log

function drawLog(wantedNumber) {
  const part = latest.parts.buildLog;
  const head = viewHead('Build log', 'Design calls made while building the website, newest first.', part.file);
  if (!part.ok) return el('div', {}, head, problem(part));

  const wanted = Number(wantedNumber) || null;
  const list = el('ol', { class: 'items log', reversed: true });
  const found = el('p', { class: 'n', 'aria-live': 'polite' });
  const entries = [...part.data.entries].reverse();

  const show = (words) => {
    const sought = words.trim().toLowerCase();
    const shown = entries.filter(
      (entry) => !sought || `${entry.number} ${entry.title} ${entry.summary} ${entry.date}`.toLowerCase().includes(sought),
    );
    list.replaceChildren(...shown.map((entry) => drawLogEntry(entry, part.file, entry.number === wanted)));
    found.textContent = sought ? `${count(shown.length, 'entry', 'entries')} of ${entries.length}` : `${entries.length} entries`;
  };
  show('');

  return el(
    'div',
    {},
    head,
    warnings(part.data.warnings),
    el(
      'label',
      { class: 'find' },
      'Find in titles and first paragraphs ',
      el('input', { type: 'search', oninput: (event) => show(event.target.value) }),
    ),
    found,
    list,
  );
}

function drawLogEntry(entry, file, wanted) {
  return el(
    'li',
    { id: `entry-${entry.number}`, class: 'idea', value: String(entry.number), 'data-wanted': wanted },
    el(
      'div',
      { class: 'row' },
      el('span', { class: 'id' }, String(entry.number)),
      el('h2', { class: 'title' }, rich(entry.title)),
      el('span', { class: 'when' }, dated(entry.date)),
    ),
    el('p', { class: 'note' }, rich(entry.summary)),
    sourceLink(file, entry.line, 'Read the whole entry'),
  );
}

// ---------------------------------------------------------------------------------------
// A mockup in a frame, and a picture of the real site, with the switch between a wide screen
// and a phone's width

function widthSwitch() {
  return el(
    'span',
    { class: 'choices', role: 'group', 'aria-label': 'Width of the screen' },
    [
      [false, 'Wide'],
      [true, 'Narrow'],
    ].map(([narrow, words]) =>
      el(
        'button',
        { type: 'button', 'aria-pressed': String(frameNarrow === narrow), onclick: () => { frameNarrow = narrow; draw(); } },
        words,
      ),
    ),
  );
}

/** The drawing with its line of tools; `title` names it where the site's picture is beside it. */
function framed(file, tag, title = null) {
  const note = el('span', { class: 'n' });
  const frame = mockupFrame(file, tag, {
    narrow: frameNarrow,
    onOneWidth: () => (note.textContent = 'This drawing has one width.'),
  });
  const tools = el(
    'div',
    { class: 'frame-tools' },
    title ? el('h3', {}, title) : widthSwitch(),
    note,
    el('a', { class: 'src', href: mockupAddress(file, tag), target: '_blank', rel: 'noopener' }, 'Open the whole mockup in a new tab'),
  );
  return el('div', { class: 'framed' }, tools, frame);
}

/** When a picture was taken and from what, with a word when the website has moved on since. */
function takenLine({ at, commit, changed }) {
  const { website } = latest.parts;
  const moved = website.ok && website.data.recent[0] && website.data.recent[0].hash !== commit;
  return [
    'Taken ',
    dated(localDate(at)),
    ' from ',
    el('code', {}, commit.slice(0, 7)),
    changed && ', with changes not yet committed',
    moved && '. The website has newer commits',
    '.',
  ];
}

/** The real site at a step: its picture, or why there is none. */
function pictured(step) {
  const taken = step.shown?.[frameNarrow ? 'narrow' : 'wide'];
  const address = taken?.file && `/shots/${taken.file}?${encodeURIComponent(taken.at)}`;
  const tools = el(
    'div',
    { class: 'frame-tools' },
    el('h3', {}, 'The site'),
    address && el('span', { class: 'n' }, takenLine(taken)),
    address && el('a', { class: 'src', href: address, target: '_blank', rel: 'noopener' }, 'Open the picture in a new tab'),
  );
  if (address) {
    return el(
      'div',
      { class: 'framed' },
      tools,
      el('div', { class: `frame picture${frameNarrow ? ' narrow' : ''}` }, el('img', { src: address, alt: step.shown.shows })),
    );
  }
  const { shots } = latest.parts;
  const why = !shots.ok
    ? `The pictures could not be read: ${shots.problem}.`
    : !shots.data.taken
      ? ['No pictures of the site have been taken yet. Run ', el('code', {}, 'npm run shots'), ' in the website repo.']
      : taken?.problem
        ? `This picture could not be taken: ${taken.problem}`
        : 'This picture has not been taken.';
  return el('div', { class: 'framed' }, tools, el('div', { class: 'frame none' }, el('p', {}, why)));
}

/** A step's screen: the drawing, the site beside it once it is built, or whichever there is. */
function drawScreens(step) {
  const drawing = step.file && framed(step.file, step.tag, step.picture && 'The drawing');
  if (!step.picture) {
    return drawing || el(
      'div',
      { class: 'frame none' },
      step.standing === 'built' ? 'This screen is not the site’s own, so it has no drawing and no picture.' : 'This step has no drawing.',
    );
  }
  return el(
    'div',
    {},
    el('div', { class: 'frame-tools' }, widthSwitch(), !drawing && el('span', { class: 'n' }, 'This step has no drawing.')),
    el('div', { class: `pair${drawing ? '' : ' alone'}` }, drawing, pictured(step)),
  );
}

/** A card with a small picture on top. Its title is the link, and the whole card takes the click. */
function shot(href, picture, title, ...rest) {
  return el('li', { class: 'shot' }, picture, el('h3', {}, el('a', { href }, title)), rest);
}

// ---------------------------------------------------------------------------------------
// Scenarios

function drawScenarios(rest) {
  const part = latest.parts.scenarios;
  const [id, number] = rest.split('/');
  const scenario = part.ok && part.data.scenarios.find((each) => each.id === id);
  if (scenario && scenario.steps.length > 0) return drawWalk(part, scenario, Number(number) || 1);

  const head = viewHead(
    'Scenarios',
    'Walks through the site, one per thing a person comes to do. Step through one to see the drawing of each screen and, where the website has it, a picture of the real one.',
    part.file,
  );
  if (!part.ok) return el('div', {}, head, problem(part));
  return el(
    'div',
    {},
    head,
    warnings(part.data.warnings),
    part.data.findings && warnings([...part.data.findings.problems, ...part.data.findings.cautions]),
    el(
      'ul',
      { class: 'shots walks' },
      part.data.scenarios.map((each) => {
        const first = each.steps.find((step) => step.file);
        return shot(
          `#/scenarios/${each.id}/1`,
          first ? mockupFrame(first.file, first.tag, { small: true }) : el('div', { class: 'frame small none' }, 'No drawing'),
          each.title,
          el('p', { class: 'note' }, plain(each.about)),
          builtMeter(each),
        );
      }),
    ),
  );
}

const walkHref = (scenario, at) => `#/scenarios/${scenario.id}/${at + 1}`;

function drawWalk(part, scenario, number) {
  const { steps } = scenario;
  const at = Math.min(Math.max(number, 1), steps.length) - 1;
  const step = steps[at];
  const arrow = (to, words, label) =>
    to >= 0 && to < steps.length
      ? el('a', { class: 'arrow', href: walkHref(scenario, to), 'aria-label': `${label}: ${steps[to].name}` }, words)
      : el('span', { class: 'arrow off', 'aria-hidden': 'true' }, words);

  return el(
    'div',
    { class: 'walk', 'data-walk': scenario.id },
    el(
      'header',
      { class: 'walk-head' },
      el('p', { class: 'crumb' }, el('a', { href: '#/scenarios' }, 'Scenarios'), ' / '),
      el('h1', {}, scenario.title),
    ),
    el(
      'nav',
      { class: 'stepper', 'aria-label': 'Steps of this scenario' },
      arrow(at - 1, '‹ Back', 'Back'),
      el(
        'ol',
        { class: 'dots' },
        steps.map((each, index) =>
          el(
            'li',
            {},
            el('a', {
              href: walkHref(scenario, index),
              class: stepKind(each),
              title: `${index + 1}. ${each.name} (${stepWords(each).toLowerCase()})`,
              'aria-label': `Step ${index + 1}: ${each.name}`,
              'aria-current': index === at ? 'step' : null,
            }),
          ),
        ),
      ),
      arrow(at + 1, 'Next ›', 'Next'),
      el('span', { class: 'n' }, `Step ${at + 1} of ${steps.length}. The ← and → keys move too.`),
    ),
    el(
      'section',
      { class: 'step' },
      el(
        'header',
        {},
        el('h2', {}, step.name),
        stepChip(step),
        step.spec && specLink(step.spec),
        step.file && el('a', { class: 'src', href: mockupHref(step.file, step.tag) }, `${step.file}${step.tag ? `#${step.tag}` : ''}`),
        step.file && standingChipIfOld(step.file),
        sourceLink(part.file, step.line, 'this step in the file'),
      ),
      el('p', { class: 'what' }, rich(step.what)),
      drawScreens(step),
    ),
    el(
      'section',
      { class: 'group' },
      el('h2', {}, 'Every step'),
      scenario.about && el('p', { class: 'note about' }, rich(scenario.about)),
      el(
        'ol',
        { class: 'items steps' },
        steps.map((each, index) =>
          el(
            'li',
            {},
            el(
              'a',
              { class: 'row', href: walkHref(scenario, index), 'aria-current': index === at ? 'step' : null },
              el('span', { class: 'id' }, String(index + 1)),
              el('span', { class: 'title' }, el('b', {}, each.name), ' ', el('span', { class: 'note' }, plain(each.what))),
              stepChip(each),
            ),
          ),
        ),
      ),
    ),
  );
}

/** A chip only where a step shows a drawing that the catalog no longer calls current. */
function standingChipIfOld(file) {
  const row = catalogRow(file);
  return row && row.standing !== 'current' ? standingChip(row) : null;
}

/** The scenario and step an address names, or null when it is not a walk. */
function walkAt(hash) {
  const found = /^#\/scenarios\/([^/]+)(?:\/(\d+))?$/.exec(hash);
  return found ? { id: found[1], number: Number(found[2]) || 1 } : null;
}

// ---------------------------------------------------------------------------------------
// Mockups

function drawMockups(rest) {
  const part = latest.parts.catalog;
  const [, file, tag] = /^(.+?\.html)(?:\/(.+))?$/.exec(rest) ?? [];
  if (part.ok && file) return drawMockup(part, file, tag);

  const head = viewHead(
    'Mockups',
    'Every drawing in mockups/, with what the spec says it holds and whether it still stands. Read from Appendix B of the spec.',
    part.file,
  );
  if (!part.ok) return el('div', {}, head, problem(part));
  const groupings = [
    ['standing', 'By what stands'],
    ['screen', 'By the screen drawn'],
  ];
  return el(
    'div',
    {},
    head,
    warnings(part.data.warnings),
    el(
      'div',
      { class: 'choices', role: 'group', 'aria-label': 'How to group the mockups' },
      groupings.map(([key, words]) =>
        el('button', { type: 'button', 'aria-pressed': String(mockupsBy === key), onclick: () => { mockupsBy = key; draw(); } }, words),
      ),
    ),
    mockupsBy === 'standing' ? drawMockupsByStanding(part.data) : drawMockupsByScreen(part.data),
  );
}

function drawMockupsByStanding({ mockups }) {
  const groups = [
    ['current', 'Current', 'Built from. "Current in part" means the spec names some part of the drawing as replaced or rejected.'],
    ['replaced', 'Replaced', 'Kept for the record and not built from. Another drawing carries what was chosen.'],
    ['rejected', 'Rejected', 'Kept as the record of a choice.'],
    [null, 'Standing not read', 'The reader could not tell from the words of "What stands".'],
  ];
  return groups.map(([standing, title, about]) => {
    const rows = mockups.filter((row) => row.standing === standing);
    const shots = rows.flatMap((row) => row.files.map((file) => ({ row, file })));
    return (
      rows.length > 0 &&
      el(
        'section',
        { class: 'group' },
        el('h2', {}, title, ' ', el('span', { class: 'n' }, String(shots.length))),
        el('p', { class: 'note about' }, about),
        el(
          'ul',
          { class: 'shots' },
          shots.map(({ row, file }) =>
            shot(
              mockupHref(file),
              mockupFrame(file, null, { small: true }),
              el('code', {}, file.replace(/\.html$/, '')),
              row.inPart && standingChip(row),
              el('p', { class: 'note clamp' }, plain(row.holds)),
            ),
          ),
        ),
      )
    );
  });
}

function drawMockupsByScreen({ sections, screens }) {
  return ['1', '7'].map((number) => {
    const section = sections.find((each) => each.number === number);
    const rows = screens.filter((screen) => screen.section === number);
    return el(
      'section',
      { class: 'group' },
      el('h2', {}, `§ ${number}. ${section?.title ?? ''} `, el('span', { class: 'n' }, count(rows.length, 'row'))),
      el('ul', { class: 'items' }, rows.map(drawScreenRow)),
    );
  });
}

function drawScreenRow(screen) {
  const file = latest.parts.catalog.file;
  return el(
    'li',
    {},
    el(
      'details',
      {},
      el(
        'summary',
        { class: 'row' },
        el('span', { class: 'id' }, screen.item ? String(screen.item) : '·'),
        el('span', { class: 'title' }, plain(screen.title)),
        el('span', { class: 'n' }, screen.drawings.length === 0 ? 'not drawn' : screen.drawings.map(shortName).join(', ')),
      ),
      el(
        'div',
        { class: 'detail' },
        el('p', {}, el('b', {}, 'Current drawing: '), rich(screen.drawing)),
        screen.where && el('p', {}, el('b', {}, 'Where on the page: '), richDrawing(screen.where, screen.drawings[0] ?? null)),
        screen.replaced && el('p', {}, el('b', {}, 'Replaced: '), rich(screen.replaced)),
        el(
          'p',
          {},
          screen.specLine && sourceLink(file, screen.specLine, `§ ${screen.section} item ${screen.item} in the spec`),
          screen.specLine && ' · ',
          sourceLink(file, screen.line, 'this row in Appendix B'),
        ),
      ),
    ),
  );
}

/** `ui-17` for `ui-17-tour-owner-header.html`; a look keeps its own name. */
const shortName = (file) => /^ui-\d\d/.exec(file)?.[0] ?? file.replace(/^looks\/|\.html$/g, '');

function drawMockup(part, file, tag) {
  const row = catalogRow(file);
  const head = el(
    'header',
    { class: 'walk-head' },
    el('p', { class: 'crumb' }, el('a', { href: '#/mockups' }, 'Mockups'), ' / '),
    el('h1', {}, el('code', {}, file), tag && el('span', { class: 'n' }, ` at #${tag}`)),
  );
  if (!row) return el('div', {}, head, problem({ file, problem: 'the catalog has no row for this mockup' }));

  const screens = part.data.screens.filter((screen) => screen.drawings.includes(file));
  const steps = latest.parts.scenarios.ok
    ? latest.parts.scenarios.data.scenarios.flatMap((scenario) =>
        scenario.steps.map((step, at) => ({ scenario, step, at })).filter(({ step }) => step.file === file),
      )
    : [];
  return el(
    'div',
    { class: 'walk' },
    head,
    el(
      'section',
      { class: 'step' },
      el(
        'header',
        {},
        standingChip(row),
        tag && el('a', { class: 'src', href: mockupHref(file) }, 'Show it as it first opens'),
        sourceLink(part.file, row.line, 'its row in Appendix B'),
      ),
      framed(file, tag),
    ),
    el(
      'section',
      { class: 'group facts' },
      el('h2', {}, 'What it holds'),
      el('p', {}, richDrawing(row.holds, file)),
      el('h2', {}, 'What stands'),
      el('p', {}, richDrawing(row.stands, file)),
    ),
    screens.length > 0 &&
      el(
        'section',
        { class: 'group' },
        el('h2', {}, 'Screens it draws ', el('span', { class: 'n' }, String(screens.length))),
        el('ul', { class: 'items' }, screens.map(drawScreenRow)),
      ),
    steps.length > 0 &&
      el(
        'section',
        { class: 'group' },
        el('h2', {}, 'Scenario steps that show it ', el('span', { class: 'n' }, String(steps.length))),
        el(
          'ul',
          { class: 'items' },
          steps.map(({ scenario, step, at }) =>
            el(
              'li',
              {},
              el(
                'a',
                { class: 'row', href: walkHref(scenario, at) },
                el('span', { class: 'id' }, String(at + 1)),
                el('span', { class: 'title' }, el('b', {}, step.name), ' ', el('span', { class: 'note' }, scenario.title)),
                step.tag && el('code', {}, `#${step.tag}`),
              ),
            ),
          ),
        ),
      ),
  );
}

// ---------------------------------------------------------------------------------------
// One file, shown as text with a line picked out

const WINDOW = 400; // lines shown each side of the wanted line in a long file

function drawSource(rest) {
  const [repo, ...pathParts] = rest.split('/');
  const [, file, lineText] = /^(.*?)(?::(\d+))?$/.exec(pathParts.join('/'));
  const wanted = Number(lineText) || null;
  const body = el('div', {}, el('p', { class: 'none' }, 'Reading…'));

  fetch(`/api/source?repo=${encodeURIComponent(repo)}&file=${encodeURIComponent(file)}`)
    .then((response) => response.json())
    .then((answer) => {
      if (answer.problem) return body.replaceChildren(problem({ file, problem: answer.problem }));
      const lines = answer.text.split('\n');
      const showLines = (all) => {
        const windowed = !all && wanted && lines.length > WINDOW * 4;
        const first = windowed ? Math.max(1, wanted - WINDOW) : 1;
        const last = windowed ? Math.min(lines.length, wanted + WINDOW) : lines.length;
        body.replaceChildren(
          windowed &&
            el(
              'p',
              { class: 'n' },
              `Showing lines ${first} to ${last} of ${lines.length}. `,
              el('button', { type: 'button', onclick: () => showLines(true) }, 'Show the whole file'),
            ),
          el(
            'ol',
            { class: 'source', start: String(first) },
            lines.slice(first - 1, last).map((line, at) =>
              el('li', { value: String(first + at), 'data-wanted': first + at === wanted }, line || ' '),
            ),
          ),
        );
        scrollToWanted();
      };
      showLines(false);
    })
    .catch((error) => body.replaceChildren(problem({ file, problem: error.message })));

  return el('div', {}, viewHead(file, wanted ? `Line ${wanted} is marked.` : 'The file as it is on disk.'), body);
}

// ---------------------------------------------------------------------------------------
// Moving between views

const VIEWS = [
  { name: '', label: 'Where things stand', draw: drawHome },
  { name: 'triage', label: 'Triage', draw: drawTriage },
  { name: 'roadmap', label: 'Roadmap', draw: drawRoadmap },
  { name: 'log', label: 'Build log', draw: drawLog },
  { name: 'scenarios', label: 'Scenarios', draw: drawScenarios },
  { name: 'mockups', label: 'Mockups', draw: drawMockups },
];
const SOURCE_VIEW = { name: 'source', label: 'File', draw: drawSource };

function viewHead(title, about, file) {
  return el('header', { class: 'view-head' }, el('h1', {}, title), el('p', {}, about, file && ' ', file && sourceLink(file)));
}

function route() {
  const [name, ...rest] = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
  const view = name === 'source' ? SOURCE_VIEW : VIEWS.find((each) => each.name === name) ?? VIEWS[0];
  return { view, rest: rest.join('/') };
}

function scrollToWanted() {
  main.querySelector('[data-wanted]')?.scrollIntoView({ block: 'center' });
}

function draw() {
  if (!latest) return;
  const { view, rest } = route();
  nav.replaceChildren(
    ...VIEWS.map((each) =>
      el('a', { href: `#/${each.name}`, 'aria-current': each === view ? 'page' : null }, each.label),
    ),
  );
  document.title = `${view.label} · Project dashboard`;
  main.replaceChildren(view.draw(rest));
}

async function read() {
  try {
    const response = await fetch('/api/data');
    const answer = await response.json();
    const { readAt: at, ...rest } = answer;
    const text = JSON.stringify(rest);
    lastReadAt = Date.now();
    readAt.textContent = `Read at ${new Date(at).toLocaleTimeString()}`;
    if (text === latestText) return;
    const first = latest === null;
    latest = answer;
    latestText = text;
    draw();
    if (first) scrollToWanted();
  } catch (error) {
    readAt.textContent = 'The local server is not answering.';
    if (!latest) main.replaceChildren(problem({ file: 'the dashboard', problem: error.message }));
  }
}

window.addEventListener('hashchange', (event) => {
  draw();
  // Stepping through one scenario keeps the page where it is, so the drawing stays in view.
  const from = walkAt(new URL(event.oldURL).hash);
  const to = walkAt(location.hash);
  const sameWalk = from && to && from.id === to.id;
  if (main.querySelector('[data-wanted]')) scrollToWanted();
  else if (!sameWalk) window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
});

// The arrow keys step through a scenario, as they do in the site's own tours.
document.addEventListener('keydown', (event) => {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  const walk = walkAt(location.hash);
  if (!step || !walk || event.metaKey || event.ctrlKey || event.altKey || event.target.closest?.('input, textarea, select')) return;
  const scenario = latest?.parts.scenarios.ok && latest.parts.scenarios.data.scenarios.find((each) => each.id === walk.id);
  const next = walk.number + step;
  if (!scenario || next < 1 || next > scenario.steps.length) return;
  event.preventDefault();
  location.hash = walkHref(scenario, next - 1);
});

// Coming back to the page reads the notes again, so it never shows an old answer for long.
window.addEventListener('focus', () => {
  if (Date.now() - lastReadAt > 5000) read();
});

document.getElementById('read-again').addEventListener('click', read);

read();
