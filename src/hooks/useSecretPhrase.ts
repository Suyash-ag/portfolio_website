import { useEffect, useRef } from 'react';
import { isTyping } from './useSectionKeys';

export function useSecretPhrase(phrase: string, onMatch: () => void) {
  const cb = useRef(onMatch);
  cb.current = onMatch;

  useEffect(() => {
    let buf = '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key.length !== 1 || e.metaKey || e.ctrlKey || isTyping(e.target)) return;
      buf = (buf + e.key.toLowerCase()).slice(-phrase.length);
      if (buf === phrase) {
        buf = '';
        cb.current();
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [phrase]);
}
