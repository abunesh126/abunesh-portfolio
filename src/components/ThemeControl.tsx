import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { applyTheme, type ThemeMode } from '../lib/theme';
const choices: { mode: ThemeMode; label: string; Icon: typeof Moon }[] = [
  { mode: 'dark', label: 'Dark theme', Icon: Moon },
  { mode: 'light', label: 'Light theme', Icon: Sun },
];
export default function ThemeControl() {
  const [mode, setMode] = useState<ThemeMode>(() => (localStorage.getItem('arp-theme') as ThemeMode) || 'auto');
  const [systemMode, setSystemMode] = useState<'dark' | 'light'>(() =>
    window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark',
  );
  const presentedMode = mode === 'auto' ? systemMode : mode;
  const alternatives = choices.filter(({ mode: itemMode }) => itemMode !== presentedMode);
  useEffect(() => {
    applyTheme(mode);
    localStorage.setItem('arp-theme', mode);
  }, [mode]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const update = () => {
      setSystemMode(media.matches ? 'light' : 'dark');
      if (mode === 'auto') applyTheme('auto');
    };
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [mode]);
  return <div className="theme-control" aria-label="Theme selection">
    <div className="theme-options">{alternatives.map(({ mode: itemMode, label, Icon }) =>
      <button key={itemMode} type="button" aria-label={`Switch to ${label.toLowerCase()}`} onClick={() => setMode(itemMode)}><Icon size={15} /></button>)}</div>
  </div>;
}
