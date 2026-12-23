import { Button, Kicker, ChoiceGroup } from './core.jsx';
import { StatGrid, UsageChart, PlanStrip, ProductPanels, PRODUCT_TABS, Receipt, Box, KeyRow, MemberRow, StartHere, CodeBox, Steps, PlanFamilies, sampleUsage } from './data.jsx';
const React = window.React;

/* Demo fixtures for previews and showcase pages. Sample content only: every figure is a placeholder or labelled SAMPLE DATA. */
const usage = sampleUsage(30, 7);
const usage2 = sampleUsage(30, 19);

const ceStats = [
  { label: 'Used this period', value: '188', unit: 'MIN', note: '+24 since Monday', tone: 'signal' },
  { label: 'Free runs', value: '14', note: 'Nothing made, nothing charged' },
  { label: 'Minutes left', value: '412', unit: 'MIN', note: 'Never expire' },
];
const ceHow = {
  headline: 'Send a recording. Get clips back.',
  code: 'POST /v1/content/clips\n{\n  "source": "https://youtube.com/watch?v=VIDEO_ID",\n  "case_label": "CASE-0142",\n  "clips": 6\n}\n# Charged per finished minute. Nothing made, nothing charged.',
  steps: [
    { title: 'Send the source', body: 'Paste a link or upload a recording.' },
    { title: 'We cut and caption', body: 'Clips come back on your brand, ready to review.' },
    { title: 'Approve and post', body: 'Approve in one click. Posting runs on your schedule.' },
  ],
};
const plan = { plan: 'Free', note: 'FREE MINUTES NEVER EXPIRE · A PLAN ADDS A MONTHLY GRANT' };

const families = [
  { name: 'Therapist Websites', lede: 'A site of your own, with or without us looking after it.', plans: [
    { name: 'Free website', price: '$0', per: '', who: 'A therapist who needs a home online.', points: ['Hosted on a PracticeOS subdomain'], cta: 'Start free' },
    { name: 'Managed website', price: '$XX', prefix: 'FROM', who: 'A therapist who wants it looked after.', points: ['We manage the site for you', 'Month to month'] },
  ] },
  { name: 'PracticeOS Platform', lede: 'Your own PracticeOS account, for running the front office.', plans: [
    { name: 'PracticeOS Platform', price: '$XX', prefix: 'FROM', who: 'A practice that wants everything in one place.', points: ['Contacts, booking and follow-up', 'Texts, calls and AI features billed as you use them', 'Month to month'] },
  ] },
  { name: 'Content Engine, self-service', lede: 'You make the clips. Exploring is free; minutes are charged only for finished work.', plans: [
    { name: 'Starter', price: '$XX', unit: 'XXX MIN / MONTH', who: 'Someone starting to publish.', points: ['Monthly minute grant', 'Add-ons by the minute'] },
    { name: 'Pro', price: '$XX', unit: 'X,XXX MIN / MONTH', who: 'Someone who publishes every week.', points: ['Bigger grant, faster pace', 'Add-ons by the minute'] },
  ] },
  { name: 'Managed by us', lede: 'We build it, make it and run it with you.', plans: [
    { name: 'Growth', price: '$XXX', who: 'A practice that wants more of the right clients.', points: ['Website, landing pages and ad setup', 'Automated intake and follow-up', 'Weekly growth session', 'Ad spend is paid straight to the platforms'] },
    { name: 'Studio', price: '$XXX', who: 'People who would rather record than edit.', points: ['Managed Content Engine', '12 posts a month, cut, captioned and scheduled', '1 hour of remote production support a month', 'You own the content'] },
    { name: 'Max', price: '$XXX', who: 'Weekly content, with growth included.', points: ['Weekly production', 'Unlimited edits, posts and revisions', 'Email marketing', 'Everything in Growth'] },
  ] },
];
const plans = families.reduce((all, f) => all.concat(f.plans), []);

const paceMeters = [
  { label: 'Clips · 5-hour window', used: 6, limit: 20 },
  { label: 'Edit minutes · 7-day window', used: 140, limit: 600, unit: 'MIN' },
];
const minutesParts = [
  { label: 'Plan grant', sub: 'RESETS ON BILLING DATE', value: 300, color: 'chart-charged' },
  { label: 'Yours to keep', sub: '62 BOUGHT · 50 FREE', value: 112, color: 'chart-free' },
];

const faq = [
  { topic: 'Minutes', q: 'What is a minute?', a: 'One minute of finished work on your account: editing, writing, building or reviewing. Every window shows its minutes by day, and Practice Core adds them up.' },
  { topic: 'Minutes', q: 'What if nothing gets made?', a: 'You are not charged. Runs that produce nothing show as free in your usage chart, so you can see them.' },
  { topic: 'Minutes', q: 'Do free minutes expire?', a: 'No. Free minutes and minutes you buy never expire. Your plan adds a monthly grant that resets on your billing date.' },
  { topic: 'Pace', q: 'Why is there a pace limit?', a: 'Pace keeps the system quick for everyone. It looks at a rolling 5-hour window and a rolling 7-day window. If you reach it, you cool down for a short while. Waiting is never charged.' },
  { topic: 'Plans', q: 'Can I cancel?', a: 'Monthly plans have no contract. You can cancel from Billing at any time.' },
  { topic: 'Privacy', q: 'Do you store client details?', a: 'Work is logged against a case label or client ID, never a name with clinical detail. Demo and example data never use real client information.' },
];

/* Window bodies */
function WeeklyCall(tab) {
  if (tab === 'Replays') {
    return (
      <div className="pos-list">
        {[['Growth Call · Dec 2', '58 MIN'], ['Growth Call · Nov 25', '61 MIN'], ['Growth Call · Nov 18', '55 MIN']].map(([t, d]) => (
          <div key={t} className="pos-keyrow" style={{ gridTemplateColumns: '1fr auto auto' }}>
            <span className="pos-keyrow__name">{t}</span><span className="pos-keyrow__meta">{d}</span><Button variant="quiet" size="sm">Watch</Button>
          </div>
        ))}
        <span className="pos-chart__note">SAMPLE DATA</span>
      </div>
    );
  }
  return (
    <div className="pos-col" style={{ gap: 12 }}>
      <Kicker pip="accent">Next call</Kicker>
      <span className="heading">Growth Call</span>
      <span className="pos-meter__value">WEDNESDAYS · BRING ONE QUESTION</span>
      <p style={{ margin: 0, fontSize: 15, lineHeight: '24px', fontWeight: 600, color: 'var(--text-muted)' }}>We work your question live. The replay lands in this window.</p>
      <div className="pos-row"><Button variant="primary" disabled>Join call</Button><Button variant="secondary">Add to calendar</Button></div>
      <span className="pos-field__hint">Join opens 10 minutes before the call.</span>
    </div>
  );
}

function Billing(tab) {
  if (tab === 'Payment method') return <Box kicker="Payment method" action={<Button variant="secondary" size="sm">Add a card</Button>}>No card on file.</Box>;
  if (tab === 'Invoices') return <Box kicker="Invoices">No invoices yet. Your first one appears here after you choose a plan.</Box>;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.7fr) minmax(0, 1fr)', gap: 20, alignItems: 'start' }}>
      <Receipt
        rows={[
          { name: 'Free plan', detail: 'XX FREE MINUTES · ONE TIME', amount: '$0.00', action: { label: 'Choose plan', variant: 'primary' } },
          { name: 'Content Engine minutes', detail: 'ADD-ON · NOT ADDED', amount: '—', action: { label: 'Add' } },
          { name: 'Paid Ads management', detail: 'ADD-ON · NOT ADDED', amount: '—', action: { label: 'Add' } },
          { name: 'Taxes', detail: 'CALCULATED AT CHECKOUT', amount: '—' },
        ]}
        total={{ name: 'Total today', amount: '$0.00' }}
      />
      <div className="pos-col" style={{ gap: 12 }}>
        <Box kicker="Next payment">None scheduled. You're on the free plan.</Box>
        <Box kicker="Payment method" action={<Button variant="secondary" size="sm">Add a card</Button>}>No card on file.</Box>
      </div>
    </div>
  );
}

function ApiMcp(tab) {
  if (tab === 'Claude connect') {
    return (
      <div className="pos-col">
        <Box kicker="Claude connect" action={<Button variant="quiet" size="sm" icon="out">How to connect</Button>}>Connect Claude to your account through MCP. Client secrets are shown once, when you create them.</Box>
        <KeyRow name="Claude Desktop" lastUsed="LAST USED TODAY" prefix="pos_mcp" last4="7c21" />
      </div>
    );
  }
  if (tab === 'How it works') return <CodeBox label="Request" code={'GET /v1/usage?window=content-engine\nAuthorization: Bearer pos_live_••••••••••3f9a\n# Keys are shown in full once, at creation.'} />;
  return (
    <div className="pos-col" style={{ gap: 8 }}>
      <div className="pos-row" style={{ justifyContent: 'space-between' }}><Button variant="primary" size="sm">Create key</Button><Button variant="danger" size="sm">Revoke everything</Button></div>
      <div className="pos-list">
        <KeyRow name="Website forms" lastUsed="LAST USED 2 DAYS AGO" last4="3f9a" />
        <KeyRow name="Zapier" lastUsed="NEVER USED" last4="b04e" />
      </div>
      <span className="pos-field__hint">A key is shown in full once, when you create it. After that, only its last four characters.</span>
    </div>
  );
}

function Account(tab) {
  if (tab === 'Details') return <Box kicker="Account">One account per domain. Everyone at your practice signs in to the same desk.</Box>;
  return (
    <div className="pos-col" style={{ gap: 8 }}>
      <div className="pos-row" style={{ justifyContent: 'space-between' }}><ChoiceGroup name="people" options={['All', 'Pending']} value="All" onChange={() => {}} /><Button variant="primary" size="sm">Invite people</Button></div>
      <div className="pos-list">
        <MemberRow initials="AQ" name="Avery Quinn" email="avery@yourpractice.com" role="Owner" joined="SEP 2026" lastActive="TODAY" />
        <MemberRow initials="JR" name="Jordan Reyes" email="jordan@yourpractice.com" role="Admin" joined="OCT 2026" lastActive="TODAY" />
      </div>
    </div>
  );
}

function Core(tab) {
  if (tab === 'Usage') return <UsageChart data={usage} sample />;
  if (tab === 'Plans') return <PlanFamilies families={families} contact="Need more? Talk to us." />;
  return (
    <div className="pos-col">
      <div className="pos-col" style={{ gap: 4 }}><span className="heading">Welcome back.</span><span className="pos-field__hint">Here's where your minutes went this period.</span></div>
      <StatGrid stats={[{ label: 'Minutes left', value: '412', unit: 'MIN', note: 'Never expire' }, { label: 'Used this period', value: '252', unit: 'MIN', note: '+31 since Monday', tone: 'signal' }]} />
      <div className="pos-list">
        {[['Content Engine', '188 MIN'], ['Growth System', '64 MIN']].map(([n, m]) => <div key={n} className="pos-keyrow" style={{ gridTemplateColumns: '1fr auto' }}><span className="pos-keyrow__name">{n}</span><span className="pos-meter__value">{m}</span></div>)}
      </div>
      <PlanStrip {...plan} />
    </div>
  );
}

const product = (over) => (tab) => <ProductPanels tab={tab} stats={ceStats} usage={usage} plan={plan} pricing={{ locked: true, slider: { label: over.unitLabel } }} how={ceHow} {...over} />;

const hero = {
  title: 'Your practice\u2019s growth, on one desk.',
  lede: 'Content, launches, ads and a weekly call with us. Each one opens in its own window, and you only pay for minutes of finished work.',
  fine: 'No card · free minutes never expire',
  aside: 'Built for people who would rather be doing the work.',
};
const proof = [
  { label: 'One unit, every window', value: 'MIN', note: 'CONTENT · ADS · LAUNCH · CALLS' },
  { label: 'If nothing is made', value: '$0', note: 'SHOWN AS FREE IN USAGE' },
  { label: 'Free minutes that expire', value: '0', note: 'YOURS TO KEEP' },
  { label: 'Referral commission', value: '30%', note: 'ON PAID PLANS' },
];
const howSteps = [
  { title: 'Start free', body: 'Make an account. No card. Your free minutes are waiting on the desk.' },
  { title: 'Open a window', body: 'Pick a product from the Stack. Each one shows its usage, its plans and how it works.' },
  { title: 'Work with us weekly', body: 'Bring questions to the weekly call. You approve the work, and you pay only for finished minutes.' },
];
const ways = [
  { chip: 'APP', label: 'The desk', sub: 'APP.PRACTICEOS.SITE' },
  { chip: 'API', label: 'REST API', sub: 'KEYS IN API AND MCP' },
  { chip: 'MCP', label: 'Claude, through MCP', sub: 'CLAUDE CONNECT' },
];
const resources = [
  { chip: 'QS', label: 'Quick start', sub: '5 MIN READ' },
  { chip: 'TP', label: 'Templates', sub: 'LIBRARY' },
  { chip: 'API', label: 'API docs', sub: 'REFERENCE' },
  { chip: 'MCP', label: 'MCP docs', sub: 'CLAUDE CONNECT' },
  { chip: 'UC', label: 'Use cases', sub: 'STORIES' },
  { chip: 'SD', label: 'Support docs', sub: 'HELP DESK' },
];

export const demo = {
  hero, proof, howSteps, ways, resources,
  usage, usage2, ceStats, ceHow, plan, plans, families, paceMeters, minutesParts, faq,
  pace: { meters: paceMeters, resetsIn: '4 h 32 m' },
  minutes: { parts: minutesParts },
  account: { initials: 'AQ', email: 'avery@yourpractice.com' },
  renderWeeklyCall: WeeklyCall, renderBilling: Billing, renderApi: ApiMcp, renderAccount: Account, renderCore: Core,
  renderProduct: product,
  deskWindows: () => [
    { id: 'core', title: 'Practice Core', stackLabel: 'Core', chip: 'PC', layer: 'foundation', path: '/desk/core', tabs: ['Overview', 'Usage', 'Plans'], render: Core, x: 40, y: 40, w: 560, h: 520, open: false, z: 1 },
    { id: 'billing', title: 'Billing', chip: 'BL', layer: 'foundation', path: '/desk/billing', tabs: ['Plan & add-ons', 'Payment method', 'Invoices'], render: Billing, x: 488, y: 232, w: 640, h: 376, z: 2 },
    { id: 'account', title: 'Account', chip: 'AC', layer: 'foundation', path: '/desk/account', tabs: ['People', 'Details'], render: Account, x: 120, y: 80, w: 620, h: 380, open: false, z: 1 },
    { id: 'content-engine', title: 'Content Engine', stackLabel: 'Content', chip: 'CE', layer: 'system', path: '/desk/content-engine', tabs: PRODUCT_TABS, render: product({ unitLabel: 'Content Engine minutes' }), x: 24, y: 16, w: 640, h: 576, z: 4 },
    { id: 'growth-system', title: 'Growth System', stackLabel: 'Growth', chip: 'GS', layer: 'system', path: '/desk/growth-system', tabs: PRODUCT_TABS, render: product({ unitLabel: 'Growth System minutes', usage: usage2 }), x: 64, y: 48, w: 640, h: 560, open: false, z: 1 },
    { id: 'launch', title: 'Launch', chip: 'LN', layer: 'system', path: '/desk/launch', tabs: PRODUCT_TABS, render: product({ unitLabel: 'Launch minutes' }), x: 96, y: 64, w: 640, h: 560, open: false, z: 1 },
    { id: 'paid-ads', title: 'Paid Ads', stackLabel: 'Ads', chip: 'AD', layer: 'system', path: '/desk/paid-ads', tabs: PRODUCT_TABS, render: product({ unitLabel: 'Paid Ads minutes', pricing: { locked: true, headline: 'Pick the minutes you need.', sub: 'Add-ons are sold per minute at one flat rate, on any paid plan.', slider: { label: 'Paid Ads minutes' } } }), x: 128, y: 80, w: 640, h: 560, open: false, z: 1 },
    { id: 'api', title: 'API and MCP', stackLabel: 'API & MCP', chip: 'API', layer: 'system', path: '/desk/api', tabs: ['Keys', 'Claude connect', 'How it works'], render: ApiMcp, x: 160, y: 96, w: 600, h: 420, open: false, z: 1 },
    { id: 'weekly-call', title: 'Weekly Call', chip: 'WC', layer: 'human', path: '/desk/weekly-call', tabs: ['Next call', 'Replays'], render: WeeklyCall, x: 696, y: 16, w: 432, h: 360, z: 3 },
    { id: 'start', title: 'Start here', chip: '01', layer: 'human', path: '/desk/start', render: () => <StartHere />, x: 200, y: 60, w: 520, h: 460, open: false, z: 1 },
  ],
  heroWindows: () => [
    { id: 'ce', title: 'Content Engine', layer: 'system', x: 0, y: 0, w: 376, h: 280, z: 1, render: () => (
      <div className="pos-col"><Kicker>Usage · this period</Kicker><UsageChart data={usage} compact height={80} /></div>
    ) },
    { id: 'core', title: 'Practice Core', layer: 'foundation', x: 24, y: 264, w: 296, h: 200, z: 2, render: () => (
      <div className="pos-col" style={{ gap: 12 }}>
        <Kicker>Minutes left</Kicker>
        <div className="pos-stat__value">412<small>MIN</small></div>
        <div className="pos-segbar" role="img" aria-label="300 plan grant, 112 yours to keep"><span style={{ flex: 300, background: 'var(--chart-charged)' }} /><span style={{ flex: 112, background: 'var(--chart-free)' }} /></div>
        <span className="pos-meter__value">300 GRANT · 112 TO KEEP</span>
      </div>
    ) },
    { id: 'wc', title: 'Weekly Call', layer: 'human', x: 200, y: 136, w: 340, h: 232, z: 3, render: () => (
      <div className="pos-col" style={{ gap: 10 }}>
        <Kicker pip="accent">Next call</Kicker>
        <span className="heading">Growth Call</span>
        <span className="pos-meter__value">WEDNESDAYS · BRING ONE QUESTION</span>
        <div className="pos-row"><Button variant="primary" size="sm">Join call</Button><Button variant="secondary" size="sm">Add to calendar</Button></div>
      </div>
    ) },
  ],
};
