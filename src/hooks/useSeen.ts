import { useEffect } from 'react';

export function useSeen(selector: string) {
  useEffect(() => {
    const seenIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('seen');
          seenIO.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -25% 0px' },
    );
    document.querySelectorAll(selector).forEach((el) => seenIO.observe(el));
    return () => seenIO.disconnect();
  }, [selector]);
}
