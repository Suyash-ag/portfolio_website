import { useEffect, useState } from 'react';
import { isMac } from './Header';
import './Footer.css';

const pad = (n: number) => String(Math.floor(n)).padStart(2, '0');

function useUptime() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const born = Date.now();
    const id = setInterval(() => setS((Date.now() - born) / 1000), 1000);
    return () => clearInterval(id);
  }, []);
  return `${pad(s / 3600)}:${pad((s / 60) % 60)}:${pad(s % 60)}`;
}

export default function Footer() {
  const uptime = useUptime();
  const [thanks, setThanks] = useState(false);

  return (
    <footer className="ft">
      <div className="ft-row">
        <span className="ft-status">
          <span className="live" aria-hidden="true" />
          All systems operational
        </span>
        <span className="mono dim">uptime {uptime}</span>
        <span className="mono dim">v{__APP_VERSION__}</span>
        <button className="ft-ok mono" onClick={() => setThanks((t) => !t)} aria-expanded={thanks}>
          HTTP 200 OK
        </button>
        {thanks && <span className="ft-thanks">Thanks for making it here.</span>}
      </div>
      <div className="ft-row ft-sub">
        <span>© {new Date().getFullYear()} Suyash Agarwal</span>
        <span className="ft-keys">
          <kbd>j</kbd><kbd>k</kbd> to move <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd><kbd>K</kbd> for commands
        </span>
      </div>
    </footer>
  );
}
