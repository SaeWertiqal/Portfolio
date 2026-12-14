import { useEffect, useState } from 'react';
import Nav from './components/Nav.jsx';
import Stars from './components/Stars.jsx';
import { Hero, About, Skills, Projects, Experience, Contact } from './components/Sections.jsx';
import { CONTENT, FULL_NAME } from './data.js';

function saved(key, fallback) {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}

function store(key, value) {
  try { localStorage.setItem(key, value); } catch { /* storage unavailable */ }
}

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  const [lang, setLang] = useState(() => saved('lang', navigator.language.startsWith('es') ? 'es' : 'en'));
  const [switching, setSwitching] = useState(false);
  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#20174D' : '#F7F1FF';
    store('theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    store('lang', lang);
  }, [lang]);

  // Fade the page out, swap the language, then fade back in.
  const toggleLang = () => {
    setSwitching(true);
    setTimeout(() => {
      setLang((l) => (l === 'en' ? 'es' : 'en'));
      setSwitching(false);
    }, 250);
  };

  return (
    <>
      <div className="backdrop" aria-hidden="true"><span /><span /><span /></div>
      <Stars />
      <Nav
        t={t.nav}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        lang={lang}
        onToggleLang={toggleLang}
      />
      <div className={`page${switching ? ' is-switching' : ''}`}>
        <main>
          <Hero t={t.hero} />
          <About t={t.about} />
          <Skills t={t.skills} />
          <Projects t={t.projects} />
          <Experience t={t.experience} />
          <Contact t={t.contact} />
        </main>
        <footer className="footer container">
          <p>{t.footer.thanks} © {new Date().getFullYear()} {FULL_NAME}</p>
          <a href="#top">{t.footer.top} ↑</a>
        </footer>
      </div>
    </>
  );
}
