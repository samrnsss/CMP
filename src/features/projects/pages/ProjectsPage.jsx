import { useMemo, useState } from 'react'
import { Grid2X2, List, Plus, Search, SlidersHorizontal, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projectManagers, projectTypes } from '../../../data/projects'
import { filterProjects, getProjectMetrics, projectStatuses } from '../../../services/mock/projectsService'
import useProjects from '../hooks/useProjects'
import ProjectCardGrid from '../components/ProjectCardGrid'
import ProjectKpiCards from '../components/ProjectKpiCards'
import ProjectsTable from '../components/ProjectsTable'
import { ProjectPageHeading } from '../components/ProjectUI'
import './ProjectsPage.css'

const emptyFilters = { query: '', status: '', type: '', location: '', manager: '' }

export default function ProjectsPage() {
  const { projects } = useProjects()
  const [filters, setFilters] = useState(emptyFilters)
  const [view, setView] = useState('table')
  const visibleProjects = useMemo(() => filterProjects(projects, filters), [projects, filters])
  const metrics = useMemo(() => getProjectMetrics(projects), [projects])
  const locations = useMemo(() => [...new Set(projects.map(project => project.location))].sort(), [projects])
  const hasFilters = Object.values(filters).some(Boolean)
  const updateFilter = (key, value) => setFilters(current => ({ ...current, [key]: value }))

  return <div className="projects-page"><ProjectPageHeading title="Projects" description="Plan, track and manage construction projects across your portfolio."><Link to="/projects/new" className="project-button"><Plus size={17}/>Create Project</Link></ProjectPageHeading><ProjectKpiCards metrics={metrics}/><section className="projects-list-panel"><div className="projects-list-heading"><div><h2>Project Portfolio</h2><p>{visibleProjects.length} of {projects.length} projects</p></div><div className="projects-view-toggle" role="group" aria-label="Project view"><button aria-label="Table view" aria-pressed={view === 'table'} className={view === 'table' ? 'selected' : ''} onClick={() => setView('table')}><List size={17}/><span>Table</span></button><button aria-label="Grid view" aria-pressed={view === 'grid'} className={view === 'grid' ? 'selected' : ''} onClick={() => setView('grid')}><Grid2X2 size={16}/><span>Grid</span></button></div></div><div className="projects-toolbar"><label className="projects-search"><Search size={17}/><input value={filters.query} onChange={event => updateFilter('query', event.target.value)} placeholder="Search projects, managers, locations..." aria-label="Search projects"/></label><div className="projects-filters"><span className="filter-label"><SlidersHorizontal size={15}/>Filters</span><select aria-label="Filter by project status" value={filters.status} onChange={event => updateFilter('status', event.target.value)}><option value="">All statuses</option>{projectStatuses.map(status => <option key={status}>{status}</option>)}</select><select aria-label="Filter by project type" value={filters.type} onChange={event => updateFilter('type', event.target.value)}><option value="">All types</option>{projectTypes.map(type => <option key={type}>{type}</option>)}</select><select aria-label="Filter by project location" value={filters.location} onChange={event => updateFilter('location', event.target.value)}><option value="">All locations</option>{locations.map(location => <option key={location}>{location}</option>)}</select><select aria-label="Filter by project manager" value={filters.manager} onChange={event => updateFilter('manager', event.target.value)}><option value="">All managers</option>{projectManagers.map(manager => <option key={manager}>{manager}</option>)}</select>{hasFilters && <button className="clear-project-filters" onClick={() => setFilters(emptyFilters)}><X size={14}/>Clear</button>}</div></div>{view === 'table' ? <ProjectsTable projects={visibleProjects}/> : <div className="project-grid-wrap"><ProjectCardGrid projects={visibleProjects}/></div>}</section></div>
}
