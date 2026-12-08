/* FOCUS'S SETTINGS TAB (2.3.0), on the ICOR kit's settings page (kit 1.1.1),
 * the INKLINER way: a header (who this is), "Start here" with the one choice
 * that changes what the member sees (how far back), "What appears", and a
 * folded Advanced last: how attention is counted, then one "Reset" group whose
 * buttons ask in place. Every word a member reads is in COPY, so a gate holds
 * it to the rules: a subline of one line (at most 70 characters), an "i" of at
 * most 240, a lede of at most 60, and no jargon outside Advanced.
 *
 * Every setting keeps its key and its stored value (filters.range and
 * windowDays, excludeFolders, showLinks, includeSystemFiles, includeReadmes,
 * countFileEdits, cards, views): moving a row only changes where it shows.
 * Drawing goes through the kit and Obsidian's Setting, never through
 * `document` or `window`.
 *
 * OBSIDIAN'S SETTINGS SEARCH (2.3.2, ICOR kit 1.1.4). Obsidian 1.13 and newer
 * index a tab only from getSettingDefinitions() and draw it from there
 * (display() is not called then). The tab returns the kit's searchableSettings:
 * the page as one definition, then every row of the page (searchRows) under the
 * same name and subline, with Obsidian's control where it has one. Both the
 * page and a search result change a setting through setValue. */

'use strict';

/* global IcorKit: the ICOR kit, at the top of main.js */
const { PluginSettingTab, Setting, setIcon, setTooltip, FuzzySuggestModal, Menu, Platform, Scope, ItemView, Modal } = require('obsidian');
const V = require('./views');

const PLUGIN_ID = 'icor-for-life-focus';

/* Every word of the page. `adv` marks a row inside Advanced. */
const COPY = {
  head: { title: 'Focus', lede: 'See where your attention goes.' },
  start: { name: 'Start here' },
  range: {
    name: 'How far back',
    sub: 'Today, or today and the days before it.',
    info: 'The range menu on the map and the list changes the same setting.',
  },
  /* 2.9.0 (ICOR-71): the kit's one shared value for every ICOR plugin, drawn here too (IcorKit.contextSettingRow) */
  context: {
    name: 'Open the sidebar when I select something',
    sub: 'A click shows the item in Context, opening the sidebar if folded.',
    info: 'One setting for every ICOR plugin. Off, a selection shows in Context only while it is open; arrow keys never open it.',
  },
  appears: { name: 'What appears' },
  exclude: { name: 'Excluded folders', sub: 'Notes in these folders never show on the map or in the list.', stack: true },
  links: {
    name: 'Draw link lines',
    sub: 'Faint lines on the map between items that link.',
    info: 'A line joins two items that link to each other, and a task to its project.',
  },
  advanced: { sub: 'How attention is counted, and resets' },
  counted: { name: 'How attention is counted' },
  system: {
    name: 'Show the AI\'s files',
    sub: 'The AI\'s folder, the system folder and Planner\'s week notes.',
    info: 'Off, they stay out: the AI writes them, so they are not where your attention went. What the AI changed in your own notes always shows, marked "With AI" or "AI".',
    adv: true,
  },
  readme: { name: 'Include read-me pages', sub: 'Pages named README count like any other note.', adv: true },
  edits: {
    name: 'Count file edits',
    sub: 'Editing a note counts towards its score.',
    info: 'Twenty or more notes written within one minute (an install, an unzip) never count: they are dated by when they were made. Off, only mentions, backlinks, your opens and the AI\'s logged work count.',
    adv: true,
  },
  reset: { name: 'Reset' },
  hidden: { name: 'Hidden cards', sub: 'Bring back the cards you hid on Today.', button: 'Show all', ask: 'Show them all?', confirm: 'Show all', adv: true },
  order: { name: 'Card order', sub: 'The first order, the four that matter most open.', button: 'Reset', ask: 'Reset the order?', confirm: 'Reset', adv: true },
  views: {
    name: 'Saved views',
    sub: 'Replaces your saved views with the two Focus starts with.',
    info: 'They are "This week, my projects" and "Work with AI". A view you saved yourself is gone after this.',
    button: 'Reset', ask: 'Replace them?', confirm: 'Replace', adv: true,
  },
};

const LINKS = [
  { label: 'How it works', href: 'https://myicor.com/obsidian' },
  { label: 'What\'s new', href: 'https://github.com/myICOR/icor-for-life-focus/releases' },
];

/* Obsidian's classes, once (the kit imports nothing). A gate may hand the kit its own after loading. */
/* Scope too (2.6.0): the daily page's side pushes its keys as an Obsidian Scope while focus is in it; ItemView (2.9.0):
   Focus hosts the Context tab when ICOR Objects does not */
IcorKit.useObsidian({ Setting, Modal, setIcon, setTooltip, FuzzySuggestModal, Menu, Platform, Scope, ItemView });

/* A row's options for the kit: COPY without its own fields. */
const rowOf = (c) => ({ name: c.name, sub: c.sub, info: c.info, stack: c.stack });

/* How far back, as the page's choice and a search result's dropdown offer it. */
const rangeOptions = () => V.RANGES.map((r) => [String(r), V.RANGE_LABEL[r]]);

/* Every row the page shows, as Obsidian 1.13+'s settings search lists it: the
 * same name and subline, with the control Obsidian draws in a result where the
 * setting has a plain one (the folders are chips, the resets ask in place: both
 * stay on the page). */
function searchRows() {
  const row = (c, control, aliases) => Object.assign({ name: c.name, sub: c.sub }, aliases ? { aliases } : {}, control ? { control } : {});
  return [
    row(COPY.range, { type: 'dropdown', key: 'range', options: Object.fromEntries(rangeOptions()) }, ['range', 'days', 'today']),
    row(COPY.context, { type: 'toggle', key: 'contextAutoOpen' }, ['sidebar', 'context', 'details']),
    row(COPY.exclude, null, ['exclude', 'folders', 'hide']),
    row(COPY.system, { type: 'toggle', key: 'includeSystemFiles' }, ['AI', 'system']),
    row(COPY.readme, { type: 'toggle', key: 'includeReadmes' }, ['README']),
    row(COPY.edits, { type: 'toggle', key: 'countFileEdits' }, ['edits', 'score']),
    row(COPY.views, null, ['reset', 'views']),
  ];
}

class IcorFocusSettingTab extends PluginSettingTab {
  constructor(app, plugin) { super(app, plugin); this.plugin = plugin; }

  /* Obsidian 1.13 and newer: the page, and every setting beside it for the settings search. */
  getSettingDefinitions() {
    return IcorKit.searchableSettings(this, { name: COPY.head.title, draw: (el) => this.drawPage(el), rows: searchRows() });
  }

  getControlValue(key) {
    const s = this.plugin.settings;
    if (key === 'range') return String(s.filters.range);
    if (key === 'showLinks' || key === 'countFileEdits') return s[key] !== false;
    if (key === 'includeSystemFiles' || key === 'includeReadmes') return s[key] === true;
    if (key === 'contextAutoOpen') return IcorKit.contextAutoOpen(this.app);
    return undefined;
  }

  async setControlValue(key, value) {
    await this.setValue(key, value);
  }

  /* One setting changed, from the page or a search result: kept under the key it always had, saved, the views redrawn. */
  async setValue(key, v) {
    const p = this.plugin;
    const s = p.settings;
    if (key === 'contextAutoOpen') { IcorKit.setContextAutoOpen(this.app, v === true); return; }
    if (key === 'range') {
      /* a new range leaves a span of days another plugin opened the Map on (2.14.5), as the range control does */
      p.span = null;
      s.filters = V.normaliseFilters(Object.assign({}, s.filters, { range: Number(v) }));
      s.windowDays = s.filters.range;
    } else if (key === 'showLinks' || key === 'includeSystemFiles' || key === 'includeReadmes' || key === 'countFileEdits') {
      s[key] = v === true;
    } else return;
    await p.saveSettings();
    p.refreshViews(true);
  }

  /* Obsidian before 1.13: the page alone. */
  display() {
    this.containerEl.empty();
    this.drawPage(this.containerEl);
  }

  /* The page, into the tab (never emptying it: on Obsidian 1.13+ its own rows for the search are there too). */
  drawPage(containerEl) {
    const p = this.plugin;
    const s = p.settings;
    const save = async (refresh) => { await p.saveSettings(); if (refresh) p.refreshViews(true); };
    const page = IcorKit.settingsPage(containerEl, PLUGIN_ID);

    IcorKit.header(page, { ...COPY.head, icon: 'focus', place: 'var(--ik-place-control, var(--color-green))', version: p.manifest.version, links: LINKS });

    /* Start here: the one choice that changes what the member sees */
    const start = IcorKit.group(page, COPY.start);
    IcorKit.select(IcorKit.setRow(start.body, rowOf(COPY.range)), {
      label: COPY.range.name,
      options: rangeOptions(),
      value: String(s.filters.range),
      onChange: (v) => this.setValue('range', v),
    });
    /* the shared "Open the sidebar when I select something" (one value for every ICOR plugin, on by default) */
    IcorKit.contextSettingRow(start.body, this.app, (c, o) => IcorKit.toggleRow(c, { ...rowOf(COPY.context), value: o.value, onChange: o.onChange }));

    /* What appears on the map and in the list */
    const appears = IcorKit.group(page, COPY.appears);
    IcorKit.folderChips(IcorKit.setRow(appears.body, rowOf(COPY.exclude)), {
      app: this.app,
      values: Array.isArray(s.excludeFolders) ? s.excludeFolders : [],
      onChange: async (paths) => { s.excludeFolders = paths.slice(); await save(true); },
    });

    /* Advanced, folded and last: the scoring internals, then the resets */
    const adv = IcorKit.advanced(page, { pluginId: PLUGIN_ID, sub: COPY.advanced.sub });
    const counted = IcorKit.group(adv.body, COPY.counted);
    IcorKit.toggleRow(counted.body, { ...rowOf(COPY.system), value: s.includeSystemFiles === true, onChange: (v) => this.setValue('includeSystemFiles', v) });
    IcorKit.toggleRow(counted.body, { ...rowOf(COPY.readme), value: s.includeReadmes === true, onChange: (v) => this.setValue('includeReadmes', v) });
    IcorKit.toggleRow(counted.body, { ...rowOf(COPY.edits), value: s.countFileEdits !== false, onChange: (v) => this.setValue('countFileEdits', v) });

    const reset = IcorKit.group(adv.body, COPY.reset);
    const resetRow = (c, run) => {
      const row = IcorKit.setRow(reset.body, rowOf(c));
      row.addButton((b) => {
        b.setButtonText(c.button);
        b.buttonEl.className = 'ik-btn ik-btn--ghost ik-btn--sm';
        IcorKit.confirmInPlace(b.buttonEl, { ask: c.ask, confirm: c.confirm, run });
      });
      return row;
    };
    resetRow(COPY.views, async () => { await p.setViews(V.defaultViews()); });
  }
}

module.exports = { COPY, LINKS, PLUGIN_ID, IcorFocusSettingTab, searchRows };
