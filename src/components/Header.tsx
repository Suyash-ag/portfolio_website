import { sections } from '../data/content';
import './Header.css';

export const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

export default function Header({ onOpenPalette }: { onOpenPalette: () => void }) {
  return (
    <header className="hdr">
      <div className="hdr-in">
        <a href="#top" className="hdr-name">Suyash Agarwal</a>
        <nav aria-label="Sections">
          {sections.slice(1).map((s) => (
            <a key={s.id} href={`#${s.id}`}>{s.label}</a>
          ))}
        </nav>
        <button className="hdr-k" onClick={onOpenPalette} aria-label="Open command menu">
          <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd><kbd>K</kbd>
        </button>
      </div>
    </header>
  );
}
