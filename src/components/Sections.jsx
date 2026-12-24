import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { WhatsAppIcon, MailIcon, GitHubIcon, ArrowIcon } from './Icons.jsx';
import { NAME, CONTACT, RESUME_URL } from '../data.js';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export function SectionHead({ title }) {
  return (
    <Reveal className="section__head">
      <h2>{title}</h2>
    </Reveal>
  );
}

export function Hero({ t }) {
  return (
    <section className="hero container" id="top">
      <Reveal as="p" className="hero__role"><strong>{NAME}</strong> {t.role}</Reveal>
      <Reveal as="h1" delay={100}>{t.headline}</Reveal>
      <Reveal as="p" className="hero__intro" delay={200}>{t.intro}</Reveal>
      <Reveal delay={300}>
        <div className="btn-row">
          <a className="btn btn--primary" href="#quote">{t.ctaQuote}</a>
          <a className="btn btn--ghost" href="#projects">{t.ctaWork}</a>
        </div>
      </Reveal>
      <Reveal as="p" className="hero__hiring" delay={400}>
        <span>{t.hiring}</span>
        {RESUME_URL && <a href={RESUME_URL} {...external}>{t.resume}</a>}
        <a href={CONTACT.github} {...external}>GitHub</a>
        <a href="#experience">{t.experience}</a>
        <a href="#skills">{t.skills}</a>
      </Reveal>
      <a className="scroll-cue" href="#services" aria-label={t.scroll}><span /></a>
    </section>
  );
}

export function About({ t }) {
  return (
    <section className="section container" id="about">
      <SectionHead title={t.title} />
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
      <SectionHead title={t.title} />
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

function Project({ project: p, t }) {
  return (
    <Reveal as="article" className={`project card${p.image ? ' project--wide' : ''}`}>
      {p.image && <img className="project__shot" {...p.image} loading="lazy" />}
      <div className="project__body">
        <span className={`badge${p.url ? ' badge--live' : ''}`}>{p.status}</span>
        <h4>{p.title}</h4>
        <p>{p.description}</p>
        <ul className="dot-list">
          {p.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
        <ul className="tags">
          {p.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        {p.url && (
          <div className="project__links">
            <a className="project__link" href={p.url} {...external}>{t.visit} <ArrowIcon /></a>
            {p.releases && <a className="project__link" href={p.releases} {...external}>{t.releases} <ArrowIcon /></a>}
          </div>
        )}
      </div>
    </Reveal>
  );
}

export function Projects({ t }) {
  return (
    <section className="section container" id="projects">
      <SectionHead title={t.title} />
      {['commercial', 'personal'].map((type) => (
        <div key={type} className="project-group">
          <h3 className="group-title">{t.groups[type]}</h3>
          <div className="projects">
            {t.items.filter((p) => p.type === type).map((p) => (
              <Project key={p.title} project={p} t={t} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export function Experience({ t }) {
  return (
    <section className="section container" id="experience">
      <SectionHead title={t.title} />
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
      <SectionHead title={t.title} />
      <Reveal as="p" className="lead">{t.text}</Reveal>
      <Reveal delay={100}>
        <div className="btn-row">
          <a className="btn btn--primary" href={CONTACT.whatsapp} {...external}><WhatsAppIcon /> WhatsApp</a>
          <a className="btn btn--ghost" href={CONTACT.gmail} {...external}><MailIcon /> Gmail</a>
          <a className="btn btn--ghost" href={CONTACT.github} {...external}><GitHubIcon /> GitHub</a>
        </div>
      </Reveal>
      <Reveal as="p" className="contact__plain" delay={200}>
        {CONTACT.phoneLabel} · {CONTACT.email}
      </Reveal>
    </section>
  );
}
