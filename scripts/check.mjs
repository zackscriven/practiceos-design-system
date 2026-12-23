// Repo checks: legacy terms, price placement, plan config, generated files, links.
// Run: node scripts/check.mjs   (npm run check)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const fail = (m) => problems.push(m);
const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'vendor', 'fonts'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
};
const rel = (p) => path.relative(root, p).split(path.sep).join('/');
const files = walk(root).map(rel);
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const generated = new Set(['components/bundle.js', 'config/plans.js', 'gallery/index.html', 'index.html', 'package-lock.json', 'tokens/tokens.css']);

// 1. Legacy and banned terms in anything that ships to customers.
const shipped = files.filter((f) => /^(components\/src\/|app\/|site\/)/.test(f) || /^components\/[^/]+\/(preview\.html)$/.test(f));
const banned = [
  [/Playfair|font-serif/i, 'retired serif'],
  [/Private Practice CRM/i, 'retired product name'],
  [/\bcredits?\b/i, 'customer word is "minutes"'],
  [/\bZack\b|zack@|\bLeah\b|leah@/i, 'real people in demo data'],
  [/HIPAA[- ]compliant/i, 'unqualified compliance claim'],
  [/\$[1-9]\d*/, 'real price in a design-system asset (use $XX)'],
];
for (const f of shipped) {
  const t = read(f);
  for (const [re, why] of banned) {
    const m = t.match(re);
    if (m) fail(`${f}: "${m[0]}" (${why})`);
  }
}

// 2. Names that may appear only in the tribute and its credits.
const nodAllowed = new Set(['README.md', 'AGENTS.md', 'scripts/check.mjs', 'docs/tribute-adam-robinson.md', 'docs/metering-and-pricing.md', 'docs/brand-book.md', 'docs/interface-spec.md', 'components/src/app.jsx', 'components/InMemory/README.md', 'components/InMemory/preview.html', 'components/index.d.ts', 'gallery/index.html', 'components/bundle.js', 'index.html']);
for (const f of files) {
  if (!/\.(md|html|jsx|js|json|css|ts|svg)$/.test(f) || nodAllowed.has(f)) continue;
  const m = read(f).match(/MoltSets|RB2B|Retention\.com|Adam Robinson/);
  if (m) fail(`${f}: "${m[0]}" is allowed only in the tribute and its credits`);
}

// 3. Plan config: no sensitive keys, at most one featured plan, sane prices.
const cfg = JSON.parse(read('config/plans.example.json'));
if (/markup|multiplier|margin|cost/i.test(JSON.stringify(cfg))) fail('config/plans.example.json: markup, margin or cost data does not belong in a public repo');
const plans = cfg.families.flatMap((f) => f.plans);
const ids = plans.map((p) => p.id);
if (new Set(ids).size !== ids.length) fail('config/plans.example.json: duplicate plan ids');
if (plans.filter((p) => p.featured).length > 1) fail('config/plans.example.json: feature at most one plan');
for (const p of plans) if (!(p.price === null || p.price === 'custom' || (typeof p.price === 'number' && p.price >= 0))) fail(`config/plans.example.json: bad price for ${p.id}`);
if (!['proposed', 'decided'].includes(cfg.status)) fail('config/plans.example.json: status must be "proposed" or "decided"');

// 4. Every component folder has a README and a preview.
for (const d of fs.readdirSync(path.join(root, 'components'), { withFileTypes: true })) {
  if (!d.isDirectory() || d.name === 'src') continue;
  const dir = `components/${d.name}`;
  if (!files.includes(`${dir}/preview.html`)) fail(`${dir}: missing preview.html`);
  if (d.name !== 'Cover' && !files.includes(`${dir}/README.md`)) fail(`${dir}: missing README.md`);
}

// 5. Generated files are current.
const before = new Map([...generated].filter((f) => files.includes(f) || fs.existsSync(path.join(root, f))).map((f) => [f, read(f)]));
execFileSync(process.execPath, [path.join(root, 'scripts/tokens.mjs')], { stdio: 'ignore' });
execFileSync(process.execPath, [path.join(root, 'scripts/build.mjs')], { stdio: 'ignore' });
execFileSync(process.execPath, [path.join(root, 'scripts/overview.mjs')], { stdio: 'ignore' });
for (const [f, t] of before) if (f !== 'package-lock.json' && read(f) !== t) fail(`${f}: out of date, run npm run build and commit`);

// 6. Relative markdown links resolve.
for (const f of files.filter((x) => x.endsWith('.md'))) {
  for (const m of read(f).matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)(#[^)]*)?\)/g)) {
    if (!fs.existsSync(path.resolve(root, path.dirname(f), m[1]))) fail(`${f}: broken link ${m[1]}`);
  }
}

if (problems.length) {
  console.error(problems.map((p) => '✗ ' + p).join('\n'));
  console.error(`\n${problems.length} problem(s).`);
  process.exit(1);
}
console.log(`check passed (${files.length} files).`);
