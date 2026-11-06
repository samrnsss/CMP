import './ProjectUI.css'

export function ProjectStatusBadge({ status }) {
  return <span className={`project-status status-${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span>
}

export function ProjectProgress({ value }) {
  return <div className="project-progress" role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100" aria-label={`Project ${value}% complete`}><span style={{ width: `${value}%` }}/></div>
}

export function ProjectPageHeading({ eyebrow = 'PROJECT CONTROLS', title, description, children }) {
  return <div className="project-page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-description">{description}</p></div>{children && <div className="project-heading-actions">{children}</div>}</div>
}

export function ProjectEmptyState({ title, description, children }) {
  return <div className="project-empty-state"><div className="empty-state-mark">NT</div><h2>{title}</h2><p>{description}</p>{children}</div>
}
