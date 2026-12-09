/* THE FOCUS VIEW (2.5.0, INKLINERL): three views of one model in one shell.
 *
 * 4 Dec 2026: "currently confusing … might be much more straightforward". The Linear study's plan §4 gives
 * Today, Map and List one shell: the title with a "?" and Today · Map · List on the right (keys 1 2 3), one status
 * line, the filters (Map and List), the work in groups in order of urgency and a thin foot with the keys. 2.9.0
 * (ICOR-71): the shell takes the whole main area; the selected item shows in the right sidebar's Context tab (its
 * properties and its actions, select then act, src/context.js), no longer in a column of its own. Rows stay quiet. The
 * arrow keys walk the rows and cells (roving focus, one tab stop) and Context follows; a click or Space shows the item
 * in Context; Enter does the action that shows ↵ (open), a letter the action that shows it; Shift with 1 to 9 opens a
 * saved view.
 *   Today  "is everything under control?": your day, overdue, the Inbox, the projects that need you;
 *   Map    the life board: where attention went, by area of your life, and what got none;
 *   List   a table of what had your attention: saved views as tabs, groups, who, the last 7 days. */

'use strict';

const { ItemView, Notice, Modal, Setting, Menu, setIcon, Platform, Scope } = require('obsidian');
const S = require('./schema');
const W = require('./who');
const V = require('./views');
const A = require('./attention');
const B = require('./board');
const UI = require('./ui');
const { MapPanel, SHAPES, SHAPE_LABEL } = require('./map');
const { ListPanel } = require('./list');
const { TodayPanel } = require('./today');
const CX = require('./context');
const D = require('./dates');
const Words = require('./words');
const { KindPicker } = require('./kinds');
const { InboxPanel } = require('./intakepanel');
const I = require('./intake');

const VIEW_TYPE_FOCUS = 'icor-focus-view';
/* 2.8.0 (ICOR-67): the Inbox is a page of its own, with its own view type, so the App navigation highlights its row */
const VIEW_TYPE_INBOX = 'icor-focus-inbox';
const INBOX_TAB = { id: 'inbox', label: 'Inbox', key: '', title: 'Inbox' };
const TABS = [
  { id: 'today', label: 'Today', key: '1', title: 'Today' },
  { id: 'map', label: 'Map', key: '2', title: 'Map' },
  { id: 'list', label: 'List', key: '3', title: 'List' },
];

/* The page title: plain, the view's name (INKLINE's working page: the date is in the status line). Pure. */
function pageTitle(tab) {
  if (tab === 'inbox') return INBOX_TAB.title;
  const t = TABS.find((x) => x.id === tab) || TABS[0];
  return t.title;
}

/* What Enter (and a double click) does: the action that shows ↵, else the first. Pure. */
function primaryAction(sub) {
  const acts = (sub && sub.actions) || [];
  return acts.find((a) => a.key === '↵') || acts[0] || null;
}

/* The keys the foot shows (2.9.0, decision 6): "↑↓ move · ↵ open · ⌘⇧J details · 1–3 views", the same whatever is
   selected (the selected item's own keys are in Context, beside it). Each [caps, label]. Pure. */
function footHints(tab, mac = true) {
  return CX.footKeys(tab, mac);
}

/* Asks for a saved view's name. Enter saves, Escape closes. */
class NameModal extends Modal {
  constructor(app, { title, value, cta }, onDone) {
    super(app);
    this.opts = { title, value, cta };
    this.onDone = onDone;
  }
  onOpen() {
    this.titleEl.setText(this.opts.title);
    let value = this.opts.value || '';
    const submit = () => { const v = value.trim(); if (!v) return; this.close(); this.onDone(v); };
    new Setting(this.contentEl).setName('Name').addText((t) => {
      t.setValue(value).setPlaceholder('This week, my projects').onChange((v) => { value = v; });
      t.inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
      window.setTimeout(() => t.inputEl.focus(), 0);
    });
    const row = this.contentEl.createDiv('ifocus-modal-acts');
    UI.button(row, { text: 'Cancel', shortcut: 'esc', onClick: () => this.close() });
    UI.button(row, { text: this.opts.cta, key: '↵', onClick: submit });
  }
  onClose() { this.contentEl.empty(); }
}

/* The "?" beside the title: what the view is for and its keys, in one quiet sheet. */
const HELP = {
  today: 'Today answers one question: is everything under control? Your day comes first, then what is overdue, your Inbox and the projects that need you, most urgent first. Select a row to see why it is here and what you can do.',
  map: 'The Map shows what is closest to you right now. You are in the middle; what had your attention today sits next to you, this week further out, and what nothing touched drifts to the edge as a hollow ring. Each slice is an area of your life, an empty one has a dashed edge, and items in no area sit in Not connected. A bigger badge had more of your attention. The sparkle is work with the AI, a dashed ring the AI alone. Prefer a list? Choose Groups; Focus remembers it on this device.',
  inbox: 'The Inbox is everything still waiting to be processed: the files in your Inbox folder, a group for each folder in it, the lines of your daily notes not carried on yet, and the sources you have not read. Select a row to see what it is and what you can do with it; Nothing to do sets it aside here and never changes the note.',
  list: 'The List is a table of everything that had your attention: grouped by area of your life, with who did the work and how much attention each day had in the last week. Save the filters as a view; Shift and a number open it.',
};
const HELP_KEYS_INBOX = [['↑ ↓', 'move'], ['space', 'show it in Context'], ['↵', 'open'], ['⌘↵', 'open in a new tab'], ['T N S', 'carry a line on as a task, a note, a source'], ['F M P', 'turn into an object, move, process'], ['A', 'ask your AI'], ['X', 'nothing to do'], ['D', 'delete (Undo in the notice)'], ['R', 'the reading queue'], ['⌘⇧J', 'go to Context and back'], ['?', 'this sheet']];
const HELP_KEYS_MAP = [['1 2 3', 'Today, Map, List'], ['← ↑ ↓ →', 'the nearest item that way'], ['⌘↓ ⌘↑', 'the next or previous area'], ['Home', 'the most attended item'], ['space', 'show it in Context'], ['↵', 'open'], ['⌘↵', 'open in a new tab'], ['esc', 'close the card'], ['⌘⇧J', 'go to Context and back'], ['?', 'this sheet']];
const HELP_KEYS = [['1 2 3', 'Today, Map, List'], ['↑ ↓ ← →', 'move'], ['space', 'show it in Context'], ['↵', 'open'], ['⌘↵', 'open in a new tab'], ['T G A P', 'the actions Context shows'], ['⌘⇧J', 'go to Context and back'], ['⇧1–9', 'a saved view'], ['?', 'this sheet']];
class HelpModal extends Modal {
  constructor(app, tab) { super(app); this.tab = tab; }
  onOpen() {
    this.titleEl.setText(`${pageTitle(this.tab)}, explained`);
    this.contentEl.addClass('ifocus-help-sheet');
    this.contentEl.createEl('p', { text: HELP[this.tab] || HELP.today });
    const list = this.contentEl.createDiv('ifocus-help-keys');
    for (const [k, label] of (this.tab === 'inbox' ? HELP_KEYS_INBOX : this.tab === 'map' ? HELP_KEYS_MAP : HELP_KEYS)) {
      const r = list.createDiv('ifocus-help-key');
      r.createSpan({ text: label });
      r.createEl('kbd', { cls: 'ik-key ik-key--quiet', text: k });
    }
  }
  onClose() { this.contentEl.empty(); }
}

class FocusView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.tab = plugin.settings.view || 'today';
    this.model = { nodes: [], edges: [], windowDays: 7 };
    this.panels = {};
    this.dirty = true;
    this.seq = 0;
    this.kindState = { open: false, index: 0 };
    this.items = [];
    this.selected = {};
    /* 2.10.1: ⌘↵ on a row opens it in a new tab. Obsidian's own hotkey for ⌘↵ (open the link under the cursor in a new
       tab) is global and took the key before the view saw it; the view's scope comes first while Focus is in front, and
       passes the key on everywhere else (an input, a control). */
    if (typeof Scope === 'function') {
      this.scope = new Scope(this.app.scope);
      this.scope.register(['Mod'], 'Enter', (e) => {
        const t = e && e.target;
        if (!(t && t.classList && t.classList.contains('ifocus-item') && this.contentEl.contains(t))) return true;
        if (e.preventDefault) e.preventDefault();
        /* the focused item, which on the circle can differ from the selection (2.14.0) */
        const it = this.items.find((x) => x.el === t);
        if (it && it.id !== this.selected[this.tab]) this.select(it.id, false, true, 'arrow');
        this.openSelected(true);
        return false;
      });
    }
  }

  /* The views this tab switches between (the Inbox view has one, and no switch). */
  tabList() { return TABS; }

  getViewType() { return VIEW_TYPE_FOCUS; }
  getDisplayText() { return 'Focus'; }
  getIcon() { return 'focus'; }

  getState() { return Object.assign({}, super.getState ? super.getState() : {}, { tab: this.tab }); }
  async setState(state, result) {
    if (state && this.tabList().some((t) => t.id === state.tab)) this.setTab(state.tab, true);
    if (super.setState) await super.setState(state, result);
  }

  /* The filters shown: the member's own, with the range of a span of days when another plugin opened Focus on one
     (2.14.5, `span` as V.spanOf gives it, worked out for this moment so it holds over midnight). */
  get filters() {
    const f = this.savedFilters;
    const span = this.plugin.span ? V.spanOf(this.plugin.span, new Date()) : null;
    return span ? Object.assign(f, { range: span.range, span }) : f;
  }

  /* The member's own filters, as saved: what a change of filter starts from, so a span is never written. */
  get savedFilters() { return V.normaliseFilters(this.plugin.settings.filters); }

  async onOpen() {
    const root = this.contentEl;
    root.empty();
    root.addClass('ifocus-root');
    root.setAttr('data-ink-plugin', 'icor-for-life-focus');
    root.setAttr('tabindex', '-1');

    const shell = root.createDiv('ifocus-shell');
    const main = shell.createEl('section', { cls: 'ifocus-main' });
    const head = main.createDiv('ifocus-head');
    const top = head.createDiv('ifocus-top');
    this.titleEl = top.createEl('h1', { cls: 'ifocus-title' });
    const help = top.createEl('button', { cls: 'ifocus-help', text: '?' });
    UI.tip(help, 'What this view shows, and its keys (?)');
    this.registerDomEvent(help, 'click', () => new HelpModal(this.app, this.tab).open());
    this.tabEls = {};
    /* 2.11.0 (ICOR-70): Today · Map · List is the ICOR kit's one segmented control (kit 1.8.0): a tablist, a flat soft
       fill on the view you are on, 32 px (44 px on touch); 1 2 3 are quiet hints in the tooltip and aria-keyshortcuts,
       never digits glued to the words; ← → move and choose */
    this.tabSeg = this.tabList().length > 1 ? IcorKit.segmentedControl(top, {
      id: 'ifocus-views', label: 'Focus views', cls: 'ifocus-switch', value: this.tab,
      options: this.tabList().map((t) => ({ value: t.id, label: t.label, key: t.key, cls: 'ifocus-tab' })),
      onChange: (id) => this.setTab(id),
    }) : null;
    if (this.tabSeg) for (const b of this.tabSeg.el.querySelectorAll('.ifocus-tab')) this.tabEls[b.dataset.value] = b;
    this.statusEl = head.createDiv('ifocus-status');
    this.viewsBar = head.createDiv('ifocus-vtabs');
    this.controls = head.createDiv('ifocus-filters');
    this.body = main.createDiv('ifocus-body');
    const foot = main.createDiv('ifocus-foot');
    this.footKeys = foot.createDiv('ifocus-foot-keys');
    this.live = root.createDiv('ifocus-sr');
    this.live.setAttr('aria-live', 'polite');
    this.live.setAttr('aria-atomic', 'true');

    this.registerDomEvent(root, 'keydown', (e) => this.onKey(e));
    this.setTab(this.tab, true);
    this.refresh();
  }

  async onClose() {
    for (const p of Object.values(this.panels)) if (p && p.destroy) p.destroy();
    if (this.kindPicker) this.kindPicker.destroy();
  }

  onResize() { if (this.dirty) this.refresh(); }

  isVisible() {
    return !!(this.contentEl && this.contentEl.isConnected && this.contentEl.offsetParent !== null);
  }

  /* ---- switching ---- */

  setTab(id, quiet) {
    const list = this.tabList();
    if (!list.some((t) => t.id === id)) id = list[0].id;
    if (this.tab !== id && this.kindState) this.kindState.open = false;
    this.tab = id;
    if (id !== 'inbox' && this.plugin.settings.view !== id) { this.plugin.settings.view = id; this.plugin.saveSettings(); }
    if (!this.tabEls) return;
    if (this.tabSeg) this.tabSeg.set(id);
    for (const [k, p] of Object.entries(this.panels)) {
      if (p && p.root) p.root.toggleClass('is-hidden', k !== id);
      if (p && k !== id && typeof p.hidden === 'function') p.hidden();
    }
    this.contentEl.dataset.tab = id;
    if (this.titleEl) this.titleEl.setText(pageTitle(id));
    if (!quiet) this.refresh();
  }

  isTyping(t) {
    return !!(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable));
  }

  /* Keys on a control keep their own meaning (spec of 3 Dec): Enter on a button presses it. The view's keys act when
     the focus is on the work (a row, a cell) or on the view itself. */
  onKey(e) {
    const t = e.target;
    if (this.isTyping(t)) return;
    /* 2.10.0: ⌘↓ / ⌘↑ (Alt on Windows) go to the next or previous area on the circle */
    const panel = this.panels[this.tab];
    if ((e.metaKey || e.altKey) && !e.shiftKey && (e.key === 'ArrowDown' || e.key === 'ArrowUp') && panel && typeof panel.areaKey === 'function') {
      const onCtl = t && t !== this.contentEl && t.closest && !(t.classList && t.classList.contains('ifocus-item')) && t.closest('button, [role="tab"], a');
      const to = onCtl ? undefined : panel.areaKey(e.key === 'ArrowDown' ? 1 : -1);
      if (to !== undefined) { e.preventDefault(); if (to) this.select(to, true, false, 'arrow'); return; }
    }
    if (e.ctrlKey || e.altKey) return;
    const onItem = !!(t && t.classList && t.classList.contains('ifocus-item'));
    const onControl = !onItem && t && t !== this.contentEl && t.closest && t.closest('button, [role="tab"], a, .ifocus-kind-pop');
    /* the tab list: ← → between the three views are the kit's control's own (2.11.0) */
    if (e.metaKey) {
      /* the view's scope took ⌘↵ already (2.10.1): never open it twice */
      if (e.key === 'Enter' && onItem && !e.defaultPrevented) {
        e.preventDefault();
        const it = this.items.find((x) => x.el === t);
        if (it && it.id !== this.selected[this.tab]) this.select(it.id, false, true, 'arrow');
        this.openSelected(true);
      }
      return;
    }
    /* Esc: back to the selected row, from a control (never taken from a row: Obsidian's) */
    if (e.key === 'Escape' && !e.metaKey && !e.shiftKey) {
      if (panel && typeof panel.closeCard === 'function' && panel.closeCard()) { e.preventDefault(); return; }
      const sel = this.items.find((x) => x.id === this.selected[this.tab]);
      if (sel && t !== sel.el && sel.el.isConnected) { e.preventDefault(); sel.el.focus(); }
      return;
    }
    if (this.tab !== 'inbox' && !e.shiftKey && B.viewForDigit(e.key) && !onControl) { e.preventDefault(); this.setTab(B.viewForDigit(e.key)); this.focusSelection(); return; }
    if (e.shiftKey && /^Digit[1-9]$/.test(e.code || '') && this.tab !== 'today' && this.tab !== 'inbox') {
      const v = V.viewForKey(this.plugin.views || [], e.code.slice(5));
      if (v) { e.preventDefault(); this.applyView(v); return; }
    }
    if (e.key === '?' && !onControl) { e.preventDefault(); new HelpModal(this.app, this.tab).open(); return; }
    if (onControl) return;
    if (['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      if (this.moveSelection(e.key)) e.preventDefault();
      return;
    }
    /* 2.14.0: on the circle the keys act on the item that has the keyboard's focus (which a quick click or a press
       dragged off a mark can leave apart from the selection), never on the selection from the view itself */
    const circle = this.tab === 'map' && this.panels.map && this.panels.map.circle;
    if (circle) {
      if (!onItem) return;
      const focused = this.items.find((x) => x.el === t);
      if (focused && focused.id !== this.selected[this.tab]) this.select(focused.id, false, true, 'arrow');
    }
    const sub = this.currentSubject();
    if (!sub) return;
    /* Space on a row: select it, so Context shows it (and opens, decision 5); Enter opens it (the action with ↵) */
    if (e.key === ' ' && onItem) {
      e.preventDefault();
      this.select(this.selected[this.tab], true, true, 'key');
      return;
    }
    if (e.key === 'Enter') {
      /* 2.14.0 (6 Dec: "the enter opens what is currently in the sidebar"): on the circle Enter opens only the
         item with the keyboard's focus (above), never the selection Context shows while the focus is elsewhere */
      e.preventDefault();
      const first = primaryAction(sub);
      if (first) first.run();
      return;
    }
    if (e.key.length === 1 && !e.shiftKey) {
      const a = (sub.actions || []).find((x) => x.key && x.key.length === 1 && x.key.toLowerCase() === e.key.toLowerCase());
      if (a) { e.preventDefault(); a.run(); }
    }
  }

  /* ---- selection: the rows and cells a panel registers ---- */

  resetItems() { this.items = []; }

  /* A row or cell the arrows walk and Context shows: one tab stop for the lot (roving tabindex). */
  addItem(el, subject) {
    const id = subject.id;
    el.addClass('ifocus-item');
    el.setAttr('tabindex', '-1');
    el.setAttr('role', 'option');
    el.setAttr('aria-selected', 'false');
    el.dataset.id = id;
    if (subject.label) UI.srName(el, subject.label);
    this.items.push({ id, el, subject });
    el.addEventListener('click', (e) => {
      /* ⌘-click on a Mac, Ctrl-click elsewhere: a new tab */
      if ((Platform && Platform.isMacOS === false ? e.ctrlKey : e.metaKey) && subject.actions && subject.actions[0]) { this.select(id, true); this.openSelected(true); return; }
      /* a click or a tap selects: Context shows it and opens (on a phone the item's own page, src/context.js) */
      this.select(id, true, false, 'click');
    });
    el.addEventListener('dblclick', () => { const f = primaryAction(subject); if (f) f.run(); });
    /* 3.0.2: a row with properties to change (a task's Status, Due, Project; a project's Status) has them in its menu
       too, by right-click or a long press, so they change from Home as well as from Context */
    if ((subject.actions || []).some((a) => a.prop)) {
      el.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        this.select(id, true, false, 'arrow');
        this.rowMenu(subject, { x: e.clientX, y: e.clientY });
      });
    }
    return el;
  }

  /* The row's menu (3.0.2): the property pickers first, then the rest of what it can do, each with its key. A picker
     opens where the menu was. */
  rowMenu(subject, pos) {
    const menu = new Menu();
    const acts = subject.actions || [];
    const props = acts.filter((a) => a.prop);
    const rest = acts.filter((a) => !a.prop && a.id !== 'next');
    const item = (a) => menu.addItem((mi) => {
      mi.setTitle(a.label + (a.prop ? '…' : '')).setIcon(a.icon || 'arrow-right').onClick(() => (a.prop ? a.run(pos) : a.run()));
      const dom = mi.dom || mi.domEl;
      if (a.key && dom && dom.ownerDocument) {
        const k = dom.ownerDocument.createElement('span');
        k.className = 'ik-key ik-key--quiet ifocus-menu-cap';
        k.setAttribute('aria-hidden', 'true');
        k.textContent = a.key;
        dom.appendChild(k);
      }
    });
    props.forEach(item);
    if (props.length && rest.length) menu.addSeparator();
    rest.forEach(item);
    menu.showAtPosition(pos);
    return menu;
  }

  /* After a panel drew: keep the selection when its item is still there, else the one now in its place (the next one
     after it left, as a project does when it gets its next task), else the first. A list view always has a selection
     while it has items, so Context always has something to say. */
  settleSelection() {
    const want = this.selected[this.tab];
    const has = this.items.find((x) => x.id === want);
    const at = Math.min(Math.max(0, (this.selectedAt && this.selectedAt[this.tab]) || 0), this.items.length - 1);
    const next = has ? want : (this.items[at] && this.items[at].id);
    this.select(next, !!this.keepFocus, true, 'settle');
    this.keepFocus = false;
  }

  /* `how`: 'click', 'key' (Space), 'arrow' or 'settle', for Context (src/context.js selectionDecision). */
  select(id, focus, quiet, how) {
    const it = this.items.find((x) => x.id === id) || null;
    for (const x of this.items) {
      if (x === it) continue;
      x.el.removeClass('is-sel');
      x.el.setAttr('aria-selected', 'false');
      x.el.setAttr('tabindex', '-1');
    }
    this.selected[this.tab] = it ? it.id : null;
    if (!this.selectedAt) this.selectedAt = {};
    if (it) this.selectedAt[this.tab] = this.items.indexOf(it);
    if (it) {
      it.el.addClass('is-sel');
      it.el.setAttr('aria-selected', 'true');
      it.el.setAttr('tabindex', '0');
      if (focus) it.el.focus();
      if (!quiet) {
        const p = this.panels[this.tab];
        const live = p && typeof p.liveText === 'function' ? p.liveText(it) : null;
        this.live.setText(live || `${it.subject.title}, ${it.subject.kindLine || ''}. ${this.items.indexOf(it) + 1} of ${this.items.length}.`);
      }
    }
    /* 2.10.0: the circular Map places its names again and lights the selection's sector */
    const panel = this.panels[this.tab];
    if (panel && typeof panel.onSelected === 'function') panel.onSelected(it);
    this.renderFoot();
    if (this.plugin.context) this.plugin.context.selected(this, it ? it.subject : null, how || 'settle');
  }

  currentSubject() {
    const it = this.items.find((x) => x.id === this.selected[this.tab]);
    return it ? it.subject : null;
  }

  focusSelection() {
    const it = this.items.find((x) => x.id === this.selected[this.tab]);
    if (it && it.el.isConnected) it.el.focus();
  }

  moveSelection(key) {
    /* 2.10.0: on the circle the arrows go to the nearest item in that direction (src/radial-layout.js nearestIn) */
    const panel = this.panels[this.tab];
    const goTo = panel && typeof panel.moveKey === 'function' ? panel.moveKey(key) : undefined;
    if (goTo !== undefined) {
      if (goTo) this.select(goTo, true, false, 'arrow');
      return true;
    }
    const shown = this.items.filter((x) => x.el.isConnected && x.el.offsetParent !== null);
    if (!shown.length) return false;
    const rects = shown.map((x) => x.el.getBoundingClientRect());
    const i = shown.findIndex((x) => x.id === this.selected[this.tab]);
    const to = B.moveTarget(rects, i, key);
    if (to < 0) return i >= 0;
    this.select(shown[to].id, true, false, 'arrow');
    if (shown[to].el.scrollIntoView) shown[to].el.scrollIntoView({ block: 'nearest' });
    return true;
  }

  openSelected(newTab) {
    const sub = this.currentSubject();
    if (!sub) return;
    if (newTab && sub.path) { this.openNote(sub.path, false); return; }
    const first = primaryAction(sub);
    if (first) first.run();
  }

  /* The foot: the view's keys only (the selection is in Context, never named twice). */
  renderFoot() {
    const circle = this.tab === 'map' && !!(this.panels.map && this.panels.map.circle);
    const shown = this.tab + (circle ? ':circle' : '');
    if (this.footShown === shown) return;
    this.footShown = shown;
    this.footKeys.empty();
    const mac = !Platform || Platform.isMacOS !== false;
    for (const [caps, label] of footHints(circle ? 'map-circle' : this.tab, mac)) {
      const h = this.footKeys.createSpan('ifocus-hint');
      for (const part of caps) {
        if (part === '–') h.createSpan({ cls: 'ifocus-hint-dash', text: '–' });
        else h.createEl('kbd', { cls: 'ik-key ik-key--quiet', text: part });
      }
      h.createSpan({ cls: 'ifocus-hint-label', text: label });
    }
  }

  /* Seven small bars, oldest first: how much attention each day had (the Map's and the List's "Last 7 days", drawn in
     Context). Plain DOM: Context draws outside this view. */
  bars(parent, values) {
    const doc = parent.ownerDocument;
    const strip = doc.createElement('span');
    strip.className = 'ifocus-bars';
    strip.setAttribute('aria-hidden', 'true');
    for (const v of values) {
      const b = doc.createElement('span');
      b.className = 'ifocus-bar' + (v ? '' : ' is-zero');
      if (v) b.style.setProperty('--h', String(Math.max(0.25, v)));
      strip.appendChild(b);
    }
    parent.appendChild(strip);
    return strip;
  }

  /* ---- the data ---- */

  /* 2.16.0 (ICOR-83): the draw in flight is kept (`inflight`), so opening Focus waits for the one its onOpen began
     instead of working everything out twice. */
  refresh() {
    const run = this.refreshNow();
    this.inflight = run;
    const done = () => { if (this.inflight === run) this.inflight = null; };
    run.then(done, done);
    return run;
  }

  async refreshNow() {
    if (!this.isVisible() && this.contentEl.isConnected === false) return;
    const my = ++this.seq;
    this.lead = undefined;
    const f = this.filters;
    const range = this.tab === 'today' ? 7 : f.range;
    let result;
    try {
      result = await this.plugin.compute(range, this.tab === 'today' ? null : f.span);
    } catch (err) {
      console.warn('ICOR Focus: could not read the vault', err);
      return;
    }
    if (my !== this.seq) return;
    /* the keyboard keeps its place: when the focus was in the view, the selection takes it back after the redraw */
    const doc = this.contentEl.doc || document;
    this.keepFocus = this.contentEl.contains(doc.activeElement) || (doc.activeElement === doc.body && this.app.workspace.activeLeaf === this.leaf);
    this.dirty = false;
    this.model = result.model;
    this.aiWork = result.aiWork;
    this.renderHeader();
    if (this.tab === 'today') await this.renderToday(my);
    else if (this.tab === 'map') this.renderMap();
    else this.renderList();
  }

  /* The model's nodes for some filters, ranked. */
  rankedFor(filters) {
    return A.rankNodes(V.applyFilters(this.model.nodes, filters, this.plugin.schema || null));
  }

  setStatus(parts) {
    this.statusEl.empty();
    for (const p of parts) {
      if (p.sep) this.statusEl.createSpan({ cls: 'ifocus-status-sep', text: ' · ' });
      if (p.strong) this.statusEl.createSpan({ cls: 'ifocus-status-num', text: p.strong });
      if (p.marker) { const m = this.statusEl.createSpan('ifocus-marker-dot'); m.setAttr('aria-hidden', 'true'); }
      if (p.link) {
        const a = this.statusEl.createEl('button', { cls: 'ifocus-status-link', text: p.text });
        a.addEventListener('click', p.link);
      } else if (p.text) this.statusEl.createSpan({ text: p.text });
    }
  }

  renderHeader() {
    const f = this.filters;
    if (this.titleEl) this.titleEl.setText(pageTitle(this.tab));
    if (this.kindPicker) { this.kindPicker.destroy(); this.kindPicker = null; }
    this.controls.empty();
    this.viewsBar.empty();
    const onMapOrList = this.tab === 'map' || this.tab === 'list';
    this.controls.toggleClass('is-hidden', !onMapOrList);
    this.viewsBar.toggleClass('is-hidden', this.tab !== 'list');
    if (!onMapOrList) return;

    if (this.tab === 'list') this.renderViewTabs(f);

    if (this.tab === 'map') {
      /* who did the work: a segmented control, ← → inside it */
      /* 2.11.0: the kit's one segmented control, a radiogroup; a redraw after an arrow keeps the focus on it */
      IcorKit.segmentedControl(this.controls, {
        id: 'ifocus-who', label: 'Who did the work', role: 'radiogroup', cls: 'ifocus-who-seg', value: f.who,
        options: W.WHO_FILTERS.map((w) => ({ value: w, label: W.WHO_LABEL[w] })),
        onChange: (w) => this.setFilters({ who: w }),
      });
    } else {
      this.menuButton(this.controls, { icon: 'users', text: `Who: ${W.WHO_LABEL[f.who]}`, items: W.WHO_FILTERS.map((w) => ({ title: W.WHO_LABEL[w], checked: f.who === w, run: () => this.setFilters({ who: w }) })) });
    }
    if (f.span) this.spanControl(this.controls, f.span);
    else this.menuButton(this.controls, { icon: 'calendar', text: V.RANGE_LABEL[f.range], items: V.RANGES.map((r) => ({ title: V.RANGE_LABEL[r], checked: f.range === r, run: () => this.setFilters({ range: r }) })) });
    /* the kinds: one control (review #17) */
    this.kindPicker = new KindPicker(this.kindHost(), this.controls, this.kindState);
    /* 2.10.0: the Map's shape, Circle · Groups, remembered per device; hidden under 560 px, where there is no circle */
    if (this.tab === 'map') this.shapeControl(this.controls);
    if (this.tab === 'list') {
      this.controls.createDiv('ifocus-filters-gap');
      this.menuButton(this.controls, {
        icon: 'list', text: `Group: ${V.GROUP_LABEL[f.groupBy]} · Order: attention`, cls: 'is-end',
        items: V.GROUPS.map((g) => ({ title: g === 'none' ? 'No groups' : V.GROUP_LABEL[g], checked: f.groupBy === g, run: () => this.setFilters({ groupBy: g }) })),
      });
    }
  }

  /* The range control on a span of days (2.14.5): the span's days ("Mon 30 Nov – Sun 6 Dec") with the usual ranges
     in its menu, and beside it one click back to the member's own range, which the span never changed. */
  spanControl(parent, span) {
    const own = this.savedFilters.range;
    const back = `Back to ${V.RANGE_LABEL[own] === 'Today' ? 'today' : V.RANGE_LABEL[own]}`;
    const group = parent.createDiv('ifocus-span');
    this.menuButton(group, {
      icon: 'calendar', text: span.label, cls: 'ifocus-span-range',
      items: [{ title: span.label, checked: true, run: () => {} }].concat(V.RANGES.map((r) => ({ title: V.RANGE_LABEL[r], checked: false, run: () => this.setFilters({ range: r }) }))),
    });
    const x = UI.tip(group.createEl('button', { cls: 'ifocus-fbtn ifocus-span-back' }), back);
    const i = x.createSpan('ifocus-fbtn-icon');
    setIcon(i, 'x');
    i.setAttr('aria-hidden', 'true');
    this.registerDomEvent(x, 'click', (e) => { e.stopPropagation(); this.setFilters({ range: own }); });
    return group;
  }

  /* Circle · Groups on the Map (2.10.0). */
  shapeControl(parent) {
    parent.createDiv('ifocus-filters-gap');
    const map = this.panel('map');
    const on = map.shape();
    /* 2.11.0: the kit's one segmented control, a radiogroup with its icons */
    return IcorKit.segmentedControl(parent, {
      id: 'ifocus-shape', label: 'Shape of the map', role: 'radiogroup', cls: 'ifocus-shape-seg', value: on,
      options: SHAPES.map((v) => ({ value: v, label: SHAPE_LABEL[v], icon: v === 'circle' ? 'circle-dot' : 'rows-3' })),
      onChange: (v) => { if (map.shape() === v) return; map.setShape(v); this.refresh(); },
    }).el;
  }

  /* A quiet button that opens a dense menu of choices, the chosen one ticked. */
  menuButton(parent, { icon, text, items, cls }) {
    const b = parent.createEl('button', { cls: 'ifocus-fbtn' + (cls ? ' ' + cls : '') });
    if (icon) { const i = b.createSpan('ifocus-fbtn-icon'); setIcon(i, icon); i.setAttr('aria-hidden', 'true'); }
    b.createSpan({ cls: 'ifocus-fbtn-text', text });
    b.setAttr('aria-haspopup', 'menu');
    this.registerDomEvent(b, 'click', (e) => {
      e.stopPropagation();
      const menu = new Menu();
      for (const it of items) menu.addItem((m) => { m.setTitle(it.title).onClick(it.run); if (m.setChecked) m.setChecked(!!it.checked); });
      const r = b.getBoundingClientRect();
      menu.showAtPosition({ x: r.left, y: r.bottom + 4 });
    });
    return b;
  }

  /* The saved views as quiet tabs above the List: All, each view, + (Shift and 1 to 9 open a view). */
  renderViewTabs(f) {
    const views = this.plugin.views || [];
    const vt = this.viewsBar;
    vt.setAttr('role', 'tablist');
    UI.srName(vt, 'Saved views', vt);
    /* a span of days is no saved view's range (2.14.5) */
    const matching = f.span ? null : views.find((v) => V.sameFilters(v.filters, f));
    const tab = (name, on, run, extra) => {
      const b = vt.createEl('button', { cls: 'ifocus-vtab' + (on ? ' is-on' : ''), text: name });
      b.setAttr('role', 'tab');
      b.setAttr('aria-selected', String(on));
      if (extra) extra(b);
      this.registerDomEvent(b, 'click', run);
      return b;
    };
    tab('All', !matching, () => this.setFilters({ who: 'all', types: [], myLife: false, activeOnly: false }));
    views.forEach((v, i) => tab(v.name, matching === v, () => this.applyView(v), (b) => {
      b.setAttr('aria-keyshortcuts', `Shift+${i + 1}`);
      UI.tip(b, `${v.name} (⇧${i + 1}). Right-click to delete.`);
      this.registerDomEvent(b, 'contextmenu', (e) => {
        e.preventDefault();
        const menu = new Menu();
        menu.addItem((m) => m.setTitle('Delete this view').setIcon('trash-2').onClick(() => this.deleteView(v)));
        menu.showAtMouseEvent(e);
      });
    }));
    if (views.length < V.MAX_VIEWS) {
      const add = vt.createEl('button', { cls: 'ifocus-vtab is-add' });
      setIcon(add, 'plus');
      UI.tip(add, 'Save these filters as a view');
      this.registerDomEvent(add, 'click', () => this.saveView());
    }
  }

  /* What the Kind control needs of the view. */
  kindHost() {
    return {
      schema: this.plugin.schema || null,
      filters: this.filters,
      presentKinds: () => this.model.nodes.map((n) => n.type),
      colourOf: (t) => this.colourOf(t),
      setFilters: (patch) => this.setFilters(patch),
    };
  }

  /* The lead bot's name, for "Ask Holista". */
  leadName() {
    if (this.lead === undefined) this.lead = this.plugin.leadName ? this.plugin.leadName() : null;
    return this.lead;
  }

  /* A change of range leaves a span of days (2.14.5); any other filter keeps it. */
  async setFilters(patch) {
    if (patch && 'range' in patch) this.plugin.span = null;
    const next = V.normaliseFilters(Object.assign({}, this.savedFilters, patch));
    this.plugin.settings.filters = next;
    this.plugin.settings.windowDays = next.range;
    await this.plugin.saveSettings();
    await this.refresh();
  }

  async applyView(v, tab) {
    this.plugin.span = null;
    this.plugin.settings.filters = V.normaliseFilters(v.filters);
    this.plugin.settings.windowDays = this.plugin.settings.filters.range;
    await this.plugin.saveSettings();
    if (tab) this.setTab(tab, true);
    this.refresh();
  }

  saveView() {
    new NameModal(this.app, { title: 'Save this view', value: '', cta: 'Save' }, async (name) => {
      const res = V.addView(this.plugin.views || [], name, this.savedFilters);
      if (res.error) { new Notice(res.error); return; }
      await this.plugin.setViews(res.views);
      new Notice(`Saved the view “${res.view.name}”. Shift and ${res.views.indexOf(res.view) + 1} open it.`);
    }).open();
  }

  async deleteView(v) {
    await this.plugin.setViews(V.removeView(this.plugin.views || [], v.id));
    new Notice(`Deleted the view “${v.name}”.`);
  }

  async toggleViewPin(id) {
    await this.plugin.setViews(V.togglePin(this.plugin.views || [], id));
  }

  showWho(who) {
    this.plugin.settings.filters = V.normaliseFilters(Object.assign({}, this.savedFilters, { who }));
    this.plugin.saveSettings();
    this.setTab('list');
  }

  /* ---- the panels ---- */

  panel(id) {
    if (!this.panels[id]) {
      if (id === 'today') this.panels.today = new TodayPanel(this, this.body);
      if (id === 'map') this.panels.map = new MapPanel(this, this.body);
      if (id === 'list') this.panels.list = new ListPanel(this, this.body);
      if (id === 'inbox') this.panels.inbox = new InboxPanel(this, this.body);
    }
    for (const [k, p] of Object.entries(this.panels)) if (p && p.root) p.root.toggleClass('is-hidden', k !== this.tab);
    return this.panels[id];
  }

  async renderToday(my) {
    const data = await this.plugin.gatherToday(this.model, this.aiWork);
    if (my !== this.seq) return;
    this.resetItems();
    this.setStatus(B.todayStatus(data).map((p, i) => Object.assign({ sep: i > 0 }, p)));
    this.panel('today').render(data);
    this.settleSelection();
  }

  /* The areas of life (every Key Element in the vault) with their goals and projects, for the Map and the List. */
  lifeAreas() {
    return this.plugin.lifeAreas ? this.plugin.lifeAreas() : [];
  }

  renderMap() {
    const f = this.filters;
    const shown = V.applyFilters(this.model.nodes, f, this.plugin.schema || null);
    const all = V.applyFilters(this.model.nodes, Object.assign({}, f, { who: 'all' }), this.plugin.schema || null);
    this.resetItems();
    const drift = this.plugin.driftItems ? this.plugin.driftItems() : [];
    this.panel('map').render({ nodes: shown, allWho: all, filters: f, areas: this.lifeAreas(), drift, emptyText: Words.emptyLine(f, this.leadName()) });
    this.settleSelection();
  }

  renderList() {
    const f = this.filters;
    const ranked = this.rankedFor(f);
    this.resetItems();
    const days = f.span ? f.span.when : f.range === 0 ? 'today' : `in the last ${f.range} days`;
    this.panel('list').render(ranked, f, Words.emptyLine(f, this.leadName()), this.lifeAreas());
    const none = this.panels.list.zeroCount || 0;
    this.setStatus([
      { strong: String(ranked.length), text: ` ${ranked.length === 1 ? 'item' : 'items'} had your attention ${days}` },
    ].concat(none ? [{ sep: true, strong: String(none), text: none === 1 ? ' area got none' : ' areas got none' }] : []));
    this.settleSelection();
  }

  /* ---- what the panels ask of the view ---- */

  cssVar(name, fallback) {
    const v = getComputedStyle(this.contentEl).getPropertyValue(name).trim();
    return v || fallback;
  }

  /* A kind's colour from the schema, for this theme; worked out once per schema and theme. */
  colourOf(type) {
    const doc = (this.contentEl && this.contentEl.ownerDocument) || document;
    const dark = doc.body.classList.contains('theme-dark');
    const schema = this.plugin.schema;
    if (!this.colours || this.colours.dark !== dark || this.colours.schema !== schema) this.colours = { dark, schema, by: {} };
    const by = this.colours.by;
    if (!(type in by)) by[type] = S.shownColour(S.classColour(schema, type), dark, (n) => this.cssVar(n, ''));
    return by[type];
  }

  /* The ICOR kit's type badge (the 3 Dec measurements): the type's icon in its colour on a 16 % tint. A daily note
     takes its own icon (S.rowIconOf). `state`: 'lit', 'quiet' or null. */
  badge(parent, type, size, state, path, more) {
    const schema = this.plugin.schema || null;
    const ic = S.rowIconOf(schema, type, path || null);
    const opts = { size: size || 28, state: state || undefined, icon: (more && more.icon) || ic.icon || undefined, cls: 'ifocus-badge' };
    if (more && more.label === false) opts.label = false;
    const kitSchema = this.plugin.kit && this.plugin.kit.schema ? this.plugin.kit.schema() : null;
    if (kitSchema) opts.schema = kitSchema;
    else opts.app = this.app;
    const b = IcorKit.typeBadge(parent, Object.assign(opts, { type: ic.colourType == null ? '' : (ic.colourType || type || '') }));
    if (!b.getAttribute('aria-label') && type && !(more && more.label === false)) b.setAttribute('title', S.labelOf(schema, type));
    return b;
  }

  nameOf(path) { return this.plugin.displayNameOf(path); }

  typeOfPath(path) { return S.typeOfNote(this.plugin.frontmatterOfPath(path)); }

  openNote(path, here) { return UI.openPath(this.app, path, here); }

  /* The main area's current tab, as a link does (the circle's click, 2.14.0). */
  openInMain(path) { return UI.openInMain(this.app, path, this.leaf); }

  openProject(path) { return this.plugin.openProject(path); }

  hasCommand(id) { return this.plugin.hasCommand(id); }

  runCommand(id) { return this.plugin.runCommand(id); }

  runPlanner(cmd) { return this.plugin.runCommand('icor-for-life-planner:' + cmd); }

  openWithAi(prompt, notes) { return this.plugin.openWithAi(prompt, notes); }

  newJournalEntry(prompt) { return this.plugin.newJournalEntry(prompt); }

  /* The last line of a note with words in it, for Context ("Last line: …"). */
  async lastLineOf(path) { return this.plugin.lastLineOf ? this.plugin.lastLineOf(path) : null; }

  dayWord(idx) { return B.dayWord(idx, new Date()); }

  todayKey() { return D.todayKey(); }
}

/* THE INBOX VIEW (2.8.0, ICOR-67): Focus's shell (the title, the status line, the groups, the foot, the keys; the
 * selected item in Context since 2.9.0) on one view, the Inbox, with a view type of its own. It reads only what waits (no attention model), so it
 * opens at once. */
class FocusInboxView extends FocusView {
  constructor(leaf, plugin) {
    super(leaf, plugin);
    this.tab = 'inbox';
  }

  tabList() { return [INBOX_TAB]; }
  getViewType() { return VIEW_TYPE_INBOX; }
  getDisplayText() { return 'Inbox'; }
  getIcon() { return 'inbox'; }

  async refresh() {
    if (!this.contentEl || this.contentEl.isConnected === false) return;
    const my = ++this.seq;
    this.lead = undefined;
    let data;
    try { data = await this.plugin.inboxPage(); } catch (err) { console.warn('ICOR Focus: could not read the Inbox', err); return; }
    if (my !== this.seq) return;
    const doc = this.contentEl.doc || document;
    this.keepFocus = this.contentEl.contains(doc.activeElement) || (doc.activeElement === doc.body && this.app.workspace.activeLeaf === this.leaf);
    this.dirty = false;
    this.data = data;
    this.renderHeader();
    this.resetItems();
    this.setStatus(I.statusParts({ waiting: data.waitingCount, lines: data.lines.length, sources: data.sources.length }));
    this.panel('inbox').render(data);
    this.settleSelection();
  }

  /* The daily note at the line, the cursor at its end, where the person carries it on (the side's Open at line). */
  openLine(l) {
    const file = this.data && this.data.dailyFiles ? this.data.dailyFiles.get(l.day) : null;
    return this.plugin.openAtLine(file ? file.path : null, l.line);
  }

  /* Carry a daily line on (2.9.0, Context's Carry on): its tag at the line's end, the words as they are; Undo. */
  async carryLine(l, tag) {
    const file = this.data && this.data.dailyFiles ? this.data.dailyFiles.get(l.day) : null;
    const done = await this.plugin.carryLine(file ? file.path : null, l.line, l.text, tag);
    if (done) this.plugin.undoNotice(`Carried on as a ${tag}.`, () => this.plugin.uncarryLine(file.path, l.line, l.text, tag));
    else new Notice('That line changed in the note. Open it at its line to carry it on.');
  }

  /* Nothing to do on a daily line: the same mark as the daily page's To process (data.json, never the note). */
  async setAsideLine(l) {
    await this.plugin.setAsideLine(l.day, l.text);
    this.plugin.undoNotice('Nothing to do: set aside.', () => this.plugin.bringBackLine(l.day, l.text));
  }

  /* Delete on a file (3.0.3): to the vault's trash folder at once, no dialog; Undo in the notice puts it back. */
  async deleteFile(path, name) {
    const to = await this.plugin.trashInboxFile(path);
    if (!to) { new Notice(`${name} could not be deleted.`); return; }
    this.plugin.undoNotice(`Deleted ${name}.`, () => this.plugin.restoreInboxFile(to, path));
  }

  /* Nothing to do on a file: kept in data.json by its path, never in the note; Undo in the notice. */
  async setAsideFile(path, name) {
    await this.plugin.setAsideFile(path);
    this.plugin.undoNotice(`Set aside ${name}.`, () => this.plugin.bringBackFile(path));
  }
}

module.exports = { FocusView, FocusInboxView, VIEW_TYPE_FOCUS, VIEW_TYPE_INBOX, INBOX_TAB, TABS, NameModal, HelpModal, pageTitle, footHints, primaryAction };
