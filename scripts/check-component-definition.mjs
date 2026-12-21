// Checks the component record's definition, schema/place.starting.component.json. Run from
// anywhere, with no arguments:
//
//   node scripts/check-component-definition.mjs
//
// 1. The definition parses as a lexicon.
// 2. Each record in schema/component-examples/ is valid against it, uses only settings and
//    options it names, and follows the rules in schema/component.md that this script covers.
// 3. A made-up record uses the parts no example does, so every part of the definition is tried.
// 4. Deliberately broken copies of the profile card are refused.
// 5. The sample piece in schema/component.md names only ids the checklist example has.
//
// Not covered: rules 5, 7, 11 to 14, 18 and 19 of schema/component.md, parts of 2, 6, 15 and 16,
// and the AppSpec's own rules in schema/v0.md. Exits 1 when anything fails.
// Uses the @atproto/lexicon installed in ../appspec-wizard-deploy; writes nothing.
import { createRequire } from 'node:module';
import { readFileSync, readdirSync } from 'node:fs';

const require = createRequire(new URL('../../appspec-wizard-deploy/package.json', import.meta.url));
const { Lexicons, parseLexiconDoc } = require('@atproto/lexicon');

const read = (path) => readFileSync(new URL(`../schema/${path}`, import.meta.url), 'utf8');
const doc = JSON.parse(read('place.starting.component.json'));
const NAME = doc.id;
parseLexiconDoc(doc);

const strongRef = {
  lexicon: 1,
  id: 'com.atproto.repo.strongRef',
  defs: {
    main: {
      type: 'object',
      required: ['uri', 'cid'],
      properties: { uri: { type: 'string', format: 'at-uri' }, cid: { type: 'string', format: 'cid' } },
    },
  },
};
const lexicons = new Lexicons([strongRef, doc]);

const kindOf = (block) => block.$type.split('#')[1];
const fail = (message) => {
  throw new Error(message);
};

// ── Only settings and options the definition names ───────────────────
// The validator lets unknown ones through, since a lexicon can grow.
const used = new Set();
function known(value, def, path) {
  if (def.type === 'ref') {
    if (!def.ref.includes(`${NAME}#`) && !def.ref.startsWith('#')) return;
    const name = def.ref.split('#').pop();
    used.add(name);
    known(value, doc.defs[name], path);
  } else if (def.type === 'union') {
    const name = kindOf(value);
    if (!def.refs.some((ref) => ref.endsWith(`#${name}`))) fail(`${path}: ${name} can't go here`);
    used.add(name);
    known(value, doc.defs[name], path);
  } else if (def.type === 'array') {
    value.forEach((item, i) => known(item, def.items, `${path}/${i}`));
  } else if (def.type === 'object') {
    for (const key of Object.keys(value)) {
      if (key === '$type') continue;
      if (!def.properties[key]) fail(`${path}: unknown setting ${key}`);
      known(value[key], def.properties[key], `${path}/${key}`);
    }
  } else if (def.knownValues && !def.knownValues.includes(value)) {
    fail(`${path}: unknown option ${value}`);
  }
}

// ── The rules in schema/component.md ─────────────────────────────────
const HOLDERS = ['stack', 'row', 'grid', 'card', 'list', 'form', 'link'];
const CONTROLS = ['form', 'button', 'toggle', 'textField', 'checkbox', 'dropdown', 'filePicker'];
const OUTSIDERS = ['component', 'builtIn', 'slot'];
const CAN_LEAVE_OUT = ['form', 'button', 'toggle', 'checkbox', 'dropdown', 'link', 'builtIn'];

/** Calls visit(words, setting) for each piece of typed words in a block. */
function eachTyped(block, visit) {
  if (kindOf(block) === 'component') return; // its `words` name words of the held component
  JSON.stringify(block, (key, value) => {
    if (value && typeof value === 'object' && value.id && typeof value.text === 'string') visit(value, key);
    return value;
  });
}

function rules(contents, where) {
  const no = (message) => fail(`${where}: ${message}`);
  const ids = [];
  const groups = new Map(contents.groups.map((g) => [g.id, g]));
  const inputs = new Map();
  for (const group of contents.groups) {
    ids.push(group.id);
    for (const input of group.inputs ?? []) {
      ids.push(input.id);
      inputs.set(input.id, { ...input, group });
      for (const entry of input.entry ?? []) {
        ids.push(entry.id);
        inputs.set(entry.id, { ...entry, group });
      }
    }
  }
  const blocks = new Map(contents.blocks.map((b) => [b.id, b]));
  const copies = new Map((contents.copies ?? []).map((c) => [c.id, c]));
  ids.push(...contents.blocks.map((b) => b.id), ...(contents.copies ?? []).map((c) => c.id));
  for (const block of contents.blocks) eachTyped(block, (words) => ids.push(words.id));

  // Rule 1
  const twice = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (twice.length) no(`id used twice: ${twice}`);
  for (const id of ids) if (!/^[A-Za-z0-9-]+$/.test(id)) no(`id ${id} has other characters`);

  // Rules 3 and 4
  const ones = contents.groups.filter((g) => !g.many);
  const main = ones.length > 1 ? ones.find((g) => g.main) : ones[0] ?? contents.groups[0];
  if (!main) no('no main group');
  for (const group of contents.groups) {
    if ((group === main) === Boolean(group.connection)) no(`connection of ${group.id}`);
    if (group.connection && !groups.has(group.connection.group)) no(`no group ${group.connection.group}`);
  }

  const seen = new Set();
  const enter = (id) => {
    if (!blocks.has(id)) no(`no block ${id}`);
    if (seen.has(id)) no(`block ${id} held twice`);
    seen.add(id);
    return blocks.get(id);
  };
  function walk(id, rows, form, inLink) {
    const block = enter(id);
    const kind = kindOf(block);
    // Rules 9 and 10
    if (inLink && [...CONTROLS, ...OUTSIDERS, 'link'].includes(kind)) no(`${id} inside a Link`);
    if (form && [...OUTSIDERS, 'form'].includes(kind)) no(`${id} inside a Form`);
    if (!form && ['textField', 'filePicker'].includes(kind)) no(`${id} outside a Form`);
    if (!form && kind === 'button' && block.does === 'save') no(`${id} saves outside a Form`);
    // Rules 2 and 8
    const reads = (input) => {
      const found = inputs.get(input);
      if (!found) no(`no input ${input}`);
      const { group } = found;
      if (group.many && !rows.includes(group.id) && form !== group.id) no(`${id} reads ${input} outside its List`);
    };
    const words = [...(Array.isArray(block.words) ? block.words : []), ...(block.description ?? [])];
    for (const piece of words) if (piece.input) reads(piece.input);
    for (const input of [block.input, block.address?.input, block.showWhen?.input]) if (input) reads(input);
    if (block.group && !groups.has(block.group)) no(`no group ${block.group}`);
    if (block.narrows && (!blocks.has(block.narrows) || kindOf(blocks.get(block.narrows)) !== 'list')) no(`${id} narrows no List`);

    if (kind === 'component') {
      const copy = copies.get(block.copy) ?? no(`no copy ${block.copy}`);
      for (const inner of copy.contents.groups) {
        const match = (block.groups ?? []).find((m) => m.inner === inner.id) ?? no(`${id}: group ${inner.id} unmatched`);
        const outer = groups.get(match.outer) ?? no(`no group ${match.outer}`);
        if (!inner.many && outer.many && !rows.includes(outer.id)) no(`${id}: one record from a group of many`);
        for (const input of inner.inputs ?? []) {
          const fill = (block.inputs ?? []).find((m) => m.inner === input.id);
          if (!fill && input.required) no(`${id}: required input ${input.id} unmatched`);
          if (fill && inputs.get(fill.outer)?.kind !== input.kind) no(`${id}: input ${input.id} is another kind`);
        }
      }
      for (const slot of block.slots ?? []) for (const held of slot.blocks) enter(held);
    }
    if (kind === 'slot' && block.startsWith) enter(block.startsWith);

    if (block.blocks && !HOLDERS.includes(kind)) no(`${id} holds blocks`);
    for (const held of block.blocks ?? []) {
      walk(
        held,
        kind === 'list' && block.group ? [...rows, block.group] : rows,
        kind === 'form' ? block.group : form,
        inLink || kind === 'link',
      );
    }
  }
  walk(contents.outermost, [], null, false);
  for (const id of blocks.keys()) if (!seen.has(id)) no(`nothing holds block ${id}`);

  // Rule 17
  for (const copy of copies.values()) {
    if (!copy.source && !copy.madeFrom) no(`copy ${copy.id} names no original`);
    rules(copy.contents, `${where}/${copy.id}`);
  }
  heldRules(contents, no);
}

/** Rules 20 and 21: what an author changed in a component they hold. */
function heldRules(contents, no) {
  const copyOf = (of, block) => (of.copies ?? []).find((c) => c.id === block.copy)?.contents;
  // Follows a path such as postCard/likeIt to the contents that hold its last id.
  const follow = (of, path) => {
    const [first, ...rest] = path.split('/');
    if (!rest.length) return { of, id: first };
    const block = of?.blocks.find((b) => b.id === first && kindOf(b) === 'component');
    return block ? follow(copyOf(of, block), rest.join('/')) : { id: first };
  };
  for (const block of contents.blocks.filter((b) => kindOf(b) === 'component')) {
    const copy = copyOf(contents, block);
    for (const change of block.words ?? []) {
      const { of, id } = follow(copy, change.id);
      let found;
      for (const inner of of?.blocks ?? []) {
        eachTyped(inner, (words, setting) => {
          if (words.id === id) found = { kind: kindOf(inner), setting };
        });
      }
      if (!found) no(`${block.id}: no words ${change.id}`);
      const needed = ['button', 'toggle', 'picture', 'avatar'].includes(found.kind) || found.setting === 'label';
      if (needed && !change.text.trim()) no(`${block.id}: ${change.id} is blank`);
    }
    for (const path of block.leftOut ?? []) {
      const { of, id } = follow(copy, path);
      const inner = of?.blocks.find((b) => b.id === id) ?? no(`${block.id}: no block ${path}`);
      if (!CAN_LEAVE_OUT.includes(kindOf(inner))) no(`${block.id}: ${path} can't be left out`);
    }
  }
}

function check(record, where) {
  lexicons.assertValidRecord(NAME, record);
  known(record, { type: 'object', properties: doc.defs.main.record.properties }, where);
  rules(record.contents, where);
}

// ── A made-up record with the parts no example uses ──────────────────
function everythingElse() {
  const t = (name) => `${NAME}#${name}`;
  const typed = (id, text) => ({ $type: t('typed'), id, text });
  const source = {
    uri: 'at://did:plc:ana/place.starting.component/3lx',
    cid: 'bafyreihdwdcefgh4dqkjv67uzcmw7ojee6xedzdetojuzjevtenxquvyku',
  };
  const heading = {
    groups: [{ id: 'g', name: 'G', many: false, inputs: [{ id: 't', name: 'T', kind: 'text', required: true }] }],
    outermost: 's',
    blocks: [
      { $type: t('stack'), id: 's', blocks: ['h', 'hole'] },
      { $type: t('heading'), id: 'h', words: [{ $type: t('fromInput'), input: 't' }] },
      { $type: t('slot'), id: 'hole', name: 'Below', several: true },
    ],
  };
  return {
    $type: NAME,
    name: 'Event',
    listed: false,
    createdAt: '2026-12-21T12:00:00.000Z',
    updatedAt: '2026-12-21T12:00:00.000Z',
    madeFrom: { original: source, name: 'Event card' },
    contents: {
      groups: [
        {
          id: 'event',
          name: 'Event',
          many: false,
          inputs: [
            { id: 'title', name: 'Title', kind: 'text', required: true },
            { id: 'pic', name: 'Picture', kind: 'picture' },
            { id: 'clip', name: 'Clip', kind: 'file' },
            { id: 'state', name: 'State', kind: 'choice' },
          ],
        },
      ],
      outermost: 'grid',
      copies: [{ id: 'c1', name: 'Heading', source, contents: heading }],
      blocks: [
        { $type: t('grid'), id: 'grid', blocks: ['line', 'note', 'photo', 'play', 'edit', 'in'] },
        { $type: t('divider'), id: 'line' },
        { $type: t('notice'), id: 'note', words: [typed('n1', 'A '), { $type: t('typeName'), group: 'event' }] },
        { $type: t('picture'), id: 'photo', input: 'pic', description: [typed('p1', 'Photo')] },
        { $type: t('player'), id: 'play', input: 'clip', plays: 'video' },
        { $type: t('form'), id: 'edit', group: 'event', does: 'change', blocks: ['drop', 'file', 'save'] },
        { $type: t('dropdown'), id: 'drop', input: 'state', label: { id: 'l1', text: 'State' } },
        { $type: t('filePicker'), id: 'file', input: 'pic', label: { id: 'l2', text: 'Picture' }, takes: 'pictures' },
        { $type: t('button'), id: 'save', words: { id: 'l3', text: 'Save' }, does: 'save' },
        {
          $type: t('component'),
          id: 'in',
          copy: 'c1',
          groups: [{ inner: 'g', outer: 'event' }],
          inputs: [{ inner: 't', outer: 'title' }],
          slots: [{ slot: 'hole', blocks: ['table'] }],
        },
        { $type: t('builtIn'), id: 'table', kind: 'table', group: 'event' },
      ],
    },
  };
}

// ── Ways to break the profile card ───────────────────────────────────
const block = (record, id) => record.contents.blocks.find((b) => b.id === id);
const breaks = {
  'an id used twice': (r) => { block(r, 'top').id = 'who'; },
  'a block that is not there': (r) => { block(r, 'box').blocks.push('nope'); },
  'a row read outside its List': (r) => { block(r, 'who').words = [{ $type: `${NAME}#fromInput`, input: 'postBody' }]; },
  'a group with no connection': (r) => { delete r.contents.groups[1].connection; },
  'a held component with nothing matched': (r) => { block(r, 'postCard').inputs = []; },
  'a copy that names no original': (r) => { delete r.contents.copies[0].source; },
  'changed words that are not there': (r) => { block(r, 'postCard').words = [{ id: 'nope', text: 'x' }]; },
  'a blank Toggle': (r) => { block(r, 'postCard').words = [{ id: 'likeIt', text: ' ' }]; },
  'a Text left out': (r) => { block(r, 'postCard').leftOut = ['words']; },
  'no name': (r) => { delete r.name; },
  'a setting that does not exist': (r) => { block(r, 'who').color = 'red'; },
};

// ── Run ──────────────────────────────────────────────────────────────
let failures = 0;
const report = (ok, line) => {
  if (!ok) failures += 1;
  console.log(`${ok ? 'OK' : 'FAIL'}: ${line}`);
};
const attempt = (record, where) => {
  try {
    check(record, where);
    return null;
  } catch (error) {
    return error.message;
  }
};

const folder = new URL('../schema/component-examples/', import.meta.url);
for (const file of readdirSync(folder).filter((f) => f.endsWith('.json')).sort()) {
  const error = attempt(JSON.parse(readFileSync(new URL(file, folder), 'utf8')), file);
  report(!error, error ?? file);
}
const error = attempt(everythingElse(), 'the made-up record');
report(!error, error ?? 'the made-up record');
const untried = Object.keys(doc.defs).filter((name) => name !== 'main' && !used.has(name));
report(!untried.length, untried.length ? `no record tries: ${untried.join(', ')}` : 'every part of the definition is tried');

for (const [what, damage] of Object.entries(breaks)) {
  const record = JSON.parse(read('component-examples/profile-card.json'));
  damage(record);
  const refusal = attempt(record, 'profile card');
  report(refusal, refusal ? `${what} is refused (${refusal})` : `${what} is not refused`);
}

const { choices } = JSON.parse(read('component.md').match(/```json\n([\s\S]*?)```/)[1]);
const checklist = read('component-examples/checklist.json');
const named = [
  ...Object.keys(choices.groups),
  ...Object.values(choices.groups).flat().flatMap((entry) => Object.keys(entry.fields)),
  ...Object.keys(choices.words),
  ...Object.keys(choices.pages),
  ...choices.leftOut,
];
const missing = named.filter((id) => !checklist.includes(`"id": "${id}"`));
report(!missing.length, missing.length ? `component.md's sample names ids the checklist lacks: ${missing}` : "component.md's sample matches the checklist");

process.exit(failures ? 1 : 0);
