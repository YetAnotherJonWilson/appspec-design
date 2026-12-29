// The dashboard's local server. Run `node dashboard/serve.mjs` and open the address it
// prints. It answers only this machine, and it reads the notes again on every request, so
// the page always shows what the files say now.

import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import { readAll } from './read/all.mjs';
import { SHOTS_FOLDER } from './read/shots.mjs';
import { designRepo, findWebsiteRepo } from './repos.mjs';

const PORT = Number(process.env.DASHBOARD_PORT ?? 4517);
const PAGE = resolve(dirname(fileURLToPath(import.meta.url)), 'page');
const MOCKUPS = resolve(designRepo, 'mockups');

/** The installed packages the page uses, and the folder of each that a browser loads from. */
const PACKAGES = {
  marked: resolve(PAGE, '../node_modules/marked/lib'),
  mermaid: resolve(PAGE, '../node_modules/mermaid/dist'),
};

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
};

/** The kinds of file the page may show as text. */
const READABLE = new Set([
  '.md', '.json', '.jsonc', '.mjs', '.js', '.ts', '.sh', '.py', '.html', '.css', '.yml', '.txt',
]);
const LARGEST_READABLE = 3 * 1024 * 1024;

/** The full path of `relative` under `root`, or null when it would land outside it. */
function inside(root, relative) {
  const full = resolve(root, relative);
  return full.startsWith(root + sep) ? full : null;
}

function send(response, status, type, body) {
  response.writeHead(status, { 'content-type': type, 'cache-control': 'no-store' });
  response.end(body);
}

const sendJson = (response, status, value) =>
  send(response, status, 'application/json; charset=utf-8', JSON.stringify(value));

/** One file from `folder`, as it is on disk: the page's own files, a mockup for a frame, or a picture of the site. */
async function sendFile(response, folder, name) {
  const full = inside(folder, name);
  const type = TYPES[extname(name)];
  if (!full || !type) return sendJson(response, 404, { problem: 'no such file' });
  try {
    send(response, 200, type, await readFile(full));
  } catch {
    sendJson(response, 404, { problem: 'no such file' });
  }
}

/**
 * A mockup for one of the page's frames, opened at the screen `tag` names. The copy sent
 * has one line added ahead of the mockup's own code, loading `page/in-frame.js`, which says
 * why the tag is not simply put at the end of the frame's address.
 */
async function sendFramedMockup(response, name, tag) {
  const full = inside(MOCKUPS, name);
  if (!full || extname(name) !== '.html' || !/^[A-Za-z0-9-]+$/.test(tag)) {
    return sendJson(response, 404, { problem: 'no such mockup' });
  }
  try {
    const html = await readFile(full, 'utf8');
    const added = `<script src="/page/in-frame.js" data-tag="${tag}"></script>`;
    const head = /<head[^>]*>/i.exec(html);
    const at = head ? head.index + head[0].length : 0;
    send(response, 200, TYPES['.html'], html.slice(0, at) + added + html.slice(at));
  } catch {
    sendJson(response, 404, { problem: 'no such mockup' });
  }
}

/** One file from either repo, as text, or the names in one folder, for the page's file view. */
async function sendSource(response, query) {
  const root = query.get('repo') === 'website' ? findWebsiteRepo() : designRepo;
  const file = query.get('file') ?? '';
  const full = root && inside(root, file);
  // Hidden folders (.git, .claude) and installed packages are not part of what the page shows.
  const hidden = file.split('/').some((part) => part.startsWith('.') || part === 'node_modules');
  const refused = () => sendJson(response, 404, { problem: `${file} cannot be shown here` });
  if (!full || hidden) return refused();
  try {
    const found = await stat(full);
    if (found.isDirectory()) {
      const names = (await readdir(full, { withFileTypes: true }))
        .filter((each) => !each.name.startsWith('.') && each.name !== 'node_modules')
        .map((each) => (each.isDirectory() ? `${each.name}/` : each.name))
        .sort();
      return sendJson(response, 200, { file, names });
    }
    if (!READABLE.has(extname(full))) return refused();
    const { size } = found;
    if (size > LARGEST_READABLE) {
      return sendJson(response, 413, { problem: `${file} is too large to show here` });
    }
    sendJson(response, 200, { file, text: await readFile(full, 'utf8') });
  } catch {
    sendJson(response, 404, { problem: `${file} was not found` });
  }
}

/** The names this server answers to. A request under any other name is some other site's. */
const OWN_NAMES = new Set([`localhost:${PORT}`, `127.0.0.1:${PORT}`]);

const server = createServer(async (request, response) => {
  if (!OWN_NAMES.has(request.headers.host)) {
    return sendJson(response, 403, { problem: 'this server answers only on localhost' });
  }
  const url = new URL(request.url, `http://${request.headers.host}`);
  try {
    if (request.method !== 'GET') return sendJson(response, 405, { problem: 'read only' });
    if (url.pathname === '/') return await sendFile(response, PAGE, 'index.html');
    if (url.pathname.startsWith('/page/')) {
      return await sendFile(response, PAGE, decodeURIComponent(url.pathname.slice('/page/'.length)));
    }
    if (url.pathname.startsWith('/mockups/')) {
      const name = decodeURIComponent(url.pathname.slice('/mockups/'.length));
      const tag = url.searchParams.get('at');
      return tag ? await sendFramedMockup(response, name, tag) : await sendFile(response, MOCKUPS, name);
    }
    if (url.pathname.startsWith('/shots/')) {
      const website = findWebsiteRepo();
      if (!website) return sendJson(response, 404, { problem: 'no such picture' });
      return await sendFile(response, resolve(website, SHOTS_FOLDER), decodeURIComponent(url.pathname.slice('/shots/'.length)));
    }
    if (url.pathname.startsWith('/packages/')) {
      const [name, ...rest] = decodeURIComponent(url.pathname.slice('/packages/'.length)).split('/');
      if (!Object.hasOwn(PACKAGES, name)) return sendJson(response, 404, { problem: 'no such package' });
      return await sendFile(response, PACKAGES[name], rest.join('/'));
    }
    if (url.pathname === '/api/data') return sendJson(response, 200, await readAll());
    if (url.pathname === '/api/source') return await sendSource(response, url.searchParams);
    sendJson(response, 404, { problem: 'no such address' });
  } catch (error) {
    console.error(error);
    sendJson(response, 500, { problem: error.message });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Project dashboard: http://localhost:${PORT}`);
});
