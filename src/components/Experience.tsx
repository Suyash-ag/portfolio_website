import { history, type Commit, type GraphRow } from '../data/content';
import './Experience.css';

const X = [14, 36];
const DOT_Y = 11;
const LINK_H = 32;

function shortHash(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7);
}

const commits = history.filter((r): r is Commit => typeof r !== 'string');
const branchOpen = (i: number) => {
  let open = false;
  for (let k = 0; k < i; k++) {
    if (history[k] === 'merge') open = true;
    if (history[k] === 'fork') open = false;
  }
  return open;
};

function Link({ kind }: { kind: 'merge' | 'fork' }) {
  const [x0, x1] = X;
  const d =
    kind === 'merge'
      ? `M${x0},0 C${x0},${LINK_H * 0.5} ${x1},${LINK_H * 0.4} ${x1},${LINK_H}`
      : `M${x1},0 C${x1},${LINK_H * 0.6} ${x0},${LINK_H * 0.5} ${x0},${LINK_H}`;
  return (
    <li className="g-link" aria-hidden="true">
      <svg width="48" height={LINK_H}>
        <line x1={x0} y1="0" x2={x0} y2={LINK_H} className="g-main" />
        <path d={d} className="g-branch" />
      </svg>
    </li>
  );
}

function Row({ c, i }: { c: Commit; i: number }) {
  const first = c === commits[0];
  const last = c === commits[commits.length - 1];
  const onBranch = c.lane === 1;
  const sideOpen = branchOpen(i) && !onBranch;
  return (
    <li className={`g-row${onBranch ? ' g-side' : ''}`}>
      <span className="g-rail" aria-hidden="true">
        <i className="g-v g-main" style={{ left: X[0], top: first ? DOT_Y : 0, bottom: last ? `calc(100% - ${DOT_Y}px)` : 0 }} />
        {(onBranch || sideOpen) && <i className="g-v g-branch" style={{ left: X[1], top: 0, bottom: 0 }} />}
        <b className={`g-dot${c.ref?.startsWith('HEAD') ? ' g-head' : ''}${onBranch ? ' g-dot-side' : ''}`} style={{ left: X[c.lane], top: DOT_Y }} />
      </span>
      <div className="g-body">
        <p className="g-meta mono">
          <span className="g-hash">{shortHash(c.title + c.org)}</span>
          {c.ref && <span className={`g-ref${onBranch ? ' g-ref-side' : ''}`}>({c.ref})</span>}
          <span className="g-when">{c.when}</span>
        </p>
        {onBranch ? (
          <p className="g-proj">
            <a href={`#${c.anchor}`} className="textlink">{c.title}</a>
            <span className="dim">, {c.org}</span>
          </p>
        ) : (
          <>
            <h3>{c.title}</h3>
            <p className="g-org">
              {c.org}
              {c.where && <span className="dim">, {c.where}</span>}
            </p>
            {c.points && (
              <ul className="g-pts">
                {c.points.map((t) => <li key={t}>{t}</li>)}
              </ul>
            )}
          </>
        )}
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section" data-path="~/experience">
      <div className="container">
        <h2>Experience</h2>
        <p className="mono dim g-cmd">$ git log --graph --oneline</p>
        <ol className="graph">
          {history.map((r: GraphRow, i) =>
            typeof r === 'string' ? <Link key={`${r}-${i}`} kind={r} /> : <Row key={r.title} c={r} i={i} />,
          )}
        </ol>
      </div>
    </section>
  );
}
