import { profile } from '../data/content';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="section hero">
      <div className="container">
        <p className="mono dim hero-loc">127.0.0.1 · {profile.location}</p>
        <p className="hero-hi">{profile.greeting}</p>
        <h1>{profile.name}</h1>
        <p className="hero-role">
          {profile.role}
          <span className="cursor" aria-hidden="true" />
        </p>
        <div className="hero-lede">
          {profile.summary.map((t) => <p key={t}>{t}</p>)}
        </div>
        <div className="hero-cta">
          <a href="#work" className="btn btn-primary">See my work</a>
          <a href={profile.resume} className="btn" target="_blank" rel="noreferrer">Resume</a>
        </div>
      </div>
    </section>
  );
}
