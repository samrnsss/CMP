import { projectWorkspaceData } from '../../data/projects'

export const projectStatuses = ['Planning', 'In Progress', 'Near Completion', 'Completed', 'Delayed', 'On Hold']

export function filterProjects(projects, filters) {
  const query = filters.query.trim().toLowerCase()
  return projects.filter(project => {
    const searchable = [project.id, project.name, project.location, project.manager, project.type].join(' ').toLowerCase()
    return (!query || searchable.includes(query))
      && (!filters.status || project.status === filters.status)
      && (!filters.type || project.type === filters.type)
      && (!filters.location || project.location === filters.location)
      && (!filters.manager || project.manager === filters.manager)
  })
}

export function getProjectMetrics(projects) {
  return [
    { label: 'Total Projects', value: projects.length, tone: 'orange' },
    { label: 'Active Projects', value: projects.filter(project => ['In Progress', 'Near Completion'].includes(project.status)).length, tone: 'blue' },
    { label: 'Completed Projects', value: projects.filter(project => project.status === 'Completed').length, tone: 'green' },
    { label: 'Delayed Projects', value: projects.filter(project => project.status === 'Delayed').length, tone: 'red' },
  ]
}

export function validateProject(values, projects = [], excludingId = null) {
  const errors = {}
  const required = ['name', 'type', 'description', 'location', 'client', 'manager', 'siteEngineer', 'startDate', 'expectedCompletion', 'budget', 'currency']
  for (const field of required) {
    if (!String(values[field] ?? '').trim()) errors[field] = 'This field is required.'
  }
  if (values.name?.trim().length > 100) errors.name = 'Project name must be 100 characters or fewer.'
  if (values.name?.trim() && projects.some(project => project.id !== excludingId && project.name.toLowerCase() === values.name.trim().toLowerCase())) {
    errors.name = 'A project with this name already exists.'
  }
  if (values.description?.trim().length < 20) errors.description = 'Enter at least 20 characters.'
  if (values.startDate && values.expectedCompletion && values.expectedCompletion <= values.startDate) {
    errors.expectedCompletion = 'Expected completion must be after the start date.'
  }
  if (values.budget && (!Number.isFinite(Number(values.budget)) || Number(values.budget) <= 0)) {
    errors.budget = 'Enter a budget greater than zero.'
  }
  return errors
}

function nextProjectId(projects) {
  const highest = projects.reduce((max, project) => Math.max(max, Number(project.id.split('-')[1]) || 0), 0)
  return `NT-${String(highest + 1).padStart(3, '0')}`
}

export function createProjectRecord(values, projects) {
  return {
    ...values,
    id: nextProjectId(projects),
    budget: Number(values.budget),
    spent: 0,
    progress: 0,
    status: 'Planning',
    workforceCount: 0,
  }
}

export function updateProjectRecord(project, values) {
  return { ...project, ...values, budget: Number(values.budget) }
}

export function getProjectWorkspace(project) {
  return projectWorkspaceData[project.id] || {
    milestones: [], activities: [], tasks: [], workforce: [], materials: [], equipment: [], expenses: [], documents: [], issues: [], reports: [],
  }
}

export function getBudgetUtilisation(project) {
  return project.budget ? Math.min(100, Math.round(project.spent / project.budget * 100)) : 0
}
