// Checks the component record's definition, schema/place.starting.component.json. Run from
// anywhere, with no arguments:
//
//   node scripts/check-component-definition.mjs
//
// 1. The definition parses as a lexicon.
// 2. Each record in schema/component-examples/ is valid against it, uses only settings and
//    options it names, and follows the rules in schema/component.md.
// 3. Two made-up records use the parts and settings no example does, so every part and setting
//    of the definition is tried. One is a component with no records.
// 4. Deliberately broken copies of the examples and the made-up record are refused.
// 5. The sample piece in schema/component.md names only ids the checklist example has.
//
// Not covered: rule 26 beyond the copies saved inside one record, and the AppSpec's own rules in
// schema/v0.md. Exits 1 when anything fails.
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
// The validator lets unknown ones through, since a lexicon can grow. A setting shared by several
// parts with the same definition, such as showWhen, counts as tried once any part uses it.
const settingKey = (name, def) => `${name}:${JSON.stringify(def)}`;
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
      used.add(settingKey(key, def.properties[key]));
      known(value[key], def.properties[key], `${path}/${key}`);
    }
  } else if (def.knownValues && !def.knownValues.includes(value)) {
    fail(`${path}: unknown option ${value}`);
  }
}

// ── The rules in schema/component.md ─────────────────────────────────
const HOLDERS = ['stack', 'row', 'grid', 'card', 'list', 'form', 'link'];
const CONTROLS = ['form', 'button', 'toggle', 'textField', 'checkbox', 'dropdown', 'filePicker'];
const FIELDS = ['textField', 'checkbox', 'dropdown', 'filePicker'];
const OUTSIDERS = ['component', 'builtIn', 'slot'];
const CAN_LEAVE_OUT = ['form', 'button', 'toggle', 'checkbox', 'dropdown', 'link', 'builtIn'];
const BUILT_IN_INPUTS = ['labelInput', 'checkedInput', 'imageInput', 'captionInput', 'dateInput', 'choiceInput'];
// Rule 19: words that are never blank.
const NOT_BLANK = {
  button: ['words'],
  toggle: ['onWords', 'offWords'],
  textField: ['label'],
  checkbox: ['label'],
  dropdown: ['label'],
  filePicker: ['label'],
  picture: ['description'],
  avatar: ['description'],
};
// Rule 17: the kinds of input each setting takes. Words take text, number and choice inputs.
const WORD_KINDS = ['text', 'number', 'choice'];
const KINDS = {
  'date.input': ['date'],
  'picture.input': ['picture'],
  'avatar.input': ['picture'],
  'player.input': ['web-address'],
  'link.address': ['web-address', 'file'],
  'textField.input': ['text', 'number', 'date', 'web-address'],
  'checkbox.input': ['yes-no'],
  'dropdown.input': ['choice'],
  'filePicker.input': ['picture', 'file'],
  'list.input': ['list'],
  'builtIn.labelInput': ['text'],
  'builtIn.checkedInput': ['yes-no'],
  'builtIn.imageInput': ['picture'],
  'builtIn.captionInput': ['text'],
  'builtIn.dateInput': ['date'],
  'builtIn.choiceInput': ['choice'],
};
// Rule 17: the `takes` that fits each kind of input.
const TAKES = {
  text: ['one-line', 'several-lines'],
  number: ['number'],
  date: ['date'],
  'web-address': ['web-address'],
  picture: ['pictures'],
  file: ['pictures', 'any-file'],
};
// Rule 22: what each kind of built-in needs. Any other kind needs a group.
const BUILT_IN_NEEDS = {
  checklist: ['group', 'labelInput', 'checkedInput'],
  image: ['group', 'imageInput'],
  gallery: ['group', 'imageInput'],
  calendar: ['group', 'dateInput'],
  search: ['narrows'],
  filter: ['narrows', 'choiceInput'],
};
const isWebAddress = (text) => /^https?:\/\//i.test(text);
const isTyped = (piece) => !piece.$type || kindOf(piece) === 'typed';

/** The settings of a block that hold words, each as a list of pieces. */
function wordSettings(block) {
  if (kindOf(block) === 'component') return []; // its `words` name words of the held component
  const found = [];
  for (const setting of ['words', 'label', 'onWords', 'offWords', 'description', 'emptyWords', 'address']) {
    const value = block[setting];
    if (value !== undefined) found.push([setting, Array.isArray(value) ? value : [value]]);
  }
  return found;
}
const blank = (pieces) => !pieces.some((piece) => !isTyped(piece) || piece.text.trim());

function rules(contents, where, sources = []) {
  const no = (message) => fail(`${where}: ${message}`);
  const ids = [];
  const groups = new Map(contents.groups.map((g) => [g.id, g]));
  const inputs = new Map();
  for (const group of contents.groups) {
    ids.push(group.id);
    for (const input of group.inputs ?? []) {
      ids.push(input.id, ...(input.entry ?? []).map((entry) => entry.id));
      inputs.set(input.id, { ...input, group });
      for (const entry of input.entry ?? []) inputs.set(entry.id, { ...entry, group, list: input.id });
    }
  }
  for (const input of inputs.values()) {
    // Rules 5 and 6
    if (input.entry && (input.kind !== 'list' || input.list)) no(`${input.id} has entries`);
    if (input.list && input.kind === 'list') no(`${input.id} is a list inside a list`);
    if (input.whenEmpty && input.kind !== 'text') no(`${input.id} has whenEmpty and is not a text input`);
  }
  const blocks = new Map(contents.blocks.map((b) => [b.id, b]));
  const copies = new Map((contents.copies ?? []).map((c) => [c.id, c]));
  ids.push(...contents.blocks.map((b) => b.id), ...(contents.copies ?? []).map((c) => c.id));
  for (const block of contents.blocks) {
    for (const [, pieces] of wordSettings(block)) ids.push(...pieces.filter(isTyped).map((piece) => piece.id));
  }

  // Rule 1
  const twice = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (twice.length) no(`id used twice: ${twice}`);
  for (const id of ids) if (!/^[A-Za-z0-9-]+$/.test(id)) no(`id ${id} has other characters`);

  // Rules 3 and 4
  const ones = contents.groups.filter((g) => !g.many);
  if (contents.groups.some((g) => g.many && g.main)) no('a group of many is main');
  if (ones.length > 1 && ones.filter((g) => g.main).length !== 1) no('not exactly one main group');
  const root = ones.length > 1 ? ones.find((g) => g.main) : (ones[0] ?? contents.groups[0]);
  for (const group of contents.groups) {
    if ((group === root) === Boolean(group.connection)) no(`connection of ${group.id}`);
    if (group.connection && !groups.has(group.connection.group)) no(`no group ${group.connection.group}`);
  }
  for (const group of contents.groups) {
    const been = new Set();
    for (let at = group; at !== root; at = groups.get(at.connection.group)) {
      if (been.has(at.id)) no(`the connections from ${group.id} go round`);
      been.add(at.id);
    }
  }
  // Rule 10: following connections, other than not-connected ones, the first group of many reached.
  const rowOf = (group) => {
    for (let at = group; at.connection && at.connection.how !== 'not-connected'; ) {
      at = groups.get(at.connection.group);
      if (at.many) return at.id;
    }
    return null;
  };

  const seen = new Set();
  const enter = (id) => {
    if (!blocks.has(id)) no(`no block ${id}`);
    if (seen.has(id)) no(`block ${id} held twice`);
    seen.add(id);
    return blocks.get(id);
  };
  const lists = new Set();
  const saves = new Map();

  // `at` says where a block sits: the groups and list inputs of the Lists around it, the Form
  // around it, and whether it is inside a Link. `start` says whether it starts or fills a Slot.
  function walk(id, at, start) {
    const block = enter(id);
    const kind = kindOf(block);
    // Rules 11 and 12
    if (at.inLink && [...CONTROLS, ...OUTSIDERS, 'link'].includes(kind)) no(`${id} inside a Link`);
    if (at.form && [...OUTSIDERS, 'form'].includes(kind)) no(`${id} inside a Form`);
    if (!at.form && ['textField', 'filePicker'].includes(kind)) no(`${id} outside a Form`);

    // Rules 2 and 10: a group named here
    const names = (groupId) => {
      const group = groups.get(groupId) ?? no(`no group ${groupId}`);
      const row = rowOf(group);
      if (row && !at.rows.includes(row)) no(`${id} uses ${groupId} outside the List of ${row}`);
      return group;
    };
    // Rules 2, 9, 10 and 17: an input read here
    const reads = (inputId, setting) => {
      const input = inputs.get(inputId) ?? no(`no input ${inputId}`);
      names(input.group.id);
      const inForm = FIELDS.includes(kind) && at.form?.group === input.group.id;
      if (input.list ? !at.entries.includes(input.list) : input.group.many && !at.rows.includes(input.group.id) && !inForm) {
        no(`${id} reads ${inputId} outside its List`);
      }
      const kinds = setting === 'words' ? WORD_KINDS : KINDS[`${kind}.${setting}`];
      if (kinds && !kinds.includes(input.kind)) no(`${id} takes a ${input.kind} input as its ${setting}`);
      return input;
    };

    for (const [setting, pieces] of wordSettings(block)) {
      for (const piece of pieces) {
        const part = isTyped(piece) ? 'typed' : kindOf(piece);
        if (part === 'fromInput') reads(piece.input, setting === 'address' ? 'address' : 'words');
        if (part === 'count' && !names(piece.group).many) no(`${id} counts a group of one`);
        if (part === 'typeName' && piece.group) names(piece.group);
        if (part === 'page' && piece.group && names(piece.group).many && !at.rows.includes(piece.group)) no(`${id} opens a page with ${piece.group} outside its List`); // Rule 15
        if (part === 'typed' && setting === 'address' && !isWebAddress(piece.text)) no(`${id} goes to ${piece.text}`); // Rule 18
      }
    }
    // Rule 19
    for (const setting of NOT_BLANK[kind] ?? []) if (blank(block[setting])) no(`${id}'s ${setting} is blank`);

    if (kind !== 'builtIn' && block.input) reads(block.input, 'input');
    if (block.takes && !TAKES[inputs.get(block.input).kind].includes(block.takes)) no(`${id} takes ${block.takes} for a ${inputs.get(block.input).kind} input`);
    if (block.showWhen) {
      if (kindOf(block.showWhen) === 'inputIs') {
        const input = reads(block.showWhen.input, 'showWhen');
        if (['yes', 'no'].includes(block.showWhen.is) && input.kind !== 'yes-no') no(`${id} asks whether ${input.id} is ${block.showWhen.is}`);
      } else if (!names(block.showWhen.group).many) {
        no(`${id} asks whether a group of one has records`);
      }
    }

    const group = block.group && names(block.group);
    // Rule 8
    if (kind === 'list') {
      if (Boolean(block.group) === Boolean(block.input)) no(`${id} names a group or an input, not both`);
      if (group && !group.many) no(`${id} repeats a group of one`);
      if (group && lists.has(group.id)) no(`two Lists of ${group.id}`);
      if (group) lists.add(group.id);
    }
    // Rule 13
    if (at.form && FIELDS.includes(kind) && inputs.get(block.input).group.id !== at.form.group) no(`${id} fills an input of another group`);
    // Rule 14
    if (kind === 'button' && block.does === 'save') {
      if (!at.form) no(`${id} saves outside a Form`);
      else saves.set(at.form.id, saves.get(at.form.id) + 1);
    }
    if (kind === 'form') saves.set(id, 0);
    if (kind === 'form' && block.does === 'add' && group === root && !group.many) no(`${id} adds the main group`);
    // Rule 15
    if ((kind === 'button' && block.does === 'delete') || (kind === 'form' && block.does === 'change')) {
      if (!group) no(`${id} names no group`);
    }
    if (group && ['button', 'form'].includes(kind) && block.does !== 'save' && block.does !== 'add') {
      if (group.many && !at.rows.includes(group.id)) no(`${id} acts on ${group.id} outside its List`);
    }
    // Rule 16
    if (kind === 'toggle' && group.connection?.how !== 'linked') no(`${id}'s group is not linked`);
    // Rules 20 and 21
    if (kind === 'slot' && (block.startsWith ?? []).length > 1) no(`${id} starts with more than one block`);
    if (['picture', 'player'].includes(kind) && !block.input) no(`${id} names no input`);
    // Rule 22
    if (kind === 'builtIn') {
      for (const setting of BUILT_IN_NEEDS[block.kind] ?? ['group']) if (!block[setting]) no(`${id}, a ${block.kind}, has no ${setting}`);
      const narrowed = block.narrows && blocks.get(block.narrows);
      if (block.narrows && (!narrowed || kindOf(narrowed) !== 'list')) no(`${id} narrows no List`);
      const owner = block.kind === 'filter' ? narrowed.group : block.group;
      for (const setting of BUILT_IN_INPUTS.filter((s) => block[s])) {
        const input = inputs.get(block[setting]) ?? no(`no input ${block[setting]}`);
        if (input.group.id !== owner) no(`${id}'s ${setting} is not of its group`);
        if (!KINDS[`builtIn.${setting}`].includes(input.kind)) no(`${id} takes a ${input.kind} input as its ${setting}`);
      }
    }

    // What starts or fills a Slot is a component or a built-in.
    if (start && !['component', 'builtIn'].includes(kind)) no(`${id} can't go in a Slot`);
    if (kind === 'component') {
      held(block, at, start === 'start', names);
      for (const fill of block.slots ?? []) for (const filler of fill.blocks) walk(filler, at, 'fill');
    }
    if (kind === 'slot') for (const starter of block.startsWith ?? []) walk(starter, at, 'start');

    if (block.blocks && !HOLDERS.includes(kind)) no(`${id} holds blocks`);
    const inner = {
      rows: kind === 'list' && block.group ? [...at.rows, block.group] : at.rows,
      entries: kind === 'list' && block.input ? [...at.entries, block.input] : at.entries,
      form: kind === 'form' ? block : at.form,
      inLink: at.inLink || kind === 'link',
    };
    for (const held of block.blocks ?? []) walk(held, inner, false);
  }

  // Rules 23, 24 and 27: a held component's groups and inputs
  function held(block, at, start, names) {
    const copy = copies.get(block.copy) ?? no(`no copy ${block.copy}`);
    const innerGroups = new Map(copy.contents.groups.map((g) => [g.id, g]));
    const outerOf = (innerId) => (block.groups ?? []).find((m) => m.inner === innerId)?.outer;
    for (const match of block.groups ?? []) {
      const inner = innerGroups.get(match.inner) ?? no(`${block.id}: no group ${match.inner}`);
      const outer = names(match.outer);
      if (!inner.many && outer.many && !at.rows.includes(outer.id)) no(`${block.id}: one record from a group of many`);
      if (inner.many && !outer.many) no(`${block.id}: many records from a group of one`);
      const link = inner.connection;
      const other = link && outerOf(link.group);
      if (other) {
        const joins = (a, b) => groups.get(a).connection?.group === b && groups.get(a).connection.how === link.how;
        if (!joins(outer.id, other) && !joins(other, outer.id)) no(`${block.id}: ${match.inner} is connected another way`);
      }
    }
    for (const inner of copy.contents.groups) {
      if (!outerOf(inner.id) && !start) no(`${block.id}: group ${inner.id} unmatched`);
      for (const input of inner.inputs ?? []) {
        const fill = (block.inputs ?? []).find((m) => m.inner === input.id);
        if (!fill && input.required && !start) no(`${block.id}: required input ${input.id} unmatched`);
        if (fill && (inputs.get(fill.outer) ?? no(`no input ${fill.outer}`)).kind !== input.kind) no(`${block.id}: input ${input.id} is another kind`);
      }
    }
  }

  walk(contents.outermost, { rows: [], entries: [], form: null, inLink: false }, false);
  for (const id of blocks.keys()) if (!seen.has(id)) no(`nothing holds block ${id}`);
  for (const [form, count] of saves) if (count !== 1) no(`${form} has ${count} Buttons that save`);

  // Rules 25 and 26
  for (const copy of copies.values()) {
    if (!copy.source && !copy.madeFrom) no(`copy ${copy.id} names no original`);
    if (copy.source && sources.includes(copy.source.uri)) no(`copy ${copy.id} holds itself`);
    rules(copy.contents, `${where}/${copy.id}`, copy.source ? [...sources, copy.source.uri] : sources);
  }
  heldRules(contents, no);
}

/** Rules 28 to 30: what an author changed in, left out of, or put into a component they hold. */
function heldRules(contents, no) {
  const copyOf = (of, block) => (of.copies ?? []).find((c) => c.id === block.copy)?.contents;
  const holderOf = (of, id) => of?.blocks.find((b) => b.id === id && kindOf(b) === 'component');
  // Follows a path such as postCard/like to the contents that hold its last id.
  const follow = (of, path) => {
    const [first, ...rest] = path.split('/');
    if (!rest.length) return { of, id: first };
    const block = holderOf(of, first);
    return block ? follow(copyOf(of, block), rest.join('/')) : { id: first };
  };
  // Whether no component on the way to a Slot filled it.
  const leftEmpty = (of, path) => {
    const [first, ...rest] = path.split('/');
    const block = rest.length && holderOf(of, first);
    if (!block) return true;
    if ((block.slots ?? []).some((fill) => fill.slot === rest.join('/'))) return false;
    return leftEmpty(copyOf(of, block), rest.join('/'));
  };
  for (const block of contents.blocks.filter((b) => kindOf(b) === 'component')) {
    const copy = copyOf(contents, block);
    for (const change of block.words ?? []) {
      const { of, id } = follow(copy, change.id);
      let found;
      for (const inner of of?.blocks ?? []) {
        for (const [setting, pieces] of wordSettings(inner)) {
          if (pieces.some((piece) => isTyped(piece) && piece.id === id)) found = { kind: kindOf(inner), setting, pieces };
        }
      }
      if (!found) no(`${block.id}: no words ${change.id}`);
      const after = found.pieces.map((piece) => (isTyped(piece) && piece.id === id ? { ...piece, text: change.text } : piece));
      if ((NOT_BLANK[found.kind] ?? []).includes(found.setting) && blank(after)) no(`${block.id}: ${change.id} is blank`);
      if (found.setting === 'address' && change.text && !isWebAddress(change.text)) no(`${block.id}: ${change.id} goes to ${change.text}`);
    }
    for (const path of block.leftOut ?? []) {
      const { of, id } = follow(copy, path);
      const inner = of?.blocks.find((b) => b.id === id) ?? no(`${block.id}: no block ${path}`);
      if (!CAN_LEAVE_OUT.includes(kindOf(inner))) no(`${block.id}: ${path} can't be left out`);
    }
    const filled = new Set();
    for (const fill of block.slots ?? []) {
      const { of, id } = follow(copy, fill.slot);
      const slot = of?.blocks.find((b) => b.id === id && kindOf(b) === 'slot') ?? no(`${block.id}: no Slot ${fill.slot}`);
      if (filled.has(fill.slot) || !leftEmpty(copy, fill.slot)) no(`${block.id}: Slot ${fill.slot} is already filled`);
      filled.add(fill.slot);
      if (!slot.several && fill.blocks.length > 1) no(`${block.id}: Slot ${fill.slot} holds one block`);
    }
  }
}

function check(record, where) {
  lexicons.assertValidRecord(NAME, record);
  known(record, { type: 'object', properties: doc.defs.main.record.properties }, where);
  rules(record.contents, where);
}

// ── Made-up records with the parts and settings no example uses ──────
const t = (name) => `${NAME}#${name}`;
const typed = (id, text) => ({ $type: t('typed'), id, text });
const fromInput = (input) => ({ $type: t('fromInput'), input });
const source = {
  uri: 'at://did:plc:ana/place.starting.component/3lx',
  cid: 'bafyreihdwdcefgh4dqkjv67uzcmw7ojee6xedzdetojuzjevtenxquvyku',
};
const dates = { createdAt: '2026-12-21T12:00:00.000Z', updatedAt: '2026-12-21T12:00:00.000Z' };

function everythingElse() {
  // A heading with a Slot, held inside a wrapper whose author edited it.
  const heading = {
    groups: [],
    outermost: 's',
    blocks: [
      { $type: t('stack'), id: 's', blocks: ['h', 'hole'] },
      { $type: t('heading'), id: 'h', words: [typed('hw', 'Hello')] },
      { $type: t('slot'), id: 'hole', name: 'Below', several: true },
    ],
  };
  const wrapper = {
    groups: [],
    outermost: 'w',
    copies: [{ id: 'c1', name: 'Heading', source, contents: heading }],
    blocks: [
      { $type: t('card'), id: 'w', spacing: 'small', blocks: ['inner'] },
      { $type: t('component'), id: 'inner', copy: 'c1' },
    ],
  };
  return {
    $type: NAME,
    name: 'Event',
    listed: false,
    ...dates,
    madeFrom: { original: source, name: 'Event card' },
    contents: {
      groups: [
        {
          id: 'event',
          name: 'Event',
          many: false,
          main: true,
          inputs: [
            { id: 'title', name: 'Title', kind: 'text', required: true, whenEmpty: 'handle' },
            { id: 'pic', name: 'Picture', kind: 'picture' },
            { id: 'clip', name: 'Clip', kind: 'web-address' },
            { id: 'state', name: 'State', kind: 'choice' },
            { id: 'open', name: 'Open', kind: 'yes-no' },
            { id: 'steps', name: 'Steps', kind: 'list', entry: [{ id: 'step', name: 'Step', kind: 'text' }] },
          ],
          madeFor: [
            {
              recordType: 'community.lexicon.calendar.event',
              fields: [
                { input: 'title', field: 'name' },
                { input: 'open', field: 'status', checkedValue: 'open', uncheckedValue: 'closed' },
              ],
            },
          ],
        },
        {
          id: 'host',
          name: 'Host',
          many: false,
          connection: { group: 'event', how: 'same-person' },
          inputs: [{ id: 'hostName', name: 'Name', kind: 'text', whenEmpty: 'handle' }],
        },
        {
          id: 'tasks',
          name: 'Tasks',
          many: true,
          connection: { group: 'event', how: 'linked' },
          inputs: [
            { id: 'task', name: 'Task', kind: 'text' },
            { id: 'done', name: 'Done', kind: 'yes-no' },
            { id: 'due', name: 'Due', kind: 'date' },
            { id: 'sort', name: 'Sort', kind: 'choice' },
            { id: 'shot', name: 'Photo', kind: 'picture' },
            { id: 'caption', name: 'Caption', kind: 'text' },
          ],
        },
        {
          id: 'news',
          name: 'News',
          many: true,
          connection: { group: 'event', how: 'not-connected' },
          inputs: [{ id: 'headline', name: 'Headline', kind: 'text' }],
        },
      ],
      outermost: 'all',
      copies: [{ id: 'c2', name: 'Wrapper', madeFrom: { original: source, name: 'Wrapper' }, contents: wrapper }],
      blocks: [
        {
          $type: t('stack'),
          id: 'all',
          spacing: 'large',
          align: 'center',
          blocks: ['top', 'note', 'photo', 'play', 'more', 'details', 'stepList', 'edit', 'taskList', 'cal', 'pics', 'filt', 'newsGrid', 'wrap', 'extra'],
        },
        { $type: t('row'), id: 'top', spacing: 'small', wrap: true, blocks: ['heading', 'line', 'byHost'] },
        { $type: t('heading'), id: 'heading', words: [fromInput('title')] },
        { $type: t('divider'), id: 'line' },
        { $type: t('text'), id: 'byHost', look: 'quieter', words: [typed('by', 'By '), fromInput('hostName')] },
        {
          $type: t('notice'),
          id: 'note',
          look: 'info',
          words: [typed('a', 'An open '), { $type: t('typeName'), group: 'event' }],
          showWhen: { $type: t('inputIs'), input: 'open', is: 'yes' },
        },
        { $type: t('picture'), id: 'photo', input: 'pic', shape: 'wide', description: [typed('p1', 'Photo')] },
        { $type: t('player'), id: 'play', input: 'clip', plays: 'video' },
        { $type: t('link'), id: 'more', address: typed('moreAddress', 'https://example.com/events'), blocks: ['moreText'] },
        { $type: t('text'), id: 'moreText', words: [typed('moreWords', 'More events')] },
        { $type: t('link'), id: 'details', address: { $type: t('page'), group: 'event' }, blocks: ['detailsText'] },
        { $type: t('text'), id: 'detailsText', words: [typed('detailsWords', 'Details')] },
        { $type: t('list'), id: 'stepList', input: 'steps', blocks: ['stepText'] },
        { $type: t('text'), id: 'stepText', words: [fromInput('step')] },
        { $type: t('form'), id: 'edit', group: 'event', does: 'change', blocks: ['name', 'drop', 'isOpen', 'file', 'save'] },
        { $type: t('textField'), id: 'name', input: 'title', takes: 'several-lines', label: [typed('l0', 'Title')] },
        { $type: t('dropdown'), id: 'drop', input: 'state', label: [typed('l1', 'State')] },
        { $type: t('checkbox'), id: 'isOpen', input: 'open', label: [typed('l2', 'Open')] },
        { $type: t('filePicker'), id: 'file', input: 'pic', takes: 'pictures', label: [typed('l3', 'Picture')] },
        { $type: t('button'), id: 'save', does: 'save', words: [typed('l4', 'Save')] },
        { $type: t('list'), id: 'taskList', group: 'tasks', layout: 'grid', cells: 'large', blocks: ['taskCard'] },
        { $type: t('card'), id: 'taskCard', blocks: ['taskText', 'taskDue', 'taskOpen'] },
        { $type: t('text'), id: 'taskText', words: [fromInput('task')] },
        { $type: t('date'), id: 'taskDue', input: 'due', format: 'date-and-time' },
        { $type: t('button'), id: 'taskOpen', does: 'open-page', group: 'tasks', look: 'outlined', words: [typed('l5', 'Open '), fromInput('task')] },
        { $type: t('builtIn'), id: 'cal', kind: 'calendar', group: 'tasks', dateInput: 'due', labelInput: 'task' },
        { $type: t('builtIn'), id: 'pics', kind: 'gallery', group: 'tasks', imageInput: 'shot', captionInput: 'caption' },
        { $type: t('builtIn'), id: 'filt', kind: 'filter', narrows: 'taskList', choiceInput: 'sort' },
        { $type: t('grid'), id: 'newsGrid', cells: 'small', blocks: ['newsList'] },
        { $type: t('list'), id: 'newsList', group: 'news', layout: 'side-by-side', blocks: ['headlineText'] },
        { $type: t('text'), id: 'headlineText', words: [fromInput('headline')] },
        {
          $type: t('component'),
          id: 'wrap',
          copy: 'c2',
          words: [{ id: 'inner/hw', text: 'Hi' }],
          slots: [{ slot: 'inner/hole', blocks: ['table'] }],
        },
        { $type: t('builtIn'), id: 'table', kind: 'table', group: 'event' },
        { $type: t('slot'), id: 'extra', name: 'Extra', startsWith: ['checks'] },
        { $type: t('builtIn'), id: 'checks', kind: 'checklist', group: 'tasks', labelInput: 'task', checkedInput: 'done' },
      ],
    },
  };
}

function welcomeBanner() {
  return {
    $type: NAME,
    name: 'Welcome banner',
    ...dates,
    contents: {
      groups: [],
      outermost: 'banner',
      blocks: [
        { $type: t('card'), id: 'banner', blocks: ['hello', 'glad'] },
        { $type: t('heading'), id: 'hello', words: [typed('helloWords', 'Welcome')] },
        { $type: t('text'), id: 'glad', look: 'bold', words: [typed('gladWords', "Glad you're here.")] },
      ],
    },
  };
}

// ── Ways to break the records ────────────────────────────────────────
const example = (file) => () => JSON.parse(read(`component-examples/${file}`));
const records = {
  'profile card': example('profile-card.json'),
  'post card': example('post-card.json'),
  checklist: example('checklist.json'),
  'made-up record': everythingElse,
};
const block = (record, id) => record.contents.blocks.find((b) => b.id === id);
const group = (record, id) => record.contents.groups.find((g) => g.id === id);
const add = (record, holder, ...blocks) => {
  block(record, holder).blocks.push(...blocks.map((b) => b.id));
  record.contents.blocks.push(...blocks);
};
const breaks = [
  ['profile card', 'an id used twice', (r) => { block(r, 'top').id = 'who'; }],
  ['profile card', 'a block that is not there', (r) => { block(r, 'box').blocks.push('nope'); }],
  ['profile card', 'a row read outside its List', (r) => { block(r, 'who').words = [fromInput('postBody')]; }],
  ['profile card', 'a group with no connection', (r) => { delete group(r, 'posts').connection; }],
  ['profile card', 'a held component with nothing matched', (r) => { block(r, 'postCard').inputs = []; }],
  ['profile card', 'a held group connected another way', (r) => { group(r, 'postLikes').connection.how = 'same-person'; }],
  ['profile card', 'a copy that names no original', (r) => { delete r.contents.copies[0].source; }],
  ['profile card', 'changed words that are not there', (r) => { block(r, 'postCard').words = [{ id: 'nope', text: 'x' }]; }],
  ['profile card', 'a blank Toggle', (r) => { block(r, 'postCard').words = [{ id: 'likeIt', text: ' ' }]; }],
  ['profile card', 'a Text left out', (r) => { block(r, 'postCard').leftOut = ['words']; }],
  ['profile card', 'a count outside its row', (r) => { add(r, 'box', { $type: t('badge'), id: 'n', words: [{ $type: t('count'), group: 'postLikes' }] }); }],
  ['profile card', 'no name', (r) => { delete r.name; }],
  ['profile card', 'a setting that does not exist', (r) => { block(r, 'who').color = 'red'; }],
  ['post card', 'a Toggle whose group is not linked', (r) => { group(r, 'likes').connection.how = 'same-person'; }],
  ['post card', 'a Form that adds the main group', (r) => {
    add(r, 'box', { $type: t('form'), id: 'more', group: 'post', does: 'add', blocks: ['f', 's'] });
    r.contents.blocks.push(
      { $type: t('textField'), id: 'f', input: 'body', label: [typed('fl', 'Words')] },
      { $type: t('button'), id: 's', does: 'save', words: [typed('sw', 'Post')] },
    );
  }],
  ['checklist', 'a group of many marked main', (r) => { group(r, 'items').main = true; }],
  ['checklist', 'two Lists of one group', (r) => { add(r, 'all', { $type: t('list'), id: 'again', group: 'items', blocks: [] }); }],
  ['checklist', 'a Text in an add Form reading a row', (r) => { add(r, 'addForm', { $type: t('text'), id: 'peek', words: [fromInput('item')] }); }],
  ['checklist', 'a Form with no Save button', (r) => {
    block(r, 'addForm').blocks = ['newItem'];
    r.contents.blocks = r.contents.blocks.filter((b) => b.id !== 'save');
  }],
  ['checklist', 'a checkbox on a text input', (r) => { block(r, 'tick').input = 'item'; }],
  ['checklist', 'a blank label', (r) => { block(r, 'newItem').label = [typed('newLabel', ' ')]; }],
  ['checklist', 'a link to a script', (r) => {
    add(r, 'all', { $type: t('link'), id: 'bad', address: typed('badAddress', 'javascript:alert(1)'), blocks: ['badText'] });
    r.contents.blocks.push({ $type: t('text'), id: 'badText', words: [typed('badWords', 'Go')] });
  }],
  ['checklist', 'a search box with nothing to narrow', (r) => { delete block(r, 'find').narrows; }],
  ['made-up record', 'whenEmpty on a picture input', (r) => { group(r, 'event').inputs[1].whenEmpty = 'handle'; }],
  ['made-up record', 'a step read outside its List', (r) => { add(r, 'all', { $type: t('text'), id: 'loose', words: [fromInput('step')] }); }],
  ['made-up record', 'a field that fills another group', (r) => { block(r, 'name').input = 'hostName'; }],
  ['made-up record', 'any file for a picture input', (r) => { block(r, 'file').takes = 'any-file'; }],
  ['made-up record', 'a page opened with a row outside its List', (r) => {
    add(r, 'all', { $type: t('link'), id: 'stray', address: { $type: t('page'), group: 'tasks' }, blocks: ['strayText'] });
    r.contents.blocks.push({ $type: t('text'), id: 'strayText', words: [typed('strayWords', 'A task')] });
  }],
  ['made-up record', 'a Picture with no input', (r) => { delete block(r, 'photo').input; }],
  ['made-up record', 'a Slot that starts with two blocks', (r) => {
    block(r, 'extra').startsWith.push('table2');
    r.contents.blocks.push({ $type: t('builtIn'), id: 'table2', kind: 'table', group: 'event' });
  }],
  ['made-up record', 'a Slot its own author filled', (r) => {
    r.contents.copies[0].contents.blocks[1].slots = [{ slot: 'hole', blocks: ['own'] }];
    r.contents.copies[0].contents.blocks.push({ $type: t('component'), id: 'own', copy: 'c1' });
  }],
];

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
for (const [what, make] of [['the made-up record', everythingElse], ['the welcome banner, with no records', welcomeBanner]]) {
  const error = attempt(make(), what);
  report(!error, error ?? what);
}
const untried = [];
const listed = new Set();
for (const [name, def] of Object.entries(doc.defs)) {
  if (name !== 'main' && !used.has(name)) untried.push(name);
  for (const [key, setting] of Object.entries(def.properties ?? def.record?.properties ?? {})) {
    const k = settingKey(key, setting);
    if (!used.has(k) && !listed.has(k)) untried.push(`${name}.${key}`);
    listed.add(k);
  }
}
report(!untried.length, untried.length ? `no record tries: ${untried.join(', ')}` : 'every part and setting of the definition is tried');

for (const [on, what, damage] of breaks) {
  const record = records[on]();
  damage(record);
  const refusal = attempt(record, on);
  report(refusal, refusal ? `${what} is refused (${refusal})` : `${what} is not refused`);
}

const { choices } = JSON.parse(read('component.md').match(/```json\n([\s\S]*?)```/)[1]);
const checklist = read('component-examples/checklist.json');
const named = [
  ...Object.keys(choices.groups),
  ...Object.values(choices.groups).flat().flatMap((entry) => Object.keys(entry.fields)),
  ...Object.keys(choices.words ?? {}),
  ...Object.keys(choices.pages ?? {}),
  ...(choices.leftOut ?? []),
];
const missing = named.filter((id) => !checklist.includes(`"id": "${id}"`));
report(!missing.length, missing.length ? `component.md's sample names ids the checklist lacks: ${missing}` : "component.md's sample matches the checklist");

process.exit(failures ? 1 : 0);
