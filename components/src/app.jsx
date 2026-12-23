import { Kicker, Button } from './core.jsx';
import { ResourceGrid } from './data.jsx';
import { useDesk } from './shell.jsx';
import { demo } from './demo.jsx';
const React = window.React;

/* The app-console layer: windows that only the real console needs, plus helpers that turn
   config/plans.json into PlanCard props. Fixtures still come from demo.jsx. */

/* ---------- In memory: a nod to Adam Robinson and the MoltSets pattern ---------- */
const LEARNED = [
  ['A desktop of product windows', 'Windows on a framed desk, with our own chrome'],
  ['Usage you can watch burn', 'Minutes, in every window and in the layer bar'],
  ['Pay for what gets made', 'Charged only for finished work, free when nothing is made'],
  ['Try before you pay', 'Free to explore, pay to render'],
  ['A limit that cools down', 'Pace is a rolling window, never a wall'],
];
export const TRIBUTE_URL = 'https://github.com/zackscriven/practiceos-design-system/blob/main/docs/tribute-adam-robinson.md';

export function InMemory() {
  return (
    <div className="pos-col" style={{ gap: 16 }}>
      <Kicker pip="accent">In memory</Kicker>
      <span className="heading">Adam Robinson</span>
      <p className="body" style={{ margin: 0 }}>
        Adam founded RB2B and Retention.com, and most recently launched MoltSets, a data product for AI agents whose app is a desktop of product windows, each showing its usage and the way to get more. He built in public and shared what he learned.
      </p>
      <p className="body" style={{ margin: 0 }}>
        This console learned its window pattern and its pricing and usage model from that work. The look, the words and the pace numbers are ours.
      </p>
      <div className="pos-list" role="list">
        {LEARNED.map(([seen, ours]) => (
          <div key={seen} role="listitem" className="pos-keyrow" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.2fr)', alignItems: 'start' }}>
            <span className="pos-keyrow__name">{seen}</span>
            <span className="pos-field__hint">{ours}</span>
          </div>
        ))}
      </div>
      <p className="pos-hero__aside">Thank you for building in the open, Adam.</p>
      <div className="pos-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <span className="pos-field__hint" style={{ maxWidth: 360 }}>PracticeOS is not affiliated with or endorsed by MoltSets, RB2B, Retention.com or Adam's family.</span>
        <Button variant="secondary" size="sm" onClick={() => window.open(TRIBUTE_URL, '_blank', 'noopener')}>Read the full note</Button>
      </div>
    </div>
  );
}

/* ---------- Resources: the grid, ending in one quiet nod ---------- */
export function ResourcesBody() {
  const desk = useDesk();
  const items = demo.resources.map((r) => ({ ...r }));
  return (
    <div className="pos-col" style={{ gap: 16 }}>
      <ResourceGrid items={items} />
      <div className="pos-row" style={{ justifyContent: 'flex-end' }}>
        <Button variant="quiet" size="sm" onClick={() => desk.open('in-memory')}>In memory</Button>
      </div>
    </div>
  );
}

/* ---------- Console windows: the demo desk plus Resources and In memory ---------- */
export function consoleWindows() {
  const base = demo.deskWindows();
  return [
    ...base,
    { id: 'resources', title: 'Resources', chip: 'RS', layer: 'human', path: '/desk/resources', stack: false, render: () => <ResourcesBody />, x: 152, y: 72, w: 620, h: 400, open: false, z: 1 },
    { id: 'in-memory', title: 'In memory', chip: 'IM', layer: 'human', path: '/desk/in-memory', stack: false, render: () => <InMemory />, x: 168, y: 8, w: 620, h: 752, open: false, z: 1 },
  ];
}

/* ---------- plans config -> PlanCard props ---------- */
const money = (n) => (n === null || n === undefined ? '$XX' : '$' + Number(n).toLocaleString('en-US'));
const toCard = (p) => ({
  name: p.name,
  price: p.price === 'custom' ? 'Custom' : money(p.price),
  prefix: p.from ? 'FROM' : undefined,
  per: p.price === 'custom' || p.price === 0 ? '' : p.per || '/ MO',
  unit: p.unit,
  who: p.who,
  points: p.points || [],
  cta: p.cta,
  featured: !!p.featured,
});
/* The plan config, grouped by product family: props for PlanFamilies. */
export function familiesFromConfig(cfg) {
  return ((cfg && cfg.families) || []).map((f) => ({ name: f.name, lede: f.lede, plans: f.plans.map(toCard) }));
}
/* Every plan in one flat list: props for Ladder. */
export function plansFromConfig(cfg) {
  return familiesFromConfig(cfg).reduce((all, f) => all.concat(f.plans), []);
}
