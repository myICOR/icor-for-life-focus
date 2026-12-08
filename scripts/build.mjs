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
 * Objects' `node kit/sync.mjs <this repo>` writes it. The build keeps that block exactly as it is, right after
 * 'use strict', so every module in src/ can use `IcorKit`; it never makes or edits it. To take a new kit: sync,
 * then build. */

import { existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ENTRY = 'plugin';
const KIT_BLOCK = /\/\* ICOR kit: BEGIN[^\n]*\*\/\n[\s\S]*?\/\* ICOR kit: END \*\//;

/** The ICOR kit as main.js carries it (the block kit/sync.mjs wrote). Throws when main.js has none. */
export function kitBlock(main = existsSync(resolve(repo, 'main.js')) ? readFileSync(resolve(repo, 'main.js'), 'utf8') : '') {
  const m = KIT_BLOCK.exec(main);
  if (!m) throw new Error("main.js has no ICOR kit: run node <ICOR Objects>/kit/sync.mjs <this repo> (it puts the kit after 'use strict'), then build again");
  return m[0];
}

export function build() {
  const kit = kitBlock();
  const names = readdirSync(resolve(repo, 'src')).filter((n) => n.endsWith('.js')).sort();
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
  let out;
  try { out = build(); } catch (e) { console.error(`FAIL ${e.message}`); process.exit(1); }
  const target = resolve(repo, 'main.js');
  const css = resolve(repo, 'styles.css');
  let dense;
  try { dense = stylesWithSide(stylesWithDense()); } catch (e) { console.error(`FAIL ${e.message}`); process.exit(1); }
  if (process.argv.includes('--check')) {
    const now = readFileSync(target, 'utf8');
    if (now !== out) { console.error('FAIL main.js is not what src/ builds: run npm run build'); process.exit(1); }
    if (readFileSync(css, 'utf8') !== dense) { console.error('FAIL styles.css does not carry vendor/inklinerl.css and src/daily-side.css: run npm run build'); process.exit(1); }
    console.log('OK main.js matches src/, styles.css carries the INKLINERL dense layer and the daily side');
  } else {
    writeFileSync(target, out);
    writeFileSync(css, dense);
    console.log(`OK main.js (${out.length} bytes), styles.css with the INKLINERL dense layer`);
  }
}
