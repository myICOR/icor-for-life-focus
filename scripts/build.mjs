/* Joins src/*.js into main.js: a tiny module table, no dependencies, no
 * transpiling. Each file is CommonJS (`require('./x')`, `module.exports`);
 * `require('obsidian')` goes to Obsidian's own. The output is committed, so
 * the public repository builds and installs without a build step.
 *
 *   node scripts/build.mjs          write main.js
 *   node scripts/build.mjs --check  fail when main.js is not what src/ builds
 *
 * THE ICOR KIT (2.1.0). The kit every ICOR for Life plugin shares (schemaOf, typeOf, folderOf, stageOfFolder,
 * typeColor, dailyFolder) sits at the top of main.js, between "ICOR kit: BEGIN" and "ICOR kit: END", as ICOR
 * Objects' `node kit/sync.mjs <this repo>` writes it. The build takes that block from src/icor-kit.js (not a module:
 * it is never wrapped like the others) and puts it, exactly as it is, right after 'use strict', so every module in
 * src/ can use `IcorKit`; it never makes or edits it. The build needs no main.js and no styles.css to make main.js:
 * a clean checkout (npm ci, then npm run build, which is what the community directory's build verification runs)
 * makes the same main.js from the repository's own files. To take a new kit: sync, then build; a kit the sync
 * wrote into main.js is taken over into src/icor-kit.js by the build. */

import { existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ENTRY = 'plugin';
const MAIN = resolve(repo, 'main.js');
const KIT = resolve(repo, 'src', 'icor-kit.js');
const KIT_BLOCK = /\/\* ICOR kit: BEGIN[^\n]*\*\/\n[\s\S]*?\/\* ICOR kit: END \*\//;
const kitVersionOf = (block) => (/ICOR kit (\d+)\.(\d+)\.(\d+),/.exec(block) || []).slice(1).map(Number);
const newer = (a, b) => { for (let i = 0; i < 3; i += 1) { if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0); } return false; };

/** The ICOR kit as src/icor-kit.js holds it (the block kit/sync.mjs writes). Throws when there is none. */
export function kitBlock(text = existsSync(KIT) ? readFileSync(KIT, 'utf8') : '') {
  const m = KIT_BLOCK.exec(text);
  if (!m) throw new Error('src/icor-kit.js has no ICOR kit: run node <ICOR Objects>/kit/sync.mjs <this repo>, then build again');
  return m[0];
}

/** The kit block of a main.js that kit/sync.mjs wrote a newer kit into than src/icor-kit.js holds, or null. A main.js
 *  with the same kit, an older one or none (a clean checkout without main.js) never counts. */
export function syncedKit(main = existsSync(MAIN) ? readFileSync(MAIN, 'utf8') : '') {
  const m = KIT_BLOCK.exec(main);
  return m && newer(kitVersionOf(m[0]), kitVersionOf(kitBlock())) ? m[0] : null;
}

export function build() {
  const kit = kitBlock();
  const names = readdirSync(resolve(repo, 'src')).filter((n) => n.endsWith('.js') && n !== 'icor-kit.js').sort();
  const parts = [
    '/* ICOR Focus, built from src/ by scripts/build.mjs. Edit src/, then run `npm run build`. */',
    "'use strict';",
    '',
    kit,
    '',
    'const __focusModules = {};',
    'const __focusCache = {};',
    'function __focusRequire(name) {',
    "  if (!name.startsWith('./')) return require(name);",
    '  const key = name.slice(2);',
    '  if (__focusCache[key]) return __focusCache[key].exports;',
    '  const mod = { exports: {} };',
    '  __focusCache[key] = mod;',
    '  __focusModules[key](mod, mod.exports, __focusRequire);',
    '  return mod.exports;',
    '}',
  ];
  for (const n of names) {
    const key = n.replace(/\.js$/, '');
    const src = readFileSync(resolve(repo, 'src', n), 'utf8').replace(/^'use strict';\n/m, '');
    parts.push('', `/* ===== src/${n} ===== */`, `__focusModules[${JSON.stringify(key)}] = function (module, exports, require) {`, src.trimEnd(), '};');
  }
  parts.push('', `module.exports = __focusRequire('./${ENTRY}');`, 'module.exports.default = module.exports;', '');
  return parts.join('\n');
}

/* THE INKLINERL DENSE LAYER (2.5.0): vendor/inklinerl.css, written into styles.css between its markers, right
   before INKLINE's plugin kit, so the styles Focus ships carry it and depend on no other plugin. */
const DENSE_BEGIN = '/* INKLINERL dense layer: BEGIN. Written by scripts/build.mjs from vendor/inklinerl.css; never edit between BEGIN and END. */';
const DENSE_END = '/* INKLINERL dense layer: END */';
export function stylesWithDense(styles = readFileSync(resolve(repo, 'styles.css'), 'utf8')) {
  const block = `${DENSE_BEGIN}\n${readFileSync(resolve(repo, 'vendor', 'inklinerl.css'), 'utf8').trimEnd()}\n${DENSE_END}`;
  const a = styles.indexOf(DENSE_BEGIN), b = styles.indexOf(DENSE_END);
  if (a >= 0 && b > a) return styles.slice(0, a) + block + styles.slice(b + DENSE_END.length);
  const kit = styles.indexOf('/* INKLINE plugin kit: BEGIN');
  if (kit < 0) throw new Error('styles.css has no INKLINE plugin kit block to put the dense layer before');
  return styles.slice(0, kit) + block + '\n\n' + styles.slice(kit);
}

/* FOCUS'S DAILY SIDE (2.6.0): src/daily-side.css, written at the end of styles.css between its markers, after the
   kit's blocks (so it can lean on the kit's side look and never edits it). */
const SIDE_BEGIN = '/* ICOR Focus daily side: BEGIN. Written by scripts/build.mjs from src/daily-side.css; never edit between BEGIN and END. */';
const SIDE_END = '/* ICOR Focus daily side: END */';
export function stylesWithSide(styles) {
  const block = `${SIDE_BEGIN}\n${readFileSync(resolve(repo, 'src', 'daily-side.css'), 'utf8').trimEnd()}\n${SIDE_END}`;
  const a = styles.indexOf(SIDE_BEGIN), b = styles.indexOf(SIDE_END);
  if (a >= 0 && b > a) return styles.slice(0, a) + block + styles.slice(b + SIDE_END.length);
  return `${styles.trimEnd()}\n\n${block}\n`;
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const check = process.argv.includes('--check');
  const synced = syncedKit();
  if (synced && check) { console.error(`FAIL main.js carries ICOR kit ${kitVersionOf(synced).join('.')}, newer than src/icor-kit.js: run npm run build (it takes the kit over)`); process.exit(1); }
  if (synced) {
    writeFileSync(KIT, readFileSync(KIT, 'utf8').replace(KIT_BLOCK, () => synced));
    console.log(`OK took ICOR kit ${kitVersionOf(synced).join('.')} from main.js into src/icor-kit.js`);
  }
  let out;
  try { out = build(); } catch (e) { console.error(`FAIL ${e.message}`); process.exit(1); }
  const target = MAIN;
  const css = resolve(repo, 'styles.css');
  /* styles.css is a source here too (Focus's own rules live in it; the build refreshes its generated blocks), so a
     checkout without it still builds main.js and leaves the styles alone. */
  let dense = null;
  if (existsSync(css) || check) {
    try { dense = stylesWithSide(stylesWithDense()); } catch (e) { console.error(`FAIL ${e.message}`); process.exit(1); }
  }
  if (check) {
    const now = existsSync(target) ? readFileSync(target, 'utf8') : '';
    if (now !== out) { console.error('FAIL main.js is not what src/ builds: run npm run build'); process.exit(1); }
    if (readFileSync(css, 'utf8') !== dense) { console.error('FAIL styles.css does not carry vendor/inklinerl.css and src/daily-side.css: run npm run build'); process.exit(1); }
    console.log('OK main.js matches src/, styles.css carries the INKLINERL dense layer and the daily side');
  } else {
    writeFileSync(target, out);
    if (dense !== null) writeFileSync(css, dense);
    console.log(`OK main.js (${out.length} bytes)${dense !== null ? ', styles.css with the INKLINERL dense layer' : ' (no styles.css here: left alone)'}`);
  }
}
