// Reads the "In flight" list in notes/build-plan.md: a dated line, then one bullet per
// piece of work under way, some with bullets of their own. A bullet such as
// "Touches: `worker/`, `src/net/scopes.ts`." names the parts of the website the work changes.

import { ReadProblem, joinWrapped, splitLines } from './markdown.mjs';

const TOUCHES = /^Touches:\s*/;
const START = /^In flight \((\d{4}-\d{2}-\d{2})\):\s*$/;

/**
 * @returns {{ date: string, line: number,
 *             items: Array<{ id: string | null, label: string, body: string,
 *                            points: string[], touches: string[], line: number }> }}
 */
export function parseInFlight(text) {
  const lines = splitLines(text);
  const startAt = lines.findIndex((line) => START.test(line));
  if (startAt === -1) {
    throw new ReadProblem('no line like "In flight (2026-12-16):" was found');
  }

  const items = [];
  let item = null; // the top-level bullet being read
  let target = null; // where wrapped lines go: the bullet, or its latest point

  for (let i = startAt + 1; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim() === '') break;
    if (line.startsWith('- ')) {
      item = { text: [line.slice(2)], points: [], line: i + 1 };
      items.push(item);
      target = item.text;
    } else if (item && /^\s+- /.test(line)) {
      target = [line.replace(/^\s+- /, '')];
      item.points.push(target);
    } else if (target && /^\s+\S/.test(line)) {
      target.push(line);
    } else {
      break;
    }
  }

  if (items.length === 0) throw new ReadProblem('the "In flight" line has no bullets under it');
  return {
    date: START.exec(lines[startAt])[1],
    line: startAt + 1,
    items: items.map(({ text: wrapped, points, line }) => {
      const whole = joinWrapped(wrapped);
      // "F6, records from anyone on the network: the local trial worked…"
      const colon = whole.indexOf(': ');
      const hasLabel = colon > 0 && colon < 110;
      const own = points.map(joinWrapped);
      return {
        id: /^([BF]\d+)\b/.exec(whole)?.[1] ?? null,
        label: hasLabel ? whole.slice(0, colon) : whole,
        body: hasLabel ? whole.slice(colon + 2) : '',
        points: own.filter((point) => !TOUCHES.test(point)),
        touches: own
          .filter((point) => TOUCHES.test(point))
          .flatMap((point) => [...point.matchAll(/`([^`]+)`/g)].map(([, path]) => path)),
        line,
      };
    }),
  };
}
