/* THE INBOX VIEW (2.8.0, ICOR-67): one page for everything waiting to be processed, drawn in Focus's dense row
 * language (Today's rows, the List's group heads): a 34px `.ik-group` head per group with its count, foldable; quiet
 * rows with the type badge (or the file's icon), the name, the kind and how long it has waited; an empty group says
 * so as an invitation. Select, then act: Context (2.9.0) shows the row's properties and actions, each with its key
 * (↵ open, F turn into an object, M move to a folder, P process, A ask the AI, X nothing to do, R the reading queue).
 * The data is intake.js's; the view (FocusInboxView) does the keys and the selection. */

'use strict';

const { setIcon } = require('obsidian');
const S = require('./schema');
const I = require('./intake');
const P = require('./process');
const UI = require('./ui');

/* The prompt "Process with Holista" puts in the chat, never sent by Focus. */
const INBOX_PROMPT = (name) => `Help me process [[${name}]] from my Inbox: say what it is and suggest where it goes (a project, a note, a source, a contact), then ask me before you change or move anything.`;

class InboxPanel {
  constructor(host, parent) {
    this.host = host;
    this.plugin = host.plugin;
    this.root = parent.createDiv('ifocus-today ifocus-inbox');
    this.folded = new Set();
    this.expanded = new Set();
  }

  destroy() {}

  render(data) {
    this.data = data;
    const root = this.root;
    root.empty();
    if (!data.inbox) {
      root.createDiv({ cls: 'ifocus-empty-line', text: 'This vault has no Inbox folder. Make a folder called "Inbox" and what lands in it waits here.' });
    }
    const counts = I.countsOf(data);
    this.empty(root, counts.files + ' waiting files · ' + counts.lines + ' earlier lines · ' + counts.sources + ' unread sources');
    for (const g of data.groups) this.fileGroup(root, g);
    this.linesGroup(root, data.lines);
    this.sourcesGroup(root, data.sources);
  }

  head(wrap, id, { title, count, icon, type }) {
    const folded = this.folded.has(id);
    const head = wrap.createEl('button', { cls: 'ik-group ifocus-group' });
    head.setAttr('aria-expanded', String(!folded));
    const caret = head.createSpan('ifocus-caret' + (folded ? ' is-folded' : ''));
    setIcon(caret, 'chevron-down');
    if (type) this.host.badge(head, type, 20);
    else { const i = head.createSpan('ifocus-group-icon'); setIcon(i, icon || 'folder'); }
    head.createSpan({ cls: 'ifocus-group-name', text: title });
    head.createSpan({ cls: 'ct', text: String(count) });
    head.addEventListener('click', () => { if (folded) this.folded.delete(id); else this.folded.add(id); this.redraw(); });
    return folded;
  }

  section(id, title) {
    const wrap = this.root.createDiv('ifocus-sec');
    wrap.dataset.section = id;
    return wrap;
  }

  list(wrap, label) {
    const list = wrap.createDiv('ifocus-rows');
    list.setAttr('role', 'listbox');
    UI.srName(list, label);
    return list;
  }

  empty(wrap, text) { wrap.createDiv({ cls: 'ifocus-empty-line ifocus-inbox-empty', text }); }

  more(wrap, id, n, text) {
    const b = wrap.createEl('button', { cls: 'ifocus-more', text: text || `${n} more` });
    b.addEventListener('click', () => { this.expanded.add(id); this.redraw(); });
  }

  /* ---- the files ---- */

  fileGroup(root, g) {
    const wrap = this.section(g.id);
    const folded = this.head(wrap, g.id, { title: g.title, count: g.items.length, icon: g.kind === 'handwriting' ? (S.iconOf(this.plugin.schema || null, 'handwriting') || g.icon) : g.icon });
    if (folded) return;
    if (!g.items.length) { this.empty(wrap, g.empty); return; }
    const list = this.list(wrap, `${g.title}, ${g.items.length}`);
    const all = this.expanded.has(g.id);
    const shown = all ? g.items : g.items.slice(0, I.GROUP_SHOWN);
    let sub = '';
    for (const it of shown) {
      if (it.sub !== sub) {
        sub = it.sub;
        if (sub) list.createDiv({ cls: 'ifocus-subhead', text: `${g.title} / ${sub.split('/').join(' / ')}` });
      }
      this.fileRow(list, it, g);
    }
    /* a sub-folder with nothing in it yet still shows, as a quiet sub-head, once every row is shown */
    if (shown.length === g.items.length) {
      const used = new Set(g.items.map((x) => x.sub));
      for (const sf of g.subs || []) if (!used.has(sf) && ![...used].some((u) => String(u).startsWith(sf + '/'))) list.createDiv({ cls: 'ifocus-subhead is-empty', text: `${g.title} / ${sf.split('/').join(' / ')} · empty` });
    }
    if (shown.length < g.items.length) this.more(wrap, g.id, g.items.length - shown.length);
  }

  fileRow(list, it, g) {
    const host = this.host;
    const el = list.createDiv('ifocus-drow ifocus-irow');
    const type = it.ext === 'md' ? host.typeOfPath(it.path) : null;
    if (type) host.badge(el, type, 20, null, it.path);
    else { const i = el.createSpan('ifocus-lead-icon'); setIcon(i, it.ext === 'md' ? 'file-text' : I.extIcon(it.ext)); }
    el.createSpan({ cls: 'ifocus-drow-title', text: it.ext === 'md' ? host.nameOf(it.path) : it.name });
    const meta = el.createSpan('ik-row__meta ifocus-meta');
    const kind = it.kindWord || (type ? S.labelOf(this.plugin.schema || null, type) : 'Note');
    meta.createSpan({ text: kind });
    meta.createSpan({ cls: 'ifocus-age', text: I.ageText(it.age) });
    host.addItem(el, this.fileSubject(it, g, type, kind));
  }

  fileSubject(it, g, type, kind) {
    const host = this.host;
    const plugin = this.plugin;
    const name = it.ext === 'md' ? host.nameOf(it.path) : it.name;
    const folder = it.path.slice(0, it.path.lastIndexOf('/'));
    const acts = [{ id: 'open', label: 'Open', icon: 'file-text', key: '↵', short: 'open', run: () => host.openNote(it.path) }];
    if (it.handwriting && host.hasCommand('icor-for-life-ink:process')) acts.push({ id: 'process', label: 'Process the handwriting', icon: 'pen-line', key: 'P', short: 'process', run: () => plugin.runOn(it.path, 'icor-for-life-ink:process') });
    else if (g.kind === 'scans' && host.hasCommand('icor-for-life-objects:new-object')) acts.push({ id: 'process', label: 'Process the scan', icon: 'scan-line', key: 'P', short: 'process', run: () => plugin.runOn(it.path, 'icor-for-life-objects:new-object') });
    if (it.ext === 'md' && host.hasCommand('icor-for-life-objects:change-type')) acts.push({ id: 'file', label: 'Turn into an object', icon: 'box', key: 'F', short: 'file it', run: () => plugin.runOn(it.path, 'icor-for-life-objects:change-type') });
    else if (it.ext !== 'md' && g.kind !== 'scans' && host.hasCommand('icor-for-life-objects:new-object')) acts.push({ id: 'file', label: 'File it as a new object', icon: 'box', key: 'F', short: 'file it', run: () => plugin.runOn(it.path, 'icor-for-life-objects:new-object') });
    if (host.hasCommand('file-explorer:move-file')) acts.push({ id: 'move', label: 'Move to a folder', icon: 'folder-input', key: 'M', short: 'move', run: () => plugin.runOn(it.path, 'file-explorer:move-file') });
    if (plugin.hasChat()) acts.push({ id: 'ai', label: `Process with ${host.leadName() || 'AI'}`, icon: 'sparkles', key: 'A', short: `ask ${host.leadName() || 'AI'}`, ai: true, run: () => host.openWithAi(INBOX_PROMPT(name), [it.path]) });
    acts.push({ id: 'skip', label: 'Nothing to do', icon: 'circle-slash', key: 'X', short: 'nothing to do', run: () => host.setAsideFile(it.path, name) });
    // 3.0.3: delete what was made by accident (an empty canvas, a stray note); to the vault's trash, with Undo
    acts.push({ id: 'delete', label: 'Delete', icon: 'trash-2', key: 'D', short: 'delete', run: () => host.deleteFile(it.path, name) });
    const props = [{ k: 'Kind', v: kind }, { k: 'Folder', v: folder }, { k: 'Waiting', v: it.age == null ? 'Not known' : (it.age === 0 ? 'Since today' : I.ageText(it.age)), num: true, empty: it.age == null }];
    const why = it.handwriting ? 'A page you wrote in ICOR Handwriting, not processed yet: read it into text and link it to what it is about.'
      : g.kind === 'scans' ? 'A scan waiting to be filed: make it a document or a source, linked to what it belongs to.'
        : `Waiting in ${g.kind === 'loose' ? 'the Inbox' : g.title}. File it where it belongs, or set it aside.`;
    return { id: `file:${it.path}`, type: type === null ? undefined : type, icon: type ? undefined : I.extIcon(it.ext), path: it.path, title: name,
      label: `${name}, ${kind}, ${I.ageText(it.age) || 'age not known'}`, kindLine: `${kind} · ${g.title}`, why, props,
      peek: it.ext === 'md' ? () => host.lastLineOf(it.path).then((t) => (t ? `Last line: “${t}”` : null)) : null, actions: acts };
  }

  /* ---- the daily notes' lines ---- */

  linesGroup(root, lines) {
    const id = 'inbox:daily';
    const wrap = this.section(id);
    const folded = this.head(wrap, id, { title: 'From your daily notes', count: lines.length, icon: 'quote' });
    if (folded) return;
    const days = (this.plugin.historyDays || P.EARLIER_DAYS) + 1;
    const flags = !!this.plugin.settings?.flaggedOnly;
    this.empty(wrap, flags && !this.plugin.showLegacyTags
      ? 'End a line with #review or leave an unchecked box to see it here from tomorrow. Previous ' + days + ' days.'
      : 'Reviewing open daily lines from the previous ' + days + ' days.');
    const mode = wrap.createEl('button', { cls: 'ifocus-more', text: flags ? 'Review all open lines instead' : 'Review only flags and open checkboxes' });
    mode.addEventListener('click', async () => {
      mode.disabled = true;
      this.plugin.settings.flaggedOnly = !flags;
      try { await this.plugin.saveSettings(); }
      catch { this.plugin.settings.flaggedOnly = flags; mode.disabled = false; this.empty(wrap, 'Could not save your review preference.'); return; }
      this.plugin.showLegacyTags = false;
      this.plugin.inboxMoved();
      this.plugin.side?.refresh();
      this.plugin.refreshViews(true);
    });
    const context = this.data.context || [];
    if (context.length) {
      const group = wrap.createEl('details', { cls: 'ifocus-daily-context' });
      group.createEl('summary', { text: 'On the day · ' + context.length + ' lines for context' });
      group.addEventListener('toggle', () => {
        if (!group.open || group.childElementCount > 1) return;
        let day = '';
        for (const l of context) {
          if (day !== l.day) { day = l.day; group.createEl('strong', { text: P.shortDay(day) }); }
          const line = group.createEl('button', { cls: 'ifocus-more', text: l.words });
          line.addEventListener('click', () => this.host.openLine(l));
        }
      });
    }
    const older = wrap.createEl('button', { cls: 'ifocus-more', text: 'Look back 30 more days' });
    older.addEventListener('click', () => {
      older.disabled = true;
      this.plugin.historyDays = days + 29;
      this.plugin.inboxMoved();
      this.plugin.refreshViews(true);
    });
    const tagged = wrap.createEl('button', { cls: 'ifocus-more', text: this.plugin.showLegacyTags ? 'Hide older tagged lines' : 'Review older tagged lines' });
    tagged.addEventListener('click', () => {
      this.plugin.showLegacyTags = !this.plugin.showLegacyTags;
      this.plugin.inboxMoved();
      this.plugin.refreshViews(true);
    });
    if (this.plugin.showLegacyTags) this.empty(wrap, 'Older versions could add #task, #note or #source without creating anything. Check for an existing destination before creating one.');
    if (!lines.length) return;
    const list = this.list(wrap, `From your daily notes, ${lines.length}`);
    const all = this.expanded.has(id);
    const shown = all ? lines : lines.slice(0, I.GROUP_SHOWN);
    for (const l of shown) {
      const el = list.createDiv('ifocus-drow ifocus-irow');
      const q = el.createSpan('ifocus-lead-icon');
      setIcon(q, 'quote');
      el.createSpan({ cls: 'ifocus-drow-title', text: l.words });
      const meta = el.createSpan('ik-row__meta ifocus-meta');
      meta.createSpan({ cls: 'ifocus-age', text: P.shortDay(l.day) });
      this.host.addItem(el, this.lineSubject(l));
    }
    if (shown.length < lines.length) this.more(wrap, id, lines.length - shown.length);
  }

  lineSubject(l) {
    const host = this.host;
    const file = host.data && host.data.dailyFiles ? host.data.dailyFiles.get(l.day) : null;
    const carry = (tag, label, key, icon) => ({ id: `carry-${tag}`, label, icon, key, short: label.toLowerCase(), run: () => host.carryLine(l, tag) });
    return { id: `line:${l.day}:${l.line}:${l.text}`, icon: 'quote', quote: true, title: l.words, label: `${l.words}, from ${P.shortDay(l.day)}`, kindLine: `Daily note · ${P.shortDay(l.day)}`,
      why: 'Open at line to read the whole thought. Creating a task, note or source adds a link here. Nothing to do hides the line and keeps your words.',
      props: [{ k: 'From', v: file ? file.basename : P.shortDay(l.day) }, { k: 'Written', v: P.shortDay(l.day), num: true }],
      doTitle: 'Carry on',
      actions: [
        carry('task', 'As a task', 'T', 'circle-check'),
        carry('note', 'As a note', 'N', 'file-text'),
        carry('source', 'As a source', 'S', 'globe'),
        { id: 'open', label: 'Open at line', icon: 'arrow-up-right', key: '↵', short: 'open', run: () => host.openLine(l) },
        { id: 'skip', label: 'Nothing to do', icon: 'circle-slash', key: 'X', short: 'nothing to do', run: () => host.setAsideLine(l) },
      ] };
  }

  /* ---- the sources ---- */

  sourcesGroup(root, sources) {
    const id = 'inbox:sources';
    const wrap = this.section(id);
    const schema = this.plugin.schema || null;
    const folded = this.head(wrap, id, { title: 'Sources to read', count: sources.length, type: S.T.source });
    if (folded) return;
    this.empty(wrap, 'Outer World · Set your Web Clipper template to folder 06 Sources and type source. Mark read when finished, then decide what to use.');
    if (!sources.length) return;
    const list = this.list(wrap, `Sources to read, ${sources.length}`);
    const all = this.expanded.has(id);
    const shown = all ? sources : sources.slice(0, I.GROUP_SHOWN);
    for (const s of shown) {
      const el = list.createDiv('ifocus-drow ifocus-irow');
      this.host.badge(el, S.T.source, 20, null, s.path);
      el.createSpan({ cls: 'ifocus-drow-title', text: this.host.nameOf(s.path) });
      const meta = el.createSpan('ik-row__meta ifocus-meta');
      if (s.kind) meta.createSpan({ text: s.kind });
      meta.createSpan({ cls: 'ifocus-age', text: I.ageText(s.age) });
      const name = this.host.nameOf(s.path);
      this.host.addItem(el, {
        id: `source:${s.path}`, type: S.T.source, path: s.path, title: name, label: `${name}, ${s.kind || S.labelOf(schema, S.T.source)}`,
        kindLine: `${S.labelOf(schema, S.T.source)} · not read yet`, why: 'Something someone else made, waiting to be read.',
        props: [{ k: 'Kind', v: s.kind || 'Not set', empty: !s.kind }, { k: 'Clipped', v: s.age == null ? 'Not known' : (s.age === 0 ? 'Today' : `${I.ageText(s.age)} ago`), num: true, empty: s.age == null }],
        actions: [
          { id: 'open', label: 'Open', icon: 'file-text', key: '↵', short: 'open', run: () => this.host.openNote(s.path) },
          { id: 'queue', label: 'Open the reading queue', icon: 'library', key: 'R', short: 'reading queue', run: () => this.plugin.openReadingQueue() },
        ],
      });
    }
    if (shown.length < sources.length) this.more(wrap, id, sources.length - shown.length, `${sources.length - shown.length} more`);
  }

  redraw() {
    this.host.resetItems();
    this.render(this.data);
    this.host.settleSelection();
  }
}

module.exports = { InboxPanel, INBOX_PROMPT };
