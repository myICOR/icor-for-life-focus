/* THE CIRCULAR MAP'S LAYOUT (2.10.0, ICOR-59): pure geometry, no drawing.
 *
 * 5 Dec 2026: "this map view looks very confusing to me, while the previous circled graph view explained much
 * better what is closest to me right now bring it back but redesign it in an INKLINERL style". The design ("design -
 * Focus circular Map", 5 Dec) puts you in the centre, four rings of recency around you (Today, This week, 2 weeks,
 * Longer), one sector per area of life (a Key Element), and every item as a round type badge sized by attention. The
 * same input always gives the same picture, so an item keeps its place from one look to the next.
 *
 *   layout(model, { pitch, r0 })     sectors by item count (n^0.7), rings by recency, rows packed from the inside out
 *   fit(model, size)                 the largest pitch (28 … 16 px) whose circle fits; then grown to fill the room
 *                                    (2.14.0), or its rings shrunk to 55 % at most
 *   foldToFit(model, size)           2.16.0: a crowded circle folds the quiet items (then the least attended) into a
 *                                    count beside each area's name, so it always fits from 560 px
 *   buildRadial(model, size, state)  the whole picture: marks, sectors, rings, spokes, ring names, area names, leaders
 *   nearestIn(marks, from, key)      the arrow keys: the nearest item in that direction (45° cone, sideways counts double)
 *   nextArea(geom, from, dir)        ⌘↓ / ⌘↑: the most attended item of the next or previous area, clockwise
 *   overlapReport(geom)              the gate: no mark on a mark, no area name on an area name
 *
 * 2.14.0 (6 Dec 2026: "it could be bigger and there is no need to show the text inside the map but only the
 * icons as when I hover them it shows the preview"): no item names inside the circle any more (the name is in the
 * hover card and in Context), and the circle grows to fill the pane, marks with it, up to MARK_MAX.
 *
 * `mw(text, weight, size)` measures a name (12 px unless `size` says otherwise: the area names are 13.5 px); the view passes a canvas measure, the gates a fixed-width stand-in. The
 * model: { items: [{ id, path, name, type, day, score, who, sector, drift, tier, entity, keyElement }], areas: [{ key,
 * name, share }], noneShare, range }. `sector` is the Key Element's path ('' for Not connected). */

'use strict';

const TAU = Math.PI * 2;
/* the gap at 12 o'clock that holds the rings' names */
const SPINE = 0.56;
const RING_NAMES = ['Today', 'This week', '2 weeks', 'Longer'];
const PITCHES = [28, 26, 24, 22, 20, 18, 16];
/* the first ring starts outside your disc (36 px) */
const R0 = 64;
const YOU_R = 36;
/* 2.10.1 (Forge, 5 Dec: the circle at the widths people use, from 560 px): when the circle does not fit at 16 px, its
   geometry shrinks (the rings, never the names, which stay 12 and 13.5 px), down to this; below it, the list */
const MIN_GEOM = 0.55;
const MIN_SCALE = MIN_GEOM;
/* the area names' columns: full names, cut names, compact names (no share: it is in the tooltip and in Context) */
const NAME_TIERS = [{ room: 230, minPitch: 22, compact: false }, { room: 170, minPitch: 18, compact: false }, { room: 104, minPitch: 16, compact: true }];
const NAME_ROOM = NAME_TIERS[0].room;
/* below this pane width there is no circle (a container query in the CSS says the same) */
const NARROW = 560;
/* the stage is the pane less its padding */
const STAGE_INSET = 24;
/* a mark's size: a pitch less this many px, so neighbours never touch */
const SHRINK = { lit: 2, plain: 6, quiet: 8, drift: 8 };
/* 2.14.0: the circle grows into the room it has (every distance by the same factor, so nothing that did not touch can
   touch), at most this much; a mark grows with it to MARK_MAX px */
const GROW_MAX = 2.4;
const MARK_MAX = 44;
/* an area's name is drawn at the UI size, 13.5 px */
const AREA_PX = 13.5;

/* Which ring a day falls in: today, 1 to 7 days, 8 to 13, 14 and more. Pure. */
function ringOf(day) { return day <= 0 ? 0 : day <= 7 ? 1 : day <= 13 ? 2 : 3; }

/* The sectors in order: the areas with items (busiest first), then the areas with none, then Not connected. Pure. */
function sectorOrder(model) {
  const counts = new Map();
  for (const it of model.items) counts.set(it.sector, (counts.get(it.sector) || 0) + 1);
  const busy = model.areas.filter((a) => counts.get(a.key)).sort((a, b) => b.share - a.share || String(a.name).localeCompare(String(b.name)));
  const zero = model.areas.filter((a) => !counts.get(a.key));
  /* 2.16.0: what a crowded circle folded into its area's count (foldToFit): { quiet, more } */
  const folded = model.folded || null;
  const f = (key) => (folded && folded.get(key)) || null;
  /* an area whose items are all folded keeps its share and its name (it had attention), with a narrow sector */
  const zeroKind = (a) => (a.share > 0 && f(a.key) && f(a.key).more ? 'area' : 'gap');
  const order = busy.map((a) => ({ key: a.key, name: a.name, share: a.share, kind: 'area', count: counts.get(a.key), folded: f(a.key) }))
    .concat(zero.map((a) => ({ key: a.key, name: a.name, share: zeroKind(a) === 'area' ? a.share : 0, kind: zeroKind(a), count: 0, folded: f(a.key) })));
  if (counts.get('') || (f('') && f('').more)) order.push({ key: '', name: 'Not connected', share: model.noneShare || 0, kind: 'none', count: counts.get('') || 0, folded: f('') });
  return order;
}

/* A sector's angle grows with its items, but slower than linear, so a small area keeps room near the centre and Not
   connected cannot swallow the circle; an area with none keeps a narrow sector. Pure. */
function sectorUnits(n, kind) { return kind === 'gap' ? 1.5 : Math.max(2.6, Math.pow(n, 0.7)); }

/* Items most attended first, then the more recent, then by path: the same order every time. */
function byAttention(a, b) { return (b.score - a.score) || (a.day - b.day) || (a.path < b.path ? -1 : a.path > b.path ? 1 : 0); }

/* Sectors, rings and each item's place ({ a, r }). Rows step a full pitch, so no two marks can touch. Pure. */
function layout(model, opt) {
  const pitch = opt.pitch, rowStep = opt.rowStep || pitch;
  const order = sectorOrder(model);
  const units = order.map((s) => (opt.units || sectorUnits)(s.count, s.kind));
  const sum = units.reduce((a, b) => a + b, 0) || 1;
  let at = -Math.PI / 2 + SPINE / 2;
  order.forEach((s, i) => { const span = (TAU - SPINE) * units[i] / sum; s.a0 = at; s.a1 = at + span; s.mid = at + span / 2; at += span; });
  const bucket = new Map();
  for (const it of model.items) {
    const k = it.sector + '\n' + ringOf(it.day);
    if (!bucket.has(k)) bucket.set(k, []);
    bucket.get(k).push(it);
  }
  const rings = [];
  const pos = new Map();
  let R = opt.r0 || R0;
  for (let k = 0; k < 4; k++) {
    let usedRows = 0;
    let count = 0;
    for (const s of order) {
      const list = (bucket.get(s.key + '\n' + k) || []).slice().sort(byAttention);
      count += list.length;
      let row = 0, idx = 0;
      const span = s.a1 - s.a0;
      while (idx < list.length) {
        const r = R + pitch / 2 + 4 + row * rowStep;
        const cap = Math.floor((span * r - pitch * 0.35) / pitch);
        if (cap >= 1) {
          const take = list.slice(idx, idx + cap);
          const step = Math.min(span / take.length, (pitch * 1.18) / r);
          /* the most attended at the middle of the sector, the rest outward to both sides */
          const slots = take.map((_, j) => s.mid + (j - (take.length - 1) / 2) * step)
            .sort((a, b) => Math.abs(a - s.mid) - Math.abs(b - s.mid) || a - b);
          take.forEach((it, j) => pos.set(it.id, { a: slots[j], r, ring: k }));
          idx += take.length;
        }
        row++;
        if (row > 60) break;
      }
      if (list.length) usedRows = Math.max(usedRows, row);
    }
    const w = usedRows ? (usedRows - 1) * rowStep + pitch + 10 : 30;
    rings.push({ k, inner: R, outer: R + w, name: RING_NAMES[k], count });
    R += w;
  }
  return { order, rings, pos, outer: R, pitch };
}

/* The room the circle has in a pane: half the height, and half the width less the area names' columns. Pure. */
/* 22 px of the half height stay free: the lowest area name (its middle up to 10 px past the circle, 20 px tall) ends
   inside the pane, now that the circle fills it and sits in the middle (2.14.0) */
function roomOf(size, nameRoom = NAME_ROOM) { return Math.min(size.h / 2 - 22, size.w / 2 - nameRoom); }

/* How the circle fits a pane (2.10.1): full area names with the largest pitch down to 22 px; then cut names down to
   18 px; then compact names down to 16 px; then, at 16 px, the rings' geometry shrinks (marks with it, the names
   never), to 55 % at most. `g` is that shrink, `compact` the compact names and the smaller label budget. `ok` false
   (narrower than 560 px, or past 55 %): the list. `scale` stays 1: the drawing is never scaled as a picture. Pure. */
function fit(model, size) {
  const cache = new Map();
  const at = (pitch) => { if (!cache.has(pitch)) cache.set(pitch, layout(model, { pitch })); return cache.get(pitch); };
  const wide = size.w >= NARROW - STAGE_INSET;
  for (const t of NAME_TIERS) {
    const room = roomOf(size, t.room);
    for (const pitch of PITCHES) {
      if (pitch < t.minPitch) break;
      const L = at(pitch);
      if (L.outer <= room) return { L, pitch, g: 1, grow: Math.max(1, Math.min(GROW_MAX, room / L.outer)), scale: 1, compact: t.compact, nameRoom: t.room, ok: wide };
    }
  }
  const last = NAME_TIERS[NAME_TIERS.length - 1];
  const L = at(PITCHES[PITCHES.length - 1]);
  const room = roomOf(size, last.room);
  const g = (room - R0) / (L.outer - R0);
  return { L, pitch: L.pitch, g: Math.min(1, g), grow: 1, scale: 1, compact: true, nameRoom: last.room, ok: wide && g >= MIN_GEOM };
}

/* THE CROWDED CIRCLE (2.16.0, ICOR-83: five years of goals and projects found no room at 980 px, and the Map fell back
   to Groups). When everything does not fit, the circle keeps what had attention in the range and folds the rest into a
   count beside its area's name: first the quiet ones (the goals, projects and habits nothing touched in the range),
   then, only if that is still too many, the least attended, never an area's most attended one, until the rings need no
   shrinking (a mark keeps its icon and its own spot to click). A model that fits as
   it is comes back as it is (a small vault looks as it always did). `model.folded` is then a Map: area key ->
   { quiet, more }. Pure: the same model and size always fold the same way. */
function foldToFit(model, size) {
  const wide = size.w >= NARROW - STAGE_INSET;
  const first = fit(model, size);
  if (first.ok || !wide) return { model, fit: first };
  const count = (gone) => {
    const out = new Map();
    for (const it of gone) {
      const k = it.sector || '';
      if (!out.has(k)) out.set(k, { quiet: 0, more: 0 });
      out.get(k)[it.drift ? 'quiet' : 'more'] += 1;
    }
    return out;
  };
  const make = (keep, gone) => Object.assign({}, model, { items: keep, folded: count(gone), foldedCount: gone.length });
  const active = model.items.filter((i) => !i.drift);
  const quiet = model.items.filter((i) => i.drift);
  /* once folding, fold until the rings need no shrinking (marks keep their icons, a click lands on its mark) */
  const good = (f) => f.ok && f.g >= 1;
  const m1 = make(active, quiet);
  const f1 = fit(m1, size);
  if (good(f1)) return { model: m1, fit: f1 };
  /* still too many: keep each area's most attended item, then the most attended of the rest, as many as fit */
  const ranked = active.slice().sort(byAttention);
  const lead = new Set();
  const seen = new Set();
  for (const it of ranked) { const k = it.sector || ''; if (!seen.has(k)) { seen.add(k); lead.add(it.id); } }
  const rest = ranked.filter((it) => !lead.has(it.id));
  const leads = ranked.filter((it) => lead.has(it.id));
  const withN = (n) => {
    const keepIds = new Set(leads.map((i) => i.id).concat(rest.slice(0, n).map((i) => i.id)));
    return make(model.items.filter((i) => !i.drift && keepIds.has(i.id)), model.items.filter((i) => i.drift || !keepIds.has(i.id)));
  };
  const m0 = withN(0);
  const f0 = fit(m0, size);
  if (!good(f0)) return f1.ok ? { model: m1, fit: f1 } : { model: m0, fit: f0 };
  let best = { model: m0, fit: f0 };
  let lo = 1, hi = rest.length;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const m = withN(mid);
    const f = fit(m, size);
    if (good(f)) { best = { model: m, fit: f }; lo = mid + 1; } else hi = mid - 1;
  }
  return best;
}

/* "+ 42 quiet", "+ 12 more": what an area's name says it folded. Pure. */
function foldedText(folded) {
  if (!folded || !(folded.quiet + folded.more)) return '';
  const n = folded.quiet + folded.more;
  return folded.more ? `+ ${n} more` : `+ ${n} quiet`;
}

/* The same in words, for the tooltip and a screen reader: "42 not touched in the range, not drawn". Pure. */
function foldedWords(folded) {
  if (!folded) return '';
  const bits = [];
  if (folded.more) bits.push(`${folded.more} less attended`);
  if (folded.quiet) bits.push(`${folded.quiet} not touched in the range`);
  return bits.length ? `${bits.join(' and ')} not drawn` : '';
}

/* A layout with its rings shrunk by `g` outside your disc (r' = R0 + (r - R0)·g), angles kept: spacing along an arc
   and between rows shrinks by at least `g`, so marks shrunk by `g` still never touch. Pure. */
function shrinkLayout(L, g) {
  if (g >= 1) return L;
  const r = (x) => R0 + (x - R0) * g;
  const pos = new Map();
  for (const [k, p] of L.pos) pos.set(k, { a: p.a, r: r(p.r), ring: p.ring });
  return { order: L.order, rings: L.rings.map((x) => Object.assign({}, x, { inner: r(x.inner), outer: r(x.outer) })), pos, outer: r(L.outer), pitch: L.pitch };
}

/* A layout grown by `k` (2.14.0): every radius times `k`, angles kept, so every distance between two marks grows by
   exactly `k` and marks grown by up to `k` still never touch. Pure. */
function growLayout(L, k) {
  if (!(k > 1)) return L;
  const pos = new Map();
  for (const [id, p] of L.pos) pos.set(id, { a: p.a, r: p.r * k, ring: p.ring });
  return { order: L.order, rings: L.rings.map((x) => Object.assign({}, x, { inner: x.inner * k, outer: x.outer * k })), pos, outer: L.outer * k, pitch: L.pitch };
}

/* A name cut to `maxW` with "…", at the end of a word when that loses fewer than four letters. Pure. */
function truncate(text, maxW, mw) {
  const s = String(text || '');
  if (mw(s) <= maxW) return s;
  let lo = 1, hi = s.length;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (mw(s.slice(0, mid).trimEnd() + '…') <= maxW) lo = mid; else hi = mid - 1; }
  const sp = s.lastIndexOf(' ', lo);
  if (sp > 4 && lo - sp - 1 < 4) lo = sp;
  return s.slice(0, lo).trimEnd() + '…';
}

/* The area names in two columns beside the circle (never above or below it), pushed apart to at least 28 px, each as
   close to the circle as its height allows, tied to its sector by a hairline when it had to move. `countOf(key)`:
   with a who filter, the count of what is shown instead of the share. Pure. */
function placeAreaNames(order, outer, mw, countOf, pct, half, compact = false, maxName = 150) {
  const GAP = 28;
  const OFF = compact ? 14 : 20;
  const share = pct || ((x) => (x > 0 && x < 0.005 ? '<1%' : Math.round(x * 100) + '%'));
  const out = order.map((s) => {
    const nm = truncate(s.name, maxName, (t) => mw(t, 500, AREA_PX));
    const full = s.kind === 'gap' || (!countOf && !(s.share > 0) && s.kind === 'area') ? 'none' : countOf ? String(countOf(s.key)) : share(s.share);
    /* compact: the share moves to the tooltip and Context; the area with no attention keeps "none" */
    const pc = compact && full !== 'none' ? '' : full;
    /* 2.16.0: what the area folded ("+ 42 quiet"), after its share */
    const fold = foldedText(s.folded);
    const w = Math.ceil(20 + 8 + mw(nm, 500, AREA_PX) + (pc ? 8 + mw(pc, 400, 12) : 0) + (fold ? 8 + mw(fold, 400, 12) : 0) + (s.marker ? 12 : 0));
    const c = Math.cos(s.mid), sn = Math.sin(s.mid);
    return { s, nm, pc, fold, share: full, w, h: 20, side: c >= 0 ? 'r' : 'l', ax: c * (outer + 2), ay: sn * (outer + 2), y0: sn * (outer + 12) };
  });
  for (const side of ['l', 'r']) {
    const list = out.filter((o) => o.side === side).sort((a, b) => a.y0 - b.y0);
    let last = -1e9;
    for (const o of list) { o.cy = Math.max(o.y0, last + GAP); last = o.cy; }
    const over = list.length ? list[list.length - 1].cy - (outer + 10) : 0;
    if (over > 0) { let next = 1e9; for (let i = list.length - 1; i >= 0; i--) { list[i].cy = Math.min(list[i].cy - over, next - GAP); next = list[i].cy; } }
  }
  for (const o of out) {
    const dy = Math.min(Math.abs(o.cy), outer);
    const x = Math.max(Math.sqrt(Math.max(0, outer * outer - dy * dy)) + OFF, outer * 0.72 + OFF);
    /* never past the pane's edge: a long name is cut further (the whole name is in the tooltip) */
    if (half && x + o.w > half) {
      const fixed = 20 + 8 + (o.pc ? 8 + mw(o.pc, 400, 12) : 0) + (o.fold ? 8 + mw(o.fold, 400, 12) : 0) + (o.s.marker ? 12 : 0);
      o.nm = truncate(o.s.name, Math.max(40, half - x - fixed), (t) => mw(t, 500, AREA_PX));
      o.w = Math.ceil(fixed + mw(o.nm, 500, AREA_PX));
    }
    o.cut = o.nm !== o.s.name;
    o.x = o.side === 'r' ? x : -x - o.w;
    o.y = o.cy - 10;
    o.ex = o.side === 'r' ? o.x - 4 : o.x + o.w + 4;
    o.moved = Math.hypot(o.ex - o.ax, o.cy - o.ay) > 22;
  }
  return out;
}

/* The whole picture for a model in a pane of `size` ({ w, h }), with `state` ({ who, sel }): the scale, the world's
   size and centre, the sectors, rings, spokes, ring names, area names and leaders, and every mark (no item names: 2.14.0).
   Returns { ok: false } when the circle cannot fit. `marker`: the key of the area that wears the view's
   one marker dot. Pure. */
function buildRadial(model, size, state, mw, opts = {}) {
  const st = Object.assign({ who: 'all', sel: null }, state || {});
  const folding = foldToFit(model, size);
  const f = folding.fit;
  if (!f.ok) return { ok: false, scale: f.scale, pitch: f.pitch, g: f.g };
  model = folding.model;
  const { pitch, scale, g, compact } = f;
  const grow = f.grow || 1;
  const L = growLayout(shrinkLayout(f.L, g), grow);
  const W = size.w / scale, H = size.h / scale;
  const cx = Math.round(W / 2), cy = Math.floor(H / 2);
  for (const s of L.order) s.marker = !!opts.marker && s.key === opts.marker;
  const inner = L.rings[0].inner - 6;
  const sectors = L.order.map((s) => Object.assign({}, s, {
    r0: inner, r1: L.outer,
    a0d: s.a0 + (s.kind === 'gap' ? 0.012 : 0), a1d: s.a1 - (s.kind === 'gap' ? 0.012 : 0),
  }));
  const spokes = [];
  L.order.forEach((s, i) => {
    const prevNone = s.kind === 'none' || (L.order[i - 1] && L.order[i - 1].kind === 'none');
    spokes.push({ a: s.a0, r0: inner, r1: L.outer, none: prevNone });
  });
  const lastS = L.order[L.order.length - 1];
  if (lastS) spokes.push({ a: lastS.a1, r0: inner, r1: L.outer, none: lastS.kind === 'none' });
  const ringBoxes = L.rings.map((r) => {
    const rc = (r.inner + r.outer) / 2;
    const w = mw(r.name, 500) + 24;
    return { id: 'ring' + r.k, k: r.k, rc, x: -w / 2, y: -rc - 14, w, h: 24 };
  });
  const countOf = st.who === 'all' ? null : (k) => model.items.filter((i) => !i.drift && i.sector === k && i.who === st.who).length;
  const areaNames = placeAreaNames(L.order, L.outer, mw, countOf, opts.pct, W / 2 - 8, compact, f.nameRoom >= NAME_ROOM ? 150 : 104);
  const marks = [];
  for (const it of model.items) {
    const p = L.pos.get(it.id);
    if (!p) continue;
    /* shrunk with the rings, but as large as the spacing allows up to 9 px; under 10 px the view draws a plain dot */
    const base = Math.max((pitch - (SHRINK[it.tier] || SHRINK.plain)) * g, Math.min(pitch * g - 2, 9));
    /* grown with the circle (2.14.0), never past MARK_MAX nor its own share of the grown spacing */
    const d = Math.round(Math.min(base * grow, Math.max(base, MARK_MAX)) * 10) / 10;
    const dim = st.who !== 'all' && (it.drift || it.who !== st.who);
    marks.push({ id: it.id, path: it.path, name: it.name, item: it, a: p.a, r: p.r, ring: p.ring, x: Math.cos(p.a) * p.r, y: Math.sin(p.a) * p.r, d, rad: d / 2, tier: it.tier, dim });
  }
  return { ok: true, pitch, scale, g, grow, compact, W, H, cx, cy, order: L.order, rings: L.rings, outer: L.outer, inner, sectors, spokes, ringBoxes, areaNames, marks, who: st.who,
    folded: model.foldedCount || 0, model };
}

const ARROWS = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

/* The arrow keys: the nearest mark in that direction on screen, within 45° either side of the arrow, sideways
   distance counted double. Dimmed marks are skipped. `from` is a mark or any point { x, y }. Null when none. Pure. */
function nearestIn(marks, from, key) {
  const v = ARROWS[key];
  if (!v || !from) return null;
  let best = null, bd = Infinity;
  for (const mk of marks) {
    if (mk === from || mk.dim || (from.id && mk.id === from.id)) continue;
    const dx = mk.x - from.x, dy = mk.y - from.y;
    const along = dx * v[0] + dy * v[1], side = Math.abs(dx * v[1] - dy * v[0]);
    if (along <= 0 || side > along) continue;
    const d = along + side * 2;
    if (d < bd || (d === bd && best && mk.id < best.id)) { bd = d; best = mk; }
  }
  return best;
}

/* The most attended shown mark of all (Home), or in one sector. Pure. */
function topMark(marks, sector) {
  let best = null;
  for (const m of marks) {
    if (m.dim || (sector !== undefined && m.item.sector !== sector)) continue;
    if (!best || byAttention(m.item, best.item) < 0) best = m;
  }
  return best;
}

/* ⌘↓ / ⌘↑: the most attended mark of the next (dir 1) or previous (-1) area that has one shown, clockwise. `from` a
   mark, or a sector key as a string. Pure. */
function nextArea(geom, from, dir) {
  const order = geom.order.map((s) => s.key);
  const cur = typeof from === 'string' ? from : (from && from.item ? from.item.sector : null);
  let i = cur == null ? -1 : order.indexOf(cur);
  for (let n = 0; n < order.length; n++) {
    i = (i + (dir < 0 ? -1 : 1) + order.length) % order.length;
    const m = topMark(geom.marks, order[i]);
    if (m) return m;
  }
  return null;
}

/* The gate: every overlap in a picture, as words; and how many shown marks the arrows reach from the first. There are
   no item names on the circle (2.14.0): its names are the ring names and the area names beside it. Pure. */
function overlapReport(geom) {
  const out = [];
  const marks = geom.marks.filter((m) => !m.dim);
  const strict = (a, b, pad = 0) => Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > pad && Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > pad;
  for (let i = 0; i < marks.length; i++) {
    for (let j = i + 1; j < marks.length; j++) {
      const a = marks[i], b = marks[j];
      if (Math.hypot(a.x - b.x, a.y - b.y) < a.rad + b.rad - 0.5) out.push(`mark on mark: ${a.name} / ${b.name}`);
    }
  }
  const areaBoxes = geom.areaNames.map((o) => ({ x: o.x, y: o.y, w: o.w, h: o.h, name: o.nm }));
  for (const m of marks) for (const a of areaBoxes) if (strict({ x: m.x - m.rad, y: m.y - m.rad, w: m.d, h: m.d }, a, 1)) out.push(`mark on area: ${m.name} / ${a.name}`);
  for (let i = 0; i < areaBoxes.length; i++) for (let j = i + 1; j < areaBoxes.length; j++) if (strict(areaBoxes[i], areaBoxes[j])) out.push(`area on area: ${areaBoxes[i].name}`);
  const seen = new Set();
  if (marks.length) {
    const q = [marks[0]];
    seen.add(marks[0].id);
    while (q.length) {
      const c = q.shift();
      for (const k of Object.keys(ARROWS)) { const n = nearestIn(marks, c, k); if (n && !seen.has(n.id)) { seen.add(n.id); q.push(n); } }
    }
  }
  return { problems: [...new Set(out)], reachable: seen.size, shown: marks.length };
}

/* An SVG arc and a ring sector's outline, for the drawing. Pure. */
function arcPath(r, a0, a1) {
  const x0 = Math.cos(a0) * r, y0 = Math.sin(a0) * r, x1 = Math.cos(a1) * r, y1 = Math.sin(a1) * r;
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r.toFixed(2)} ${r.toFixed(2)} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}
function wedgePath(r0, r1, a0, a1) {
  const p = (r, a) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
  const big = a1 - a0 > Math.PI ? 1 : 0;
  return `M${p(r0, a0)}L${p(r1, a0)}A${r1.toFixed(2)} ${r1.toFixed(2)} 0 ${big} 1 ${p(r1, a1)}L${p(r0, a1)}A${r0.toFixed(2)} ${r0.toFixed(2)} 0 ${big} 0 ${p(r0, a0)}Z`;
}

/* A name measure for the gates (and a fallback without a canvas): about the width of Instrument Sans at 12 px. */
const NARROW_CH = new Set("ilI.,:;'|!"), WIDE_CH = new Set('mwMW@');
function approxMeasure(s, w, size = 12) {
  let n = 0;
  for (const ch of String(s || '')) {
    const c = ch.charCodeAt(0);
    n += NARROW_CH.has(ch) ? 3.2 : WIDE_CH.has(ch) ? 9.6 : (c >= 65 && c <= 90) || (c >= 48 && c <= 57) ? 7.6 : ch === ' ' ? 3.4 : 6.3;
  }
  return n * (w >= 600 ? 1.04 : 1) * (size / 12);
}

module.exports = {
  AREA_PX, MIN_GEOM, NAME_TIERS, STAGE_INSET, shrinkLayout, growLayout, GROW_MAX, MARK_MAX, SPINE, RING_NAMES, PITCHES, R0, YOU_R, MIN_SCALE, NARROW, NAME_ROOM,
  ringOf, sectorOrder, sectorUnits, layout, roomOf, fit, foldToFit, foldedText, foldedWords, truncate, placeAreaNames, buildRadial,
  nearestIn, topMark, nextArea, overlapReport, arcPath, wedgePath, approxMeasure, byAttention,
};
