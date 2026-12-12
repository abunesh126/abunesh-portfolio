import { useEffect, useState } from 'react';
export default function Preloader() {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem('arp-loaded'));
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const next = Math.min(100, Math.round(((now - start) / 850) * 100));
      setProgress(next);
      if (next < 100) frame = requestAnimationFrame(tick);
      else { sessionStorage.setItem('arp-loaded', '1'); window.setTimeout(() => setVisible(false), 160); }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible]);
  if (!visible) return null;
  return <div className="preloader" role="status" aria-label="Loading portfolio">
    <div className="loader-orbit"><span className="loader-core" /><span className="orbit orbit-one" /><span className="orbit orbit-two" /></div>
    <p className="loader-label">PREPARING THE EXPERIENCE</p>
    <div className="loader-progress"><span style={{ width: `${progress}%` }} /></div>
    <div className="loader-meta"><span>ARP / DIGITAL PORTFOLIO</span><span>{progress.toString().padStart(2, '0')}%</span></div>
  </div>;
}
