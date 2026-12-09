/* WHAT TODAY SHOWS, GATHERED (2.0.0).
 *
 * Everything the Today view needs, read once per refresh: from the files and
 * their `type` properties first, and from the other plugins' APIs when they
 * are there (the Planner's today, events and projects; the Journal's entries
 * and streak; ICOR Agents' door in). Each part is null when its source is
 * missing, and its card is then not shown. No rendering here. */

'use strict';

/* global IcorKit: the ICOR kit, at the top of main.js */
const S = require('./schema');
const D = require('./dates');
const N = require('./needs');
const Intake = require('./intake');
const A = require('./attention');
const W = require('./who');
const { makeLifeIndex, linkTextsOf } = require('./life');
const { call, callAsync } = require('./suite');
const Words = require('./words');

/* One pass over the vault: every note with its type and properties, by type. */
function vaultIndex(app, schema, excluded) {
  const byType = new Map();
  const fm = new Map();
  for (const f of app.vault.getMarkdownFiles()) {
    if (excluded && excluded(f.path)) continue;
    const front = A.frontmatterOf(app, f) || {};
    fm.set(f.path, { file: f, front });
    const t = S.typeOfNote(front);
    for (const k of S.lineageOf(schema, t)) {
      if (!byType.has(k)) byType.set(k, []);
      byType.get(k).push(f);
    }
  }
  const frontOf = (p) => (fm.get(p) ? fm.get(p).front : null);
  const typeOf = (p) => S.typeOfNote(frontOf(p));
  const resolve = A.resolverOf(app);
  const life = makeLifeIndex({ schema, typeOf, frontmatter: frontOf, resolve: (t, src) => { const p = resolve(t, src, false); return p && fm.has(p) ? p : null; } });
  return { byType, frontOf, typeOf, life, of: (type) => byType.get(type) || [], resolve, memo: new Map() };
}

const nameOf = (path) => String(path || '').replace(/\.md$/, '').split('/').pop();

/* The projects, with their tasks: the Planner's when it answers, else the files'. `asked` (2.16.0, ICOR-83): what the
   Planner's projects({ status: 'all' }) already answered in this draw (the caller asks once and hands it on);
   undefined asks here. */
function gatherProjects(app, idx, planner, today, asked) {
  const fromPlanner = asked !== undefined ? asked : call(planner, 'projects', { status: 'all' });
  if (Array.isArray(fromPlanner)) {
    return { source: 'planner', projects: fromPlanner.map((p) => Object.assign({}, p, { title: p.title || nameOf(p.path) })) };
  }
  const projects = idx.of(S.T.project).map((f) => ({ path: f.path, title: f.basename, frontmatter: idx.frontOf(f.path), mtime: f.stat && f.stat.mtime }));
  const tasks = idx.of(S.T.task).map((f) => ({ path: f.path, frontmatter: idx.frontOf(f.path), mtime: f.stat && f.stat.mtime, project: idx.life.projectOfTask(f.path) }));
  const resolveGoal = (raw, src) => {
    for (const t of linkTextsOf(raw)) { const p = idx.resolve(t, src, false); if (p) return p; return t; }
    return null;
  };
  return { source: 'files', projects: N.projectsFromFiles({ projects, tasks, today, resolveGoal }) };
}

/* The day that makes a task late (3.0.2): the earliest of its due and planned days that has passed, else the one it
   has. A task planned last Thursday and due tomorrow is late since Thursday. Pure. */
function lateDayOf(due, planned, today) {
  const past = [due, planned].filter((d) => typeof d === 'string' && d && (!today || d < today)).sort();
  return past[0] || due || planned || null;
}

/* Overdue tasks that belong to no project, from the files, each with the day it was due (2.5.0). Kept on the index for
   the day (2.16.0): the index is made again whenever a note's properties change. */
function looseOverdue(idx, today) {
  if (idx.memo && idx.memo.has('loose\n' + today)) return idx.memo.get('loose\n' + today).slice();
  const out = [];
  for (const f of idx.of(S.T.task)) {
    const st = S.taskStateOf(idx.frontOf(f.path), today);
    if (!st.overdue || idx.life.projectOfTask(f.path)) continue;
    out.push({ path: f.path, title: st.title || f.basename, due: st.due, plannedDay: st.plannedDay, lateDay: lateDayOf(st.due, st.plannedDay, today) });
  }
  out.sort((a, b) => String(a.lateDay || '').localeCompare(String(b.lateDay || '')));
  if (idx.memo) idx.memo.set('loose\n' + today, out.slice());
  return out;
}

/* Today's Inbox row (2.14.2, validation weeks 2 and 3, M1): the Inbox number from the same gatherer as the Inbox view
 * and the App navigation (plugin.inboxPage, counted by Intake.countsOf), plus what Today's actions need: the daily
 * notes of this week (to open, to hand the AI) and the files waiting. `page`: what inboxPage() gave, or null (no
 * Inbox known: everything 0). */
function gatherInbox(app, page, now, daily) {
  const c = Intake.countsOf(page);
  const weekStart = D.weekStartKey(now);
  const today = D.todayKey(now);
  const inWeek = (f) => D.DAILY_NOTE_RE.test(f.basename) && f.basename >= weekStart && f.basename <= today && (!daily || f.path.startsWith(daily + '/'));
  /* 2.16.0 (ICOR-83): this week's daily notes from the live index (the page's), not a pass over the vault */
  const inRange = page && typeof page.dailyInRange === 'function' ? page.dailyInRange(weekStart, today) : null;
  const dailyFiles = Array.isArray(inRange) ? inRange.filter(inWeek) : app.vault.getMarkdownFiles().filter(inWeek);
  const waiting = [];
  for (const g of (page && page.groups) || []) for (const it of g.items || []) waiting.push(it);
  const oldest = waiting.map((it) => it.time).filter((t) => Number.isFinite(t) && t > 0);
  return Object.assign(c, {
    /* the old names, the same numbers: what is open is the Inbox number */
    open: c.total,
    /* 2.5.0: how old the oldest thing waiting in the Inbox is, in days (Today's Inbox row) */
    oldestDays: oldest.length ? D.dayIndexOfMtime(Math.min(...oldest), now) : null,
    dailyNotes: dailyFiles.map((f) => f.path).sort(),
    todayNote: (dailyFiles.find((f) => f.basename === today) || {}).path || null,
    folders: page && page.inbox ? [page.inbox] : [],
    openItems: waiting.map((it) => it.path).slice(0, 20),
  });
}

/* The sources not read yet (`consumed` not set), newest first: [{ path, time, age, kind }]. Never a file of the
 * system's (2.14.2, validation weeks 2 and 3, m2: _System's templates, the AI's folder): the Inbox view, Today, the
 * navigation and the daily side all count these. */
function unreadSources(app, schema, now = new Date(), files = null) {
  const out = [];
  /* 2.16.0 (ICOR-83): `files`, the notes of type source from the live index; else every note */
  for (const f of files || app.vault.getMarkdownFiles()) {
    if (S.isSystemPath(f.path, schema)) continue;
    const fm = A.frontmatterOf(app, f);
    if (!fm || !S.isKindOf(schema, S.typeOfNote(fm), S.T.source)) continue;
    const c = fm.consumed;
    if (c === true || (typeof c === 'string' && c.trim() && !/^(false|no|0)$/i.test(c.trim()))) continue;
    const t = f.stat ? (f.stat.ctime || f.stat.mtime) : 0;
    const kind = typeof fm.source_type === 'string' ? fm.source_type : (typeof fm.kind === 'string' ? fm.kind : (typeof fm.format === 'string' ? fm.format : null));
    out.push({ path: f.path, time: t, age: Intake.ageDays(t, now), kind: kind ? kind.charAt(0).toUpperCase() + kind.slice(1) : null });
  }
  return out.sort((a, b) => (b.time - a.time) || (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
}

/* My Life: each Key Element with its goals, the goals' projects and habits. */
function gatherLife(idx, schema, projects) {
  const statusOf = new Map(projects.map((p) => [p.path, p.status]));
  const kes = idx.of(S.T.keyElement).map((f) => ({ path: f.path, name: Words.bareName(f.basename), goals: [] }));
  const byKe = new Map(kes.map((k) => [k.path, k]));
  const loose = { path: null, name: 'Not in a Key Element yet', goals: [] };
  const goals = idx.of(S.T.goal).map((f) => {
    const front = idx.frontOf(f.path) || {};
    return { path: f.path, name: Words.bareName(f.basename), achieved: String(front.status || '').toLowerCase() === 'achieved', projects: [], habits: [] };
  });
  const byGoal = new Map(goals.map((g) => [g.path, g]));
  for (const f of idx.of(S.T.project)) {
    const status = statusOf.get(f.path) || S.projectStatusOf(idx.frontOf(f.path));
    if (status !== S.PROJECT_STATUS.active && status !== S.PROJECT_STATUS.draft) continue;
    const g = idx.life.lifeOf(f.path).goals.find((p) => byGoal.has(p));
    if (g) byGoal.get(g).projects.push({ path: f.path, name: Words.bareName(f.basename), status });
  }
  for (const f of idx.of(S.T.habit)) {
    const st = String((idx.frontOf(f.path) || {}).status || 'active').toLowerCase();
    if (st && !['active', 'started', ''].includes(st)) continue;
    const g = idx.life.lifeOf(f.path).goals.find((p) => byGoal.has(p));
    if (g) byGoal.get(g).habits.push({ path: f.path, name: Words.bareName(f.basename) });
  }
  for (const g of goals) {
    const ke = idx.life.lifeOf(g.path).keyElements.find((p) => byKe.has(p));
    (ke ? byKe.get(ke) : loose).goals.push(g);
  }
  const out = kes.slice();
  if (loose.goals.length) out.push(loose);
  return out;
}

/* DRIFTING (2.10.0, ICOR-59): the goals, projects and habits under a Key Element that nothing touched in the range,
 * for the circular Map's outer rings, each placed by its own last touch (`dayOf(path)`: days since the note last
 * changed, or null). `areas` as gatherLife gives them; `have` the paths the attention model already holds. An item
 * whose note changed inside the range is not drifting (it had no score for another reason: a bulk write, a setting).
 * They never count in a share and never go into attention.json. `minDay` (2.14.5): with a span that ended before
 * today, a change after its last day does not count as touched in it. Returns [{ path, name, type, day, keyElement, goal,
 * drift: true }], in the areas' order. Pure. */
function driftItems(areas, have, dayOf, range, minDay = 0) {
  const out = [];
  const seen = new Set();
  const add = (path, name, type, ke, goal) => {
    if (!path || seen.has(path) || (have && have.has(path))) return;
    seen.add(path);
    const d = dayOf ? dayOf(path) : null;
    if (d != null && d <= range && d >= minDay) return;
    out.push({ path, name, type, day: d == null ? null : d, keyElement: ke, goal: goal || null, drift: true });
  };
  for (const a of areas || []) {
    if (!a || !a.path) continue;
    for (const g of a.goals || []) {
      /* an achieved goal is done, and so is what served it */
      if (g.achieved) continue;
      add(g.path, g.name, S.T.goal, a.path, null);
      for (const p of g.projects || []) add(p.path, p.name, S.T.project, a.path, g.path);
      for (const h of g.habits || []) add(h.path, h.name, S.T.habit, a.path, g.path);
    }
  }
  return out;
}

/* The habits on My Life, each with what the Planner knows of it: done today
 * (its today()) and its streak and last day done (its habit(path)). Null
 * without the Planner: the card then names the habits only. */
async function gatherHabits(planner, life, plannerToday, today) {
  if (!planner) return null;
  const doneToday = new Map(((plannerToday && plannerToday.habits) || []).map((h) => [h.path, h.done === true]));
  const paths = [];
  for (const ke of life || []) for (const g of ke.goals) for (const h of g.habits) if (!paths.includes(h.path)) paths.push(h.path);
  for (const p of doneToday.keys()) if (!paths.includes(p)) paths.push(p);
  const out = [];
  for (const path of paths) {
    const h = typeof planner.habit === 'function' ? await callAsync(planner, 'habit', path) : null;
    const last = h && typeof h.last === 'string' ? h.last : null;
    const streak = h && Number.isFinite(Number(h.streak)) ? Math.max(0, Math.round(Number(h.streak))) : null;
    out.push({ path, done: doneToday.get(path) === true || last === today, streak, last });
  }
  return out;
}

/* The Journal's pinned and this week's entries and its streak, or null. */
function gatherJournal(journal, now) {
  if (!journal || typeof journal.entries !== 'function') return null;
  const pinned = call(journal, 'entries', { pinned: true }) || [];
  const week = call(journal, 'entries', { from: D.weekStartKey(now), to: D.todayKey(now) }) || [];
  const streak = call(journal, 'streak') || null;
  return { pinned: pinned.slice(0, 3), week, streak, canWrite: typeof journal.newEntry === 'function' };
}

/* Recent PDF highlights, and handwriting pages not processed yet. */
function gatherHighlights(idx, now) {
  const recent = (f) => {
    const key = String((idx.frontOf(f.path) || {}).created || '').slice(0, 10);
    const day = /^\d{4}-\d{2}-\d{2}$/.test(key) ? D.dayIndexOf(key, now) : (f.stat ? D.dayIndexOfMtime(f.stat.mtime, now) : -1);
    return day >= 0 && day <= 7 ? day : -1;
  };
  const pdf = idx.of(S.T.highlight).map((f) => ({ f, day: recent(f) })).filter((x) => x.day >= 0)
    .sort((a, b) => a.day - b.day).slice(0, 5)
    .map(({ f, day }) => {
      return { path: f.path, name: Words.highlightLabel(idx.frontOf(f.path) || {}, f.basename), day };
    });
  const ink = idx.of(S.T.handwriting).filter((f) => {
    const fm = idx.frontOf(f.path) || {};
    return !(fm.processed === true || (typeof fm.processed === 'string' && /^(true|yes)$/i.test(fm.processed)));
  }).slice(0, 5).map((f) => ({ path: f.path, name: Words.bareName(f.basename) }));
  return { pdf, ink };
}

/* What the AI did this week, from the log and the conversations. */
function gatherAi(aiWork, model) {
  if (!aiWork) return null;
  const week = (aiWork.events || []).filter((e) => e.day <= 7);
  const conversations = week.filter((e) => e.kind === 'conversation').sort((a, b) => a.day - b.day);
  const changes = week.filter((e) => e.kind === 'log');
  const counts = { together: 0, ai: 0 };
  for (const n of (model && model.nodes) || []) if (n.who === W.WHO.together || n.who === W.WHO.ai) counts[n.who] += 1;
  return { conversations: conversations.slice(0, 4), changes: changes.length, counts, any: week.length > 0 };
}

/* The member's lead bot (`type: bot`, `lead: true`): its name for the "with" buttons. `bots` (2.16.0): the notes of type
   bot from the live index, by path; else every note. */
function leadBotName(app, schema, bots = null) {
  for (const f of bots || app.vault.getMarkdownFiles()) {
    const fm = A.frontmatterOf(app, f) || {};
    if (!S.isKindOf(schema, S.typeOfNote(fm), S.T.bot)) continue;
    if (fm.lead === true || fm.lead === 'true') return (typeof fm.name === 'string' && fm.name.trim()) || f.basename;
  }
  return null;
}

/* "1.10.0" >= "1.9.3"? Numbers by part; a pre-release counts as its version. */
function versionAtLeast(v, min) {
  const a = String(v || '').split('-')[0].split('.').map((x) => parseInt(x, 10) || 0);
  const b = String(min).split('.').map((x) => parseInt(x, 10) || 0);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0);
  }
  return true;
}

/* The Planner's first version with Weekly Goals and the Highlight as today's Weekly Goal. */
const PLANNER_WEEKLY_GOALS = '1.10.0';

/* This week's Weekly Goals and today's Highlight from the Planner's today() (2.4.0, ICOR-51), or null when the
   Planner is older than 1.10.0 (it then knew weekly priorities, which Focus no longer shows) or did not answer.
   Goals keep the Planner's order, by day; the Highlight is the Weekly Goal planned on today. Pure. */
function weekGoalsOf(plannerToday, pluginVersion) {
  const t = plannerToday;
  if (!t || typeof t !== 'object' || !Array.isArray(t.weeklyGoals)) return null;
  if (pluginVersion && !versionAtLeast(pluginVersion, PLANNER_WEEKLY_GOALS)) return null;
  const goal = (g) => ({
    path: typeof g.path === 'string' ? g.path : null,
    title: String(g.title || '').trim() || 'Untitled task',
    done: g.done === true,
    plannedDay: typeof g.plannedDay === 'string' ? g.plannedDay : null,
    /* 2.5.0: the note the goal is for (a project or habit), shown beside it on Today */
    project: typeof g.linkedNote === 'string' ? g.linkedNote : null,
  });
  const goals = t.weeklyGoals.filter((g) => g && typeof g === 'object').map(goal);
  const hl = t.highlight && typeof t.highlight === 'object' && (t.highlight.path || t.highlight.title) ? goal(t.highlight) : null;
  const limit = Number.isFinite(t.weeklyGoalLimit) && t.weeklyGoalLimit > 0 ? t.weeklyGoalLimit : 5;
  return { highlight: hl, goals, count: Number.isFinite(t.weeklyGoalCount) ? t.weeklyGoalCount : goals.length, limit };
}

/* Everything for Today. `ctx`: { app, schema, suite, now, model, aiWork, readText, excluded, dailyFolder, inboxPage } */
async function gatherToday(ctx) {
  const { app, schema, suite, now, model } = ctx;
  const today = D.todayKey(now);
  /* 2.16.0 (ICOR-83): the plugin's index for this change (ctx.vaultIndex) and the Planner's projects its compute asked
     for (ctx.plannerProjects), so a draw of Today makes no pass over the vault and asks the Planner once */
  const idx = typeof ctx.vaultIndex === 'function' ? ctx.vaultIndex() : vaultIndex(app, schema, ctx.excluded);
  const planner = suite.planner;
  const plannerToday = planner && planner.today ? await callAsync(planner, 'today') : null;
  const events = planner && planner.events ? (call(planner, 'events', 2) || []) : null;
  const proj = gatherProjects(app, idx, planner, today, ctx.plannerProjects);
  const loose = looseOverdue(idx, today);
  let page = null;
  if (typeof ctx.inboxPage === 'function') { try { page = await ctx.inboxPage(now); } catch (e) { page = null; } }
  const inbox = gatherInbox(app, page, now, ctx.dailyFolder || null);
  const touched = new Map((model && model.nodes || []).map((n) => [n.path, n.lastDay]));
  const needs = N.needsYou({ projects: proj.projects, looseOverdue: loose, inbox: { open: inbox.total }, now, touched, tasksKnown: proj.source === 'planner' });
  const life = gatherLife(idx, schema, proj.projects);
  const out = {
    now,
    today,
    needs,
    overdue: loose,
    touched,
    /* 2.5.0: a note's Key Elements, goals and projects, for the detail pane */
    lifeOf: (p) => idx.life.lifeOf(p),
    line: N.statusLine(needs),
    calm: N.calmStatus({ tasksKnown: proj.source === 'planner', coreMissing: (ctx.core || []).length }),
    planner: planner ? { today: plannerToday, week: weekGoalsOf(plannerToday, planner.pluginVersion), events, hasProjects: typeof planner.projects === 'function' } : null,
    core: ctx.core || [],
    projects: proj,
    inbox,
    life,
    highlights: gatherHighlights(idx, now),
    ai: gatherAi(ctx.aiWork, model),
    lead: typeof ctx.leadName === 'function' ? ctx.leadName() : leadBotName(app, schema),
    chat: suite.chat && typeof suite.chat.openWith === 'function' ? suite.chat : null,
    /* 2.5.0: Today has no ICOR Journey or habit cards any more; their gathering stays for the API's callers */
  };
  /* 2.16.0 (ICOR-83): Today draws no Journal card; the Journal is asked only when something reads `journal` (at 20,000
     notes its entries() took 275 ms of every Today draw) */
  let journal;
  Object.defineProperty(out, 'journal', { enumerable: true, get: () => (journal === undefined ? (journal = gatherJournal(suite.journal, now)) : journal) });
  return out;
}

module.exports = { vaultIndex, gatherProjects, looseOverdue, lateDayOf, gatherInbox, unreadSources, gatherLife, driftItems, gatherHabits, gatherJournal, gatherHighlights, gatherAi, leadBotName, gatherToday, nameOf, weekGoalsOf, versionAtLeast, PLANNER_WEEKLY_GOALS };
