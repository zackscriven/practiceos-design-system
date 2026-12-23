import { Button, Chip, Kicker, Icon, IconButton, ChoiceGroup } from './core.jsx';
const React = window.React;

/* ---------- Stat tiles ---------- */
export function StatTile({ label, value, unit, note, tone }) {
  return (
    <div className="pos-stat">
      <Kicker>{label}</Kicker>
      <div className="pos-stat__value">{value}{unit && <small>{unit}</small>}</div>
      {note && <div className="pos-stat__note" data-tone={tone}>{note}</div>}
    </div>
  );
}
export function StatGrid({ stats }) {
  return <div className="pos-stats">{stats.map((s) => <StatTile key={s.label} {...s} />)}</div>;
}

/* ---------- Sample data (deterministic; always labelled SAMPLE DATA where shown) ---------- */
export function sampleUsage(n = 30, seed = 7) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const start = new Date(Date.UTC(2026, 10, 5));
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(start.getTime() + i * 864e5);
    const wk = d.getUTCDay() === 0 || d.getUTCDay() === 6;
    const charged = wk ? Math.round(rnd() * 8) : Math.round(14 + rnd() * 34 + i * 0.5);
    const free = rnd() > 0.55 ? Math.round(1 + rnd() * 6) : 0;
    return { date: M[d.getUTCMonth()] + ' ' + d.getUTCDate(), charged, free };
  });
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(Math.max(1, v))));
  const half = p / 2;
  return Math.max(half * 2, Math.ceil(v / half) * half);
}
function topRounded(x, y, w, h, r) {
  r = Math.min(r, w / 2, h);
  return `M${x},${y + h}L${x},${y + r}Q${x},${y} ${x + r},${y}L${x + w - r},${y}Q${x + w},${y} ${x + w},${y + r}L${x + w},${y + h}Z`;
}

/* ---------- Usage chart: charged vs free per day, stacked columns ---------- */
export function UsageChart({ data, unit = 'min', height: hProp, title = 'Minutes per day · last 30 days', sample = false, compact = false }) {
  const height = hProp || (compact ? 104 : 188);
  const wrap = React.useRef(null);
  const [W, setW] = React.useState(560);
  const [active, setActive] = React.useState(null);
  const [table, setTable] = React.useState(false);
  React.useEffect(() => {
    const el = wrap.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(240, Math.floor(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [table]);
  const padL = 36, padB = 24, padT = 8;
  const plotW = W - padL, plotH = height - padB - padT;
  const max = niceMax(Math.max(1, ...data.map((d) => d.charged + d.free)));
  const base = padT + plotH;
  const band = plotW / data.length;
  const bw = Math.min(24, Math.max(3, Math.floor(band * 0.62)));
  const sy = (v) => (v / max) * plotH;
  const ticks = [0, max / 2, max];
  const totC = data.reduce((s, d) => s + d.charged, 0), totF = data.reduce((s, d) => s + d.free, 0);
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); setActive((a) => Math.min(data.length - 1, (a ?? -1) + 1)); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setActive((a) => Math.max(0, (a ?? data.length) - 1)); }
    if (e.key === 'Escape') setActive(null);
  };
  const tipLeft = active == null ? 0 : Math.min(Math.max(8, padL + active * band + band / 2 + 12), W - 150);
  const a = active == null ? null : data[active];
  return (
    <div className="pos-chart" data-hovering={active != null ? 'true' : 'false'}>
      <div className="pos-chart__head" style={compact ? { marginBottom: 8 } : undefined}>
        {!compact && <Kicker tone="text">{title}</Kicker>}
        <ul className="pos-chart__keys">
          <li><span className="pos-legend__swatch" style={{ background: 'var(--chart-charged)' }} />{compact ? 'Charged' : 'Charged · finished work'}</li>
          <li><span className="pos-legend__swatch" style={{ background: 'var(--chart-free)' }} />{compact ? 'Free' : 'Free · nothing made'}</li>
        </ul>
        {!compact && <div className="pos-chart__tools"><Button variant="quiet" size="sm" aria-pressed={table} onClick={() => setTable(!table)}>{table ? 'Chart' : 'Table'}</Button></div>}
      </div>
      {table ? (
        <div className="pos-table__wrap">
          <table className="pos-table">
            <thead><tr><th>Date</th><th>Charged ({unit})</th><th>Free ({unit})</th></tr></thead>
            <tbody>{data.map((d) => <tr key={d.date}><td>{d.date}</td><td>{d.charged}</td><td>{d.free}</td></tr>)}</tbody>
          </table>
        </div>
      ) : (
        <div ref={wrap} style={{ position: 'relative' }}>
          <svg height={height} viewBox={`0 0 ${W} ${height}`} tabIndex={0} role="img" aria-label={`${title}. ${totC} ${unit} charged, ${totF} ${unit} free. Use the arrow keys to read each day.`} onKeyDown={onKey} onFocus={() => setActive((x) => x ?? data.length - 1)} onBlur={() => setActive(null)} onPointerLeave={() => setActive(null)}>
            {ticks.map((t) => (
              <g key={t}>
                <line className={t === 0 ? 'pos-chart__base' : 'pos-chart__grid'} x1={padL} x2={W} y1={Math.round(base - sy(t)) + 0.5} y2={Math.round(base - sy(t)) + 0.5} />
                <text className="pos-chart__tick" x={padL - 8} y={base - sy(t) + 4} textAnchor="end">{t.toLocaleString()}</text>
              </g>
            ))}
            {data.map((d, i) => {
              const x = padL + i * band + (band - bw) / 2;
              const hc = sy(d.charged), hf = sy(d.free);
              const gap = hc > 0 && hf > 0 ? 2 : 0;
              return (
                <g key={i} className="pos-chart__col" data-active={active === i ? 'true' : 'false'}>
                  {hc > 0 && (hf > 0 ? <rect className="pos-chart__charged" x={x} y={base - hc} width={bw} height={hc} /> : <path className="pos-chart__charged" d={topRounded(x, base - hc, bw, hc, 4)} />)}
                  {hf > 0 && <path className="pos-chart__free" d={topRounded(x, base - hc - gap - hf, bw, hf, 4)} />}
                  <rect x={padL + i * band} y={padT} width={band} height={plotH} fill="transparent" onPointerEnter={() => setActive(i)} onPointerMove={() => setActive(i)} />
                </g>
              );
            })}
            {[0, Math.floor(data.length / 2), data.length - 1].map((i) => (
              <text key={'x' + i} className="pos-chart__tick" x={padL + i * band + band / 2} y={height - 6} textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'}>{data[i].date}</text>
            ))}
          </svg>
          {a && (
            <div className="pos-chart__tip" style={{ left: tipLeft, top: 0 }} aria-live="polite">
              <div className="pos-chart__tip-date">{a.date}</div>
              <div className="pos-chart__tip-row"><span className="pos-chart__tip-key" style={{ background: 'var(--chart-charged)' }} /><b>{a.charged} {unit}</b><span>charged</span></div>
              <div className="pos-chart__tip-row"><span className="pos-chart__tip-key" style={{ background: 'var(--chart-free)' }} /><b>{a.free} {unit}</b><span>free</span></div>
            </div>
          )}
        </div>
      )}
      {!compact && <div className="pos-chart__note">Charged only for finished work. Free when nothing was made.{sample ? ' · SAMPLE DATA' : ''}</div>}
    </div>
  );
}

/* ---------- Plan strip, plan card, ladder ---------- */
export function PlanStrip({ plan = 'Free', note = 'FREE MINUTES NEVER EXPIRE', cta = 'See plans', onCta }) {
  return (
    <div className="pos-planstrip">
      <Kicker>Your plan</Kicker>
      <span className="pos-planstrip__name">{plan}</span>
      <span className="pos-planstrip__note">{note}</span>
      <Button variant="secondary" size="sm" onClick={onCta}>{cta}</Button>
    </div>
  );
}

export function PlanCard({ name, price, prefix, per = '/ MO', unit, who, points = [], cta = 'Choose plan', ctaVariant, featured, featuredLabel = 'Most chosen', onCta }) {
  return (
    <article className="pos-plan" data-featured={featured ? 'true' : undefined}>
      {featured && <Kicker tone="text" pip="accent">{featuredLabel}</Kicker>}
      <h3 className="pos-plan__name">{name}</h3>
      <div className="pos-plan__price">{prefix && <span>{prefix}</span>}<b>{price}</b>{per && <span>{per}</span>}</div>
      {unit && <div className="pos-plan__unit">{unit}</div>}
      {who && <p className="pos-plan__who">{who}</p>}
      <ul className="pos-plan__list">{points.map((p) => <li key={p}>{p}</li>)}</ul>
      <Button variant={ctaVariant || (featured ? 'primary' : 'secondary')} onClick={onCta}>{cta}</Button>
    </article>
  );
}
export function Ladder({ plans }) {
  return <div className="pos-ladder">{plans.map((p) => <PlanCard key={p.name} {...p} />)}</div>;
}
export function PlanFamilies({ families, contact }) {
  return (
    <div className="pos-families">
      {families.map((f) => (
        <section key={f.name} className="pos-family" aria-label={f.name}>
          <header className="pos-family__head"><h3>{f.name}</h3>{f.lede && <p>{f.lede}</p>}</header>
          <Ladder plans={f.plans} />
        </section>
      ))}
      {contact && <p className="pos-family__contact">{contact}</p>}
    </div>
  );
}

/* ---------- Unit slider (add-ons sold per minute) ---------- */
export function UnitSlider({ label = 'Content Engine minutes', steps = [100, 250, 500, 1000, 2500, 5000], defaultIndex = 2, unit = 'MIN / MONTH', price = () => '$XX / MO', locked = false, lockedText = 'Choose a plan first', cta = 'Add to plan', onCta }) {
  const [i, setI] = React.useState(defaultIndex);
  const p = (i / (steps.length - 1)) * 100;
  const id = 'sl-' + label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <div className="pos-slider">
      <label className="pos-field__label" htmlFor={id}>{label}</label>
      <div className="pos-slider__readout"><b>{steps[i].toLocaleString()}</b><span>{unit}</span><span style={{ marginLeft: 'auto' }}>{price(steps[i])}</span></div>
      <input id={id} className="pos-range" type="range" min={0} max={steps.length - 1} step={1} value={i} disabled={locked} onChange={(e) => setI(+e.target.value)} style={{ '--p': p + '%' }} aria-valuetext={steps[i].toLocaleString() + ' minutes a month'} />
      <div className="pos-slider__ticks" aria-hidden="true">{steps.map((s) => <span key={s}>{s >= 1000 ? s / 1000 + 'K' : s}</span>)}</div>
      <div className="pos-row">
        <Button variant="primary" disabled={locked} onClick={onCta}>{locked ? lockedText : cta}</Button>
        {locked && <span className="pos-field__hint">Add-ons ride on a paid plan and bill on the same invoice.</span>}
      </div>
    </div>
  );
}

/* ---------- Code box ---------- */
function tokenize(line, li) {
  if (/^\s*(#|\/\/)/.test(line)) return <span className="tok-c">{line}</span>;
  const out = [];
  const re = /("[^"]*"\s*:)|^(GET|POST|PUT|PATCH|DELETE)\b/g;
  let last = 0, m;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    out.push(<span key={li + '-' + m.index} className="tok-k">{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}
export function CodeBox({ label = 'Request', code }) {
  const [copied, setCopied] = React.useState(false);
  const copy = () => { try { navigator.clipboard && navigator.clipboard.writeText(code); } catch (e) {} setCopied(true); setTimeout(() => setCopied(false), 1400); };
  return (
    <div className="pos-code">
      <div className="pos-code__head"><Kicker>{label}</Kicker><IconButton icon={copied ? 'check' : 'copy'} label={copied ? 'Copied' : 'Copy ' + label.toLowerCase()} onClick={copy} /></div>
      <pre><code>{code.split('\n').map((l, i) => <React.Fragment key={i}>{tokenize(l, i)}{'\n'}</React.Fragment>)}</code></pre>
    </div>
  );
}

/* ---------- Steps ---------- */
export function Steps({ steps }) {
  return (
    <ol className="pos-steps">
      {steps.map((s, i) => (
        <li key={s.title}><Chip label={String(i + 1).padStart(2, '0')} /><h4>{s.title}</h4><p>{s.body}</p></li>
      ))}
    </ol>
  );
}

/* ---------- Receipt and boxes (billing) ---------- */
export function Receipt({ rows, total }) {
  return (
    <div className="pos-receipt" role="table" aria-label="Plan and add-ons">
      {rows.map((r) => (
        <div key={r.name} className="pos-receipt__row" role="row">
          <div role="cell"><span className="pos-receipt__name">{r.name}</span>{r.detail && <span className="pos-receipt__detail">{r.detail}</span>}</div>
          <div role="cell">{r.action && <Button variant={r.action.variant || 'secondary'} size="sm" onClick={r.action.onClick}>{r.action.label}</Button>}</div>
          <div role="cell" className="pos-receipt__amt">{r.amount}</div>
        </div>
      ))}
      {total && (
        <div className="pos-receipt__row" data-kind="total" role="row">
          <div role="cell"><span className="pos-receipt__name">{total.name}</span></div><div role="cell" />
          <div role="cell" className="pos-receipt__amt">{total.amount}</div>
        </div>
      )}
    </div>
  );
}
export function Box({ kicker, children, action }) {
  return <div className="pos-box">{kicker && <Kicker>{kicker}</Kicker>}<p>{children}</p>{action}</div>;
}

/* ---------- Key row (never shows a full key) ---------- */
export function maskKey(prefix, last4) { return prefix + '_' + '•'.repeat(10) + last4; }
export function KeyRow({ name, lastUsed, prefix = 'pos_live', last4, onRevoke }) {
  const [copied, setCopied] = React.useState(false);
  const masked = maskKey(prefix, last4);
  return (
    <div className="pos-keyrow">
      <div><span className="pos-keyrow__name">{name}</span><span className="pos-keyrow__meta">{lastUsed}</span></div>
      <span className="pos-keyrow__key" aria-label={'Key ending ' + last4}>{masked}</span>
      <IconButton icon={copied ? 'check' : 'copy'} label={copied ? 'Key ID copied' : 'Copy key ID'} onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1400); }} />
      <Button variant="danger" size="sm" onClick={onRevoke}>Revoke</Button>
    </div>
  );
}

export function MemberRow({ initials, name, email, role, joined, lastActive }) {
  return (
    <div className="pos-member">
      <Chip label={initials} size="sm" />
      <div><span className="pos-member__name">{name}</span><span className="pos-member__meta">{email}</span></div>
      <Kicker tone="text">{role}</Kicker>
      <span className="pos-member__meta">Joined {joined}<br />Active {lastActive}</span>
      <Button variant="quiet" size="sm">Edit name</Button>
    </div>
  );
}

/* ---------- The repeating product window: Usage · Plans · How it works ---------- */
export const PRODUCT_TABS = ['Usage', 'Plans', 'How it works'];
export function ProductPanels({ tab, stats, usage, plan, pricing = {}, how = {}, sample = true }) {
  if (tab === 'Plans') {
    return (
      <div className="pos-col" style={{ gap: 20 }}>
        <div className="pos-col" style={{ gap: 6 }}>
          <span className="heading" style={{ fontWeight: 800 }}>{pricing.headline || 'One flat rate per minute. Pick how many.'}</span>
          <span className="pos-field__hint">{pricing.sub || 'The rate never changes with volume. The slider only sets how many minutes you want each month.'}</span>
        </div>
        <UnitSlider {...pricing.slider} locked={pricing.locked} />
      </div>
    );
  }
  if (tab === 'How it works') {
    return (
      <div className="pos-col" style={{ gap: 20 }}>
        <span className="heading" style={{ fontWeight: 800 }}>{how.headline || 'Send it in. Get it back finished.'}</span>
        {how.code && <CodeBox label="Request" code={how.code} />}
        {how.steps && <Steps steps={how.steps} />}
        <div><Button variant="secondary" icon="out">{how.docsLabel || 'Read the docs'}</Button></div>
      </div>
    );
  }
  return (
    <div className="pos-col">
      <StatGrid stats={stats} />
      <UsageChart data={usage} sample={sample} />
      {plan && <PlanStrip {...plan} />}
    </div>
  );
}

/* ---------- Start here (first run) ---------- */
export function StartHere({ name, options = ['A friend or client', 'LinkedIn', 'YouTube', 'A webinar', 'Search', 'Something else'], onBegin }) {
  const [v, setV] = React.useState(null);
  return (
    <div className="pos-start">
      <Kicker pip="accent">Start here</Kicker>
      <h3 style={{ marginTop: 10 }}>{name ? 'Welcome, ' + name + '.' : 'Welcome to your desk.'}</h3>
      <p>Each product opens in its own window. Drag them where you like. One question first, then we'll set you up.</p>
      <ChoiceGroup legend="How did you hear about us?" name="heard" options={options} value={v} onChange={setV} />
      <div style={{ marginTop: 20 }}><Button variant="primary" disabled={!v} onClick={onBegin}>Let's begin</Button></div>
    </div>
  );
}

/* ---------- Resources grid ---------- */
export function ResourceGrid({ items, size }) {
  return (
    <div className="pos-res" data-size={size}>
      {items.map((i) => <a key={i.label} href={i.href || '#'}><Chip label={i.chip} size={size === 'lg' ? 'md' : 'sm'} />{i.label}<span>{i.sub}</span></a>)}
    </div>
  );
}
