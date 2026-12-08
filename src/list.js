/* THE LIST (2.5.0): a table, Linear style.
 *
 * Saved views as quiet tabs above (All · This week, my projects · Work with AI · +), one filter row (who, the range,
 * the kinds, and on the right how it is grouped), a header row (Name · Who · the last 7 days · Last), then groups by
 * Key Element (or kind, goal, project, none), each a 34px `.ik-group` head with its count and share, foldable. Each row:
 * the type badge, the name, who did the work, a 7-day strip of small bars (how much attention, by day), the day it
 * was last touched. Areas that got nothing are a head at the end ("Health 0 · no attention"). Selecting a row shows it in
 * Context, the same as on the Map. Up to 2.4 this was 51 cards in one column, fading downwards. */

'use strict';

const { setIcon } = require('obsidian');
const S = require('./schema');
const W = require('./who');
const D = require('./dates');
const V = require('./views');
const A = require('./attention');
const B = require('./board');
const UI = require('./ui');
const { nodeSubject, areaSubject, whoMark } = require('./map');

/* The short "where it belongs" of a row: a task's project, a project's goal, else the first Key Element. Pure. */
function contextOf(node, schema) {
  if (S.isKindOf(schema, node.type, S.T.task) && node.projects && node.projects[0]) return node.projects[0];
  if (S.isKindOf(schema, node.type, S.T.project) && node.goals && node.goals[0]) return node.goals[0];
  if (node.keyElements && node.keyElements[0] && node.keyElements[0] !== node.path) return node.keyElements[0];
  if (node.goals && node.goals[0] && node.goals[0] !== node.path) return node.goals[0];
  return null;
}

/* The words a screen reader hears for one row. Pure. */
function rowLabel(node, schema) {
  const who = node.who && node.who !== W.WHO.me ? `, ${W.WHO_LABEL[node.who]}` : '';
  return `${node.name}, ${S.labelOf(schema, node.type)}, ${D.agoText(node.lastDay)}${who}, Focus score ${A.round3(node.score)}. Open it.`;
}

/* The header of the bars column: the first and last weekday of the last 7 days ("Sat – Fri"). Pure. */
function barsHeader(now) {
  const d = now || new Date();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const first = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 6);
  return `${days[first.getDay()]} – ${days[d.getDay()]}`;
}

/* 2.16.0: rows drawn in the first frame, then per frame */
const FIRST_ROWS = 80;
const CHUNK_ROWS = 160;

class ListPanel {
  constructor(host, parent) {
    this.host = host;
    this.plugin = host.plugin;
    this.root = parent.createDiv('ifocus-table');
    this.folded = new Set();
    this.zeroCount = 0;
  }

  destroy() {}

  /* `ranked`: the filtered nodes, ranked; `filters`; `emptyText`; `areas`: every Key Element with its goals. */
  render(ranked, filters, emptyText, areas) {
    this.args = [ranked, filters, emptyText, areas];
    const host = this.host;
    const schema = this.plugin.schema || null;
    const root = this.root;
    root.empty();
    const now = new Date();
    const head = root.createDiv('ifocus-thead');
    head.setAttr('aria-hidden', 'true');
    head.createSpan({ cls: 'ifocus-tc-name', text: 'Name' });
    head.createSpan({ cls: 'ifocus-tc-who', text: 'Who' });
    head.createSpan({ cls: 'ifocus-tc-bars', text: barsHeader(now) });
    head.createSpan({ cls: 'ifocus-tc-last', text: 'Last' });

    const shares = B.areaShares(ranked, schema);
    const shareOf = new Map(shares.areas.map((a) => [a.key, a.share]));
    const busy = new Set(shares.areas.map((a) => a.key));
    const zero = filters.groupBy === 'keyElement' ? (areas || []).filter((a) => a.path && !busy.has(a.path)) : [];
    this.zeroCount = (areas || []).filter((a) => a.path && !busy.has(a.path)).length;

    if (!ranked.length) {
      root.createDiv({ cls: 'ifocus-empty-line ifocus-table-empty', text: emptyText || 'Nothing here for these filters. Widen the range or clear a filter.' });
    }
    let groups = V.groupNodes(ranked, filters.groupBy, { nameOf: (p) => host.nameOf(p), labelOf: (t) => S.labelOf(schema, t) });
    if (filters.groupBy === 'keyElement') {
      /* busiest area first, as on the Map; "No Key Element" last */
      groups = groups.slice().sort((a, b) => (!a.key) - (!b.key) || (shareOf.get(b.key) || 0) - (shareOf.get(a.key) || 0));
      /* a Key Element's own note is its group's head, not a row inside itself (as on the Map), unless it is all there is */
      groups = groups.map((g) => {
        if (!g.key || g.nodes.length < 2 || !g.nodes.some((n) => n.path === g.key)) return g;
        return Object.assign({}, g, { nodes: g.nodes.filter((n) => n.path !== g.key) });
      });
    }
    /* 2.16.0 (ICOR-83: 600 rows at 20,000 notes held the List's first frame for 400 ms): the rows are drawn in order,
       the first screens at once (and always the selected row, so the selection stays where it was), the rest a frame
       later in chunks. Each row joins the keyboard's walk as it is drawn, in the order of the page. */
    const steps = [];
    for (const g of groups) {
      const key = g.key || '__none';
      const folded = this.folded.has(key);
      let body = null, rows = null;
      steps.push(() => {
        body = root.createDiv('ifocus-tgroup');
        if (g.label) {
          const gh = body.createEl('button', { cls: 'ik-group ifocus-group' });
          gh.setAttr('aria-expanded', String(!folded));
          const caret = gh.createSpan('ifocus-caret' + (folded ? ' is-folded' : ''));
          setIcon(caret, 'chevron-down');
          if (filters.groupBy === 'type') host.badge(gh, g.key, 20);
          else if (g.key) host.badge(gh, host.typeOfPath(g.key), 20, null, g.key);
          else host.badge(gh, '', 20);
          gh.createSpan({ cls: 'ifocus-group-name', text: g.label });
          gh.createSpan({ cls: 'ct', text: String(g.nodes.length) });
          if (filters.groupBy === 'keyElement' && g.key) gh.createSpan({ cls: 'ct', text: B.pct(shareOf.get(g.key) || 0) });
          gh.addEventListener('click', () => { if (folded) this.folded.delete(key); else this.folded.add(key); this.redraw(); });
        }
        if (folded) return;
        rows = body.createDiv('ifocus-trows');
        rows.setAttr('role', 'listbox');
        UI.srName(rows, g.label || 'Items');
      });
      if (folded) continue;
      for (const n of g.nodes) {
        const step = () => this.row(rows, n, now, schema);
        step.id = 'list:' + n.path;
        steps.push(step);
      }
    }
    for (const area of zero) {
      steps.push(() => {
        const body = root.createDiv('ifocus-tgroup');
        const gh = body.createDiv('ik-group ifocus-group is-zero');
        gh.createSpan('ifocus-caret is-blank');
        host.badge(gh, S.T.keyElement, 20, 'quiet', area.path);
        gh.createSpan({ cls: 'ifocus-group-name', text: area.name });
        gh.createSpan({ cls: 'ct', text: '0' });
        gh.createSpan({ cls: 'ct', text: 'no attention' });
        host.addItem(gh, areaSubject(host, area, 'list', filters.range, filters.span || null));
      });
    }
    const job = this.job = {};
    const want = host.selected && host.selected.list;
    const wantAt = steps.findIndex((st) => st.id && st.id === want);
    let i = 0;
    const firstUpTo = Math.max(FIRST_ROWS, wantAt + 1 + 10);
    for (; i < steps.length && i < firstUpTo; i++) steps[i]();
    const win = root.ownerDocument && root.ownerDocument.defaultView;
    const later = win && typeof win.requestAnimationFrame === 'function' ? (fn) => win.requestAnimationFrame(fn) : null;
    if (!later) { for (; i < steps.length; i++) steps[i](); return; }
    const more = () => {
      if (this.job !== job) return;
      const end = Math.min(steps.length, i + CHUNK_ROWS);
      for (; i < end; i++) steps[i]();
      if (i < steps.length) later(more);
    };
    if (i < steps.length) later(more);
  }

  row(parent, n, now, schema) {
    const host = this.host;
    const row = parent.createDiv('ifocus-trow');
    const name = row.createSpan('ifocus-tc-name');
    host.badge(name, n.type, 20, null, n.path);
    name.createSpan({ cls: 'ifocus-trow-name', text: n.name });
    const who = row.createSpan('ifocus-tc-who');
    whoMark(who, n.who);
    who.createSpan({ text: n.who === W.WHO.together ? 'With AI' : n.who === W.WHO.ai ? 'AI only' : 'You' });
    const bars = row.createSpan('ifocus-tc-bars ifocus-bars');
    bars.setAttr('aria-hidden', 'true');
    for (const v of B.dayBars(n, 7)) {
      const b = bars.createSpan('ifocus-bar' + (v ? '' : ' is-zero'));
      if (v) b.style.setProperty('--h', String(Math.max(0.25, v)));
    }
    row.createSpan({ cls: 'ifocus-tc-last', text: B.dayWord(n.lastDay, now) });
    const sub = nodeSubject(host, n, { now, from: 'list' });
    sub.label = rowLabel(n, schema);
    host.addItem(row, sub);
  }

  redraw() {
    this.host.resetItems();
    this.render(...this.args);
    this.host.settleSelection();
  }

  focusFirst() {
    const first = this.root.querySelector('.ifocus-item');
    if (first) first.focus();
  }
}

module.exports = { ListPanel, contextOf, rowLabel, barsHeader };
