import { useState } from 'react'
import { ArrowLeft, Save } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { validateProject } from '../../../services/mock/projectsService'
import useProjects from '../hooks/useProjects'
import ProjectFormFields from '../components/ProjectFormFields'
import { ProjectPageHeading, ProjectEmptyState } from '../components/ProjectUI'
import './ProjectFormPage.css'

const blankProject = { name:'', type:'', description:'', location:'', client:'', manager:'', siteEngineer:'', startDate:'', expectedCompletion:'', budget:'', currency:'INR', status:'Planning' }

export default function ProjectFormPage() {
  const { projectId } = useParams()
  return <ProjectFormScreen key={projectId || 'new'} projectId={projectId}/>
}

function ProjectFormScreen({ projectId }) {
  const navigate = useNavigate()
  const { projects, createProject, updateProject } = useProjects()
  const isEditing = Boolean(projectId)
  const project = projects.find(item => item.id === projectId)
  const [values, setValues] = useState(() => project ? { ...project, budget:String(project.budget) } : blankProject)
  const [errors, setErrors] = useState({})

  const updateField = (field, value) => {
    setValues(current => ({ ...current, [field]:value }))
    setErrors(current => ({ ...current, [field]:undefined }))
  }
  const handleSubmit = event => {
    event.preventDefault()
    const validationErrors = validateProject(values, projects, projectId)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length) return
    const record = isEditing ? updateProject(projectId, values) : createProject(values)
    if (record) navigate(`/projects/${record.id}`, { replace:true })
  }

  if (isEditing && !project) return <ProjectEmptyState title="Project not found" description="This project may have been removed or the link may be incorrect."><Link className="project-button" to="/projects"><ArrowLeft size={16}/>Back to projects</Link></ProjectEmptyState>

  return <div className="project-form-page"><ProjectPageHeading eyebrow="PROJECT SETUP" title={isEditing ? 'Edit Project' : 'Create Project'} description={isEditing ? `Update information for ${project.name}.` : 'Add the project information your team needs to get started.'}/><form className="project-form-card" onSubmit={handleSubmit} noValidate><ProjectFormFields values={values} errors={errors} onChange={updateField} isEditing={isEditing}/><div className="project-form-footer"><p><span>*</span> Required fields</p><div><Link className="project-button secondary" to={isEditing ? `/projects/${projectId}` : '/projects'}>Cancel</Link><button className="project-button" type="submit"><Save size={16}/>{isEditing ? 'Save Changes' : 'Create Project'}</button></div></div></form></div>
}
