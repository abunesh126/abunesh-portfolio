import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import AboutSection from '../components/about/AboutSection';
import Education from '../components/background/Education';
import ContactSection from '../components/ContactSection';
import ProjectsSection from '../components/projects/ProjectsSection';
import GitHubContributions from '../components/github/GitHubContributions';
import { profile } from '../data/site';

export default function Home() {
  return (
    <>
      <section className="hero editorial-hero section-shell" id="home" tabIndex={-1}>
        <div className="hero-atmosphere" aria-hidden="true">
          <span className="hero-shape hero-shape-ring" />
          <span className="hero-shape hero-shape-dot" />
          <span className="hero-shape hero-shape-cross">✳</span>
          <span className="hero-shape hero-shape-diamond" />
        </div>
        <div className="hero-topline">
          <span><i className="status-dot" /> {profile.availability}</span>
          <span className="mono">{profile.location} · IST</span>
        </div>
        <div className="editorial-stage">
          <div className="editorial-copy editorial-copy-left">
            <span className="eyebrow">DESIGNING DIGITAL EXPERIENCES.</span>
            <h1>CREATIVE</h1>
            <p>Thoughtful interfaces,<br />made with intention.</p>
            <span className="editorial-index mono">01 / CREATIVE PRACTICE</span>
          </div>

          <div className="portrait-column">
            <div className="portrait-frame">
              <img src={profile.portraitUrl} alt="Portrait of Abunesh R P" width={743} height={991} fetchPriority="high" />
              <span className="portrait-frame-label mono">{profile.name} · 2026</span>
            </div>
            <span className="portrait-spark portrait-spark-one" aria-hidden="true">✳</span>
            <span className="portrait-spark portrait-spark-two" aria-hidden="true">·</span>
          </div>

          <div className="editorial-copy editorial-copy-right">
            <span className="eyebrow">ENGINEERING INTELLIGENT SOLUTIONS.</span>
            <h2>DEVELOPER</h2>
            <p>Building intelligent software.<br />Creating meaningful digital products.</p>
            <span className="editorial-index mono">02 / DIGITAL ENGINEERING</span>
          </div>
        </div>
        <div className="hero-signature">
          <div className="signature-intro">
            <span className="signature-name">{profile.name}</span>
            <span className="signature-role">{profile.role}</span>
          </div>
          <div className="signature-services" aria-label="Professional domains">
            <span>AI/ML</span><i />
            <span>Full-Stack Development</span><i />
            <span>Software Engineering</span>
          </div>
          <Link className="editorial-scroll" to="/#contact">
            <span>SCROLL TO CONNECT</span><ArrowDown size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <AboutSection headingLevel="h2" />
      <Education />
      <ProjectsSection />
      <GitHubContributions />
      <ContactSection />
    </>
  );
}
