// Generates index.html, the overview page, from tokens.json and the component previews.
// Run: node scripts/overview.mjs   (npm run build runs it last)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const T = JSON.parse(read('tokens/tokens.json'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const val = (v, th) => (typeof v === 'string' ? v : v[th] ?? v.ink).replace(/^\{(.+)\}$/, 'same as $1');

const comps = fs.readdirSync(path.join(root, 'components')).sort()
  .filter((c) => fs.existsSync(path.join(root, 'components', c, 'preview.html')))
  .map((name) => {
    const meta = read(`components/${name}/preview.html`).match(/@dsCard(.*?)-->/)[1];
    const get = (k) => (meta.match(new RegExp(k + '="([^"]*)"')) || [])[1];
    return { name, group: get('group') || 'Brand', subtitle: decode(get('subtitle') || 'The cover art') };
  });
const sw = (th) => T.color.tokens.map((c) => `<li><span class="sw" style="background:var(--${c.name})"></span><span><b>${c.name}</b><code>${esc(val(c.value, th))}</code></span></li>`).join('');
const usage = T.color.tokens.map((c) => `<tr><th scope="row"><code>${c.name}</code></th><td>${esc(c.usage)}</td></tr>`).join('');
const samples = { 'display-xl': "Your practice's growth, on one desk.", 'display-lg': 'Send a recording. Get clips back.', 'display-md': 'Three steps, one desk.', metric: '412', kicker: 'USAGE · THIS PERIOD', label: 'MIN · /desk/core', data: '2026-12-01   120   40', code: 'open /desk/content-engine', aside: 'Built for people who would rather be doing the work.' };
const types = T.type.groups.flatMap((g) => g.styles).map((s) => `<div class="ty"><span class="meta">${s.name} · ${s.fontSize}/${s.lineHeight} · ${s.fontWeight}</span><span class="${s.name}">${esc(samples[s.name] || 'Charged only for finished work. Free when nothing was made.')}</span></div>`).join('');
const sp = T.spacing.tokens.map((s) => `<li><span class="bar" style="width:var(--${s.name})"></span><code>${s.name}</code><span>${s.value}</span></li>`).join('');
const ra = T.radius.tokens.map((s) => `<li><span class="rad" style="border-radius:var(--${s.name})"></span><code>${s.name}</code><span>${s.value}</span></li>`).join('');
const cs = ['Brand', 'Actions', 'Inputs', 'Desk', 'Windows', 'Metering', 'Site'].map((g) => `<div class="grp"><h3 class="title">${g}</h3><ul>` + comps.filter((c) => c.group === g).map((c) => `<li><a href="gallery/index.html#${c.name}">${c.name}</a><span>${esc(c.subtitle)}</span></li>`).join('') + '</ul></div>').join('');
const art = read('components/Cover/preview.html').match(/<svg viewBox="0 0 480 288"[\s\S]*?<\/svg>/)[0].replace(/<!--[\s\S]*?-->\s*/g, '').replace(/class="bar"/g, 'class="bar-p"').replace('width="480" height="288"', 'aria-hidden="true"');
const logo = (f, label) => read('assets/logos/' + f).replace(/<title[\s\S]*?<\/title>\s*|<desc[\s\S]*?<\/desc>\s*/g, '').trim().replace(/aria-labelledby="[^"]*"/, `aria-label="${label}"`);
const link = (href, title, text) => `<a class="card" href="${href}"><b class="title">${title}</b><span class="small">${text}</span></a>`;

const page = `<!doctype html>
<html lang="en" data-theme="ink">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>PracticeOS design system</title>
<link rel="icon" href="assets/logos/practiceos-mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="tokens/tokens.css">
<style>
*{box-sizing:border-box}
body{margin:0;background:var(--desk);color:var(--text);font-family:var(--font-sans)}
main{max-width:1200px;margin:0 auto;padding:var(--space-6) var(--space-5) var(--space-9)}
section{padding-top:var(--space-8)}
h1,h2,h3,p,ul{margin:0;padding:0} ul{list-style:none}
h2{margin-bottom:var(--space-3)}
.lede{color:var(--text-muted);max-width:640px;margin-bottom:var(--space-5)}
.hero{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr));gap:var(--space-6);align-items:center;padding-top:var(--space-5)}
.hero svg{width:100%;height:auto;display:block} .hero h1{margin-bottom:var(--space-4);text-wrap:balance}
.frame{fill:none;stroke:var(--accent);stroke-width:1.5}.win{stroke:var(--desk);stroke-width:6;paint-order:stroke}.foundation{fill:var(--chip)}.system{fill:var(--layer-system)}.human{fill:var(--accent)}.bar-p{fill:var(--desk)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:var(--space-4)}
.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(440px,100%),1fr));gap:var(--space-5)}
.card,.panel{background:var(--window);color:var(--text);border-radius:var(--radius-lg);box-shadow:inset 0 0 0 1px var(--hairline);padding:var(--space-5)}
.card{display:flex;flex-direction:column;gap:var(--space-2);text-decoration:none} .card span{color:var(--text-muted)}
.card:hover{box-shadow:inset 0 0 0 1px var(--control-line)}
a:focus-visible{outline:2px solid var(--focus-ring);outline-offset:2px}
.layer{width:48px;height:12px;border-radius:var(--radius-pill);display:block}
.sws{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:var(--space-3);margin-top:var(--space-4)}
.sws li{display:flex;gap:var(--space-3);align-items:center;min-width:0} .sws li>span:last-child{min-width:0}
.sw{width:40px;height:40px;flex:none;border-radius:var(--radius-md);box-shadow:inset 0 0 0 1px var(--control-line)}
.sws b{display:block;font-size:14px;line-height:20px} code{font:400 12px/18px var(--font-mono);overflow-wrap:anywhere} .sws code{color:var(--text-muted)}
table{border-collapse:collapse;width:100%;font-size:14px;line-height:22px} th,td{text-align:left;vertical-align:top;padding:var(--space-2) var(--space-3) var(--space-2) 0;border-top:1px solid var(--hairline)} td{color:var(--text-muted)}
details{margin-top:var(--space-5)} summary{cursor:pointer;font-weight:700}
.ty{padding:var(--space-4) 0;border-top:1px solid var(--hairline);display:flex;flex-direction:column;gap:var(--space-2);overflow-wrap:anywhere} .meta{font:500 12px/18px var(--font-mono);color:var(--text-muted)}
.aside{border-left:2px solid var(--accent);padding-left:var(--space-4)}
.scale li{display:flex;align-items:center;gap:var(--space-3);padding:var(--space-2) 0;font-size:14px} .scale li>span:last-child{color:var(--text-muted)}
.bar{height:12px;background:var(--signal);border-radius:3px;flex:none} .rad{width:56px;height:40px;flex:none;background:var(--chip);box-shadow:inset 0 0 0 1px var(--accent)}
.logo{display:flex;flex-direction:column;gap:var(--space-4)} .logo svg{height:96px;width:auto;max-width:100%;align-self:flex-start}
.grp{padding:var(--space-4) 0;border-top:1px solid var(--hairline)} .grp ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:var(--space-4);margin-top:var(--space-3)}
.grp li{display:flex;flex-direction:column;font-size:14px;line-height:22px} .grp li span{color:var(--text-muted)} .grp a{color:var(--signal);font-weight:700}
.rules{display:grid;gap:var(--space-3)} .rules li{padding-left:28px;position:relative} .rules li::before{content:"";position:absolute;left:0;top:11px;width:12px;height:4px;border-radius:var(--radius-pill);background:var(--accent)}
@media (max-width:600px){.display-xl{font-size:42px;line-height:46px}.display-lg{font-size:34px;line-height:40px}.display-md{font-size:30px;line-height:36px}}
</style>
</head>
<body>
<main>
<div class="hero">
<div>
<h1 class="display-xl">PracticeOS design system</h1>
<p class="body-lg lede">One visual system for everything the product makes. The mark is a framed desk with three layers on it, so the product is a framed desk with windows on it.</p>
</div>
${art}
</div>

<section>
<h2 class="display-md">Working templates</h2>
<p class="body lede">These run on the real components, not pictures of them.</p>
<div class="grid">
${link('app/index.html', 'The desk', `The app console: draggable windows, Stack, command line, Pace and Minutes.`)}
${link('site/index.html', 'Sales site', `Home page with the live desk in its hero.`)}
${link('site/pricing.html', 'Pricing', `Plans by product family, read from config.`)}
${link('gallery/index.html', 'Component gallery', `All ${comps.length} previews on one page.`)}
</div>
</section>

<section>
<h2 class="display-md">Three layers</h2>
<p class="body lede">Every window belongs to one layer, and its title bar lights that bar.</p>
<div class="grid">
<div class="panel"><span class="layer" style="background:var(--layer-human)"></span><h3 class="title" style="margin-top:var(--space-4)">Human</h3><p class="small">Weekly Call, Start here, Resources, Talk to a person.</p></div>
<div class="panel"><span class="layer" style="background:var(--layer-system)"></span><h3 class="title" style="margin-top:var(--space-4)">System</h3><p class="small">Content Engine, Growth System, Launch, Paid Ads, API and MCP.</p></div>
<div class="panel"><span class="layer" style="background:var(--layer-foundation)"></span><h3 class="title" style="margin-top:var(--space-4)">Foundation</h3><p class="small">Practice Core, Billing, Account.</p></div>
</div>
</section>

<section>
<h2 class="display-md">Logo</h2>
<p class="body lede">Use only these files, or the Logo component in a UI. Clear space on every side is the height of the OS chip.</p>
<div class="grid">
<div class="panel logo" style="background:var(--desk)">${logo('practiceos-logo-dark-bg.svg', 'PracticeOS lockup for Ink')}<span class="meta">practiceos-logo-dark-bg.svg</span></div>
<div class="panel logo" data-theme="paper">${logo('practiceos-logo-primary-horizontal.svg', 'PracticeOS lockup for Paper')}<span class="meta">practiceos-logo-primary-horizontal.svg</span></div>
<div class="panel logo">${logo('practiceos-mark.svg', 'PracticeOS mark')}<span class="meta">practiceos-mark.svg</span></div>
</div>
</section>

<section>
<h2 class="display-md">Colour</h2>
<p class="body lede">Ink is the default. Paper is for long reading: terms, docs, receipts and invoices.</p>
<div class="two">
<div class="panel" data-theme="ink"><h3 class="heading">Ink</h3><ul class="sws">${sw('ink')}</ul></div>
<div class="panel" data-theme="paper"><h3 class="heading">Paper</h3><ul class="sws">${sw('paper')}</ul></div>
</div>
<details><summary>When to use each colour</summary><table><tbody>${usage}</tbody></table></details>
</section>

<section>
<h2 class="display-md">Type</h2>
<p class="body lede">Nunito carries everything human. Spline Sans Mono is the system voice.</p>
${types}
</section>

<section>
<h2 class="display-md">Space and shape</h2>
<p class="body lede">A 4px base, and radii taken from the mark.</p>
<div class="two"><ul class="panel scale">${sp}</ul><ul class="panel scale">${ra}</ul></div>
</section>

<section>
<h2 class="display-md">Rules that hold everywhere</h2>
<ul class="rules body" style="margin-top:var(--space-4);max-width:760px">
<li>The customer word is minutes. Never tokens or credits.</li>
<li>One focused window, and one primary button per window.</li>
<li>No gradients, glows, dotted grids, traffic-light dots or emoji.</li>
<li>No real client data and no invented stats. Prices live in plan config, never in a component.</li>
<li>Private Practice Collective LLC appears only in fine print and legal pages.</li>
</ul>
</section>

<section>
<h2 class="display-md">Components</h2>
<p class="body lede">${comps.length} previews, grouped by the job they do.</p>
${cs}
</section>
</main>
</body>
</html>
`;
fs.writeFileSync(path.join(root, 'index.html'), page);
console.log('index.html written (' + comps.length + ' components)');
