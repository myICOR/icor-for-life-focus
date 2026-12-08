/* THE LIVE INDEX (2.16.0, ICOR-83: speed at 20,000 notes).
 *
 * At 20,000 notes every full pass over the vault costs tens of milliseconds, and Focus made several on every draw and
 * on every save of a daily note (the scale test of 7 Dec 2026: 700 ms of Focus's own work per save, 0.5 to 0.8 s to
 * open Today, the Map or the List). This index keeps what those passes looked for, kept current by Obsidian's own
 * events, so a draw reads it instead of the vault:
 *
 *   - counters ("generations") that move when something they stand for changed, so every cache in Focus can say
 *     "nothing I read changed" with one comparison:
 *       gen        anything at all: a file written, made, moved or deleted, a note's metadata, a link resolved
 *       struct     a file or folder made, moved or deleted (the set of paths, and what a link resolves to)
 *       meta       a note's properties (frontmatter) changed, or a note's properties were read for the first time
 *       pastDaily  a daily note of a day before today was written (To process and the Inbox read only those)
 *       inbox      a file under the Inbox folder was written
 *     A body edit of today's daily note moves only `gen`: To process, This quarter and the Inbox number read nothing
 *     it changes, so they keep what they have.
 *   - every note's own `type` (by path), for the notes of a type without a pass over the vault;
 *   - every daily note's day (by path, the kit's rule: the Daily notes folder and format, or a scratchpad), for the
 *     daily notes by day without a pass over the vault.
 *
 * Stale counts are worse than slow ones, so the index errs on the side of moving a counter: a folder moved or deleted,
 * a note it has not seen, a change before it was built all count as changes, and anything it cannot follow (a folder's
 * rename, the daily notes setting changed) makes it start again from the vault on the next question. No reading of a
 * note's text here; no DOM. `opts`: { dateOf(path) -> 'YYYY-MM-DD' | null, dailyKey() -> string (the daily notes
 * folder: when it changes, every daily note's day is worked out again; so does a change to the Daily notes or Templates
 * settings, which the index hears through their files), inboxFolder() -> path | null,
 * today() -> 'YYYY-MM-DD' }. */

'use strict';

const S = require('./schema');

const isFolder = (f) => !!f && (Array.isArray(f.children) || (f.children !== undefined && f.extension === undefined));
const isNote = (f) => !!f && typeof f.path === 'string' && /\.md$/i.test(f.path) && !isFolder(f);

/* A note's properties as one short string: equal strings, equal properties (a 53-bit hash of their JSON and its length,
   not the JSON itself: 20,000 notes' properties would otherwise be held twice). */
function propsSig(frontmatter) {
  if (!frontmatter || typeof frontmatter !== 'object') return '';
  let json;
  try { json = JSON.stringify(frontmatter); } catch (e) { return String(Math.random()); }
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < json.length; i++) { const c = json.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${json.length}:${(4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36)}`;
}

class LiveIndex {
  constructor(app, opts = {}) {
    this.app = app;
    this.opts = opts;
    this.gen = 0;
    this.struct = 0;
    this.meta = 0;
    this.pastDaily = 0;
    this.inbox = 0;
    /* path -> the note's own type ('' for none); path -> its properties' string */
    this.types = new Map();
    this.sigs = new Map();
    /* own type -> Set of paths */
    this.byType = new Map();
    /* path -> its day, for the daily notes only, in the vault's order */
    this.days = new Map();
    this.daysVersion = 0;
    this.dailyKey = null;
    this.built = false;
    this.listeners = new Set();
    this.memo = new Map();
    this.rec = null;
    this.driftTotal = 0;
    this.lastReconcile = null;
  }

  /* ---- what the events tell ---- */

  /* Obsidian's events, through the plugin (unregistered with it). */
  watch(plugin) {
    const vault = this.app.vault, mc = this.app.metadataCache;
    plugin.registerEvent(mc.on('changed', (file, _data, cache) => this.changed(file, cache)));
    plugin.registerEvent(mc.on('resolved', () => this.bump({})));
    plugin.registerEvent(vault.on('modify', (file) => this.modified(file)));
    plugin.registerEvent(vault.on('create', (file) => this.created(file)));
    plugin.registerEvent(vault.on('delete', (file) => this.deleted(file)));
    plugin.registerEvent(vault.on('rename', (file, oldPath) => this.renamed(file, oldPath)));
    /* the Daily notes and Templates settings (their files in the settings folder): every daily note's day again */
    plugin.registerEvent(vault.on('raw', (path) => { if (this.isDailySetting(path)) this.settingsChanged(); }));
    return this;
  }

  isDailySetting(path) {
    const dir = (this.app.vault && this.app.vault.configDir) || '.obsidian';
    return path === `${dir}/daily-notes.json` || path === `${dir}/templates.json`;
  }

  settingsChanged() {
    if (this.built) this.dailyKey = null;
    this.bump({ meta: true, pastDaily: true });
  }

  /* `cb(what)` after every change: what = { struct, meta, pastDaily, inbox } (true where that counter moved). */
  onChange(cb) { this.listeners.add(cb); return () => this.listeners.delete(cb); }

  bump(what) {
    this.gen += 1;
    if (what.struct) this.struct += 1;
    if (what.meta) this.meta += 1;
    if (what.pastDaily) this.pastDaily += 1;
    if (what.inbox) this.inbox += 1;
    if (what.struct || what.meta) this.memo.clear();
    for (const cb of [...this.listeners]) { try { cb(what); } catch (e) { console.error('ICOR Focus: a live index listener failed', e); } }
  }

  inInbox(path) {
    let folder = null;
    try { folder = this.opts.inboxFolder ? this.opts.inboxFolder() : null; } catch (e) { folder = null; }
    return !!folder && typeof path === 'string' && (path === folder || path.startsWith(folder + '/'));
  }

  isPastDaily(path) {
    const today = this.today();
    let day = this.built && this.dailyKey === this.currentDailyKey() ? this.days.get(path) : undefined;
    if (day === undefined) { try { day = this.opts.dateOf ? this.opts.dateOf(path) : null; } catch (e) { day = null; } }
    return !!day && day < today;
  }

  today() {
    if (this.opts.today) return this.opts.today();
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  /* A note's metadata was (re)read: its properties may have changed, or only its text. */
  changed(file, cache) {
    if (!file || typeof file.path !== 'string') return this.bump({ meta: true });
    const path = file.path;
    const fm = cache && cache.frontmatter !== undefined ? cache.frontmatter : ((this.app.metadataCache.getFileCache(file) || {}).frontmatter);
    const sig = propsSig(fm);
    const known = this.built && this.sigs.has(path);
    const meta = !known || this.sigs.get(path) !== sig;
    if (this.built && meta) { this.setNote(path, S.typeOfNote(fm), sig); this.setDay(path); }
    this.bump({ meta, pastDaily: this.isPastDaily(path), inbox: this.inInbox(path) });
  }

  /* A file was written (any file: a scan in the Inbox has no metadata). */
  modified(file) {
    const path = file && file.path;
    /* a source's time is its file's birth time; where the system gives none it is its file time, which a write moves:
       then the sources to read (their order and age) moved too, and they count as the Inbox's */
    let timed = false;
    if (path && this.built && !(file.stat && file.stat.ctime) && this.opts.timeMatters) { try { timed = !!this.opts.timeMatters(path, this.types.get(path)); } catch (e) { timed = true; } }
    this.bump({ pastDaily: !!path && /\.md$/i.test(path) && this.isPastDaily(path), inbox: (!!path && this.inInbox(path)) || timed });
  }

  created(file) {
    if (this.built && isNote(file)) {
      const fm = (this.app.metadataCache.getFileCache(file) || {}).frontmatter;
      this.setNote(file.path, S.typeOfNote(fm), propsSig(fm));
      this.setDay(file.path);
    }
    this.bump({ struct: true, meta: true, pastDaily: true, inbox: this.inInbox(file && file.path) });
  }

  deleted(file) {
    const path = file && file.path;
    if (this.built) {
      if (isFolder(file) || !path) this.reset();
      else this.drop(path);
    }
    this.bump({ struct: true, meta: true, pastDaily: true, inbox: this.inInbox(path) });
  }

  renamed(file, oldPath) {
    if (this.built) {
      if (isFolder(file) || typeof oldPath !== 'string') this.reset();
      else {
        const type = this.types.get(oldPath);
        const sig = this.sigs.get(oldPath);
        this.drop(oldPath);
        if (isNote(file)) {
          if (type === undefined) {
            const fm = (this.app.metadataCache.getFileCache(file) || {}).frontmatter;
            this.setNote(file.path, S.typeOfNote(fm), propsSig(fm));
          } else this.setNote(file.path, type, sig);
          this.setDay(file.path);
        }
      }
    }
    this.bump({ struct: true, meta: true, pastDaily: true, inbox: this.inInbox(oldPath) || this.inInbox(file && file.path) });
    /* whatever reads the metadata cache under the new path reads it again once the cache has moved too (Obsidian moves
       it on the same event; a listener heard before it would otherwise keep an answer made from nothing) */
    this.soon(() => this.bump({ meta: true }));
  }

  soon(fn) {
    try { (typeof window !== 'undefined' && window.setTimeout ? window.setTimeout.bind(window) : setTimeout)(fn, 0); } catch (e) { try { setTimeout(fn, 0); } catch (e2) { /* none */ } }
  }

  /* ---- the maps ---- */

  setNote(path, type, sig) {
    const was = this.types.get(path);
    if (was !== undefined && was !== type) { const s = this.byType.get(was); if (s) { s.delete(path); if (!s.size) this.byType.delete(was); } }
    this.types.set(path, type);
    this.sigs.set(path, sig);
    if (!this.byType.has(type)) this.byType.set(type, new Set());
    this.byType.get(type).add(path);
  }

  drop(path) {
    const was = this.types.get(path);
    if (was !== undefined) { const s = this.byType.get(was); if (s) { s.delete(path); if (!s.size) this.byType.delete(was); } }
    this.types.delete(path);
    this.sigs.delete(path);
    if (this.days.delete(path)) this.daysVersion += 1;
  }

  setDay(path) {
    let day = null;
    try { day = this.opts.dateOf ? this.opts.dateOf(path) : null; } catch (e) { day = null; }
    const had = this.days.get(path);
    if (day) { if (had !== day) { this.days.set(path, day); this.daysVersion += 1; } } else if (had !== undefined) { this.days.delete(path); this.daysVersion += 1; }
  }

  currentDailyKey() {
    try { return this.opts.dailyKey ? String(this.opts.dailyKey()) : ''; } catch (e) { return ''; }
  }

  /* Start again from the vault on the next question. */
  reset() {
    this.built = false;
    this.types.clear(); this.sigs.clear(); this.byType.clear(); this.days.clear();
    this.daysVersion += 1;
    this.memo.clear();
  }

  /* One pass over the vault, the first time a question needs it (and after a reset). */
  ensure() {
    const key = this.currentDailyKey();
    if (this.built && this.dailyKey === key) return this;
    if (this.built && this.dailyKey !== key) {
      /* the daily notes setting changed: only the days are worked out again */
      this.dailyKey = key;
      this.days.clear();
      for (const path of this.types.keys()) this.setDay(path);
      this.daysVersion += 1;
      this.memo.clear();
      return this;
    }
    this.types.clear(); this.sigs.clear(); this.byType.clear(); this.days.clear();
    const mc = this.app.metadataCache;
    for (const f of this.app.vault.getMarkdownFiles()) {
      if (!isNote(f)) continue;
      const fm = (mc.getFileCache(f) || {}).frontmatter;
      this.setNote(f.path, S.typeOfNote(fm), propsSig(fm));
    }
    this.dailyKey = key;
    this.built = true;
    for (const path of this.types.keys()) this.setDay(path);
    this.daysVersion += 1;
    this.memo.clear();
    return this;
  }

  /* ---- the safety net ---- */

  /* RECONCILE (2.16.0): an event Obsidian never sent, or sent in an order the handlers above did not foresee (a rename
     heard before the metadata cache moved, a file made with no 'changed' after it), would leave the index wrong for
     good. So, in idle time every few minutes (plugin.reconcileSoon), the index is checked against the vault in small
     slices: each note's type, properties and day as Obsidian's metadata cache has them now, and no path the vault no
     longer holds. What differs is put right in place, counted (`driftTotal`, for debugging) and announced as a change
     of everything, so every cache built on the index lets go. Each slice compares the vault and the index at one
     moment, so events between slices cannot make a false difference. */
  startReconcile() {
    if (!this.built) return false;
    this.rec = { files: this.app.vault.getMarkdownFiles().slice(), i: 0, drift: 0, key: this.currentDailyKey() };
    return true;
  }

  /* One slice: files while `timeLeft()` says there is time (at least one). True when the whole pass is done. */
  reconcileStep(timeLeft = () => Infinity) {
    const rec = this.rec;
    if (!rec || !this.built) { this.rec = null; return true; }
    if (rec.key !== this.currentDailyKey() || this.dailyKey !== rec.key) { this.rec = null; return true; } // a setting moved: ensure() starts again
    const mc = this.app.metadataCache;
    let n = 0;
    while (rec.i < rec.files.length && (n === 0 || timeLeft() > 1)) {
      const f = rec.files[rec.i++];
      n += 1;
      if (!isNote(f) || this.app.vault.getAbstractFileByPath(f.path) !== f) continue; // gone or moved since the pass began
      const fm = (mc.getFileCache(f) || {}).frontmatter;
      const sig = propsSig(fm), type = S.typeOfNote(fm);
      if (this.sigs.get(f.path) !== sig || this.types.get(f.path) !== type) { this.setNote(f.path, type, sig); rec.drift += 1; }
      let day = null;
      try { day = this.opts.dateOf ? this.opts.dateOf(f.path) : null; } catch (e) { day = null; }
      if ((this.days.get(f.path) || null) !== (day || null)) { this.setDay(f.path); rec.drift += 1; }
    }
    if (rec.i < rec.files.length) return false;
    /* the paths the index holds that the vault no longer has (a delete or a rename it never heard) */
    for (const path of [...this.types.keys()]) {
      const f = this.app.vault.getAbstractFileByPath(path);
      if (!f || !isNote(f)) { this.drop(path); rec.drift += 1; }
    }
    for (const path of [...this.days.keys()]) if (!this.types.has(path)) { this.days.delete(path); this.daysVersion += 1; rec.drift += 1; }
    this.rec = null;
    this.lastReconcile = { drift: rec.drift, files: rec.files.length };
    if (rec.drift) {
      this.driftTotal = (this.driftTotal || 0) + rec.drift;
      try { console.debug(`ICOR Focus: the live index put ${rec.drift} things right after a check against the vault`); } catch (e) { /* no console */ }
      this.memo.clear();
      this.bump({ struct: true, meta: true, pastDaily: true, inbox: true });
    }
    return true;
  }

  /* The whole check at once (the gates). Returns how many things it put right. */
  reconcileNow() {
    if (!this.startReconcile()) return 0;
    this.reconcileStep();
    return this.lastReconcile ? this.lastReconcile.drift : 0;
  }

  /* ---- the questions ---- */

  /* The paths of the notes whose type is `base` or a kind of it (the schema's `extends`). */
  pathsOf(schema, base) {
    this.ensure();
    const key = `of\n${base}`;
    const hit = this.memo.get(key);
    if (hit && hit.schema === schema) return hit.value;
    const out = [];
    for (const [type, paths] of this.byType) if (type && S.isKindOf(schema, type, base)) for (const p of paths) out.push(p);
    this.memo.set(key, { schema, value: out });
    return out;
  }

  /* The notes (TFiles) whose type is `base` or a kind of it. */
  filesOf(schema, base) {
    const out = [];
    for (const p of this.pathsOf(schema, base)) { const f = this.app.vault.getAbstractFileByPath(p); if (f) out.push(f); }
    return out;
  }

  /* The daily notes by their day, only those inside `folder` when one is given. Two notes of one day: the first path
     in sort order (pickDaily; the vault's own order moves with every rename). A new Map each time the days changed; the
     same one otherwise. */
  dailyByDay(folder) {
    this.ensure();
    const key = `daily\n${folder || ''}`;
    const hit = this.memo.get(key);
    if (hit && hit.v === this.daysVersion) return hit.value;
    const out = new Map();
    for (const [path, day] of this.days) {
      if (folder && !path.startsWith(folder + '/')) continue;
      const had = out.get(day);
      if (had && had.path < path) continue;
      const f = this.app.vault.getAbstractFileByPath(path);
      if (f) out.set(day, f);
    }
    this.memo.set(key, { v: this.daysVersion, value: out });
    return out;
  }

  /* Every daily note whose day is from `from` to `to` (two of one day included), inside `folder` when one is given. */
  dailyBetween(from, to, folder) {
    this.ensure();
    const out = [];
    for (const [path, day] of this.days) {
      if (day < from || day > to || (folder && !path.startsWith(folder + '/'))) continue;
      const f = this.app.vault.getAbstractFileByPath(path);
      if (f) out.push(f);
    }
    return out;
  }

  /* One string that changes whenever any of the named counters moved: a cache's key. */
  key(...names) {
    /* built first: a change heard before the index was built counts as a change of everything, every time */
    this.ensure();
    return names.map((n) => `${n}:${this[n]}`).join('|');
  }
}

/* Two daily notes of one day: the one whose path sorts first (the same rule with and without the index). */
function pickDaily(map, day, f) {
  const had = map.get(day);
  if (!had || f.path < had.path) map.set(day, f);
}

module.exports = { LiveIndex, propsSig, pickDaily };
