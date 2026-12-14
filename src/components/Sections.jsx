import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { WhatsAppIcon, MailIcon, ArrowIcon } from './Icons.jsx';
import { NAME, CONTACT } from '../data.js';

const external = { target: '_blank', rel: 'noopener noreferrer' };

function SectionHead({ eyebrow, title }) {
  return (
    <Reveal className="section__head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </Reveal>
  );
}

export function Hero({ t }) {
  return (
    <section className="hero container" id="top">
      <Reveal as="p" className="eyebrow">
        <span className="wave" aria-hidden="true">👋</span> {t.greeting}
      </Reveal>
      <Reveal as="h1" delay={100}>{NAME}</Reveal>
      <Reveal as="p" className="hero__role" delay={200}>{t.role}</Reveal>
      <Reveal as="p" className="hero__intro" delay={300}>{t.intro}</Reveal>
      <Reveal delay={400}>
        <div className="btn-row">
          <a className="btn btn--primary" href="#projects">{t.ctaWork} <ArrowIcon /></a>
          <a className="btn btn--ghost" href="#contact">{t.ctaTalk}</a>
        </div>
      </Reveal>
      <a className="scroll-cue" href="#about" aria-label={t.ctaWork}><span /></a>
    </section>
  );
}

export function About({ t }) {
  return (
    <section className="section container" id="about">
      <SectionHead eyebrow={t.eyebrow} title={t.title} />
      {t.paragraphs.map((text, i) => (
        <Reveal as="p" key={i} className="lead" delay={i * 100}>{text}</Reveal>
      ))}
      <div className="stats">
        {t.stats.map((s, i) => (
          <Reveal key={s.value} className="stat card" delay={i * 100}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Skill({ name, detail }) {
  const [open, setOpen] = useState(false);
  return (
    <li className={`skill${open ? ' is-open' : ''}`}>
      <button className="skill__head" onClick={() => setOpen(!open)} aria-expanded={open}>
        {name}
        <span className="skill__plus" aria-hidden="true" />
      </button>
      <div className="skill__body"><p>{detail}</p></div>
    </li>
  );
}

export function Skills({ t }) {
  return (
    <section className="section container" id="skills">
      <SectionHead eyebrow={t.eyebrow} title={t.title} />
      <Reveal as="p" className="hint">{t.hint}</Reveal>
      <div className="skill-groups">
        {t.groups.map((group, i) => (
          <Reveal key={i} delay={i * 120}>
            <h3 className="group-title">{group.title}</h3>
            <ul className="skills">
              {group.skills.map((s) => <Skill key={s.name} {...s} />)}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Projects({ t }) {
  return (
    <section className="section container" id="projects">
      <SectionHead eyebrow={t.eyebrow} title={t.title} />
      <div className="projects">
        {t.items.map((p, i) => (
          <Reveal as="article" key={i} className="project card" delay={i * 120}>
            <span className={`badge${p.url ? ' badge--live' : ''}`}>{p.status}</span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <ul className="project__list">
              {p.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <ul className="tags">
              {p.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            {p.url && (
              <a className="project__link" href={p.url} {...external}>{t.visit} <ArrowIcon /></a>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Experience({ t }) {
  return (
    <section className="section container" id="experience">
      <SectionHead eyebrow={t.eyebrow} title={t.title} />
      <ol className="timeline">
        {t.items.map((e, i) => (
          <Reveal as="li" key={i} delay={i * 80}>
            <h3>{e.role}</h3>
            <p className="timeline__meta">{[e.place, e.time].filter(Boolean).join(' · ')}</p>
            <p>{e.detail}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function Contact({ t }) {
  return (
    <section className="section container" id="contact">
      <SectionHead eyebrow={t.eyebrow} title={t.title} />
      <Reveal as="p" className="lead">{t.text}</Reveal>
      <Reveal delay={100}>
        <div className="btn-row">
          <a className="btn btn--primary" href={CONTACT.whatsapp} {...external}><WhatsAppIcon /> WhatsApp</a>
          <a className="btn btn--ghost" href={CONTACT.gmail} {...external}><MailIcon /> Gmail</a>
        </div>
      </Reveal>
      <Reveal as="p" className="contact__plain" delay={200}>
        {CONTACT.phoneLabel} · {CONTACT.email}
      </Reveal>
    </section>
  );
}
