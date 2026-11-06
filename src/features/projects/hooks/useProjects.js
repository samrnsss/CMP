import { useContext } from 'react'
import { ProjectsContext } from '../ProjectsContext'

export default function useProjects() {
  const context = useContext(ProjectsContext)
  if (!context) throw new Error('useProjects must be used within ProjectsFeatureLayout')
  return context
}
