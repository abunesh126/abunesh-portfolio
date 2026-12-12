import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Github, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import SectionHeading from '../components/SectionHeading';
import { capabilities, featuredProjects, profile, socialLinks } from '../data/site';

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const [portraitMissing, setPortraitMissing] = useState(false);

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

  return <>
    <Navbar />
    <main>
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
              {portraitMissing ? (
                <div className="portrait-placeholder" aria-label="Portrait placeholder">
                  <span className="placeholder-orbit placeholder-orbit-one" />
                  <span className="placeholder-orbit placeholder-orbit-two" />
                  <span className="placeholder-mark">ARP<span>.</span></span>
                  <span className="placeholder-caption mono">YOUR PORTRAIT<br />GOES HERE</span>
                </div>
              ) : (
                <img
                  src="/assets/profile/profile.webp"
                  alt="Portrait of Abunesh R P"
                  onError={() => setPortraitMissing(true)}
                />
              )}
              <span className="portrait-frame-label mono">ABUNESH R P · 2026</span>
            </div>
            <span className="portrait-spark portrait-spark-one" aria-hidden="true">✳</span>
            <span className="portrait-spark portrait-spark-two" aria-hidden="true">·</span>
          </motion.div>

          <motion.div className="editorial-copy editorial-copy-right" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: .08, ease: 'easeOut' }}>
            <span className="eyebrow">BUILDING MEANINGFUL PRODUCTS.</span>
            <h2>DEVELOPER</h2>
            <p>Designing digital experiences.<br />Building meaningful products.</p>
            <span className="editorial-index mono">02 / DIGITAL CRAFT</span>
          </motion.div>
        </div>
        <div className="hero-signature">
          <div className="signature-intro">
            <span className="signature-name">{profile.name}</span>
            <span className="signature-role">{profile.role}</span>
          </div>
          <div className="signature-services" aria-label="Services">
            <span>UI/UX Design</span><i />
            <span>Web Development</span><i />
            <span>Creative Development</span>
          </div>
          <a className="scroll-hint editorial-scroll" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </div>
      </section>

      <section className="intro-strip section-shell" id="about"><div className="intro-mark">A<span>.</span></div><div><span className="eyebrow">A LITTLE ABOUT MY APPROACH</span><p>I enjoy taking an idea from a rough sketch to a working product — understanding the problem, shaping the experience, engineering the details, and refining what matters.</p></div><a className="round-link" href="#contact" aria-label="Get in touch"><ArrowUpRight /></a></section>

      <section className="work-section section-shell" id="work"><SectionHeading eyebrow="01 / SELECTED WORK" title="A few things I've been building." note="A snapshot of experiments, research, and products. Each project has a problem to solve and a story behind the build." />
        <div className="project-list">{featuredProjects.map((project, index) => <motion.article className="project-row" key={project.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .5, delay: index * .08 }}>
          <span className="project-number mono">{project.number}</span><div className={`project-visual visual-${index + 1}`}><span>{project.name}</span><small>{project.type}</small><div className="visual-orb" /></div>
          <div className="project-info"><span className="eyebrow">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><span className="project-status">{project.status}</span></div>
          <a className="project-arrow" href={`mailto:${profile.email}?subject=${encodeURIComponent(`Tell me about ${project.name}`)}`} aria-label={`Ask about ${project.name}`}><ArrowUpRight /></a>
        </motion.article>)}</div>
        <p className="section-footnote mono">MORE CASE STUDIES WILL BE ADDED AS THEY ARE REFINED.</p>
      </section>

      <section className="capability-section section-shell" id="expertise"><SectionHeading eyebrow="02 / WHAT I DO" title="Curiosity, shaped into craft." />
        <div className="capability-grid">{capabilities.map((item) => <article className="capability-card" key={item.number}><span className="mono">{item.number}</span><div className="capability-icon">{item.number === '01' ? <Sparkles /> : item.number === '02' ? <Code2 /> : <Github />}</div><h3>{item.title}</h3><p>{item.detail}</p><ArrowUpRight className="capability-arrow" size={18} /></article>)}</div>
      </section>

      <section className="playground-section section-shell" id="playground"><div className="playground-card"><div><span className="eyebrow">03 / BEYOND THE BRIEF</span><h2>Room for<br /><em>experimentation.</em></h2><p>Small creative builds, interface explorations, and concepts that let me test an idea just because it might lead somewhere interesting.</p><a className="text-link" href="#contact">Explore the playground <ArrowRight size={16} /></a></div><div className="playground-art"><div className="play-card card-one">Aa<span>Type studies</span></div><div className="play-card card-two"><span className="play-sun" /> <span>Visual systems</span></div><div className="play-card card-three">01<span>Experiments</span></div></div></div></section>

      <section className="contact-section section-shell" id="contact"><span className="eyebrow">04 / HAVE SOMETHING IN MIND?</span><h2>Let's make something<br /><em>meaningful.</em></h2><a className="button button-primary" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={17} /></a><div className="contact-meta"><span className="mono">CURRENTLY OPEN TO COLLABORATIONS</span><span className="mono">{profile.location}</span></div></section>
    </main>
    <footer className="site-footer section-shell"><a className="brand" href="#home">ARP<span>.</span></a><span className="footer-note">Built with curiosity & a little caffeine.</span><div className="footer-socials">{socialLinks.map((item) => <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label}</a>)}</div><span className="mono copyright">© {new Date().getFullYear()} ABUNESH R P</span></footer>
  </>;
}
