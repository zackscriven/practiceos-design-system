import { Icon, IconButton, Chip, LayerGlyph, Logo, Button, Kicker, usePopover } from './core.jsx';
const React = window.React;

/* ---------- Tabs ---------- */
export function Tabs({ tabs, value, onChange, idBase = 'tab' }) {
  const refs = React.useRef([]);
  const onKey = (e, i) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + tabs.length) % tabs.length;
    onChange(tabs[n]);
    refs.current[n] && refs.current[n].focus();
  };
  return (
    <div className="pos-tabs" role="tablist">
      {tabs.map((t, i) => (
        <button key={t} ref={(el) => (refs.current[i] = el)} role="tab" id={idBase + '-' + i} aria-selected={value === t} tabIndex={value === t ? 0 : -1} className="pos-tab" onClick={() => onChange(t)} onKeyDown={(e) => onKey(e, i)}>{t}</button>
      ))}
    </div>
  );
}

/* ---------- Window ---------- */
export function Window({
  title, layer = 'system', path, focused = true, tabs, tab, defaultTab, onTab, children, flush,
  controls = true, onClose, onTuck, onFill, filled, draggable, resizable, lifted,
  onBarPointerDown, onCornerPointerDown, onBarKeyDown, onActivate, style, id,
}) {
  const [own, setOwn] = React.useState(defaultTab || (tabs && tabs[0]));
  const cur = tab !== undefined ? tab : own;
  const setTab = (t) => { setOwn(t); onTab && onTab(t); };
  const base = id || 'win-' + String(title).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const body = typeof children === 'function' ? children(cur) : children;
  return (
    <section className="pos-win" style={style} data-focused={focused ? 'true' : 'false'} data-draggable={draggable ? 'true' : undefined} data-resizable={resizable ? 'true' : undefined} data-lifted={lifted ? 'true' : undefined} aria-labelledby={base + '-t'} onPointerDownCapture={onActivate} onFocusCapture={onActivate}>
      <header className="pos-win__bar" onPointerDown={onBarPointerDown} onKeyDown={onBarKeyDown} tabIndex={draggable ? 0 : undefined} aria-label={draggable ? title + ' window. Arrow keys move it.' : undefined}>
        <LayerGlyph layer={layer} />
        <h2 id={base + '-t'} className="pos-win__title" style={{ margin: 0 }}>{title}</h2>
        {path && <span className="pos-win__path">{path}</span>}
        {controls && (
          <div className="pos-win__ctrls">
            <IconButton icon="tuck" label={'Tuck ' + title + ' into the Stack'} onClick={onTuck} />
            <IconButton icon={filled ? 'restore' : 'fill'} label={filled ? 'Restore size' : 'Fill the desk'} onClick={onFill} />
            <IconButton icon="close" label={'Close ' + title} onClick={onClose} />
          </div>
        )}
      </header>
      {tabs && <Tabs tabs={tabs} value={cur} onChange={setTab} idBase={base + '-tab'} />}
      <div className="pos-win__body" data-flush={flush ? 'true' : undefined} role={tabs ? 'tabpanel' : undefined} aria-labelledby={tabs ? base + '-tab-' + tabs.indexOf(cur) : undefined}>
        {body}
      </div>
      <span className="pos-win__corner" onPointerDown={onCornerPointerDown} aria-hidden="true" />
    </section>
  );
}

/* ---------- Window manager: drag on an 8px grid, resize from the frame corner, keyboard move ---------- */
export function useWindows(initial, { minW = 360, minH = 280 } = {}) {
  const areaRef = React.useRef(null);
  const [wins, setWins] = React.useState(() => initial.map((w, i) => ({ open: true, z: i + 1, ...w })));
  const [focused, setFocused] = React.useState(() => {
    const open = initial.map((w, i) => ({ z: i + 1, ...w })).filter((w) => w.open !== false).sort((a, b) => b.z - a.z);
    return open.length ? open[0].id : null;
  });
  const [lifted, setLifted] = React.useState(null);
  const winsRef = React.useRef(wins);
  winsRef.current = wins;
  const bounds = () => { const el = areaRef.current; return el ? { W: el.clientWidth, H: el.clientHeight } : { W: 4000, H: 4000 }; };
  const snap = (v) => Math.round(v / 8) * 8;
  const update = (id, fn) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, ...fn(w) } : w)));
  const raise = (id) => {
    setWins((ws) => { const top = Math.max(0, ...ws.map((w) => w.z)); return ws.map((w) => (w.id === id ? { ...w, open: true, tucked: false, z: w.z === top ? w.z : top + 1 } : w)); });
    setFocused(id);
  };
  const clampPos = (w, x, y) => { const { W, H } = bounds(); return { x: Math.min(Math.max(0, x), Math.max(0, W - w.w)), y: Math.min(Math.max(0, y), Math.max(0, H - 44)) }; };
  const drag = (id, e, mode) => {
    if (e.button !== 0) return;
    if (mode === 'move' && e.target.closest && e.target.closest('button')) return;
    e.preventDefault();
    const w0 = winsRef.current.find((x) => x.id === id);
    if (!w0) return;
    raise(id);
    const start = w0.filled && w0.prev ? { ...w0, ...w0.prev } : { ...w0 };
    const sx = e.clientX, sy = e.clientY;
    setLifted(id);
    const move = (ev) => {
      const dx = ev.clientX - sx, dy = ev.clientY - sy;
      if (mode === 'move') update(id, (cur) => ({ w: start.w, h: start.h, ...clampPos({ ...cur, w: start.w }, snap(start.x + dx), snap(start.y + dy)), filled: false }));
      else { const { W, H } = bounds(); update(id, (cur) => ({ w: Math.min(Math.max(minW, snap(start.w + dx)), W - cur.x), h: Math.min(Math.max(minH, snap(start.h + dy)), H - cur.y), filled: false })); }
    };
    const up = () => { setLifted(null); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  const keyMove = (id, e) => {
    const step = e.shiftKey ? 32 : 8;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d || e.target !== e.currentTarget) return;
    e.preventDefault();
    update(id, (cur) => clampPos(cur, cur.x + d[0], cur.y + d[1]));
  };
  const topOpen = (ws, except) => ws.filter((w) => w.open && !w.tucked && w.id !== except).sort((a, b) => b.z - a.z)[0];
  const hide = (id, tucked) => {
    setWins((ws) => { const next = ws.map((w) => (w.id === id ? { ...w, open: tucked, tucked } : w)); const t = topOpen(next, id); setFocused(t ? t.id : null); return next; });
  };
  const fill = (id) => {
    const { W, H } = bounds();
    update(id, (w) => (w.filled ? { ...w.prev, filled: false, prev: null } : { prev: { x: w.x, y: w.y, w: w.w, h: w.h }, x: 0, y: 0, w: W, h: H, filled: true }));
    raise(id);
  };
  const windowProps = (w) => ({
    focused: focused === w.id,
    lifted: lifted === w.id,
    draggable: true,
    resizable: true,
    filled: !!w.filled,
    onActivate: () => { if (focused !== w.id) raise(w.id); },
    onBarPointerDown: (e) => drag(w.id, e, 'move'),
    onCornerPointerDown: (e) => drag(w.id, e, 'size'),
    onBarKeyDown: (e) => keyMove(w.id, e),
    onClose: () => hide(w.id, false),
    onTuck: () => hide(w.id, true),
    onFill: () => fill(w.id),
    style: { position: 'absolute', left: w.x, top: w.y, width: w.w, height: w.h, zIndex: 10 + w.z },
  });
  return { areaRef, wins, focused, raise, windowProps };
}

/* ---------- Stack: product chips, ordered foundation → system → human ---------- */
export function Stack({ items, openIds = [], focusedId, onSelect, label = 'Stack' }) {
  const order = ['foundation', 'system', 'human'];
  const groups = order.map((l) => items.filter((i) => (i.layer || 'system') === l)).filter((g) => g.length);
  return (
    <nav className="pos-stack" aria-label={label}>
      {groups.map((g, gi) => (
        <React.Fragment key={gi}>
          {gi > 0 && <span className="pos-stack__sep" aria-hidden="true" />}
          {g.map((it) => {
            const isOpen = openIds.includes(it.id);
            const isFocused = focusedId === it.id;
            return (
              <button key={it.id} type="button" className="pos-stack__item" aria-current={isFocused ? 'true' : undefined} aria-pressed={isOpen} onClick={() => onSelect && onSelect(it.id)}>
                <Chip label={it.chip} state={isFocused ? 'focused' : isOpen ? 'open' : 'idle'} />
                {it.label}
              </button>
            );
          })}
        </React.Fragment>
      ))}
    </nav>
  );
}

/* ---------- Meter ---------- */
export function Meter({ label, used, limit, unit = '' }) {
  const r = limit ? used / limit : 0;
  const level = r >= 1 ? 'full' : r >= 0.8 ? 'near' : 'ok';
  return (
    <div className="pos-meter" data-level={level}>
      <div className="pos-meter__head"><span>{label}</span><span className="pos-meter__value">{used.toLocaleString()} / {limit.toLocaleString()}{unit ? ' ' + unit : ''}</span></div>
      <div className="pos-meter__track" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={limit} aria-valuenow={used}><div className="pos-meter__fill" style={{ width: Math.min(100, r * 100) + '%' }} /></div>
    </div>
  );
}

/* ---------- Pace (fair use as a cooldown) ---------- */
export function PaceMeter({ meters, resetsIn, cooldown, defaultOpen = false, align = 'right' }) {
  const pop = usePopover();
  React.useEffect(() => { if (defaultOpen) pop.setOpen(true); }, []);
  const pct = Math.round(Math.max(...meters.map((m) => m.used / m.limit)) * 100);
  const level = pct >= 100 ? 'full' : pct >= 80 ? 'near' : 'ok';
  const text = level === 'full' ? 'COOLDOWN ' + (cooldown || '') : 'PACE ' + pct + '%';
  return (
    <div className="pos-anchor" ref={pop.ref}>
      <button type="button" className="pos-pace" data-level={level} aria-expanded={pop.open} aria-haspopup="dialog" onClick={() => pop.setOpen(!pop.open)}>
        {text.trim()}
        <span className="pos-pace__mini" aria-hidden="true"><span style={{ width: Math.min(100, pct) + '%' }} /></span>
      </button>
      {pop.open && (
        <div className="pos-pop" role="dialog" aria-label="Pace" style={{ top: 'calc(100% + 8px)', [align]: 0, width: 340 }}>
          <div className="pos-col" style={{ gap: 14 }}>
            <Kicker>Pace · rolling windows</Kicker>
            <p style={{ margin: 0, fontSize: 14, lineHeight: '22px', fontWeight: 600, color: 'var(--text-muted)' }}>Pace keeps the system quick for everyone. If you reach it, you cool down for a short while. Waiting is never charged.</p>
            {meters.map((m) => <Meter key={m.label} {...m} />)}
            {resetsIn && <span className="pos-meter__value">{level === 'full' ? 'Back to full pace in ' : 'Resets in '}{resetsIn}</span>}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Minutes balance ---------- */
export function MinutesChip({ parts, onAdd, lowAt = 60, defaultOpen = false, align = 'right' }) {
  const pop = usePopover();
  React.useEffect(() => { if (defaultOpen) pop.setOpen(true); }, []);
  const total = parts.reduce((s, p) => s + p.value, 0);
  return (
    <div className="pos-anchor" ref={pop.ref}>
      <button type="button" className="pos-minutes" data-level={total <= lowAt ? 'low' : 'ok'} aria-expanded={pop.open} aria-haspopup="dialog" onClick={() => pop.setOpen(!pop.open)}>
        <span className="pos-pip" />{total.toLocaleString()} MIN
      </button>
      {pop.open && (
        <div className="pos-pop" role="dialog" aria-label="Minutes balance" style={{ top: 'calc(100% + 8px)', [align]: 0, width: 320 }}>
          <div className="pos-col" style={{ gap: 14 }}>
            <Kicker>Minutes left</Kicker>
            <div style={{ fontSize: 39, lineHeight: '40px', fontWeight: 800 }}>{total.toLocaleString()}<span className="pos-meter__value" style={{ marginLeft: 8 }}>MIN</span></div>
            <div className="pos-segbar" role="img" aria-label={parts.map((p) => p.label + ' ' + p.value).join(', ')}>
              {parts.filter((p) => p.value > 0).map((p) => <span key={p.label} style={{ flex: p.value, background: `var(--${p.color})` }} />)}
            </div>
            <ul className="pos-legend">
              {parts.map((p) => (
                <li key={p.label}><span className="pos-legend__swatch" style={{ background: `var(--${p.color})` }} /><span>{p.label}<span className="pos-legend__sub">{p.sub}</span></span><span className="pos-legend__num">{p.value.toLocaleString()}</span></li>
              ))}
            </ul>
            <Button variant="primary" onClick={onAdd}>Add minutes</Button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Account menu ---------- */
export function AccountMenu({ initials = 'ME', email, items = ['My account', 'Billing', 'Resources', 'Sign out'], onSelect }) {
  const pop = usePopover();
  return (
    <div className="pos-anchor" ref={pop.ref}>
      <button type="button" className="pos-iconbtn" style={{ width: 'auto', height: 'auto', padding: 2, borderRadius: 'var(--radius-md)' }} aria-label="Account menu" aria-expanded={pop.open} onClick={() => pop.setOpen(!pop.open)}>
        <Chip label={initials} size="sm" state={pop.open ? 'open' : 'idle'} />
      </button>
      {pop.open && (
        <div className="pos-pop" role="menu" style={{ top: 'calc(100% + 8px)', right: 0, width: 240, padding: 6 }}>
          {email && <div className="pos-meter__value" style={{ padding: '8px 10px 10px' }}>{email}</div>}
          {items.map((i) => (
            <button key={i} role="menuitem" type="button" className="pos-cmd-item" onClick={() => { pop.setOpen(false); onSelect && onSelect(i); }} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '9px 10px', border: 0, background: 'none', borderRadius: 'var(--radius-sm)', color: i === 'Sign out' ? 'var(--text-muted)' : 'var(--text)', font: '700 15px/20px var(--font-sans)', cursor: 'pointer' }} onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--hairline)')} onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}>{i}</button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Layer bar ---------- */
export function LayerBar({ children, logo }) {
  return (
    <div className="pos-layerbar">
      {logo || <Logo size="sm" />}
      <span className="pos-layerbar__spacer" />
      {children}
    </div>
  );
}

/* ---------- Command line ---------- */
export const DEFAULT_COMMANDS = [
  { cmd: '/usage', hint: 'Open usage for the focused window' },
  { cmd: '/minutes', hint: 'Show your balance' },
  { cmd: '/pace', hint: 'Where you are against pace' },
  { cmd: '/plans', hint: 'Compare plans' },
  { cmd: '/open', hint: 'Open a window by name' },
  { cmd: '/help', hint: 'Everything you can type' },
];
export function CommandLine({ placeholder = 'Ask PracticeOS, or type / for commands', commands = DEFAULT_COMMANDS, onRun, inputRef, defaultValue = '' }) {
  const [v, setV] = React.useState(defaultValue);
  const [sel, setSel] = React.useState(0);
  const list = v.startsWith('/') ? commands.filter((c) => c.cmd.startsWith(v.split(' ')[0]) || v.split(' ')[0] === '/') : [];
  const run = (text) => { onRun && onRun(text); setV(''); setSel(0); };
  const onKey = (e) => {
    if (e.key === 'Escape') { setV(''); return; }
    if (!list.length) { if (e.key === 'Enter' && v.trim()) run(v.trim()); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((sel + 1) % list.length); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((sel - 1 + list.length) % list.length); }
    if (e.key === 'Enter') { e.preventDefault(); const c = list[sel]; if (c.cmd === '/open' && !v.includes(' ')) setV('/open '); else if (v.includes(' ')) run(v.trim()); else run(c.cmd); }
  };
  return (
    <div className="pos-cmd" role="search">
      <LayerGlyph layer="system" />
      <input ref={inputRef} value={v} onChange={(e) => { setV(e.target.value); setSel(0); }} onKeyDown={onKey} placeholder={placeholder} aria-label="Command line" aria-expanded={list.length > 0} aria-controls="pos-cmd-list" role="combobox" aria-autocomplete="list" />
      <span className="pos-kbd" aria-hidden="true">/</span>
      {list.length > 0 && (
        <ul id="pos-cmd-list" role="listbox" className="pos-cmd__list pos-pop">
          {list.map((c, i) => (
            <li key={c.cmd} role="option" aria-selected={i === sel} onMouseDown={(e) => { e.preventDefault(); c.cmd === '/open' ? setV('/open ') : run(c.cmd); }}>{c.cmd}<span>{c.hint}</span></li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- Desk: the whole app shell inside the peach frame ---------- */
export const DeskContext = React.createContext({ open: () => {} });
export const useDesk = () => React.useContext(DeskContext);
export function Desk({ windows, pace, minutes, account, onCommand, footLinks = ['Docs', 'Referrals', 'Terms', 'Privacy'], emptyText = 'Nothing open. Pick something from the Stack, or type / below.' }) {
  const { areaRef, wins, focused, raise, windowProps } = useWindows(windows);
  const inputRef = React.useRef(null);
  React.useEffect(() => {
    const onKey = (e) => {
      const t = e.target;
      if (e.key === '/' && !(t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) { e.preventDefault(); inputRef.current && inputRef.current.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  const run = (text) => {
    const m = /^\/open\s+(.+)$/i.exec(text);
    if (m) { const q = m[1].toLowerCase(); const w = wins.find((x) => x.id === q || x.title.toLowerCase().startsWith(q)); if (w) raise(w.id); }
    onCommand && onCommand(text);
  };
  const shown = wins.filter((w) => w.open && !w.tucked);
  return (
    <DeskContext.Provider value={{ open: raise }}>
    <div className="pos-desk">
      <div className="pos-desk__frame">
        <div className="pos-desk__bar">
          <LayerBar>
            {pace && <PaceMeter {...pace} />}
            {minutes && <MinutesChip {...minutes} />}
            {account && <AccountMenu {...account} onSelect={(item) => { const id = { 'My account': 'account', Billing: 'billing', Resources: 'resources' }[item]; if (id && wins.some((w) => w.id === id)) raise(id); if (account.onSelect) account.onSelect(item); }} />}
          </LayerBar>
        </div>
        <div className="pos-desk__stack">
          <Stack items={wins.filter((w) => w.stack !== false).map((w) => ({ id: w.id, label: w.stackLabel || w.title, chip: w.chip, layer: w.layer }))} openIds={wins.filter((w) => w.open).map((w) => w.id)} focusedId={focused} onSelect={raise} />
        </div>
        <div className="pos-desk__area" ref={areaRef}>
          {shown.length === 0 && <div className="pos-desk__empty"><p style={{ maxWidth: 320 }}>{emptyText}</p></div>}
          {shown.map((w) => (
            <Window key={w.id} id={'w-' + w.id} title={w.title} layer={w.layer} path={w.path} tabs={w.tabs} flush={w.flush} {...windowProps(w)}>
              {w.render}
            </Window>
          ))}
          <div className="pos-desk__foot">{footLinks.map((l) => (typeof l === 'string' ? <a key={l} href="#">{l}</a> : <a key={l.label} href={l.href || '#'} onClick={(e) => { if (l.open) { e.preventDefault(); raise(l.open); } }}>{l.label}</a>))}</div>
          <div className="pos-desk__cmd">
            <CommandLine onRun={run} inputRef={inputRef} />
            <Button variant="human" size="sm" style={{ height: 48, borderRadius: 'var(--radius-lg)' }} onClick={() => onCommand && onCommand('talk')}>Talk to a person</Button>
          </div>
        </div>
      </div>
    </div>
    </DeskContext.Provider>
  );
}

/* ---------- LiveDesk: the hero stage (the mark at scale) with real, draggable windows ---------- */
export function LiveDesk({ windows, height = 520, minW = 240, minH = 160, ground }) {
  const { areaRef, wins, windowProps } = useWindows(windows, { minW, minH });
  return (
    <div className="pos-stage" data-ground={ground} style={{ height }}>
      <div ref={areaRef} style={{ position: 'absolute', inset: 24, zIndex: 1 }}>
        {wins.filter((w) => w.open && !w.tucked).map((w) => (
          <Window key={w.id} id={'lw-' + w.id} title={w.title} layer={w.layer} path={w.path} tabs={w.tabs} flush={w.flush} {...windowProps(w)} controls={false}>
            {w.render}
          </Window>
        ))}
      </div>
    </div>
  );
}
