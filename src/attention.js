/* THE ATTENTION MODEL: what mattered, how much, when, and who did the work.
 *
 * The window is today plus the last N days. Each note appears once, with a
 * decayed score from concrete signals (file edits, daily-note mentions,
 * backlinks, opens, the AI's work), the most recent day it was touched, its
 * who-did-it mark, and where it sits in the member's life. PROJECTS ARE
 * FIRST-CLASS (2.0.0): a task's activity also counts for the project its
 * `linked_note` points to, so a project that got work this week comes to the
 * centre even when its note was never opened. Pure: everything it reads is
 * passed in, so the gates can feed it a fake vault. */

'use strict';

const S = require('./schema');
const D = require('./dates');
const W = require('./who');
const { makeLifeIndex } = require('./life');
const Words = require('./words');

const META_DIR = '.icor-for-life';
const ATTENTION_DIR = META_DIR + '/icor-for-life-focus';
const ATTENTION_PATH = ATTENTION_DIR + '/attention.json';
const ATTENTION_SCHEMA = 2;

/* What one interaction is worth, and the name its contribution carries in
   `signals`. One table, so the score and the breakdown can never disagree.
   `ai`: a change the AI log or a conversation names. `tasks` is not paid
   for here: it is what a project's tasks carried over to it. */
const SIGNAL_WEIGHTS = { mentions: 3, edits: 2, opens: 2, ai: 1, backlinks: 1 };
const SIGNALS = ['edits', 'mentions', 'backlinks', 'opens', 'ai', 'tasks'];

/* Interactions accumulate per path: the most recent day, a decayed score,
 * the same score split by signal, and the days each kind of sign was left
 * (for the who-did-it mark). */
function makeAccumulator(windowDays, halfLifeDays, minDay = 0) {
  const items = new Map();
  const blank = (path, dayIdx) => {
    const signals = {};
    for (const k of SIGNALS) signals[k] = 0;
    return { path, lastDay: dayIdx, score: 0, signals, byDay: [], days: { member: new Set(), edits: new Set(), ai: new Set(), together: new Set() } };
  };
  return {
    add(path, dayIdx, weight, signal, dayKind) {
      /* 2.14.5: `minDay` leaves out what came after a span's last day (a week the Planner opens the Map on) */
      if (dayIdx < 0 || dayIdx < minDay || dayIdx > windowDays) return;
      let it = items.get(path);
      if (!it) { it = blank(path, dayIdx); items.set(path, it); }
      if (dayIdx < it.lastDay) it.lastDay = dayIdx;
      const gained = weight * Math.pow(0.5, dayIdx / halfLifeDays);
      it.score += gained;
      if (signal && it.signals[signal] !== undefined) it.signals[signal] += gained;
      it.byDay[dayIdx] = (it.byDay[dayIdx] || 0) + gained;
      if (dayKind && it.days[dayKind]) it.days[dayKind].add(dayIdx);
    },
    ensure(path, dayIdx) {
      let it = items.get(path);
      if (!it) { it = blank(path, dayIdx); items.set(path, it); }
      return it;
    },
    items,
  };
}

function isExcluded(path, excludeFolders, includeReadmes, includeSystemFiles, schema) {
  if (!includeReadmes && /(^|\/)README\.md$/i.test(path)) return true;
  if (!includeSystemFiles && S.isSystemPath(path, schema)) return true;
  for (const f of excludeFolders || []) {
    const p = f.endsWith('/') ? f : f + '/';
    if (path === f || path.startsWith(p)) return true;
  }
  return false;
}

/* The frozen historical opens log (data.json, no longer written) and this
 * device's own (local storage), summed per day. Neither input is mutated. */
function mergeOpens(historical, device) {
  const out = {};
  for (const src of [historical, device]) {
    for (const [path, days] of Object.entries(src || {})) {
      const o = out[path] || (out[path] = {});
      for (const [key, count] of Object.entries(days || {})) o[key] = (o[key] || 0) + count;
    }
  }
  return out;
}

/* Keep the opens of the widest range (a quarter) plus a few days. */
const OPENS_KEEP_DAYS = 95;
function pruneOpensLog(log, now) {
  for (const path of Object.keys(log)) {
    for (const key of Object.keys(log[path])) {
      const idx = D.dayIndexOf(key, now);
      if (idx < 0 || idx > OPENS_KEEP_DAYS) delete log[path][key];
    }
    if (!Object.keys(log[path]).length) delete log[path];
  }
  return log;
}

/* A BULK WRITE IS NOT AN EDIT (R2-11): twenty or more files written inside
 * one minute (an install, an unzip, a script) are dated by their `created`
 * property instead of their file time. */
const BULK_WRITE_MIN = 20;
const BULK_WRITE_SPAN_MS = 60 * 1000;

function bulkWrittenPaths(files) {
  const sorted = files
    .filter((f) => f && f.stat && Number.isFinite(f.stat.mtime))
    .sort((a, b) => a.stat.mtime - b.stat.mtime);
  const out = new Set();
  let lo = 0;
  let marked = 0;
  for (let hi = 0; hi < sorted.length; hi++) {
    while (sorted[hi].stat.mtime - sorted[lo].stat.mtime > BULK_WRITE_SPAN_MS) lo++;
    if (hi - lo + 1 >= BULK_WRITE_MIN) {
      for (let k = Math.max(lo, marked); k <= hi; k++) out.add(sorted[k].path);
      marked = hi + 1;
    }
  }
  return out;
}

function frontmatterOf(app, file) {
  const cache = file && app.metadataCache && typeof app.metadataCache.getFileCache === 'function'
    ? app.metadataCache.getFileCache(file) : null;
  return (cache && cache.frontmatter) || null;
}

/* A note's first top-level heading ("# Coffee with Alex"), or null. */
function headingOf(app, file) {
  const cache = file && app.metadataCache && typeof app.metadataCache.getFileCache === 'function'
    ? app.metadataCache.getFileCache(file) : null;
  const h = cache && Array.isArray(cache.headings) ? cache.headings.find((x) => x && x.level === 1) : null;
  return h && typeof h.heading === 'string' ? h.heading : null;
}

/* The local day key in a note's `created` property, or null. */
function createdKeyOf(app, file) {
  const fm = frontmatterOf(app, file);
  const v = fm ? fm.created : null;
  const m = /^(\d{4}-\d{2}-\d{2})(?:$|[T ])/.exec(typeof v === 'string' ? v.trim() : '');
  return m ? m[1] : null;
}

/* A link's target as a vault path, the way Obsidian resolves it. */
function resolverOf(app) {
  const mc = app.metadataCache || {};
  return (linktext, sourcePath, asPath) => {
    const t = String(linktext || '').trim();
    if (!t) return null;
    if (asPath && app.vault && typeof app.vault.getAbstractFileByPath === 'function') {
      for (const p of [t, t + '.md']) {
        const f = app.vault.getAbstractFileByPath(p);
        if (f && f.extension === 'md') return f.path;
      }
      if (asPath === true) return null;
    }
    const f = typeof mc.getFirstLinkpathDest === 'function' ? mc.getFirstLinkpathDest(t, sourcePath || '') : null;
    return f && f.path ? f.path : null;
  };
}

/* Build the model from the vault.
 *   settings: windowDays, halfLifeDays, excludeFolders, includeReadmes,
 *             includeSystemFiles, countFileEdits, opens (merged), schema,
 *             minDay (2.14.5: the most recent day that counts, 0 = today)
 *   extra.aiMarks: Map<path, [{ day, who }]> (who.collectAiWork) */
function buildModel(app, settings, now, extra) {
  const ref = now || new Date();
  const schema = settings.schema || null;
  const N = settings.windowDays;
  const acc = makeAccumulator(N, settings.halfLifeDays || 3, Math.max(0, Number(settings.minDay) || 0));
  const all = app.vault.getMarkdownFiles();
  const bulk = bulkWrittenPaths(all);
  const excluded = (p) => isExcluded(p, settings.excludeFolders, settings.includeReadmes, settings.includeSystemFiles, settings.schema || null);
  const files = all.filter((f) => !excluded(f.path));
  const byPath = new Map(files.map((f) => [f.path, f]));
  const resolved = (app.metadataCache && app.metadataCache.resolvedLinks) || {};
  const fmOf = (path) => frontmatterOf(app, byPath.get(path) || (app.vault.getAbstractFileByPath ? app.vault.getAbstractFileByPath(path) : null));
  const typeOf = (path) => S.typeOfNote(fmOf(path));

  for (const f of files) {
    let editDay;
    if (bulk.has(f.path)) {
      const key = createdKeyOf(app, f);
      editDay = key ? D.dayIndexOf(key, ref) : -1;
    } else {
      editDay = D.dayIndexOfMtime(f.stat.mtime, ref);
    }
    /* 1) edits, from the file's own time (switchable) */
    if (settings.countFileEdits !== false) acc.add(f.path, editDay, SIGNAL_WEIGHTS.edits, 'edits', 'edits');
    const links = resolved[f.path] || {};
    const isDaily = D.DAILY_NOTE_RE.test(f.basename);
    const noteDay = isDaily ? D.dayIndexOf(f.basename, ref) : -1;
    for (const target of Object.keys(links)) {
      if (!byPath.has(target) || target === f.path) continue;
      /* 2) daily-note mentions, dated by the note's own day: the member's own words */
      if (isDaily && noteDay >= 0) acc.add(target, noteDay, SIGNAL_WEIGHTS.mentions, 'mentions', 'member');
      /* 3) backlinks anywhere, dated by the source's edit day */
      else if (editDay >= 0) acc.add(target, editDay, SIGNAL_WEIGHTS.backlinks, 'backlinks');
    }
  }
  /* 4) opens logged by the plugin: the member's */
  for (const [path, days] of Object.entries(settings.opens || {})) {
    if (!byPath.has(path)) continue;
    for (const [key, count] of Object.entries(days)) {
      acc.add(path, D.dayIndexOf(key, ref), SIGNAL_WEIGHTS.opens * Math.min(count, 5), 'opens', 'member');
    }
  }
  /* 5) the AI's work, from its log and the conversations */
  /* An AI never writes in daily notes (AGENTS.md): a conversation that names
     one read it, so a daily note keeps the member's mark. */
  const aiMarks = (extra && extra.aiMarks) || new Map();
  for (const [path, list] of aiMarks) {
    if (!byPath.has(path)) continue;
    if (D.DAILY_NOTE_RE.test(byPath.get(path).basename) || S.isKindOf(schema, typeOf(path), S.T.scratchpad)) continue;
    for (const m of list) acc.add(path, m.day, SIGNAL_WEIGHTS.ai, 'ai', m.who === W.WHO.together ? 'together' : 'ai');
  }

  /* 6) a task's work counts for its project */
  const resolve = resolverOf(app);
  const life = makeLifeIndex({ schema, typeOf, frontmatter: fmOf, resolve: (t, src) => {
    const p = resolve(t, src, false);
    return p && byPath.has(p) ? p : null;
  } });
  for (const it of [...acc.items.values()]) {
    const project = life.projectOfTask(it.path);
    if (!project || !byPath.has(project)) continue;
    const p = acc.ensure(project, it.lastDay);
    if (it.lastDay < p.lastDay) p.lastDay = it.lastDay;
    p.score += it.score;
    p.signals.tasks += it.score;
    it.byDay.forEach((v, d) => { if (v) p.byDay[d] = (p.byDay[d] || 0) + v; });
    for (const k of Object.keys(p.days)) for (const d of it.days[k]) p.days[k].add(d);
  }

  const nodes = [];
  for (const it of acc.items.values()) {
    const fm = fmOf(it.path) || {};
    const type = S.typeOfNote(fm);
    if (!settings.includeSystemFiles && S.isSystemType(schema, type)) continue;
    const where = life.lifeOf(it.path);
    const days = { member: [...it.days.member], edits: [...it.days.edits], ai: [...it.days.ai], together: [...it.days.together] };
    nodes.push({
      path: it.path,
      name: Words.displayName(schema, { type, basename: it.path.replace(/\.md$/, '').split('/').pop(), frontmatter: fm, heading: headingOf(app, byPath.get(it.path)) }),
      type,
      entity: S.isEntity(schema, type),
      lastDay: it.lastDay,
      score: it.score,
      signals: it.signals,
      who: W.whoOf(days),
      status: S.isKindOf(schema, type, S.T.project) ? S.projectStatusOf(fm) : null,
      keyElements: where.keyElements,
      goals: where.goals,
      projects: where.projects,
      days,
      /* 2.5.0: the decayed score per day index (0 = today), for the List's 7-day bars */
      byDay: Array.from({ length: N + 1 }, (_, d) => Math.round((it.byDay[d] || 0) * 1000) / 1000),
    });
  }
  nodes.sort((a, b) => a.path < b.path ? -1 : 1);

  /* edges among surviving nodes, both directions deduped */
  const have = new Set(nodes.map((n) => n.path));
  const edges = [];
  const seen = new Set();
  for (const src of Object.keys(resolved)) {
    if (!have.has(src)) continue;
    for (const dst of Object.keys(resolved[src])) {
      if (!have.has(dst) || src === dst) continue;
      const key = src < dst ? src + '\n' + dst : dst + '\n' + src;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push([src, dst]);
    }
  }
  /* a task to its project, drawn like a link */
  for (const n of nodes) {
    const p = life.projectOfTask(n.path);
    if (!p || !have.has(p)) continue;
    const key = n.path < p ? n.path + '\n' + p : p + '\n' + n.path;
    if (!seen.has(key)) { seen.add(key); edges.push([n.path, p]); }
  }
  return { nodes, edges, windowDays: N };
}

/* ------------------------------------------------------------ the file */

function round3(n) { return Math.round(n * 1000) / 1000; }

/* Score first, then the more recently touched, then the path. */
function rankNodes(nodes) {
  return nodes.slice().sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.lastDay !== b.lastDay) return a.lastDay - b.lastDay;
    return a.path < b.path ? -1 : 1;
  });
}

function topAttention(nodes, limit) {
  const n = Math.max(1, Math.floor(limit || 10));
  return rankNodes(nodes).slice(0, n);
}

/* One node as a row of attention.json. */
function attentionItem(node, now) {
  const s = node.signals || {};
  const signals = {};
  for (const k of SIGNALS) signals[k] = round3(s[k] || 0);
  const lastSeen = D.dayKeyAgo(node.lastDay, now);
  return {
    path: node.path,
    name: node.name,
    type: node.type,
    score: round3(node.score),
    last_seen: lastSeen,
    lastTouched: lastSeen,
    who: node.who || W.WHO.me,
    key_elements: (node.keyElements || []).slice(),
    goals: (node.goals || []).slice(),
    projects: (node.projects || []).slice(),
    signals,
  };
}

/* attention.json, version 2: every note in the window, ranked, with its
 * who-did-it mark; the projects with their roll-up; how many notes each of
 * the three marks has; the saved views. Read by the AI ("what did we work
 * on together this week?") and by scripts. */
function attentionPayload(model, settings, now, more) {
  const ref = now || new Date();
  const schema = (settings || {}).schema || null;
  const ranked = rankNodes(model.nodes || []);
  const counts = { me: 0, together: 0, ai: 0 };
  for (const n of ranked) counts[n.who || W.WHO.me] += 1;
  const extra = more || {};
  const stats = extra.projectStats || new Map();
  return {
    schema: ATTENTION_SCHEMA,
    generated_at: ref.toISOString(),
    window_days: model.windowDays,
    count_file_edits: (settings || {}).countFileEdits !== false,
    who: counts,
    items: ranked.map((n) => attentionItem(n, ref)),
    projects: ranked.filter((n) => S.isKindOf(schema, n.type, S.T.project) || n.status).map((n) => {
      const st = stats.get(n.path) || null;
      return {
        path: n.path,
        name: n.name,
        status: n.status || S.PROJECT_STATUS.active,
        score: round3(n.score),
        who: n.who || W.WHO.me,
        last_seen: D.dayKeyAgo(n.lastDay, ref),
        from_tasks: round3((n.signals && n.signals.tasks) || 0),
        open_tasks: st ? st.openTasks : null,
        overdue_tasks: st ? st.overdueTasks : null,
      };
    }),
    views: (extra.views || []).map((v) => ({ name: v.name, filters: v.filters, pinned: !!v.pinned })),
  };
}

/* The map draws at most this many notes (pairwise separation is O(n²)). */
const MAX_MAP_NODES = 300;

function capForMap(model, max) {
  const limit = max > 0 ? max : MAX_MAP_NODES;
  if (model.nodes.length <= limit) return Object.assign({}, model, { hidden: 0 });
  const keep = new Set(model.nodes.slice()
    .sort((a, b) => (b.score - a.score) || (a.lastDay - b.lastDay) || (a.path < b.path ? -1 : 1))
    .slice(0, limit)
    .map((n) => n.path));
  return {
    nodes: model.nodes.filter((n) => keep.has(n.path)),
    edges: model.edges.filter(([a, b]) => keep.has(a) && keep.has(b)),
    windowDays: model.windowDays,
    hidden: model.nodes.length - keep.size,
  };
}

module.exports = {
  META_DIR, ATTENTION_DIR, ATTENTION_PATH, ATTENTION_SCHEMA, SIGNAL_WEIGHTS, SIGNALS,
  makeAccumulator, isExcluded, mergeOpens, pruneOpensLog, OPENS_KEEP_DAYS, bulkWrittenPaths, BULK_WRITE_MIN,
  BULK_WRITE_SPAN_MS, frontmatterOf, headingOf, createdKeyOf, resolverOf, buildModel, round3, rankNodes, topAttention,
  attentionItem, attentionPayload, MAX_MAP_NODES, capForMap,
};
