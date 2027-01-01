import AboutIntro from './AboutIntro';
import AchievementsSection from './AchievementsSection';
import '../../styles/about.css';

type AboutSectionProps = {
  headingLevel: 'h1' | 'h2';
};

export default function AboutSection({ headingLevel }: AboutSectionProps) {
  return (
    <div className="about-page section-shell" id="about" tabIndex={-1}>
      <AboutIntro headingLevel={headingLevel} />
      <AchievementsSection />
    </div>
  );
}
