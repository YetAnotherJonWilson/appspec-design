// "How it's built": the website's own write-up (`docs/architecture.md` in the website repo) with
// its diagrams drawn. Each box and each file named opens that file, and the parts that work in
// flight touches are marked. Two installed packages do the drawing, one for the text and one for
// the diagrams; they load the first time this view opens, so the other views do without them.

import { el, problem, sourceHref, viewHead, warnings } from './elements.js';

const SVG = 'http://www.w3.org/2000/svg';

/** A file or folder of the website repo, as the write-up's own check (`npm run check:docs`) reads one. */
const PATH = /^(?:[\w.-]+\/)+(?:[\w.-]+)?$|^[\w-]+\.(?:html|json|jsonc|md|mjs|ts)$/;

/** Which work is marked: 'all', 'none', or one item's place in the list. */
let chosen = 'all';

/** The write-up as last drawn, kept while its text and the page's colors stay the same. */
let kept = { key: null, article: null };

let packages = null;

function loadPackages() {
  packages ??= Promise.all([
    import('/packages/marked/marked.esm.js'),
    import('/packages/mermaid/mermaid.esm.min.mjs'),
    document.fonts.load('15px "Inter Tight"'), // the boxes are sized to their words
  ]).then(([{ Marked }, { default: mermaid }]) => ({ Marked, mermaid }));
  packages.catch(() => (packages = null)); // a later visit tries again
  return packages;
}

// ---------------------------------------------------------------------------------------
// The view

export function siteView({ site, inFlight }, section, redraw) {
  const head = viewHead(
    'How it’s built',
    'The website’s own description of its code, read from the website repo. A box or a file’s name opens that file.',
    site.file,
    'website',
  );
  if (!site.ok) return el('div', {}, head, problem(site));

  const work = inFlight.ok ? inFlight.data.items.filter((item) => item.touches.length > 0) : [];
  if (typeof chosen === 'number' && !work[chosen]) chosen = 'all';
  const place = el('div', { class: 'write-up-place' });
  drawInto(place, site.data.body, work, section);
  return el('div', {}, head, warnings(site.data.warnings), workPanel(work, inFlight, redraw), place);
}

async function drawInto(place, text, work, section) {
  const colors = pageColors();
  const key = JSON.stringify([text, colors]);
  const show = (article) => {
    place.replaceChildren(contents(article), article);
    markWork(article, work);
  };
  // Shown at once when nothing changed, so reading on is not interrupted.
  if (kept.key === key) queueMicrotask(() => show(kept.article));
  else {
    place.replaceChildren(el('p', { class: 'none' }, 'Drawing…'));
    try {
      kept = { key, article: await drawWriteUp(text, colors) };
    } catch (error) {
      place.replaceChildren(
        el(
          'p',
          { class: 'problem', role: 'alert' },
          'The write-up could not be drawn. If the dashboard’s packages are not installed, run ',
          el('code', {}, 'npm install'),
          ' in ',
          el('code', {}, 'dashboard/'),
          `, then load this page again. (${error.message})`,
        ),
      );
      return;
    }
    if (!place.isConnected) return;
    show(kept.article);
  }
  if (section) kept.article.querySelector(`#${CSS.escape(section)}`)?.scrollIntoView();
}

/** The colors the diagrams are drawn in, as the page has them now. */
function pageColors() {
  const style = getComputedStyle(document.documentElement);
  const names = ['paper', 'card', 'tint', 'ink', 'ink-2', 'rule'];
  return Object.fromEntries(names.map((name) => [name, style.getPropertyValue(`--${name}`).trim()]));
}

// ---------------------------------------------------------------------------------------
// The write-up

async function drawWriteUp(text, colors) {
  const { Marked, mermaid } = await loadPackages();
  const escaped = (html) => html.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  // Tags written into the text are shown as text, never run.
  const reader = new Marked({ renderer: { html: (token) => escaped(token.text) } });
  const article = el('article', { class: 'write-up' });
  article.innerHTML = reader.parse(text);

  for (const heading of article.querySelectorAll('h2, h3')) heading.id = slug(heading.textContent);
  for (const link of article.querySelectorAll('a[href^="http"]')) Object.assign(link, { target: '_blank', rel: 'noopener' });
  for (const table of article.querySelectorAll('table')) {
    const scroller = el('div', { class: 'table' });
    table.replaceWith(scroller);
    scroller.append(table);
  }
  for (const code of article.querySelectorAll('code')) {
    const path = code.textContent;
    if (code.closest('pre, a') || !PATH.test(path)) continue;
    const named = canOpen(path) ? el('a', { href: sourceHref(path, null, 'website') }) : el('span');
    named.dataset.path = path;
    code.replaceWith(named);
    named.append(code);
  }

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'base',
    fontFamily: '"Inter Tight", "Helvetica Neue", Arial, sans-serif',
    themeVariables: {
      fontSize: '14px',
      background: colors.card,
      primaryColor: colors.paper,
      primaryTextColor: colors.ink,
      primaryBorderColor: colors['ink-2'],
      lineColor: colors['ink-2'],
      textColor: colors.ink,
      clusterBkg: colors.tint,
      clusterBorder: colors.rule,
      edgeLabelBackground: colors.card,
    },
    flowchart: { useMaxWidth: false, htmlLabels: true, wrappingWidth: 320, rankSpacing: 36, nodeSpacing: 30, padding: 10 },
  });
  let number = 0;
  for (const code of article.querySelectorAll('pre > code.language-mermaid')) {
    number += 1;
    const figure = el('figure', { class: 'diagram' });
    code.parentElement.replaceWith(figure);
    try {
      const { svg } = await mermaid.render(`diagram-${number}`, code.textContent);
      figure.innerHTML = svg;
      figure.querySelectorAll('g.node').forEach(linkBox);
      // A wide diagram shrinks to fit, but only so far that its words can still be read.
      const drawing = figure.querySelector('svg');
      drawing.style.minWidth = `${Math.round(drawing.viewBox.baseVal.width * 0.8)}px`;
    } catch (error) {
      figure.replaceChildren(
        el('p', { class: 'problem', role: 'alert' }, `This diagram could not be drawn: ${error.message}`),
        el('pre', {}, code.textContent),
      );
    }
  }
  return article;
}

const slug = (words) => words.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** The page shows no hidden folder, such as `.github/`. */
const canOpen = (path) => !path.split('/').some((part) => part.startsWith('.'));

/** Makes a whole box a link to the file named on its last line. */
function linkBox(box) {
  const words = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
  while (words.nextNode()) {
    const line = words.currentNode;
    const path = line.data.trim();
    if (!PATH.test(path)) continue;
    const shown = el('span', { class: 'path' });
    line.replaceWith(shown);
    shown.append(path);
    const link = document.createElementNS(SVG, 'a');
    link.setAttribute('href', sourceHref(path, null, 'website'));
    link.dataset.path = path;
    box.replaceWith(link);
    link.append(box);
    return;
  }
}

/** The write-up's parts, as links down the page. The address changes, the view is not drawn again. */
function contents(article) {
  return el(
    'nav',
    { class: 'contents', 'aria-label': 'Parts of the write-up' },
    [...article.querySelectorAll('h2')].map((heading) => {
      const href = `#/site/${heading.id}`;
      const go = (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        history.replaceState(null, '', href);
        heading.scrollIntoView();
      };
      return el('a', { href, onclick: go }, heading.textContent);
    }),
  );
}

// ---------------------------------------------------------------------------------------
// The work in flight

/** Files and folders as links into the website repo, set apart by commas. */
export const pathList = (paths) =>
  paths.flatMap((path, at) => {
    const code = el('code', {}, path);
    return [at > 0 && ', ', canOpen(path) ? el('a', { href: sourceHref(path, null, 'website') }, code) : code];
  });

/** An item's name for a button, cut at a word when it is long: "F1, more built-in components". */
function shortName({ label }) {
  const words = label.replaceAll('`', '');
  return words.length <= 32 ? words : `${words.slice(0, words.lastIndexOf(' ', 32))}…`;
}

function workPanel(work, inFlight, redraw) {
  if (!inFlight.ok) return problem(inFlight);
  if (work.length === 0) return null;
  const choices = [['all', 'All'], ...work.map((item, at) => [at, shortName(item)]), ['none', 'None']];
  const shown = chosen === 'none' ? [] : chosen === 'all' ? work : [work[chosen]];
  return el(
    'section',
    { class: 'work' },
    el('h2', {}, 'Where the work in flight fits'),
    el('p', { class: 'note' }, 'The parts it touches are marked in the diagrams and tables below.'),
    el(
      'div',
      { class: 'choices', role: 'group', 'aria-label': 'Which work to mark' },
      choices.map(([key, words]) =>
        el('button', { type: 'button', 'aria-pressed': String(chosen === key), onclick: () => { chosen = key; redraw(); } }, words),
      ),
    ),
    shown.length > 0 &&
      el('ul', {}, shown.map((item) => el('li', {}, el('b', {}, shortName(item)), ' touches ', pathList(item.touches), '.'))),
  );
}

/** Whether work on `touched` shows on a box or cell that names `named`: the same file, or one inside the other. */
const meets = (named, touched) =>
  named === touched ||
  (touched.endsWith('/') && named.startsWith(touched)) ||
  (named.endsWith('/') && touched.startsWith(named));

function markWork(article, work) {
  article.querySelectorAll('.badge').forEach((badge) => badge.remove());
  const marked = chosen === 'none' ? [] : chosen === 'all' ? work : [work[chosen]];
  for (const named of article.querySelectorAll('.diagram [data-path], td [data-path]')) {
    const by = marked.filter((item) => item.touches.some((touched) => meets(named.dataset.path, touched)));
    named.toggleAttribute('data-touched', by.length > 0);
    const ids = by.map((item) => item.id).filter(Boolean).join(' ');
    if (ids && named instanceof SVGElement) named.append(badge(named, ids));
  }
}

/** The ids of the work that touches a box, on its upper right corner. */
function badge(link, ids) {
  const box = link.getBBox();
  const group = document.createElementNS(SVG, 'g');
  group.setAttribute('class', 'badge');
  const width = ids.length * 7 + 10;
  const plate = document.createElementNS(SVG, 'rect');
  const words = document.createElementNS(SVG, 'text');
  const [x, y] = [box.x + box.width - width + 6, box.y - 9];
  for (const [name, value] of Object.entries({ x, y, width, height: 17, rx: 8 })) plate.setAttribute(name, value);
  for (const [name, value] of Object.entries({ x: x + width / 2, y: y + 12.5, 'text-anchor': 'middle' })) words.setAttribute(name, value);
  words.textContent = ids;
  group.append(plate, words);
  return group;
}
