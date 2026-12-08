/* THE INBOX VIEW AS DATA (2.8.0, ICOR-67): everything waiting to be processed, the ICOR Input stage, in groups.
 *
 * 5 Dec 2026: "clicking 'inbox' jumps to 'home' instead" and "the inbox view needs to be flexible enough to pick
 * up what subfolder is added by the user in the inbox folder". The groups come from the files and folders themselves:
 *
 *   In the Inbox        the loose files directly in the Inbox folder
 *   Handwritten notes   ICOR Handwriting's pages (type handwriting) loose in the Inbox folder, not processed yet
 *   <each subfolder>    every folder directly in the Inbox folder (Scanner Inbox, Email, Voice memos, whatever the
 *                       person adds), named after it, with what is in it at any depth; a deeper folder is a quiet
 *                       sub-head inside its parent's group, never a group of its own
 *   From your daily notes  the lines of yesterday's and older daily notes not carried on yet (process.js's rule, the
 *                       same lines and the same "Nothing to do" as the daily page's To process)
 *   Sources to read     sources not read yet (`consumed` not set)
 *
 * What counts as waiting is ICOR Interface's rule for its Inbox row, kept here word for word (not a README, a Base or
 * a hidden file, not `processed: true`), minus what the person set aside with "Nothing to do" in Focus (kept in
 * Focus's data.json by path, never in the note). `waitingCount` is the files in the Inbox folder and its subfolders.
 * 2.14.2: the Inbox number (countsOf) is everything the view lists, files, daily lines and sources together: the
 * App navigation's Inbox row (navItem('inbox').meta), Today's Inbox row and the view's status line all show it.
 * Pure: no Obsidian, no DOM. */

'use strict';

/* Folders with a known look and their own actions; every other folder is a plain folder group. */
const KNOWN_FOLDERS = [
  { re: /^scanner\s*inbox$|^scans?$/i, kind: 'scans', icon: 'scan-line', empty: 'No scans waiting. Scan a page and it lands here.' },
  { re: /^outer\s*world$/i, kind: 'clips', icon: 'globe', empty: 'No clips waiting.' },
];

/* How many items a group shows before "n more". */
const GROUP_SHOWN = 8;
/* "Nothing to do" marks on files no longer there are let go after this many days. */
const SKIP_KEEP_DAYS = 120;

/* ICOR Interface's rule (navInboxCount): a file that can wait in the Inbox. */
function isWaitingFile(path, processed) {
  const name = String(path || '').split('/').pop();
  if (!name || name.startsWith('.') || /^readme\.md$/i.test(name) || /\.base$/i.test(name)) return false;
  if (processed === true || processed === 'true') return false;
  return true;
}

/* A path relative to the Inbox folder, split: { top: the first folder or null for a loose file, sub: the folders
 * below that one ('' when none) }. */
function placeOf(inbox, path) {
  const rel = String(path).slice(inbox.length + 1).split('/');
  rel.pop();
  if (!rel.length) return { top: null, sub: '' };
  return { top: rel[0], sub: rel.slice(1).join('/') };
}

function knownOf(name) {
  return KNOWN_FOLDERS.find((k) => k.re.test(name)) || null;
}

/* Days between a time (ms) and now, whole local days. */
function ageDays(ms, now) {
  if (!Number.isFinite(ms) || ms <= 0) return null;
  const a = new Date(ms), b = now || new Date();
  const da = new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime();
  const db = new Date(b.getFullYear(), b.getMonth(), b.getDate()).getTime();
  return Math.max(0, Math.round((db - da) / 86400000));
}

/* "today", "1 day", "5 days". */
function ageText(days) {
  if (days == null) return '';
  if (days === 0) return 'today';
  return days === 1 ? '1 day' : `${days} days`;
}

/* The words for a file's kind, from its extension, when it is no note. */
const EXT_WORDS = { pdf: 'PDF', png: 'Image', jpg: 'Image', jpeg: 'Image', gif: 'Image', webp: 'Image', heic: 'Image', svg: 'Drawing',
  canvas: 'Canvas', base: 'Base', mp3: 'Audio', m4a: 'Audio', wav: 'Audio', ogg: 'Audio', webm: 'Video', mp4: 'Video', mov: 'Video',
  docx: 'Word', xlsx: 'Spreadsheet', csv: 'Spreadsheet', txt: 'Text', eml: 'Email' };
const EXT_ICONS = { PDF: 'file-text', Image: 'image', Drawing: 'pen-line', Canvas: 'layout-dashboard', Audio: 'audio-lines', Video: 'film',
  Word: 'file-text', Spreadsheet: 'sheet', Text: 'file-text', Email: 'mail', Base: 'database' };
function extWord(ext) { return EXT_WORDS[String(ext || '').toLowerCase()] || String(ext || 'File').toUpperCase(); }
function extIcon(ext) { return EXT_ICONS[extWord(ext)] || 'file'; }

/* The set-aside paths: { path: 'YYYY-MM-DD' } (the day it was set aside). */
function isSetAside(skipped, path) { return !!(skipped && Object.prototype.hasOwnProperty.call(skipped, path)); }
function setAside(skipped, path, day) { return Object.assign({}, skipped || {}, { [path]: day }); }
function bringBack(skipped, path) { const out = Object.assign({}, skipped || {}); delete out[path]; return out; }
/* A copy without marks on files that are gone and were set aside long ago. `exists(path)`. */
function pruneSetAside(skipped, exists, today, keep = SKIP_KEEP_DAYS) {
  const out = {};
  const d = new Date(`${today}T00:00:00`);
  d.setDate(d.getDate() - keep);
  const oldest = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  for (const [p, day] of Object.entries(skipped || {})) if (exists(p) || String(day) >= oldest) out[p] = day;
  return out;
}

/* The files waiting in the Inbox, grouped.
 *   inbox:    the Inbox folder's path (the vault's own name for it)
 *   files:    [{ path, ext, ctime, mtime, frontmatter }] every file under the Inbox folder, at any depth
 *   folders:  [path] every folder under the Inbox folder, at any depth (so a new empty folder shows at once)
 *   skipped:  the set-aside paths
 *   now:      a Date
 * → { groups: [{ id, title, folder, kind, icon, empty, items: [{ path, name, ext, kindWord, handwriting, age, sub, time }] }],
 *     waitingCount, setAsideCount } */
function inboxGroups({ inbox, files = [], folders = [], skipped = {}, now = new Date(), isHandwriting = (fm) => !!fm && String(fm.type || '').toLowerCase() === 'handwriting' } = {}) {
  const out = { groups: [], waitingCount: 0, setAsideCount: 0 };
  if (!inbox) return out;
  const loose = { id: 'inbox:loose', title: 'In the Inbox', folder: inbox, kind: 'loose', icon: 'inbox', items: [],
    empty: 'Nothing loose in the Inbox. What you drop here waits for you on this page.' };
  const hand = { id: 'inbox:handwriting', title: 'Handwritten notes', folder: inbox, kind: 'handwriting', icon: 'pen-line', items: [], empty: '' };
  const byTop = new Map();
  const topOf = (name) => {
    if (!byTop.has(name)) {
      const k = knownOf(name);
      byTop.set(name, { id: `inbox:folder:${name}`, title: name, folder: `${inbox}/${name}`, kind: k ? k.kind : 'folder', icon: k ? k.icon : 'folder',
        items: [], subs: new Set(), known: !!k, empty: k ? k.empty : `Nothing waiting in ${name}.` });
    }
    return byTop.get(name);
  };
  /* every folder directly in the Inbox is a group, even before anything lands in it */
  for (const f of folders) {
    const { top, sub } = placeOf(inbox, `${f}/x`);
    if (!top) continue;
    const g = topOf(top);
    if (sub) g.subs.add(sub);
  }
  for (const f of files) {
    if (!String(f.path).startsWith(inbox + '/')) continue;
    const fm = f.frontmatter || null;
    if (!isWaitingFile(f.path, fm ? fm.processed : undefined)) continue;
    if (isSetAside(skipped, f.path)) { out.setAsideCount += 1; continue; }
    out.waitingCount += 1;
    const { top, sub } = placeOf(inbox, f.path);
    const base = String(f.path).split('/').pop();
    const ext = f.ext || (base.includes('.') ? base.split('.').pop() : '');
    const handwriting = ext === 'md' && isHandwriting(fm);
    const time = Number.isFinite(f.ctime) && f.ctime > 0 ? f.ctime : (f.mtime || 0);
    const item = { path: f.path, name: ext === 'md' ? base.replace(/\.md$/, '') : base.replace(/\.[^.]+$/, ''), ext, kindWord: ext === 'md' ? null : extWord(ext),
      handwriting, time, age: ageDays(time, now), sub };
    if (!top) (handwriting ? hand : loose).items.push(item);
    else topOf(top).items.push(item);
  }
  const newestFirst = (a, b) => (b.time - a.time) || a.name.localeCompare(b.name);
  /* inside a folder group: its own files first, then each sub-folder's under its quiet sub-head */
  const inFolder = (a, b) => (a.sub === b.sub ? newestFirst(a, b) : !a.sub ? -1 : !b.sub ? 1 : a.sub.localeCompare(b.sub));
  loose.items.sort(newestFirst);
  hand.items.sort(newestFirst);
  out.groups.push(loose);
  if (hand.items.length) out.groups.push(hand);
  /* the known folders first (Scanner Inbox), then the rest by name; an emptied folder of the person's own goes quiet
     (it disappears), a known one stays with its invitation */
  const tops = [...byTop.values()].sort((a, b) => (b.known - a.known) || a.title.localeCompare(b.title));
  for (const g of tops) {
    g.items.sort(inFolder);
    if (!g.items.length && !g.known) continue;
    g.subs = [...g.subs].sort();
    out.groups.push(g);
  }
  return out;
}

/* Just the number (the App navigation's Inbox row): the same rule as inboxGroups, without building the groups. */
function waitingCount({ inbox, files = [], skipped = {} } = {}) {
  if (!inbox) return 0;
  let n = 0;
  for (const f of files) {
    if (!String(f.path).startsWith(inbox + '/')) continue;
    const fm = f.frontmatter || null;
    if (!isWaitingFile(f.path, fm ? fm.processed : undefined) || isSetAside(skipped, f.path)) continue;
    n += 1;
  }
  return n;
}

/* The Inbox folder: a top-level folder named "… Inbox" (ICOR Interface's rule), else the first of `candidates`
 * (S.inboxFoldersOf) that exists. `tops`: the top-level folder names. */
function inboxFolderOf(tops, candidates, exists) {
  const t = (tops || []).find((n) => /(^|\s)Inbox$/i.test(n));
  if (t) return t;
  return (candidates || []).find((c) => !exists || exists(c)) || null;
}

/* THE INBOX NUMBER (2.14.2, validation weeks 2 and 3, M1): what inboxPage() gathered, counted once, for Today's
 * Inbox row, the Inbox view's status line and the App navigation's Inbox row alike. `page`: { waitingCount, lines,
 * sources } → { files, lines, sources, total }. */
function countsOf(page) {
  const p = page || {};
  const files = Number(p.waitingCount) || 0;
  const lines = Array.isArray(p.lines) ? p.lines.length : (Number(p.lines) || 0);
  const sources = Array.isArray(p.sources) ? p.sources.length : (Number(p.sources) || 0);
  return { files, lines, sources, total: files + lines + sources };
}

/* "1 thing to process", "5 things to process". */
function totalText(n) { return n === 1 ? '1 thing to process' : `${n} things to process`; }

/* The status line's words: "15 to process: 10 waiting in the Inbox · 3 lines from your daily notes · 2 sources to
 * read" (2.14.2: the total first, the number the navigation and Today show). */
function statusParts({ waiting = 0, lines = 0, sources = 0 } = {}) {
  return [
    { strong: String(waiting + lines + sources), text: ' to process: ' },
    { strong: String(waiting), text: ' waiting in the Inbox' },
    { sep: true, strong: String(lines), text: lines === 1 ? ' line from your daily notes' : ' lines from your daily notes' },
    { sep: true, strong: String(sources), text: sources === 1 ? ' source to read' : ' sources to read' },
  ];
}

/* The navigation's meta for the Inbox row: digits, or '' for none (an empty place says nothing). */
function navMeta(n) { return Number.isFinite(n) && n > 0 ? String(n) : ''; }
function navMetaLabel(n) { return n > 0 ? `${n} in the inbox` : ''; }

module.exports = {
  KNOWN_FOLDERS, GROUP_SHOWN, SKIP_KEEP_DAYS, isWaitingFile, placeOf, knownOf, ageDays, ageText, extWord, extIcon,
  isSetAside, setAside, bringBack, pruneSetAside, inboxGroups, waitingCount, inboxFolderOf, countsOf, totalText, statusParts, navMeta, navMetaLabel,
};
