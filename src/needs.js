/* WHAT NEEDS YOU (2.0.0): the one line at the top of Today.
 *
 * "Everything is under control", or "3 things need you" and those things:
 *   - a started project with overdue tasks, with no next task (no open task
 *     at all), with no goal, or untouched for 14 days;
 *   - tasks that are overdue and belong to no project;
 *   - an Inbox that has overflowed (10 or more items still open).
 * Drafts, paused, finished and dropped projects never need you: only a
 * started one does. One line per project, however many reasons it has. Pure,
 * so the gates can test every rule. */

'use strict';

const S = require('./schema');
const D = require('./dates');
const { linkTextsOf } = require('./life');

const UNTOUCHED_DAYS = 14;
const INBOX_OVERFLOW = 10;

/* Projects as the Planner's api.projects() gives them, from the files when
 * the Planner is off: { path, title, status, goal, keyElements, openTasks,
 * overdueTasks, nextTask, lastActivity (ms) }.
 *   projects: [{ path, title, frontmatter, mtime }]
 *   tasks:    [{ path, frontmatter, mtime, project }] (project: its path or null) */
function projectsFromFiles({ projects, tasks, today, resolveGoal }) {
  return projects.map((p) => {
    const mine = tasks.filter((t) => t.project === p.path);
    const states = mine.map((t) => ({ t, st: S.taskStateOf(t.frontmatter, today) }));
    const open = states.filter((x) => !x.st.done);
    const overdue = open.filter((x) => x.st.overdue);
    const next = open.slice().sort((a, b) => String(a.st.plannedDay || a.st.due || '9999').localeCompare(String(b.st.plannedDay || b.st.due || '9999')))[0];
    const goalRaw = p.frontmatter && p.frontmatter.goal;
    const goal = resolveGoal ? resolveGoal(goalRaw, p.path) : (linkTextsOf(goalRaw)[0] || null);
    return {
      path: p.path,
      title: p.title,
      status: S.projectStatusOf(p.frontmatter),
      goal: goal || null,
      keyElements: [],
      openTasks: open.length,
      overdueTasks: overdue.length,
      nextTask: next ? { path: next.t.path, title: next.st.title || next.t.path.split('/').pop().replace(/\.md$/, ''), plannedDay: next.st.plannedDay } : null,
      lastActivity: Math.max(p.mtime || 0, ...mine.map((t) => t.mtime || 0)) || null,
    };
  });
}

/* Milliseconds or an ISO string, as a day index from now, or null. */
function activityDay(v, now) {
  if (v == null) return null;
  const ms = typeof v === 'number' ? v : Date.parse(v);
  if (!Number.isFinite(ms) || ms <= 0) return null;
  return D.dayIndexOfMtime(ms, now);
}

/* Why one project needs you: a list of short reasons, empty when it does not.
 * `tasksKnown` false (ICOR Planner off): Focus can't tell whether a project
 * has a next task, so "no next task" is never said (R3-15). */
function projectReasons(p, now, touchedDay, { tasksKnown = true } = {}) {
  if (S.projectStatusOf({ status: p.status }) !== S.PROJECT_STATUS.active) return [];
  const out = [];
  if (p.overdueTasks > 0) out.push(p.overdueTasks === 1 ? '1 overdue task' : `${p.overdueTasks} overdue tasks`);
  if (tasksKnown && !(p.openTasks > 0)) out.push('no next task');
  if (!p.goal) out.push('no goal');
  const days = [activityDay(p.lastActivity, now), touchedDay].filter((d) => d != null && d >= 0);
  const recent = days.length ? Math.min(...days) : null;
  if (recent == null || recent >= UNTOUCHED_DAYS) out.push(recent == null ? 'not touched lately' : `untouched for ${recent} days`);
  return out;
}

/* Everything that needs you, most urgent first.
 *   projects:     as projectsFromFiles / the Planner's api.projects()
 *   looseOverdue: overdue tasks that belong to no project ([{ path, title }])
 *   inbox:        { open } or null
 *   touched:      Map<projectPath, dayIndex> from the attention model
 *   tasksKnown:   false when the projects' tasks are not known (ICOR Planner off) */
function needsYou({ projects = [], looseOverdue = [], inbox = null, now, touched = new Map(), tasksKnown = true } = {}) {
  const items = [];
  for (const p of projects) {
    const reasons = projectReasons(p, now, touched.get(p.path), { tasksKnown });
    if (!reasons.length) continue;
    const weight = (p.overdueTasks > 0 ? 100 : 0) + (reasons.includes('no next task') ? 10 : 0) + reasons.length;
    items.push({ kind: 'project', path: p.path, title: p.title, reasons, weight });
  }
  if (looseOverdue.length) {
    items.push({
      kind: 'overdue', path: null, weight: 90 + looseOverdue.length,
      title: looseOverdue.length === 1 ? '1 overdue task' : `${looseOverdue.length} overdue tasks`,
      reasons: ['not in a project'], tasks: looseOverdue.slice(0, 5),
    });
  }
  if (inbox && inbox.open >= INBOX_OVERFLOW) {
    items.push({ kind: 'inbox', path: null, title: `${inbox.open} things wait in your Inbox`, reasons: ['still to process'], weight: 50 + inbox.open / 10 });
  }
  return items.sort((a, b) => b.weight - a.weight || String(a.title).localeCompare(String(b.title)));
}

/* The status line: the one thing Today says first. */
function statusLine(items) {
  const n = (items || []).length;
  if (!n) return 'Everything is under control';
  return n === 1 ? '1 thing needs you' : `${n} things need you`;
}

/* What Today says when nothing needs you: only what Focus could check (2.2.1, R3-18).
 * With every core plugin there: "Everything is under control". With one off,
 * "Nothing else needs you" and a subline naming only the checks it made:
 * without ICOR Planner nothing about tasks or next steps.
 *   tasksKnown:  the projects' tasks came from ICOR Planner
 *   coreMissing: how many core plugins are off */
function calmStatus({ tasksKnown = true, coreMissing = 0 } = {}) {
  const complete = tasksKnown && !coreMissing;
  return {
    line: complete ? 'Everything is under control' : 'Nothing else needs you',
    sub: tasksKnown
      ? 'No overdue tasks, every started project has a next step, and your Inbox is in hand.'
      : 'Your Inbox is in hand, and every started project has a goal and recent work.',
  };
}

module.exports = { UNTOUCHED_DAYS, INBOX_OVERFLOW, projectsFromFiles, activityDay, projectReasons, needsYou, statusLine, calmStatus };
