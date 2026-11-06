import { useState } from 'react'
import { initialProjects } from '../../data/projects'
import { createProjectRecord, updateProjectRecord } from '../../services/mock/projectsService'
import { ProjectsContext } from './ProjectsContext'

export default function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState(initialProjects)
  const createProject = values => {
    const project = createProjectRecord(values, projects)
    setProjects(current => [...current, project])
    return project
  }
  const updateProject = (id, values) => {
    const existing = projects.find(project => project.id === id)
    if (!existing) return null
    const updated = updateProjectRecord(existing, values)
    setProjects(current => current.map(project => project.id === id ? updated : project))
    return updated
  }
  return <ProjectsContext.Provider value={{ projects, createProject, updateProject }}>{children}</ProjectsContext.Provider>
}
