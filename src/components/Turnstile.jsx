import { useEffect, useRef } from 'react';
import { TURNSTILE_SITE_KEY } from '../data.js';

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

// Loads Cloudflare's script once. A failed load is forgotten so the next attempt retries it.
let scriptPromise;
function loadTurnstile() {
  scriptPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT;
    script.onload = () => resolve(window.turnstile);
    script.onerror = () => {
      script.remove();
      scriptPromise = undefined;
      reject(new Error('Turnstile did not load'));
    };
    document.head.append(script);
  });
  return scriptPromise;
}

// Cloudflare's bot check. It stays invisible unless Cloudflare wants the visitor to click.
// Each token works once, so the form remounts this (new key) after every attempt.
export default function Turnstile({ lang, theme, onToken }) {
  const host = useRef(null);

  useEffect(() => {
    let id;
    let active = true;
    onToken('');
    loadTurnstile().then((turnstile) => {
      if (!active) return;
      id = turnstile.render(host.current, {
        sitekey: TURNSTILE_SITE_KEY,
        language: lang,
        theme,
        appearance: 'interaction-only',
        size: host.current.clientWidth < 300 ? 'compact' : 'flexible',
        callback: onToken,
        'expired-callback': () => onToken(''),
        'error-callback': () => onToken(''),
      });
    }, () => {}); // blocked or offline: no token, and the form explains what to do
    return () => {
      active = false;
      if (id) window.turnstile.remove(id);
    };
  }, [lang, theme, onToken]);

  return <div ref={host} />;
}
