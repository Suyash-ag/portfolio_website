import { projects, type Project } from '../data/content';
import './Projects.css';

function Arch({ flow }: { flow: string }) {
  const parts = flow.split(/\s*(→|⇄)\s*/);
  return (
    <div className="arch" aria-label={`Architecture: ${flow}`}>
      {parts.map((p, i) =>
        i % 2 ? (
          <span key={i} className="arch-edge" aria-hidden="true">{p}</span>
        ) : (
          <span key={i} className="arch-node">{p}</span>
        ),
      )}
    </div>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <article id={p.id} className={`card${p.featured ? ' card-featured' : ''}${p.wide ? ' card-wide' : ''}`} tabIndex={-1}>
      <div className="card-head">
        <h3>{p.name}</h3>
        <a href={p.repo} className="card-repo mono" target="_blank" rel="noreferrer" aria-label={`${p.name} source on GitHub`}>
          source ↗
        </a>
      </div>
      <p className="card-sum">{p.summary}</p>
      {p.points && (
        <ul className="card-pts">
          {p.points.map((t) => <li key={t}>{t}</li>)}
        </ul>
      )}
      <div className="card-foot">
        <ul className="card-stack mono" aria-label="Stack">
          {p.stack.map((s) => <li key={s}>{s}</li>)}
        </ul>
        <Arch flow={p.arch} />
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section" data-path="~/work">
      <div className="container">
        <h2>Things I've built</h2>
        <div className="grid">
          {projects.map((p) => <Card key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}
