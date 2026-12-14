/* ICOR Focus 2.0.0: the suite's front page.
 *
 * Today ("is everything under control?"), the attention map (grouped by the
 * member's life, projects first-class, who did the work) and the attention
 * list (most important first, fading downwards, grouped, filtered and saved
 * as views). Focus reads the vault's files and `type` properties, and uses
 * the other ICOR plugins' APIs when they are there; it needs none of them.
 *
 * Hand-written CommonJS in src/, joined into main.js by scripts/build.mjs
 * (no dependencies). INKLINE visual grammar, INKLINER-calm. */

'use strict';

/* global IcorKit: the ICOR kit, at the top of main.js (the vault's schema, folders, colours, daily notes) */
const { Plugin, Notice, Menu, debounce, normalizePath, FuzzySuggestModal } = require('obsidian');

/* A project status by shape in its picker (3.0.2), the shapes Context draws: Draft dashed, Started part drawn, Paused,
   Finished ticked, Dropped struck through. */
const PROJECT_STATUS_ICON = { draft: 'circle-dashed', active: 'circle-dot', paused: 'circle-pause', done: 'circle-check', dropped: 'circle-slash' };

/* Where a picker opens (3.0.2): under an element, at { x, y }, or near the top middle of the window. Pure but for the
   element's rectangle. */
function anchorOf(at) {
  if (at && typeof at.getBoundingClientRect === 'function') { const r = at.getBoundingClientRect(); return { x: r.left, y: r.bottom + 4 }; }
  if (at && Number.isFinite(at.x) && Number.isFinite(at.y)) return { x: at.x, y: at.y };
  const w = typeof window !== 'undefined' ? window : null;
  return { x: w ? Math.round(w.innerWidth / 2) : 0, y: w ? Math.round(w.innerHeight / 3) : 0 };
}
const S = require('./schema');
const D = require('./dates');
const W = require('./who');
const A = require('./attention');
const V = require('./views');
const G = require('./gather');
const N = require('./needs');
const I = require('./inbox');
const L = require('./life');
const M = require('./map');
const RL = require('./radial-layout');
const Radial = require('./radial');
const B = require('./board');
const Glyphs = require('./glyphs');
const Context = require('./context');
const T = require('./today');
const UI = require('./ui');
const Words = require('./words');
const Core = require('./core');
const Kinds = require('./kinds');
const List = require('./list');
const Suite = require('./suite');
const { FocusView, FocusInboxView, VIEW_TYPE_FOCUS, VIEW_TYPE_INBOX, TABS, pageTitle, footHints, primaryAction } = require('./view');
const Intake = require('./intake');
const Nav = require('./nav');
const InboxPanelMod = require('./intakepanel');
const Settings = require('./settings');
const Side = require('./side');
const P = require('./process');
const { LiveIndex, pickDaily } = require('./live');

const DEFAULT_SETTINGS = {
  windowDays: 7,            // the range; the same value as filters.range
  excludeFolders: ['10 Files'],
  includeReadmes: false,
  includeSystemFiles: false,
  showLinks: true,
  entitiesOnly: false,      // up to 1.2.0; now filters.myLife
  halfLifeDays: 3,
  countFileEdits: true,
  showList: true,           // up to 1.2.0 (the list beside the map)
  listCount: 10,            // up to 1.2.0
  nodeSpacing: 26,
  ringPull: 1,
  labelMode: 'fade',
  labelFadeZoom: 0.55,
  opens: {},                // FROZEN as of v0.5.3, read-only (see mergeOpens)
  view: 'today',            // the last view shown: today, map or list
  filters: null,            // the map's and the list's filters (views.normaliseFilters)
  cards: null,              // Today's card layout (today.normaliseLayout)
  views: null,              // 2.1.0: the saved views (views.normaliseViews); null = the two starting ones
  processSkipped: {},       // 2.6.0: the daily side's To process lines set aside ("Nothing to do"), { day: [line] }
  sideFolds: {},            // 2.6.0: the daily side's group folds (To process, This quarter), { id: { open, day } }
  inboxSkipped: {},         // 2.8.0: the Inbox view's files set aside ("Nothing to do"), { path: day }; never in the note
};

/* 2.16.0: how often the live index is checked against the vault, in idle time */
const RECONCILE_MS = 3 * 60 * 1000;

/* 2.16.2: the warm-up after the start. A slice runs in an idle period with at least WARM_ROOM_MS left in it (an idle
   period lasts up to 50 ms), or when WARM_WAIT_MS have gone by without one. */
const WARM_ROOM_MS = 30;
const WARM_WAIT_MS = 20000;
/* the start's first minute, the quiet a change waits for, and how many times the model is built again in it */
const WARM_SETTLE_MS = 60 * 1000;
const WARM_QUIET_MS = 3000;
const WARM_AGAIN = 3;

/* This device's own opens log (App.loadLocalStorage, vault-scoped, never synced). */
const OPENS_STORAGE_KEY = 'icor-for-life-focus:opens';

class SavedViewModal extends FuzzySuggestModal {
  constructor(app, views, onPick) {
    super(app);
    this.views = views;
    this.onPick = onPick;
    this.setPlaceholder('Open a saved Focus view');
  }
  getItems() { return this.views; }
  getItemText(v) { return `${this.views.indexOf(v) + 1}  ${v.name}`; }
  onChooseItem(v) { this.onPick(v); }
}

/** Breaking changes, oldest first (ICOR kit 1.12.0, the update guard): each says what changes in plain words, names the
 *  files its migration touches (only those are backed up) and migrates only after the person's Continue. Empty: no
 *  release has broken anything yet. */
const BREAKING_CHANGES = [];

class IcorFocusPlugin extends Plugin {
  async onload() {
    // 2.15.0: the update guard (ICOR kit 1.12.0), first: a breaking update tells what changes, backs up and waits for
    // an OK before it touches a note. While this.guard.waiting, keep the old behaviour.
    this.guard = IcorKit.updateGuard(this, { changes: BREAKING_CHANGES, views: [VIEW_TYPE_FOCUS, VIEW_TYPE_INBOX] });
    await this.guard.check();
    await this.loadSettings();
    this.deviceOpens = this.app.loadLocalStorage(OPENS_STORAGE_KEY) || {};
    this.schema = null;
    /* The kit reads the schema again the moment it is written, made, moved or deleted, while Focus is on. */
    this.kit = IcorKit.kitFor(this.app, this);
    this.views = V.defaultViews();
    this.texts = new Map();
    /* plugin ids to treat as off (the qualification run's "without" checks) */
    this.without = new Set();
    this.registerView(VIEW_TYPE_FOCUS, (leaf) => new FocusView(leaf, this));
    this.registerView(VIEW_TYPE_INBOX, (leaf) => new FocusInboxView(leaf, this));

    this.addCommand({ id: 'open-focus', name: 'Open Focus', callback: () => this.openFocus() });
    for (const t of TABS) {
      this.addCommand({ id: `open-focus-${t.id}`, name: `Open Focus: ${t.label}`, callback: () => this.openFocus(t.id) });
    }
    /* 2.8.0: the Inbox, a page of its own (no default key) */
    this.addCommand({ id: 'open-inbox', name: 'Open the Inbox', callback: () => this.openInbox() });
    this.addCommand({ id: 'save-focus-view', name: 'Save the Focus filters as a view', callback: () => this.withView((v) => v.saveView()) });
    this.addCommand({
      id: 'open-saved-focus-view', name: 'Open a saved Focus view',
      callback: () => new SavedViewModal(this.app, this.views, (v) => this.openFocus('list', v.id)).open(),
    });
    /* The entry point is Obsidian's own ribbon, so a member can reorder or
       hide it. Same words and same function as the command. */
    this.addRibbonIcon('focus', 'Open Focus', () => this.openFocus());
    this.addSettingTab(new Settings.IcorFocusSettingTab(this.app, this));

    if (typeof this.registerHoverLinkSource === 'function') {
      this.registerHoverLinkSource('icor-focus', { display: 'ICOR Focus', defaultMod: false });
    }

    /* opens log: this device's own, local storage, never data.json */
    this.registerEvent(this.app.workspace.on('file-open', (f) => {
      if (!f || f.extension !== 'md') return;
      const key = D.todayKey();
      const o = this.deviceOpens;
      if (!o[f.path]) o[f.path] = {};
      o[f.path][key] = (o[f.path][key] || 0) + 1;
      this.opensGen = (this.opensGen || 0) + 1;
      this.pruneOpens();
      this.saveSoon();
    }));

    /* 2.16.0 (ICOR-83): the live index (src/live.js) hears every change once; the open Focus views draw again after
       any of them, the Inbox number is worked out again only after one it reads (a file made, moved or deleted, a
       note's properties, a daily note before today, a file in the Inbox). A body edit of today's daily note leaves it. */
    this.live = new LiveIndex(this.app, {
      dateOf: (p) => this.dailyDateOf(p),
      dailyKey: () => this.dailyKey(),
      inboxFolder: () => this.inboxFolderKept(),
      today: () => D.todayKey(),
      timeMatters: (p, type) => S.isKindOf(this.schema || null, type, S.T.source),
    }).watch(this);
    this.watchTexts();
    const viewsSoon = debounce(() => this.refreshViews(), 900, true);
    const inboxSoon = debounce(() => this.inboxMoved(), 900, true);
    this.register(this.live.onChange((w) => {
      if (w.struct || w.meta || w.pastDaily || w.inbox) inboxSoon();
      viewsSoon();
    }));
    /* the safety net: every few minutes, in idle time, the live index is checked against the vault (src/live.js) */
    this.registerInterval(window.setInterval(() => this.reconcileSoon(), RECONCILE_MS));
    /* ICOR Planner's own changes (a task done, a week note): its answers moved even where no note of Focus's did */
    this.registerEvent(this.app.workspace.on('icor-planner:changed', () => { this.plannerTick = (this.plannerTick || 0) + 1; }));

    /* A new day while Obsidian stays open (2.2.6, R3-43): every Focus view is drawn again on the new today. */
    this.dayShown = D.todayKey();
    this.watchDay();

    this.app.workspace.onLayoutReady(() => this.adoptDefaults());
    /* 2.7.0: a Focus tab still asleep after a reload or an update says "Focus", not "icor-focus-view". */
    this.app.workspace.onLayoutReady(() => IcorKit.nameSleepingTabs(this.app, { [VIEW_TYPE_FOCUS]: { title: 'Focus', icon: 'focus' }, [VIEW_TYPE_INBOX]: { title: 'Inbox', icon: 'inbox' } }));
    this.app.workspace.onLayoutReady(() => {
      Promise.all([this.loadSchema(), this.loadViews()]).then(() => { this.refreshViews(); this.warmSoon(); });
      /* 2.16.0 (review): a new schema moves the Inbox (its folder, the carry tags, the system folders) and the side */
      this.register(this.kit.onChange(() => { this.loadSchema().then(() => { this.inboxMoved(); this.refreshViews(); if (this.side) this.side.refresh(); }); }));
      /* the index may have been built before Obsidian's metadata had loaded every note: checked once it has */
      let first = true;
      const once = this.app.metadataCache.on('resolved', () => { if (first && this.reconcileSoon()) first = false; });
      this.registerEvent(once);
    });

    this.saveSoon = debounce(() => this.saveDeviceOpens(), 4000, true);

    /* 2.6.0: To process and This quarter in the daily page's side (the kit's dailySide). Never takes Focus down. */
    try {
      this.side = new Side.FocusSide(this);
      this.side.start();
    } catch (e) { console.warn('ICOR Focus: the daily page\'s side could not start', e); }

    /* 2.9.0 (ICOR-71): the selected item in the right sidebar's Context tab (the kit's Context; Focus hosts it only when
       ICOR Objects does not). Never takes Focus down. */
    try {
      this.context = new Context.FocusContext(this);
      this.context.start();
    } catch (e) { console.warn('ICOR Focus: Context could not start', e); this.context = null; }

    /* The door in for the other plugins and the AI. */
    this.api = Object.freeze({
      version: (this.manifest && this.manifest.version) || '2',
      open: (view, savedView) => this.openFocus(view, savedView),
      captureFocus: () => {
        const quarter = this.side?.quarterHead?.(D.todayKey()) || {};
        const areas = this.live?.filesOf(this.schema, S.T.keyElement) || [];
        const excluded = this.excluded();
        return {
          topics: quarter.topics || [],
          goals: (quarter.goals || []).map(({ name, path }) => ({ name, path })),
          areas: areas.filter((f) => !excluded || !excluded(f.path)).map((f) => ({ name: f.basename, path: f.path })),
        };
      },
      inboxSelection: () => {
        const view = this.app.workspace.activeLeaf?.view;
        if (view?.getViewType?.() !== VIEW_TYPE_INBOX) return null;
        const item = view.currentSubject();
        if (!item) return null;
        const allowed = ['open', 'file', 'process', 'carry-task', 'carry-note', 'carry-source', 'queue'];
        return { title: item.title, actions: item.actions.filter((a) => allowed.includes(a.id)).map((a) => ({
          label: a.label, id: a.id, run: () => {
            if (view !== this.app.workspace.activeLeaf?.view || view.currentSubject()?.id !== item.id) {
              new Notice('The selection changed. Choose the item again.');
              return;
            }
            return a.run();
          },
        })) };
      },
      attention: () => (this.lastPayload ? JSON.parse(JSON.stringify(this.lastPayload)) : null),
      views: () => this.views.map((v) => ({ id: v.id, name: v.name, pinned: v.pinned, filters: Object.assign({}, v.filters) })),
      /* 2.5.1 (ICOR-67): Home and the Inbox in ICOR Interface's App navigation (src/nav.js) */
      /* 2.8.0: the Inbox row opens the Inbox view, with its count and its view type */
      navItem: (place) => Nav.navItem(place, { open: (view) => this.openFocus(view), openInbox: (newTab) => this.openInbox(newTab), inboxCount: () => this.navInboxCount() }),
    });
  }

  /* ---- the vault ---- */

  /* The vault's schema, through the kit; null in a vault without one (plain names, neutral colours). */
  async loadSchema() {
    const kit = this.kit || (this.kit = IcorKit.kitFor(this.app));
    try { await kit.load(); } catch (e) { console.warn('ICOR Focus: the schema could not be read', e); }
    this.schema = kit.source() === 'built in' ? null : kit.schema();
  }

  /* Where the daily notes are (the kit: Obsidian's Daily notes setting, then the schema, then the older names), or
     null when that folder is not in the vault: the daily notes are then found wherever they are. */
  dailyFolder() {
    const d = this.kit.dailyFolder();
    return d && this.app.vault.getAbstractFileByPath && this.app.vault.getAbstractFileByPath(d) ? d : null;
  }

  /* THE SAVED VIEWS LIVE IN THE PLUGIN'S SETTINGS (2.1.0), data.json, which
     Obsidian Sync carries to the phone with "community plugin settings". Up to
     2.0.0 they were in .icor-for-life/icor-for-life-focus/views.json, a dot
     folder Sync leaves out: that file is read once, into the settings, and
     never written again. */
  async loadViews() {
    if (Array.isArray(this.settings.views)) { this.views = V.normaliseViews({ views: this.settings.views }).views; return; }
    const old = await V.readOldViews(this.app.vault && this.app.vault.adapter);
    if (!old) { this.views = V.defaultViews(); return; }
    this.views = old.views;
    this.settings.views = this.views;
    await this.saveSettings();
  }

  async setViews(views) {
    this.views = V.normaliseViews({ views }).views;
    this.settings.views = this.views;
    await this.saveSettings();
    this.refreshViews(true);
  }

  /* data.json changed on disk (Obsidian Sync brought another device's views or layout): take it. */
  async onExternalSettingsChange() {
    await this.loadSettings();
    if (Array.isArray(this.settings.views)) this.views = V.normaliseViews({ views: this.settings.views }).views;
    this.inboxMoved();
    this.refreshViews(true);
  }

  frontmatterOfPath(path) {
    if (typeof path !== 'string') return null;
    const f = path && this.app.vault.getAbstractFileByPath ? this.app.vault.getAbstractFileByPath(path) : null;
    return f ? A.frontmatterOf(this.app, f) : null;
  }

  /* What a note is called in Focus: a task's title, a journal entry's title, a highlight's quote, else its name. */
  displayNameOf(path) {
    if (typeof path !== 'string') path = '';
    const f = path && this.app.vault.getAbstractFileByPath ? this.app.vault.getAbstractFileByPath(path) : null;
    const basename = String(path || '').replace(/\.md$/, '').split('/').pop();
    if (!f) return basename;
    return Words.displayName(this.schema || null, { basename, frontmatter: A.frontmatterOf(this.app, f) || {}, heading: A.headingOf(this.app, f) });
  }

  /* A note's text, read once per change. */
  async readText(file) {
    const mtime = file.stat ? file.stat.mtime : 0;
    if (!this.texts) this.texts = new Map();
    const hit = this.texts.get(file.path);
    if (hit && hit.mtime === mtime) return hit.text;
    const text = typeof this.app.vault.cachedRead === 'function' ? await this.app.vault.cachedRead(file) : await this.app.vault.read(file);
    this.texts.set(file.path, { mtime, text });
    return text;
  }

  excluded() {
    const s = this.settings;
    return (p) => A.isExcluded(p, s.excludeFolders, s.includeReadmes, s.includeSystemFiles, this.schema || null);
  }

  /* The model for a range, with the AI's work. Writes attention.json. With a span (2.14.5, V.spanOf: the days another
     plugin opened the Map on), only the days in it count, and attention.json is left as the member's own range made it.
     2.16.0 (ICOR-83): the model is kept until something it reads moves (the live index's `gen`: any file, metadata or
     link; this device's opens; the range, the day, the settings it reads, the schema), and the Planner is asked for its
     projects once per compute (kept while its generation() stays the same), shared with Today, the areas and
     attention.json. */
  onunload() { this.unloaded = true; if (this.live) this.live.rec = null; }

  async compute(range, span, opts) {
    const warm = !!(opts && opts.warm);
    /* a draw while the warm-up builds the model waits for it, rather than building it a second time alongside */
    if (!warm && this.warmInflight) { try { await this.warmInflight; } catch (e) { /* the draw builds it */ } }
    const now = new Date();
    const s = this.settings;
    const minDay = span ? span.minDay : 0;
    const schema = this.schema || null;
    const planner = Suite.apiOf(this.app, 'planner', this.without);
    const projects = this.plannerProjects(planner);
    this.lastPlannerProjects = { planner: planner ? planner.raw : null, value: projects };
    const key = this.modelKey(range, minDay, now);
    let kept = this.modelKept;
    if (!(kept && this.live && kept.key === key && kept.schema === schema)) {
      const files = this.app.vault.getMarkdownFiles();
      const fm = (f) => A.frontmatterOf(this.app, f);
      const aiWork = await W.collectAiWork({
        files, typeOf: (f) => S.typeOfNote(fm(f)), frontmatter: fm, read: (f) => this.readText(f),
        resolve: A.resolverOf(this.app), now, windowDays: Math.max(range, 7), logType: S.T.log, conversationType: S.T.conversation,
      });
      const merged = Object.assign({}, s, { windowDays: range, minDay, opens: A.mergeOpens(s.opens, this.deviceOpens), schema });
      const model = A.buildModel(this.app, merged, now, { aiMarks: aiWork.marks });
      kept = this.modelKept = { key, schema, model, aiWork };
    }
    const { model, aiWork } = kept;
    /* the warm-up (2.16.2) builds the model and writes nothing: attention.json is written by the first draw, as before */
    if (!span && !warm) {
      /* attention.json again only when what it says may have moved: the model, the Planner's projects, the views */
      const writeKey = [kept, projects, JSON.stringify(this.views || [])];
      const last = this.attentionWrittenFor;
      if (!last || last[0] !== writeKey[0] || last[1] !== writeKey[1] || last[2] !== writeKey[2]) {
        this.attentionWrittenFor = writeKey;
        this.writeAttention(model, now, projects);
      }
    }
    /* 2.5.0: every area of life with its goals and projects, for the Map's and the List's "no attention" */
    try {
      const idx = this.vaultIndex();
      this.areas = G.gatherLife(idx, schema, G.gatherProjects(this.app, idx, planner, D.todayKey(now), projects).projects).filter((a) => a.path);
      /* 2.10.0 (ICOR-59): the goals, projects and habits nothing touched in the range, for the circular Map's outer rings */
      const have = new Set(model.nodes.map((n) => n.path));
      const dayOf = (p) => { const f = this.app.vault.getAbstractFileByPath(p); return f && f.stat ? N.activityDay(f.stat.mtime, now) : null; };
      this.drift = G.driftItems(this.areas, have, dayOf, range, minDay);
    } catch (e) { this.areas = []; this.drift = []; }
    return { model, aiWork };
  }

  /* What the kept model was built from (2.16.0): the live index's generation, this device's opens, the range, the day and
     the settings it reads. The same key, the same model. */
  modelKey(range, minDay, now) {
    const s = this.settings;
    return JSON.stringify([this.live ? this.live.gen : NaN, this.opensGen || 0, range, minDay, D.todayKey(now),
      s.excludeFolders, s.includeReadmes, s.includeSystemFiles, s.halfLifeDays, s.countFileEdits]);
  }

  /* Whether the kept model is the one Today would build now. */
  modelCurrent(range = 7) {
    const kept = this.modelKept;
    return !!(kept && this.live && kept.key === this.modelKey(range, 0, new Date()) && kept.schema === (this.schema || null));
  }

  /* The Planner's projects({ status: 'all' }) (2.16.0, ICOR-83): asked once per draw; kept while the Planner's
     generation() (ICOR Planner 1.25, "equal numbers, equal answers") stays the same, for the same Planner. A Planner
     without one is asked every time. Null without the Planner or when it fails. */
  plannerProjects(planner) {
    if (!planner || typeof planner.projects !== 'function') return null;
    const g = typeof planner.generation === 'function' ? Suite.call(planner, 'generation') : null;
    const kept = this.plannerKept;
    if (Number.isFinite(g) && kept && kept.api === planner.raw && kept.gen === g) return kept.value;
    const value = Suite.call(planner, 'projects', { status: 'all' });
    this.plannerKept = Number.isFinite(g) ? { api: planner.raw, gen: g, value } : null;
    return value;
  }

  /* What the Planner's answers stand at, for a cache's key: its generation(), else the changes it announced. */
  plannerStamp(planner) {
    const g = planner && typeof planner.generation === 'function' ? Suite.call(planner, 'generation') : null;
    /* the Planner's load too: a Planner turned off and on starts its generation again */
    return Number.isFinite(g) ? `g${g}@${this.idOf(planner.raw)}` : `t${this.plannerTick || 0}`;
  }

  /* A number per object (a schema, a plugin's api), for a cache's key: the same object, the same number. */
  idOf(obj) {
    if (!obj || typeof obj !== 'object') return 0;
    if (!this.ids) { this.ids = new WeakMap(); this.nextId = 1; }
    if (!this.ids.has(obj)) this.ids.set(obj, this.nextId++);
    return this.ids.get(obj);
  }

  /* A note's text is kept by its path and file time (readText): a file written, moved or deleted lets it go, so a new
     file at an old path is never read as the old one (2.16.0: the fuzz test found one with the same file time). */
  watchTexts() {
    const forget = (p) => { if (this.texts && typeof p === 'string') this.texts.delete(p); };
    const all = (f) => { if (f && f.children !== undefined && this.texts) this.texts.clear(); };
    this.registerEvent(this.app.vault.on('modify', (f) => forget(f && f.path)));
    this.registerEvent(this.app.vault.on('delete', (f) => { forget(f && f.path); all(f); }));
    this.registerEvent(this.app.vault.on('rename', (f, old) => { forget(old); forget(f && f.path); all(f); }));
  }

  /* The live index checked against the vault in idle slices (2.16.0): a missed or out-of-order event heals on its own.
     One check at a time; nothing when the index was never built (nothing has asked it yet). */
  reconcileSoon() {
    const live = this.live;
    if (!live || !live.built || this.reconciling) return false;
    if (!live.startReconcile()) return false;
    this.reconciling = true;
    const win = typeof window !== 'undefined' ? window : null;
    const idle = win && typeof win.requestIdleCallback === 'function' ? win.requestIdleCallback.bind(win) : null;
    const later = (fn) => (idle ? idle(fn, { timeout: 10000 }) : (win && win.setTimeout ? win.setTimeout : setTimeout)(() => fn(null), 200));
    const step = (deadline) => {
      if (this.unloaded) { this.reconciling = false; live.rec = null; return; }
      let done = true;
      try { done = live.reconcileStep(deadline && typeof deadline.timeRemaining === 'function' ? () => deadline.timeRemaining() : (() => { const t0 = Date.now(); return () => 8 - (Date.now() - t0); })()); } catch (e) { done = true; console.warn('ICOR Focus: the live index check failed', e); }
      if (done) this.reconciling = false; else later(step);
    };
    later(step);
    return true;
  }

  /* THE FIRST OPEN IN A SESSION IS WARM (2.16.2). The scale test (7 Dec 2026, 20,000 notes) found Focus Today's first
     open at 180–265 ms and the App navigation's Home and Map rows' first click at 151–192 ms, against 57–105 ms warm:
     the first draw built what is kept between draws (the vault index, the Planner's projects and today, the model, about
     70 ms of work at that size). Once the layout is ready, the schema read and every note's metadata in, those are
     built in idle time, one slice per idle period (WARM_ROOM_MS), in this order: the vault index, the Planner through
     its api (projects, today), then the model for Today's range (7 days), writing nothing. Each slice is skipped when
     what it builds is already current (a Focus tab restored with the layout may have drawn first), and waits while a
     Focus view is drawing. The vault moves a lot in the first minute (Obsidian's metadata, the Planner's sync, the
     Journal): a change in the WARM_SETTLE_MS after the layout is ready makes the model built again once things are
     quiet (WARM_QUIET_MS), at most WARM_AGAIN times. After that, a change is worked out on the next draw, as before:
     nothing runs in the background per save. Never before the layout is ready. `this.warmed` says how far it got. */
  warmSoon() {
    if (this.warmed || this.unloaded) return false;
    this.warmed = 'waiting';
    const win = typeof window !== 'undefined' ? window : null;
    const idle = win && typeof win.requestIdleCallback === 'function' ? win.requestIdleCallback.bind(win) : null;
    const timer = win && typeof win.setTimeout === 'function' ? win.setTimeout.bind(win) : setTimeout;
    const clear = win && typeof win.clearTimeout === 'function' ? win.clearTimeout.bind(win) : clearTimeout;
    const later = (fn) => (idle ? idle(fn, { timeout: WARM_WAIT_MS }) : timer(() => fn(null), 1000));
    const until = Date.now() + WARM_SETTLE_MS;
    let again = 0;
    let pending = false;
    const steps = [
      () => { this.vaultIndex(); },
      () => {
        const planner = Suite.apiOf(this.app, 'planner', this.without);
        this.plannerProjects(planner);
        return planner && typeof planner.today === 'function' ? Suite.callAsync(planner, 'today') : null;
      },
      () => {
        if (this.modelCurrent(7)) return null;
        const p = this.compute(7, null, { warm: true });
        this.warmInflight = p;
        const done = () => { if (this.warmInflight === p) this.warmInflight = null; };
        p.then(done, done);
        return p;
      },
    ];
    const stop = (why) => { this.warmed = why; };
    const run = (from) => {
      let i = from;
      pending = true;
      const step = (deadline) => {
        if (this.unloaded) { pending = false; return stop('unloaded'); }
        const room = deadline && typeof deadline.timeRemaining === 'function' ? deadline.timeRemaining() : WARM_ROOM_MS;
        if ((deadline && !deadline.didTimeout && room < WARM_ROOM_MS) || this.drawing()) { later(step); return undefined; }
        this.warmed = `step ${i + 1}`;
        let r;
        try { r = steps[i](); } catch (e) { pending = false; console.warn('ICOR Focus: the warm-up stopped', e); return stop('failed'); }
        i += 1;
        Promise.resolve(r).then(() => {
          if (this.unloaded) { pending = false; stop('unloaded'); } else if (i < steps.length) later(step); else { pending = false; stop('done'); }
        }, (e) => { pending = false; console.warn('ICOR Focus: the warm-up stopped', e); stop('failed'); });
        return undefined;
      };
      later(step);
    };
    /* the first minute: a change makes the model built again once the vault is quiet, a few times at most */
    let quiet = null;
    const check = () => {
      quiet = null;
      if (this.unloaded || again >= WARM_AGAIN || Date.now() > until + WARM_SETTLE_MS) return;
      if (pending) { quiet = timer(check, WARM_QUIET_MS); return; }
      if (!this.modelCurrent(7)) { again += 1; run(steps.length - 1); }
    };
    const off = this.live && typeof this.live.onChange === 'function' ? this.live.onChange(() => {
      if (Date.now() > until || again >= WARM_AGAIN || this.warmed === 'waiting' || this.unloaded) return;
      if (quiet) clear(quiet);
      quiet = timer(check, WARM_QUIET_MS);
    }) : null;
    if (typeof off === 'function') this.register(() => { off(); if (quiet) clear(quiet); });
    /* every note's metadata first: a model built before Obsidian has read them is out of date at once. Obsidian says
       'resolved' when its queue empties, but that may come before this asks: the count is looked at every second too */
    const mc = this.app.metadataCache;
    const busy = () => !!(mc && mc.inProgressTaskCount > 0);
    if (busy()) {
      let ref = null, poll = null, started = false;
      const go = () => {
        if (started || busy()) return;
        started = true;
        if (ref && typeof mc.offref === 'function') mc.offref(ref);
        if (poll) clear(poll);
        if (!this.unloaded && this.warmed === 'waiting') run(0);
      };
      if (typeof mc.on === 'function') { ref = mc.on('resolved', go); this.registerEvent(ref); }
      /* never forever: after WARM_WAIT_MS it starts anyway (the model is then built again if the vault moves) */
      const giveUp = Date.now() + WARM_WAIT_MS;
      const every = () => {
        poll = null;
        if (started || this.unloaded) return;
        if (Date.now() > giveUp) { started = true; if (ref && typeof mc.offref === 'function') mc.offref(ref); if (this.warmed === 'waiting') run(0); return; }
        go();
        if (!started) poll = timer(every, 1000);
      };
      poll = timer(every, 1000);
    } else run(0);
    return true;
  }

  /* Whether a Focus view is working out its draw now (the warm-up waits for it rather than doing the same work twice). */
  drawing() {
    const ws = this.app.workspace;
    const leaves = ws && typeof ws.getLeavesOfType === 'function' ? [...(ws.getLeavesOfType(VIEW_TYPE_FOCUS) || []), ...(ws.getLeavesOfType(VIEW_TYPE_INBOX) || [])] : [];
    return leaves.some((l) => l && l.view && l.view.inflight);
  }

  /* One pass over the vault (gather.vaultIndex), kept until a file is made, moved or deleted, a note's properties
     change, or the schema or the excluded folders do (2.16.0, ICOR-83). */
  vaultIndex() {
    const schema = this.schema || null;
    const s = this.settings;
    const key = JSON.stringify([this.live ? this.live.key('struct', 'meta') : NaN, s.excludeFolders, s.includeReadmes, s.includeSystemFiles]);
    const kept = this.indexKept;
    if (kept && this.live && kept.key === key && kept.schema === schema) return kept.idx;
    const idx = G.vaultIndex(this.app, schema, this.excluded());
    this.indexKept = { key, schema, idx };
    return idx;
  }

  /* A daily note's day, the kit's rule (the side's), else a note named YYYY-MM-DD in the daily notes folder. */
  dailyDateOf(path) {
    if (this.side && this.side.side && typeof this.side.side.dateOf === 'function') return this.side.side.dateOf(path);
    const f = this.app.vault.getAbstractFileByPath ? this.app.vault.getAbstractFileByPath(path) : null;
    if (!f || f.extension !== 'md' || !D.DAILY_NOTE_RE.test(f.basename)) return null;
    const folder = this.dailyFolder ? this.dailyFolder() : null;
    return folder && !f.path.startsWith(folder + '/') ? null : f.basename.slice(0, 10);
  }

  /* Everything a daily note's day depends on besides the note (the Daily notes and Templates settings are followed by
     the live index through their files in the settings folder). */
  dailyKey() {
    let folder = '';
    try { folder = (this.kit && this.dailyFolder()) || ''; } catch (e) { folder = ''; }
    return [folder, this.side && this.side.side ? 'kit' : 'name'].join('\n');
  }

  /* The Inbox folder, kept until a folder is made, moved or deleted or the schema changes (the live index asks on every
     event). */
  inboxFolderKept() {
    const schema = this.schema || null;
    const struct = this.live ? this.live.struct : NaN;
    const kept = this.inboxFolderMemo;
    if (kept && kept.struct === struct && kept.schema === schema) return kept.value;
    let value = null;
    try { value = this.inboxFolder(); } catch (e) { value = null; }
    this.inboxFolderMemo = { struct, schema, value };
    return value;
  }

  /* The areas of life (Key Elements) as the last compute found them. */
  lifeAreas() { return this.areas || []; }

  /* The drifting My Life items as the last compute found them (2.10.0). */
  driftItems() { return this.drift || []; }

  /* Whether ICOR Planner and ICOR Agents answer (their api, by plugin id and version): features hide without them. */
  hasPlanner() { const p = Suite.apiOf(this.app, 'planner', this.without); return !!(p && p.open); }
  hasChat() { const c = Suite.apiOf(this.app, 'chat', this.without); return !!(c && c.openWith); }

  /* The last line with words of a note, without its properties (the detail pane's "Last line"). */
  async lastLineOf(path) {
    const f = path && this.app.vault.getAbstractFileByPath ? this.app.vault.getAbstractFileByPath(path) : null;
    if (!f || f.extension !== 'md') return null;
    try { return B.lastLineOfText(await this.readText(f)); } catch (e) { return null; }
  }

  /* Pause a started project (the detail pane's P, 2.5.0): its status becomes "paused", with Undo in the notice.
     Only when the member asks; Focus writes nothing else. */
  pauseProject(path) { return this.setProjectStatus(path, S.PROJECT_STATUS.paused); }

  /* A project's status, picked in Context (3.0.2) or paused with P: written to the project note, with Undo in the
     notice. The project is the member's note, so Focus writes it the way Pause always did. */
  async setProjectStatus(path, status) {
    const f = path && this.app.vault.getAbstractFileByPath ? this.app.vault.getAbstractFileByPath(path) : null;
    if (!f || !this.app.fileManager || typeof this.app.fileManager.processFrontMatter !== 'function') return false;
    if (!Object.values(S.PROJECT_STATUS).includes(status)) return false;
    let before = null;
    await this.app.fileManager.processFrontMatter(f, (fm) => { before = fm.status == null ? null : fm.status; fm.status = status; });
    const frag = document.createDocumentFragment();
    const wrap = frag.createSpan ? frag.createSpan('ifocus-toast') : document.createElement('span');
    if (!frag.createSpan) frag.appendChild(wrap);
    const said = status === S.PROJECT_STATUS.paused ? `Paused ${this.displayNameOf(path)}. ` : `${this.displayNameOf(path)} is ${S.PROJECT_STATUS_LABEL[status]} now. `;
    wrap.createSpan({ text: said });
    const undo = wrap.createEl('a', { cls: 'ifocus-toast-undo', text: 'Undo' });
    const notice = new Notice(frag, 6000);
    undo.addEventListener('click', async () => {
      await this.app.fileManager.processFrontMatter(f, (fm) => { if (before == null) delete fm.status; else fm.status = before; });
      if (notice && notice.hide) notice.hide();
      this.refreshViews(true);
    });
    this.refreshViews(true);
    return true;
  }

  /* The project Status picker (3.0.2): Draft, Started, Paused, Finished, Dropped, the current one ticked, beside `at`
     (an element or { x, y }). */
  pickProjectStatus(path, current, at) {
    const menu = new Menu();
    for (const st of Object.values(S.PROJECT_STATUS)) {
      menu.addItem((mi) => mi.setTitle(S.PROJECT_STATUS_LABEL[st]).setIcon(PROJECT_STATUS_ICON[st] || 'circle').setChecked(st === current)
        .onClick(() => { if (st !== current) void this.setProjectStatus(path, st); }));
    }
    const pos = anchorOf(at);
    menu.showAtPosition(pos);
    return true;
  }

  /* A task as ICOR Planner has it (its api.task, 2.0.3 on): its days, its project and `editable` ({ status, due, plan,
     link }: what may change), or null with no Planner (or an older one), so the rows show their value and offer
     nothing (3.0.2). */
  plannerTask(path) {
    const planner = Suite.apiOf(this.app, 'planner', this.without);
    if (!planner || !planner.task || !planner.editTask || !path) return null;
    const t = Suite.call(planner, 'task', path);
    return t && t.editable && typeof t.editable === 'object' ? t : null;
  }

  /* The Planner's own picker for one field of a task, beside `at` (3.0.2). False, with a calm notice, without it. */
  editTask(path, field, at) {
    const planner = Suite.apiOf(this.app, 'planner', this.without);
    if (!planner || !planner.editTask) { new Notice('Turn on ICOR Planner to change this task.'); return false; }
    return Suite.call(planner, 'editTask', path, field, at && typeof at.getBoundingClientRect === 'function' ? at : anchorOf(at)) === true;
  }

  async gatherToday(model, aiWork) {
    const suite = Suite.suiteOf(this.app, this.without);
    /* the Planner's projects as the compute just before asked them (2.16.0): the same Planner, else asked again */
    const asked = this.lastPlannerProjects && suite.planner && this.lastPlannerProjects.planner === suite.planner.raw ? this.lastPlannerProjects.value : undefined;
    return G.gatherToday({
      app: this.app, schema: this.schema || null, suite, now: new Date(),
      model, aiWork, readText: (f) => this.readText(f), excluded: this.excluded(), dailyFolder: this.dailyFolder(),
      inboxPage: (now) => this.inboxPage(now),
      core: Core.missingCore(this.app, this.without),
      vaultIndex: () => this.vaultIndex(), plannerProjects: asked, leadName: () => this.leadName(),
    });
  }

  /* The lead bot's name ("Holista"), or null. 2.16.0: from the live index's bots, by path. */
  leadName() {
    if (!this.live) return G.leadBotName(this.app, this.schema || null);
    const bots = this.live.filesOf(this.schema || null, S.T.bot).sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
    return G.leadBotName(this.app, this.schema || null, bots);
  }

  /* A core plugin the member asked to turn on (they clicked "Turn it on" on Today), or Community plugins. */
  async turnOnCore(line) {
    if (!line) return false;
    if (line.action === 'settings') return Core.openCommunityPlugins(this.app);
    if (line.action !== 'enable' && line.action !== 'reload') return false;
    const on = line.action === 'reload' ? await Core.reloadCore(this.app, line.id) : await Core.enableCore(this.app, line.id);
    if (on) new Notice(`${line.name} is on.`);
    else { new Notice(`${line.name} could not be turned on here. Turn it on in Settings, Community plugins.`); Core.openCommunityPlugins(this.app); }
    (window.setTimeout ? window.setTimeout.bind(window) : setTimeout)(() => this.refreshViews(true), 400);
    return on;
  }

  /* THE DAY ROLLS OVER AT LOCAL MIDNIGHT (2.2.6, R3-43), the way ICOR Planner 1.6.4 does it: a check every
     minute (registerInterval; a sleeping computer misses a timer set for midnight), when the window gets the focus
     back or wakes, and when ICOR Planner says the day changed (`icor-planner:changed` with kinds ["day"]). Focus
     needs none of them but the minute check: with the Planner off, the event simply never comes. */
  watchDay() {
    const check = () => { this.checkDay(); };
    this.registerInterval(window.setInterval(check, 60000));
    this.registerDomEvent(window, 'focus', check);
    this.registerDomEvent(document, 'visibilitychange', () => { if (!document.hidden) check(); });
    this.registerEvent(this.app.workspace.on('icor-planner:changed', (detail) => {
      if (detail && Array.isArray(detail.kinds) && detail.kinds.includes('day')) check();
    }));
  }

  /* When the local day is not the one Focus last drew: every Focus view (Today, Map, List) reads the vault again
     and draws again, the date line, today, this week, the headline and what needs you. The day comes from the
     clock everything else reads (Date). True when it moved on. `now` is for a test's clock. */
  checkDay(now) {
    const today = D.todayKey(now);
    if (!this.dayShown) { this.dayShown = today; return false; }
    if (today === this.dayShown) return false;
    this.dayShown = today;
    /* 2.16.0 (review): the Inbox number reads the days before today, so a new day moves it (the navigation's count too) */
    this.inboxMoved();
    this.refreshViews(true);
    if (this.side) this.side.refresh();
    return true;
  }

  refreshViews(force) {
    const ws = this.app.workspace;
    for (const leaf of [...ws.getLeavesOfType(VIEW_TYPE_FOCUS), ...(ws.getLeavesOfType(VIEW_TYPE_INBOX) || [])]) {
      if (!(leaf.view instanceof FocusView)) continue;
      if (force || leaf.view.isVisible()) leaf.view.refresh();
      else leaf.view.dirty = true;
    }
  }

  /* Write the ranked model to the machine layer (GL-1008): the adapter only,
   * `exists` then `mkdir`, only this plugin's own subfolder, regenerated and
   * never a source; a failed write is logged and swallowed. */
  async writeAttention(model, now, asked) {
    const adapter = this.app.vault && this.app.vault.adapter;
    if (!adapter) return;
    try {
      for (const dir of [A.META_DIR, A.ATTENTION_DIR]) {
        const p = normalizePath(dir);
        if (!(await adapter.exists(p))) await adapter.mkdir(p);
      }
      /* 2.16.0: the Planner's projects as compute asked them; asked here only when called on its own */
      const projects = asked !== undefined ? asked : Suite.call(Suite.apiOf(this.app, 'planner', this.without), 'projects', { status: 'all' });
      const projectStats = new Map(Array.isArray(projects) ? projects.map((p) => [p.path, p]) : []);
      const payload = A.attentionPayload(model, Object.assign({}, this.settings, { schema: this.schema || null }), now, { views: this.views || [], projectStats });
      this.lastPayload = payload;
      const sameAs = JSON.stringify(Object.assign({}, payload, { generated_at: null }));
      if (sameAs === this.lastAttention) return;
      await adapter.write(normalizePath(A.ATTENTION_PATH), JSON.stringify(payload, null, 2));
      this.lastAttention = sameAs;
    } catch (err) {
      console.warn(`ICOR Focus: could not write ${A.ATTENTION_PATH}`, err);
    }
  }

  topLevelFolders() {
    return this.app.vault.getRoot().children.filter((f) => f.children !== undefined).map((f) => f.name);
  }

  async adoptDefaults() {
    const names = new Set(this.topLevelFolders());
    const next = S.adoptExcludeFolders(this.settings.excludeFolders, (n) => names.has(n));
    if (next === this.settings.excludeFolders) return;
    this.settings.excludeFolders = next;
    await this.saveSettings();
    this.refreshViews();
  }

  pruneOpens() { A.pruneOpensLog(this.deviceOpens); }

  /* ---- the other plugins ---- */

  hasCommand(id) { return Suite.hasCommand(this.app, id); }

  runCommand(id) { return Suite.runCommand(this.app, id); }

  /* A project in the Planner's Projects view, on that project, when the Planner is there (its api.open: the
     contract's { view: 'projects', path }, with `project` beside it for a Planner before 1.5.1); else its note. */
  openProject(path) {
    const planner = Suite.apiOf(this.app, 'planner', this.without);
    if (planner && planner.open) return Suite.callAsync(planner, 'open', { view: 'projects', path, project: path });
    return UI.openPath(this.app, path);
  }

  async openWithAi(prompt, notes) {
    const chat = Suite.apiOf(this.app, 'chat', this.without);
    if (!chat || !chat.openWith) { new Notice('Turn on ICOR Agents to work on this with your AI.'); return false; }
    return Suite.callAsync(chat, 'openWith', { prompt, notes: notes || [] });
  }

  async newJournalEntry(prompt) {
    const journal = Suite.apiOf(this.app, 'journal', this.without);
    if (journal && journal.newEntry) return Suite.callAsync(journal, 'newEntry', { prompt });
    new Notice('Turn on ICOR Journal to write an entry from here.');
    return null;
  }

  /* The lesson on app.myicor.com when Connect gave its link, else ICOR Connect's myICOR dashboard. */
  openJourney(url) {
    if (typeof url === 'string' && /^https:\/\//.test(url)) { window.open(url); return true; }
    const connect = Suite.apiOf(this.app, 'connect', this.without);
    return connect && connect.open ? Suite.callAsync(connect, 'open', 'home') : null;
  }


  /* ---- the Inbox view (2.8.0, ICOR-67) ---- */

  /* The Inbox folder: a top-level "… Inbox" folder (ICOR Interface's rule), else the schema's Input folder. */
  inboxFolder() {
    const root = this.app.vault.getRoot ? this.app.vault.getRoot() : null;
    const tops = ((root && root.children) || []).filter((c) => c.children !== undefined).map((c) => c.name);
    const exists = (p) => !!(this.app.vault.getAbstractFileByPath && this.app.vault.getAbstractFileByPath(p));
    return Intake.inboxFolderOf(tops, S.inboxFoldersOf(this.schema || null, this.dailyFolder ? this.dailyFolder() : null, tops), exists);
  }

  /* Every file and folder under the Inbox folder: { inbox, files: [{ path, ext, ctime, mtime, frontmatter }], folders }. */
  inboxEntries() {
    const inbox = this.inboxFolder();
    if (!inbox) return { inbox: null, files: [], folders: [] };
    const files = [];
    const folders = [];
    const top = this.app.vault.getAbstractFileByPath ? this.app.vault.getAbstractFileByPath(inbox) : null;
    const walk = (f) => {
      for (const c of (f && f.children) || []) {
        if (c.children !== undefined) { if (!c.name.startsWith('.')) { folders.push(c.path); walk(c); } continue; }
        files.push({ path: c.path, ext: c.extension, ctime: c.stat ? c.stat.ctime : 0, mtime: c.stat ? c.stat.mtime : 0,
          frontmatter: c.extension === 'md' ? A.frontmatterOf(this.app, c) : null });
      }
    };
    if (top && top.children) walk(top);
    else {
      const all = typeof this.app.vault.getFiles === 'function' ? this.app.vault.getFiles() : this.app.vault.getMarkdownFiles();
      for (const c of all) if (c.path.startsWith(inbox + '/')) files.push({ path: c.path, ext: c.extension, ctime: c.stat ? c.stat.ctime : 0, mtime: c.stat ? c.stat.mtime : 0, frontmatter: c.extension === 'md' ? A.frontmatterOf(this.app, c) : null });
    }
    return { inbox, files, folders };
  }

  /* THE INBOX NUMBER (2.14.2, validation weeks 2 and 3, M1): one definition for Today's Inbox row, the Inbox view and
     the App navigation's Inbox row. Everything the Inbox view lists, from inboxPage(): the files waiting in the Inbox
     folder (minus Nothing to do), the lines of the daily notes before today not carried on (process.js's rule, minus
     Nothing to do), and the sources not read. → { files, lines, sources, total } (Intake.countsOf). */
  async inboxCounts(now = new Date()) {
    return Intake.countsOf(await this.inboxPage(now));
  }

  /* The count navItem hands the App navigation on every draw: the total inboxChanged() last worked out (it runs on
     every change to the vault and to the marks). Null until the first one is worked out (the row then says nothing
     for a moment, never a different number); asking starts it. */
  navInboxCount() {
    if (typeof this.lastInboxCount !== 'number') { this.inboxChanged().catch(() => {}); return null; }
    return this.lastInboxCount;
  }

  /* Something the Inbox number reads changed (a file, a mark): the kept page is let go and the number worked out
     again. Today and the Inbox view, drawn right after, take the same page (one gathering per change). */
  inboxMoved() {
    this.invalidateInbox();
    this.inboxChanged().catch(() => {});
  }

  invalidateInbox() { this.inboxGen = (this.inboxGen || 0) + 1; }

  /* Work the Inbox number out again; when it moved, tell the App navigation (the kit's nav contract). */
  async inboxChanged(now = new Date()) {
    /* the last one asked wins: an earlier one that finishes later is let go */
    const seq = this.inboxSeq = (this.inboxSeq || 0) + 1;
    let n = null;
    try { n = (await this.inboxCounts(now)).total; } catch (e) {
      /* never left blank (every draw would ask again): the files waiting, which need no reading */
      if (typeof this.lastInboxCount === 'number') return;
      try { const en = this.inboxEntries(); n = Intake.waitingCount({ inbox: en.inbox, files: en.files, skipped: this.settings.inboxSkipped || {} }); } catch (e2) { n = 0; }
    }
    if (seq !== this.inboxSeq && typeof this.lastInboxCount === 'number') return;
    if (n === this.lastInboxCount) return;
    this.lastInboxCount = n;
    try { if (typeof IcorKit.navChanged === 'function') IcorKit.navChanged(this.app, (this.manifest && this.manifest.id) || 'icor-for-life-focus'); } catch (e) { /* the navigation redraws on its own */ }
  }

  /* Whether the note a daily note's link points to was made from that daily note (2.14.2): its `from` or
     `linked_note` is the daily note, the daily note's `processed_into` lists it, or ICOR Objects' own record of what it
     made says so. → (dailyFile) => (target) => boolean. */
  madeFromOf(daily) {
    const app = this.app;
    const mc = app.metadataCache;
    const dest = (t, from) => (mc && typeof mc.getFirstLinkpathDest === 'function' ? mc.getFirstLinkpathDest(String(t).split('#')[0].trim(), from) : null);
    const targetsOf = (v) => (Array.isArray(v) ? v : [v]).filter((x) => typeof x === 'string')
      .map((x) => { const m = /\[\[([^\]|#]+)/.exec(x); return (m ? m[1] : x).trim(); }).filter(Boolean);
    const dailyFm = A.frontmatterOf(app, daily) || {};
    const processed = new Set(targetsOf(dailyFm.processed_into).map((t) => { const f = dest(t, daily.path); return f ? f.path : null; }).filter(Boolean));
    const objects = app.plugins && app.plugins.plugins ? app.plugins.plugins['icor-for-life-objects'] : null;
    const inline = objects && objects.inline && typeof objects.inline.madeFrom === 'function' ? objects.inline : null;
    return (target) => {
      const f = dest(target, daily.path);
      if (!f || f.path === daily.path) return false;
      if (processed.has(f.path)) return true;
      const fm = A.frontmatterOf(app, f) || {};
      for (const key of ['from', 'linked_note']) {
        for (const t of targetsOf(fm[key])) { const g = dest(t, f.path); if (g && g.path === daily.path) return true; }
      }
      if (inline) { try { if (inline.madeFrom(f, daily.path)) return true; } catch (e) { /* Objects changed: not known */ } }
      return false;
    };
  }

  /* The sources not read yet, newest first (gather.js; 2.14.2: never a template or another system file). */
  unreadSources(now = new Date()) {
    const schema = this.schema || null;
    if (!this.live) return G.unreadSources(this.app, schema, now);
    /* 2.16.0 (ICOR-83): the notes of type source from the live index, kept until a file is made, moved or deleted or a
       note's properties change (`consumed` is one), a source without a birth time is written (its time), and for the
       day (their age) */
    const key = `${this.live.key('struct', 'meta', 'inbox')}|${D.todayKey(now)}`;
    const kept = this.unreadKept;
    if (kept && kept.key === key && kept.schema === schema) return kept.value;
    const value = G.unreadSources(this.app, schema, now, this.live.filesOf(schema, S.T.source));
    this.unreadKept = { key, schema, value };
    return value;
  }

  /* The daily notes by their day: the side's rule (the kit's daily notes), else a note named YYYY-MM-DD. */
  dailyFilesByDay() {
    if (this.live) { try { return this.live.dailyByDay(this.dailyFolder ? this.dailyFolder() : null); } catch (e) { /* below */ } }
    if (this.side && this.side.side && typeof this.side.dailyByDay === 'function') { try { return this.side.dailyByDay(); } catch (e) { /* below */ } }
    const folder = this.dailyFolder ? this.dailyFolder() : null;
    const out = new Map();
    for (const f of this.app.vault.getMarkdownFiles()) {
      if (folder && !f.path.startsWith(folder + '/')) continue;
      if (D.DAILY_NOTE_RE.test(f.basename)) pickDaily(out, f.basename.slice(0, 10), f);
    }
    return out;
  }

  /* What the Inbox view draws: the file groups, the daily notes' open lines, the sources to read. The one gatherer of
     the Inbox: Today, the view and the navigation count from it (inboxCounts). */
  inboxPage(now = new Date()) {
    const day = D.todayKey(now);
    /* 2.16.0 (ICOR-83): kept until something the page reads moves (the live index: a file made, moved or deleted, a
       note's properties, a daily note before today, a file in the Inbox), a mark is set (invalidateInbox), or the day */
    const gen = `${this.inboxGen || 0}|${this.live ? this.live.key('struct', 'meta', 'pastDaily', 'inbox') : NaN}|${this.schema ? 's' : 'n'}`;
    const c = this.inboxCache;
    if (c && c.gen === gen && c.day === day && c.schema === (this.schema || null)) return c.page;
    const page = this.gatherInbox(now);
    this.inboxCache = { gen, day, page, schema: this.schema || null };
    page.catch(() => { if (this.inboxCache && this.inboxCache.page === page) this.inboxCache = null; });
    return page;
  }

  async gatherInbox(now) {
    const e = this.inboxEntries();
    const today = D.todayKey(now);
    this.settings.inboxSkipped = Intake.pruneSetAside(this.settings.inboxSkipped, (p) => !!this.app.vault.getAbstractFileByPath(p), today);
    const g = Intake.inboxGroups({ inbox: e.inbox, files: e.files, folders: e.folders, skipped: this.settings.inboxSkipped, now,
      isHandwriting: (fm) => !!fm && S.isKindOf(this.schema || null, S.typeOfNote(fm), 'handwriting') });
    /* the daily side's To process, for the note of today: yesterday's lines, then the 14 days before */
    const byDay = this.dailyFilesByDay();
    const texts = new Map();
    const yesterday = P.dayBefore(today);
    for (let n = 0; n <= (this.historyDays || P.EARLIER_DAYS); n++) {
      const d = D.addDaysKey(yesterday, -n);
      const f = byDay.get(d);
      if (f) { try { texts.set(d, await this.readText(f)); } catch (err) { /* unreadable */ } }
    }
    const plan = P.processPlan({ flaggedOnly: !!this.settings.flaggedOnly && !this.showLegacyTags, date: today, today, earlierDays: this.historyDays || P.EARLIER_DAYS, notes: (d) => (texts.has(d) ? texts.get(d) : null), skipped: this.settings.processSkipped || {},
      tags: this.showLegacyTags ? new Set([...P.carryTagsOf(this.schema || null)].filter((t) => !['task', 'note', 'source'].includes(t))) : P.carryTagsOf(this.schema || null), madeFrom: (d) => (byDay.get(d) ? this.madeFromOf(byDay.get(d)) : null) });
    const sources = this.unreadSources(now);
    /* 2.16.0 (review): every daily note of some days, two of one day included (Today's row hands them all to the AI) */
    const folder = this.dailyFolder ? this.dailyFolder() : null;
    const dailyInRange = this.live ? (from, to) => this.live.dailyBetween(from, to, folder) : null;
    return { inbox: e.inbox, groups: g.groups, waitingCount: g.waitingCount, setAsideCount: g.setAsideCount, lines: plan.lines.concat(plan.earlier), context: plan.context || [], dailyFiles: byDay, dailyInRange, sources };
  }

  /* 2.14.1's name for inboxPage. */
  gatherInboxPage(now) { return this.inboxPage(now); }

  /* Open the Inbox view: the one already open, else a new tab (or the tab asked for). */
  async openInbox(newTab) {
    const ws = this.app.workspace;
    let leaf = !newTab ? ws.getLeavesOfType(VIEW_TYPE_INBOX)[0] : null;
    const made = !leaf;
    if (made) {
      leaf = ws.getLeaf('tab');
      await leaf.setViewState({ type: VIEW_TYPE_INBOX, active: true });
    } else if (typeof leaf.loadIfDeferred === 'function') await leaf.loadIfDeferred();
    await ws.revealLeaf(leaf);
    ws.setActiveLeaf(leaf, { focus: true });
    if (leaf.view instanceof FocusInboxView) {
      /* a new view draws itself as it opens; an open one only when something changed while it was hidden */
      if (!made && leaf.view.dirty) leaf.view.refresh();
      leaf.view.contentEl.focus();
    }
    return leaf;
  }

  /* A daily note at a line, the cursor at its end (the side's Open at line). */
  async openAtLine(path, line, ev) {
    if (this.side && typeof this.side.openAt === 'function') return this.side.openAt(path, line, ev);
    const f = path ? this.app.vault.getAbstractFileByPath(path) : null;
    if (!f) return null;
    const leaf = this.app.workspace.getLeaf(false);
    return leaf.openFile(f, { active: true, eState: { line } });
  }

  /* A note open in front, then a command that acts on the note in front (Ink's process, Objects' change type, Move). */
  async runOn(path, commandId) {
    const f = path ? this.app.vault.getAbstractFileByPath(path) : null;
    if (!f) return false;
    const leaf = this.app.workspace.getLeaf(false);
    await leaf.openFile(f, { active: true });
    this.app.workspace.setActiveLeaf(leaf, { focus: true });
    return this.runCommand(commandId);
  }

  async setAsideFile(path) {
    this.settings.inboxSkipped = Intake.setAside(this.settings.inboxSkipped, path, D.todayKey());
    await this.saveSettings();
    this.inboxMoved();
    this.refreshViews(true);
  }

  /* Delete from the Inbox (3.0.3, Tom 9 Dec: "the option to directly delete notes there too, so accidentally created
     notes/canvases can get deleted"): the file goes to the vault's own trash folder, `.trash` (Obsidian's own, hidden,
     never synced), so Undo can put it back. Returns where it went, or null when it could not be moved. */
  async trashInboxFile(path) {
    const f = this.app.vault.getAbstractFileByPath(path);
    const adapter = this.app.vault.adapter;
    if (!f || !adapter || typeof adapter.rename !== 'function') return null;
    if (!(await adapter.exists('.trash'))) await adapter.mkdir('.trash');
    const slash = path.lastIndexOf('/');
    const name = path.slice(slash + 1);
    const dot = name.lastIndexOf('.');
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const ext = dot > 0 ? name.slice(dot) : '';
    let to = `.trash/${name}`;
    for (let n = 2; await adapter.exists(to); n++) to = `.trash/${stem} ${n}${ext}`;
    await adapter.rename(path, to);
    this.inboxMoved();
    this.refreshViews(true);
    return to;
  }

  /* Undo of a delete: back to where it was, unless something new took that place. */
  async restoreInboxFile(from, path) {
    const adapter = this.app.vault.adapter;
    if (!(await adapter.exists(from)) || (await adapter.exists(path))) return false;
    await adapter.rename(from, path);
    this.inboxMoved();
    this.refreshViews(true);
    return true;
  }

  async bringBackFile(path) {
    this.settings.inboxSkipped = Intake.bringBack(this.settings.inboxSkipped, path);
    await this.saveSettings();
    this.inboxMoved();
    this.refreshViews(true);
  }

  // The pending link belongs to this vault on this device. Store the destination
  // and a digest of the original line, never a second copy of the capture.
  async pendingKey(key) {
    if (!this.app.saveLocalStorage || !this.app.loadLocalStorage || !globalThis.crypto?.subtle) return null;
    const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
    return 'icor-focus-pending-' + Array.from(new Uint8Array(digest), (n) => n.toString(16).padStart(2, '0')).join('');
  }

  rememberLink(key, record) {
    if (!key) return;
    try { this.app.saveLocalStorage(key, record); }
    catch (e) { if (record) new Notice('Keep this tab open until the link is saved. Retry information could not be stored.'); }
  }

  async carryLine(path, line, text, tag) {
    const { vault } = this.app;
    const file = path && vault.getAbstractFileByPath(path);
    if (!file || !['task', 'note', 'source'].includes(tag)) return;
    if (!this.carries) this.carries = new Map();
    const key = JSON.stringify([path, line, text]);
    const state = this.carries.get(key) || {};
    if (state.busy) return;
    state.busy = true;
    this.carries.set(key, state);
    let linked = false;
    let pending = null;
    try {
      pending = await this.pendingKey(key);
      const record = pending ? this.app.loadLocalStorage(pending) : null;
      if (!state.path && record?.path && typeof record.path === 'string') {
        state.path = record.path;
        state.tag = record.tag;
      }
      if (state.path && state.tag !== tag) {
        new Notice('This line already has a saved ' + state.tag + '. Finish linking it first.');
        return;
      }
      const match = (raw) => raw != null && raw.trim() === text;
      const raw = (await vault.read(file)).split('\n')[line];
      if (!match(raw)) { new Notice('This line moved or changed. Open the original before continuing.'); return; }
      if (!state.path) {
        const task = tag === 'task';
        const api = Suite.apiOf(this.app, task ? 'planner' : 'objects', this.without);
        if (!api || !(task ? api.addTask : api.createObject)) {
          new Notice(task ? 'Enable ICOR Planner to create a task.' : 'Enable ICOR Objects to file this line.');
          return;
        }
        const title = P.wordsOf(raw).replace(/\s+#(?:task|note|source)$/i, '');
        if (task) {
          const result = await api.addTask({ title, linkedNote: path });
          state.path = result && result.path;
        } else {
          state.path = await api.createObject(tag, { title: title.slice(0, 100), body: raw.trimEnd(), links: { from: [path] } });
        }
        if (!state.path) throw new Error('No destination');
        state.tag = tag;
        this.rememberLink(pending, { path: state.path, tag });
      }
      const target = vault.getAbstractFileByPath(state.path);
      if (!target || target === file) throw new Error('Destination unavailable');
      const name = this.app.metadataCache.fileToLinktext(target, path, true);
      if (!name || /[\[\]\n\r|#^]/.test(name)) throw new Error('Unsafe link');
      await vault.process(file, (data) => {
        const lines = data.split('\n');
        if (lines[line] !== raw || vault.getAbstractFileByPath(state.path) !== target) return data;
        lines[line] = raw.replace(/\r?$/, (end) => ' ↗ [[' + name + ']]' + end);
        linked = true;
        return lines.join('\n');
      });
    } catch (e) {
      linked = false;
      if (!state.path) new Notice('Could not confirm a save. Check the destination before trying again.');
    } finally {
      state.busy = false;
      if (linked) this.rememberLink(pending, null);
      if (linked || !state.path) this.carries.delete(key);
      if (state.path) {
        const fragment = createFragment();
        fragment.append(linked ? 'Linked. ' : 'Saved without a link. Check the original line. ');
        const button = fragment.createEl('button', { text: 'Open ' + state.path.split('/').pop().replace(/\.md$/, '') });
        const message = new Notice(fragment, linked ? 8000 : 0);
        button.addEventListener('click', () => {
          if (vault.getAbstractFileByPath(state.path)) this.app.workspace.openLinkText(state.path, path, true);
          else new Notice('The saved destination has moved or been deleted.');
        });
        if (!linked) {
          const retry = button.parentElement?.createEl('button', { text: 'Retry link' });
          retry?.addEventListener('click', () => { message.hide(); this.carryLine(path, line, text, state.tag); });
          const dismiss = button.parentElement?.createEl('button', { text: 'Forget pending link' });
          dismiss?.addEventListener('click', () => {
            this.rememberLink(pending, null);
            this.carries.delete(key);
            message.hide();
            new Notice('The destination still exists. Check it before creating another.');
          });
        }
      }
      this.inboxMoved();
      this.refreshViews(true);
      if (this.side) this.side.refresh();
    }
  }

  /* Whether ICOR Planner can add a task for Focus (its api.addTask, 1.1.0 on). */
  canAddTask() { const p = Suite.apiOf(this.app, 'planner', this.without); return !!(p && p.addTask); }

  /* A project's next task, typed in Context (2.9.0, P1.2): the Planner's api.addTask, linked to the project; Focus draws
     again once the Planner knows it, so the project leaves "Projects without a next task". Resolves to { path } or null. */
  async addNextTask(projectPath, title) {
    const planner = Suite.apiOf(this.app, 'planner', this.without);
    const words = String(title || '').replace(/\s+/g, ' ').trim();
    if (!planner || !planner.addTask || !words || !projectPath) return null;
    const res = await Suite.callAsync(planner, 'addTask', { title: words, linkedNote: projectPath });
    if (!res) { new Notice('The task could not be added. Is ICOR Planner on?'); return null; }
    this.refreshViews(true);
    (window.setTimeout ? window.setTimeout.bind(window) : setTimeout)(() => this.refreshViews(true), 1200);
    return res;
  }

  /* A daily line's Nothing to do: the daily side's own mark, so the side and the Inbox view agree. */
  async setAsideLine(day, text) {
    this.settings.processSkipped = P.pruneSkipped(P.skip(this.settings.processSkipped, day, text), D.todayKey());
    await this.saveSettings();
    this.inboxMoved();
    this.refreshViews(true);
    if (this.side) this.side.refresh();
  }

  async bringBackLine(day, text) {
    this.settings.processSkipped = P.unskip(this.settings.processSkipped, day, text);
    await this.saveSettings();
    this.inboxMoved();
    this.refreshViews(true);
    if (this.side) this.side.refresh();
  }

  /* The reading queue (the side's rule: the sources' Base on "Reading queue", else the Base, else the List). */
  openReadingQueue() {
    if (this.side && typeof this.side.openReadingQueue === 'function') return this.side.openReadingQueue();
    return this.openFocus('list');
  }

  /* A notice with Undo, the way Pause does it. */
  undoNotice(text, undo) {
    const frag = document.createDocumentFragment();
    const wrap = frag.createSpan ? frag.createSpan('ifocus-toast') : document.createElement('span');
    if (!frag.createSpan) frag.appendChild(wrap);
    wrap.createSpan({ text: `${text} ` });
    const a = wrap.createEl('a', { cls: 'ifocus-toast-undo', text: 'Undo' });
    const notice = new Notice(frag, 6000);
    a.addEventListener('click', async () => { await undo(); if (notice && notice.hide) notice.hide(); });
    return notice;
  }

  /* ---- opening ---- */

  withView(fn) {
    const leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE_FOCUS)[0];
    if (leaf && leaf.view instanceof FocusView) return fn(leaf.view);
    return this.openFocus('list').then(() => {
      const l = this.app.workspace.getLeavesOfType(VIEW_TYPE_FOCUS)[0];
      if (l && l.view instanceof FocusView) fn(l.view);
    });
  }

  /* Open Focus on a view (today, map or list; the last one when left out),
   * with a saved view (its id, name or 1 to 9) applied, or on a span of days: { from, to } as ISO dates (2.14.5,
   * ICOR Planner's "Where the week went"). The span is not saved: the member's range stays as it was, and any other
   * open of Focus, or the range control, goes back to it. */
  async openFocus(view, savedView) {
    const tab = TABS.some((t) => t.id === view) ? view : (this.settings.view || 'today');
    this.span = V.spanArg(savedView);
    if (savedView != null && !this.span) {
      const v = this.views.find((x) => x.id === savedView || x.name === savedView) || V.viewForKey(this.views, savedView);
      if (v) { this.settings.filters = V.normaliseFilters(v.filters); this.settings.windowDays = this.settings.filters.range; }
    }
    this.settings.view = tab;
    /* 2.13.1 (flow qualification F05-Home): the view first, the settings written after it, not before */
    const saved = this.saveSettings();
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE_FOCUS);
    let leaf = existing[0];
    let made = false;
    if (!leaf) {
      leaf = this.app.workspace.getLeaf('tab');
      await leaf.setViewState({ type: VIEW_TYPE_FOCUS, active: true, state: { tab } });
      made = true;
    }
    this.app.workspace.revealLeaf(leaf);
    this.app.workspace.setActiveLeaf(leaf, { focus: true });
    if (leaf.view instanceof FocusView) {
      /* 2.16.0: a view made just now is already drawing this tab (its onOpen): wait for that draw, never a second one */
      const drawing = made && leaf.view.tab === tab && leaf.view.inflight;
      leaf.view.setTab(tab, true);
      if (drawing) await drawing; else await leaf.view.refresh();
      leaf.view.contentEl.focus();
    }
    await saved;
  }

  async loadSettings() {
    const saved = (await this.loadData()) || {};
    // Existing installations keep their queue until the owner opts in.
    this.settings = Object.assign({}, DEFAULT_SETTINGS, { flaggedOnly: !Object.keys(saved).length }, saved);
    if (!this.settings.opens) this.settings.opens = {};
    /* 1.x kept the range and "My Life + contacts" on their own */
    if (!saved.filters) {
      this.settings.filters = V.normaliseFilters({ range: this.settings.windowDays, myLife: this.settings.entitiesOnly === true });
    } else {
      this.settings.filters = V.normaliseFilters(saved.filters);
    }
    this.settings.windowDays = this.settings.filters.range;
    this.settings.views = Array.isArray(this.settings.views) ? V.normaliseViews({ views: this.settings.views }).views : null;
  }

  async saveSettings() { await this.saveData(this.settings); }

  saveDeviceOpens() { this.app.saveLocalStorage(OPENS_STORAGE_KEY, this.deviceOpens); }
}

/* The gates' surface: every pure function, by its name. */
const __test = Object.assign({},
  S, D, W, A, V, G, N, I, L,
  { MapPanel: M.MapPanel, nodeSubject: M.nodeSubject, areaSubject: M.areaSubject, areaCounts: M.areaCounts, segmentTone: M.segmentTone,
    driftSubject: M.driftSubject, radialModel: M.radialModel, circleStatus: M.circleStatus, dayBoxes: M.dayBoxes, signalSections: M.signalSections, isFutureDaily: M.isFutureDaily,
    SHAPE_KEY: M.SHAPE_KEY, SHAPES: M.SHAPES },
  { radial: RL, RadialMap: Radial.RadialMap },
  B,
  { glyphOfStatus: Glyphs.glyphOfStatus, GLYPHS: Glyphs.GLYPHS, footHints, primaryAction },
  { FocusContext: Context.FocusContext, partSpecs: Context.partSpecs, selectionDecision: Context.selectionDecision, kitStateOf: Context.kitStateOf,
    doActions: Context.doActions, propAction: Context.propAction, footKeys: Context.footKeys, drawSubject: Context.drawSubject,
    PART_FOCUS: Context.PART_FOCUS, PART_INBOX: Context.PART_INBOX, FocusInboxViewClass: FocusInboxView },
  Words,
  { CORE: Core.CORE, coreLine: Core.coreLine, missingCore: Core.missingCore, enableCore: Core.enableCore, reloadCore: Core.reloadCore, openCommunityPlugins: Core.openCommunityPlugins },
  { KIND_KEYS: Kinds.KIND_KEYS, kindOptions: Kinds.kindOptions, toggleKind: Kinds.toggleKind, kindButtonLabel: Kinds.kindButtonLabel, popoverLeft: Kinds.popoverLeft, pageTitle },
  { TodayPanel: T.TodayPanel, goalDayText: T.goalDayText, PROMPTS: T.PROMPTS, projectActions: T.projectActions, projectWhy: T.projectWhy },
  { openInMain: UI.openInMain, listKeyTarget: UI.listKeyTarget, buttonName: UI.buttonName, aiName: UI.aiName, aiButton: UI.aiButton, isTruncated: UI.isTruncated, actionRow: UI.actionRow, contextOf: List.contextOf, rowLabel: List.rowLabel, barsHeader: List.barsHeader, ListPanel: List.ListPanel },
  { IDS: Suite.IDS, METHODS: Suite.METHODS, apiOf: Suite.apiOf, suiteOf: Suite.suiteOf, call: Suite.call, hasCommand: Suite.hasCommand,
    runCommand: Suite.runCommand, isOn: Suite.isOn },
  { DEFAULT_SETTINGS, OPENS_STORAGE_KEY, FocusView, IcorFocusPlugin, VIEW_TYPE_FOCUS, TABS },
  P,
  { FocusSide: Side.FocusSide, LiveIndex },
  { intake: Intake },
  { navItem: Nav.navItem, INBOX_VIEW: Nav.INBOX_VIEW, HOME_VIEW: Nav.HOME_VIEW, FocusInboxView, VIEW_TYPE_INBOX, InboxPanel: InboxPanelMod.InboxPanel, INBOX_PROMPT: InboxPanelMod.INBOX_PROMPT },
  { SETTINGS_COPY: Settings.COPY, IcorFocusSettingTab: Settings.IcorFocusSettingTab, settingsSearchRows: Settings.searchRows },
  /* the ICOR kit this copy of Focus carries */
  { IcorKit });

IcorFocusPlugin.__test = __test;

module.exports = IcorFocusPlugin;
module.exports.anchorOf = anchorOf;
