/* THE MAP (2.5.0): the life board (the 3 Dec spec, drawn in INKLINERL's dense layer).
 *
 * One status line says the answer ("Company took about half of your week. ● Health got none.", the small marker dot
 * is the only marker in the view), one bar shows each area's share in tones of the text colour, a legend names them,
 * one line counts who did the work (each part a button that filters). Then one `.ik-group` per area of life, busiest
 * first, its items as type-badge cells in attention order (the top fifth lit, the lowest 30 % quiet), "Not connected"
 * for items in no area, and "No attention in 7 days" as rows you can select. The selected cell shows in Context
 * (2.9.0): where it sits, who did the work, the last 7 days, and Open. Up to 2.4 this was a radial force graph on a
 * canvas: rings, slices, shapes and link lines you had to learn; it is gone, with its settings panel.
 *
 * 2.10.0 (ICOR-59, 5 Dec: "the previous circled graph view explained much better what is closest to me right now
 * bring it back but redesign it in an INKLINERL style"): the Map is a circle again, by default (src/radial.js, laid out
 * by src/radial-layout.js): you in the centre, distance as time, one sector per area of life, type badges sized by
 * attention, the goals, projects and habits nothing touched as hollow rings at the edge. The board stays as the Map's
 * other shape, Groups (Circle · Groups in the filters, remembered per device); a pane under 560 px, a phone, or a
 * circle that cannot fit shows it too. */

'use strict';

const { setIcon, Platform } = require('obsidian');
const S = require('./schema');
const W = require('./who');
const B = require('./board');
const UI = require('./ui');
const D = require('./dates');
const RL = require('./radial-layout');
const { RadialMap, dayWords } = require('./radial');
const { glyphOfStatus } = require('./glyphs');

/* The Map's shape, per device (App.loadLocalStorage, never synced): 'circle' (the default) or 'groups'. */
const SHAPE_KEY = 'icor-focus-map-shape';
const SHAPES = ['circle', 'groups'];
const SHAPE_LABEL = { circle: 'Circle', groups: 'Groups' };
const SIGNAL_WORDS = { edits: 'Edited', mentions: 'Named in daily notes', backlinks: 'Linked from notes', opens: 'Opened', ai: 'Changed by the AI', tasks: 'Work on its tasks' };

/* A node in Context (2.9.0), for the Map and the List: where it sits, who did the work, the last 7 days, its
   actions. `host` is the view. */
function nodeSubject(host, node, { now = new Date(), from = 'map', circle = false, range = 7, span = null } = {}) {
  const schema = host.plugin.schema || null;
  const label = S.labelOf(schema, node.type);
  const day = B.dayWord(node.lastDay, now);
  /* a Key Element is its own area (it is listed under itself on the Map) */
  const kes = S.isKindOf(schema, node.type, S.T.keyElement) ? [node.path] : (node.keyElements || []).filter((k) => k !== node.path);
  const props = [];
  props.push(kes[0] ? { k: 'Area', v: host.nameOf(kes[0]), type: S.T.keyElement, path: kes[0] } : { k: 'Area', v: 'Not connected', empty: true });
  if (kes.length > 1) props.push({ k: 'Also in', v: kes.slice(1).map((k) => host.nameOf(k)).join(', ') });
  const goal = (node.goals || []).find((g) => g !== node.path);
  if (goal) props.push({ k: 'Goal', v: host.nameOf(goal), type: S.T.goal, path: goal });
  const project = (node.projects || []).find((p) => p !== node.path);
  if (project) props.push({ k: 'Project', v: host.nameOf(project), type: S.T.project, path: project });
  if (circle && node.status) props.push({ k: 'State', v: S.PROJECT_STATUS_LABEL[node.status] || 'Started', status: glyphOfStatus(node.status) });
  props.push({ k: 'Who', v: B.whoWords(node.who) });
  /* the circle (2.10.0): the ring (what decides the distance), the last 7 days as boxes, and below, what took the
     attention (what decides the size) */
  if (circle) {
    props.push({ k: 'Ring', v: `${RL.RING_NAMES[RL.ringOf(node.lastDay)]} · last touched ${day}` });
    props.push({ k: 'Last 7 days', boxes: dayBoxes(node) });
  } else {
    props.push({ k: 'Last 7 days', bars: B.dayBars(node, 7) });
    props.push({ k: 'Last touched', v: day, num: true });
  }
  const days = new Set([...(node.days ? [].concat(node.days.member || [], node.days.edits || [], node.days.ai || [], node.days.together || []) : [])]);
  const during = circle && span ? ` ${span.when}` : circle && range === 7 ? ' this week' : circle && range === 0 ? ' today' : '';
  const why = days.size ? `${B.whoWords(node.who)} worked on it on ${days.size} ${days.size === 1 ? 'day' : 'days'}${during}${kes.length > 1 ? `; its attention is split ${kes.length} ways` : ''}.` : '';
  const actions = [{ label: 'Open', icon: 'file-text', key: '↵', short: 'open', run: () => host.openNote(node.path) }];
  /* an empty Area is a verb (rule 8): Set area */
  if (circle && !kes[0]) {
    props[0] = { k: 'Area', v: 'Set area', empty: true, action: 'area' };
    actions.push({ id: 'area', label: 'Set area', icon: 'gem', short: 'set area', prop: 'Area', run: () => linkArea(host, node.path) });
  }
  actions.push({ label: 'Open in a new tab', icon: 'external-link', key: '⌘↵', run: () => host.openNote(node.path, false) });
  if (S.isKindOf(schema, node.type, S.T.project) && host.plugin.hasPlanner && host.plugin.hasPlanner()) {
    actions.push({ label: 'Open in the Planner', icon: 'folder-kanban', key: 'P', short: 'planner', run: () => host.openProject(node.path) });
  }
  if (host.plugin.hasChat && host.plugin.hasChat()) {
    const lead = host.leadName() || 'AI';
    actions.push({ label: `Ask ${lead} about it`, icon: 'sparkles', key: 'A', short: `ask ${lead}`, ai: true,
      run: () => host.openWithAi(`What is going on with [[${host.nameOf(node.path)}]]? Read it and what links to it, and tell me in a few lines what I should do next. Ask me before you change anything.`, [node.path]) });
  }
  return {
    id: `${from}:${node.path}`, type: node.type, path: node.path, title: node.name, kindLine: `${label} · ${day}`, why, props, actions,
    sections: circle ? signalSections(node) : undefined,
    label: `${node.name}, ${label}, ${kes[0] ? host.nameOf(kes[0]) : 'not connected'}, ${day}, ${B.whoWords(node.who).toLowerCase()}`,
  };
}

/* The last 7 days as seven boxes, oldest first: 'ai' a day with the AI, 'me' a day of your own, '' none. Pure. */
function dayBoxes(node) {
  const d = node.days || {};
  const has = (k, i) => (d[k] || []).includes(i);
  const out = [];
  for (let i = 6; i >= 0; i--) {
    if (has('together', i) || has('ai', i)) out.push('ai');
    else if (has('member', i) || has('edits', i) || (Array.isArray(node.byDay) && node.byDay[i] > 0)) out.push('me');
    else out.push('');
  }
  return out;
}

/* "What took your attention": the item's attention split by signal, largest first (what decides its size, not its
   distance). Pure. */
function signalSections(node) {
  const sig = Object.entries(node.signals || {}).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 4);
  if (!sig.length) return [];
  const total = sig.reduce((n, [, v]) => n + v, 0) || 1;
  return [{ title: 'What took your attention', rows: sig.map(([k, v]) => ({ k: SIGNAL_WORDS[k] || k, v: `${Math.max(1, Math.round((v / total) * 100))}%`, num: true })) }];
}

/* Set area: the note with ICOR Objects' Connections panel, where its Key Element is set. */
function linkArea(host, path) {
  host.openNote(path, false);
  if (host.hasCommand && host.hasCommand('icor-for-life-objects:show-connections')) window.setTimeout(() => host.runCommand('icor-for-life-objects:show-connections'), 150);
}

/* A drifting goal, project or habit in Context: nothing touched it in the range, so it sits at the edge. */
function driftSubject(host, d) {
  const schema = host.plugin.schema || null;
  const label = S.labelOf(schema, d.type);
  const area = host.nameOf(d.keyElement);
  const props = [{ k: 'Area', v: area, type: S.T.keyElement, path: d.keyElement }];
  if (d.goal) props.push({ k: 'Goal', v: host.nameOf(d.goal), type: S.T.goal, path: d.goal });
  props.push({ k: 'Ring', v: `${RL.RING_NAMES[RL.ringOf(d.day == null ? 999 : d.day)]} · ${d.day == null ? 'not touched lately' : `last touched ${d.day} days ago`}` });
  const actions = [{ label: 'Open', icon: 'file-text', key: '↵', short: 'open', run: () => host.openNote(d.path) },
    { label: 'Open in a new tab', icon: 'external-link', key: '⌘↵', run: () => host.openNote(d.path, false) }];
  if (S.isKindOf(schema, d.type, S.T.project) && host.plugin.hasPlanner && host.plugin.hasPlanner()) {
    actions.push({ label: 'Open in the Planner', icon: 'folder-kanban', key: 'P', short: 'planner', run: () => host.openProject(d.path) });
  }
  if (host.plugin.hasChat && host.plugin.hasChat()) {
    const lead = host.leadName() || 'AI';
    actions.push({ label: `Ask ${lead} about it`, icon: 'sparkles', key: 'A', short: `ask ${lead}`, ai: true,
      run: () => host.openWithAi(`Nothing has touched [[${host.nameOf(d.path)}]] in a while. Read it and what links to it, and tell me in a few lines whether to pick it up, pause it or drop it. Ask me before you change anything.`, [d.path]) });
  }
  const when = dayWords(d.day);
  return {
    id: `map:${d.path}`, type: d.type, path: d.path, title: d.name, kindLine: `${label} · ${when}`,
    why: d.day == null ? `Nothing touched it lately, so it sits in the outer ring of ${area}.` : `Nothing touched it in ${d.day} days, so it sits in the outer ring of ${area}.`,
    props, actions,
    label: `${d.name}, ${label}, ${area}, ${when}`,
  };
}

/* A daily note dated after today (next Monday's): left off the circle until its day. Pure. */
function isFutureDaily(node, todayKey) {
  const base = String(node.path || '').replace(/\.md$/, '').split('/').pop();
  return D.DAILY_NOTE_RE.test(base) && base > todayKey;
}

/* The circle's model (radial-layout's input) from the attention nodes of every who (a who filter dims, it never
   moves), the drifting items and the areas of life. An item sits in its first Key Element, a Key Element's own note in
   its own sector, the rest in Not connected. Shares as the board counts them (B.areaShares). Pure. */
function radialModel({ nodes, drift, areas, schema, nameOf, range, span = null, todayKey, max = 300 }) {
  const name = nameOf || ((p) => String(p || '').replace(/\.md$/, '').split('/').pop());
  let shown = (nodes || []).filter((n) => !isFutureDaily(n, todayKey || D.todayKey()));
  const all = shown.length;
  if (shown.length > max) shown = shown.slice().sort((a, b) => (b.score - a.score) || (a.lastDay - b.lastDay) || (a.path < b.path ? -1 : 1)).slice(0, max);
  const shares = B.areaShares(shown, schema);
  const tier = B.tiers(shown);
  const where = (sector, goals, projects, self) => [sector ? name(sector) : 'Not connected']
    .concat((goals || []).filter((g) => g !== self).slice(0, 1).map(name))
    .concat((projects || []).filter((p) => p !== self).slice(0, 1).map(name)).join(' › ');
  const items = shown.map((n) => {
    const isKe = S.isKindOf(schema, n.type, S.T.keyElement);
    const kes = (n.keyElements || []).filter((k) => k && k !== n.path);
    const sector = kes[0] || (isKe ? n.path : '');
    return {
      id: n.path, path: n.path, name: n.name, type: n.type, day: Math.max(0, n.lastDay || 0), score: Number(n.score) || 0, who: n.who || 'me',
      sector, drift: false, tier: tier.get(n.path) || 'plain', keyElement: isKe,
      entity: !!n.entity || /^(goal|project|habit|person|company|topic|key-element)$/.test(String(n.type)),
      where: where(sector, n.goals, n.projects, n.path), node: n,
    };
  });
  const have = new Set(items.map((i) => i.path));
  for (const d of drift || []) {
    if (have.has(d.path) || !d.keyElement) continue;
    have.add(d.path);
    items.push({
      id: d.path, path: d.path, name: d.name, type: d.type, day: d.day == null ? 999 : Math.max(range + 1, d.day), score: 0, who: 'me', sector: d.keyElement,
      drift: true, tier: 'drift', entity: true, keyElement: false, where: where(d.keyElement, d.goal ? [d.goal] : [], [], d.path), driftItem: d,
    });
  }
  const keys = new Map();
  for (const a of areas || []) if (a && a.path) keys.set(a.path, { key: a.path, name: a.name || name(a.path), share: 0, area: a });
  for (const a of shares.areas) { if (!keys.has(a.key)) keys.set(a.key, { key: a.key, name: name(a.key), share: 0 }); keys.get(a.key).share = a.share; }
  for (const it of items) if (it.sector && !keys.has(it.sector)) keys.set(it.sector, { key: it.sector, name: name(it.sector), share: 0 });
  return { items, areas: [...keys.values()], noneShare: shares.none.share, range, span, hidden: all - shown.length };
}

/* The circle's status line. All: the share not connected (when it is half or more), the area that led, and the first
   that got none (a link to its sector; on the circle the dot is on its name, not here). With a who filter: what that
   filter shows, and that the rest stays dimmed in place. Parts for host.setStatus. Pure. */
function circleStatus(model, who, range, zeroName, onZero, onShowAll, folded = 0) {
  const days = model.span || null;
  const span = B.rangeWords(range, days);
  if (who && who !== 'all') {
    const mine = model.items.filter((i) => !i.drift && i.who === who);
    const words = who === 'together' ? 'you did with the AI' : who === 'ai' ? 'the AI did on its own' : 'you did on your own';
    const when = days ? days.when : range === 0 ? 'today' : range === 7 ? 'this week' : `in ${range} days`;
    if (!mine.length) return [{ strong: `Nothing ${words} ${when}.`, text: ' Everything stays in its place, dimmed. ' }].concat(onShowAll ? [{ text: 'Show all', link: onShowAll }] : []);
    const nc = mine.filter((i) => !i.sector).length;
    return [{ strong: `${mine.length} ${mine.length === 1 ? 'thing' : 'things'} ${words} ${when},`, text: ` ${nc ? `${nc} of them not connected to an area` : 'all of them in an area'}. Everything else stays in its place, dimmed.` }];
  }
  const busy = model.areas.filter((a) => a.share > 0).sort((a, b) => b.share - a.share);
  const parts = [];
  const notLinked = model.noneShare >= 0.5;
  if (notLinked) parts.push({ strong: `${B.pct(model.noneShare)} of ${span} went to things not connected to an area.` });
  if (busy.length) parts.push({ text: notLinked ? ` Of your areas, ${busy[0].name} got the most` : `${busy[0].name} led ${span}` });
  else if (!notLinked) parts.push({ text: days ? `Nothing ${days.when}` : range === 0 ? 'Nothing today yet' : `Nothing in ${range} days` });
  if (zeroName) {
    parts.push({ text: busy.length || !notLinked ? ', and ' : ' ' });
    parts.push({ text: zeroName, link: onZero });
    parts.push({ text: ' got none.' });
  } else if (busy.length || !notLinked) parts.push({ text: '.' });
  /* 2.16.0: a crowded circle folds what it cannot draw into a count beside each area (radial-layout foldToFit) */
  const notDrawn = (model.hidden || 0) + (folded || 0);
  if (notDrawn) parts.push({ text: ` ${notDrawn} more are not drawn${folded ? ' (counted beside their area)' : ''}; Groups shows them all.` });
  return parts;
}

/* An area with no attention, in Context. */
function areaSubject(host, area, from, range, span = null) {
  const goals = (area.goals || []).length;
  const projects = (area.goals || []).reduce((n, g) => n + g.projects.length, 0);
  return {
    id: `${from}:area:${area.path}`, type: S.T.keyElement, path: area.path, title: area.name, kindLine: 'Key Element · no attention',
    why: span ? `Nothing in this area of your life had your attention ${span.when}.` : range === 0 ? 'Nothing in this area of your life had your attention today.' : `Nothing in this area of your life had your attention in ${range} days.`,
    props: [{ k: 'Goals', v: String(goals), num: true }, { k: 'Projects', v: String(projects), num: true }],
    actions: [{ label: 'Open the Key Element', icon: 'file-text', key: '↵', short: 'open', run: () => host.openNote(area.path) }],
    label: `${area.name}, Key Element, no attention`,
  };
}

/* "2 goals · 1 project". Pure. */
function areaCounts(area) {
  const goals = (area.goals || []).length;
  const projects = (area.goals || []).reduce((n, g) => n + (g.projects || []).length, 0);
  const bits = [];
  if (goals) bits.push(`${goals} ${goals === 1 ? 'goal' : 'goals'}`);
  if (projects) bits.push(`${projects} ${projects === 1 ? 'project' : 'projects'}`);
  return bits.join(' · ') || 'no goals yet';
}

/* The who mark after a cell's day: a dot for your own work, the sparkles with the AI, the chip for the AI alone. */
function whoMark(parent, who) {
  const m = parent.createSpan('ifocus-who-mark is-' + (who || 'me'));
  if (who === W.WHO.together) setIcon(m, 'sparkles');
  else if (who === W.WHO.ai) setIcon(m, 'cpu');
  m.setAttr('aria-hidden', 'true');
  return m;
}

/* The tone of a share-bar segment: the text colour at 100, 70, 48, 34, then 24 %. Pure. */
const SEGMENT_TONES = [100, 70, 48, 34, 24];
function segmentTone(i) { return SEGMENT_TONES[Math.min(i, SEGMENT_TONES.length - 1)]; }

class MapPanel {
  constructor(host, parent) {
    this.host = host;
    this.plugin = host.plugin;
    this.root = parent.createDiv('ifocus-map');
    this.boardEl = this.root.createDiv('ifocus-board');
    this.radial = null;
    this.circle = false;
    this.expanded = new Set();
    this.folded = new Set();
    this.lastSize = null;
    /* the circle fills the pane: drawn again when the pane changes size (at most once a frame) */
    const RO = this.root.ownerDocument.defaultView && this.root.ownerDocument.defaultView.ResizeObserver;
    if (RO) {
      this.ro = new RO(() => this.resized());
      this.ro.observe(this.host.body || this.root);
    }
  }

  destroy() {
    if (this.ro) this.ro.disconnect();
    if (this.raf) { (this.root.ownerDocument.defaultView || window).cancelAnimationFrame(this.raf); this.raf = null; }
    if (this.radial) this.radial.destroy();
  }

  /* The shape the member chose on this device: 'circle' (the default) or 'groups'. */
  shape() {
    const v = this.plugin.app && this.plugin.app.loadLocalStorage ? this.plugin.app.loadLocalStorage(SHAPE_KEY) : null;
    return SHAPES.includes(v) ? v : 'circle';
  }

  setShape(v) {
    if (this.plugin.app && this.plugin.app.saveLocalStorage) this.plugin.app.saveLocalStorage(SHAPE_KEY, SHAPES.includes(v) ? v : 'circle');
  }

  /* The pane's width and height (the view's body). */
  paneSize() {
    const b = this.host.body || this.root;
    return { w: b.clientWidth || 0, h: b.clientHeight || 0 };
  }

  resized() {
    if (!this.input || this.host.tab !== 'map') return;
    /* Groups does not depend on the size: only the circle draws again */
    if (this.shape() !== 'circle') return;
    const sz = this.paneSize();
    if (!sz.w || !sz.h) return;
    const last = this.lastSize;
    if (last && Math.abs(last.w - sz.w) < 2 && Math.abs(last.h - sz.h) < 2) return;
    /* still too narrow for a circle: the list stays as it is (and keeps its scroll) */
    if (!this.circle && last && last.w < RL.NARROW && sz.w < RL.NARROW) return;
    const win = this.root.ownerDocument.defaultView || window;
    if (this.raf) return;
    this.raf = win.requestAnimationFrame(() => { this.raf = null; this.redraw(); });
  }

  /* Whether the circle is on offer here: wide enough, not a phone. */
  circleFits() {
    const phone = !!(Platform && Platform.isPhone);
    const w = this.paneSize().w;
    return !phone && (w === 0 || w >= RL.NARROW);
  }

  /* `nodes`: the filtered nodes; `allWho`: the same without the who filter (the circle dims instead, and the who line
     counts them); `areas`: every Key Element with its goals ([{ path, name, goals }]); `drift`: the goals, projects and
     habits nothing touched (gather.driftItems). */
  render(input) {
    this.input = input;
    this.lastSize = this.paneSize();
    const want = this.shape() === 'circle' && this.circleFits();
    /* the circle's frame first, so the stage has its size when the circle measures it */
    const frame = (on) => {
      this.circle = on;
      this.root.toggleClass('is-circle', on);
      if (this.host.body) this.host.body.toggleClass('is-circle', on);
      this.boardEl.toggleClass('is-hidden', on);
      if (this.radial) this.radial.root.toggleClass('is-hidden', !on);
    };
    frame(want);
    const drawn = want && this.renderCircle(input);
    if (!drawn) {
      frame(false);
      if (this.radial) this.radial.suspend();
      this.renderBoard(input);
      /* Circle is chosen but the pane is too small for it: say so, so the control and the view never disagree */
      if (want && (input.allWho || input.nodes || []).length) this.host.statusEl.createSpan({ cls: 'ifocus-status-note', text: ' The circle needs a wider pane, so this is Groups.' });
    }
  }

  /* The circle. False when it cannot be drawn here (nothing to show, or the pane is too small even at 85 %). */
  renderCircle(input) {
    const host = this.host;
    const { allWho, nodes, filters, areas, drift } = input;
    const schema = this.plugin.schema || null;
    const now = new Date();
    const model = radialModel({ nodes: allWho || nodes, drift: drift || [], areas, schema, nameOf: (p) => host.nameOf(p), range: filters.range, span: filters.span || null, todayKey: D.todayKey(now) });
    if (!model.items.length) return false;
    if (!this.radial) this.radial = new RadialMap(host, this.root);
    this.radial.root.removeClass('is-hidden');
    this.boardEl.empty();
    const zero = model.areas.filter((a) => !(a.share > 0));
    const marker = zero.length ? zero[0].key : null;
    const sel = host.selected && host.selected.map;
    const selPath = sel && sel.startsWith('map:') ? sel.slice(4) : null;
    const areaOf = new Map((areas || []).map((a) => [a.path, a]));
    const ok = this.radial.render({
      model, marker,
      state: { who: filters.who, sel: selPath },
      subjectOf: (it) => (it.drift ? driftSubject(host, it.driftItem) : nodeSubject(host, it.node, { now, from: 'map', circle: true, range: filters.range, span: filters.span || null })),
      areaSubjectOf: (key) => (areaOf.get(key) ? areaSubject(host, areaOf.get(key), 'map', filters.range, filters.span || null) : null),
    });
    if (!ok) return false;
    const folded = this.radial.geom ? this.radial.geom.folded || 0 : 0;
    host.setStatus(circleStatus(model, filters.who, filters.range, zero.length ? zero[0].name : null, () => this.radial.selectArea(zero[0].key), () => host.setFilters({ who: 'all' }), folded));
    /* the first selection: the most attended item that is not a daily note, a person, a scratch note or a Key Element,
       so the keys work at once and Context never opens on a nudge to link a daily note */
    if (!host.items.some((x) => x.id === sel)) {
      const skip = /^(daily|person|file|scratchpad|handwriting|key-element)$/;
      const top = model.items.filter((i) => !i.drift && !skip.test(String(i.type)) && !/^\d{4}-\d{2}-\d{2}$/.test(String(i.path).split('/').pop().replace(/\.md$/, ''))
        && host.items.some((x) => x.id === 'map:' + i.path)).sort(RL.byAttention)[0];
      if (top) { host.selected.map = 'map:' + top.path; }
    }
    return true;
  }

  /* ---- what the view asks of the circle (undefined: the board, the view's own walk) ---- */

  onSelected(it) { if (this.circle && this.radial) this.radial.onSelected(it); }

  /* The view showed another tab: nothing of the Map's may float on (2.14.0). */
  hidden() { if (this.radial) this.radial.suspend(); }

  moveKey(key) { return this.circle && this.radial ? this.radial.moveKey(key, this.host.selected.map) : undefined; }

  areaKey(dir) { return this.circle && this.radial ? this.radial.areaKey(dir, this.host.selected.map) : undefined; }

  /* Esc: the page preview, else the card. True when one closed. */
  closeCard() { if (!this.circle || !this.radial) return false; const p = this.radial.closePreview(); const c = this.radial.hideCard(); return p || c; }

  liveText(it) { return this.circle && this.radial ? this.radial.liveText(it) : null; }

  /* ---- the board (Groups) ---- */

  renderBoard(input) {
    const { nodes, allWho, filters, areas } = input;
    const host = this.host;
    const schema = this.plugin.schema || null;
    const root = this.boardEl;
    root.empty();
    const shares = B.areaShares(nodes, schema);
    const named = shares.areas.map((a) => Object.assign(a, { name: host.nameOf(a.key) }));
    const busy = new Set(named.map((a) => a.key));
    const zero = (areas || []).filter((a) => a.path && !busy.has(a.path));
    const status = B.mapStatus(named, zero.map((z) => z.name), filters.range, filters.who, shares.none.share, filters.span || null);
    const parts = [{ text: status.lead + ' ' }];
    if (status.none) {
      parts.push({ marker: true });
      parts.push({ text: status.none, link: () => this.selectArea(zero[0].path) });
      parts.push({ text: status.more ? ` and ${status.more} more got none.` : ' got none.' });
    }
    host.setStatus(parts);

    const tier = B.tiers(nodes);
    const now = new Date();

    if (named.length + (shares.none.nodes.length ? 1 : 0) > 1) {
      const bar = root.createDiv('ifocus-share');
      bar.setAttr('role', 'img');
      UI.srName(bar, 'Share of recorded activity by area: ' + named.map((a) => `${a.name} ${B.pct(a.share)}`).join(', '));
      const segs = named.filter((a) => a.share > 0).map((a) => ({ share: a.share }));
      if (shares.none.share > 0) segs.push({ share: shares.none.share, none: true });
      segs.forEach((s, i) => {
        const seg = bar.createSpan('ifocus-share-seg' + (s.none ? ' is-none' : ''));
        seg.style.flexGrow = String(Math.max(0.01, s.share));
        seg.style.setProperty('--tone', String(segmentTone(i)) + '%');
      });
      const legend = root.createDiv('ifocus-legend');
      for (const a of named) {
        const b = legend.createEl('button', { cls: 'ifocus-legend-item' });
        b.createSpan({ text: a.name + ' ' });
        b.createSpan({ cls: 'ifocus-legend-num', text: B.pct(a.share) });
        b.addEventListener('click', () => this.selectFirstIn(a.key));
      }
      if (shares.none.nodes.length) {
        const b = legend.createEl('button', { cls: 'ifocus-legend-item' });
        b.createSpan({ text: 'Not connected ' });
        b.createSpan({ cls: 'ifocus-legend-num', text: B.pct(shares.none.share) });
        b.addEventListener('click', () => this.selectFirstIn(''));
      }
      for (const z of zero.slice(0, 3)) {
        const b = legend.createEl('button', { cls: 'ifocus-legend-item' });
        b.createSpan({ text: z.name + ' ' });
        b.createSpan({ cls: 'ifocus-legend-num', text: '0' });
        b.addEventListener('click', () => this.selectArea(z.path));
      }
    }

    /* who did the work, counted over what the other filters show */
    const wc = B.whoCounts(allWho || nodes);
    if ((allWho || nodes).length) {
      const line = root.createDiv('ifocus-wholine');
      const part = (who, words, n) => {
        const b = line.createEl('button', { cls: 'ifocus-wholine-item' + (filters.who === who ? ' is-on' : '') });
        b.setAttr('aria-pressed', String(filters.who === who));
        whoMark(b, who);
        b.createSpan({ text: `${words} ` });
        b.createSpan({ cls: 'ifocus-legend-num', text: String(n) });
        b.addEventListener('click', () => host.setFilters({ who: filters.who === who ? 'all' : who }));
      };
      part('me', 'You', wc.me);
      part('together', 'With AI', wc.together);
      part('ai', 'AI only', wc.ai);
    }

    if (!nodes.length) {
      const empty = root.createDiv('ik-empty ifocus-empty');
      empty.createDiv({ cls: 'ifocus-empty-line', text: input.emptyText || 'Your map fills as you work.' });
    }

    for (const a of named) this.section(a.key, a.name, `${B.pct(a.share)} · ${a.nodes.length}`, a.nodes, tier, now);
    if (shares.none.nodes.length) this.section('', 'Not connected', `${B.pct(shares.none.share)} · ${shares.none.nodes.length}`, shares.none.nodes, tier, now, 'Link these to an area so they count.');

    if (zero.length) {
      const z = root.createDiv('ifocus-zero');
      const when = filters.span ? filters.span.when : filters.range === 0 ? 'today' : `in ${filters.range} days`;
      z.createDiv({ cls: 'ifocus-zero-label', text: filters.who === 'ai' ? `Nothing by the AI alone ${when}` : `No attention ${when}` });
      const list = z.createDiv('ifocus-rows');
      list.setAttr('role', 'listbox');
      UI.srName(list, 'No attention');
      for (const area of zero) {
        const row = list.createDiv('ifocus-drow');
        host.badge(row, S.T.keyElement, 20, 'quiet', area.path);
        row.createSpan({ cls: 'ifocus-drow-title', text: area.name });
        row.createSpan({ cls: 'ik-row__meta ifocus-meta', text: areaCounts(area) });
        host.addItem(row, areaSubject(host, area, 'map', filters.range, filters.span || null));
      }
    }
  }

  section(key, name, count, nodes, tier, now, sub) {
    const host = this.host;
    const sec = this.boardEl.createDiv('ifocus-sec');
    sec.dataset.area = key;
    const folded = this.folded.has(key);
    const head = sec.createEl('button', { cls: 'ik-group ifocus-group' });
    head.setAttr('aria-expanded', String(!folded));
    const caret = head.createSpan('ifocus-caret' + (folded ? ' is-folded' : ''));
    setIcon(caret, 'chevron-down');
    if (key) host.badge(head, S.T.keyElement, 20, null, key);
    else host.badge(head, '', 20);
    head.createSpan({ cls: 'ifocus-group-name', text: name });
    head.createSpan({ cls: 'ct', text: count });
    head.addEventListener('click', () => { if (folded) this.folded.delete(key); else this.folded.add(key); this.redraw(); });
    if (folded) return;
    if (sub) sec.createDiv({ cls: 'ifocus-sec-sub', text: sub });
    const ordered = nodes.slice().sort((a, b) => (b.score || 0) - (a.score || 0) || a.lastDay - b.lastDay);
    const whole = this.expanded.has(key) || ordered.length <= B.AREA_SHOWN + 1;
    const grid = sec.createDiv('ifocus-cells');
    grid.setAttr('role', 'listbox');
    UI.srName(grid, `${name}, ${nodes.length} ${nodes.length === 1 ? 'item' : 'items'}`);
    for (const n of whole ? ordered : ordered.slice(0, B.AREA_SHOWN)) {
      const cell = grid.createDiv('ifocus-cell is-' + (tier.get(n.path) || 'plain'));
      host.badge(cell, n.type, 20, tier.get(n.path) === 'plain' ? null : tier.get(n.path), n.path);
      cell.createSpan({ cls: 'ifocus-cell-name', text: n.name });
      cell.createSpan({ cls: 'ifocus-cell-day', text: B.dayWord(n.lastDay, now) });
      whoMark(cell, n.who);
      host.addItem(cell, nodeSubject(host, n, { now, from: 'map' }));
    }
    if (!whole) {
      const more = sec.createEl('button', { cls: 'ifocus-more', text: `${ordered.length - B.AREA_SHOWN} more` });
      more.addEventListener('click', () => { this.expanded.add(key); this.redraw(); });
    }
  }

  redraw() {
    /* the keyboard keeps its place: when the focus was in the view, the selection takes it back */
    const doc = this.root.ownerDocument;
    const a = doc.activeElement;
    if (a && a.classList && a.classList.contains('ifocus-item') && this.host.contentEl && this.host.contentEl.contains(a)) this.host.keepFocus = true;
    this.host.resetItems();
    this.render(this.input);
    this.host.settleSelection();
  }

  selectFirstIn(key) {
    const sec = [...this.boardEl.querySelectorAll('.ifocus-sec')].find((s) => s.dataset.area === key);
    const first = sec && sec.querySelector('.ifocus-item');
    if (first) { this.host.select(first.dataset.id, true); first.scrollIntoView({ block: 'nearest' }); }
  }

  selectArea(path) {
    const id = `map:area:${path}`;
    this.host.select(id, true);
  }
}

module.exports = { MapPanel, nodeSubject, areaSubject, areaCounts, segmentTone, SEGMENT_TONES, whoMark, driftSubject, radialModel, circleStatus, dayBoxes, signalSections, isFutureDaily, SHAPE_KEY, SHAPES, SHAPE_LABEL };
