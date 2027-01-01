import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { achievements, professionalLearning } from '../../data/about';

export default function AchievementsSection() {
  return (
    <section className="about-achievements" aria-labelledby="achievements-title">
      <div className="about-section-heading">
        <div>
          <span className="eyebrow">MY JOURNEY</span>
          <h2 id="achievements-title">Milestones &amp; achievements</h2>
        </div>
      </div>
      <div className="achievement-grid">
        {achievements.map((achievement) => {
          const Icon = achievement.icon;
          return (
            <article className="achievement-card" key={achievement.title}>
              <Icon className="achievement-icon" size={19} strokeWidth={1.5} aria-hidden="true" />
              <span className="eyebrow achievement-category">{achievement.category}</span>
              <h3>{achievement.title}</h3>
              <div className="achievement-meta">
                <span>{achievement.event}</span>
                <time dateTime={achievement.year}>{achievement.year}</time>
              </div>
              <p className="achievement-description">{achievement.description}</p>
            </article>
          );
        })}
      </div>
      <p className="about-learning-note">
        <professionalLearning.icon size={15} strokeWidth={1.5} aria-hidden="true" />
        <span><strong>{professionalLearning.title}</strong> · {professionalLearning.description}</span>
      </p>
      <Link className="about-contact-link" to="/#contact">
        Let’s connect <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </section>
  );
}
