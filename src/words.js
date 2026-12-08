/* THE WORDS FOCUS SAYS (2.2.0): counts, names and empty lines.
 *
 * - A count says "1 task", "2 tasks", never "1 tasks" (R3-10).
 * - A note's name is what a person would call it, not its file name (R3-11):
 *   a task its `title`; a journal entry its first `# heading`, else its file
 *   name without the date, with the capitals its linked people, projects and
 *   topics carry ("2026-12-02_coffee-with-alex-rivera" with Alex Rivera
 *   linked: "Coffee with Alex Rivera"), the way ICOR Journal titles it; a PDF
 *   highlight the start of its quote, or "Area on p. 1 of <document>".
 * - An empty map or list says why it is empty for the filters chosen: with
 *   "With AI" chosen and nothing done with the AI, it says so (R3-11a).
 *
 * Pure, so the gates can test every line. */

'use strict';

const S = require('./schema');

/* "1 task", "3 tasks", "0 events". `many` defaults to `one` + "s". */
function count(n, one, many) {
  const k = Number.isFinite(Number(n)) ? Number(n) : 0;
  return `${k} ${k === 1 ? one : (many || one + 's')}`;
}

/* A link's name: "[[06 Sources/Why your notes need a home|Why…]]" -> "Why your notes need a home". */
function linkName(raw) {
  const v = Array.isArray(raw) ? raw[0] : raw;
  if (typeof v !== 'string' || !v.trim()) return null;
  const inner = v.trim().replace(/^!?\[\[/, '').replace(/\]\]$/, '').split('|')[0].split('#')[0];
  const name = inner.split('/').pop().replace(/\.(md|pdf)$/i, '').trim();
  return name || null;
}

/* Every link name a property holds (a list or one link). */
function linkNames(raw) {
  const list = Array.isArray(raw) ? raw : (raw == null ? [] : [raw]);
  return list.map(linkName).filter(Boolean);
}

/* 2026-12-02_coffee-with-alex-rivera -> "Coffee with alex rivera" (ICOR Journal's rule). */
function titleFromName(basename) {
  const rest = String(basename || '').replace(/^\d{4}-\d{2}-\d{2}[ _-]*/, '').replace(/[-_]+/g, ' ').trim();
  if (!rest) return '';
  return rest.charAt(0).toUpperCase() + rest.slice(1);
}

/* Gives back the capitals a file name lost, from the names the entry links:
 * "Coffee with alex rivera" + ["Alex Rivera"] -> "Coffee with Alex Rivera". */
function recase(title, names) {
  const words = new Map();
  for (const n of names || []) {
    for (const w of String(n).split(/\s+/)) if (w && w !== w.toLowerCase()) words.set(w.toLowerCase(), w);
  }
  return String(title).split(' ').map((w, i) => {
    const out = words.get(w.toLowerCase()) || w;
    return i === 0 ? out.charAt(0).toUpperCase() + out.slice(1) : out;
  }).join(' ');
}

/* A journal entry's title: its first "# heading", else its file name made readable. */
function journalTitle({ basename, heading, frontmatter }) {
  if (typeof heading === 'string' && heading.trim()) return heading.trim();
  const fm = frontmatter || {};
  const named = titleFromName(basename);
  if (!named) return String(basename || '');
  const names = [...linkNames(fm.linked_people), ...linkNames(fm.linked_projects), ...linkNames(fm.linked_topics), ...linkNames(fm.key_element)];
  return recase(named, names);
}

/* The start of a quote, at most `max` characters, cut at a word: "Most people do not have…". */
function quoteStart(text, max = 60) {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  const at = cut.lastIndexOf(' ');
  return (at > max * 0.5 ? cut.slice(0, at) : t.slice(0, max)).replace(/[\s,.;:–-]+$/, '') + '…';
}

/* A PDF highlight's name: the start of its quote, or "Area on p. 1 of Why your notes need a home". */
function highlightLabel(frontmatter, basename) {
  const fm = frontmatter || {};
  if (typeof fm.quote === 'string' && fm.quote.trim()) return quoteStart(fm.quote);
  const doc = linkName(fm.document) || linkName(fm.source_file);
  const page = Number.isFinite(Number(fm.page)) && Number(fm.page) > 0 ? Number(fm.page) : null;
  if (doc && page) return `Area on p. ${page} of ${doc}`;
  if (doc) return `Area of ${doc}`;
  if (page) return `Area on p. ${page}`;
  return String(basename || 'Highlight');
}

/* A note's name as people read it (2.7.0, final pass): a vault names a file "Company (Key Element)" when two notes share
 * a name; the bracket is for the file system, and the row already shows the type as its badge, so it goes. */
const TYPE_WORD_RE = /\s*\((?:Key Element|Goal|Project|Topic|Habit|Person|Company|Note|Source|Journal entry|Task)\)\s*$/i;
function bareName(name) {
  const n = String(name == null ? '' : name);
  return n.replace(TYPE_WORD_RE, '').trim() || n;
}

/* What a note is called anywhere in Focus (the map, the list, the cards).
 * `note`: { type, basename, frontmatter, heading } */
function displayName(schema, note) {
  const n = note || {};
  const fm = n.frontmatter || {};
  const type = n.type || S.typeOfNote(fm);
  if (S.isKindOf(schema, type, S.T.task) && typeof fm.title === 'string' && fm.title.trim()) return fm.title.trim();
  if (S.isKindOf(schema, type, S.T.journal)) return journalTitle({ basename: n.basename, heading: n.heading, frontmatter: fm });
  if (S.isKindOf(schema, type, S.T.highlight)) return highlightLabel(fm, n.basename);
  return bareName(n.basename || '');
}

/* "today", "in the last 7 days", "this quarter"; on a span of days (2.14.5) "this week" or "between Mon 23 Nov and Sun 29 Nov". */
function rangePhrase(range, span) {
  if (span) return span.when;
  if (range === 0) return 'today';
  if (range === 90) return 'this quarter';
  return `in the last ${range} days`;
}

/* What an empty map or list says, for the filters chosen.
 * `filters`: { who, range, types, myLife, activeOnly }; `lead`: the lead bot's name. */
function emptyLine(filters, lead) {
  const f = filters || {};
  const when = rangePhrase(f.range == null ? 7 : f.range, f.span);
  const ai = lead || 'your AI';
  const narrowed = (Array.isArray(f.types) && f.types.length) || f.myLife || f.activeOnly;
  if (f.who === 'together') {
    return narrowed
      ? `Nothing of these kinds you did with AI ${when}. Clear a kind, or ask ${ai}: what you work on together shows here.`
      : `Nothing you did with AI ${when}. Ask ${ai}, and what you work on together shows here.`;
  }
  if (f.who === 'ai') {
    return narrowed
      ? `Nothing of these kinds the AI did on its own ${when}. Clear a kind to see more.`
      : `Nothing the AI did on its own ${when}. What ${ai} changes without you shows here.`;
  }
  if (f.who === 'me') {
    return narrowed
      ? `Nothing of these kinds you touched ${when}. Widen the range or clear a kind.`
      : `Nothing you touched ${when}. Open or write a note and it appears here.`;
  }
  if (narrowed) return `Nothing of these kinds ${when}. Widen the range or clear a kind.`;
  return `Nothing ${when} yet. Touch a note and it appears here.`;
}

module.exports = { bareName, count, linkName, linkNames, titleFromName, recase, journalTitle, quoteStart, highlightLabel, displayName, rangePhrase, emptyLine };
