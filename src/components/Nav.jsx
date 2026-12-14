import { useEffect, useState } from 'react';
import { MUSIC_URL } from '../data.js';
import { SunIcon, MoonIcon, MenuIcon } from './Icons.jsx';
import MusicToggle from './MusicToggle.jsx';

export default function Nav({ t, theme, onToggleTheme, lang, onToggleLang }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const themeLabel = theme === 'dark' ? t.toLight : t.toDark;

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>SF<span>.</span></a>

        <nav className={`nav__links${open ? ' is-open' : ''}`} aria-label="Main">
          {t.links.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>

        <div className="nav__actions">
          <button className="lang-btn" onClick={onToggleLang} aria-label={t.lang} title={t.lang}>
            <span className={lang === 'en' ? 'is-active' : ''}>EN</span>
            <span className={lang === 'es' ? 'is-active' : ''}>ES</span>
          </button>
          <MusicToggle url={MUSIC_URL} labels={t} />
          <button className="icon-btn" onClick={onToggleTheme} aria-label={themeLabel} title={themeLabel}>
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button className="icon-btn nav__menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t.menu}>
            <MenuIcon open={open} />
          </button>
        </div>
      </div>
      <div className="nav__progress" aria-hidden="true" />
    </header>
  );
}
