import { useEffect, useMemo, useRef, useState } from 'react';
import { contact, profile, sections } from '../data/content';
import './CommandPalette.css';

type Cmd = { id: string; label: string; hint: string; run: () => void; hidden?: boolean };

type Props = {
  open: boolean;
  onClose: () => void;
  onHire: () => void;
  onToast: (m: string) => void;
};

const go = (id: string) => document.getElementById(id)?.scrollIntoView();
const visit = (href: string) => window.open(href, '_blank', 'noopener');

export default function CommandPalette({ open, onClose, onHire, onToast }: Props) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const cmds: Cmd[] = useMemo(
    () => [
      ...sections.map((s) => ({ id: `go-${s.id}`, label: `Go to ${s.label.toLowerCase()}`, hint: 'section', run: () => go(s.id) })),
      ...contact.links.map((l) => ({ id: l.label, label: `Open ${l.label}`, hint: 'link', run: () => visit(l.href) })),
      { id: 'resume', label: 'Open resume', hint: 'link', run: () => visit(profile.resume) },
      {
        id: 'copy',
        label: 'Copy email address',
        hint: 'action',
        run: () =>
          navigator.clipboard.writeText(contact.email).then(
            () => onToast(`Copied ${contact.email}`),
            () => onToast(contact.email),
          ),
      },
      { id: 'sudo', label: 'sudo hire suyash', hint: 'root', run: onHire, hidden: true },
    ],
    [onHire, onToast],
  );

  const needle = q.trim().toLowerCase();
  const list = cmds.filter((c) =>
    c.hidden ? needle.startsWith('sudo') && c.label.startsWith(needle) : c.label.toLowerCase().includes(needle),
  );

  useEffect(() => {
    if (!open) return;
    setQ('');
    setSel(0);
    const prev = document.activeElement as HTMLElement | null;
    requestAnimationFrame(() => input.current?.focus());
    return () => prev?.focus();
  }, [open]);

  useEffect(() => setSel(0), [q]);

  if (!open) return null;

  const run = (c?: Cmd) => {
    if (!c) return;
    onClose();
    c.run();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Enter') run(list[sel]);
  };

  return (
    <div className="cp-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="cp" role="dialog" aria-modal="true" aria-label="Command menu" onKeyDown={onKey}>
        <input
          ref={input}
          id="cp-input"
          className="cp-in"
          placeholder="Type a command"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          role="combobox"
          aria-expanded="true"
          aria-controls="cp-list"
          aria-activedescendant={list[sel] ? `cp-${list[sel].id}` : undefined}
          autoComplete="off"
          spellCheck={false}
        />
        <ul id="cp-list" className="cp-list" role="listbox">
          {list.map((c, i) => (
            <li
              key={c.id}
              id={`cp-${c.id}`}
              role="option"
              aria-selected={i === sel}
              className="cp-item"
              onMouseMove={() => setSel(i)}
              onClick={() => run(c)}
            >
              <span>{c.label}</span>
              <span className="mono dim">{c.hint}</span>
            </li>
          ))}
          {!list.length && <li className="cp-empty dim">No command matches “{q}”. Try “go”, “open” or “copy”.</li>}
        </ul>
        <p className="cp-foot mono">
          <span><kbd>↑</kbd><kbd>↓</kbd> select</span>
          <span><kbd>↵</kbd> run</span>
          <span><kbd>esc</kbd> close</span>
        </p>
      </div>
    </div>
  );
}
