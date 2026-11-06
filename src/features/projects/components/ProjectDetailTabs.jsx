import { Link } from 'react-router-dom'
import { projectTabs } from '../projectTabs'
import './ProjectDetailTabs.css'

export default function ProjectDetailTabs({ projectId, activeTab }) {
  return <nav className="project-detail-tabs" aria-label="Project workspace tabs">{projectTabs.map(([key, label]) => <Link key={key} to={`/projects/${projectId}/${key}`} className={activeTab === key ? 'active' : ''} aria-current={activeTab === key ? 'page' : undefined}>{label}</Link>)}</nav>
}
