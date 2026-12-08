/* THE CIRCULAR MAP, DRAWN (2.10.0, ICOR-59).
 *
 * 5 Dec 2026: "the previous circled graph view explained much better what is closest to me right now bring it
 * back but redesign it in an INKLINERL style". You in the centre, distance as time (Today, This week, 2 weeks,
 * Longer), one sector per area of life, every item a round type badge sized by attention (src/radial-layout.js lays it
 * out, pure). Drawing: SVG for the sectors, rings, spokes, ring names and leaders (about 40 elements); absolutely placed
 * HTML for marks, names and area names, so marks get real focus and real labels. One layout per model change or
 * resize, never per frame: no simulation, no animation loop. A selection only places the names again.
 *
 * Marks are the view's items (host.addItem). 2.14.0 (6 Dec 2026): icons only inside the circle, no names (the
 * name is in the hover card and in Context); a person or a company shows its `image` (a round photo, a rounded logo)
 * in its type's ring, else its type's icon. A click opens the item in the main area (and Context follows quietly);
 * ⌘-click opens it in a new tab. The keyboard: the arrows go to the nearest item in that direction (nearestIn), ⌘↓ /
 * ⌘↑ (Alt on Windows) to the next or previous area, Home to the most attended; the focused item shows the same card,
 * and Enter opens it. Hover (350 ms) shows a floating card ("Click to open"); holding ⌘ (Ctrl) swaps it for
 * Obsidian's own page preview in the same place, never both; letting go of ⌘ or leaving the item closes the preview.
 * A who filter dims, it never moves: what does not match fades in place and takes no clicks or keys. The type colours
 * are on the badges only. The view's one marker is the dot before the area that got no attention. */

'use strict';

/* global IcorKit: the ICOR kit, at the top of main.js */
const { setIcon, Platform } = require('obsidian');
const S = require('./schema');
const B = require('./board');
const RL = require('./radial-layout');

const SVG_NS = 'http://www.w3.org/2000/svg';
const HOVER_MS = 350;
const CARD_W = 264;
const CARD_H = 120;
/* The preview key: ⌘ on a Mac, Ctrl elsewhere (Obsidian's Mod). */
const MAC = !Platform || Platform.isMacOS !== false;
const MOD_KEY = MAC ? 'Meta' : 'Control';
const modOf = (e) => !!(e && (MAC ? e.metaKey : e.ctrlKey));
const IMAGE_EXT = /\.(png|jpe?g|gif|webp|avif|svg|bmp)$/i;

/* The link target in an `image` property: "[[a.png]]", "![[a.png|x]]", "[x](a.png)", "a.png", or the first of a list.
   Null when there is none. Pure. */
function imageTarget(v) {
  if (Array.isArray(v)) v = v.find((x) => typeof x === 'string' && x.trim());
  if (typeof v !== 'string') return null;
  const t = v.trim();
  if (!t) return null;
  const wiki = /^!?\[\[([^\]|#]+)(?:[#|][^\]]*)?\]\]$/.exec(t);
  if (wiki) return wiki[1].trim() || null;
  const md = /^!?\[[^\]]*\]\(<?([^)>]+)>?\)$/.exec(t);
  const out = (md ? md[1] : t).trim();
  return /^[a-z]+:\/\//i.test(out) ? null : out || null;
}

/* A person's photo or a company's logo (2.14.0): the note's `image` property, read from the metadata cache and
   resolved like a link, as a resource URL; null for any other type, or when there is none. No plugin needed. */
function imageOf(host, path, type) {
  const schema = host.plugin && host.plugin.schema || null;
  const kind = S.isKindOf(schema, type, S.T.person) ? 'person' : S.isKindOf(schema, type, S.T.company) ? 'company' : null;
  if (!kind) return null;
  const app = host.app;
  try {
    const file = app.vault.getAbstractFileByPath(path);
    const fm = file && app.metadataCache.getFileCache(file);
    /* Obsidian's own reading of the property's link first (frontmatterLinks), then the value itself */
    const fl = fm && Array.isArray(fm.frontmatterLinks) ? fm.frontmatterLinks.find((l) => l && (l.key === 'image' || /^image\.\d+$/.test(String(l.key)))) : null;
    const target = (fl && fl.link) || imageTarget(fm && fm.frontmatter ? fm.frontmatter.image : null);
    if (!target) return null;
    const clean = String(target).replace(/^\/+/, '').replace(/[#|].*$/, '');
    const img = app.metadataCache.getFirstLinkpathDest(clean, path) || app.vault.getAbstractFileByPath(clean);
    if (!img || !img.path || !IMAGE_EXT.test(img.path)) return null;
    return { kind, src: app.vault.getResourcePath(img) };
  } catch (e) { return null; }
}

/* An item's picture inside its badge: the photo or logo over the icon (the icon stays as the fallback when it does not
   load). */
function putImage(badge, im, mark) {
  if (!badge || !im) return;
  const shape = im.kind === 'company' ? 'is-logo' : 'is-photo';
  badge.addClass('ifocus-has-img');
  badge.addClass(shape);
  if (mark) mark.addClass(shape);
  const img = badge.createEl('img', { cls: 'ifocus-img' });
  img.setAttr('alt', '');
  img.setAttr('draggable', 'false');
  /* a picture that does not load: back to the type's round icon, every class with it */
  img.addEventListener('error', () => { img.remove(); badge.removeClass('ifocus-has-img'); badge.removeClass(shape); if (mark) mark.removeClass(shape); });
  img.src = im.src;
}

/* A 12 px name measured as the view draws it (the theme's body font); the gates' stand-in without a canvas. */
function measurer(el) {
  const doc = el.ownerDocument;
  let ctx = null;
  try { const c = doc.createElement('canvas'); ctx = c.getContext ? c.getContext('2d') : null; } catch (e) { ctx = null; }
  if (!ctx || typeof ctx.measureText !== 'function') return RL.approxMeasure;
  const win = doc.defaultView;
  let family = 'system-ui, sans-serif';
  try { family = (win && win.getComputedStyle ? win.getComputedStyle(el).fontFamily : '') || family; } catch (e) { /* the default */ }
  const cache = new Map();
  return (s, w = 500, size = 12) => {
    const k = w + '\n' + size + '\n' + s;
    if (cache.has(k)) return cache.get(k);
    ctx.font = `${w} ${size}px ${family}`;
    const v = ctx.measureText(String(s)).width;
    cache.set(k, v);
    return v;
  };
}

function svgEl(parent, tag, attrs) {
  const e = parent.ownerDocument.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, String(v));
  parent.appendChild(e);
  return e;
}

class RadialMap {
  /* `host` is the Focus view; `parent` the Map panel's root. */
  constructor(host, parent) {
    this.host = host;
    this.root = parent.createDiv('ifocus-radial');
    this.stage = this.root.createDiv('ifocus-radial-stage');
    this.legend = this.root.createDiv('ifocus-radial-legend');
    this.geom = null;
    this.byId = new Map();
    this.hoverTimer = null;
    this.hoverMk = null;
    this.previewing = false;
    this.uid = Math.random().toString(36).slice(2, 8);
    /* ⌘ (Ctrl) pressed or let go while an item is under the pointer: the page preview in the card's place, or back */
    const win = this.root.ownerDocument.defaultView;
    /* ⌘ under the pointer, or on the keyboard's item while its card shows */
    this.onKeyDown = (e) => {
      if (e.key !== MOD_KEY || this.previewing) return;
      /* only a mark that is on screen: under the pointer now, or the keyboard's with its card showing (a Map hidden
         under a resting pointer must never pop a preview at ⌘S in a note) */
      const mouse = this.hoverMk && this.live(this.hoverMk, true) ? this.hoverMk : null;
      const key = !mouse && this.cardFrom === 'key' && this.card && this.card.isConnected && this.hoverId ? this.byId.get(this.hoverId) : null;
      if (!mouse) this.hoverMk = null;
      const mk = mouse || (key && this.live(key, false) ? key : null);
      if (mk) { this.previewFrom = mouse ? 'mouse' : 'key'; this.preview(mk, e); }
    };
    this.onKeyUp = (e) => {
      if (e.key !== MOD_KEY || !this.previewing) return;
      const key = this.previewFrom === 'key';
      const back = key && this.previewId ? this.byId.get(this.previewId) : this.hoverMk;
      this.closePreview();
      if (back && this.live(back, !key)) this.showCard(back, key ? 'key' : 'mouse');
    };
    this.onBlurWin = () => { this.closePreview(); };
    if (win && win.addEventListener) {
      win.addEventListener('keydown', this.onKeyDown, true);
      win.addEventListener('keyup', this.onKeyUp, true);
      win.addEventListener('blur', this.onBlurWin);
      this.keyWin = win;
    }
  }

  /* A mark that is drawn and shown (the Map's tab in front); `hover`: the pointer is on it now. */
  live(mk, hover) {
    const el = mk && this.markEls && this.markEls.get(mk.id);
    if (!el || !el.isConnected || !this.root.isConnected || this.root.hasClass('is-hidden')) return false;
    if (el.offsetParent === null && typeof el.offsetParent !== 'undefined') return false;
    if (!hover) return true;
    try { return el.matches(':hover'); } catch (e) { return true; }
  }

  /* The Map's tab went away (another tab, Groups): no card, no preview, no hover left behind. */
  suspend() { this.hoverMk = null; this.hideCard(); this.closePreview(); }

  destroy() {
    this.hideCard();
    this.closePreview();
    if (this.keyWin) {
      this.keyWin.removeEventListener('keydown', this.onKeyDown, true);
      this.keyWin.removeEventListener('keyup', this.onKeyUp, true);
      this.keyWin.removeEventListener('blur', this.onBlurWin);
      this.keyWin = null;
    }
  }

  /* The stage's size in px: what the circle may fill. */
  size() {
    const r = this.stage.getBoundingClientRect ? this.stage.getBoundingClientRect() : { width: 0, height: 0 };
    return { w: Math.floor(r.width || this.stage.clientWidth || 0), h: Math.floor(r.height || this.stage.clientHeight || 0) };
  }

  /* Draw `model` (radial-layout's model) for `state` ({ who, sel }). `subjectOf(item)` gives an item's Context
     subject; `areaSubjectOf(key)` a gap's. `marker` the key of the area with the dot. Returns false when the circle
     cannot fit (the panel then shows the list). */
  render({ model, state, subjectOf, areaSubjectOf, marker, size }) {
    const host = this.host;
    this.hideCard();
    this.closePreview();
    this.hoverMk = null;
    this.model = model;
    this.state = Object.assign({ who: 'all', sel: null }, state || {});
    this.drawLegend();
    const sz = size || this.size();
    this.mw = measurer(this.stage);
    const t0 = Date.now();
    const geom = RL.buildRadial(model, sz, this.state, this.mw, { marker, pct: B.pct });
    if (!geom.ok) { this.geom = null; return false; }
    this.geom = geom;
    /* 2.16.0: a crowded circle drew fewer items than the model holds: the legend speaks of what is drawn */
    if (geom.model && geom.model !== model) { this.model = geom.model; this.drawLegend(); }
    this.byId = new Map(geom.marks.map((m) => [m.id, m]));
    this.marker = marker;
    const stage = this.stage;
    stage.empty();
    /* the selection's sector takes the Key Element's own light (at 5 %, in the CSS) */
    try { const ke = host.colourOf ? host.colourOf(S.T.keyElement) : ''; if (ke) stage.style.setProperty('--ifocus-ke', ke); } catch (e) { /* the text colour */ }
    const world = stage.createDiv('ifocus-radial-world');
    world.style.width = geom.W + 'px';
    world.style.height = geom.H + 'px';
    world.style.transform = `scale(${geom.scale})`;
    this.world = world;
    this.drawSvg(world, geom);
    const you = world.createDiv('ifocus-radial-you');
    you.style.left = geom.cx + 'px';
    you.style.top = geom.cy + 'px';
    you.createEl('b', { text: 'You' });
    you.createSpan({ text: shortDate(new Date()) });
    you.setAttr('aria-hidden', 'true');

    const list = world.createDiv('ifocus-radial-marks');
    list.setAttr('role', 'listbox');
    const areas = geom.order.length;
    const shown = geom.marks.filter((m) => !m.dim).length;
    list.setAttr('aria-label', `Attention map, ${shown} ${shown === 1 ? 'item' : 'items'} in ${areas} ${areas === 1 ? 'area' : 'areas'}`);
    this.list = list;
    this.markEls = new Map();
    for (const mk of geom.marks) this.drawMark(list, mk, subjectOf);
    /* an area with no attention: a hidden option, so its name can select the Key Element and Context can offer it */
    this.gapIds = new Map();
    for (const s of geom.order) {
      if (s.kind !== 'gap' || !areaSubjectOf) continue;
      const sub = areaSubjectOf(s.key);
      if (!sub) continue;
      const o = list.createDiv('ifocus-sr ifocus-radial-gapopt');
      host.addItem(o, sub);
      this.gapIds.set(sub.id, s);
    }
    this.drawAreaNames(world, geom);
    this.light(this.state.sel);
    this.ms = Date.now() - t0;
    stage.onmouseleave = () => { this.hoverMk = null; this.hideCard(); };
    return true;
  }

  drawSvg(world, geom) {
    const doc = world.ownerDocument;
    const svg = doc.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'ifocus-radial-svg');
    svg.setAttribute('viewBox', `${-geom.cx} ${-geom.cy} ${geom.W} ${geom.H}`);
    svg.setAttribute('width', String(geom.W));
    svg.setAttribute('height', String(geom.H));
    svg.setAttribute('aria-hidden', 'true');
    world.appendChild(svg);
    this.secEls = new Map();
    for (const s of geom.sectors) {
      const cls = 'ifocus-sec-w' + (s.kind === 'none' ? ' is-none' : s.kind === 'gap' ? ' is-gap' : '');
      this.secEls.set(s.key, svgEl(svg, 'path', { class: cls, d: RL.wedgePath(s.r0, s.r1, s.a0d, s.a1d) }));
    }
    const drifting = geom.marks.some((m) => m.item.drift);
    for (const r of geom.rings) {
      svgEl(svg, 'circle', { class: 'ifocus-ring' + (r.k === 0 ? ' is-today' : '') + (r.k >= 2 && drifting ? ' is-drift' : ''), r: r.outer.toFixed(1) });
    }
    for (const sp of geom.spokes) {
      svgEl(svg, 'line', { class: 'ifocus-spoke' + (sp.none ? ' is-none' : ''),
        x1: (Math.cos(sp.a) * sp.r0).toFixed(1), y1: (Math.sin(sp.a) * sp.r0).toFixed(1), x2: (Math.cos(sp.a) * sp.r1).toFixed(1), y2: (Math.sin(sp.a) * sp.r1).toFixed(1) });
    }
    /* the rings' names along the gap at 12 o'clock */
    for (const b of geom.ringBoxes) {
      const id = `ifocus-rp-${this.uid}-${b.k}`;
      svgEl(svg, 'path', { id, d: RL.arcPath(b.rc - 4, -Math.PI / 2 - RL.SPINE / 2 - 0.3, -Math.PI / 2 + RL.SPINE / 2 + 0.3), fill: 'none' });
      const t = svgEl(svg, 'text', { class: 'ifocus-ringname' });
      const tp = svgEl(t, 'textPath', { href: '#' + id, startOffset: '50%', 'text-anchor': 'middle' });
      tp.textContent = RL.RING_NAMES[b.k];
    }
    svgEl(svg, 'circle', { class: 'ifocus-you', r: RL.YOU_R });
    for (const o of geom.areaNames) {
      if (o.moved) svgEl(svg, 'path', { class: 'ifocus-lead', d: `M${o.ax.toFixed(1)} ${o.ay.toFixed(1)}L${o.ex.toFixed(1)} ${o.cy.toFixed(1)}` });
    }
  }

  drawMark(list, mk, subjectOf) {
    const host = this.host;
    const it = mk.item;
    /* under 10 px an icon cannot be read: the mark is a plain dot in its type's tint */
    const el = list.createDiv('ifocus-mk t-' + mk.tier + (it.who === 'ai' && !it.drift ? ' w-ai' : '') + (mk.dim ? ' is-dim' : '') + (mk.d < 10 ? ' is-dot' : ''));
    el.style.left = (this.geom.cx + mk.x).toFixed(1) + 'px';
    el.style.top = (this.geom.cy + mk.y).toFixed(1) + 'px';
    el.style.setProperty('--d', mk.d + 'px');
    el.style.setProperty('--ic', Math.round(mk.d * 0.56) + 'px');
    /* 2.16.0: the click target is 24 px, never wider than the spacing between two marks, so a click on a mark is that
       mark's even in a dense circle (a later neighbour's target lay over it) */
    const g = this.geom;
    el.style.setProperty('--hit', Math.max(mk.d, Math.min(24, Math.floor(g.pitch * (g.g || 1) * (g.grow || 1)) - 2)) + 'px');
    const badge = host.badge(el, it.type, 20, it.drift ? 'quiet' : mk.tier === 'lit' ? 'lit' : mk.tier === 'quiet' ? 'quiet' : null, it.path, { label: false });
    /* a person's photo, a company's logo (2.14.0); a dot stays a dot */
    if (mk.d >= 10 && !it.drift) putImage(badge, imageOf(host, it.path, it.type), el);
    if (it.who === 'together' && !it.drift) { const a = el.createSpan('ifocus-mk-ai'); setIcon(a, 'sparkle'); a.setAttr('aria-hidden', 'true'); }
    this.markEls.set(mk.id, el);
    if (mk.dim) { el.setAttr('aria-hidden', 'true'); return; }
    const sub = subjectOf(it);
    /* 2.14.0: a click opens the item in the main area; Context follows without opening (before the view's own click,
       which would only select). ⌘-click is the view's: a new tab. A double click opens it once. */
    el.addEventListener('click', (e) => {
      /* a second click on the same mark within 600 ms (a double click) opens nothing more, ⌘ or not */
      const again = this.openedId === mk.id && Date.now() - (this.openedAt || 0) < 600;
      if (modOf(e)) { if (again) e.stopImmediatePropagation(); else { this.openedId = mk.id; this.openedAt = Date.now(); } return; }
      e.stopImmediatePropagation();
      if (again) return;
      this.openedId = mk.id;
      this.openedAt = Date.now();
      this.hideCard();
      this.closePreview();
      this.host.select(sub.id, false, true, 'arrow');
      /* the main area's current tab, as a link does (a pinned tab: a new one, Obsidian's getLeaf(false)) */
      if (typeof this.host.openInMain === 'function') this.host.openInMain(it.path); else this.host.openNote(it.path, true);
    });
    el.addEventListener('dblclick', (e) => { e.stopImmediatePropagation(); });
    el.addEventListener('mouseenter', (e) => this.hoverIn(mk, el, e));
    el.addEventListener('mouseleave', (e) => this.hoverOut(mk, e));
    /* the keyboard's item shows the same card at once (only a visible focus: a click's focus is the mouse's) */
    /* it takes the card over from an item the pointer still rests on, so the card always names what Enter opens */
    el.addEventListener('focus', () => {
      let kb = false;
      try { kb = el.matches(':focus-visible'); } catch (x) { kb = false; }
      if (!kb) return;
      this.hoverMk = null;
      this.closePreview();
      this.showCard(mk, 'key');
    });
    el.addEventListener('blur', () => { if (this.cardFrom === 'key') this.hideCard(); });
    host.addItem(el, sub);
  }

  drawAreaNames(world, geom) {
    this.areaEls = new Map();
    for (const o of geom.areaNames) {
      const s = o.s;
      const b = world.createEl('button', { cls: 'ifocus-sl' + (s.kind === 'none' ? ' is-none' : s.kind === 'gap' ? ' is-gap' : '') });
      b.style.left = (geom.cx + o.x).toFixed(1) + 'px';
      b.style.top = (geom.cy + o.y).toFixed(1) + 'px';
      b.setAttr('tabindex', '-1');
      if (s.marker) { const d = b.createSpan('ifocus-marker-dot ifocus-sl-dot'); d.setAttr('aria-hidden', 'true'); }
      if (s.kind === 'none') { const n = b.createSpan('ik-badge ik-badge--20 is-neutral ifocus-sl-none'); setIcon(n, 'unlink'); n.setAttr('aria-hidden', 'true'); }
      else this.host.badge(b, S.T.keyElement, 20, s.kind === 'gap' ? 'quiet' : null, s.key, { label: false });
      b.createSpan({ cls: 'ifocus-sl-name', text: o.nm });
      if (o.pc) b.createSpan({ cls: 'ifocus-sl-pc', text: o.pc });
      /* 2.16.0: what a crowded circle folded into this area ("+ 42 quiet") */
      if (o.fold) b.createSpan({ cls: 'ifocus-sl-pc ifocus-sl-fold', text: o.fold });
      const foldWords = o.fold ? `, ${RL.foldedWords(s.folded)}` : '';
      b.setAttr('aria-label', `${s.name}, ${o.share === 'none' ? 'no attention' : o.share}${foldWords}`);
      /* a cut name, or a compact one without its share: the whole of it on hover */
      if (o.cut || o.pc !== o.share || o.fold) b.setAttr('title', `${s.name} · ${o.share === 'none' ? 'no attention' : o.share}${o.fold ? ' · ' + RL.foldedWords(s.folded) : ''}`);
      b.addEventListener('click', () => this.selectArea(s.key));
      this.areaEls.set(s.key, b);
    }
  }

  /* An area name's click: its most attended item; on an area with none, the Key Element itself. */
  selectArea(key) {
    for (const [id, s] of this.gapIds) if (s.key === key) { this.host.select(id, true, false, 'click'); return; }
    const m = RL.topMark(this.geom.marks, key);
    if (m) this.host.select('map:' + m.path, true, false, 'click');
  }

  /* Light the selection's sector and its area name. Cheap: no layout. (No item names on the circle since 2.14.0.) */
  light(selId) {
    const geom = this.geom;
    if (!geom) return;
    const sel = selId && this.byId.has(selId) ? selId : null;
    const sector = sel ? this.byId.get(sel).item.sector : (this.selGap ? this.selGap : null);
    for (const [k, el] of this.secEls) el.classList.toggle('is-on', k === sector && k !== '');
    for (const [k, el] of this.areaEls) el.toggleClass('is-on', k === sector);
  }

  /* The view selected an item (a click, a key, a redraw). */
  onSelected(it) {
    const id = it ? it.id : null;
    const pathId = id && id.startsWith('map:') ? id.slice(4) : null;
    this.selGap = id && this.gapIds.has(id) ? this.gapIds.get(id).key : null;
    this.state.sel = pathId && this.byId.has(pathId) ? pathId : null;
    this.light(this.state.sel);
  }

  /* The point the arrows start from: the selected mark, or the middle of a selected gap's sector. */
  fromPoint(selId) {
    const id = selId && selId.startsWith('map:') ? selId.slice(4) : null;
    if (id && this.byId.has(id)) return this.byId.get(id);
    const g = selId ? this.gapIds.get(selId) : null;
    if (g) { const r = this.geom.rings[1].inner; return { x: Math.cos(g.mid) * r, y: Math.sin(g.mid) * r }; }
    return null;
  }

  /* An arrow, Home or End: the id to select, or null to stay. */
  moveKey(key, selId) {
    if (!this.geom) return null;
    if (key === 'Home') { const m = RL.topMark(this.geom.marks); return m ? 'map:' + m.path : null; }
    if (key === 'End') return null;
    const from = this.fromPoint(selId);
    if (!from) { const m = RL.topMark(this.geom.marks); return m ? 'map:' + m.path : null; }
    const n = RL.nearestIn(this.geom.marks, from, key);
    return n ? 'map:' + n.path : null;
  }

  /* ⌘↓ / ⌘↑: the next or previous area's most attended item. */
  areaKey(dir, selId) {
    if (!this.geom) return null;
    const id = selId && selId.startsWith('map:') ? selId.slice(4) : null;
    const from = id && this.byId.has(id) ? this.byId.get(id) : (this.gapIds.get(selId) || {}).key;
    const m = RL.nextArea(this.geom, from === undefined ? null : from, dir);
    return m ? 'map:' + m.path : null;
  }

  /* "Dayton branch, Project, Company, today. 3 of 9 in Company." */
  liveText(it) {
    const id = it && it.id && it.id.startsWith('map:') ? it.id.slice(4) : null;
    const mk = id ? this.byId.get(id) : null;
    if (!mk) return null;
    const same = this.geom.marks.filter((m) => !m.dim && m.item.sector === mk.item.sector).sort((a, b) => RL.byAttention(a.item, b.item));
    const area = (this.geom.order.find((s) => s.key === mk.item.sector) || {}).name || 'Not connected';
    return `${it.subject.label || it.subject.title}. ${same.indexOf(mk) + 1} of ${same.length} in ${area}.`;
  }

  /* ---- the hover card ---- */

  hoverIn(mk, el, e) {
    this.hideCard();
    this.closePreview();
    this.hoverMk = mk;
    if (modOf(e)) { this.previewFrom = 'mouse'; this.preview(mk, e); return; }
    const win = el.ownerDocument.defaultView || window;
    this.hoverWin = win;
    this.hoverTimer = win.setTimeout(() => { this.hoverTimer = null; if (this.hoverMk === mk && !this.previewing) this.showCard(mk, 'mouse'); }, HOVER_MS);
  }

  /* Leaving the item closes its card and its preview; into the preview itself, the preview stays (Obsidian's own). */
  hoverOut(mk, e) {
    if (this.hoverMk === mk) this.hoverMk = null;
    this.hideCard();
    const pop = this.host.hoverPopover;
    const into = e && e.relatedTarget && pop && pop.hoverEl && pop.hoverEl.contains(e.relatedTarget);
    if (!into) this.closePreview();
  }

  /* ⌘ on an item: Obsidian's own page preview, in the card's place; the card goes first, so the two never overlap. */
  preview(mk, e) {
    this.hideCard();
    const el = this.markEls && this.markEls.get(mk.id);
    const ws = this.host.app && this.host.app.workspace;
    if (!el || !ws || typeof ws.trigger !== 'function') return;
    this.previewing = true;
    el.addClass('is-hover');
    this.previewId = mk.id;
    ws.trigger('hover-link', { event: e, source: 'icor-focus', hoverParent: this.host, targetEl: el, linktext: mk.path, sourcePath: '' });
  }

  closePreview() {
    if (!this.previewing) return false;
    this.previewing = false;
    const pop = this.host.hoverPopover;
    if (pop) { try { if (typeof pop.hide === 'function') pop.hide(); else pop.unload(); } catch (e) { /* gone already */ } }
    if (this.previewId && this.markEls) { const el = this.markEls.get(this.previewId); if (el && this.hoverId !== this.previewId) el.removeClass('is-hover'); }
    this.previewId = null;
    return true;
  }

  /* The card: the item's picture or icon, its name, its type, day and who, its place, and how to open it ("Click to
     open" under a mouse, "Enter to open" for the keyboard's item). Nothing in it points at the sidebar. */
  showCard(mk, from) {
    const geom = this.geom;
    /* a preview Obsidian closed itself (the pointer left it) no longer holds the card back */
    if (this.previewing && !(this.host.hoverPopover && this.host.hoverPopover.hoverEl && this.host.hoverPopover.hoverEl.isConnected)) { this.previewing = false; this.previewId = null; }
    if (!geom || !this.world || this.previewing) return;
    this.hideCard();
    const it = mk.item;
    const card = this.stage.createDiv('ifocus-mk-card');
    card.setAttr('role', 'tooltip');
    card.setAttr('aria-hidden', 'true');
    const top = card.createDiv('ifocus-mk-card-top');
    const b = this.host.badge(top, it.type, 20, null, it.path, { label: false });
    if (!it.drift) putImage(b, imageOf(this.host, it.path, it.type));
    const tx = top.createDiv('ifocus-mk-card-tx');
    tx.createSpan({ cls: 'ifocus-mk-card-name', text: it.name });
    const line = tx.createSpan('ifocus-mk-card-sub');
    line.createSpan({ text: `${S.labelOf(this.host.plugin.schema || null, it.type)} · ${it.drift ? dayWords(it.day) : `${B.dayWord(it.day)} · `}` });
    if (!it.drift) {
      if (it.who === 'together') { const a = line.createSpan('ifocus-mk-card-ai'); setIcon(a, 'sparkle'); a.setAttr('aria-hidden', 'true'); }
      line.createSpan({ text: B.whoWords(it.who) });
    }
    if (it.where) tx.createSpan({ cls: 'ifocus-mk-card-sub', text: it.where });
    card.createDiv({ cls: 'ifocus-mk-card-foot', text: from === 'key' ? 'Enter to open' : 'Click to open' });
    /* beside the mark, on the side that covers no area name, kept inside the pane */
    const k = geom.scale;
    const areaBoxes = geom.areaNames.map((o) => ({ x: (geom.cx + o.x) * k, y: (geom.cy + o.y) * k, w: o.w * k, h: 20 * k }));
    const mx = (geom.cx + mk.x) * k, my = (geom.cy + mk.y) * k, rad = mk.rad * k;
    const PW = geom.W * k, PH = geom.H * k;
    const tries = [[mx + rad + 12, my - 20], [mx - rad - 12 - CARD_W, my - 20], [mx - CARD_W / 2, my + rad + 10], [mx - CARD_W / 2, my - rad - 10 - CARD_H]]
      .map(([x, y]) => [Math.max(8, Math.min(x, PW - CARD_W - 8)), Math.max(8, Math.min(y, PH - CARD_H - 8))]);
    const clear = ([x, y]) => !areaBoxes.some((a) => x < a.x + a.w && a.x < x + CARD_W && y < a.y + a.h && a.y < y + CARD_H);
    const [x, y] = tries.find(clear) || tries[0];
    card.style.left = x + 'px';
    card.style.top = y + 'px';
    this.card = card;
    this.cardFrom = from || 'mouse';
    const el = this.markEls.get(mk.id);
    if (el) el.addClass('is-hover');
    this.hoverId = mk.id;
  }

  /* Esc and leaving the mark close it. True when there was one. */
  hideCard() {
    if (this.hoverTimer && this.hoverWin) this.hoverWin.clearTimeout(this.hoverTimer);
    this.hoverTimer = null;
    const had = !!this.card;
    if (this.card) { this.card.remove(); this.card = null; }
    if (this.hoverId && this.markEls && this.hoverId !== this.previewId) { const el = this.markEls.get(this.hoverId); if (el) el.removeClass('is-hover'); }
    this.hoverId = null;
    this.cardFrom = null;
    return had;
  }

  /* One quiet line under the circle: sizes, the who marks, and the hollow ring (when something drifts). */
  drawLegend() {
    const lg = this.legend;
    lg.empty();
    lg.setAttr('aria-hidden', 'true');
    const sz = lg.createSpan('ifocus-lg-item');
    const dots = sz.createSpan('ifocus-lg-sizes');
    for (const d of [8, 11, 14]) { const i = dots.createSpan('ifocus-lg-size'); i.style.width = d + 'px'; i.style.height = d + 'px'; }
    sz.createSpan({ text: 'Bigger: more of your attention' });
    const marks = this.model.items.map((item) => ({ item }));
    if (marks.some((m) => m.item.who === 'together' && !m.item.drift)) { const a = lg.createSpan('ifocus-lg-item'); const s = a.createSpan('ifocus-lg-ai'); setIcon(s, 'sparkle'); a.createSpan({ text: 'With AI' }); }
    if (marks.some((m) => m.item.who === 'ai' && !m.item.drift)) { const a = lg.createSpan('ifocus-lg-item'); a.createSpan('ifocus-lg-dash'); a.createSpan({ text: 'AI only' }); }
    if (marks.some((m) => m.item.drift)) { const a = lg.createSpan('ifocus-lg-item'); a.createSpan('ifocus-lg-drift'); a.createSpan({ text: this.model.span ? `Not touched ${this.model.span.when}` : this.model.range === 0 ? 'Not touched today' : `Not touched in ${this.model.range} days` }); }
  }
}

/* "Sat 5 Dec", under "You". Pure. */
function shortDate(d) {
  return `${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()]} ${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]}`;
}

/* A drifting item's day: "not touched in 16 days", or "not touched lately". Pure. */
function dayWords(day) { return day == null ? 'not touched lately' : `not touched in ${day} ${day === 1 ? 'day' : 'days'}`; }

module.exports = { RadialMap, shortDate, dayWords, measurer, imageTarget, imageOf };
