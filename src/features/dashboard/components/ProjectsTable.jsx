import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatINR } from '../../../data/dashboard'
import useProjects from '../../projects/hooks/useProjects'
import './DashboardComponents.css'

export default function ProjectsTable() {
  const { projects } = useProjects()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All statuses')
  const rows = useMemo(() => projects.filter(project => ['In Progress','Near Completion','Delayed'].includes(project.status)).filter(project => {
    const matchesQuery = `${project.name} ${project.location} ${project.manager}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (status === 'All statuses' || project.status === status)
  }), [projects, query, status])
  return <section className="dashboard-card projects-card"><div className="card-heading projects-heading"><div><h2>Active Projects</h2><p>Portfolio status across active construction sites</p></div><Link className="text-link" to="/projects">View all projects <span>→</span></Link></div><div className="table-toolbar"><label className="table-search"><Search size={15}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search projects..." aria-label="Search active projects"/></label><select aria-label="Filter projects by status" value={status} onChange={event => setStatus(event.target.value)}><option>All statuses</option><option>In Progress</option><option>Near Completion</option><option>Delayed</option></select></div><div className="table-scroll"><table className="projects-table"><thead><tr><th>PROJECT</th><th>PROJECT MANAGER</th><th>COMPLETION</th><th>BUDGET</th><th>STATUS</th></tr></thead><tbody>{rows.map(project => <tr key={project.id}><td><Link className="project-name" to={`/projects/${project.id}`}>{project.name}<small>{project.location}</small></Link></td><td>{project.manager}</td><td><div className="completion-cell"><span>{project.progress}%</span><span className="mini-progress"><i style={{ width:`${project.progress}%` }}/></span></div></td><td>{formatINR(project.budget)}</td><td><span className={`status-pill ${project.status.toLowerCase().replace(' ','-')}`}>{project.status}</span></td></tr>)}{rows.length === 0 && <tr><td className="empty-row" colSpan="5">No projects match your search or filter.</td></tr>}</tbody></table></div></section>
}
