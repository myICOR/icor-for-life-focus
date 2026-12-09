/* TODAY (2.5.0, INKLINERL): "Is everything under control?"
 *
 * One list in groups, in order of urgency (the Linear study's plan §4): Your day (the Highlight slot, the Weekly
 * Goals still open, the next event, the day's next tasks), Overdue, the Inbox as one row, then the projects that need
 * you, the first five and "n more". Each group is a 34px `.ik-group` head with its count; an empty group is not
 * drawn. Rows are quiet: no button on a row. The selected row shows in Context (2.9.0, src/context.js) with why it
 * is here, its properties and its actions, each with a key (Add a next task T, Ask Holista A, Open ↵, Pause P; Set
 * goal G on the Goal property).
 * The marker is not used on Today: nothing here is more important than choosing. When nothing needs you, one calm
 * line says so and your day still shows. Up to 2.4 this was four cards about the same day and a big orange count. */

'use strict';

const { setIcon } = require('obsidian');
const S = require('./schema');
const B = require('./board');
const UI = require('./ui');
const N = require('./needs');
const { glyph, glyphOfStatus, taskInk } = require('./glyphs');

/* A word that opens a property's value starts with a capital ("Tomorrow", "Fri"). Pure. */
const cap = (w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : w);

/* The prompts the AI actions put in the chat, never sent by Focus. */
const PROMPTS = {
  inbox: 'Help me process my Inbox: go through the open lines of my recent daily notes and what waits in my Inbox, and suggest where each piece goes. Ask me before you change anything.',
  project: (name, reasons) => `Help me get [[${name}]] moving again (${reasons.join(', ')}). Suggest the next task and what is missing, and ask me before you change anything.`,
  week: 'What did we work on together this week? Read .icor-for-life/icor-for-life-focus/attention.json (the "who" of each note) and give me a short summary.',
};

/* A Weekly Goal's day as the Planner says it: "Today", else "Mon" … "Sun". Pure. */
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
function goalDayText(day, today) {
  if (day === today) return 'Today';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(day || ''));
  if (!m) return '';
  return WEEKDAYS[new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getDay()];
}

/* The actions of a project, in the spec's fixed order, each with its key (2.5.0): Add a next task (with the Planner),
 * Set goal (when it has none), Ask, Open, Pause (2.9.0: one order always, so Open never jumps ahead of Ask). The
 * sparkle shows once, with ICOR Agents only; Pause only for a started project. 2.9.0: the goal's action sits on the Goal property in Context
 * ("Set goal G", `prop`), not in the Do list, so "no goal" is said once. Pure: { id, label, icon, key, short, ai, prop }. */
function projectActions(p, { planner = false, chat = false, lead = null, reasons = [] } = {}) {
  const out = [];
  void reasons;
  if (planner) out.push({ id: 'next', label: 'Add a next task', icon: 'plus', key: 'T', short: 'next task' });
  if (!p.goal) out.push({ id: 'goal', label: 'Set goal', icon: 'target', key: 'G', short: 'set goal', prop: 'Goal' });
  if (chat) out.push({ id: 'ai', label: `Ask ${lead || 'AI'} what's next`, icon: 'sparkles', key: 'A', short: `ask ${lead || 'AI'}`, ai: true });
  out.push({ id: 'open', label: 'Open the project note', icon: 'file-text', key: '↵', short: 'open' });
  if (S.projectStatusOf({ status: p.status }) === S.PROJECT_STATUS.active) out.push({ id: 'pause', label: 'Pause the project', icon: 'pause-circle', key: 'P', short: 'pause' });
  return out;
}

/* The line under a project's name in Context: what needs you, without what a property already says (no goal sits on
   Goal as "Set goal"). "Needs you: nothing planned next." Pure. */
function projectWhy(reasons) {
  return B.needsSentence((reasons || []).filter((r) => r !== 'no goal').map((r) => (r === 'no next task' ? 'nothing planned next' : r)));
}

class TodayPanel {
  constructor(host, parent) {
    this.host = host;
    this.plugin = host.plugin;
    this.root = parent.createDiv('ifocus-today');
    this.folded = new Set();
    this.expanded = new Set();
  }

  destroy() {}

  render(data) {
    this.data = data;
    const root = this.root;
    root.empty();
    /* a core plugin that is off: one quiet line each, with a button that acts only when clicked (R3-15) */
    if (data.core && data.core.length) {
      const core = root.createDiv('ifocus-core');
      for (const c of data.core) {
        const line = core.createDiv('ifocus-core-line');
        setIcon(line.createSpan('ifocus-core-icon'), 'plug');
        line.createSpan({ cls: 'ifocus-core-text', text: c.text });
        if (c.button) {
          const b = line.createEl('button', { cls: 'ifocus-fbtn', text: c.button });
          b.addEventListener('click', () => this.plugin.turnOnCore(c));
        }
      }
    }
    /* done is a state: one calm line, then your day */
    if (!data.needs.length) {
      const calm = root.createDiv('ifocus-calm');
      glyph(calm, 'done');
      const words = calm.createDiv('ifocus-calm-words');
      words.createDiv({ cls: 'ifocus-calm-line', text: data.calm ? data.calm.line : data.line });
      words.createDiv({ cls: 'ifocus-calm-sub', text: (data.calm || N.calmStatus()).sub });
    }
    const sections = B.todaySections(data, { nameOf: (p) => this.host.nameOf(p), expanded: [...this.expanded] });
    for (const sec of sections) this.section(root, sec);
  }

  section(root, sec) {
    const wrap = root.createDiv('ifocus-sec');
    wrap.dataset.section = sec.id;
    const folded = this.folded.has(sec.id);
    const head = wrap.createEl('button', { cls: 'ik-group ifocus-group' });
    head.setAttr('aria-expanded', String(!folded));
    const caret = head.createSpan('ifocus-caret' + (folded ? ' is-folded' : ''));
    setIcon(caret, 'chevron-down');
    if (sec.type) this.host.badge(head, sec.type, 20);
    else { const i = head.createSpan('ifocus-group-icon'); setIcon(i, sec.icon); }
    head.createSpan({ cls: 'ifocus-group-name', text: sec.title });
    head.createSpan({ cls: 'ct', text: sec.count });
    head.addEventListener('click', () => { if (folded) this.folded.delete(sec.id); else this.folded.add(sec.id); this.render(this.data); this.host.settleSelection(); });
    if (folded) return;
    const list = wrap.createDiv('ifocus-rows');
    list.setAttr('role', 'listbox');
    UI.srName(list, `${sec.title}, ${sec.count}`);
    for (const r of sec.rows) this.row(list, r);
    if (sec.more) {
      const more = wrap.createEl('button', { cls: 'ifocus-more', text: `${sec.more} more` });
      more.addEventListener('click', () => { this.expanded.add(sec.id); this.render(this.data); this.host.settleSelection(); });
    }
  }

  row(list, r) {
    const el = list.createDiv('ifocus-drow' + (r.quiet ? ' is-quiet' : ''));
    /* the lead: a glyph for a task (state by shape), the badge for a project, a quiet icon otherwise */
    if (r.kind === 'project') this.host.badge(el, S.T.project, 20, null, r.path);
    else if (r.kind === 'highlight') {
      /* the Highlight: the star in gold, as in the Planner (never the marker) */
      const star = el.createSpan('ifocus-lead-icon ifocus-hl-star');
      setIcon(star, 'star');
    } else if (r.kind === 'goal' || r.kind === 'task' || r.kind === 'overdue') glyph(el, r.done ? 'done' : 'open', r.done ? null : this.taskInk());
    else {
      const i = el.createSpan('ifocus-lead-icon');
      setIcon(i, r.kind === 'choose-highlight' ? 'star' : r.kind === 'inbox' ? 'inbox' : 'calendar');
    }
    el.createSpan({ cls: 'ifocus-drow-title', text: r.title });
    const meta = el.createSpan('ik-row__meta ifocus-meta');
    const forType = r.project ? this.host.typeOfPath(r.project) : null;
    if (forType && (r.kind === 'goal' || r.kind === 'task' || r.kind === 'highlight')) {
      const chip = meta.createSpan('ik-chip ifocus-chip-b');
      this.host.badge(chip, forType, 20, null, r.project);
      chip.createSpan({ text: this.host.nameOf(r.project) });
    }
    if (r.over) {
      /* more than five Weekly Goals: one quiet glyph and the words, never red (INKLINERL, learned while making the mockups) */
      meta.addClass('has-over');
      const w = meta.createSpan('ifocus-over');
      setIcon(w.createSpan('ifocus-over-icon'), 'alert-circle');
      w.createSpan({ text: `${r.over} over five` });
    }
    for (const m of r.meta || []) meta.createSpan({ text: m });
    /* 2.12.0: a past day of an open task in the warning red, always with its word ("Yesterday", "Overdue · Wed") */
    if (r.late && !r.done) meta.createSpan({ cls: 'ifocus-late', text: r.late });
    this.host.addItem(el, this.subject(r));
  }

  /* The task type's colour for the open circles, from the vault's schema through the kit (2.12.0). */
  taskInk() {
    const app = this.plugin && this.plugin.app;
    return app ? taskInk(app) : null;
  }

  /* ---- the detail of each kind of row ---- */

  subject(r) {
    const d = this.data;
    const host = this.host;
    const words = (r.meta || []).concat(r.late && !r.done ? [r.late] : []);
    const label = `${r.title}${words.length ? ', ' + words.join(', ') : ''}`;
    const run = (fn) => () => { fn(); };
    if (r.kind === 'project') {
      const p = Object.assign({ status: 'active' }, r.project || {}, { path: r.path });
      const lifeOf = d.lifeOf ? d.lifeOf(r.path) : { keyElements: [], goals: [] };
      const goal = p.goal || null;
      const ke = (lifeOf.keyElements || [])[0] || null;
      const node = (host.model.nodes || []).find((n) => n.path === r.path);
      /* the same day the row shows: the attention model's, or the project's last activity (one fact, one value) */
      const days = [d.touched ? d.touched.get(r.path) : null, p.lastActivity ? B.activityIndex(p.lastActivity, d.now) : null].filter((x) => x != null && x >= 0);
      const touched = days.length ? Math.min(...days) : null;
      const props = [
        /* 3.0.2: the status is picked here (Draft, Started, Paused, Finished, Dropped), written to the project note */
        { k: 'Status', v: S.PROJECT_STATUS_LABEL[S.projectStatusOf({ status: p.status })] || 'Started', status: glyphOfStatus(S.projectStatusOf({ status: p.status })), action: 'status' },
        goal ? { k: 'Goal', v: host.nameOf(goal), type: S.T.goal, path: goal } : { k: 'Goal', v: 'Set goal', empty: true, action: 'goal' },
        ke ? { k: 'Key Element', v: host.nameOf(ke), type: S.T.keyElement, path: ke } : { k: 'Key Element', v: 'None yet', empty: true },
      ];
      /* 2.9.0: no "Next task: None" (the why line says it); a next task there is a fact of its own */
      if (d.projects && d.projects.source === 'planner') {
        if (p.nextTask) props.push({ k: 'Next task', v: p.nextTask.title });
        if (Number.isFinite(p.openTasks) && p.openTasks > 0) props.push({ k: 'Open tasks', v: String(p.openTasks), num: true });
      }
      if (touched != null) props.push({ k: 'Last touched', v: B.dayWord(touched, d.now) + (node && node.who !== 'me' ? ` · ${node.who === 'ai' ? 'by the AI' : 'with AI'}` : ''), num: true });
      else props.push({ k: 'Last touched', v: 'Not lately', empty: true });
      const acts = [{ id: 'status', label: 'Change the status', icon: 'circle-check', short: 'status', prop: 'Status' }]
        .concat(projectActions(p, { planner: !!(d.planner && d.planner.hasProjects), chat: !!d.chat, lead: d.lead, reasons: r.reasons || [] }));
      const does = {
        /* 2.9.0: the next task is typed in Context (P1.2); with a Planner that cannot add one, its Projects view */
        next: () => (host.plugin.context && host.plugin.canAddTask && host.plugin.canAddTask() ? host.plugin.context.startAdd(host, host.currentSubject()) : host.openProject(r.path)),
        goal: () => this.linkGoal(r.path),
        ai: () => host.openWithAi(PROMPTS.project(host.nameOf(r.path), r.reasons || []), [r.path]),
        open: () => host.openNote(r.path),
        pause: () => this.plugin.pauseProject(r.path).then(() => this.plugin.refreshViews(true)),
        status: (el) => this.plugin.pickProjectStatus(r.path, S.projectStatusOf({ status: p.status }), el || this.rowElOf(r.id)),
      };
      return { id: r.id, type: S.T.project, path: r.path, title: r.title, label, kindLine: `Project · ${props[0].v}`, why: projectWhy(r.reasons),
        props, peek: () => host.lastLineOf(r.path).then((t) => (t ? `Last line: “${t}”` : null)),
        actions: acts.map((a) => Object.assign({}, a, { run: a.id === 'status' ? does.status : run(does[a.id]) })) };
    }
    if (r.kind === 'overdue' || r.kind === 'highlight' || r.kind === 'goal' || r.kind === 'task') return this.taskSubject(r, label);
    if (r.kind === 'choose-highlight') {
      const acts = [];
      if (this.plugin.hasPlanner && this.plugin.hasPlanner() && host.hasCommand('icor-for-life-planner:set-today-highlight')) acts.push({ label: 'Choose today\'s Highlight', icon: 'star', key: '↵', short: 'choose', run: () => host.runPlanner('set-today-highlight') });
      if (r.allDone && r.task) {
        /* 2.14.2: every Weekly Goal is done; one of today's open tasks can be the Highlight, or none */
        if (r.task.path) acts.push({ label: `Open ${r.task.title}`, icon: 'file-text', key: 'O', short: 'open task', run: () => host.openNote(r.task.path) });
        return { id: r.id, icon: 'star', title: 'Choose today\'s Highlight', label, kindLine: 'Highlight',
          why: `Every Weekly Goal of this week is done. If you want a Highlight today, choose one of today's open tasks, like ${r.task.title}; or leave today without one.`,
          props: [{ k: 'Weekly Goals', v: `${d.planner.week.goals.length} of ${d.planner.week.goals.length} done`, num: true }], actions: acts };
      }
      acts.push({ label: 'Open this week in the Planner', icon: 'calendar-range', key: 'W', short: 'week', run: () => host.runPlanner('open-week') || host.runPlanner('open-board') });
      return { id: r.id, icon: 'star', title: 'Choose today\'s Highlight', label, kindLine: 'Highlight',
        why: (d.planner.week && d.planner.week.goals.length) ? 'Plan one of your Weekly Goals on today: it becomes the Highlight.' : 'Star up to five tasks in the Planner as Weekly Goals, one a workday; the one planned on today is the Highlight.',
        props: [{ k: 'Weekly Goals', v: d.planner.week ? (d.planner.week.count > d.planner.week.limit ? `${d.planner.week.count} this week` : `${d.planner.week.count} of ${d.planner.week.limit}`) : 'None', num: true }], actions: acts };
    }
    if (r.kind === 'event' || r.kind === 'no-event') {
      return { id: r.id, icon: 'calendar', title: r.title, label, kindLine: 'Calendar', why: (r.meta || []).join(' · '), props: [],
        actions: [{ label: 'Open today in the Planner', icon: 'calendar', key: '↵', short: 'open', run: () => host.runPlanner('open-today') || host.runPlanner('open-board') }] };
    }
    /* the Inbox */
    const i = d.inbox;
    /* 2.8.0: the Inbox is a page of its own; Enter opens it */
    const acts = [{ label: 'Open the Inbox', icon: 'inbox', key: '↵', short: 'open', run: () => (this.plugin.openInbox ? this.plugin.openInbox() : this.processByHand()) }];
    if (d.chat) acts.push({ label: `Process with ${d.lead || 'AI'}`, icon: 'sparkles', key: 'A', short: `ask ${d.lead || 'AI'}`, ai: true, run: () => this.aiInbox() });
    /* 2.14.2: the three parts of the Inbox number, as the Inbox view's status line says them */
    const props = [];
    if (i.folders.length) props.push({ k: 'Inbox folder', v: `${i.files} waiting`, num: true });
    props.push({ k: 'Daily notes', v: i.lines === 1 ? '1 line' : `${i.lines} lines`, num: true });
    if (i.sources) props.push({ k: 'Sources', v: `${i.sources} to read`, num: true });
    if (i.oldestDays != null) props.push({ k: 'Oldest', v: `${i.oldestDays} ${i.oldestDays === 1 ? 'day' : 'days'}`, num: true });
    return { id: r.id, icon: 'inbox', title: r.title, label, kindLine: 'Inbox', why: 'Everything the Inbox lists: files waiting in your Inbox, lines of your daily notes not carried on yet, and sources not read.', props, actions: acts };
  }

  /* A task row in Context (3.0.2, Tom on 9 Dec: "I cannot change anything, like picking a project or changing the due
     date or status"): Status, Planned (or When), Due and Project, each changed with ICOR Planner's own picker
     (api.editTask) when the Planner lets it; with no Planner, or one too old to ask, the values only, never an offer
     that does nothing. The values come from the Planner when it answers (api.task), else from the row. */
  taskSubject(r, label) {
    const d = this.data;
    const host = this.host;
    const t = this.plugin.plannerTask ? this.plugin.plannerTask(r.path) : null;
    const ed = (t && t.editable) || {};
    const done = t ? !!t.done : !!r.done;
    const due = t ? t.due : (r.kind === 'overdue' ? ('dueDay' in r ? r.dueDay : r.due) || null : null);
    const planned = t ? t.plannedDay : (r.kind === 'overdue' ? r.plannedDay : null);
    const project = t ? (t.linkedNote || null) : (r.project || null);
    const overdue = r.kind === 'overdue';
    const kindLine = r.kind === 'highlight' ? 'Task · Today\'s Highlight' : r.kind === 'goal' ? 'Task · Weekly Goal' : overdue ? 'Task · Overdue' : 'Task · Today';
    const props = [{ k: 'Status', v: done ? 'Done' : 'Open', status: done ? 'done' : 'open', ink: done ? null : this.taskInk(), action: ed.status ? 'status' : undefined }];
    if (overdue) {
      if (planned) props.push({ k: 'Planned', v: B.lateText(planned, d.now, { done }) || cap(B.dayKeyWord(planned, d.now)), late: !!B.lateText(planned, d.now, { done }), num: true, action: ed.plan ? 'plan' : undefined });
    } else if (r.meta && r.meta[0]) props.push({ k: 'When', v: cap(r.meta[0].replace(/^Weekly Goal · |^Highlight · /, '')), num: true, action: ed.plan ? 'plan' : undefined });
    if (due || overdue || ed.due) {
      props.push(due
        ? { k: 'Due', v: B.lateText(due, d.now, { done }) || cap(B.dayKeyWord(due, d.now)), late: !!B.lateText(due, d.now, { done }), num: true, action: ed.due ? 'due' : undefined }
        : { k: 'Due', v: ed.due ? 'Set due date' : 'No due date', empty: true, num: true, action: ed.due ? 'due' : undefined });
    }
    /* the linked note's kind names the row, as the Planner's task page does: Project, Habit, else "Linked to" (a task
       linked to a Key Element or a person is still "not in a project"); Your day keeps its "For" */
    const ptype = project ? host.typeOfPath(project) : null;
    const isPart = !!project && (ptype === S.T.project || ptype === 'habit');
    const pk = !overdue ? 'For' : !project || ptype === S.T.project ? 'Project' : ptype === 'habit' ? 'Habit' : 'Linked to';
    props.push(project
      ? { k: pk, v: host.nameOf(project), type: ptype || S.T.project, path: project, action: ed.link ? 'link' : undefined }
      : { k: pk, v: ed.link ? 'Set project' : 'No project', empty: true, action: ed.link ? 'link' : undefined });
    const why = overdue
      ? (due && B.lateText(due, d.now, { done }) ? `Was due ${B.dayKeyWord(due, d.now)}.` : planned ? `Planned ${B.dayKeyWord(planned, d.now)} and not done.` : 'Late and not done.') + (isPart ? '' : ' It belongs to no project.')
      : r.kind === 'highlight' ? 'The Weekly Goal you planned on today: the one thing that makes today a good day.' : r.kind === 'goal' ? 'One of this week\'s Weekly Goals, not done yet.' : '';
    return { id: r.id, type: S.T.task, path: r.path, title: r.title, label, kindLine, why, props,
      actions: this.taskActions(Object.assign({}, r, { project }), props, ed) };
  }

  /* A task's actions: its property pickers (each on its property, `prop`, so the Do list never says it twice), then
     Open ↵, Open the board P, Open its project O. A picker opens beside its property row in Context, or beside the
     selected row on Home (the view's keys D and L, and the row's menu). */
  taskActions(r, props = [], ed = {}) {
    const host = this.host;
    const acts = [];
    const at = (el) => el || this.rowElOf(r.id);
    const edit = (field) => (el) => this.plugin.editTask(r.path, field, at(el));
    const onProp = (field) => (props.find((p) => p.action === field) || {}).k;
    if (ed.status) acts.push({ id: 'status', label: 'Change the status', icon: 'circle-check', short: 'status', prop: onProp('status'), run: edit('status') });
    if (ed.plan && onProp('plan')) acts.push({ id: 'plan', label: 'Plan it on a day', icon: 'calendar-check', short: 'plan', prop: onProp('plan'), run: edit('plan') });
    if (ed.due && onProp('due')) acts.push({ id: 'due', label: 'Set the due date', icon: 'calendar-clock', key: 'D', short: 'due date', prop: onProp('due'), run: edit('due') });
    if (ed.link) acts.push({ id: 'link', label: r.project ? 'Change the project' : 'Set project', icon: 'folder', key: 'L', short: 'project', prop: onProp('link'), run: edit('link') });
    acts.push({ label: 'Open the task', icon: 'file-text', key: '↵', short: 'open', run: () => host.openNote(r.path) });
    if (this.plugin.hasPlanner && this.plugin.hasPlanner() && host.hasCommand('icor-for-life-planner:open-today')) acts.push({ label: 'Open the board', icon: 'calendar', key: 'P', short: 'board', run: () => host.runPlanner('open-today') });
    if (r.project) acts.push({ label: `Open ${host.nameOf(r.project)}`, icon: 'folder-kanban', key: 'O', short: 'project', run: () => host.openNote(r.project) });
    return acts;
  }

  /* The row of an id on Home, for a picker opened from the view's keys (3.0.2). */
  rowElOf(id) {
    const it = (this.host.items || []).find((x) => x.id === id);
    return it && it.el && it.el.isConnected ? it.el : null;
  }

  /* Link a goal: the project note with ICOR Objects' Connections panel, where Goal reads "Set goal". */
  linkGoal(path) {
    this.host.openNote(path, false);
    window.setTimeout(() => this.host.runCommand('icor-for-life-objects:show-connections'), 150);
  }

  processByHand() {
    const inbox = this.data.inbox;
    const note = inbox.todayNote || inbox.dailyNotes[inbox.dailyNotes.length - 1] || inbox.openItems[0];
    if (note) this.host.openNote(note, true);
    window.setTimeout(() => this.host.runCommand('icor-for-life-objects:show-connections'), 150);
  }

  aiInbox() {
    const inbox = this.data.inbox;
    this.host.openWithAi(PROMPTS.inbox, [...inbox.dailyNotes, ...inbox.openItems.filter((p) => p.endsWith('.md'))].slice(0, 12));
  }
}

module.exports = { goalDayText, PROMPTS, projectActions, projectWhy, TodayPanel };
