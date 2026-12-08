import { useI18n } from '../i18n';
import { SectionHead } from './SectionHead';
import { revealDelay } from '../utils/reveal';

export function Skills() {
  const { t } = useI18n();
  const l = t.languages;
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHead index="04" eyebrow={t.skills.eyebrow} title={t.skills.title} lead={t.skills.intro} />
        <div className="bento">
          {t.skills.groups.map((g, i) => (
            <div
              key={g.title}
              className={`bento__cell spotlight ${g.wide ? 'bento__cell--wide' : ''}`}
              data-reveal
              style={revealDelay(i % 3)}
            >
              <h3>{g.title}</h3>
              <ul className="skill-list">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {g.note && <p className="bento__note">{g.note}</p>}
            </div>
          ))}
        </div>

        <div className="langs-block" data-reveal>
          <p className="sub-label">{l.title}</p>
          <ul className="langs langs--row">
            {l.items.map((lang) => (
              <li key={lang.name} className="spotlight">
                <div>
                  <h3>{lang.name}</h3>
                  <p className="muted">{lang.level}</p>
                </div>
                <span className="meter" aria-hidden="true">
                  {Array.from({ length: 6 }, (_, i) => (
                    <i key={i} className={i < lang.value ? 'on' : ''} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
