import { useI18n } from '../i18n';
import { SectionHead } from './SectionHead';
import { revealDelay } from '../utils/reveal';

export function University() {
  const { t } = useI18n();
  const u = t.university;
  return (
    <section className="section" id="university">
      <div className="container">
        <SectionHead index="05" eyebrow={u.eyebrow} title={u.title} lead={u.lead} />

        <ul className="degrees">
          {u.degrees.map((it) => (
            <li key={it.degree} className="spotlight" data-reveal>
              <p className="mono edu__period">{it.period}</p>
              <h3>{it.degree}</h3>
              <p className="muted">{it.school}</p>
            </li>
          ))}
        </ul>

        <p className="sub-label" data-reveal>{u.areasTitle}</p>
        <div className="areas">
          {u.areas.map((a, i) => (
            <div key={a.title} className="areas__cell spotlight" data-reveal style={revealDelay(i % 3)}>
              <h3>{a.title}</h3>
              <p>{a.items.join(' · ')}</p>
            </div>
          ))}
        </div>

        <div className="uni-projects" data-reveal>
          <p className="sub-label">{u.projectsTitle}</p>
          <ol className="study-list">
            {u.projects.map((p) => (
              <li key={p.title}>
                <span className="study-list__year mono">{p.year}</span>
                <span className="study-list__title">{p.title}</span>
                <span className="study-list__tech mono">{p.tech}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
