/* THE INKLINERL SHAPE OF FOCUS (2.5.0): what Today, Map and List show, worked out without drawing anything.
 *
 * 4 Dec 2026: Focus was "currently confusing … might be much more straightforward". The redesign (the Linear
 * study's plan §4, mockups focus2-today, focus2-map and focus2-list) gives all three views one shell: a title, one
 * status line, the work in groups in order of urgency, the selected item in Context (2.9.0) with its actions and keys.
 * Everything a gate can check lives here, pure: the sections of Today and their rows, each area's share of the
 * attention, the Map's status line, the attention tiers, the who counts, the 7-day bars, the day words, and the
 * arrow-key walk over rows and cells. */

'use strict';

const S = require('./schema');
const D = require('./dates');
const W = require('./who');
const Intake = require('./intake');

/* How many projects Today lists before "n more". */
const PROJECTS_SHOWN = 5;
/* How many cells an area shows on the Map before "n more". */
const AREA_SHOWN = 24;
/* The view switch: Today · Map · List, keys 1 2 3. */
const VIEW_KEYS = { 1: 'today', 2: 'map', 3: 'list' };

const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/* "today", "yesterday", a weekday within the week ("Tue"), a date beyond it ("21 Nov"). Pure. */
function dayWord(dayIdx, now) {
  const ref = now || new Date();
  if (dayIdx == null || dayIdx < 0) return '';
  if (dayIdx === 0) return 'today';
  if (dayIdx === 1) return 'yesterday';
  const d = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - dayIdx);
  if (dayIdx < 7) return SHORT_DAYS[d.getDay()];
  return `${d.getDate()} ${SHORT_MONTHS[d.getMonth()]}`;
}

/* A day key as Today says it beside a task: "today", "Wed", "21 Nov" (past or this week). Pure. */
function dayKeyWord(key, now) {
  const ref = now || new Date();
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(key || ''));
  if (!m) return '';
  const idx = D.dayIndexOf(key, ref);
  if (idx >= 0) return dayWord(idx, ref);
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  const ahead = Math.round((d - new Date(ref.getFullYear(), ref.getMonth(), ref.getDate())) / 86400000);
  if (ahead === 1) return 'tomorrow';
  if (ahead < 7) return SHORT_DAYS[d.getDay()];
  return `${d.getDate()} ${SHORT_MONTHS[d.getMonth()]}`;
}

/* A past day of an OPEN task as Today warns about it (2.12.0, 5 Dec 2026: "show overdue/past dates red"): the
   word always comes with the red, never the colour alone. "Yesterday" for the day before, "Overdue · Wed" or
   "Overdue · 21 Nov" for an older one, "Overdue" when the day is not known but the task is late. A done task, a day
   today or ahead: null (past days on done tasks stay neutral). Pure. */
function lateText(key, now, { done = false, late = false } = {}) {
  if (done) return null;
  const idx = D.dayIndexOf(key, now || new Date());
  if (idx === 1) return 'Yesterday';
  if (idx > 1) return `Overdue · ${dayKeyWord(key, now)}`;
  return late && idx < 0 && !/^\d{4}-\d{2}-\d{2}/.test(String(key || '')) ? 'Overdue' : null;
}

/* ------------------------------------------------------------------ Today */

/* How many things need you, as Today lists them: each overdue task, the Inbox when it has overflowed, each project. */
function needCount(data) {
  const needs = data.needs || [];
  const overdue = (data.overdue || []).length;
  return needs.filter((n) => n.kind !== 'overdue').length + (needs.some((n) => n.kind === 'overdue') ? overdue : 0);
}

/* The status line of Today: "Friday 4 December · 0 of 6 h planned · 28 things need you", as parts so the numbers can
   stand out. Without the Planner there is no planned time; with nothing to do it says so. Pure. */
function todayStatus(data) {
  const parts = [{ text: D.longDate(data.now) }];
  const t = data.planner && data.planner.today;
  if (t) {
    const planned = Math.max(0, t.plannedMinutes || 0);
    const cap = Math.max(0, t.capacityMinutes || 0);
    const num = cap ? `${hours(planned)} of ${hours(cap)}` : hours(planned);
    parts.push({ strong: num, text: ' planned' });
  }
  const n = needCount(data);
  if (n) parts.push({ strong: String(n), text: n === 1 ? ' thing needs you' : ' things need you' });
  else parts.push({ text: (data.calm && data.calm.line) || 'Everything is under control' });
  return parts;
}

/* Minutes as the status line says them: "0", "6 h", "1 h 30". */
function hours(min) {
  const n = Math.max(0, Math.round(Number(min) || 0));
  if (!n) return '0';
  const h = Math.floor(n / 60), m = n % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`;
}

/* The sections of Today, in order of urgency: Your day, Overdue, Inbox, then the projects that need you. A section
 * with nothing in it is left out. Each row is { id, kind, title, meta: [..], ... } with what Context needs.
 * `opts.nameOf(path)` names a goal or project; `opts.expanded` lists sections shown whole. Pure. */
function todaySections(data, opts = {}) {
  const nameOf = opts.nameOf || ((p) => String(p || '').replace(/\.md$/, '').split('/').pop());
  const expanded = new Set(opts.expanded || []);
  const now = data.now;
  const out = [];

  /* Your day: the Highlight slot, the Weekly Goals still open, the next event, the day's next tasks */
  const p = data.planner;
  if (p && (p.today || p.week)) {
    const rows = [];
    const week = p.week;
    const hl = week && week.highlight;
    if (hl) {
      rows.push({ id: 'hl:' + (hl.path || hl.title), kind: 'highlight', title: hl.title, path: hl.path, done: hl.done, project: hl.project || null,
        meta: [hl.done ? 'Highlight · done' : 'Highlight · today'] });
    } else if (week) {
      const open = week.goals.filter((g) => !g.done).length;
      if (week.goals.length && !open) {
        /* 2.14.2 (validation week 2, Sunday): every Weekly Goal is done, so none can be today's Highlight. One of today's
           open tasks is offered instead; with none, nothing is asked */
        const goalPaths = new Set(week.goals.map((g) => g.path).filter(Boolean));
        const task = ((p.today && p.today.tasks) || []).find((t) => t && !t.done && !goalPaths.has(t.path));
        if (task) {
          rows.push({ id: 'hl:choose', kind: 'choose-highlight', title: 'Choose today\'s Highlight', quiet: true, allDone: true,
            meta: [`Weekly Goals done · or ${task.title || nameOf(task.path)}`], over: 0, open: 0,
            task: { path: task.path, title: task.title || nameOf(task.path) } });
        }
      } else {
        rows.push({ id: 'hl:choose', kind: 'choose-highlight', title: 'Choose today\'s Highlight', quiet: true,
          meta: [week.goals.length ? `from your ${week.goals.length} Weekly ${week.goals.length === 1 ? 'Goal' : 'Goals'}` : 'no Weekly Goals yet'],
          over: Math.max(0, week.goals.length - (week.limit || 5)), open });
      }
    }
    /* the Weekly Goals planned on today (the Highlight is one of them); the rest of the week stays in the Planner */
    if (week) {
      for (const g of week.goals) {
        if (g.done || g.plannedDay !== data.today || (hl && g.path && g.path === hl.path)) continue;
        rows.push({ id: 'goal:' + (g.path || g.title), kind: 'goal', title: g.title, path: g.path, project: g.project || null,
          meta: ['Weekly Goal · today'] });
      }
    }
    if (Array.isArray(p.events)) {
      const nowIso = D.todayKey(now) + 'T' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      const coming = p.events.filter((e) => e && (e.allDay || !e.end || String(e.end) >= nowIso));
      const todays = coming.filter((e) => String(e.start || '').slice(0, 10) === data.today);
      if (todays.length) {
        const e = todays[0];
        rows.push({ id: 'event:' + (e.start || '') + (e.title || ''), kind: 'event', title: e.title || 'Busy',
          meta: [e.allDay ? 'all day' : (D.clockOf(e.start) || '')].concat(todays.length > 1 ? [`${todays.length - 1} more today`] : []) });
      } else {
        const next = coming[0];
        rows.push({ id: 'event:none', kind: 'no-event', title: 'No events today', quiet: true,
          meta: next ? [`next: ${dayKeyWord(String(next.start || '').slice(0, 10), now)} ${next.allDay ? '' : (D.clockOf(next.start) || '')} ${next.title || ''}`.replace(/\s+/g, ' ').trim()] : [] });
      }
    }
    const goalPaths = new Set(week ? week.goals.map((g) => g.path).filter(Boolean) : []);
    const tasks = ((p.today && p.today.tasks) || []).filter((t) => t && !t.done && !goalPaths.has(t.path)).slice(0, 3);
    for (const t of tasks) {
      rows.push({ id: 'task:' + t.path, kind: 'task', title: t.title || nameOf(t.path), path: t.path, project: typeof t.linkedNote === 'string' ? t.linkedNote : null,
        meta: [t.durationMinutes ? D.minutesText(t.durationMinutes) : 'today'] });
    }
    const openCount = ((p.today && p.today.tasks) || []).filter((t) => t && !t.done).length;
    if (rows.length) out.push({ id: 'day', title: 'Your day', icon: 'sun', count: `${openCount} open`, rows });
  }

  /* Overdue: each task with the day it was due (never one already in Your day: one fact in one place) */
  const inDay = new Set(out.length ? out[0].rows.map((r) => r.path).filter(Boolean) : []);
  const overdue = (data.overdue || []).filter((t) => !inDay.has(t.path)).map((t) => ({ id: 'overdue:' + t.path, kind: 'overdue', title: t.title, path: t.path,
    due: t.lateDay || t.due || t.plannedDay || null,
    /* 3.0.2: the two days apart, so Context says which one is late (Planned or Due) and changes the right one */
    dueDay: t.due || null, plannedDay: t.plannedDay || null,
    /* 2.12.0: the day it was due is the row's warning, in red with its word ("Yesterday", "Overdue · Wed"); 3.0.2: the
       day that is late (a task planned Thursday and due tomorrow is late since Thursday) */
    late: lateText(t.lateDay || t.due || t.plannedDay, now, { done: !!t.done, late: true }),
    meta: t.project ? [nameOf(t.project)] : [] }));
  if (overdue.length) {
    /* every one of them in no project: the head says it once, the rows drop it */
    const loose = (data.overdue || []).every((t) => !t.project);
    const whole = expanded.has('overdue') || overdue.length <= PROJECTS_SHOWN + 1;
    out.push({ id: 'overdue', title: loose ? 'Overdue, not in a project' : 'Overdue', icon: 'clock', count: String(overdue.length),
      rows: whole ? overdue : overdue.slice(0, PROJECTS_SHOWN), more: whole ? 0 : overdue.length - PROJECTS_SHOWN });
  }

  /* Inbox: one row */
  const inbox = data.inbox;
  /* 2.14.2: the Inbox number, the same as the Inbox view's and the navigation's */
  const open = inbox ? (Number(inbox.total) || 0) : 0;
  if (open > 0) {
    out.push({ id: 'inbox', title: 'Inbox', icon: 'inbox', count: String(open), rows: [{
      id: 'inbox', kind: 'inbox', title: Intake.totalText(open),
      meta: inbox.oldestDays != null && inbox.oldestDays > 0 ? [`oldest ${inbox.oldestDays} ${inbox.oldestDays === 1 ? 'day' : 'days'}`] : [],
    }] });
  }

  /* The projects that need you */
  const projectNeeds = (data.needs || []).filter((n) => n.kind === 'project');
  if (projectNeeds.length) {
    const byPath = new Map(((data.projects && data.projects.projects) || []).map((x) => [x.path, x]));
    const allNoNext = projectNeeds.every((n) => n.reasons.includes('no next task'));
    const rows = projectNeeds.map((n) => {
      const pr = byPath.get(n.path) || {};
      return { id: 'project:' + n.path, kind: 'project', title: n.title, path: n.path, reasons: n.reasons, project: pr,
        meta: projectMeta(n, pr, { nameOf, now, touchedDay: data.touched ? data.touched.get(n.path) : null, sectionSays: allNoNext ? 'no next task' : null }) };
    });
    const whole = expanded.has('projects') || rows.length <= PROJECTS_SHOWN + 1;
    out.push({ id: 'projects', title: allNoNext ? 'Projects without a next task' : 'Projects that need you', icon: 'folder-kanban',
      type: S.T.project, count: String(rows.length), rows: whole ? rows : rows.slice(0, PROJECTS_SHOWN), more: whole ? 0 : rows.length - PROJECTS_SHOWN });
  }
  return out;
}

/* A project row's meta on Today: what else is wrong (the section's own reason left out: a row under a head drops the
   word the head already says), its goal or "no goal", and the day it was last touched. Pure. */
function projectMeta(need, project, { nameOf, now, touchedDay, sectionSays } = {}) {
  const out = [];
  for (const r of need.reasons || []) {
    if (r === sectionSays || r === 'no goal' || /^untouched|^not touched/.test(r)) continue;
    out.push(r);
  }
  const goal = project && project.goal;
  out.push(goal ? (nameOf ? nameOf(goal) : goal) : 'no goal');
  const days = [touchedDay, project && project.lastActivity ? activityIndex(project.lastActivity, now) : null].filter((d) => d != null && d >= 0);
  if (days.length) out.push(dayWord(Math.min(...days), now));
  else if ((need.reasons || []).some((r) => /^not touched/.test(r))) out.push('not lately');
  return out;
}

function activityIndex(v, now) {
  const ms = typeof v === 'number' ? v : Date.parse(v);
  if (!Number.isFinite(ms) || ms <= 0) return null;
  return D.dayIndexOfMtime(ms, now || new Date());
}

/* The words under a project's name (the Map, the List): "Needs you: no next task, and no goal it serves." Pure. */
function needsSentence(reasons) {
  const words = (reasons || []).map((r) => (r === 'no goal' ? 'no goal it serves' : r));
  if (!words.length) return '';
  const list = words.length === 1 ? words[0] : `${words.slice(0, -1).join(', ')}, and ${words[words.length - 1]}`;
  return `Needs you: ${list}.`;
}

/* ------------------------------------------------------------------ Map and List */

/* What a node gives to the shares: a project's own work, not its tasks' too (they are counted on the tasks). */
function shareScore(node, schema) {
  const s = Math.max(0, Number(node.score) || 0);
  if (node.signals && S.isKindOf(schema, node.type, S.T.project)) return Math.max(0, s - (Number(node.signals.tasks) || 0));
  return s;
}

/* Each area (Key Element) with its share of the attention, busiest first (spec of 3 Dec, "Areas of life"). An item
 * is listed once, under its first Key Element; its score is split evenly over all of them. Items with no Key Element
 * go to "Not connected". A Key Element's own note counts for its area but is not listed in it (`self`).
 * Returns { areas: [{ key, share, nodes, who, self }], none: { share, nodes, who }, total }.
 * Shares are 0..1 and add up to 1 (with "Not connected"). Pure. */
function areaShares(nodes, schema) {
  const areas = new Map();
  const none = { key: '', share: 0, sum: 0, nodes: [], who: whoCounts([]) };
  let total = 0;
  const area = (k) => {
    if (!areas.has(k)) areas.set(k, { key: k, share: 0, sum: 0, nodes: [], who: null });
    return areas.get(k);
  };
  for (const n of nodes || []) {
    const kes = (n.keyElements || []).filter((k) => k && k !== n.path);
    const own = S.isKindOf(schema, n.type, S.T.keyElement) ? [n.path] : [];
    const list = kes.length ? kes : own;
    const sc = shareScore(n, schema);
    total += sc;
    if (!list.length) { none.sum += sc; none.nodes.push(n); continue; }
    for (const k of list) area(k).sum += sc / list.length;
    /* a Key Element's own note is its group's head, never a cell or row inside itself (one fact in one place) */
    if (kes.length) area(list[0]).nodes.push(n); else area(list[0]).self = n;
  }
  const out = [...areas.values()];
  /* an area with nothing but its own note keeps that note, so the area is never an empty group */
  for (const a of out) if (!a.nodes.length && a.self) a.nodes.push(a.self);
  for (const a of out) { a.share = total ? a.sum / total : 0; a.who = whoCounts(a.nodes); }
  none.share = total ? none.sum / total : 0;
  none.who = whoCounts(none.nodes);
  out.sort((a, b) => b.sum - a.sum || b.nodes.length - a.nodes.length || String(a.key).localeCompare(String(b.key)));
  return { areas: out, none, total };
}

/* A share as the legend says it: "48%", "<1%", "0". Pure. */
function pct(share) {
  if (!share) return '0';
  const p = Math.round(share * 100);
  return p < 1 ? '<1%' : `${p}%`;
}

/* The range as the status line says it: "your week", "today", "the last 14 days", "your month", "your quarter";
   on a span of days (2.14.5, V.spanOf) "this week", "last week" or its days. */
function rangeWords(range, span) {
  if (span) return span.words;
  if (range === 0) return 'today';
  if (range === 7) return 'your week';
  if (range === 30) return 'your month';
  if (range === 90) return 'your quarter';
  return `the last ${range} days`;
}

/* The Map's status line (spec: "Career took about half of your week. ● Health got none."): the busiest area in
 * words (or, when `notLinked`, the share with no Key Element, is half or more: "Most of your week wasn't linked to
 * your life map. Investments led what was."), then the first area that got nothing, which wears the view's one marker dot. `areas` as areaShares gives
 * them, with `name`; `zero` the names of areas with no attention. Returns { lead, none } (none may be null). Pure. */
function mapStatus(areas, zero, range, who, notLinked = 0, days = null) {
  const top = (areas || []).find((a) => a.share > 0);
  const prefix = who === 'together' ? 'With AI, ' : who === 'ai' ? 'For the AI alone, ' : who === 'me' ? 'On your own, ' : '';
  const span = rangeWords(range, days);
  let lead;
  if (!top && notLinked > 0) lead = `None of ${span} was linked to your life map.`;
  else if (!top) lead = days ? `Nothing ${days.when}.` : range === 0 ? 'Nothing today yet.' : `Nothing in ${range} days.`;
  /* most of the attention went to notes with no Key Element: say that first, then who led the rest (Forge, 5 Dec) */
  else if (notLinked >= 0.5) {
    lead = `Most of ${span} wasn't linked to your life map. ${top.name} led what was.`;
    if (prefix) lead = prefix + lead.charAt(0).toLowerCase() + lead.slice(1);
  } else {
    const how = top.share >= 0.6 ? 'took most of' : top.share >= 0.4 ? 'took about half of' : top.share >= 0.25 ? 'took a quarter of' : 'led';
    lead = how === 'led'
      ? `${top.name} led ${span}, spread across ${areas.filter((a) => a.share > 0).length} areas.`
      : `${top.name} ${how} ${span}.`;
    if (prefix) lead = prefix + lead.charAt(0).toLowerCase() + lead.slice(1);
  }
  const none = (zero || []).length ? zero[0] : null;
  return { lead, none, more: Math.max(0, (zero || []).length - 1) };
}

/* Lit, plain or quiet, by rank among the nodes shown: the top fifth lit, the lowest 30 % quiet. Map<path, tier>. */
function tiers(nodes) {
  const ranked = (nodes || []).slice().sort((a, b) => (b.score || 0) - (a.score || 0) || String(a.path).localeCompare(String(b.path)));
  const n = ranked.length;
  const lit = Math.max(n >= 3 ? 1 : 0, Math.floor(n * 0.2));
  const quietFrom = n - Math.floor(n * 0.3);
  const out = new Map();
  ranked.forEach((x, i) => out.set(x.path, i < lit ? 'lit' : i >= quietFrom ? 'quiet' : 'plain'));
  return out;
}

/* How many of the nodes each of you did: { me, together, ai }. Pure. */
function whoCounts(nodes) {
  const c = { me: 0, together: 0, ai: 0 };
  for (const n of nodes || []) c[n.who === W.WHO.ai ? 'ai' : n.who === W.WHO.together ? 'together' : 'me'] += 1;
  return c;
}

/* A node's attention over the last `days` days, oldest first, each 0..1 of its busiest day (0 = nothing that day).
 * From `byDay` (the decayed score per day index) when the model has it, else the days a sign was left. Pure. */
function dayBars(node, days = 7) {
  const out = new Array(days).fill(0);
  const by = node && Array.isArray(node.byDay) ? node.byDay : null;
  if (by) {
    for (let i = 0; i < days; i++) out[days - 1 - i] = Math.max(0, Number(by[i]) || 0);
  } else if (node && node.days) {
    for (const k of ['member', 'edits', 'ai', 'together']) for (const d of node.days[k] || []) if (d >= 0 && d < days) out[days - 1 - d] += 1;
  }
  const max = Math.max(0, ...out);
  return out.map((v) => (max ? Math.round((v / max) * 100) / 100 : 0));
}

/* The who of a node in words, for Context: "You", "You and the AI", "The AI alone". */
function whoWords(who) {
  return who === W.WHO.together ? 'You and the AI' : who === W.WHO.ai ? 'The AI alone' : 'You';
}

/* ------------------------------------------------------------------ the arrow keys */

/* Where an arrow key goes among rows and cells laid out on screen. `rects`: [{ left, top, right, bottom }] in reading
 * order; `index`: the selected one. ←/→ walk the reading order; ↑/↓ go to the nearest box in the next line above or
 * below (nearest by horizontal centre), across section borders; Home/End the first and last. -1 when it stays. Pure. */
function moveTarget(rects, index, key) {
  const n = (rects || []).length;
  if (!n) return -1;
  if (index < 0 || index >= n) return key === 'ArrowUp' || key === 'End' ? n - 1 : 0;
  if (key === 'Home') return 0;
  if (key === 'End') return n - 1;
  if (key === 'ArrowLeft') return index > 0 ? index - 1 : -1;
  if (key === 'ArrowRight') return index < n - 1 ? index + 1 : -1;
  if (key !== 'ArrowDown' && key !== 'ArrowUp') return -1;
  const cur = rects[index];
  const cx = (cur.left + cur.right) / 2;
  const down = key === 'ArrowDown';
  let lineTop = null;
  for (let i = 0; i < n; i++) {
    const r = rects[i];
    if (down ? r.top >= cur.bottom - 1 : r.bottom <= cur.top + 1) {
      if (lineTop == null || (down ? r.top < lineTop : r.top > lineTop)) lineTop = r.top;
    }
  }
  if (lineTop == null) return -1;
  let best = -1, bestD = Infinity;
  for (let i = 0; i < n; i++) {
    const r = rects[i];
    if (Math.abs(r.top - lineTop) > 1) continue;
    const d = Math.abs((r.left + r.right) / 2 - cx);
    if (d < bestD) { bestD = d; best = i; }
  }
  return best;
}

/* The last line of a note with words in it, its properties and headings' marks left out, cut at 160 letters. Pure. */
function lastLineOfText(text) {
  const body = String(text || '').replace(/^---\n[\s\S]*?\n---\n?/, '');
  const lines = body.split('\n').map((l) => l.replace(/^\s*(#{1,6}\s+|[-*+]\s+(\[.\]\s+)?|>\s*|\d+\.\s+)/, '').trim()).filter((l) => l && !/^(---|```|%%|!\[\[)/.test(l));
  const last = lines.length ? lines[lines.length - 1] : '';
  return last.length > 160 ? last.slice(0, 157).trimEnd() + '…' : last || null;
}

/* The view a digit switches to (1 Today, 2 Map, 3 List), or null. Saved views take Shift with the digit. Pure. */
function viewForDigit(key) { return VIEW_KEYS[String(key)] || null; }

module.exports = {
  PROJECTS_SHOWN, AREA_SHOWN, VIEW_KEYS, needCount, dayWord, dayKeyWord, lateText, todayStatus, hours, todaySections, projectMeta, needsSentence,
  shareScore, areaShares, pct, rangeWords, mapStatus, tiers, whoCounts, dayBars, whoWords, moveTarget, viewForDigit, lastLineOfText, activityIndex,
};
