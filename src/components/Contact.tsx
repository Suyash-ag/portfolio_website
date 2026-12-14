import { useState } from 'react';
import { contact } from '../data/content';
import PingTerminal from './PingTerminal';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section id="contact" className="section" data-path="~/contact">
      <div className="container ct">
        <div>
          <h2>Say Hello!!</h2>
          <p className="ct-lede dim">
            Got an idea, a role, or just want to talk football? My inbox is open.
          </p>
          <div className="ct-mail">
            <a href={`mailto:${contact.email}`} className="ct-addr">{contact.email}</a>
            <button className="ct-copy mono" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
          </div>
          <ul className="ct-links">
            {contact.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="textlink" target="_blank" rel="noreferrer">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <PingTerminal />
      </div>
    </section>
  );
}
