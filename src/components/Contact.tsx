import { useState } from 'react';
import { contact } from '../data/content';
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
    <section id="contact" className="section">
      <div className="container">
        <h2>Say hello</h2>
        <p className="ct-lede dim">
          Happy to talk about search, distributed systems, or whatever you're building.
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
    </section>
  );
}
