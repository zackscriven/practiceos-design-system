import { Kicker, Button, Field, usePopover } from './core.jsx';
const React = window.React;

/* Client-facing pieces of the desk: clip review and picking, sign-in, account menu,
   client switcher and the setup form. Plain controlled components; the host owns the data. */

const STATE_COPY = {
  sent: ['Sent. Waiting for PracticeOS to record it.', 'This usually takes a minute or two.'],
  applied: ['Recorded in PracticeOS', ''],
  refused: ['PracticeOS did not record this.', 'Nothing was changed. You can try again.'],
};

/* ---------- ReviewCard: one clip, two decisions, one status ---------- */
export function ReviewCard({ title, meta = [], media, approveLabel = 'Approve', changesLabel = 'Request changes', state, detail, note, busy, onApprove, onRequestChanges }) {
  const [copy, extra] = state ? STATE_COPY[state] : [];
  return (
    <div className="pos-review" data-state={state || undefined}>
      <h3 className="pos-review__title">{title}</h3>
      {meta.length > 0 && <div className="pos-review__meta">{meta.join(' · ')}</div>}
      {media && <div className="pos-review__media">{media}</div>}
      {state ? (
        <div className="pos-review__status" role="status" data-state={state}>
          <b>{copy}</b>{detail || extra}
        </div>
      ) : (
        <div className="pos-review__actions">
          <Button variant="primary" disabled={busy} onClick={onApprove}>{approveLabel}</Button>
          <Button variant="secondary" disabled={busy} onClick={onRequestChanges}>{changesLabel}</Button>
        </div>
      )}
      {note && <div className="pos-review__note">{note}</div>}
    </div>
  );
}

/* ---------- PickList: clip ideas, each with Make or Drop ---------- */
export function PickList({ items, makeLabel = 'Make this clip', dropLabel = 'Drop it', empty = 'No clip ideas waiting.', onMake, onDrop }) {
  if (!items || !items.length) return <div className="pos-pick__empty">{empty}</div>;
  return (
    <ul className="pos-pick">
      {items.map((it) => (
        <li key={it.id} className="pos-pick__item" data-state={it.state || undefined}>
          <div className="pos-pick__text">
            <span className="pos-pick__title">{it.title}</span>
            {it.meta && <span className="pos-pick__meta">{it.meta}</span>}
          </div>
          {it.state ? <span className="pos-pick__done">{it.state}</span> : (
            <div className="pos-pick__actions">
              <Button variant="primary" size="sm" onClick={() => onMake && onMake(it.id)}>{makeLabel}</Button>
              <Button variant="quiet" size="sm" onClick={() => onDrop && onDrop(it.id)}>{dropLabel}</Button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

/* ---------- SignInPanel: email, then a 6-digit code ---------- */
export function SignInPanel({ step = 'email', email = '', error, busy, kicker = 'PracticeOS private beta', invitationNote = 'Access is by invitation. If your email is not recognised yet, write to us and we will add you.', onEmail, onCode, onBack }) {
  const [em, setEm] = React.useState(email);
  const [code, setCode] = React.useState('');
  const isCode = step === 'code';
  const submit = () => (isCode ? onCode && onCode(code.replace(/\D/g, '')) : onEmail && onEmail(em.trim()));
  return (
    <div className="pos-signin">
      <Kicker tone="signal">{kicker}</Kicker>
      <h1 className="pos-signin__h">{isCode ? 'Check your email' : 'Sign in'}</h1>
      <p className="pos-signin__lead">{isCode ? `If ${email || 'that address'} has an invitation, a sign-in email is on its way. Tap the link in it, or enter the code if it shows one.` : 'Use the email address your invitation was sent to.'}</p>
      <div className="pos-signin__card">
        {isCode
          ? <input className="pos-input pos-signin__code" inputMode="numeric" autoComplete="one-time-code" maxLength={8} placeholder={'••••••'} aria-label="Sign-in code" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submit()} />
          : <Field label="Email" type="email" placeholder="name@yourpractice.com" value={em} onChange={(e) => setEm(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submit()} />}
        <Button variant="primary" disabled={busy} onClick={submit}>{isCode ? 'Sign in' : 'Email me a code'}</Button>
        {isCode && <Button variant="quiet" onClick={onBack}>Use a different email</Button>}
        <div className="pos-signin__err" role="alert">{error || ''}</div>
      </div>
      {!isCode && <p className="pos-signin__hint">{invitationNote}</p>}
    </div>
  );
}

/* ---------- AccountMenu: initial chip, email, client, manage, sign out ---------- */
export function AccountMenu({ initial = '?', email, client, manageLabel = 'Manage subscription', signOutLabel = 'Sign out', onManage, onSignOut }) {
  const { open, setOpen, ref } = usePopover();
  return (
    <span className="pos-anchor" ref={ref}>
      <button type="button" className="pos-chip pos-acct__btn" aria-haspopup="menu" aria-expanded={String(open)} aria-label="Account menu" onClick={() => setOpen(!open)}>{initial}</button>
      {open && (
        <div className="pos-pop pos-acct__pop" role="menu">
          {email && <div className="pos-acct__email">{email}</div>}
          {client && <div>{client}</div>}
          <Button variant="secondary" onClick={onManage}>{manageLabel}</Button>
          <Button variant="quiet" onClick={onSignOut}>{signOutLabel}</Button>
        </div>
      )}
    </span>
  );
}

/* ---------- ClientSwitcher: shown only when someone has more than one client ---------- */
export function ClientSwitcher({ clients, value, onChange }) {
  if (!clients || clients.length < 2) return null;
  return (
    <select className="pos-input pos-switch" aria-label="Client" value={value} onChange={(e) => onChange && onChange(e.target.value)}>
      {clients.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
    </select>
  );
}

/* ---------- SetupForm: stacked step cards, tick boxes, the business-details line ---------- */
export function SetupForm({ steps, values = {}, onChange, note = 'Business details only. Please leave out patient or client information.', saveLabel = 'Save', saved, onSave }) {
  return (
    <form className="pos-setup" onSubmit={(e) => { e.preventDefault(); onSave && onSave(); }}>
      <p className="pos-setup__note">{note}</p>
      {steps.map((s, n) => (
        <section key={s.title} className="pos-setup__card">
          <div className="pos-setup__step" data-done={s.done ? 'true' : undefined}>{`Step ${n + 1}${s.done ? ' · Saved' : ''}`}</div>
          <h3 className="pos-setup__title">{s.title}</h3>
          {s.fields.map((f) => f.kind === 'tick'
            ? (
              <label key={f.key} className="pos-setup__tick">
                <input type="checkbox" checked={!!values[f.key]} onChange={(e) => onChange && onChange(f.key, e.target.checked)} />
                <span>{f.label}</span>
              </label>
            ) : <Field key={f.key} label={f.label} placeholder={f.placeholder} value={values[f.key] || ''} onChange={(e) => onChange && onChange(f.key, e.target.value)} />)}
        </section>
      ))}
      <div className="pos-setup__foot">
        <Button variant="primary" type="submit">{saveLabel}</Button>
        {saved && <span className="pos-setup__saved" role="status">Saved</span>}
      </div>
    </form>
  );
}
