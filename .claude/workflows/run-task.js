export const meta = {
  name: 'run-task',
  description: 'Run one ready task through test-writer, worker, review (at most three attempts), and the trial merge',
  whenToUse: 'After the user marks a task ready and the session has created its worktree with scripts/task-worktree.sh',
  phases: [
    { title: 'Tests', detail: 'test-writer turns the Done check into tests or a checklist' },
    { title: 'Work', detail: 'worker does the task on its branch' },
    { title: 'Review', detail: 'task-review checks, hands back at most twice, runs the trial merge' },
  ],
}

// What the session passes in `args` (all strings unless noted):
//   task      task number, two digits, e.g. "08"
//   file      the task file, e.g. "tasks/08-short-name.md"
//   worktree  absolute path of the worktree on branch task/NN (scripts/task-worktree.sh printed it)
//   repo      "appspec-design" (default) or "appspec-wizard": where the task's Scope lives
//   date      today's date, YYYY-MM-DD (scripts cannot read the clock)
//   dry       true to check the script loads without spawning any agent (optional)
//
// What the session does around this script, because a workflow cannot run shell commands:
//   before:  confirm the task's Status line reads `ready`; run `sh scripts/task-worktree.sh NN [repo]`
//   after:   list the branch's commits for the user (`git log --oneline main..task/NN`, hash and
//            message) in the reply; nothing merges before the user has seen them. Then, on
//            verdict "pass" with gate "automatic", run
//            `sh scripts/pre-merge.sh task/NN --task <file> [--repo ../appspec-wizard] --apply`
//            (that merges the branch into main); on any other gate line, the user merges.
//            Status-line, index, checklist, and queue edits made in the main checkout stay
//            uncommitted; the user commits them.
//
// Rules the agents follow are in their own definitions (.claude/agents/test-writer.md,
// worker.md, task-review.md) and in notes/task-format.md; this script only sequences them.

const a = args || {}
if (!a.task || !a.file || !a.worktree || !a.date) {
  throw new Error('run-task needs args: task, file, worktree, date (repo optional)')
}
const repo = a.repo || 'appspec-design'
const engine = repo === 'appspec-wizard'
const where = `Task file: ${a.file}. Worktree: ${a.worktree} (branch task/${a.task}, repo ${repo}). Today: ${a.date}.`

if (a.dry) return { dry: true, task: a.task, repo, worktree: a.worktree }

const CARD = { type: 'string', description: 'Your card, exactly as your definition specifies, plain English, at most one screen' }

// ---- Tests ----------------------------------------------------------------
phase('Tests')
const tests = await agent(
  `Turn task ${a.task}'s Done check into what the reviewer will apply. ${where}`,
  {
    label: `test-writer:${a.task}`, phase: 'Tests', agentType: 'test-writer',
    schema: {
      type: 'object',
      properties: {
        wrote: { type: 'string', description: 'Test file paths on the branch, or the checklist path; empty if walled' },
        conditions: { type: 'integer', description: 'How many commands plus questions, or tests' },
        walls: { type: 'array', items: { type: 'string' }, description: 'One line per condition that could not be made mechanical; empty if none' },
        card: CARD,
      },
      required: ['wrote', 'conditions', 'walls', 'card'],
    },
  })
if (!tests) return { verdict: 'stopped', stage: 'tests', reason: 'test-writer returned nothing' }
if (tests.walls.length) {
  log(`task ${a.task}: the Done check has ${tests.walls.length} condition(s) that cannot be made mechanical; stopping before any work`)
  return { verdict: 'task defect', stage: 'tests', walls: tests.walls, card: tests.card }
}
log(`task ${a.task}: ${tests.conditions} check(s) written at ${tests.wrote}`)

// ---- Work, then review, handing back at most twice ------------------------
const WORKER_SCHEMA = {
  type: 'object',
  properties: {
    status: { type: 'string', enum: ['review', 'review (with reservations)', 'walled'] },
    minutes: { type: 'integer', description: 'About how long you took' },
    card: CARD,
  },
  required: ['status', 'minutes', 'card'],
}
const REVIEW_SCHEMA = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['pass', 'fail', 'walled'] },
    failures: { type: 'array', items: { type: 'string' }, description: 'Numbered failure list on fail; empty otherwise' },
    gate: { type: 'string', description: 'The gate line from scripts/pre-merge.sh, verbatim; empty on fail' },
    needsYourEye: { type: 'array', items: { type: 'string' }, description: 'The Needs your eye lines that remain for this task, verbatim' },
    card: CARD,
  },
  required: ['verdict', 'failures', 'gate', 'needsYourEye', 'card'],
}

const cards = { tests: tests.card, work: [], review: [] }
let failures = []
let minutes = 0
for (let attempt = 1; attempt <= 3; attempt++) {
  phase('Work')
  const handback = failures.length
    ? ` This is a hand-back after review attempt ${attempt - 1}. Fix only these, nothing else:\n${failures.map((f, i) => `${i + 1}. ${f}`).join('\n')}`
    : ` First run. What the reviewer will apply: ${tests.wrote}.`
  const work = await agent(
    `Do task ${a.task}. ${where}${handback}`,
    { label: `worker:${a.task}#${attempt}`, phase: 'Work', agentType: 'worker', schema: WORKER_SCHEMA })
  if (!work) return { verdict: 'stopped', stage: 'work', attempt, cards }
  cards.work.push(work.card)
  minutes += work.minutes
  if (work.status === 'walled') {
    log(`task ${a.task}: worker walled on attempt ${attempt}`)
    return { verdict: 'walled', by: 'worker', attempt, cards }
  }

  phase('Review')
  const review = await agent(
    `Review task ${a.task}, attempt ${attempt} of 3. ${where} Apply: ${tests.wrote}. ` +
    `Worker's actual cost so far: ${minutes} minutes; tokens are filled in by the session from the run ledger. ` +
    `Pre-merge command: sh scripts/pre-merge.sh task/${a.task} --task ${a.file}${engine ? ' --repo ../appspec-wizard' : ''}. ` +
    `Worker's card follows.\n\n${work.card}`,
    { label: `task-review:${a.task}#${attempt}`, phase: 'Review', agentType: 'task-review', schema: REVIEW_SCHEMA })
  if (!review) return { verdict: 'stopped', stage: 'review', attempt, cards }
  cards.review.push(review.card)

  if (review.verdict === 'pass') {
    log(`task ${a.task}: passed on attempt ${attempt}; ${review.gate}`)
    return {
      verdict: 'pass', attempt, gate: review.gate, needsYourEye: review.needsYourEye,
      minutes, cards,
      next: review.gate.startsWith('gate: automatic')
        ? `run: sh scripts/pre-merge.sh task/${a.task} --task ${a.file}${engine ? ' --repo ../appspec-wizard' : ''} --apply`
        : 'the user merges the branch',
    }
  }
  if (review.verdict === 'walled' || attempt === 3) {
    log(`task ${a.task}: walled after ${attempt} review attempt(s)`)
    return { verdict: 'walled', by: 'task-review', attempt, failures: review.failures, cards }
  }
  failures = review.failures
  log(`task ${a.task}: review attempt ${attempt} failed with ${failures.length} item(s); handing back`)
}
