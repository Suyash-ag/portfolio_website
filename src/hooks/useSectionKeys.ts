import { useEffect } from 'react';
import { sections } from '../data/content';

const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

function step(dir: 1 | -1) {
  const tops = sections
    .map((s) => document.getElementById(s.id))
    .filter((el): el is HTMLElement => !!el)
    .map((el) => el.getBoundingClientRect().top);
  const offset = 90;
  const idx =
    dir === 1
      ? tops.findIndex((t) => t > offset)
      : tops.map((t, i) => [t, i] as const).filter(([t]) => t < offset - 10).pop()?.[1] ?? 0;
  const target = sections[idx === -1 ? sections.length - 1 : idx];
  document.getElementById(target.id)?.scrollIntoView();
}

export function useSectionKeys(enabled: boolean, openPalette: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openPalette();
        return;
      }
      if (!enabled || e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
      if (e.key === 'j') step(1);
      if (e.key === 'k') step(-1);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [enabled, openPalette]);
}

export { isTyping };
