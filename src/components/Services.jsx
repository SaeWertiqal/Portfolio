import Reveal from './Reveal.jsx';
import { SectionHead } from './Sections.jsx';

export default function Services({ t, onChoose }) {
  return (
    <section className="section container" id="services">
      <SectionHead title={t.title} />
      <Reveal as="p" className="lead">{t.intro}</Reveal>
      <div className="plans">
        {t.items.map((plan, i) => (
          <Reveal as="article" key={plan.id} className="plan card" delay={i * 100}>
            <h3>{plan.name}</h3>
            <p className="plan__price">
              <strong>{plan.price}</strong>{plan.period && <span>{plan.period}</span>}
            </p>
            <p className="plan__summary">{plan.summary}</p>
            <ul className="dot-list">
              {plan.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <a className="btn btn--ghost" href="#quote" onClick={() => onChoose(plan.id)}>{plan.cta}</a>
          </Reveal>
        ))}
      </div>
      <dl className="notes">
        {t.notes.map((note) => (
          <div key={note.term}>
            <dt>{note.term}</dt>
            <dd>
              {note.detail}{' '}
              {note.link && <a href="#quote" onClick={() => onChoose('custom')}>{note.link}</a>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
