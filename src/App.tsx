import { useEffect, useLayoutEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import About from './pages/About';
import Home from './pages/Home';

function ScrollExperience() {
  const lenisRef = useRef<Lenis | null>(null);
  const previousLocationKey = useRef('');
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      lenisRef.current?.destroy();
      lenisRef.current = preference.matches
        ? null
        : new Lenis({ autoRaf: true, duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 });
    };
    sync();
    preference.addEventListener('change', sync);
    return () => {
      preference.removeEventListener('change', sync);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const previousKey = previousLocationKey.current;
    if (previousKey && previousKey !== location.key) {
      const savedPosition = sessionStorage.getItem(`arp-scroll-${previousKey}`);
      if (!location.state?.returnTo || savedPosition === null) {
        sessionStorage.setItem(`arp-scroll-${previousKey}`, String(window.scrollY));
      }
    }
    previousLocationKey.current = location.key;

    let frame = 0;
    frame = requestAnimationFrame(() => {
      const savedPosition = navigationType === 'POP'
        ? sessionStorage.getItem(`arp-scroll-${location.key}`)
        : null;
      if (savedPosition !== null) {
        const scrollY = Number(savedPosition);
        if (lenisRef.current) lenisRef.current.scrollTo(scrollY, { immediate: true });
        else window.scrollTo({ top: scrollY, behavior: 'instant' });
        return;
      }

      const sectionId = location.hash
        ? location.hash.slice(1)
        : location.pathname === '/contact'
          ? 'contact'
          : null;
      if (sectionId) {
        const target = document.getElementById(sectionId);
        if (target) {
          const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 70;
          const scrollOffset = headerHeight + (document.querySelector('.site-header')?.getBoundingClientRect().top ?? 0) + 12;
          if (navigationType === 'PUSH') target.focus({ preventScroll: true });
          if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -scrollOffset });
          else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - scrollOffset, behavior: 'auto' });
        }
      } else if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [location.key, location.hash, location.state, navigationType]);

  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <ScrollExperience />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
