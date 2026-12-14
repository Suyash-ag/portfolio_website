import { useEffect } from 'react';
import './Toast.css';

export default function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    if (!message) return;
    const id = setTimeout(onDone, 3200);
    return () => clearTimeout(id);
  }, [message, onDone]);

  return (
    <div className="toast mono" role="status" aria-live="polite" data-show={!!message}>
      {message}
    </div>
  );
}
