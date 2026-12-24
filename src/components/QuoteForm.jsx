import { useState } from 'react';
import Turnstile from './Turnstile.jsx';
import { SectionHead } from './Sections.jsx';
import { MailIcon, WhatsAppIcon } from './Icons.jsx';
import { CONTACT } from '../data.js';
import { FIELDS, LIMITS, SERVICE_IDS, validateQuote, whatsappLink } from '../quote.js';

// Label, control and error message, wired together for screen readers.
function Field({ name, t, error, optional, as: Tag = 'input', className = '', children, ...rest }) {
  const id = `quote-${name}`;
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>
        {t.labels[name]} {optional && <span>{t.optional}</span>}
      </label>
      <Tag
        id={id}
        name={name}
        maxLength={Tag === 'select' ? undefined : LIMITS[name]}
        required={!optional}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      >
        {children}
      </Tag>
      {error && <p className="field__error" id={`${id}-error`}>{t[error][name]}</p>}
    </div>
  );
}

// Posts to functions/api/quote.js. "sent" is shown only after that function confirms the email.
export default function QuoteForm({ t, lang, theme, service, onService }) {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | 'sending' | 'sent' | 'unchecked' | 'failed' | 'whatsapp'
  const [started, setStarted] = useState(false); // the spam check loads when someone starts the form
  const [token, setToken] = useState('');
  const [attempt, setAttempt] = useState(0);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const viaWhatsapp = e.nativeEvent.submitter?.value === 'whatsapp';
    const data = Object.fromEntries(new FormData(form));
    const values = Object.fromEntries(FIELDS.map((f) => [f, (data[f] || '').trim()]));
    const found = validateQuote(values);
    setErrors(found);
    setStatus(null);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.elements[firstInvalid].focus();
      return;
    }
    if (viaWhatsapp) {
      window.open(whatsappLink(values, t, CONTACT), '_blank', 'noopener');
      setStatus('whatsapp');
      return;
    }

    if (!token) {
      setStatus('unchecked');
      if (!window.turnstile) setAttempt((n) => n + 1); // the script failed to load, so try it again
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, lang, company_fax: data.company_fax, turnstile: token }),
      });
      if (!res.ok || (await res.json()).ok !== true) throw new Error('not accepted');
      form.reset();
      onService('');
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
    setAttempt((n) => n + 1); // the token is used up, so get a new one
  };

  const clearError = (name) => setErrors(({ [name]: _, ...others }) => others);
  const field = (name) => ({ name, t, error: errors[name] });

  return (
    <section className="section container quote" id="quote">
      <div>
        <SectionHead title={t.title} />
        <p className="lead">{t.text}</p>
      </div>
      <form className="quote__form" noValidate onFocus={() => setStarted(true)} onSubmit={onSubmit} onChange={(e) => clearError(e.target.name)}>
        <Field {...field('name')} autoComplete="name" />
        <Field {...field('business')} autoComplete="organization" />
        <Field {...field('email')} type="email" autoComplete="email" />
        <Field {...field('phone')} optional type="tel" autoComplete="tel" />
        <Field {...field('website')} optional type="text" inputMode="url" autoComplete="url" autoCapitalize="none" />
        <Field {...field('service')} as="select" value={service} onChange={(e) => onService(e.target.value)}>
          <option value="" disabled>{t.choose}</option>
          {SERVICE_IDS.map((id) => <option key={id} value={id}>{t.services[id]}</option>)}
        </Field>
        <Field {...field('description')} as="textarea" className="field--wide" rows={5} placeholder={t.descriptionHint} />
        {/* Hidden from people; bots that fill it in are rejected by the function. */}
        <input className="quote__trap" name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="field--wide quote__send">
          {started && <Turnstile key={attempt} lang={lang} theme={theme} onToken={setToken} />}
          <div className="btn-row">
            <button className="btn btn--primary" type="submit" aria-disabled={status === 'sending'}>
              <MailIcon /> {status === 'sending' ? t.sending : t.send}
            </button>
            <button className="btn btn--ghost" type="submit" value="whatsapp"><WhatsAppIcon /> {t.sendWhatsapp}</button>
          </div>
          <p className="hint">{t.how}</p>
          <p className="quote__status" role="status">
            {t.status[status]}
            {['unchecked', 'failed', 'whatsapp'].includes(status) && <> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</>}
          </p>
        </div>
      </form>
    </section>
  );
}
