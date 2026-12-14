/* THE REST OF THE SUITE, WHEN IT IS THERE (2.0.0).
 *
 * Focus USES the other ICOR plugins; it needs none of them. Each one is
 * reached only through its published `api` (app.plugins.plugins[id].api),
 * every method is looked for before it is called, and a card whose source is
 * missing is simply not shown. With every other plugin off, the map and the
 * list still come from the files and their `type` properties.
 *
 * `without` is a set of plugin ids to treat as off: the qualification run
 * uses it to check Today with ICOR Agents off without turning ICOR Agents off for
 * the other checks running in the same vault. */

'use strict';

const IDS = {
  planner: 'icor-for-life-planner',
  journal: 'icor-for-life-journal',
  objects: 'icor-for-life-objects',
  chat: 'icor-for-life-chat',
  canvases: 'icor-for-life-canvases',
  connect: 'icor-for-life-connect',
  pdf: 'icor-for-life-pdf-annotation',
  ink: 'icor-for-life-ink',
};

/* The methods Focus may call on each plugin's api. */
const METHODS = {
  /* task and editTask (ICOR Planner 2.0.3, api "1.4"): what may change on a task and the Planner's own picker for it
     (Status, Due, When, Project on Home and in Context, 3.0.2) */
  /* generation (ICOR Planner 1.25, ICOR-83): a number that moves whenever an answer may have; Focus keeps its answers
     while it stays the same */
  planner: ['today', 'week', 'projects', 'projectTasks', 'events', 'habit', 'setTask', 'open', 'addTask', 'generation', 'task', 'editTask'],
  journal: ['entries', 'streak', 'newEntry', 'open'],
  objects: ['createObject', 'typeColor', 'typeOf', 'schema'],
  chat: ['openWith', 'isReady', 'capabilities'],
  canvases: ['canvasesFor', 'canvasesOfProject'],
  connect: ['journey', 'open'],
};

/* One plugin's api, with only the methods it really has, or null. */
function apiOf(app, key, without) {
  const id = IDS[key];
  if (!id || (without && without.has(id))) return null;
  const plugins = app && app.plugins;
  if (plugins && plugins.enabledPlugins instanceof Set && !plugins.enabledPlugins.has(id)) return null;
  const api = plugins && plugins.plugins && plugins.plugins[id] && plugins.plugins[id].api;
  if (!api || typeof api !== 'object') return null;
  const manifest = plugins.plugins[id].manifest;
  /* 2.4.0: the plugin's own version too, for what its api.version does not tell (the Planner kept "1" from 1.3 to 1.12) */
  const out = { version: typeof api.version === 'string' ? api.version : null, pluginVersion: manifest && typeof manifest.version === 'string' ? manifest.version : null };
  /* 2.16.0: the api object itself, so a cache can tell one load of a plugin from the next */
  Object.defineProperty(out, 'raw', { value: api, enumerable: false });
  let any = false;
  for (const m of METHODS[key] || []) {
    if (typeof api[m] === 'function') { out[m] = (...args) => api[m](...args); any = true; }
  }
  return any ? out : null;
}

/* Every plugin's api at once: { planner, journal, objects, chat, canvases, connect }. */
function suiteOf(app, without) {
  const out = {};
  for (const key of Object.keys(METHODS)) out[key] = apiOf(app, key, without);
  return out;
}

/* Call a method and never throw: null when it is missing or fails. */
function call(api, method, ...args) {
  if (!api || typeof api[method] !== 'function') return null;
  try { return api[method](...args); } catch (e) { console.warn(`ICOR Focus: ${method} failed`, e); return null; }
}

async function callAsync(api, method, ...args) {
  if (!api || typeof api[method] !== 'function') return null;
  try { return await api[method](...args); } catch (e) { console.warn(`ICOR Focus: ${method} failed`, e); return null; }
}

/* A command another plugin registered, run only when it is there. */
function hasCommand(app, id) {
  return !!(app && app.commands && app.commands.commands && app.commands.commands[id]);
}
function runCommand(app, id) {
  if (!hasCommand(app, id)) return false;
  try { return app.commands.executeCommandById(id) !== false; } catch (e) { return false; }
}

/* Whether a plugin is on at all (for a plugin with no api: PDF Annotation, Ink). */
function isOn(app, key, without) {
  const id = IDS[key];
  if (!id || (without && without.has(id))) return false;
  const plugins = app && app.plugins;
  if (plugins && plugins.enabledPlugins instanceof Set) return plugins.enabledPlugins.has(id);
  return !!(plugins && plugins.plugins && plugins.plugins[id]);
}

module.exports = { IDS, METHODS, apiOf, suiteOf, call, callAsync, hasCommand, runCommand, isOn };
