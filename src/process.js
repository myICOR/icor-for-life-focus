/* TO PROCESS AND THIS QUARTER, AS DATA (2.6.0): the pure half of Focus's part of the daily page's side.
 *
 * Spec: "design - Daily page side section" (5 Dec 2026), section 4, and the earlier "design - Daily page and ICOR
 * flows", sections 5 and 7. Nothing here touches Obsidian or the DOM, so the gates test it:
 *
 *   - which lines of a daily note are still to process: a written line that was not carried on. A line is carried on
 *     when it ends with "→ [[…]]" (ICOR Objects' mark), with an inline object's embed ("… ![[…]]"), with ` #task`,
 *     ` #note` or another type's tag (the person asked for an object), when it is only a link (a task made in place),
 *     or when it is a done checkbox. The lines indented under a carried line went with it.
 *     2.14.2 (validation weeks 2 and 3, M1): ICOR Objects 1.22 makes a line into an object in place, and the line then
 *     ends in a link to it ("words [[Note|words]]") or holds its pill in the sentence: a line with a link or embed to a
 *     note made from this daily note (`madeFrom(target)`: the note's `from` or `linked_note` is this daily note, the
 *     daily note's `processed_into` lists it, or ICOR Objects' own record says so) is carried on too. A link the
 *     person wrote to a note that was not made here ("Lunch with [[Alex]]") leaves the line open.
 *   - the day before: the note of ctx.date shows the lines of the day before that date, never today's or later ones;
 *     the days before that (up to EARLIER_DAYS) are one count, "and 6 from earlier days".
 *   - Nothing to do: kept in Focus's data.json by the note's day and the line's words, never written into the note.
 *   - the quarter of a day, and the quarter's goals. */

'use strict';

const D = require('./dates');

/* How many days before the day before still count as "earlier days". */
const EARLIER_DAYS = 14;
/* Nothing-to-do marks older than this many days are let go. */
const SKIP_KEEP_DAYS = 120;
/* The tags that carry a line on, besides the schema's types (ids and labels). */
const CARRY_TAGS = ['task', 'speedy', 'note', 'journal', 'idea', 'project', 'goal', 'habit', 'topic', 'person', 'company', 'source', 'document', 'video', 'meeting', 'outline', 'draft'];

const LIST_MARK = /^(\s*)((?:[-*+]|\d+[.)])\s+)?(\[([ xX\-/])\]\s+)?/;
const CARRIED_MARK = /[→↗]\s*!?\[\[[^\]]+\]\]\s*$/;
const EMBED_END = /\S\s+!\[\[[^\]]+\]\]\s*$/;
const ONLY_LINK = /^!?\[\[[^\]]+\]\]$/;
const END_TAG = /(?:^|\s)#([\p{L}\p{N}_/-]+)\s*$/u;
/* Every link or embed in a line: its target (the note's name or path, without a heading, block or shown words). */
const ANY_LINK = /!?\[\[([^\]|#^]*)(?:[#^][^\]|]*)?(?:\|[^\]]*)?\]\]/g;

/* The targets of a line's links and embeds, in order. */
function linkTargetsOf(text) {
  const out = [];
  for (const m of String(text || '').matchAll(ANY_LINK)) { const t = m[1].trim(); if (t) out.push(t); }
  return out;
}

/* The set of tags that carry a line on: CARRY_TAGS plus the schema's type ids and labels, lower case. */
function carryTagsOf(schema) {
  const out = new Set(CARRY_TAGS);
  const types = schema && schema.types && typeof schema.types === 'object' ? schema.types : {};
  for (const [id, def] of Object.entries(types)) {
    out.add(String(id).toLowerCase());
    if (def && typeof def.label === 'string') out.add(def.label.toLowerCase().replace(/\s+/g, '-'));
  }
  return out;
}

/* The person's words of a line as the side shows them: without the list mark or checkbox, a link as its shown text. */
function wordsOf(raw) {
  return String(raw || '').replace(LIST_MARK, '').replace(/^>\s*/, '')
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, (_m, t) => t.split('/').pop())
    .replace(/\s+/g, ' ').trim();
}

/* Whether one line (not a heading, not empty) was carried on. `tags`: carryTagsOf(schema). `madeFrom(target)`: whether
 * the note a link points to was made from this daily note (2.14.2); without it only the marks count. */
function isCarried(raw, tags, madeFrom) {
  const line = String(raw || '').trim();
  const m = LIST_MARK.exec(raw || '');
  if (m && m[4] && /[xX]/.test(m[4])) return true;
  if (CARRIED_MARK.test(line) || EMBED_END.test(line)) return true;
  const body = String(raw || '').replace(LIST_MARK, '').trim();
  if (ONLY_LINK.test(body)) return true;
  const t = END_TAG.exec(body);
  // The schema includes a review note type. A literal #review is still a follow-up until resolved.
  if (t && t[1].toLowerCase() !== 'review' && (tags || carryTagsOf(null)).has(t[1].toLowerCase())) return true;
  if (typeof madeFrom === 'function') {
    for (const target of linkTargetsOf(body)) { try { if (madeFrom(target)) return true; } catch (e) { /* unknown: open */ } }
  }
  return false;
}

/* The lines of a note still to process, in order: [{ line (0-based, in the whole file), text (the raw line, the key),
 * words (as shown) }]. Properties, headings, rules, code, comments, tables, embeds alone and empty items are not lines
 * of writing; the lines indented under a carried line went with it. */
function openLines(text, tags, madeFrom) {
  const lines = String(text || '').split('\n');
  const out = [];
  let i = 0;
  if (/^---\s*$/.test(lines[0] || '')) {
    const end = lines.findIndex((l, n) => n > 0 && /^(---|\.\.\.)\s*$/.test(l));
    if (end > 0) i = end + 1;
  }
  let fence = null;
  let comment = false;
  let carriedIndent = -1;
  const tagSet = tags || carryTagsOf(null);
  for (; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trim();
    const f = /^(`{3,}|~{3,})/.exec(line);
    if (fence) { if (f && line.startsWith(fence)) fence = null; continue; }
    if (f) { fence = f[1]; continue; }
    if (comment) { if (line.includes('%%')) comment = false; continue; }
    if (line.startsWith('%%')) { if (!line.slice(2).includes('%%')) comment = true; continue; }
    if (!line) continue;
    const indent = raw.length - raw.replace(/^\s+/, '').length;
    if (carriedIndent >= 0) { if (indent > carriedIndent) continue; carriedIndent = -1; }
    if (/^#{1,6}\s/.test(line) || /^(-{3,}|\*{3,}|_{3,})$/.test(line) || /^\|/.test(line) || /^<!--/.test(line)) continue;
    if (isCarried(raw, tagSet, needsReview(raw) ? null : madeFrom)) { if (!/↗\s*\[\[[^\]]+\]\]\s*$/.test(line)) carriedIndent = indent; continue; }
    const words = wordsOf(raw);
    if (!words || ONLY_LINK.test(raw.replace(LIST_MARK, '').trim())) continue;
    out.push({ line: i, text: line, words });
  }
  return out;
}

/* ---- Nothing to do: { 'YYYY-MM-DD': ['the line', …] } in data.json ---- */

function isSkipped(skipped, day, text) {
  const list = skipped && skipped[day];
  return Array.isArray(list) && list.includes(String(text).trim());
}

/* A copy with the line set aside (Nothing to do). */
function skip(skipped, day, text) {
  const out = Object.assign({}, skipped || {});
  const list = Array.isArray(out[day]) ? out[day].slice() : [];
  const t = String(text).trim();
  if (!list.includes(t)) list.push(t);
  out[day] = list;
  return out;
}

/* A copy without the mark (Undo). */
function unskip(skipped, day, text) {
  const out = Object.assign({}, skipped || {});
  const t = String(text).trim();
  const list = (Array.isArray(out[day]) ? out[day] : []).filter((x) => x !== t);
  if (list.length) out[day] = list; else delete out[day];
  return out;
}

/* A copy without the marks of days long gone. */
function pruneSkipped(skipped, today, keep = SKIP_KEEP_DAYS) {
  const out = {};
  const oldest = D.addDaysKey(today, -keep);
  for (const [day, list] of Object.entries(skipped || {})) if (day >= oldest && Array.isArray(list) && list.length) out[day] = list.slice();
  return out;
}

/* ---- the plan of the section ---- */

/* The day before a day key. */
function dayBefore(date) { return D.addDaysKey(date, -1); }

/* What To process lists for the note of `date`, on `today`:
 *   notes:   (day) => text of that day's daily note, or null
 *   skipped: the Nothing-to-do marks
 *   madeFrom: (day) => (target) => whether that link's note was made from that day's note (2.14.2), or null
 * → { day, lines, earlier: [{ day, line, text, words }], earlierCount }. Lines of today or later are never listed. */
// Keep the raw line intact for navigation and undo.
function needsReview(raw) {
  return /^\s*(?:[-*+]|\d+[.)])\s+\[ \]\s+\S/.test(raw) || /(?:^|\s)#review\s*$/i.test(raw);
}

function processPlan({ date, today, notes, skipped, tags, madeFrom = null, earlierDays = EARLIER_DAYS, flaggedOnly = false }) {
  const context = [];
  const day = dayBefore(date);
  const read = (d) => {
    if (d >= today) return [];
    const text = notes(d);
    if (text == null) return [];
    return openLines(text, tags, typeof madeFrom === 'function' ? madeFrom(d) : null).filter((l) => !isSkipped(skipped, d, l.text)).map((l) => Object.assign({ day: d }, l));
  };
  const select = (d) => read(d).filter((line) => {
    if (!flaggedOnly || needsReview(line.text)) return true;
    context.push(line);
    return false;
  });
  const lines = select(day);
  const earlier = [];
  for (let n = 1; n <= earlierDays; n++) earlier.push(...select(D.addDaysKey(day, -n)));
  return { day, lines, earlier, earlierCount: earlier.length, ...(flaggedOnly ? { context } : {}) };
}

/* What the section says about itself: the count that asks for a decision ("3 to process"), or nothing. */
function processSummary(plan) {
  const n = plan && plan.lines ? plan.lines.length : 0;
  return n ? [{ text: `${n} to process`, role: 'decision', priority: 40 }] : [];
}

const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dateOfKey = (key) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(key || '')); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };

/* "Thu 3 Dec". */
function shortDay(key) { const d = dateOfKey(key); return d ? `${WD[d.getDay()]} ${d.getDate()} ${MO[d.getMonth()]}` : String(key || ''); }
/* "31 Dec". */
function dayMonth(key) { const d = dateOfKey(key); return d ? `${d.getDate()} ${MO[d.getMonth()]}` : ''; }

/* Where the lines come from, for the group head: "from yesterday", else "from Thu 3 Dec". */
function fromText(day, today) { return day === dayBefore(today) ? 'from yesterday' : `from ${shortDay(day)}`; }

/* The calm line when the day before has nothing left. */
function quietText(day, today) { return day === dayBefore(today) ? 'Yesterday\'s lines are all carried on.' : `The lines of ${shortDay(day)} are all carried on.`; }

/* "and 6 from earlier days". */
function earlierText(n) { return n === 1 ? 'and 1 from an earlier day' : `and ${n} from earlier days`; }

/* "5 sources not read yet". */
function sourcesText(n) { return n === 1 ? '1 source not read yet' : `${n} sources not read yet`; }

/* ---- this quarter ---- */

/* The quarter of a day key: { key: '2026-Q4', label: 'Q4', start, end }. */
function quarterOf(date) {
  const d = dateOfKey(date) || new Date();
  const q = Math.floor(d.getMonth() / 3) + 1;
  const y = d.getFullYear();
  const start = D.dayKeyOf(new Date(y, (q - 1) * 3, 1));
  const end = D.dayKeyOf(new Date(y, q * 3, 0));
  return { key: `${y}-Q${q}`, label: `Q${q}`, start, end };
}

const normQuarter = (v) => { const m = /^\s*(\d{4})\s*-?\s*Q([1-4])\s*$/i.exec(String(v == null ? '' : v)); return m ? `${m[1]}-Q${m[2]}` : null; };

/* The quarter's goals: those whose `quarter` is this one. In a vault where no goal has a `quarter` yet (the schema
 * before the change), the open goals whose target date falls in the quarter. Dropped goals are left out.
 * goals: [{ path, name, front }] → the same, in target-date order. */
function quarterGoals(goals, date) {
  const q = quarterOf(date);
  const live = (g) => !/^(dropped|abandoned)$/i.test(String((g.front || {}).status || ''));
  const anyQuarter = goals.some((g) => normQuarter((g.front || {}).quarter));
  const target = (g) => String((g.front || {}).target_date || '').slice(0, 10);
  const picked = anyQuarter
    ? goals.filter((g) => normQuarter((g.front || {}).quarter) === q.key)
    : goals.filter((g) => { const t = target(g); return t >= q.start && t <= q.end && !/^achieved$/i.test(String((g.front || {}).status || '')); });
  return picked.filter(live).sort((a, b) => (target(a) || '9999').localeCompare(target(b) || '9999') || String(a.name).localeCompare(String(b.name)));
}

/* "Carried by" words for a goal: "1 project · 1 habit", or "Not carried yet". */
function carriedText(projects, habits) {
  const out = [];
  if (projects) out.push(`${projects} ${projects === 1 ? 'project' : 'projects'}`);
  if (habits) out.push(`${habits} ${habits === 1 ? 'habit' : 'habits'}`);
  return out.length ? out.join(' · ') : 'Not carried yet';
}

/* The quarter group's end: "3 goals · 3 topics". */
function quarterEnd(goals, topics) {
  const out = [];
  if (goals) out.push(`${goals} ${goals === 1 ? 'goal' : 'goals'}`);
  if (topics) out.push(`${topics} ${topics === 1 ? 'topic' : 'topics'}`);
  return out.join(' · ');
}

function truthy(v) {
  if (v === true) return true;
  if (typeof v === 'string') return /^(true|yes|1)$/i.test(v.trim());
  return v === 1;
}

module.exports = {
  EARLIER_DAYS, SKIP_KEEP_DAYS, CARRY_TAGS, carryTagsOf, wordsOf, linkTargetsOf, isCarried, openLines, isSkipped, skip, unskip, pruneSkipped,
  dayBefore, processPlan, processSummary, shortDay, dayMonth, fromText, quietText, earlierText, sourcesText,
  quarterOf, quarterGoals, carriedText, quarterEnd, truthy,
};
