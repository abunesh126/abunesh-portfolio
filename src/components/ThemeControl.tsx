import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { applyTheme, type ThemeMode } from '../lib/theme';
const choices: { mode: ThemeMode; label: string; Icon: typeof Monitor }[] = [
  { mode: 'auto', label: 'System theme', Icon: Monitor },
  { mode: 'dark', label: 'Dark theme', Icon: Moon },
  { mode: 'light', label: 'Light theme', Icon: Sun },
];
export default function ThemeControl() {
  const [mode, setMode] = useState<ThemeMode>(() => (localStorage.getItem('arp-theme') as ThemeMode) || 'auto');
  useEffect(() => {
    applyTheme(mode);
    localStorage.setItem('arp-theme', mode);
  }, [mode]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const update = () => { if (mode === 'auto') applyTheme('auto'); };
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [mode]);
  const current = choices.find((item) => item.mode === mode)!;
  return <div className="theme-control" aria-label="Theme selection">
    <span className="theme-current"><current.Icon size={15} /> <span>{current.label}</span></span>
    <div className="theme-options">{choices.map(({ mode: itemMode, label, Icon }) =>
      <button key={itemMode} type="button" aria-label={label} aria-pressed={mode === itemMode} onClick={() => setMode(itemMode)}><Icon size={15} /></button>)}</div>
  </div>;
}
