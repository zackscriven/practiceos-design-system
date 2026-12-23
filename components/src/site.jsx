import { Logo, Button, IconButton, Kicker, Field, ChoiceGroup, Chip } from './core.jsx';
import { LiveDesk, Window } from './shell.jsx';
const React = window.React;

const asLink = (l) => (typeof l === 'string' ? { label: l, href: '#' } : l);

export function SiteNav({ links = ['Pricing', 'How it works', 'Use cases', 'FAQ', 'Docs'], current, onStart, home = '#' }) {
  const [open, setOpen] = React.useState(false);
  const items = links.map(asLink);
  return (
    <div className="pos-site">
      <nav className="pos-wrap pos-sitenav" aria-label="Main" onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}>
        <Logo size="sm" href={home} />
        <ul className="pos-sitenav__links">
          {items.map((l) => <li key={l.label}><a href={l.href} aria-current={current === l.label ? 'page' : undefined}>{l.label}</a></li>)}
        </ul>
        <div className="pos-sitenav__end">
          <span className="pos-sitenav__login"><Button variant="quiet">Log in</Button></span>
          <Button variant="primary" onClick={onStart}>Start free</Button>
          <span className="pos-sitenav__menu"><Button variant="secondary" size="sm" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</Button></span>
        </div>
        {open && (
          <ul className="pos-sitenav__sheet">
            {items.concat({ label: 'Log in', href: '#' }).map((l) => <li key={l.label}><a href={l.href} aria-current={current === l.label ? 'page' : undefined} onClick={() => setOpen(false)}>{l.label}</a></li>)}
          </ul>
        )}
      </nav>
    </div>
  );
}

export function SiteHero({ kicker = 'PracticeOS · the operating layer', title, lede, primary = 'Start free', secondary = 'See plans', onPrimary, onSecondary, fine, aside, windows, stageHeight = 520 }) {
  return (
    <div className="pos-site">
      <section className="pos-wrap pos-hero">
        <div>
          <Kicker tone="signal" pip>{kicker}</Kicker>
          <h1>{title}</h1>
          <p className="pos-hero__lede">{lede}</p>
          <div className="pos-row"><Button variant="primary" size="lg" onClick={onPrimary}>{primary}</Button><Button variant="secondary" size="lg" onClick={onSecondary}>{secondary}</Button></div>
          {fine && <div className="pos-hero__fine"><Kicker>{fine}</Kicker></div>}
          {aside && <p className="pos-hero__aside">{aside}</p>}
        </div>
        {windows && <LiveDesk windows={windows} height={stageHeight} />}
      </section>
    </div>
  );
}

export function Section({ id, kicker, title, lede, children }) {
  return (
    <div className="pos-site">
      <section id={id} className="pos-wrap pos-section">
        {(kicker || title) && (
          <header className="pos-section__head">
            {kicker && <Kicker tone="signal">{kicker}</Kicker>}
            {title && <h2>{title}</h2>}
            {lede && <p>{lede}</p>}
          </header>
        )}
        {children}
      </section>
    </div>
  );
}

export function ProofStrip({ items }) {
  return (
    <div className="pos-proof">
      {items.map((i) => <div key={i.label}><Kicker>{i.label}</Kicker><b>{i.value}</b><span className="pos-meter__value">{i.note}</span></div>)}
    </div>
  );
}

export function FaqList({ items, topics }) {
  const allTopics = topics || ['All', ...Array.from(new Set(items.map((i) => i.topic)))];
  const [q, setQ] = React.useState('');
  const [topic, setTopic] = React.useState('All');
  const [open, setOpen] = React.useState(0);
  const shown = items.filter((i) => (topic === 'All' || i.topic === topic) && (i.q + ' ' + i.a).toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="pos-faq__tools">
        <Field label="Search the questions" placeholder="Try “minutes” or “cancel”" value={q} onChange={(e) => setQ(e.target.value)} type="search" />
        <ChoiceGroup name="faq-topic" options={allTopics} value={topic} onChange={setTopic} />
      </div>
      <ul className="pos-faq__list">
        {shown.map((i, n) => (
          <li key={i.q} className="pos-faq__item">
            <button type="button" className="pos-faq__q" aria-expanded={open === n} aria-controls={'faq-a-' + n} onClick={() => setOpen(open === n ? -1 : n)}>{i.q}<span className="pos-faq__icon" aria-hidden="true" /></button>
            {open === n && <p className="pos-faq__a" id={'faq-a-' + n}>{i.a}</p>}
          </li>
        ))}
        {shown.length === 0 && <li className="pos-faq__empty">No questions match. Ask us on the weekly call, or write to support.</li>}
      </ul>
    </div>
  );
}

export function ClosingBand({ title = 'Start on the free plan.', lede = 'Free minutes never expire. Add a plan when the work outgrows them.', cta = 'Start free' }) {
  return (
    <div className="pos-band">
      <h2>{title}</h2>
      <p>{lede}</p>
      <Button variant="primary" size="lg">{cta}</Button>
    </div>
  );
}

export function SiteFooter({ columns = { Product: ['Pricing', 'How it works', 'Use cases', 'FAQ'], Resources: ['Docs', 'API and MCP', 'Earn 30%', 'Log in'], Legal: ['Terms of Service', 'Privacy Policy', 'Return Policy', 'License Agreement'] }, fine = '© 2026 Private Practice Collective LLC · Salt Lake City, Utah' }) {
  return (
    <div className="pos-site">
      <footer className="pos-wrap pos-footer">
        <div className="pos-footer__grid">
          <div className="pos-col" style={{ gap: 14 }}>
            <Logo size="md" />
            <p style={{ margin: 0, maxWidth: 300, fontSize: 15, lineHeight: '24px', fontWeight: 600, color: 'var(--text-muted)' }}>Content, launches, ads and a weekly call, on one desk. Metered by the minute.</p>
          </div>
          {Object.entries(columns).map(([h, ls]) => (
            <nav key={h} aria-label={h}><h3><Kicker>{h}</Kicker></h3><ul>{ls.map(asLink).map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul></nav>
          ))}
        </div>
        <div className="pos-footer__fine"><span>{fine}</span><span>support@practiceos.site</span></div>
      </footer>
    </div>
  );
}

export function CookieBar({ onCustomise, onReject, onAccept }) {
  return (
    <div className="pos-cookie" role="region" aria-label="Cookie choices">
      <p>We use essential cookies to run the site. With your OK, we also measure visits so we know which pages help.</p>
      <div className="pos-cookie__actions">
        <Button variant="quiet" size="sm" onClick={onCustomise}>Customise</Button>
        <Button variant="secondary" size="sm" onClick={onReject}>Reject all</Button>
        <Button variant="secondary" size="sm" onClick={onAccept}>Accept all</Button>
      </div>
    </div>
  );
}

export function NotFound({ path = '/pricing-old', links = [{ chip: 'HM', label: 'Home' }, { chip: 'PR', label: 'Pricing' }, { chip: 'DC', label: 'Docs' }, { chip: 'IN', label: 'Log in' }] }) {
  return (
    <Window title="Not found" layer="human" path={path} controls={false} focused>
      <div className="pos-notfound">
        <p className="pos-notfound__cmd">open {path}</p>
        <h3>No window by that name.</h3>
        <p>It may have moved, or the link has a typo. One of these will get you back on track.</p>
        <div className="pos-linkchips">{links.map((l) => <a key={l.label} className="pos-linkchip" href={l.href || '#'}><Chip label={l.chip} size="sm" />{l.label}</a>)}</div>
      </div>
    </Window>
  );
}
