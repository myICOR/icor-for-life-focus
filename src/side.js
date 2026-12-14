/* FOCUS'S PART OF THE DAILY PAGE'S SIDE (2.6.0, ICOR-64).
 *
 * Spec: "design - Daily page side section" (5 Dec 2026), sections 4 to 7. Focus draws two sections in the side's
 * Focus part, through the ICOR kit's dailySide (the kit draws the side itself, the part heads, the folded line, the
 * dock, the keys and the commands; Focus draws only its rows with the kit's builders):
 *
 *   focus-process (order 20)  To process: the lines of the day before the note's day not carried on yet, in the
 *                             person's words; Open at line (↵) and Nothing to do (X, kept in data.json, never in the
 *                             note); the Outer World inbox as one row; the earlier days as one row.
 *   focus-quarter (order 30)  This quarter, folded by default: the quarter's goals with their Key Element, date and
 *                             carriers, and the topics in focus.
 *
 * Focus reads the daily notes, sources, goals and topics itself; it writes nothing into any note. The pure half is
 * process.js. No plugin is called and no key is bound: the side's two commands are the kit's, with no default key. */

'use strict';

/* global IcorKit: the ICOR kit, at the top of main.js */
const { debounce, Keymap } = require('obsidian');
const S = require('./schema');
const D = require('./dates');
const P = require('./process');
const G = require('./gather');
const Suite = require('./suite');
const Words = require('./words');
const { pickDaily } = require('./live');

/* A click with ⌘ or Ctrl opens in a new tab (Obsidian's rule). */
const isModClick = (ev) => !!(ev && ev.type === 'click' && Keymap && typeof Keymap.isModEvent === 'function' && Keymap.isModEvent(ev));

const HELP = ['Open a line to carry it on: end it with ', '#task', ', ', '#note', ' or → [[a note]].'];

class FocusSide {
  constructor(plugin) {
    this.plugin = plugin;
    this.app = plugin.app;
    this.plans = new Map();     // note path -> the To process plan its last draw used (for its summary)
    this.earlierOpen = new Set(); // note paths whose earlier days are shown
    this.sections = [];
    /* 2.16.0 (ICOR-83): what each section drew from, by the note's day, with the key it was worked out for */
    this.processKept = new Map();
    this.quarterKept = new Map();
    this.drawnKeys = new Map();  // section id -> { date, key } of its last draw
    /* the toast with Undo (the kit's; a gate puts its own here) */
    this.toast = (near, text, undo) => IcorKit.sideToast(near, text, undo);
  }

  start() {
    const plugin = this.plugin;
    this.side = IcorKit.dailySide(plugin);
    this.process = this.side.section({
      id: 'focus-process', part: 'focus', order: 20, owner: plugin.manifest.id,
      render: (el, ctx) => this.renderProcess(el, ctx),
      summary: (ctx) => P.processSummary(this.plans.get(ctx.path)),
    });
    this.quarter = this.side.section({
      id: 'focus-quarter', part: 'focus', order: 30, owner: plugin.manifest.id,
      render: (el, ctx) => this.renderQuarter(el, ctx),
    });
    this.sections = [this.process, this.quarter];
    /* 2.16.0 (ICOR-83): drawn again only when what a section reads moved since it was drawn (the live index's
       counters, the Planner's answers), never for a body edit of today's daily note: To process reads only the days
       before today, and This quarter reads properties. Every section of the side is drawn again together (the kit's),
       so a section that did not move draws what it kept. */
    const soon = debounce(() => this.refreshChanged(), 700, true);
    if (plugin.live) plugin.register(plugin.live.onChange((w) => { if (w.struct || w.meta || w.pastDaily) soon(); }));
    plugin.registerEvent(this.app.workspace.on('icor-planner:changed', () => soon()));
    plugin.register(() => this.dispose());
  }

  refresh() { for (const s of this.sections) s.refresh(); }

  /* Draw again when a drawn section's key moved (one redraw of the side for all of them). */
  refreshChanged() {
    for (const [id, last] of this.drawnKeys) {
      const now = id === 'focus-process' ? this.processKey(last.date) : this.quarterKey(last.date);
      if (now !== last.key) { this.refresh(); return true; }
    }
    return false;
  }

  /* What To process reads, as one string: the day of the note and today, the daily notes before today, the files
     (made, moved, deleted: what a link names), every note's properties (a note's `from`, a source's `consumed`), the
     Nothing to do marks, the daily notes folder. Null without the live index: always worked out again. */
  processKey(date) {
    const live = this.plugin.live;
    if (!live) return null;
    const folder = this.plugin.dailyFolder ? this.plugin.dailyFolder() : null;
    const sid = this.plugin.idOf ? this.plugin.idOf(this.plugin.schema) : (this.plugin.schema ? 's' : 'n');
    return [date, D.todayKey(), live.key('struct', 'meta', 'pastDaily'), this.plugin.settings.flaggedOnly, JSON.stringify(this.plugin.settings.processSkipped || {}), folder || '', sid].join('|');
  }

  /* What This quarter reads: the quarter, the files, the properties, the Planner's answers, the excluded folders. */
  quarterKey(date) {
    const live = this.plugin.live;
    if (!live) return null;
    const planner = Suite.apiOf(this.app, 'planner', this.plugin.without);
    const stamp = this.plugin.plannerStamp ? this.plugin.plannerStamp(planner) : '';
    const st = this.plugin.settings;
    const sid = this.plugin.idOf ? this.plugin.idOf(this.plugin.schema) : (this.plugin.schema ? 's' : 'n');
    return [P.quarterOf(date).label, date.slice(0, 4), D.todayKey(), live.key('struct', 'meta'), stamp, planner ? 'p' : '-', sid,
      JSON.stringify([st.excludeFolders, st.includeReadmes, st.includeSystemFiles])].join('|');
  }

  /* Keep at most a few days' worth (the side shows one note at a time). */
  keep(map, date, rec) {
    map.delete(date);
    map.set(date, rec);
    while (map.size > 4) map.delete(map.keys().next().value);
  }

  dispose() {
    for (const s of this.sections) { try { s.dispose(); } catch (e) { /* gone */ } }
    this.sections = [];
  }

  store() {
    const plugin = this.plugin;
    return {
      get: (id) => (plugin.settings.sideFolds || {})[id],
      set: (id, rec) => { plugin.settings.sideFolds = Object.assign({}, plugin.settings.sideFolds || {}, { [id]: rec }); plugin.saveSettings(); },
    };
  }

  /* The daily notes by their day (the kit's rule: the Daily notes folder and format, or a scratchpad). 2.16.0: the live
     index's, kept by events; a pass over the vault without it. */
  dailyByDay() {
    const folder = this.plugin.dailyFolder ? this.plugin.dailyFolder() : null;
    if (this.plugin.live) return this.plugin.live.dailyByDay(folder);
    const out = new Map();
    for (const f of this.app.vault.getMarkdownFiles()) {
      if (folder && !f.path.startsWith(folder + '/')) continue;
      const d = this.side.dateOf(f.path);
      if (d) pickDaily(out, d, f);
    }
    return out;
  }

  /* ---- To process ---- */

  /* Drawn from what was kept for this day when nothing it reads moved (no await: the side draws at once), else worked
     out again (the texts of the days before are read once per change, plugin.readText). */
  renderProcess(el, ctx) {
    const key = this.processKey(ctx.date);
    const kept = key != null ? this.processKept.get(ctx.date) : null;
    this.drawnKeys.set('focus-process', { date: ctx.date, key });
    if (kept && kept.key === key) return this.drawProcess(el, ctx, kept.plan);
    return this.planProcess(ctx).then((plan) => {
      if (key != null) this.keep(this.processKept, ctx.date, { key, plan });
      this.drawProcess(el, ctx, plan);
    });
  }

  async planProcess(ctx) {
    const plugin = this.plugin;
    const today = D.todayKey(ctx.now);
    const byDay = this.dailyByDay();
    const texts = new Map();
    const day = P.dayBefore(ctx.date);
    for (let n = 0; n <= P.EARLIER_DAYS; n++) {
      const d = D.addDaysKey(day, -n);
      const f = byDay.get(d);
      if (f && d < today) { try { texts.set(d, await plugin.readText(f)); } catch (e) { /* unreadable */ } }
    }
    const skipped = plugin.settings.processSkipped || {};
    const plan = P.processPlan({ flaggedOnly: !!plugin.settings.flaggedOnly, date: ctx.date, today, notes: (d) => (texts.has(d) ? texts.get(d) : null), skipped, tags: P.carryTagsOf(plugin.schema || null),
      madeFrom: (d) => (byDay.get(d) && typeof plugin.madeFromOf === 'function' ? plugin.madeFromOf(byDay.get(d)) : null) });
    plan.files = byDay;
    return plan;
  }

  drawProcess(el, ctx, plan) {
    const plugin = this.plugin;
    const today = D.todayKey(ctx.now);
    this.plans.set(ctx.path, plan);
    const unread = this.unreadSources();

    const g = IcorKit.sideGroup(el, {
      id: 'focus-process', title: 'To process', count: plan.lines.length || '', end: plan.lines.length ? P.fromText(plan.day, today) : '',
      store: this.store(), ctx,
    });
    const rows = g.rows;
    if (!plan.lines.length) IcorKit.sideNote(rows, plugin.settings.flaggedOnly ? 'No flags from that day. End a line with #review to revisit it.' : P.quietText(plan.day, today));
    for (const l of plan.lines) this.lineRow(rows, l, plan, ctx);
    // the earlier days' lines are lines too: right after the day before's (1 row until opened)
    if (plan.earlierCount) {
      const open = this.earlierOpen.has(ctx.path);
      if (open) for (const l of plan.earlier) this.lineRow(rows, l, plan, ctx, true);
      IcorKit.sideRow(rows, {
        id: 'process:earlier', title: open ? 'Show fewer' : P.earlierText(plan.earlierCount), kind: 'more', glyph: { icon: open ? 'chevron-up' : 'chevron-down' },
        onOpen: () => { if (open) this.earlierOpen.delete(ctx.path); else this.earlierOpen.add(ctx.path); this.process.refresh(); },
        hints: open ? '↵:show fewer' : '↵:show them',
      });
    }
    if (plan.lines.length) {
      IcorKit.sideNote(rows, (n) => {
        const doc = n.ownerDocument;
        HELP.forEach((t, i) => n.appendChild(i % 2 ? Object.assign(doc.createElement('code'), { textContent: t }) : doc.createTextNode(t)));
      });
    }
    if (unread > 0) {
      const r = IcorKit.sideRow(rows, {
        id: 'process:sources', title: P.sourcesText(unread), glyph: { icon: S.iconOf(plugin.schema || null, S.T.source) || 'globe' }, kind: 'line',
        meta: 'Reading queue', metaIcon: 'chevron-right', onOpen: () => this.openReadingQueue(), hints: '↵:reading queue',
        description: 'Opens the reading queue',
      });
      r.classList.add('ifocus-side-sources');
    }
  }

  lineRow(rows, l, plan, ctx, earlier) {
    const file = plan.files.get(l.day);
    const path = file ? file.path : null;
    const open = (ev) => this.openAt(path, l.line, ev);
    const nothing = () => this.nothingToDo(l, rows);
    IcorKit.sideRow(rows, {
      id: `process:${l.day}:${l.text}`, title: l.words, glyph: 'quote', kind: 'line', meta: earlier ? P.shortDay(l.day) : undefined,
      hover: [{ icon: 'arrow-up-right', label: 'Open at line', run: (ev) => open(ev) }, { icon: 'circle-slash', label: 'Nothing to do', run: () => nothing() }],
      keys: { x: nothing }, onOpen: open, hints: '↵:open;X:nothing to do',
      description: `${earlier ? P.shortDay(l.day) : 'From ' + P.shortDay(l.day)}. Enter opens it at its line, X: nothing to do`,
    });
  }

  /* The day's note, with the cursor at the end of that line, where the person carries it on. */
  async openAt(path, line, ev) {
    const f = path ? this.app.vault.getAbstractFileByPath(path) : null;
    if (!f) return;
    const newTab = isModClick(ev);
    const leaf = this.app.workspace.getLeaf(newTab ? 'tab' : false);
    await leaf.openFile(f, { active: true, eState: { line } });
    const ed = leaf.view && leaf.view.editor;
    if (ed && typeof ed.setCursor === 'function') {
      const ch = (ed.getLine(line) || '').length;
      ed.setCursor({ line, ch });
      if (typeof ed.scrollIntoView === 'function') ed.scrollIntoView({ from: { line, ch: 0 }, to: { line, ch } }, true);
      ed.focus();
    }
  }

  async nothingToDo(l, near) {
    const plugin = this.plugin;
    plugin.settings.processSkipped = P.pruneSkipped(P.skip(plugin.settings.processSkipped, l.day, l.text), D.todayKey());
    await plugin.saveSettings();
    this.process.refresh();
    /* 2.8.0: the Inbox view lists the same lines; 2.14.2: and they are part of the Inbox number */
    if (plugin.inboxMoved) plugin.inboxMoved();
    if (plugin.refreshViews) plugin.refreshViews(true);
    this.toast(near, 'Nothing to do: set aside.', async () => {
      plugin.settings.processSkipped = P.unskip(plugin.settings.processSkipped, l.day, l.text);
      await plugin.saveSettings();
      this.process.refresh();
      if (plugin.inboxMoved) plugin.inboxMoved();
      if (plugin.refreshViews) plugin.refreshViews(true);
    });
  }

  /* Sources not read yet (`consumed` not set): the Outer World inbox. The plugin's count (2.14.2: never a template;
     2.16.0: the live index's, kept until a note's properties change). */
  unreadSources() {
    if (typeof this.plugin.unreadSources === 'function') return this.plugin.unreadSources().length;
    return G.unreadSources(this.app, this.plugin.schema || null).length;
  }

  /* The reading queue: the sources' Base on its "Reading queue" view, else the Base, else Focus's List. */
  openReadingQueue() {
    const folder = this.plugin.kit && this.plugin.kit.folderOf ? this.plugin.kit.folderOf(S.T.source) : null;
    const bases = (this.app.vault.getFiles ? this.app.vault.getFiles() : []).filter((f) => f.extension === 'base' && (!folder || f.path.startsWith(folder + '/')));
    const base = bases.find((f) => /sources/i.test(f.basename)) || bases[0];
    if (base) return this.app.workspace.openLinkText(`${base.path}#Reading queue`, '', false);
    return this.plugin.openFocus('list');
  }

  /* ---- This quarter ---- */

  /* The head (the quarter, how many goals and topics) needs only the goals' and topics' properties; the rows (each
     goal's Key Element and carriers: the life index and the Planner's projects) are worked out only when the group is
     open, and the moment it opens (2.16.0, ICOR-83: folded by default, it cost 2.6 s of every 8 s of typing at 20,000
     notes). Both are kept until something they read moves. */
  renderQuarter(el, ctx) {
    const plugin = this.plugin;
    const schema = plugin.schema || null;
    const key = this.quarterKey(ctx.date);
    this.drawnKeys.set('focus-quarter', { date: ctx.date, key });
    let kept = key != null ? this.quarterKept.get(ctx.date) : null;
    if (!kept || kept.key !== key) {
      kept = { key, head: this.quarterHead(ctx.date), rows: null };
      if (key != null) this.keep(this.quarterKept, ctx.date, kept);
    }
    const { goals, topics } = kept.head;
    if (!goals.length && !topics.length) return;
    const q = P.quarterOf(ctx.date);
    const end = P.quarterEnd(goals.length, topics.length);
    const g = IcorKit.sideGroup(el, { id: 'focus-quarter', title: 'This quarter', count: q.label, end, open: false, store: this.store(), ctx });
    const fill = () => {
      if (!kept.rows) kept.rows = this.quarterRows(ctx, goals);
      this.drawQuarterRows(g.rows, kept.rows, topics, schema);
    };
    if (g.open) { fill(); return; }
    /* folded: the rows the moment it opens (the kit's fold says so on the group) */
    let filled = false;
    if (g.el && typeof g.el.addEventListener === 'function') {
      g.el.addEventListener('icor-daily:changed', () => {
        if (filled || (g.el.classList && g.el.classList.contains('is-folded'))) return;
        filled = true;
        fill();
      });
    }
  }

  /* The quarter's goals and the topics in focus, from their notes' properties (the live index's notes of a type). */
  quarterHead(date) {
    const plugin = this.plugin;
    const schema = plugin.schema || null;
    const excluded = plugin.excluded ? plugin.excluded() : null;
    const fmOf = (f) => (this.app.metadataCache.getFileCache(f) || {}).frontmatter || {};
    let goalFiles, topicFiles;
    if (plugin.live) {
      goalFiles = plugin.live.filesOf(schema, S.T.goal);
      topicFiles = plugin.live.filesOf(schema, 'topic');
    } else {
      const idx = G.vaultIndex(this.app, schema, excluded);
      goalFiles = idx.of(S.T.goal);
      topicFiles = idx.of('topic');
    }
    const keep = (f) => !excluded || !excluded(f.path);
    const goals = P.quarterGoals(goalFiles.filter(keep).map((f) => ({ path: f.path, name: Words.bareName(f.basename), front: fmOf(f) })), date);
    const topics = topicFiles.filter(keep).filter((f) => P.truthy(fmOf(f).in_focus)).map((f) => ({ path: f.path, name: Words.bareName(f.basename) }));
    return { goals, topics };
  }

  /* Each goal's Key Element and carriers (its projects and habits): the life index and the Planner's projects. */
  quarterRows(ctx, goals) {
    const plugin = this.plugin;
    const schema = plugin.schema || null;
    const idx = typeof plugin.vaultIndex === 'function' ? plugin.vaultIndex() : G.vaultIndex(this.app, schema, plugin.excluded());
    let carriers = new Map();
    try {
      const planner = Suite.apiOf(this.app, 'planner', plugin.without);
      const asked = typeof plugin.plannerProjects === 'function' ? plugin.plannerProjects(planner) : undefined;
      const life = G.gatherLife(idx, schema, G.gatherProjects(this.app, idx, planner, D.todayKey(ctx.now), asked).projects);
      for (const ke of life) for (const g of ke.goals) carriers.set(g.path, g);
    } catch (e) { carriers = new Map(); }
    return goals.map((goal) => {
      const c = carriers.get(goal.path) || { projects: [], habits: [] };
      const ke = idx.life.lifeOf(goal.path).keyElements[0] || null;
      return { goal, ke, projects: c.projects.length, habits: c.habits.length };
    });
  }

  drawQuarterRows(rowsEl, rows, topics, schema) {
    const goalIcon = S.iconOf(schema, S.T.goal) || 'target';
    for (const { goal, ke, projects, habits } of rows) {
      const sub = [ke ? G.nameOf(ke) : null, P.carriedText(projects, habits)].filter(Boolean).join(' · ');
      const r = IcorKit.sideRow(rowsEl, {
        id: `quarter:${goal.path}`, title: goal.name, sub, subIcon: ke ? (S.iconOf(schema, S.T.keyElement) || 'diamond') : undefined,
        glyph: { icon: goalIcon }, kind: 'entry', meta: P.dayMonth(String(goal.front.target_date || '').slice(0, 10)) || undefined,
        path: goal.path, onOpen: (ev) => this.openNote(goal.path, ev), hints: '↵:open',
      });
      r.classList.add('ifocus-side-goal');
      // the goal's own type colour, from the vault's schema (goals are amber since 5 Dec 2026; never a fixed purple)
      const gc = S.classColour(schema, S.T.goal);
      if (gc.key) r.style.setProperty('--ifocus-goal-ink', `var(--ik-place-${gc.key}, ${gc.hex})`); else r.style.setProperty('--ifocus-goal-ink', gc.hex);
    }
    if (topics.length) {
      IcorKit.sideNote(rowsEl, (n) => {
        n.classList.add('ifocus-side-topics');
        n.appendChild(n.ownerDocument.createTextNode('In focus: '));
        topics.forEach((t, i) => {
          if (i) n.appendChild(n.ownerDocument.createTextNode(' · '));
          const b = n.ownerDocument.createElement('button');
          b.type = 'button';
          b.tabIndex = -1;
          b.className = 'ifocus-side-topic';
          b.textContent = t.name;
          b.addEventListener('click', (ev) => { ev.stopPropagation(); this.openNote(t.path, ev); });
          n.appendChild(b);
        });
      });
    }
  }

  openNote(path, ev) {
    const newTab = isModClick(ev);
    return this.app.workspace.openLinkText(path, '', newTab);
  }
}

module.exports = { FocusSide };
