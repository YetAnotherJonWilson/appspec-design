// The dashboard's local server. Run `node dashboard/serve.mjs` and open the address it
// prints. It answers only this machine, and it reads the notes again on every request, so
// the page always shows what the files say now.

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import { readAll } from './read/all.mjs';
import { designRepo, findWebsiteRepo } from './repos.mjs';

const PORT = Number(process.env.DASHBOARD_PORT ?? 4517);
const PAGE = resolve(dirname(fileURLToPath(import.meta.url)), 'page');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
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

async function sendPageFile(response, name) {
  const full = inside(PAGE, name);
  const type = TYPES[extname(name)];
  if (!full || !type) return sendJson(response, 404, { problem: 'no such file' });
  try {
    send(response, 200, type, await readFile(full));
  } catch {
    sendJson(response, 404, { problem: 'no such file' });
  }
}

/** One file from either repo, as text, for the page's file view. */
async function sendSource(response, query) {
  const root = query.get('repo') === 'website' ? findWebsiteRepo() : designRepo;
  const file = query.get('file') ?? '';
  const full = root && inside(root, file);
  // Hidden folders (.git, .claude) and installed packages are not part of what the page shows.
  const hidden = file.split('/').some((part) => part.startsWith('.') || part === 'node_modules');
  if (!full || hidden || !READABLE.has(extname(full))) {
    return sendJson(response, 404, { problem: `${file} cannot be shown here` });
  }
  try {
    const { size } = await stat(full);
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
    if (url.pathname === '/') return await sendPageFile(response, 'index.html');
    if (url.pathname.startsWith('/page/')) {
      return await sendPageFile(response, url.pathname.slice('/page/'.length));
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
