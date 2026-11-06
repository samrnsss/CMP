import { ArrowLeft, CalendarDays, MapPin, Pencil, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatProjectDate } from '../projectFormatters'
import { ProjectStatusBadge } from './ProjectUI'
import './ProjectDetailsHeader.css'

export default function ProjectDetailsHeader({ project }) {
  return <section className="project-details-header"><div className="project-details-back"><Link to="/projects"><ArrowLeft size={16}/>All Projects</Link><span>{project.id}</span></div><div className="project-details-title-row"><div><div className="project-title-meta"><span>{project.type}</span><ProjectStatusBadge status={project.status}/></div><h1>{project.name}</h1><div className="project-details-facts"><span><MapPin size={15}/>{project.location}</span><span><UserRound size={15}/>{project.manager}</span><span><CalendarDays size={15}/>{formatProjectDate(project.expectedCompletion)}</span></div></div><Link className="project-button secondary" to={`/projects/${project.id}/edit`}><Pencil size={15}/>Edit Project</Link></div></section>
}
