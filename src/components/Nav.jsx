import { useEffect, useState } from 'react';
import { MUSIC_URL } from '../data.js';
import { SunIcon, MoonIcon, MenuIcon, MotionIcon } from './Icons.jsx';
import MusicToggle from './MusicToggle.jsx';

export default function Nav({ t, theme, onToggleTheme, lang, onToggleLang, motion, onToggleMotion }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const themeLabel = theme === 'dark' ? t.toLight : t.toDark;
  const motionLabel = motion ? t.motionPause : t.motionPlay;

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
          <button className="lang-btn" onClick={onToggleLang} title={t.lang}>
            <span className={lang === 'en' ? 'is-active' : ''}>EN</span>{' '}
            <span className={lang === 'es' ? 'is-active' : ''}>ES</span>{' '}
            {/* Written in the language it switches to, so it needs its own lang. */}
            <b className="sr-only" lang={lang === 'en' ? 'es' : 'en'}>{t.lang}</b>
          </button>
          <button className="icon-btn motion-btn" onClick={onToggleMotion} aria-label={motionLabel} title={motionLabel}>
            <MotionIcon off={!motion} />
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
