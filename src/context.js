/* FOCUS IN CONTEXT (2.9.0, ICOR-71): the selected item lives in the right sidebar's Context tab.
 *
 * Spec: "design - Agenda and Context sidebar" (5 Dec 2026), decisions 5 and 6 and the row for Focus in "Every context,
 * per view". Up to 2.8 the selected row opened in a detail column inside Focus's own pane; that column is gone. Today,
 * Map and List (`icor-focus-view`) and the Inbox (`icor-focus-inbox`) take the whole main area, and what the column
 * said is drawn as two Context parts through the ICOR kit (kit 1.7.0, `IcorKit.contextPart`):
 *
 *   focus-selected        "Selected in Focus": the kind and state, the title, why it needs you, its properties, the last
 *                         line, then Do with keys (Add a next task T, Ask Holista A, Open ↵, Pause P; Set goal G sits
 *                         on the Goal property, so no fact is said twice).
 *   focus-inbox-selected  "Selected in Inbox": the line or the file or source, where it came from, Carry on with keys.
 *
 * Selecting (decision 5): a click, a tap or Space on a row shows it in Context and opens the sidebar (the kit decides,
 * with the shared "Open the sidebar when I select something" setting); an arrow that moves the selection only updates
 * Context, never opens it. On a phone a tap opens the item's own page; an item with no page of its own (the Inbox row
 * "73 things to process") opens the drawer. The keys still work in the view: its own key handler runs the selected
 * item's actions (T G A P …), exactly as the Do list in Context shows them.
 *
 * "Add a next task" (P1.2): the row turns into a field in Context; Enter adds the task through ICOR Planner's
 * api.addTask, linked to the project, and the project leaves "Projects without a next task" when Focus draws again.
 *
 * Focus is also a fallback host for Context (the kit's claim order: Objects, Planner, Focus …), so the parts show with
 * ICOR Objects off. The pure half (partSpecs, selectionDecision, kitStateOf, doActions, propAction, footKeys) is for
 * the gates. */

'use strict';

/* global IcorKit: the ICOR kit, at the top of main.js */
const obsidian = require('obsidian');

const PART_FOCUS = 'focus-selected';
const PART_INBOX = 'focus-inbox-selected';
const VIEW_FOCUS = 'icor-focus-view';
const VIEW_INBOX = 'icor-focus-inbox';

/* The letters an action may carry, for the part's own keys (the kit runs them when the focused row takes none). */
const ACTION_LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

/* What a selection does (decision 5). `how`: 'click' (a click or tap), 'key' (Space on the row), 'arrow' (the arrows
   moved it), 'settle' (a redraw kept or took a selection). Returns { act: 'show', open, noPage } to hand the kit,
   { act: 'page' } to open the item's own page (a phone's tap on an item that has one), or { act: 'refresh' }. Pure. */
function selectionDecision({ how, mobile = false, hasPage = true }) {
  if (how === 'click' || how === 'key') {
    if (mobile && hasPage && how === 'click') return { act: 'page' };
    return { act: 'show', open: true, noPage: !!mobile && !hasPage };
  }
  if (how === 'arrow') return { act: 'show', open: false, noPage: false };
  return { act: 'refresh' };
}

/* Focus's glyph names to the kit's work states (shape says the state, only done is green). Pure. */
function kitStateOf(glyph) {
  return ({ open: 'open', started: 'started', waiting: 'paused', done: 'done', dropped: 'dropped', captured: 'captured' })[glyph] || 'open';
}

/* The actions the Do list shows: those not sitting on a property (Set goal G sits on Goal). Pure. */
function doActions(sub) {
  return ((sub && sub.actions) || []).filter((a) => !a.prop);
}

/* The action a property carries ("Set goal" with G), or null. Pure. */
function propAction(sub, prop) {
  if (!prop || !prop.action) return null;
  return ((sub && sub.actions) || []).find((a) => a.id === prop.action) || null;
}

/* The key an action shows as one lower-case letter, or null (↵ and ⌘↵ are not letters). Pure. */
function letterOf(a) {
  return a && typeof a.key === 'string' && /^[A-Za-z]$/.test(a.key) ? a.key.toLowerCase() : null;
}

/* The view's foot (decision 6): "↑↓ move · ↵ open · ⌘⇧J details · 1–3 views"; the Inbox has no views to switch. Each
   entry is [caps, label]. Pure. */
function footKeys(tab, mac = true) {
  /* 2.10.0: the circular Map moves in every direction and has its areas: "←↑↓→ move · ↵ open · ⌘↓ next area · ⌘↵ new tab" */
  if (tab === 'map-circle') {
    return [[['←', '↑', '↓', '→'], 'move'], [['↵'], 'open'], [mac ? ['⌘', '↓'] : ['Alt', '↓'], 'next area'], [mac ? ['⌘', '↵'] : ['Ctrl', '↵'], 'new tab']];
  }
  const out = [[['↑', '↓'], 'move'], [['↵'], 'open'], [mac ? ['⌘', '⇧', 'J'] : ['Ctrl', '⇧', 'J'], 'details']];
  if (tab !== 'inbox') out.push([['1', '–', '3'], 'views']);
  return out;
}

/* The two parts as the kit takes them. `fc` is the FocusContext (or a stand-in): its render, title and key runner. */
function partSpecs(fc) {
  const keys = (which) => Object.fromEntries(ACTION_LETTERS.map((k) => [k, () => fc.runKey(which, k)]));
  return [
    {
      id: PART_FOCUS, label: 'Selected', views: [VIEW_FOCUS], order: 10, api: 1,
      label2: (ctx) => (fc.isMapOf && fc.isMapOf(ctx) ? 'Selected on the Map' : 'Selected in Focus'),
      title: (ctx) => fc.titleOf(ctx),
      render: (el, ctx) => fc.render(el, ctx, PART_FOCUS),
      keys: keys(PART_FOCUS),
    },
    {
      id: PART_INBOX, label: 'Selected', views: [VIEW_INBOX], order: 10, api: 1,
      label2: () => 'Selected in Inbox',
      title: (ctx) => fc.titleOf(ctx),
      render: (el, ctx) => fc.render(el, ctx, PART_INBOX),
      keys: keys(PART_INBOX),
    },
  ];
}

/* ---- drawing (plain DOM, so the gates' fake DOM draws it too) ---- */

function mk(parent, tag, cls, text) {
  const e = parent.ownerDocument.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined && text !== null) e.textContent = text;
  parent.appendChild(e);
  return e;
}

function icon(el, id) {
  if (typeof obsidian.setIcon === 'function') { try { obsidian.setIcon(el, id); } catch (e) { /* no icon */ } }
}

function kbd(parent, text) {
  const k = mk(parent, 'kbd', 'ik-key ik-key--bare ifocus-cx-key', text);
  k.setAttribute('aria-hidden', 'true');
  return k;
}

/* A row the kit's tree walks, made by hand (a property, the add field): role treeitem, keys through `icor-daily:key`. */
function handRow(parent, cls, id, keys) {
  const r = mk(parent, 'div', cls);
  r.setAttribute('role', 'treeitem');
  r.setAttribute('aria-level', '2');
  r.tabIndex = -1;
  r.dataset.rowId = id;
  r.addEventListener('icor-daily:key', (ev) => {
    const k = ev.detail && ev.detail.key;
    const fn = k && keys[k];
    if (fn) { ev.preventDefault(); fn(); }
  });
  return r;
}

/* Draw one subject into the part's tree. `host` draws type badges (the view); `o`: { adding, onAdd(sub, words),
   onAddStart(sub), onAddCancel(sub) }. Returns the add field when it is drawn. Synchronous: only the last line comes
   later, into its box. */
function drawSubject(tree, sub, host, o = {}) {
  const doc = tree.ownerDocument;
  const keysOf = {};
  /* 3.0.2: a picker on a property (Status, Due, Project …) opens beside that property's row, from its key too */
  const propRows = {};
  /* in Context, T opens the field here (the view's own T brings Context to the front first) */
  const runOf = (a) => (a.id === 'next' && o.onAddStart ? () => o.onAddStart(sub) : () => a.run(a.prop ? propRows[a.id] || null : undefined));
  for (const a of sub.actions || []) { const l = letterOf(a); if (l && !keysOf[l]) keysOf[l] = runOf(a); }

  const head = mk(tree, 'div', 'ifocus-cx-head');
  const kind = mk(head, 'div', 'ifocus-cx-kind');
  if (sub.type !== undefined && host && host.badge) host.badge(kind, sub.type, 20, null, sub.path);
  else if (sub.icon) { const i = mk(kind, 'span', 'ifocus-cx-icon'); i.setAttribute('aria-hidden', 'true'); icon(i, sub.icon); }
  mk(kind, 'span', 'ifocus-cx-kindline', sub.kindLine || '');
  mk(head, 'h2', 'ifocus-cx-title' + (sub.quote ? ' is-quote' : ''), sub.title);
  if (sub.why) mk(head, 'div', 'ifocus-cx-why', sub.why);

  if (sub.props && sub.props.length) {
    const props = mk(tree, 'div', 'ik-props ifocus-cx-props');
    /* one list: the checker and screen readers read the touching rows as its items (an action row stays a treeitem) */
    props.setAttribute('role', 'list');
    for (const p of sub.props) {
      const act = propAction(sub, p);
      const row = act
        ? handRow(props, 'ik-prop ifocus-cx-prop is-action', `prop:${p.k}`, Object.assign({}, keysOf, { enter: () => act.run(propRows[act.id] || null) }))
        : mk(props, 'div', 'ik-prop ifocus-cx-prop');
      if (!act) row.setAttribute('role', 'listitem');
      if (act) {
        propRows[act.id] = row;
        /* 3.0.2: the key sits on the row already (its cap), so the foot says the action once: "↵ due date · esc back" */
        row.dataset.hints = `↵:${act.short || 'set'};esc:back`;
        row.addEventListener('click', () => act.run(row));
        /* 3.0.2: says it can be changed (a screen reader hears "Due, Overdue · Sat, button") */
        row.setAttribute('aria-roledescription', 'button');
      }
      mk(row, 'span', 'ik-prop__k', p.k);
      const v = mk(row, 'span', 'ik-prop__v' + (p.empty ? ' is-empty' : '') + (p.num ? ' is-num' : '') + (p.late ? ' is-late' : ''));
      if (p.status) {
        const st = mk(v, 'span', 'ifocus-cx-st is-' + kitStateOf(p.status));
        /* 2.12.0: an open task's circle in the task type's colour (the schema's, through the kit); done stays the tick */
        if (p.ink && kitStateOf(p.status) === 'open') { st.classList.add('is-task'); st.style.setProperty('--ifocus-task-ink', p.ink); }
        IcorKit.kitStatus(st, kitStateOf(p.status));
      }
      if (p.type !== undefined && !p.empty && host && host.badge) host.badge(v, p.type, 20, null, p.path);
      if (p.bars && host && host.bars) host.bars(v, p.bars);
      else if (p.boxes) dayBoxes(v, p.boxes);
      else mk(v, 'span', 'ifocus-cx-text', p.v);
      if (act && act.key) kbd(v, act.key);
    }
  }

  /* 2.10.0: more facts under a quiet label ("What took your attention" on the Map) */
  for (const sec of sub.sections || []) {
    if (!sec.rows || !sec.rows.length) continue;
    mk(tree, 'div', 'ifocus-cx-sec', sec.title);
    const list = mk(tree, 'div', 'ik-props ifocus-cx-props');
    list.setAttribute('role', 'list');
    for (const r of sec.rows) {
      const row = mk(list, 'div', 'ik-prop ifocus-cx-prop');
      row.setAttribute('role', 'listitem');
      mk(row, 'span', 'ik-prop__k', r.k);
      const v = mk(row, 'span', 'ik-prop__v' + (r.num ? ' is-num' : ''));
      mk(v, 'span', 'ifocus-cx-text', r.v);
    }
  }

  if (sub.peek) {
    const peek = mk(tree, 'div', 'ifocus-cx-quote');
    peek.hidden = true;
    Promise.resolve(typeof sub.peek === 'function' ? sub.peek() : sub.peek).then((text) => {
      if (!text || !peek.isConnected) return;
      peek.textContent = text;
      peek.hidden = false;
    }, () => {});
  }

  const acts = doActions(sub);
  let field = null;
  if (acts.length) {
    mk(tree, 'div', 'ifocus-cx-sec', sub.doTitle || 'Do');
    const list = mk(tree, 'div', 'ifocus-cx-acts');
    list.setAttribute('role', 'group');
    acts.forEach((a, i) => {
      if (a.id === 'next' && o.adding === sub.id) { field = addField(list, sub, a, keysOf, o); return; }
      const run = runOf(a);
      const keys = Object.assign({}, keysOf);
      const l = letterOf(a);
      if (l) keys[l] = run;
      const hint = a.key === '↵' ? `↵:${a.short || 'open'}` : `↵:${a.short || 'do it'}${a.key ? `;${a.key}:${a.short || 'do it'}` : ''}`;
      const r = IcorKit.kitRow(list, {
        id: `do:${a.id || a.label}`, title: a.label, kind: 'action', glyph: { icon: a.icon || 'arrow-right' },
        onOpen: () => run(), keys, hints: `${hint};esc:back`, decision: i === 0,
      });
      r.classList.add('ifocus-cx-act');
      if (a.ai) r.classList.add('is-ai');
      if (a.key) kbd(r, a.key);
    });
  }
  void doc;
  return field;
}

/* The last 7 days as seven small boxes, oldest first, a weekday under each: a dot for a day of your own, the
   sparkle for a day with the AI (2.10.0, the Map in Context). */
function dayBoxes(parent, boxes) {
  const strip = mk(parent, 'span', 'ifocus-cx-days');
  strip.setAttribute('aria-label', `${boxes.filter(Boolean).length} of the last 7 days`);
  strip.setAttribute('role', 'img');
  const now = new Date();
  const names = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  boxes.forEach((b, i) => {
    const day = mk(strip, 'span', 'ifocus-cx-day');
    const box = mk(day, 'span', 'ifocus-cx-daybox' + (b ? ' is-on' : ''));
    if (b === 'ai') { const a = mk(box, 'span', 'ifocus-cx-dayai'); icon(a, 'sparkle'); }
    else if (b) mk(box, 'span', 'ifocus-cx-daydot');
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (boxes.length - 1 - i));
    mk(day, 'span', 'ifocus-cx-dayname', names[d.getDay()]);
  });
  return strip;
}

/* "Add a next task" as a field: type it, Enter adds it, Esc or leaving it empty puts the row back. */
function addField(list, sub, a, keysOf, o) {
  const row = handRow(list, 'ids-row ids-row--action ifocus-cx-act ifocus-cx-add', 'do:next', {});
  row.dataset.decision = 'true';
  row.dataset.hints = '↵:add;esc:cancel';
  const gi = mk(row, 'span', 'ids-gi');
  gi.setAttribute('aria-hidden', 'true');
  icon(gi, a.icon || 'plus');
  const input = mk(row, 'input', 'ifocus-cx-input');
  input.type = 'text';
  input.setAttribute('placeholder', 'The next task, then Enter');
  input.setAttribute('aria-label', `Add a next task to ${sub.title}`);
  kbd(row, '↵');
  let done = false;
  const finish = (fn) => { if (done) return; done = true; fn(); };
  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && !ev.isComposing) {
      ev.preventDefault();
      ev.stopPropagation();
      const words = String(input.value || '').trim();
      if (!words) return;
      finish(() => o.onAdd && o.onAdd(sub, words, row));
    } else if (ev.key === 'Escape') {
      ev.preventDefault();
      ev.stopPropagation();
      finish(() => o.onAddCancel && o.onAddCancel(sub, true));
    }
  });
  input.addEventListener('blur', () => {
    if (String(input.value || '').trim()) return;
    const w = row.ownerDocument.defaultView;
    const later = (fn) => (w && w.setTimeout ? w.setTimeout(fn, 0) : setTimeout(fn, 0));
    later(() => { if (row.isConnected && row.ownerDocument.activeElement !== input) finish(() => o.onAddCancel && o.onAddCancel(sub, false)); });
  });
  /* the kit lands its focus on the row (⌘⇧J, T from the view): the field takes it, once (Esc in the field gives the focus
     back to the row, and it stays there) */
  let handed = false;
  row.addEventListener('focusin', (ev) => { if (ev.target === row && !handed) { handed = true; input.focus(); } });
  input.addEventListener('focus', () => { handed = true; });
  void keysOf;
  return input;
}

/* The property row of Context for a picker opened by its key (3.0.2), or null. */
function propRowIn(k) {
  const doc = globalThis.document;
  if (!doc || !doc.querySelector) return null;
  const want = `prop:${k}`;
  for (const r of doc.querySelectorAll('.icor-context [data-row-id]')) { if (r.dataset.rowId === want) return r; }
  return null;
}

/* ---- the plugin's side ---- */

class FocusContext {
  constructor(plugin) {
    this.plugin = plugin;
    this.handles = {};
    this.adding = null;
  }

  start() {
    const plugin = this.plugin;
    /* Focus hosts Context only when no other copy does (Objects first): the kit decides */
    if (typeof IcorKit.contextHost === 'function') IcorKit.contextHost(plugin);
    for (const spec of partSpecs(this)) this.handles[spec.id] = IcorKit.contextPart(plugin, spec);
  }

  partOf(view) {
    return view && typeof view.getViewType === 'function' && view.getViewType() === VIEW_INBOX ? PART_INBOX : PART_FOCUS;
  }

  handleOf(view) { return this.handles[this.partOf(view)] || null; }

  /* The Focus view a part is drawn for (the main leaf's), or null. */
  viewOf(ctx) {
    const v = ctx && ctx.view;
    return v && typeof v.currentSubject === 'function' ? v : null;
  }

  /* Whether a part is drawn for the Map (its label then says "Selected on the Map"). */
  isMapOf(ctx) {
    const v = this.viewOf(ctx);
    return !!(v && v.tab === 'map');
  }

  titleOf(ctx) {
    const v = this.viewOf(ctx);
    const sub = v ? v.currentSubject() : null;
    return sub ? sub.title : '';
  }

  isMobile() { return !!(obsidian.Platform && obsidian.Platform.isMobile); }

  /* The view selected something: show it in Context, open the item's page, or only redraw (selectionDecision). */
  selected(view, sub, how) {
    /* a redraw while the person types a next task keeps the field (and what is in it) as it is */
    if (how === 'settle' && this.adding && sub && sub.id === this.adding) return { act: 'keep' };
    if (this.adding && (!sub || sub.id !== this.adding)) this.adding = null;
    const h = this.handleOf(view);
    const d = selectionDecision({ how, mobile: this.isMobile(), hasPage: !!(sub && sub.path) });
    if (d.act === 'page') {
      const first = (sub.actions || []).find((a) => a.key === '↵') || (sub.actions || [])[0];
      if (first) first.run();
      return d;
    }
    if (!h) return d;
    if (d.act === 'show' && sub) h.show({ open: d.open, title: sub.title, noPage: d.noPage });
    else h.refresh();
    return d;
  }

  /* A letter in Context on no row that takes it: the selected item's action with that key. */
  runKey(part, k) {
    const v = this.currentView(part);
    const sub = v ? v.currentSubject() : null;
    const a = sub ? (sub.actions || []).find((x) => letterOf(x) === k) : null;
    if (!a) return false;
    if (a.id === 'next') this.startAdd(v, sub, true);
    else if (a.prop) a.run(propRowIn(a.prop));
    else a.run();
    return true;
  }

  currentView(part) {
    const ws = this.plugin.app.workspace;
    const type = part === PART_INBOX ? VIEW_INBOX : VIEW_FOCUS;
    const leaf = (ws.getMostRecentLeaf && ws.getMostRecentLeaf(ws.rootSplit)) || ws.activeLeaf;
    if (leaf && leaf.view && typeof leaf.view.getViewType === 'function' && leaf.view.getViewType() === type) return leaf.view;
    const any = (ws.getLeavesOfType(type) || [])[0];
    return any ? any.view : null;
  }

  /* T: the "Add a next task" row becomes a field in Context. From the view (T there), Context comes to the front and
     takes the focus, so the person can type at once; Esc in the field goes back. */
  startAdd(view, sub, inContext) {
    if (!sub) return;
    this.adding = sub.id;
    const h = this.handleOf(view);
    if (!h) return;
    if (inContext) { h.refresh(); this.focusField(); return; }
    h.show({ open: true, title: sub.title });
    if (typeof IcorKit.contextEnter === 'function') IcorKit.contextEnter();
  }

  focusField() {
    const doc = globalThis.document;
    const f = doc && doc.querySelector ? doc.querySelector('.icor-context .ifocus-cx-input') : null;
    if (f && f.focus) f.focus();
  }

  cancelAdd(view, sub, refocus) {
    if (this.adding !== (sub && sub.id)) return;
    this.adding = null;
    const h = this.handleOf(view);
    if (h) h.refresh();
    if (refocus) {
      const doc = globalThis.document;
      const r = doc && doc.querySelector ? doc.querySelector('.icor-context [data-row-id="do:next"]') : null;
      if (r && r.focus) r.focus();
    }
  }

  async add(view, sub, words, near) {
    this.adding = null;
    const res = await this.plugin.addNextTask(sub.path, words);
    if (res && IcorKit.kitToast) IcorKit.kitToast(near, `Added “${words}” to ${sub.title}.`);
    const h = this.handleOf(view);
    if (h) h.refresh();
    return res;
  }

  /* The part's drawing: the main view's selected item, or a calm line. */
  render(el, ctx, part) {
    const view = this.viewOf(ctx);
    const sub = view ? view.currentSubject() : null;
    if (!sub) {
      IcorKit.kitNote(el, part === PART_INBOX ? 'Nothing waits in your Inbox. What lands there shows here when you select it.' : 'Select a row in Focus to see what it needs and what you can do.');
      return;
    }
    drawSubject(el, sub, view, {
      adding: this.adding,
      onAddStart: (s) => this.startAdd(view, s, true),
      onAdd: (s, words, near) => this.add(view, s, words, near),
      onAddCancel: (s, refocus) => this.cancelAdd(view, s, refocus),
    });
  }
}

module.exports = { FocusContext, partSpecs, selectionDecision, kitStateOf, doActions, propAction, letterOf, footKeys, drawSubject, PART_FOCUS, PART_INBOX, VIEW_FOCUS, VIEW_INBOX };
