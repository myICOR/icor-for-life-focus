/* THE VAULT'S SCHEMA AND LAYOUT, AS FOCUS READS THEM (2.1.0).
 *
 * A note's kind is its `type` property; the kind's name, colour, icon, the
 * fields that link it to a Key Element, a goal or a project, and the values
 * its status may take come from the vault's schema. READING the vault's
 * structure is the ICOR kit's (`IcorKit`, at the top of main.js, the copy
 * every ICOR for Life plugin carries): the schema file and its changes, a
 * type's folder and colour, a folder's stage, the daily notes folder and the
 * names the four renamed folders had. This file only works out what Focus
 * needs from the schema the kit hands it; it names no schema path and no
 * folder of the kit's. Only how a kind is DRAWN on the map lives here as
 * Focus's own (SHAPES), and the ids of the suite's core types (a task is a
 * `planner-item`), which are the schema's own names, not folders.
 *
 * Pure, so the gates can test it. */

'use strict';

/* global IcorKit: the ICOR kit, defined at the top of main.js (scripts/build.mjs keeps it there) */
const Kit = IcorKit;

/* the colour of a note without a type, or of a vault without a schema */
const NEUTRAL = '#8e897d';
/* the kind of a note with no `type` */
const UNTYPED = '';

/* The suite's core types, by the id the schema gives them. */
const T = {
  keyElement: 'key-element',
  goal: 'goal',
  project: 'project',
  habit: 'habit',
  task: 'planner-item',
  journal: 'journal',
  source: 'source',
  highlight: 'pdf-highlight',
  handwriting: 'handwriting',
  conversation: 'conversation',
  log: 'log',
  bot: 'bot',
  scratchpad: 'scratchpad',
  person: 'person',
  company: 'company',
};

/* How a kind is drawn: diamond = a key, square = a thing being built,
 * triangle = a subject pointing somewhere, hexagon = a repeating cell,
 * star = a goal, ring = a person around you, a square ring = a company,
 * a small check = a task; every other kind a plain dot. A kind of one of
 * these (`extends`) is drawn like it. */
const SHAPES = {
  'key-element': 'diamond', project: 'square', topic: 'triangle', habit: 'hex', goal: 'star', person: 'ring', company: 'sqring',
};

/* The `type` a note's properties give it, or UNTYPED. */
function typeOfNote(frontmatter) {
  const v = frontmatter && frontmatter.type;
  return typeof v === 'string' && v.trim() ? v.trim() : UNTYPED;
}

/* A type and the types it is a kind of: "restaurant" -> restaurant, company. */
function lineageOf(schema, type) {
  const types = (schema && schema.types) || {};
  const out = [];
  for (let t = type, i = 0; t && i < 10 && !out.includes(t); t = types[t] && types[t].extends, i++) out.push(t);
  return out;
}

/* Whether `type` is `base` or a kind of it. */
function isKindOf(schema, type, base) {
  return !!type && lineageOf(schema, type).includes(base);
}

function shapeOf(schema, type) {
  for (const t of lineageOf(schema, type)) if (SHAPES[t]) return SHAPES[t];
  return 'dot';
}

/* A kind's name, as the schema gives it. */
function labelOf(schema, type) {
  if (!type) return 'Other notes';
  const spec = schema && schema.types && schema.types[type];
  if (spec && typeof spec.label === 'string' && spec.label.trim()) return fixAcronyms(spec.label.trim());
  return fixAcronyms(type.charAt(0).toUpperCase() + type.slice(1).replace(/-/g, ' '));
}

/* A label made from an id keeps its short words in capitals: "Pdf highlight" -> "PDF highlight" (R3-11c). */
const ACRONYMS = { pdf: 'PDF', ai: 'AI', icor: 'ICOR', url: 'URL', sqlite: 'SQLite' };
function fixAcronyms(label) {
  return String(label).replace(/\b[A-Za-z]+\b/g, (w) => ACRONYMS[w.toLowerCase()] || w);
}

/* A kind's Lucide icon, as the schema gives it, or null. */
function iconOf(schema, type) {
  for (const t of lineageOf(schema, type)) {
    const spec = schema && schema.types && schema.types[t];
    if (spec && typeof spec.icon === 'string' && spec.icon.trim()) return spec.icon.trim();
  }
  return null;
}

/* The icon a row shows, never a bare dot (2.2.3, review round 2 N5): the
 * schema's icon for the kind; a kind the schema gives no icon its own
 * (a PDF highlight: the highlighter); an untyped daily note (its name a
 * date) the daily note's icon, in the daily note's colour; any other note
 * the file icon. Returns { icon, colourType }: colourType is the kind whose
 * colour the icon wears (null: grey). Pure. */
const FALLBACK_ICONS = { 'pdf-highlight': 'highlighter', 'planner-week': 'calendar-range', 'habit-log': 'repeat', 'planner-item': 'square-check', 'planner-routine': 'list-checks' };
const DAILY_NAME_RE = /^\d{4}-\d{2}-\d{2}$/;
function rowIconOf(schema, type, path) {
  if (type) {
    const own = iconOf(schema, type);
    if (own) return { icon: own, colourType: type };
    for (const t of lineageOf(schema, type)) if (FALLBACK_ICONS[t]) return { icon: FALLBACK_ICONS[t], colourType: type };
    return { icon: 'file', colourType: type };
  }
  const base = String(path || '').replace(/\.md$/, '').split('/').pop();
  if (DAILY_NAME_RE.test(base)) return { icon: iconOf(schema, T.scratchpad) || 'calendar-days', colourType: T.scratchpad };
  return { icon: 'file', colourType: null };
}

/* My Life's kinds (the schema's `my_life`) and contacts (people, companies
 * and their kinds): the map's "My Life + contacts". */
function isEntity(schema, type) {
  if (!type) return false;
  const lineage = lineageOf(schema, type);
  const myLife = (schema && Array.isArray(schema.my_life)) ? schema.my_life : [];
  return lineage.some((t) => myLife.includes(t) || t === T.person || t === T.company);
}

/* A kind's colour: { key, hex }. The kit's: its own `color` (a palette key,
 * or a hex of the person's own), else a kind of a type its parent's, else the
 * stage of the folder it lives in; NEUTRAL without any, and in a vault
 * without a schema (plain names, neutral colours, as before). */
function classColour(schema, type) {
  const c = schema && type ? Kit.typeColorIn(schema, type) : null;
  return c ? { key: c.key, hex: c.hex } : { key: null, hex: NEUTRAL };
}

/* The colour a kind is drawn in: on ink the palette's own colour, on paper
 * the theme's darker text shade for that key (--ik-place-<key>, INKLINE's)
 * when the theme has one. `cssVar(name)` reads the theme. */
function shownColour(c, dark, cssVar) {
  if (!dark && c.key) {
    const paper = cssVar('--ik-place-' + c.key);
    if (paper) return paper;
  }
  return c.hex;
}

/* A stage's name, as the schema gives it ("control" -> Control). */
function stageLabelOf(schema, key) {
  const st = key && schema && schema.stages && schema.stages[key];
  if (st && typeof st.label === 'string' && st.label.trim()) return st.label.trim();
  return key ? key.charAt(0).toUpperCase() + key.slice(1) : null;
}

/* The order of the legend and the type chips: My Life's kinds as the schema
 * lists them, then contacts, then the rest by name, notes without a type last. */
function legendOrder(schema, types) {
  const myLife = (schema && Array.isArray(schema.my_life)) ? schema.my_life : [];
  const rank = (t) => {
    if (!t) return [3, ''];
    const i = myLife.indexOf(lineageOf(schema, t).find((x) => myLife.includes(x)));
    if (i >= 0) return [0, String(i).padStart(3, '0')];
    if (isEntity(schema, t)) return [1, labelOf(schema, t)];
    return [2, labelOf(schema, t)];
  };
  return [...types].sort((a, b) => {
    const [ra, sa] = rank(a), [rb, sb] = rank(b);
    return ra - rb || sa.localeCompare(sb);
  });
}

/* The fields of `type` (and the types it is a kind of) that link to a note
 * of kind `target`, from the schema's `links`: project -> goal: ['goal'];
 * journal -> key-element: ['key_element']. */
function linkFieldsTo(schema, type, target) {
  const out = [];
  const types = (schema && schema.types) || {};
  for (const t of lineageOf(schema, type)) {
    const links = (types[t] && types[t].links) || {};
    for (const [field, spec] of Object.entries(links)) {
      if (spec && typeof spec.to === 'string' && isKindOf(schema, spec.to, target) && !out.includes(field)) out.push(field);
    }
  }
  return out;
}

/* The field a task names the note it is for with. Tasks belong to the
 * Planner, whose `linked_note` has no target type in the schema: it may
 * point at a project, a person or a daily note. */
const TASK_LINK_FIELD = 'linked_note';

/* A project's status, as stored; the schema's values plus `draft` (the
 * suite contract of 2 Dec 2026). A project without one counts as active. */
const PROJECT_STATUS = { draft: 'draft', active: 'active', paused: 'paused', done: 'done', dropped: 'dropped' };
const PROJECT_STATUS_LABEL = { draft: 'Draft', active: 'Started', paused: 'Paused', done: 'Finished', dropped: 'Dropped' };

function projectStatusOf(frontmatter) {
  const v = frontmatter && frontmatter.status;
  const s = typeof v === 'string' ? v.trim().toLowerCase() : '';
  return s || PROJECT_STATUS.active;
}

/* A task's state from its properties: done, and the day it is planned or due. */
function taskStateOf(frontmatter, today) {
  const fm = frontmatter || {};
  const status = String(fm.status || '').toLowerCase();
  const done = fm.done_local === true || status === 'done' || status === 'completed' || status === 'closed';
  const day = (v) => {
    const m = /^(\d{4}-\d{2}-\d{2})/.exec(typeof v === 'string' ? v.trim() : '');
    return m ? m[1] : null;
  };
  const planned = day(fm.planned_day);
  const due = day(fm.due);
  const overdue = !done && !!today && ((planned && planned < today) || (due && due < today));
  return { done, plannedDay: planned, due, overdue: !!overdue, title: typeof fm.title === 'string' ? fm.title : null };
}

/* A journal entry is pinned when its `pinned` property says so. */
function isPinned(frontmatter) {
  const v = frontmatter && frontmatter.pinned;
  return v === true || v === 'true' || v === 'yes';
}

/* ------------------------------------------------------- the vault layout */

/* THE AI'S AND THE SYSTEM'S OWN FILES ARE NOT THE MEMBER'S ATTENTION
 * (release qualification R2-11). The AI's working folder (09 AI: skills,
 * bots, routines, memory, the log), the system folder (_System: schema,
 * templates, tools) and the instruction pages at the top (AGENTS, LICENSE)
 * stay off the map and the list unless the member turns on "Show the AI's
 * and the system's files". AboutMe is the member's own page and stays. */
/* The system folder (where the schema lives) and the AI's folder, from the
 * schema's own types (the log, the bots, the conversations) and the names that
 * folder had, plus the AI Team folder of a 2.x vault (Focus's own old name). */
const LEGACY_SYSTEM_FOLDERS = ['06 AI Team' /* a 2.x vault */];
const SYSTEM_ROOT_PAGES = ['agents.md', 'claude.md', 'gemini.md', 'license.md'];

/* Kinds that are the system's own bookkeeping, never something the member
 * paid attention to: ICOR Planner's week notes (2.2.2, R3-20). They stay off
 * the map, the list and the Kind control unless "Show the AI's and the
 * system's files" is on; their links still count for what they link to. */
const SYSTEM_TYPES = ['planner-week'];
function isSystemType(schema, type) {
  return !!type && SYSTEM_TYPES.some((t) => isKindOf(schema, type, t));
}
let builtIn = null;

/* The AI's folder (the log's, the bots' and the conversations' top folder in
 * the schema) under every name it had. */
function aiFoldersOf(schema) {
  const s = schema || builtIn || (builtIn = Kit.defaultSchema());
  const out = new Set();
  for (const t of [T.log, T.bot, T.conversation]) {
    const f = Kit.folderIn(s, t);
    if (f) for (const v of Kit.folderVariants(f.split('/')[0])) out.add(v);
  }
  return [...out];
}

/* 2.16.0 (ICOR-83: 1.3 s of every 8 s of typing at 20,000 notes went here, once per file per call): the folders are
   worked out once per schema object. The kit hands out a new schema object whenever the schema file changes, so a
   WeakMap keyed by it never holds an old answer; a vault without a schema (null) has its own slot. Callers get a copy. */
const systemFoldersMemo = new WeakMap();
let systemFoldersNoSchema = null;
function systemFolderSet(schema) {
  if (schema && typeof schema === 'object') {
    let hit = systemFoldersMemo.get(schema);
    if (!hit) { hit = new Set([Kit.SCHEMA_PATH.split('/')[0], ...aiFoldersOf(schema), ...LEGACY_SYSTEM_FOLDERS]); systemFoldersMemo.set(schema, hit); }
    return hit;
  }
  if (!systemFoldersNoSchema) systemFoldersNoSchema = new Set([Kit.SCHEMA_PATH.split('/')[0], ...aiFoldersOf(null), ...LEGACY_SYSTEM_FOLDERS]);
  return systemFoldersNoSchema;
}

function systemFoldersOf(schema) {
  return [...systemFolderSet(schema)];
}

/* The top-level folder a vault path sits in, or null for a note at the root. */
function topFolderOf(path) {
  const i = String(path).indexOf('/');
  return i > 0 ? path.slice(0, i) : null;
}

/* The AI's or the system's own file: in their folders (the vault's schema
 * names them; without one, the kit's), an instruction page at the top, or a
 * skill copied anywhere else. */
function isSystemPath(path, schema) {
  const top = topFolderOf(path);
  if (!top) return SYSTEM_ROOT_PAGES.includes(String(path).toLowerCase());
  if (systemFolderSet(schema).has(top)) return true;
  return /(^|\/)SKILL\.md$/i.test(path);   // a skill copied anywhere else
}

/* A saved "Excluded folders" that still equals an old default keeps working
 * (05 Assets in 2.x, 04 Assets in early 3.0, 10 Files now). */
const OLD_DEFAULT_EXCLUDES = ['05 Assets', '04 Assets'];
const FILES_FOLDER = '10 Files';
function adoptExcludeFolders(saved, hasFolder) {
  const same = Array.isArray(saved) && saved.length === 1 && OLD_DEFAULT_EXCLUDES.includes(saved[0]);
  if (!same) return saved;
  if (hasFolder(saved[0])) return saved;
  if (hasFolder(FILES_FOLDER)) return [FILES_FOLDER];
  return saved;
}

/* The Inbox: the Input stage's folders that are no type's own folder and not
 * where daily notes live (the kit says where they are). Without a schema, a
 * top-level folder whose name says Inbox. */
function inboxFoldersOf(schema, dailyFolder, topFolders) {
  const input = schema && schema.stages && schema.stages.input && Array.isArray(schema.stages.input.folders)
    ? schema.stages.input.folders : null;
  if (input) {
    const owned = new Set(Object.values((schema && schema.types) || {}).map((t) => t && t.folder).filter(Boolean));
    return input.filter((f) => !owned.has(f) && f !== dailyFolder);
  }
  return (topFolders || []).filter((f) => /\binbox\b/i.test(f));
}

module.exports = {
  NEUTRAL, UNTYPED, T, SHAPES, TASK_LINK_FIELD, PROJECT_STATUS, PROJECT_STATUS_LABEL,
  typeOfNote, lineageOf, isKindOf, shapeOf, labelOf, fixAcronyms, iconOf, rowIconOf, FALLBACK_ICONS, isEntity, classColour, stageLabelOf,
  shownColour, legendOrder, linkFieldsTo, projectStatusOf, taskStateOf, isPinned,
  LEGACY_SYSTEM_FOLDERS, SYSTEM_ROOT_PAGES, SYSTEM_TYPES, isSystemType, aiFoldersOf, systemFoldersOf, topFolderOf, isSystemPath, adoptExcludeFolders, OLD_DEFAULT_EXCLUDES,
  FILES_FOLDER, inboxFoldersOf,
};
