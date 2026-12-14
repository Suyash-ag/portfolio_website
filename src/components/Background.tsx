import { useEffect, useRef } from 'react';

const GAP = 32;
const RADIUS = 170;
const PUSH = 12;
const DOT = 'rgba(233, 231, 226, 0.13)';
const ACC = [111, 207, 151] as const;
const HEARTBEAT_MS = 2600;
const PULSE_MS = 1400;

type Dot = { x: number; y: number; ox: number; oy: number; h: number };
type Pulse = { i: number; t0: number };

export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, cols = 0;
    let dots: Dot[] = [];
    let pulses: Pulse[] = [];
    let mx = -1e4, my = -1e4;
    let raf = 0;

    const build = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth;
      h = innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      cols = 0;
      for (let x = GAP / 2; x < w + GAP; x += GAP) cols++;
      for (let y = GAP / 2; y < h + GAP; y += GAP)
        for (let x = GAP / 2; x < w + GAP; x += GAP) dots.push({ x, y, ox: 0, oy: 0, h: 0 });
      kick();
    };

    const rgba = (a: number) => `rgba(${ACC[0]}, ${ACC[1]}, ${ACC[2]}, ${a})`;

    const draw = (now: number) => {
      raf = 0;
      let busy = pulses.length > 0;
      ctx.clearRect(0, 0, w, h);

      for (const d of dots) {
        const dx = d.x - mx, dy = d.y - my;
        const dist = Math.hypot(dx, dy);
        const f = dist < RADIUS ? (1 - dist / RADIUS) ** 2 : 0;
        const tx = still ? 0 : (dx / (dist || 1)) * f * PUSH;
        const ty = still ? 0 : (dy / (dist || 1)) * f * PUSH;
        d.ox += (tx - d.ox) * 0.15;
        d.oy += (ty - d.oy) * 0.15;
        d.h += (f - d.h) * 0.15;
        if (Math.abs(tx - d.ox) > 0.05 || Math.abs(ty - d.oy) > 0.05 || Math.abs(f - d.h) > 0.005) busy = true;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        if (a.h < 0.02) continue;
        for (const j of [i + 1, i + cols]) {
          const b = dots[j];
          if (!b || (j === i + 1 && j % cols === 0)) continue;
          const s = Math.min(a.h, b.h);
          if (s < 0.02) continue;
          ctx.strokeStyle = rgba(s * 0.55);
          ctx.beginPath();
          ctx.moveTo(a.x + a.ox, a.y + a.oy);
          ctx.lineTo(b.x + b.ox, b.y + b.oy);
          ctx.stroke();
        }
      }

      for (const d of dots) {
        ctx.fillStyle = d.h > 0.04 ? rgba(0.25 + d.h * 0.75) : DOT;
        ctx.beginPath();
        ctx.arc(d.x + d.ox, d.y + d.oy, 1.1 + d.h * 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      pulses = pulses.filter((p) => now - p.t0 < PULSE_MS);
      for (const p of pulses) {
        const d = dots[p.i];
        if (!d) continue;
        const t = (now - p.t0) / PULSE_MS;
        ctx.strokeStyle = rgba(0.5 * (1 - t));
        ctx.beginPath();
        ctx.arc(d.x + d.ox, d.y + d.oy, 2 + t * 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = rgba(0.9 * (1 - t));
        ctx.beginPath();
        ctx.arc(d.x + d.ox, d.y + d.oy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      if (busy) raf = requestAnimationFrame(draw);
    };

    function kick() {
      if (!raf) raf = requestAnimationFrame(draw);
    }

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      kick();
    };
    const onLeave = () => {
      mx = my = -1e4;
      kick();
    };
    const heartbeat = still
      ? 0
      : window.setInterval(() => {
          if (document.hidden || !dots.length) return;
          pulses.push({ i: Math.floor(Math.random() * dots.length), t0: performance.now() });
          kick();
        }, HEARTBEAT_MS);

    build();
    addEventListener('resize', build);
    addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(heartbeat);
      removeEventListener('resize', build);
      removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}
    />
  );
}
