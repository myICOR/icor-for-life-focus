/* FILTERS AND SAVED VIEWS (2.0.0; kept in the settings since 2.1.0).
 *
 * One set of filters drives the map and the list: the kinds shown (none
 * chosen = all), who did the work, the range in days, "started projects
 * only", and for the list how it is grouped. A saved view is a name and those
 * filters; it shows as a tab over the list, 1 to 9 switch to it, and it can
 * be pinned to Today. The views live in the plugin's own settings (data.json,
 * `views`), which Obsidian Sync carries with "community plugin settings".
 * Up to 2.0.0 they were in .icor-for-life/icor-for-life-focus/views.json, a
 * dot folder Sync leaves out; that file is read once (readOldViews) and never
 * written again. Pure apart from that read. */

'use strict';

const S = require('./schema');
const W = require('./who');
const D = require('./dates');
const { ATTENTION_DIR } = require('./attention');

/* where 2.0.0 kept the views: read once, to move them into the settings */
const OLD_VIEWS_PATH = ATTENTION_DIR + '/views.json';
const VIEWS_SCHEMA = 1;
const RANGES = [0, 7, 14, 30, 90];
const RANGE_LABEL = { 0: 'Today', 7: '7 days', 14: '14 days', 30: '30 days', 90: 'Quarter' };
const GROUPS = ['none', 'type', 'keyElement', 'goal', 'project'];
const GROUP_LABEL = { none: 'No groups', type: 'Kind', keyElement: 'Key Element', goal: 'Goal', project: 'Project' };
const MAX_VIEWS = 9;

const DEFAULT_FILTERS = Object.freeze({ types: [], who: 'all', range: 7, activeOnly: false, groupBy: 'keyElement', myLife: false });

function clampRange(v) {
  const n = Math.round(Number(v));
  if (!Number.isFinite(n) || n < 0) return DEFAULT_FILTERS.range;
  return RANGES.includes(n) ? n : RANGES.reduce((best, r) => (Math.abs(r - n) < Math.abs(best - n) ? r : best), RANGES[1]);
}

/* Any filters as read from a file or a setting, made safe. */
function normaliseFilters(f) {
  const x = f && typeof f === 'object' ? f : {};
  return {
    types: Array.isArray(x.types) ? [...new Set(x.types.filter((t) => typeof t === 'string'))] : [],
    who: W.WHO_FILTERS.includes(x.who) ? x.who : 'all',
    range: x.range == null ? DEFAULT_FILTERS.range : clampRange(x.range),
    activeOnly: x.activeOnly === true,
    groupBy: GROUPS.includes(x.groupBy) ? x.groupBy : 'keyElement',
    myLife: x.myLife === true,
  };
}

function slug(name) {
  return String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'view';
}

function normaliseView(v, taken) {
  if (!v || typeof v !== 'object') return null;
  const name = typeof v.name === 'string' ? v.name.trim().slice(0, 60) : '';
  if (!name) return null;
  let id = typeof v.id === 'string' && v.id.trim() ? v.id.trim() : slug(name);
  for (let i = 2; taken && taken.has(id); i++) id = `${slug(name)}-${i}`;
  if (taken) taken.add(id);
  return { id, name, filters: normaliseFilters(v.filters), pinned: v.pinned === true };
}

/* The saved views, made safe: at most nine views, each with a unique id and name. */
function normaliseViews(json) {
  const list = json && typeof json === 'object' && Array.isArray(json.views) ? json.views : [];
  const ids = new Set();
  const names = new Set();
  const views = [];
  for (const raw of list) {
    const v = normaliseView(raw, ids);
    if (!v || names.has(v.name.toLowerCase())) continue;
    names.add(v.name.toLowerCase());
    views.push(v);
    if (views.length >= MAX_VIEWS) break;
  }
  return { schema: VIEWS_SCHEMA, views };
}

/* The two views a member starts with (the plan's examples). */
function defaultViews() {
  return normaliseViews({
    views: [
      { name: 'This week, my projects', filters: { types: [S.T.project], who: 'me', range: 7 } },
      { name: 'Work with AI', filters: { who: 'together', range: 7 } },
    ],
  }).views;
}

/* Add a view from the current filters. A name already there is replaced. */
function addView(views, name, filters) {
  const clean = String(name || '').trim().slice(0, 60);
  if (!clean) return { views, error: 'Give the view a name.' };
  const rest = views.filter((v) => v.name.toLowerCase() !== clean.toLowerCase());
  if (rest.length >= MAX_VIEWS) return { views, error: 'Nine saved views is the most. Delete one first.' };
  const ids = new Set(rest.map((v) => v.id));
  const v = normaliseView({ name: clean, filters }, ids);
  return { views: [...rest, v], view: v };
}

function removeView(views, id) { return views.filter((v) => v.id !== id); }

function togglePin(views, id) { return views.map((v) => (v.id === id ? Object.assign({}, v, { pinned: !v.pinned }) : v)); }

/* Whether two filters show the same thing (which tab is the current one). */
function sameFilters(a, b) {
  const x = normaliseFilters(a), y = normaliseFilters(b);
  return x.who === y.who && x.range === y.range && x.activeOnly === y.activeOnly && x.groupBy === y.groupBy
    && x.myLife === y.myLife && x.types.slice().sort().join('|') === y.types.slice().sort().join('|');
}

/* The saved view a digit key (1 to 9) switches to, or null. */
function viewForKey(views, key) {
  if (!/^[1-9]$/.test(String(key))) return null;
  return views[Number(key) - 1] || null;
}

/* The nodes the filters let through. A kind matches its own chip and the
 * chips of the kinds it is a kind of. A span of days (2.14.5) keeps its own range, never rounded to one of RANGES. */
function applyFilters(nodes, filters, schema) {
  const f = normaliseFilters(filters);
  const oldest = filters && filters.span ? filters.span.range : f.range;
  const wanted = new Set(f.types);
  return nodes.filter((n) => {
    if (n.lastDay > oldest) return false;
    if (wanted.size && !S.lineageOf(schema, n.type || '').some((t) => wanted.has(t)) && !(wanted.has('') && !n.type)) return false;
    if (f.myLife && !n.entity) return false;
    if (!W.matchWho(f.who, n.who)) return false;
    if (f.activeOnly && n.status && n.status !== S.PROJECT_STATUS.active) return false;
    return true;
  });
}

/* The list, grouped. Each group keeps the ranking inside it, and the groups
 * come in the order of their best row. `nameOf(path)` names a Key Element,
 * goal or project; `labelOf(type)` names a kind. */
function groupNodes(ranked, groupBy, { nameOf, labelOf } = {}) {
  if (!groupBy || groupBy === 'none') return [{ key: '', label: '', nodes: ranked.slice() }];
  const field = { keyElement: 'keyElements', goal: 'goals', project: 'projects' }[groupBy];
  const none = { keyElement: 'No Key Element', goal: 'No goal', project: 'No project' }[groupBy];
  const groups = new Map();
  for (const n of ranked) {
    let key, label;
    if (groupBy === 'type') { key = n.type || ''; label = labelOf ? labelOf(n.type) : (n.type || 'Other notes'); }
    else {
      const p = (n[field] || [])[0] || null;
      key = p || '';
      label = p ? (nameOf ? nameOf(p) : p) : none;
    }
    if (!groups.has(key)) groups.set(key, { key, label, nodes: [] });
    groups.get(key).nodes.push(n);
  }
  const out = [...groups.values()];
  const empty = out.filter((g) => !g.key && groupBy !== 'type');
  return [...out.filter((g) => !(!g.key && groupBy !== 'type')), ...empty];
}

/* How strongly a row stands out: the top five at full strength, then fading
 * down to a floor, so what mattered most is what the eye meets first. */
function fadeOf(index) {
  if (index < 5) return { opacity: 1, scale: 1 };
  const k = Math.min(1, (index - 4) / 12);
  return { opacity: Math.round((1 - 0.55 * k) * 100) / 100, scale: Math.round((1 - 0.12 * k) * 100) / 100 };
}

/* A SPAN OF DAYS (2.14.5). Another plugin can open the Map on exactly some days: ICOR Planner's "Where the week went"
 * calls api.open('map', { from, to }) with the week it shows. The span is a look, not a setting: it is never saved,
 * the member's own range stays as it was, and the range control goes back to it in one click. `spanArg` makes the
 * argument safe ({ from, to } as day keys, from never after to) or null; `spanOf` works out, for `now`, what the
 * model needs (range: the days back to `from`; minDay: the days back to `to`, so what came after it is left out)
 * and how the span is said. Pure. */
const DAY_KEY = /^(\d{4})-(\d{2})-(\d{2})/;
const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function dayKeyArg(v) {
  if (v instanceof Date && !isNaN(v)) return D.dayKeyOf(v);
  const m = DAY_KEY.exec(typeof v === 'string' ? v.trim() : '');
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  /* 2026-02-31 is not a day */
  return d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? D.dayKeyOf(d) : null;
}

function spanArg(arg) {
  if (!arg || typeof arg !== 'object' || Array.isArray(arg)) return null;
  const a = dayKeyArg(arg.from), b = dayKeyArg(arg.to);
  if (!a || !b) return null;
  return a <= b ? { from: a, to: b } : { from: b, to: a };
}

/* Signed whole days from `key` to today: 0 today, 1 yesterday, -1 tomorrow. */
function daysBack(key, now) {
  const m = DAY_KEY.exec(key);
  const ref = now || new Date();
  const today = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
  return Math.round((today - new Date(+m[1], +m[2] - 1, +m[3])) / 86400000);
}

/* "Mon 30 Nov", with the year when the span is not all in this year. */
function shortDay(key, withYear) {
  const m = DAY_KEY.exec(key);
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return `${SHORT_DAYS[d.getDay()]} ${d.getDate()} ${SHORT_MONTHS[d.getMonth()]}${withYear ? ` ${d.getFullYear()}` : ''}`;
}

function spanYears(span, now) {
  const year = String((now || new Date()).getFullYear());
  return span.from.slice(0, 4) !== year || span.to.slice(0, 4) !== year;
}

/* "Mon 30 Nov – Sun 6 Dec"; one day alone is "Sun 6 Dec". */
function spanLabel(span, now) {
  const withYear = spanYears(span, now);
  return span.from === span.to ? shortDay(span.from, withYear) : `${shortDay(span.from, withYear)} – ${shortDay(span.to, withYear)}`;
}

function spanOf(arg, now) {
  const span = spanArg(arg);
  if (!span) return null;
  const ref = now || new Date();
  const back = daysBack(span.from, ref), last = daysBack(span.to, ref);
  const thisWeek = D.weekStartKey(ref);
  const lastWeek = D.addDaysKey(thisWeek, -7);
  const week = span.to === D.addDaysKey(span.from, 6) ? (span.from === thisWeek ? 'this week' : span.from === lastWeek ? 'last week' : null) : null;
  const label = spanLabel(span, ref);
  const withYear = spanYears(span, ref);
  return {
    from: span.from, to: span.to,
    /* a span all in the future holds nothing: minDay over range lets no day through */
    range: Math.max(0, back), minDay: back < 0 ? 1 : Math.max(0, last),
    label,
    /* "Career took about half of this week", "Career led Mon 23 Nov – Sun 29 Nov" */
    words: week || label,
    /* "Nothing this week", "Nothing between Mon 23 Nov and Sun 29 Nov" */
    when: week || (span.from === span.to ? `on ${label}` : `between ${shortDay(span.from, withYear)} and ${shortDay(span.to, withYear)}`),
  };
}

/* The views 2.0.0 saved in views.json, made safe, or null when there are none. Read once, to move them into the
 * settings; nothing writes that file any more. */
async function readOldViews(adapter) {
  try {
    if (!adapter || !(await adapter.exists(OLD_VIEWS_PATH))) return null;
    const got = normaliseViews(JSON.parse(await adapter.read(OLD_VIEWS_PATH)));
    return got.views.length ? got : null;
  } catch (e) {
    return null;
  }
}

module.exports = {
  OLD_VIEWS_PATH, VIEWS_SCHEMA, RANGES, RANGE_LABEL, GROUPS, GROUP_LABEL, MAX_VIEWS, DEFAULT_FILTERS,
  normaliseFilters, normaliseView, normaliseViews, defaultViews, addView, removeView, togglePin, sameFilters,
  viewForKey, applyFilters, groupNodes, fadeOf, readOldViews, spanArg, spanOf, spanLabel,
};
