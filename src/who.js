/* WHO DID THE WORK (2.0.0; the AI's "Changed:" lines since 2.1.0): Me, AI, or together.
 *
 * Every note on the map and in the list carries one of three marks:
 *   - me:       the member worked on it (opened it, wrote about it in a daily
 *               note, or it changed on a day no AI touched it);
 *   - ai:       only an AI changed it. The AI log (`type: log` notes, one per
 *               day: "## 14:05 · Claude · <where>" and a line per change that
 *               names the notes as [[links]]) and every ICOR Agents conversation
 *               (`type: conversation`: under an answer, "Changed: [[…]]" names
 *               the notes it created or edited) say which notes. A "Read:"
 *               line (notes it only read) is no work on them; the one
 *               "Worked on:" line of ICOR Agents before 1.4.3 counts as before;
 *   - together: the AI changed it in a conversation the member started, or
 *               the member and the AI both worked on it the same day.
 * When both worked on it on different days, the more recent one decides.
 * The parsers are pure; `collectAiWork` reads the notes through what it is
 * handed, so the gates feed it a fake vault. */

'use strict';

const { dayIndexOf } = require('./dates');

const WHO = { me: 'me', ai: 'ai', together: 'together' };
const WHO_FILTERS = ['all', 'me', 'together', 'ai'];
const WHO_LABEL = { all: 'All', me: 'Me', together: 'With AI', ai: 'AI only' };

const LINK_RE = /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g;

function linksIn(text) {
  const out = [];
  for (const m of String(text || '').matchAll(LINK_RE)) {
    const t = m[1].trim();
    if (t && !out.includes(t)) out.push(t);
  }
  return out;
}

function stripFrontmatter(text) {
  const s = String(text || '');
  if (!s.startsWith('---')) return s;
  const end = s.indexOf('\n---', 3);
  return end < 0 ? s : s.slice(s.indexOf('\n', end + 4) + 1 || s.length);
}

/* One day's AI log: its entries, each { time, who, where: [..], links: [..] }.
 * A line before the first heading belongs to no entry and is skipped. */
function parseAiLog(text) {
  const entries = [];
  let cur = null;
  for (const line of stripFrontmatter(text).split('\n')) {
    const h = /^##\s+(\d{1,2}:\d{2})\s*·\s*([^·]+?)\s*(?:·\s*(.+?))?\s*$/.exec(line);
    if (h) {
      cur = { time: h[1], who: h[2].trim(), where: h[3] ? h[3].split(';').map((s) => s.trim()).filter(Boolean) : [], links: [] };
      entries.push(cur);
      continue;
    }
    if (!cur) continue;
    for (const l of linksIn(line)) if (!cur.links.includes(l)) cur.links.push(l);
  }
  return entries;
}

/* One conversation note: who spoke first, and every note an answer says it
 * changed ("Changed:", or "Worked on:" from ICOR Agents before 1.4.3; never
 * "Read:"). The member speaks as **You**. */
function parseConversation(text) {
  const body = stripFrontmatter(text);
  let first = null;
  let memberTurns = 0;
  const changed = [];
  for (const line of body.split('\n')) {
    const t = /^\*\*(.+?)\*\*\s*·\s*\d{1,2}:\d{2}\s*$/.exec(line.trim());
    if (t) {
      const speaker = t[1].replace(/^\[\[|\]\]$/g, '').trim();
      const isMember = speaker.toLowerCase() === 'you';
      if (first === null) first = isMember ? 'member' : 'ai';
      if (isMember) memberTurns += 1;
      continue;
    }
    const w = /^\s*(?:Changed|Worked on):\s*(.*)$/i.exec(line);
    if (w) for (const l of linksIn(w[1])) if (!changed.includes(l)) changed.push(l);
  }
  return { memberStarted: first === 'member', memberTurns, changed };
}

/* The day a log or conversation note is about: its `date` property, else the
 * date its name starts with. */
function noteDayKey(frontmatter, basename) {
  const v = frontmatter && frontmatter.date;
  const m = /^(\d{4}-\d{2}-\d{2})/.exec(typeof v === 'string' ? v.trim() : (v instanceof Date ? v.toISOString() : ''));
  if (m) return m[1];
  const b = /^(\d{4}-\d{2}-\d{2})/.exec(String(basename || ''));
  return b ? b[1] : null;
}

/* Read every AI log and conversation in the window and say which notes the
 * AI worked on, on which day, and whether with the member.
 *   files:     the vault's markdown files
 *   typeOf(f): the note's `type`; frontmatter(f): its properties
 *   read(f):   Promise<string>, the note's text (the caller caches it)
 *   resolve(linktext, sourcePath): a vault path, or null
 * Returns { marks: Map<path, [{ day, who }]>, events: [{ kind, path, day, who, title, notes }] }. */
async function collectAiWork({ files, typeOf, frontmatter, read, resolve, now, windowDays, logType, conversationType }) {
  const marks = new Map();
  const events = [];
  const mark = (path, day, who) => {
    if (!path) return;
    const list = marks.get(path) || [];
    if (!list.some((x) => x.day === day && x.who === who)) list.push({ day, who });
    marks.set(path, list);
  };
  for (const f of files) {
    const type = typeOf(f);
    if (type !== logType && type !== conversationType) continue;
    const key = noteDayKey(frontmatter(f), f.basename);
    const day = key ? dayIndexOf(key, now) : -1;
    if (day < 0 || day > windowDays) continue;
    let text;
    try { text = await read(f); } catch (e) { continue; }
    if (type === logType) {
      for (const entry of parseAiLog(text)) {
        const notes = [];
        for (const w of entry.where) { const p = resolve(w, f.path, true); if (p && !notes.includes(p)) notes.push(p); }
        for (const l of entry.links) { const p = resolve(l, f.path, false); if (p && !notes.includes(p)) notes.push(p); }
        for (const p of notes) mark(p, day, WHO.ai);
        events.push({ kind: 'log', path: f.path, day, who: WHO.ai, title: `${entry.who} · ${entry.time}`, by: entry.who, notes });
      }
    } else {
      const c = parseConversation(text);
      const who = c.memberStarted ? WHO.together : WHO.ai;
      const notes = [];
      for (const l of c.changed) { const p = resolve(l, f.path, false); if (p && !notes.includes(p)) notes.push(p); }
      for (const p of notes) mark(p, day, who);
      events.push({ kind: 'conversation', path: f.path, day, who, title: f.basename, notes, turns: c.memberTurns });
    }
  }
  return { marks, events };
}

/* The mark one note gets. Days are day indexes (0 = today):
 *   member:   days the member left a sign (opens, daily-note mentions);
 *   edits:    days the file changed;
 *   ai:       days the AI changed it on its own;
 *   together: days the AI changed it in a conversation the member started.
 * An edit on a day the AI changed the note is the AI's. */
function whoOf({ member = [], edits = [], ai = [], together = [] } = {}) {
  const aiSet = new Set(ai);
  if (together.length) return WHO.together;
  const mine = new Set(member);
  for (const d of edits) if (!aiSet.has(d)) mine.add(d);
  if (!aiSet.size) return WHO.me;
  if (!mine.size) return WHO.ai;
  for (const d of mine) if (aiSet.has(d)) return WHO.together;
  const lastMine = Math.min(...mine), lastAi = Math.min(...aiSet);
  return lastMine < lastAi ? WHO.me : WHO.ai;
}

/* Whether a note with mark `who` passes the "Who did the work" filter. */
function matchWho(filter, who) {
  if (!filter || filter === 'all') return true;
  return (who || WHO.me) === filter;
}

/* Several marks in one (a project and its tasks): together wins, then
 * mixed me + ai is together, else whichever there is. */
function mergeWho(list) {
  const s = new Set(list.filter(Boolean));
  if (s.has(WHO.together) || (s.has(WHO.me) && s.has(WHO.ai))) return WHO.together;
  if (s.has(WHO.ai)) return WHO.ai;
  return WHO.me;
}

module.exports = {
  WHO, WHO_FILTERS, WHO_LABEL, linksIn, stripFrontmatter, parseAiLog, parseConversation, noteDayKey, collectAiWork,
  whoOf, matchWho, mergeWho,
};
