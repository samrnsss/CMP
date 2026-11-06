import { Navigate, Link, useParams } from 'react-router-dom'
import useProjects from '../hooks/useProjects'
import { projectTabs } from '../projectTabs'
import ProjectDetailsHeader from '../components/ProjectDetailsHeader'
import ProjectDetailTabs from '../components/ProjectDetailTabs'
import ProjectOverviewTab from '../components/tabs/ProjectOverviewTab'
import ProjectOperationsTab from '../components/tabs/ProjectOperationsTab'
import ProjectGovernanceTab from '../components/tabs/ProjectGovernanceTab'
import { ProjectEmptyState } from '../components/ProjectUI'
import './ProjectDetailsPage.css'

export default function ProjectDetailsPage() {
  const { projectId, tab: routeTab } = useParams()
  const { projects } = useProjects()
  const project = projects.find(item => item.id === projectId)
  const activeTab = routeTab || 'overview'

  if (!project) return <ProjectEmptyState title="Project not found" description="This project may have been removed or the link may be incorrect."><Link className="project-button" to="/projects">Back to projects</Link></ProjectEmptyState>
  if (!projectTabs.some(([key]) => key === activeTab)) return <Navigate to={`/projects/${project.id}/overview`} replace/>

  let content
  if (activeTab === 'overview') content = <ProjectOverviewTab project={project}/>
  else if (['tasks', 'schedule', 'workforce', 'materials', 'equipment'].includes(activeTab)) content = <ProjectOperationsTab tab={activeTab} project={project}/>
  else content = <ProjectGovernanceTab tab={activeTab} project={project}/>

  return <div className="project-details-page"><ProjectDetailsHeader project={project}/><ProjectDetailTabs projectId={project.id} activeTab={activeTab}/>{content}</div>
}
