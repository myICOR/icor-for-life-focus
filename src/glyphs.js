/* THE STATUS GLYPHS (2.5.0; their own file since 2.9.0; the ICOR kit's since 2.11.0, ICOR-70): INKLINERL's state by
 * shape on Today's rows, drawn by IcorKit.statusGlyph (kit 1.8.0) like every ICOR plugin: open a ring, started the done
 * part drawn over a faint ring, waiting a dashed ring (the kit's paused), done a ring with a drawn tick (green), dropped
 * a ring with one slash. Never a filled disc (rule 21); only done has a colour (rule 22). */

'use strict';

/* Focus's state names and the kit's glyph for each. */
const GLYPHS = { open: 'open', started: 'started', waiting: 'paused', done: 'done', dropped: 'dropped' };

/* A project's status as a glyph: draft and paused wait, active is started, done and dropped as they say. Pure. */
function glyphOfStatus(status) {
  if (status === 'active') return 'started';
  if (status === 'done') return 'done';
  if (status === 'dropped') return 'dropped';
  if (status === 'paused' || status === 'draft') return 'waiting';
  return 'open';
}

/* THE TASK COLOUR ON AN OPEN CIRCLE (2.12.0, 5 Dec 2026: "tasks are not pink yet and I think the checkbox circle
 * could be this color too"): an open task's ring wears the task type's colour, the schema's `planner-item` colour
 * through the kit (IcorKit.typeColor), as a CSS custom property: the theme's shade for its palette key when it has
 * one, the schema's own colour behind it. Never hard-coded; done stays the green tick, the words the text colour. */
const TASK_TYPE = 'planner-item';

/* A kit colour ({ key, hex }) as the CSS value the ring wears; null without one. Pure. */
function inkOf(c) {
  if (!c || typeof c.hex !== 'string' || !c.hex) return null;
  return c.key ? `var(--ik-place-${c.key}, ${c.hex})` : c.hex;
}

/* The task type's ink in this vault, from its schema through the kit; null without a schema or a colour. */
function taskInk(app) {
  try { return inkOf(IcorKit.typeColor(app, TASK_TYPE)); } catch (e) { return null; }
}

/* A status glyph, 14px, its state by shape: the kit's svg in a 16 px slot. `ink`: the task colour an OPEN ring wears
   (--ifocus-task-ink); any other state keeps the kit's state colour. */
function glyph(parent, state, ink) {
  const k = GLYPHS[state] ? state : 'open';
  const el = parent.createSpan('ifocus-glyph is-' + k);
  el.setAttr('aria-hidden', 'true');
  if (ink && k === 'open') { el.classList.add('is-task'); el.style.setProperty('--ifocus-task-ink', ink); }
  const svg = IcorKit.statusGlyph(el, GLYPHS[k]);
  /* 2.13.0: the type's colour on an open task's ring is INKLINERL rule 22's one exception, said by its class */
  if (ink && k === 'open' && svg) { el.classList.add('is-typed'); svg.classList.add('ik-status--typed'); }
  return el;
}

module.exports = { glyph, glyphOfStatus, GLYPHS, TASK_TYPE, inkOf, taskInk };
