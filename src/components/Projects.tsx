import { useI18n } from '../i18n';
import { ProjectSlider } from './ProjectSlider';
import { SectionHead } from './SectionHead';

export function Projects() {
  const { t } = useI18n();
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHead index="02" eyebrow={t.projects.eyebrow} title={t.projects.title} lead={t.projects.lead} />
        <div data-reveal>
          <ProjectSlider items={t.projects.items} />
        </div>
      </div>
    </section>
  );
}
