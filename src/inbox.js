/* WHAT CAME IN, AND WHAT WAS DONE WITH IT (2.0.0): the Inbox card.
 *
 * Three places hold what is still to process, all read from the files:
 *   - this week's daily notes: a line carried on as process.js says (2.14.2);
 *     every other written line is open. (Today's Inbox number is Intake.countsOf
 *     over plugin.inboxPage() since 2.14.2; this stays for its tests.)
 *   - the Inbox folder: a note marked `processed: true` is done, everything
 *     else there (scans, clips, notes) is open;
 *   - sources: a source with `consumed` set has been read, one without is
 *     still to read.
 * Pure, so the gates can test the counting. */

'use strict';

const { stripFrontmatter } = require('./who');
const P = require('./process');

/* A daily note's written lines: carried on vs still open. Headings, rules,
 * embeds, empty lines and empty list items are not lines of writing. */
function dailyLineCounts(text) {
  let carried = 0, open = 0;
  for (const raw of stripFrontmatter(text).split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (/^#{1,6}\s/.test(line) || /^(-{3,}|\*{3,}|_{3,})$/.test(line) || /^!\[\[/.test(line)) continue;
    const words = line.replace(/^([-*+]|\d+[.)])(\s+|$)(\[[ xX]\](\s+|$))?/, '').trim();
    if (!words) continue;
    /* 2.14.2: process.js's rule (the marks, the embed and the task link of ICOR Objects 1.22); Today counts through
       Intake.countsOf now, this stays for the tests and the API's shape */
    if (P.isCarried(raw)) carried += 1;
    else open += 1;
  }
  return { carried, open };
}

/* Whether an Inbox file is one to count: not a README, not a Base, not hidden. */
function isInboxItem(path) {
  const name = String(path).split('/').pop();
  if (!name || name.startsWith('.')) return false;
  if (/^readme\.md$/i.test(name)) return false;
  if (/\.base$/i.test(name)) return false;
  return true;
}

function truthy(v) {
  if (v === true) return true;
  if (typeof v === 'string') return !!v.trim() && !/^(false|no|0)$/i.test(v.trim());
  return v != null && v !== false && v !== 0;
}

/* The three counts and their sum.
 *   dailyTexts:  this week's daily notes, their text
 *   inboxFiles:  [{ path, frontmatter }] under the Inbox folder
 *   sources:     [{ path, frontmatter }] of every source note */
function inboxStats({ dailyTexts = [], inboxFiles = [], sources = [] } = {}) {
  const daily = { carried: 0, open: 0 };
  for (const t of dailyTexts) { const c = dailyLineCounts(t); daily.carried += c.carried; daily.open += c.open; }
  const inbox = { processed: 0, open: 0 };
  for (const f of inboxFiles) {
    if (!isInboxItem(f.path)) continue;
    if (f.frontmatter && truthy(f.frontmatter.processed)) inbox.processed += 1; else inbox.open += 1;
  }
  const src = { read: 0, unread: 0 };
  for (const s of sources) {
    if (s.frontmatter && truthy(s.frontmatter.consumed)) src.read += 1; else src.unread += 1;
  }
  return {
    daily, inbox, sources: src,
    processed: daily.carried + inbox.processed + src.read,
    open: daily.open + inbox.open + src.unread,
  };
}

module.exports = { dailyLineCounts, isInboxItem, inboxStats };
