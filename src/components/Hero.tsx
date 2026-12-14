import { profile } from '../data/content';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="section hero">
      <div className="container">
        <p className="mono dim hero-loc">127.0.0.1 · {profile.location}</p>
        <h1>{profile.name}</h1>
        <p className="hero-role">
          {profile.role}
          <span className="cursor" aria-hidden="true" />
        </p>
        <p className="hero-lede">{profile.summary}</p>
        <div className="hero-cta">
          <a href="#work" className="btn btn-primary">See my work</a>
          <a href={profile.resume} className="btn" target="_blank" rel="noreferrer">Resume</a>
        </div>
        <p className="mono dim hero-now">
          <span className="live" aria-hidden="true" />
          {profile.now}
        </p>
      </div>
    </section>
  );
}
