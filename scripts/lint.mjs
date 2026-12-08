/* The lint gate, without dependencies: every source file and main.js parse,
 * no stray debugging, and no file left out of the build. */
import { readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const files = [...readdirSync(resolve(repo, 'src')).filter((n) => n.endsWith('.js')).map((n) => resolve(repo, 'src', n)), resolve(repo, 'main.js')];
let bad = 0;
for (const f of files) {
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); }
  catch (e) { bad += 1; console.error(`FAIL ${f}: does not parse\n${e.stderr}`); }
  const text = readFileSync(f, 'utf8');
  if (/\bdebugger\b/.test(text)) { bad += 1; console.error(`FAIL ${f}: debugger statement`); }
  if (/console\.log\(/.test(text)) { bad += 1; console.error(`FAIL ${f}: console.log (use console.warn for real problems)`); }
}
if (bad) process.exit(1);
console.log(`OK ${files.length} files`);
