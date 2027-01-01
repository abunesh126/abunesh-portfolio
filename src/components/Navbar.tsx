import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../data/site';
import brandLogo from '../assets/profile/logo.svg';
import ThemeControl from './ThemeControl';
const links = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/about') {
      setActiveSection('about');
      return;
    }

    const hashSection = location.hash.slice(1);
    setActiveSection(hashSection || 'home');

    const observedSections = links
      .map(({ href }) => document.getElementById(href.split('#')[1]))
      .filter((section): section is HTMLElement => section !== null);
    const activeLine = (document.querySelector('.site-header')?.getBoundingClientRect().height ?? 70) + 12;

    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) =>
          Math.abs(first.boundingClientRect.top - activeLine) - Math.abs(second.boundingClientRect.top - activeLine),
        )[0];

      if (current) setActiveSection(current.target.id);
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });

    observedSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.hash, location.pathname]);

  return (
    <>
      <div className="site-header-spacer" aria-hidden="true" />
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Abunesh home">
          <img className="brand-logo" src={brandLogo} alt="" />
        </Link>
        <nav
          id="primary-navigation"
          className={open ? 'nav-links nav-open' : 'nav-links'}
          aria-label="Main navigation"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setOpen(false);
              menuButtonRef.current?.focus();
            }
          }}
        >
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              aria-current={activeSection === link.href.split('#')[1] ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeControl />
          {profile.resumeUrl
            ? <a className="resume-link" href={profile.resumeUrl} download>Resume <ArrowUpRight size={15} /></a>
            : <span className="resume-link resume-unavailable" aria-disabled="true" title="Resume PDF is not available yet">Resume <ArrowUpRight size={15} /></span>}
        </div>
        <button
          ref={menuButtonRef}
          className="mobile-menu"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
    </>
  );
}
