import { useEffect, useRef, useState } from 'react';

const PROMPT = '~/suyash $ ';
const CMD = 'ping suyash';
const OUTPUT = [
  'PING suyash (127.0.0.1)',
  '64 bytes from suyash: time=<24h',
  '--- 1 sent, 1 received, 0% loss',
];
const TYPE_MS = 55;
const LINE_MS = 380;

export default function PingTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState(0);
  const [lines, setLines] = useState(0);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(CMD.length);
      setLines(OUTPUT.length);
      return;
    }
    const timers: number[] = [];
    const start = () => {
      for (let i = 1; i <= CMD.length; i++) timers.push(window.setTimeout(() => setTyped(i), i * TYPE_MS));
      const typedAt = CMD.length * TYPE_MS + 250;
      for (let j = 1; j <= OUTPUT.length; j++) timers.push(window.setTimeout(() => setLines(j), typedAt + j * LINE_MS));
    };
    const termIO = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      termIO.disconnect();
      start();
    }, { threshold: 0.6 });
    termIO.observe(ref.current!);
    return () => {
      termIO.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const done = lines === OUTPUT.length;

  return (
    <div className="term mono" ref={ref} aria-label={`${PROMPT}${CMD}: ${OUTPUT.join('. ')}`} role="img">
      <div className="term-bar" aria-hidden="true"><i /><i /><i /></div>
      <div className="term-body" aria-hidden="true">
        <p><span className="term-p">{PROMPT}</span>{CMD.slice(0, typed)}{typed < CMD.length && <b className="term-cur" />}</p>
        {OUTPUT.slice(0, lines).map((l, i) => (
          <p key={l} className={i === 1 ? 'term-ok' : 'dim'}>{l}</p>
        ))}
        {done && <p><span className="term-p">{PROMPT}</span><b className="term-cur" /></p>}
      </div>
    </div>
  );
}
