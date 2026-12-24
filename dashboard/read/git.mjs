// Reads what git and GitHub know about the two repos: recent commits, what is not yet
// committed or pushed, what sits on the website's `staging` branch waiting to go live, and
// how the last run of the browser tests went.
//
// A push to the website's `main` branch deploys the live site, so `origin/main` is what
// is live and `origin/staging` is what is being tried first.

import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const exec = promisify(execFile);

async function run(command, args, cwd, timeout = 8000) {
  const { stdout } = await exec(command, args, { cwd, timeout, maxBuffer: 4 * 1024 * 1024 });
  return stdout.trim();
}

/** The command's output, or null when it fails (no such branch, no network, not installed). */
const attempt = (command, args, cwd, timeout) => run(command, args, cwd, timeout).catch(() => null);

const COMMIT = '%h%x09%H%x09%ad%x09%s';

function commitsFrom(output) {
  if (!output) return [];
  return output.split('\n').map((line) => {
    const [short, hash, date, ...subject] = line.split('\t');
    return { short, hash, date, subject: subject.join('\t') };
  });
}

const log = async (cwd, ...args) =>
  commitsFrom(await attempt('git', ['log', `--pretty=format:${COMMIT}`, '--date=short', ...args], cwd));

/** What every repo shows: its branch, what is not committed or pushed, its latest commits. */
async function readRepo(cwd) {
  const [branch, changed, unpushed, recent] = await Promise.all([
    run('git', ['rev-parse', '--abbrev-ref', 'HEAD'], cwd),
    run('git', ['status', '--porcelain'], cwd),
    attempt('git', ['rev-list', '--count', '@{upstream}..HEAD'], cwd),
    log(cwd, '-8'),
  ]);
  return {
    branch,
    uncommitted: changed === '' ? 0 : changed.split('\n').length,
    unpushed: unpushed === null ? null : Number(unpushed),
    recent,
  };
}

export const readDesignRepo = (cwd) => readRepo(cwd);

export async function readWebsiteRepo(cwd) {
  const [repo, staging, live, waiting, github, tests] = await Promise.all([
    readRepo(cwd),
    log(cwd, '-1', 'origin/staging'),
    log(cwd, '-1', 'origin/main'),
    log(cwd, 'origin/main..origin/staging'),
    githubHeads(cwd),
    lastTestRun(cwd),
  ]);
  return {
    ...repo,
    staging: staging[0] ?? null,
    live: live[0] ?? null,
    waiting,
    // True when GitHub has a commit this copy has not fetched, so the lists above are behind.
    behindGitHub:
      github === null
        ? null
        : {
            staging: Boolean(staging[0] && github.staging && github.staging !== staging[0].hash),
            main: Boolean(live[0] && github.main && github.main !== live[0].hash),
          },
    tests: tests && staging[0] ? { ...tests, onCurrentStaging: tests.hash === staging[0].hash } : tests,
  };
}

/** The commit each branch points at on GitHub right now, or null when it cannot be asked. */
async function githubHeads(cwd) {
  const output = await attempt(
    'git',
    ['ls-remote', 'origin', 'refs/heads/main', 'refs/heads/staging'],
    cwd,
    6000,
  );
  if (output === null) return null;
  const heads = {};
  for (const line of output.split('\n')) {
    const [hash, ref] = line.split('\t');
    if (ref) heads[ref.replace('refs/heads/', '')] = hash;
  }
  return heads;
}

/** The latest run of the browser tests on GitHub, or null when `gh` cannot say. */
async function lastTestRun(cwd) {
  const output = await attempt(
    'gh',
    [
      'run',
      'list',
      '--workflow',
      'Browser tests',
      '--limit',
      '1',
      '--json',
      'status,conclusion,createdAt,headBranch,headSha,url',
    ],
    cwd,
    10000,
  );
  if (output === null) return null;
  try {
    const [latest] = JSON.parse(output);
    if (!latest) return null;
    return {
      status: latest.status,
      conclusion: latest.conclusion || null,
      date: latest.createdAt.slice(0, 10),
      branch: latest.headBranch,
      hash: latest.headSha,
      url: latest.url,
    };
  } catch {
    return null;
  }
}
