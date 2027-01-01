import CertificatesSection from './CertificatesSection';
import EducationSection from './EducationSection';
import SkillsSection from './SkillsSection';
import { backgroundContent } from '../../data/background';
import '../../styles/background.css';

export default function Education() {
  return (
    <section className="background-page section-shell" id="education" aria-labelledby="education-title" tabIndex={-1}>
      <header className="background-page-heading">
        <h2 id="education-title">Education &amp; <em>Expertise.</em></h2>
        <p>{backgroundContent.description}</p>
      </header>
      <EducationSection />
      <SkillsSection />
      <CertificatesSection />
    </section>
  );
}
