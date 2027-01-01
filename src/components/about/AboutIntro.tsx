import profileImage from '../../assets/profile/Abunesh.jpg';
import { aboutContent } from '../../data/about';

type AboutIntroProps = {
  headingLevel: 'h1' | 'h2';
};

export default function AboutIntro({ headingLevel }: AboutIntroProps) {
  const Heading = headingLevel;

  return (
    <section className="about-intro" aria-labelledby="about-title">
      <figure className="about-portrait">
        <img src={profileImage} alt={aboutContent.name} width={743} height={991} />
        <figcaption>
          <span className="mono">{aboutContent.name.toUpperCase()}</span>
          <span>Curiosity, always.</span>
        </figcaption>
      </figure>

      <div className="about-copy">
        <span className="eyebrow">ABOUT ME</span>
        <Heading id="about-title">
          {aboutContent.titleFirstLine}<br />
          <em>{aboutContent.titleSecondLine}</em>
        </Heading>
        <p className="about-name">I’m {aboutContent.name}.</p>
        <p className="about-roles">
          {aboutContent.roles.map((role) => <span key={role}>{role}</span>)}
        </p>
        <p>{aboutContent.introduction}</p>
        <p>{aboutContent.journey}</p>
        <p>{aboutContent.technicalPractice}</p>
        <p>{aboutContent.outlook}</p>
      </div>
    </section>
  );
}
