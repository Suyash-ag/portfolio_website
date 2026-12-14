import { useEffect, useState } from 'react';
import { sections } from '../data/content';
import './ScrollRail.css';

const READ_LINE = 0.35;

function measure() {
  const tops = sections.map((s) => document.getElementById(s.id)?.offsetTop ?? 0);
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  const y = scrollY + innerHeight * READ_LINE;
  if (scrollY >= maxScroll - 2) return { pos: sections.length - 1, active: sections.length - 1 };
  let i = 0;
  while (i < tops.length - 1 && y >= tops[i + 1]) i++;
  const next = tops[i + 1] ?? tops[i];
  const frac = next > tops[i] ? Math.min(1, (y - tops[i]) / (next - tops[i])) : 0;
  return { pos: i + frac, active: i };
}

export default function ScrollRail() {
  const [{ pos, active }, setState] = useState({ pos: 0, active: 0 });

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setState(measure());
      });
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);

  const pct = (pos / (sections.length - 1)) * 100;

  return (
    <nav className="rail" aria-label="Page progress">
      <span className="rail-fill" style={{ height: `${pct}%` }} aria-hidden="true" />
      {sections.map((s, i) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className={`rail-node${i <= active ? ' done' : ''}${i === active ? ' on' : ''}`}
          style={{ top: `${(i / (sections.length - 1)) * 100}%` }}
          aria-current={i === active ? 'location' : undefined}
        >
          <span className="rail-label mono">~{s.id === 'top' ? '' : `/${s.id}`}</span>
        </a>
      ))}
      <span className="rail-head" style={{ top: `${pct}%` }} aria-hidden="true" />
    </nav>
  );
}
