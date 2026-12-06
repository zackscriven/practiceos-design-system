// Generates tokens/tokens.css from tokens/tokens.json (the source of truth).
// Run: node scripts/tokens.mjs   (npm run tokens)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const t = JSON.parse(fs.readFileSync(path.join(root, 'tokens/tokens.json'), 'utf8'));
const themes = t.color.themes.map((x) => x.id);
const alias = (v) => v.replace(/^\{([\w-]+)\}$/, 'var(--$1)');
const pick = (v, id) => (typeof v === 'string' ? alias(v) : alias(v[id] ?? v[themes[0]]));

const out = [`/* ${t.name} — generated from tokens/tokens.json. Do not edit by hand: run \`npm run tokens\`. */`];

themes.forEach((id, i) => {
  const sel = i === 0 ? `:root, [data-theme="${id}"]` : `[data-theme="${id}"]`;
  out.push(`${sel} {`);
  for (const c of t.color.tokens) out.push(`  --${c.name}: ${pick(c.value, id)};`);
  for (const s of t.shadow.tokens) out.push(`  --${s.name}: ${pick(s.value, id)};`);
  out.push('}');
});

out.push(':root {');
for (const fam of ['spacing', 'radius', 'size', 'zIndex']) for (const k of t[fam].tokens) out.push(`  --${k.name}: ${k.value};`);
for (const [k, v] of Object.entries(t.type.families)) out.push(`  --font-${k}: ${v};`);
out.push('}');

for (const g of t.type.groups) {
  for (const s of g.styles) {
    const parts = [`font-family: var(--font-${g.family})`, `font-size: ${s.fontSize}`, `line-height: ${s.lineHeight}`, `font-weight: ${s.fontWeight}`];
    if (s.letterSpacing) parts.push(`letter-spacing: ${s.letterSpacing}`);
    if (s.fontStyle) parts.push(`font-style: ${s.fontStyle}`);
    out.push(`.${s.name} { ${parts.join('; ')}; }`);
  }
}
for (const f of t.type.fonts) {
  out.push(`@font-face { font-family: "${f.family}"; src: url("../${f.file}") format("woff2"); font-weight: ${f.weight}; font-style: ${f.style}; font-display: swap; }`);
}
fs.writeFileSync(path.join(root, 'tokens/tokens.css'), out.join('\n') + '\n');
console.log('tokens/tokens.css written');
