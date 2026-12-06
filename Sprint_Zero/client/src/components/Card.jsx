import { STAGES } from './stages.js';

export default function Card({ app, onMove }) {
  const selectId = `stage-${app.id}`;
  const hasLink = typeof app.job_link === 'string' && app.job_link.startsWith('http');

  return (
    <article className="card" data-testid="card">
      <div className="card-company">{app.company}</div>
      <div className="card-role">{app.role}</div>
      <div className="card-footer">
        <label htmlFor={selectId} className="small-label">Stage</label>
        <select id={selectId} value={app.stage} onChange={(e) => onMove(app.id, e.target.value)}>
          {STAGES.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
        </select>
        {hasLink && (
          <a href={app.job_link} target="_blank" rel="noopener noreferrer">View job</a>
        )}
      </div>
    </article>
  );
}
