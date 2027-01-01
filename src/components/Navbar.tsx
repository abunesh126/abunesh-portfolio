import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../data/site';
import brandLogo from '../assets/profile/logo.svg';
import ThemeControl from './ThemeControl';
import ResumePreview from './ResumePreview';
const links = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Education', id: 'education' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/about') {
      setActiveSection('about');
      return;
    }
    if (location.pathname.startsWith('/projects')) {
      setActiveSection('projects');
      return;
    }

    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const header = document.querySelector('.site-header');
    const update = () => {
      const activeLine = (header?.getBoundingClientRect().bottom ?? 70) + 16;
      const atEnd = window.scrollY > 0
        && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd
        ? sections.at(-1)
        : sections.filter((section) => section.getBoundingClientRect().top <= activeLine).at(-1);
      setActiveSection(current?.id ?? 'home');
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [location.hash, location.pathname]);

  return (
    <>
      <div className="site-header-spacer" aria-hidden="true" />
      <header className="site-header" onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          menuButtonRef.current?.focus();
        }
      }}>
        <Link className="brand" to="/" aria-label="Abunesh home" onClick={() => setOpen(false)}>
          <img className="brand-logo" src={brandLogo} alt="" />
        </Link>
        <nav
          id="primary-navigation"
          className={open ? 'nav-links nav-open' : 'nav-links'}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <Link
              key={link.label}
              to={`/#${link.id}`}
              aria-current={activeSection === link.id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeControl />
          {profile.resumeUrl
            ? <button type="button" className="resume-link" aria-haspopup="dialog" onClick={() => { setOpen(false); setResumeOpen(true); }}>Resume <ArrowUpRight size={15} aria-hidden="true" /></button>
            : <span className="resume-link resume-unavailable" aria-disabled="true" title="Resume PDF is not available yet">Resume <ArrowUpRight size={15} /></span>}
        </div>
        <button
          ref={menuButtonRef}
          className="mobile-menu"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => {
            setOpen(!open);
            if (!open) requestAnimationFrame(() => document.querySelector<HTMLElement>('#primary-navigation a')?.focus());
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      {resumeOpen && <ResumePreview url={profile.resumeUrl} onClose={() => setResumeOpen(false)} />}
    </>
  );
}
