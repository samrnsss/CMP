import { ArrowUpRight, Pencil, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getBudgetUtilisation } from '../../../services/mock/projectsService'
import { formatProjectAmount } from '../projectFormatters'
import { ProjectProgress, ProjectStatusBadge } from './ProjectUI'
import './ProjectCardGrid.css'

export default function ProjectCardGrid({ projects }) {
  return <div className="project-card-grid">{projects.map(project => {
    const budgetUtilisation = getBudgetUtilisation(project)
    return <article className="project-card" key={project.id}><div className="project-card-heading"><div><span className="project-id">{project.id}</span><span className="project-type">{project.type}</span></div><ProjectStatusBadge status={project.status}/></div><Link className="project-card-title" to={`/projects/${project.id}`}>{project.name}<small>{project.location}</small></Link><div className="project-card-manager"><UserRound size={16}/><span>Project Manager</span><strong>{project.manager}</strong></div><div className="project-card-progress"><div><span>Project completion</span><strong>{project.progress}%</strong></div><ProjectProgress value={project.progress}/></div><div className="budget-usage"><div className="budget-usage-label"><span>Budget utilisation</span><strong>{budgetUtilisation}%</strong></div><div className="budget-usage-values"><span>Spent {formatProjectAmount(project.spent, project.currency)}</span><span>Budget {formatProjectAmount(project.budget, project.currency)}</span></div></div><div className="project-card-footer"><Link to={`/projects/${project.id}`} className="project-card-open">View project <ArrowUpRight size={15}/></Link><Link to={`/projects/${project.id}/edit`} className="project-card-edit" aria-label={`Edit ${project.name}`}><Pencil size={16}/></Link></div></article>
  })}{projects.length === 0 && <div className="project-card-empty">No projects match the current search and filters.</div>}</div>
}
