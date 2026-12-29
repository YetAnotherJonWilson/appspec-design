// The small builders every view of the page shares.

export function el(tag, props = {}, ...children) {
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

/** The address of a file's view; `repo` is 'design' or 'website', and a folder's name ends in a slash. */
export const sourceHref = (file, line = null, repo = 'design') => `#/source/${repo}/${file}${line ? `:${line}` : ''}`;

/** A small link to the place something was read from. */
export const sourceLink = (file, line, words = line ? `${file}, line ${line}` : file, repo = 'design') =>
  el('a', { class: 'src', href: sourceHref(file, line, repo) }, words);

/** What a part shows when it could not be read. */
export const problem = (part) =>
  el('p', { class: 'problem', role: 'alert' }, `Could not read ${part.file ?? 'this'}: ${part.problem}.`);

/** Notes on what a reader had to skip or found amiss, shown above the part they belong to. */
export const warnings = (list) =>
  list.length > 0 &&
  el('ul', { class: 'problem' }, list.map((warning) => el('li', {}, warning)));

export function viewHead(title, about, file, repo) {
  return el(
    'header',
    { class: 'view-head' },
    el('h1', {}, title),
    el('p', {}, about, file && ' ', file && sourceLink(file, null, file, repo)),
  );
}
