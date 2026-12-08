/* THE KIND FILTER, FOLDED INTO ONE CONTROL (2.2.0, review #17).
 *
 * Up to 2.1.0 every kind was a chip of its own: thirteen chips on three rows
 * above the map and the list. Now one "Kind" button sits in the filter row
 * beside who and the range, and says what is chosen ("Every kind",
 * "Project", "Project +2"). It opens a small list: "Every kind", "My Life +
 * contacts", "Started projects only", then each kind with its colour dot.
 *
 * Keyboard: Enter, Space or ↓ on the button opens it; ↑↓ walk the options,
 * Space or Enter ticks one, Escape (or Tab) closes it and gives focus back to
 * the button. The footer shows those keys. A click outside closes it too. */

'use strict';

const { setIcon } = require('obsidian');
const S = require('./schema');
const UI = require('./ui');

/* The kinds list's keys, shown in its quiet foot (ICOR-33): the most used first, three at most. */
const KIND_KEYS = [['↑↓', 'choose'], ['space', 'tick'], ['esc', 'close']];

/* The options, in order. `present`: the kinds on the map now. Pure.
 * Each: { id, label, on, kind } with kind 'all' | 'toggle' | 'type'. */
function kindOptions(schema, present, filters) {
  const f = filters || {};
  const types = Array.isArray(f.types) ? f.types : [];
  const shown = new Set(present || []);
  for (const t of types) shown.add(t);
  const out = [
    { id: 'all', label: 'Every kind', on: !types.length && !f.myLife, kind: 'all' },
    { id: 'myLife', label: 'My Life + contacts', on: f.myLife === true, kind: 'toggle' },
    { id: 'activeOnly', label: 'Started projects only', on: f.activeOnly === true, kind: 'toggle' },
  ];
  for (const t of S.legendOrder(schema, shown)) out.push({ id: 'type:' + t, type: t, label: S.labelOf(schema, t), on: types.includes(t), kind: 'type' });
  return out;
}

/* What ticking an option changes in the filters. Pure. */
function toggleKind(filters, id) {
  const f = filters || {};
  const types = Array.isArray(f.types) ? f.types : [];
  if (id === 'all') return { types: [], myLife: false };
  if (id === 'myLife') return { myLife: !f.myLife };
  if (id === 'activeOnly') return { activeOnly: !f.activeOnly };
  if (typeof id === 'string' && id.startsWith('type:')) {
    const t = id.slice(5);
    return { types: types.includes(t) ? types.filter((x) => x !== t) : [...types, t] };
  }
  return {};
}

/* The button's words: "Every kind", "Project", "Project +2", "My Life + contacts". Pure. */
function kindButtonLabel(schema, filters) {
  const f = filters || {};
  const parts = [];
  if (f.myLife) parts.push('My Life + contacts');
  for (const t of Array.isArray(f.types) ? f.types : []) parts.push(S.labelOf(schema, t));
  if (f.activeOnly) parts.push('Started projects');
  if (!parts.length) return 'Every kind';
  return parts.length === 1 ? parts[0] : `${parts[0]} +${parts.length - 1}`;
}

/* Where the list opens, as its left edge relative to the control's left edge (2.2.2, R3-20).
 * It opens under the control's left edge when it fits in the pane; else its
 * right edge lines up with the control's right edge; and it never leaves the
 * pane on either side (`margin` px inside). All in CSS px, viewport-based. Pure. */
function popoverLeft({ anchorLeft, anchorRight, popWidth, paneLeft, paneRight, margin = 8 }) {
  const min = paneLeft + margin, max = paneRight - margin;
  let left = anchorLeft;
  if (left + popWidth > max) left = anchorRight - popWidth;
  if (left + popWidth > max) left = max - popWidth;
  if (left < min) left = min;
  return Math.round(left - anchorLeft);
}

/* The control. `host` gives colourOf(type), schema, filters and setFilters(patch). */
class KindPicker {
  constructor(host, parent, state) {
    this.host = host;
    this.state = state; // { open, index } kept by the view across redraws
    this.wrap = parent.createDiv('ifocus-kind');
    const f = host.filters;
    this.button = this.wrap.createEl('button', { cls: 'ifocus-kind-btn' + (kindButtonLabel(host.schema, f) === 'Every kind' ? '' : ' is-set') });
    this.button.setAttr('aria-haspopup', 'listbox');
    this.button.createSpan({ cls: 'ifocus-kind-label', text: kindButtonLabel(host.schema, f) });
    const chev = this.button.createSpan('ifocus-kind-chev');
    setIcon(chev, 'chevron-down');
    UI.srName(this.button, `Kind: ${kindButtonLabel(host.schema, f)}. Choose the kinds shown.`);
    this.button.addEventListener('click', (e) => { e.stopPropagation(); this.toggle(); });
    this.button.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' && !this.state.open) { e.preventDefault(); this.open(0); }
    });
    this.onDoc = (e) => { if (this.state.open && !this.wrap.contains(e.target)) this.close(false); };
    document.addEventListener('mousedown', this.onDoc, true);
    if (this.state.open) this.open(this.state.index || 0);
  }

  destroy() {
    document.removeEventListener('mousedown', this.onDoc, true);
  }

  toggle() { if (this.state.open) this.close(true); else this.open(0); }

  open(index) {
    this.state.open = true;
    this.button.setAttr('aria-expanded', 'true');
    if (this.pop) this.pop.remove();
    const pop = this.wrap.createDiv('ifocus-kind-pop');
    this.pop = pop;
    const list = pop.createDiv('ifocus-kind-list');
    list.setAttr('role', 'listbox');
    list.setAttr('aria-multiselectable', 'true');
    UI.srName(list, 'Kinds shown', pop);
    const opts = kindOptions(this.host.schema, this.host.presentKinds(), this.host.filters);
    this.items = [];
    opts.forEach((o, i) => {
      if (i === 3 && opts.length > 3) list.createDiv('ifocus-kind-sep');
      const it = list.createDiv('ifocus-kind-opt' + (o.on ? ' is-on' : ''));
      it.setAttr('role', 'option');
      it.setAttr('aria-selected', String(o.on));
      it.setAttr('tabindex', '-1');
      const box = it.createSpan('ifocus-kind-check');
      if (o.on) setIcon(box, 'check');
      if (o.kind === 'type') {
        const dot = it.createSpan('ifocus-chip-dot');
        dot.style.setProperty('--dot', this.host.colourOf(o.type));
      }
      it.createSpan({ cls: 'ifocus-kind-name', text: o.label });
      it.addEventListener('click', (e) => { e.stopPropagation(); this.pick(o, i); });
      it.addEventListener('keydown', (e) => this.onKey(e, o, i));
      this.items.push(it);
    });
    /* the keys: the kit's quiet foot (ICOR-33), at most three, the most used first */
    IcorKit.keyHints(pop, { hints: KIND_KEYS, bar: true, cls: 'ifocus-kind-foot' });
    this.place();
    const at = Math.max(0, Math.min(this.items.length - 1, index || 0));
    this.state.index = at;
    if (this.items[at]) this.items[at].focus();
  }

  /* Keep the list inside the pane (R3-20). */
  place() {
    const pane = this.wrap.closest('.ifocus-root') || document.body;
    if (!this.pop || typeof this.pop.getBoundingClientRect !== 'function') return;
    const a = this.wrap.getBoundingClientRect();
    const p = pane.getBoundingClientRect();
    const w = this.pop.getBoundingClientRect().width || this.pop.offsetWidth || 248;
    if (!p.width) return;
    this.pop.style.left = popoverLeft({ anchorLeft: a.left, anchorRight: a.right, popWidth: w, paneLeft: p.left, paneRight: p.right }) + 'px';
  }

  close(focusButton) {
    this.state.open = false;
    this.button.setAttr('aria-expanded', 'false');
    if (this.pop) { this.pop.remove(); this.pop = null; }
    if (focusButton) this.button.focus();
  }

  pick(o, i) {
    this.state.index = i;
    this.host.setFilters(toggleKind(this.host.filters, o.id));
  }

  onKey(e, o, i) {
    const n = this.items.length;
    let to = -1;
    if (e.key === 'ArrowDown') to = Math.min(n - 1, i + 1);
    else if (e.key === 'ArrowUp') to = Math.max(0, i - 1);
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = n - 1;
    if (to >= 0) { e.preventDefault(); e.stopPropagation(); this.state.index = to; this.items[to].focus(); return; }
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); this.pick(o, i); return; }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); this.close(true); return; }
    if (e.key === 'Tab') this.close(false);
  }
}

module.exports = { KIND_KEYS, kindOptions, toggleKind, kindButtonLabel, popoverLeft, KindPicker };
