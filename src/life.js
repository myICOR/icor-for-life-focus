/* WHERE A NOTE SITS IN THE MEMBER'S LIFE (2.0.0).
 *
 * Every note gets its Key Elements, goals and projects, by following the
 * fields the schema says link to them: a project's goal and Key Elements, a
 * goal's Key Elements, a habit's goals, a journal entry's projects and Key
 * Element, a task's `linked_note`. What a linked note sits in carries over:
 * a task for a project sits in the project's goal and its Key Element. Used
 * for the map's grouping, the list's "Group by" and the projects' roll-up. */

'use strict';

const S = require('./schema');

/* The link targets in one property value: "[[Garden Shed]]", "[[a|b]]",
 * a plain name, or a list of those. Returns the link texts. */
function linkTextsOf(value) {
  const out = [];
  const one = (v) => {
    if (typeof v !== 'string') return;
    const s = v.trim();
    if (!s) return;
    const m = /^\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]$/.exec(s);
    const t = (m ? m[1] : s).trim();
    if (t && !out.includes(t)) out.push(t);
  };
  if (Array.isArray(value)) value.forEach(one); else one(value);
  return out;
}

/* An index over the vault: lifeOf(path) -> { keyElements, goals, projects }
 * (arrays of vault paths, nearest first), and projectOfTask(path).
 *   typeOf(path), frontmatter(path): the note's type and properties
 *   resolve(linktext, sourcePath): a vault path, or null */
function makeLifeIndex({ schema, typeOf, frontmatter, resolve }) {
  const memo = new Map();
  const targets = (path, fields) => {
    const fm = frontmatter(path) || {};
    const out = [];
    for (const field of fields) {
      for (const t of linkTextsOf(fm[field])) {
        const p = resolve(t, path);
        if (p && p !== path && !out.includes(p)) out.push(p);
      }
    }
    return out;
  };
  const kind = (path, base) => S.isKindOf(schema, typeOf(path), base);

  function lifeOf(path, seen) {
    if (memo.has(path)) return memo.get(path);
    const visiting = seen || new Set();
    const empty = { keyElements: [], goals: [], projects: [] };
    if (visiting.has(path) || visiting.size > 12) return empty;
    visiting.add(path);
    const type = typeOf(path);
    const out = { keyElements: [], goals: [], projects: [] };
    const add = (list, p) => { if (p && !list.includes(p)) list.push(p); };
    const merge = (o) => {
      o.keyElements.forEach((p) => add(out.keyElements, p));
      o.goals.forEach((p) => add(out.goals, p));
      o.projects.forEach((p) => add(out.projects, p));
    };
    if (kind(path, S.T.keyElement)) add(out.keyElements, path);
    if (kind(path, S.T.goal)) add(out.goals, path);
    if (kind(path, S.T.project)) add(out.projects, path);
    if (type) {
      for (const p of targets(path, S.linkFieldsTo(schema, type, S.T.project))) { add(out.projects, p); merge(lifeOf(p, visiting)); }
      for (const p of targets(path, S.linkFieldsTo(schema, type, S.T.goal))) { add(out.goals, p); merge(lifeOf(p, visiting)); }
      for (const p of targets(path, S.linkFieldsTo(schema, type, S.T.keyElement))) add(out.keyElements, p);
      if (S.isKindOf(schema, type, S.T.task)) {
        for (const p of targets(path, [S.TASK_LINK_FIELD])) {
          if (kind(p, S.T.project) || kind(p, S.T.goal) || kind(p, S.T.keyElement)) merge(lifeOf(p, visiting));
        }
      }
    }
    visiting.delete(path);
    memo.set(path, out);
    return out;
  }

  /* The project a task is for: its `linked_note`, when that is a project. */
  function projectOfTask(path) {
    if (!kind(path, S.T.task)) return null;
    for (const p of targets(path, [S.TASK_LINK_FIELD])) if (kind(p, S.T.project)) return p;
    return null;
  }

  return { lifeOf, projectOfTask, linkTargets: targets };
}

module.exports = { linkTextsOf, makeLifeIndex };
