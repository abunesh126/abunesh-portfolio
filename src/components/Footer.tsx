import { Link } from 'react-router-dom';
import brandLogo from '../assets/profile/logo.svg';
import { profile, socialLinks } from '../data/site';

export default function Footer() {
  return (
    <footer className="site-footer section-shell">
      <Link className="brand" to="/" aria-label="Abunesh home"><img className="brand-logo" src={brandLogo} alt="" /></Link>
      <span className="footer-note">Built with curiosity &amp; a little caffeine.</span>
      <div className="footer-socials">
        {socialLinks.map((item) => (
          <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
            {item.label}
          </a>
        ))}
      </div>
      <span className="mono copyright">© {new Date().getFullYear()} {profile.name}</span>
    </footer>
  );
}
