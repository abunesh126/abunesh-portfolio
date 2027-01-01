import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import AboutSection from '../components/about/AboutSection';
import ContactSection from '../components/ContactSection';
import profileImage from '../assets/profile/Abunesh.jpg';
import { profile } from '../data/site';

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!hero || !finePointer.matches || reducedMotion.matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      hero.style.setProperty('--pointer-x', `${((event.clientX - bounds.left) / bounds.width - 0.5) * -10}px`);
      hero.style.setProperty('--pointer-y', `${((event.clientY - bounds.top) / bounds.height - 0.5) * -10}px`);
    };
    const resetPointer = () => {
      hero.style.setProperty('--pointer-x', '0px');
      hero.style.setProperty('--pointer-y', '0px');
    };

    hero.addEventListener('pointermove', handlePointerMove);
    hero.addEventListener('pointerleave', resetPointer);
    return () => {
      hero.removeEventListener('pointermove', handlePointerMove);
      hero.removeEventListener('pointerleave', resetPointer);
    };
  }, []);

  return (
    <>
      <section className="hero editorial-hero section-shell" id="home" ref={heroRef}>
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
          <motion.div className="editorial-copy editorial-copy-left" initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, ease: 'easeOut' }}>
            <span className="eyebrow">DESIGNING DIGITAL EXPERIENCES.</span>
            <h1>CREATIVE</h1>
            <p>Thoughtful interfaces,<br />made with intention.</p>
            <span className="editorial-index mono">01 / CREATIVE PRACTICE</span>
          </motion.div>

          <motion.div className="portrait-column" initial={{ opacity: 0, y: 20, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .9, delay: .1, ease: 'easeOut' }}>
            <div className="portrait-frame">
              <img src={profileImage} alt="Portrait of Abunesh R P" width={743} height={991} />
              <span className="portrait-frame-label mono">{profile.name} · 2026</span>
            </div>
            <span className="portrait-spark portrait-spark-one" aria-hidden="true">✳</span>
            <span className="portrait-spark portrait-spark-two" aria-hidden="true">·</span>
          </motion.div>

          <motion.div className="editorial-copy editorial-copy-right" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: .08, ease: 'easeOut' }}>
            <span className="eyebrow">ENGINEERING INTELLIGENT SOLUTIONS.</span>
            <h2>DEVELOPER</h2>
            <p>Building intelligent software.<br />Creating meaningful digital products.</p>
            <span className="editorial-index mono">02 / DIGITAL ENGINEERING</span>
          </motion.div>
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
      <ContactSection />
    </>
  );
}
