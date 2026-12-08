/* Days, as the member has them: local, never Greenwich's. */

'use strict';

function dayKeyOf(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

function todayKey(now) { return dayKeyOf(now || new Date()); }

/* Whole local days between a day key and now. 0 = today. -1 = future/invalid. */
function dayIndexOf(key, now) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(key || ''));
  if (!m) return -1;
  const then = new Date(+m[1], +m[2] - 1, +m[3]);
  const ref = now || new Date();
  const today = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
  const diff = Math.round((today - then) / 86400000);
  return diff < 0 ? -1 : diff;
}

function dayIndexOfMtime(mtime, now) {
  return dayIndexOf(dayKeyOf(new Date(mtime)), now);
}

/* The day key `dayIdx` whole local days before now. 0 gives today. */
function dayKeyAgo(dayIdx, now) {
  const ref = now || new Date();
  return dayKeyOf(new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - dayIdx));
}

/* The day key `n` days after `key`. */
function addDaysKey(key, n) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(key || ''));
  if (!m) return key;
  return dayKeyOf(new Date(+m[1], +m[2] - 1, +m[3] + n));
}

/* Monday of the week `now` is in, as a day key. */
function weekStartKey(now) {
  const ref = now || new Date();
  const back = (ref.getDay() + 6) % 7;
  return dayKeyOf(new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - back));
}

/* "today", "yesterday", "3 days ago". */
function agoText(dayIdx) {
  if (dayIdx <= 0) return 'today';
  if (dayIdx === 1) return 'yesterday';
  return `${dayIdx} days ago`;
}

/* "Tuesday 2 December". */
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function longDate(now) {
  const d = now || new Date();
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

/* "14:30" from an ISO time, or null. */
function clockOf(iso) {
  const m = /T(\d{2}):(\d{2})/.exec(String(iso || ''));
  return m ? `${m[1]}:${m[2]}` : null;
}

/* "1 h 05 min", "45 min", "2 h". */
function minutesText(min) {
  const n = Math.max(0, Math.round(Number(min) || 0));
  const h = Math.floor(n / 60), m = n % 60;
  if (!h) return `${m} min`;
  if (!m) return `${h} h`;
  return `${h} h ${String(m).padStart(2, '0')} min`;
}

const DAILY_NOTE_RE = /^\d{4}-\d{2}-\d{2}$/;

module.exports = {
  dayKeyOf, todayKey, dayIndexOf, dayIndexOfMtime, dayKeyAgo, addDaysKey, weekStartKey, agoText, longDate, clockOf,
  minutesText, DAILY_NOTE_RE,
};
