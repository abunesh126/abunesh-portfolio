import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../data/site';
import ThemeControl from './ThemeControl';
const links = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#about' },
  { label: 'Skills', href: '#expertise' },
  { label: 'Projects', href: '#work' },
  { label: 'GitHub', href: profile.github, external: true },
  { label: 'Contact', href: '#contact' },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><a className="brand" href="#home" aria-label="Abunesh home">ARP<span>.</span></a>
    <nav id="primary-navigation" className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">{links.map((link) => <a key={link.label} href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined} onClick={() => setOpen(false)}>{link.label}</a>)}</nav>
    <div className="nav-actions"><ThemeControl /><a className="resume-link" href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15} /></a></div>
    <button className="mobile-menu" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </header>;
}
