const React = window.React;

export const LAYERS = ['human', 'system', 'foundation'];

/* Small in-house icon set, drawn from the mark's grammar: bars (pills) and soft squares. 16px, 1.75 stroke. */
const ICONS = {
  tuck: <rect x="3" y="7" width="10" height="2.5" rx="1.25" fill="currentColor" stroke="none" />,
  fill: <path d="M3.5 6.5v-3h3M9.5 3.5h3v3M12.5 9.5v3h-3M6.5 12.5h-3v-3" />,
  restore: <path d="M5.5 3.5h7v7M3.5 5.5h7v7h-7z" />,
  close: <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />,
  copy: <g><rect x="5.5" y="5.5" width="8" height="8" rx="2" /><path d="M10.5 3.5v-.5a1.5 1.5 0 0 0-1.5-1.5H4a1.5 1.5 0 0 0-1.5 1.5v5A1.5 1.5 0 0 0 4 9.5h.5" /></g>,
  check: <path d="M3.5 8.5l3 3 6-7" />,
  menu: <g fill="currentColor" stroke="none"><rect x="2" y="3" width="12" height="2.5" rx="1.25" /><rect x="2" y="6.75" width="12" height="2.5" rx="1.25" /><rect x="2" y="10.5" width="12" height="2.5" rx="1.25" /></g>,
  down: <path d="M4 6.5l4 4 4-4" />,
  out: <path d="M6.5 3.5h6v6M12.5 3.5l-8 8" />,
  search: <g><rect x="2.5" y="2.5" width="8" height="8" rx="2.5" /><path d="M10 10l3.5 3.5" /></g>,
};
export function Icon({ name, size = 16, label }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden={label ? undefined : 'true'} role={label ? 'img' : undefined} aria-label={label}>
      {ICONS[name] || null}
    </svg>
  );
}

/* The PracticeOS mark: the family frame with three stacked layers. Brand hexes are fixed by design. */
export function Mark({ size = 32, ground = 'ink' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 124 124" role="img" aria-label="PracticeOS">
      <rect width="124" height="124" rx="24" fill={ground === 'surface' ? '#241B2E' : '#1C1523'} />
      <rect x="12" y="12" width="100" height="100" rx="18" fill="none" stroke="#EFCB9D" strokeWidth="2.5" />
      <rect x="34" y="74" width="56" height="12" rx="6" fill="#554861" />
      <rect x="34" y="56" width="56" height="12" rx="6" fill="#A78BC8" />
      <rect x="34" y="38" width="56" height="12" rx="6" fill="#EFCB9D" />
    </svg>
  );
}

export function Logo({ size = 'md', tagline = true, href, kind = 'lockup' }) {
  const s = { sm: { mark: 28, word: 18, chipW: 34, chipH: 22, chipF: 12, chipR: 6, tag: 8 }, md: { mark: 44, word: 26, chipW: 48, chipH: 30, chipF: 16, chipR: 8, tag: 9 }, lg: { mark: 96, word: 48, chipW: 86, chipH: 52, chipF: 28, chipR: 12, tag: 13 } }[size];
  const inner = (
    <>
      <Mark size={s.mark} />
      {kind === 'lockup' && (
        <span className="pos-logo__word">
          <span className="pos-logo__line" style={{ fontSize: s.word, lineHeight: 1 }}>
            Practice
            <span className="pos-logo__os" style={{ width: s.chipW, height: s.chipH, borderRadius: s.chipR, fontSize: s.chipF }}>OS</span>
          </span>
          {tagline && size !== 'sm' && <span className="pos-logo__tag" style={{ fontSize: s.tag }}>THE OPERATING LAYER</span>}
        </span>
      )}
    </>
  );
  return href ? <a className="pos-logo" href={href} aria-label="PracticeOS home">{inner}</a> : <span className="pos-logo">{inner}</span>;
}

export function Chip({ label, size = 'md', state = 'idle', title }) {
  return <span className="pos-chip" data-size={size} data-state={state} title={title} aria-hidden={title ? undefined : 'true'}>{label}</span>;
}

export function Button({ variant = 'primary', size = 'md', icon, children, className, ...rest }) {
  return (
    <button type="button" {...rest} className={['pos-btn', 'pos-btn--' + variant, className].filter(Boolean).join(' ')} data-size={size}>
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}

export function IconButton({ icon, label, ...rest }) {
  return <button type="button" className="pos-iconbtn" aria-label={label} title={label} {...rest}><Icon name={icon} /></button>;
}

export function Kicker({ children, tone, pip }) {
  return <span className="pos-kicker" data-tone={tone}>{pip && <span className="pos-pip" style={pip === true ? undefined : { color: `var(--${pip})` }} />}{children}</span>;
}

export function Status({ tone = 'live', children }) {
  return <span className="pos-status" data-tone={tone} role="status"><span className="pos-pip" />{children}</span>;
}

export function LayerGlyph({ layer = 'system', size = 16 }) {
  const h = Math.round(size * 0.875);
  return (
    <svg className="pos-glyph" width={size} height={h} viewBox="0 0 16 14" aria-hidden="true">
      <rect x="0" y="0" width="16" height="3" rx="1.5" data-lit={layer === 'human' ? 'human' : undefined} />
      <rect x="0" y="5.5" width="16" height="3" rx="1.5" data-lit={layer === 'system' ? 'system' : undefined} />
      <rect x="0" y="11" width="16" height="3" rx="1.5" data-lit={layer === 'foundation' ? 'foundation' : undefined} />
    </svg>
  );
}

export function Field({ label, hint, error, id, ...rest }) {
  const fid = id || 'f-' + String(label).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <div className="pos-field">
      <label className="pos-field__label" htmlFor={fid}>{label}</label>
      <input id={fid} className="pos-input" aria-invalid={error ? 'true' : undefined} aria-describedby={hint || error ? fid + '-d' : undefined} {...rest} />
      {error ? <span id={fid + '-d'} className="pos-field__error">{error}</span> : hint ? <span id={fid + '-d'} className="pos-field__hint">{hint}</span> : null}
    </div>
  );
}

export function ChoiceGroup({ legend, name, options, value, onChange }) {
  const [v, setV] = React.useState(value ?? null);
  const cur = value !== undefined && onChange ? value : v;
  return (
    <fieldset className="pos-choices">
      {legend && <legend>{legend}</legend>}
      {options.map((o) => (
        <label key={o} className="pos-choice">
          <input type="radio" name={name} value={o} checked={cur === o} onChange={() => { setV(o); onChange && onChange(o); }} />
          {o}
        </label>
      ))}
    </fieldset>
  );
}

/* Popover anchored under its trigger; closes on outside click and Escape. */
export function usePopover() {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);
  return { open, setOpen, ref };
}
