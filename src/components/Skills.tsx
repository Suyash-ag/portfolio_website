import { achievements, roles, skills } from '../data/content';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section" data-path="~/skills">
      <div className="container">
        <h2>Tools I reach for</h2>
        <dl className="sk">
          {skills.map(([group, items]) => (
            <div key={group} className="sk-row">
              <dt className="dim">{group}</dt>
              <dd>{items.join(', ')}</dd>
            </div>
          ))}
        </dl>
        <div className="also">
          <div>
            <h3>Achievements</h3>
            <ul>{achievements.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
          <div>
            <h3>Outside work</h3>
            <ul>{roles.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
