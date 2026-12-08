/* Small building blocks every Focus view shares, INKLINER-calm: neutral
 * buttons that show their key, rows like the Planner's, chips whose colour is
 * light on a dot, never paint behind the words. */

'use strict';

const { setIcon, TFile } = require('obsidian');

/* NAMES WITHOUT TOOLTIPS (2.2.4, final review R1). Obsidian shows every
 * `aria-label` as a hover tooltip. A row or control whose words are already
 * on screen gets its accessible name from a visually hidden span instead
 * (`aria-labelledby`), so a screen reader still hears it and no tooltip
 * covers the rows below. Only an icon-only control, or one whose name says
 * more than its words, keeps `aria-label`, and its tooltip opens above it. */
let srCount = 0;
function srName(el, text, host) {
  const span = (host || el).createSpan({ cls: 'ifocus-sr', text });
  span.id = `ifocus-sr-${++srCount}`;
  el.setAttr('aria-labelledby', span.id);
  if (el.removeAttribute) el.removeAttribute('aria-label');
  return span;
}

/* A tooltip that is wanted: an icon-only control or extra words. It opens above. */
function tip(el, text) {
  el.setAttr('aria-label', text);
  el.setAttr('data-tooltip-position', 'top');
  return el;
}

/* The name a button needs, or null when its visible words are its name. Pure. */
function buttonName({ text, title }) {
  if (title && title !== text) return title;
  if (!text && title) return title;
  return null;
}

/* A neutral button. `key` shows as a key hint (↵, 1, N): the hint, not a
 * colour, says it is the main action, so only the primary button of a row
 * gets one (ICOR-33). The cap is the kit's quiet one; a secondary button's
 * key goes in `shortcut` instead: its tooltip and aria-keyshortcuts. */
function button(parent, { text, icon, key, shortcut, title, cls, onClick }) {
  const b = parent.createEl('button', { cls: 'ifocus-btn' + (cls ? ' ' + cls : '') });
  if (icon) { const i = b.createSpan('ifocus-btn-icon'); setIcon(i, icon); i.setAttr('aria-hidden', 'true'); }
  if (text) b.createSpan({ cls: 'ifocus-btn-text', text });
  if (key) { const k = b.createEl('kbd', { cls: 'ik-key ik-key--quiet', text: key }); k.setAttr('aria-hidden', 'true'); }
  const name = buttonName({ text, title });
  if (shortcut) { tip(b, `${name || text} (${shortcut})`); b.setAttr('aria-keyshortcuts', shortcut === 'esc' ? 'Escape' : shortcut); }
  else if (name) tip(b, name);
  if (onClick) b.addEventListener('click', (e) => { e.stopPropagation(); onClick(e); });
  return b;
}

/* THE AI ACTION (2.2.7): one sparkle, never words. Every "ask the AI about
 * this" in Focus is the same icon-only button: Lucide `sparkles` in the AI
 * light (ICOR AI teal, --ik-glow-aynic), a neutral grey edge like the
 * buttons beside it, radius 10, never a filled tile and never the marker.
 * Its name ("Ask Holista", "Process with Holista") is its tooltip and its
 * aria-label. A <button>, so Tab reaches it and Enter or Space run it.
 * The caller puts it before the row's primary button, which stays last. */
function aiName(lead) { return lead ? `Ask ${lead}` : 'Ask AI'; }

function aiButton(parent, { title, onClick }) {
  return button(parent, { icon: 'sparkles', title, cls: 'ifocus-ai-btn', onClick });
}

/* A dot of a kind's colour before a name: "● Garden Shed". */
function chip(parent, { text, color, cls, title }) {
  const c = parent.createSpan('ifocus-chip' + (cls ? ' ' + cls : ''));
  const dot = c.createSpan('ifocus-chip-dot');
  if (color) dot.style.setProperty('--dot', color);
  c.createSpan({ cls: 'ifocus-chip-text', text });
  if (title) tip(c, title);
  return c;
}

/* An icon in a kind's colour: the type's own Lucide icon, or a dot. */
function typeIcon(parent, icon, color, cls) {
  const el = parent.createSpan('ifocus-type-icon' + (cls ? ' ' + cls : ''));
  if (color) el.style.setProperty('--type', color);
  if (icon) setIcon(el, icon); else el.addClass('is-dot');
  return el;
}

/* A row a click or Enter acts on, keyboard-reachable. */
function actionRow(parent, cls, onAct, label) {
  const row = parent.createDiv('ifocus-row' + (cls ? ' ' + cls : ''));
  row.setAttr('role', 'button');
  row.setAttr('tabindex', '0');
  if (label) srName(row, label);
  row.addEventListener('click', () => onAct());
  row.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    /* a button inside the row (the sparkle, Open) runs itself, not the row */
    if (e.target && e.target !== row) return;
    e.preventDefault();
    onAct();
  });
  return row;
}

/* Open a vault note in a new tab (or this one when `here`). */
function openPath(app, path, here) {
  const f = path ? app.vault.getAbstractFileByPath(path) : null;
  if (f instanceof TFile) { app.workspace.getLeaf(here ? false : 'tab').openFile(f); return true; }
  return false;
}

/* Open a vault note in the main area's current tab, as a link does (2.14.0): of the main area's tabs that can show
 * another note (not pinned, a navigable view: never Focus itself, `self`), the one used last; else a new tab. */
function openInMain(app, path, self) {
  const f = path ? app.vault.getAbstractFileByPath(path) : null;
  if (!(f instanceof TFile)) return false;
  const ws = app.workspace;
  let best = null;
  const can = (l) => (typeof l.canNavigate === 'function' ? l.canNavigate() : !(l.getViewState && l.getViewState().pinned));
  const each = typeof ws.iterateRootLeaves === 'function' ? (fn) => ws.iterateRootLeaves(fn) : (fn) => { const l = ws.getMostRecentLeaf && ws.getMostRecentLeaf(ws.rootSplit); if (l) fn(l); };
  each((l) => { if (l !== self && can(l) && (!best || (l.activeTime || 0) > (best.activeTime || 0))) best = l; });
  const leaf = best || ws.getLeaf('tab');
  /* in front: the tab comes forward in its group and takes the focus */
  leaf.openFile(f, { active: true });
  if (typeof ws.setActiveLeaf === 'function') ws.setActiveLeaf(leaf, { focus: true });
  return true;
}

/* Does a one-line, ellipsed title need its full text as a tooltip? Only when
 * the text is cut. Pure. */
function isTruncated(scrollWidth, clientWidth) { return scrollWidth > clientWidth + 1; }

/* A one-line title that shows its full text on hover only when it is cut
 * (the native title, so no aria-label tooltip covers the rows: R1). */
function rowTitle(parent, cls, text) {
  const el = parent.createDiv({ cls, text });
  el.addEventListener('mouseenter', () => {
    if (isTruncated(el.scrollWidth, el.clientWidth)) el.setAttr('title', text);
    else if (el.removeAttribute) el.removeAttribute('title');
  });
  return el;
}

/* Roving focus over a list of rows: Up, Down, Home, End. Returns the index
 * to move to, or -1 to stay. */
function listKeyTarget(key, index, count) {
  if (count <= 0) return -1;
  if (key === 'ArrowDown') return Math.min(count - 1, index + 1);
  if (key === 'ArrowUp') return Math.max(0, index - 1);
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return -1;
}

module.exports = { openInMain, srName, tip, buttonName, button, aiName, aiButton, isTruncated, rowTitle, chip, typeIcon, actionRow, openPath, listKeyTarget };
