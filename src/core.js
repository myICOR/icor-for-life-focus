/* THE CORE PLUGINS FOCUS NEEDS, SAID IN PLAIN WORDS (2.2.0, R3-15).
 *
 * Focus is at its best with ICOR Planner, ICOR Journal and ICOR Objects (the
 * Focus plan: "When a core plugin is missing, Focus says which one, in plain
 * words, with a button to turn it on"). Without one, Today still opens, and
 * a quiet line at its top says which plugin is off and what that hides:
 * "ICOR Planner is off, so your day, your Weekly Goals and your events aren't shown."
 * Its button acts ONLY when the member clicks it: "Turn it on" (installed
 * but off), "Reload it" (turned on but not loaded) or "Open community
 * plugins" (not installed). Nothing is turned on by itself. A plugin is
 * there when it is loaded, not when it is merely listed as enabled. */

'use strict';

const Suite = require('./suite');

const CORE = [
  { key: 'planner', name: 'ICOR Planner', hides: "your day, your Weekly Goals and your events aren't shown" },
  { key: 'journal', name: 'ICOR Journal', hides: 'your journal entries and streak aren\'t shown' },
  { key: 'objects', name: 'ICOR Objects', hides: '"Process by hand" can\'t open a note\'s connections' },
];

/* The line for one missing core plugin. Pure.
 * `state`: 'off' (installed, not turned on), 'unloaded' (turned on but not
 * loaded: mid-reload, or it failed to load) or 'missing' (not installed). */
function coreLine(spec, state) {
  if (state === 'unloaded') return { text: `${spec.name} didn't load, so ${spec.hides}.`, button: 'Reload it', action: 'reload' };
  if (state === 'missing') return { text: `${spec.name} isn't installed, so ${spec.hides}.`, button: 'Open community plugins', action: 'settings' };
  return { text: `${spec.name} is off, so ${spec.hides}.`, button: 'Turn it on', action: 'enable' };
}

/* Which core plugins are missing, each with its line: [{ key, id, name, state, text, button, action }].
 * A plugin counts as there only when it is LOADED (app.plugins.plugins[id]),
 * not merely listed as enabled: one that is turned on but did not load is
 * named too (2.2.1, R3-18). `without` (the qualification's stand-in for
 * "off") counts as off but offers no button for a plugin that is loaded. */
function missingCore(app, without) {
  const plugins = (app && app.plugins) || {};
  const manifests = plugins.manifests || {};
  const loaded = plugins.plugins || {};
  const enabled = plugins.enabledPlugins && typeof plugins.enabledPlugins.has === 'function' ? plugins.enabledPlugins : null;
  const out = [];
  for (const spec of CORE) {
    const id = Suite.IDS[spec.key];
    const isLoaded = !!loaded[id];
    const simulatedOff = !!(without && without.has(id));
    if (isLoaded && !simulatedOff) continue;
    const state = isLoaded || (enabled && enabled.has(id)) ? 'unloaded' : manifests[id] ? 'off' : 'missing';
    const line = coreLine(spec, isLoaded ? 'off' : state);
    out.push(Object.assign({ key: spec.key, id, name: spec.name, state: isLoaded ? 'loaded' : state }, line, isLoaded ? { button: null, action: null } : {}));
  }
  return out;
}

/* Turn a core plugin on, after the member clicked "Turn it on". Returns true when it is loaded. */
async function enableCore(app, id) {
  const plugins = app && app.plugins;
  if (!plugins || typeof plugins.enablePluginAndSave !== 'function') return false;
  try {
    await plugins.enablePluginAndSave(id);
    return !!(plugins.plugins && plugins.plugins[id]);
  } catch (e) {
    console.warn(`ICOR Focus: could not turn on ${id}`, e);
    return false;
  }
}

/* Load a core plugin that is turned on but did not load, after the member clicked "Reload it".
 * Its saved on/off setting is left as it is. Returns true when it is loaded. */
async function reloadCore(app, id) {
  const plugins = app && app.plugins;
  if (!plugins || typeof plugins.enablePlugin !== 'function') return false;
  try {
    if (typeof plugins.disablePlugin === 'function') await plugins.disablePlugin(id);
    await plugins.enablePlugin(id);
    return !!(plugins.plugins && plugins.plugins[id]);
  } catch (e) {
    console.warn(`ICOR Focus: could not reload ${id}`, e);
    return false;
  }
}

/* Settings → Community plugins. */
function openCommunityPlugins(app) {
  const s = app && app.setting;
  if (!s || typeof s.open !== 'function') return false;
  s.open();
  if (typeof s.openTabById === 'function') s.openTabById('community-plugins');
  return true;
}

module.exports = { CORE, coreLine, missingCore, enableCore, reloadCore, openCommunityPlugins };
