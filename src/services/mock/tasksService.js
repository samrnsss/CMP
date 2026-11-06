import { initialTasks, taskStatuses } from '../../data/tasks'

const dateOnly = value => new Date(`${value}T12:00:00`)

export function filterTasks(tasks, filters) {
  const query = filters.query.trim().toLowerCase()
  return tasks.filter(task => {
    const project = task.project?.name || task.projectName || ''
    const searchable = [task.id, task.name, task.assignee, task.supervisor, project].join(' ').toLowerCase()
    return (!query || searchable.includes(query))
      && (!filters.projectId || task.projectId === filters.projectId)
      && (!filters.status || task.status === filters.status)
      && (!filters.priority || task.priority === filters.priority)
      && (!filters.assignee || task.assignee === filters.assignee)
  })
}

export function sortTasks(tasks, sort) {
  const sorted = [...tasks]
  sorted.sort((a, b) => {
    const left = a[sort.key] ?? ''
    const right = b[sort.key] ?? ''
    const result = typeof left === 'number' && typeof right === 'number'
      ? left - right
      : String(left).localeCompare(String(right), undefined, { numeric: true })
    return sort.direction === 'desc' ? -result : result
  })
  return sorted
}

export function getTaskMetrics(tasks, today = new Date()) {
  const day = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  return [
    { label:'Total Tasks', value:tasks.length, tone:'orange' },
    { label:'Completed Tasks', value:tasks.filter(task => task.status === 'Completed').length, tone:'green' },
    { label:'In Progress', value:tasks.filter(task => task.status === 'In Progress').length, tone:'blue' },
    { label:'Overdue Tasks', value:tasks.filter(task => task.status !== 'Completed' && dateOnly(task.dueDate) < day).length, tone:'red' },
    { label:'Blocked Tasks', value:tasks.filter(task => task.status === 'Blocked').length, tone:'amber' },
  ]
}

export function getTaskChartData(tasks) {
  return [
    { label:'Completed', count:tasks.filter(task => task.status === 'Completed').length },
    { label:'In Progress', count:tasks.filter(task => task.status === 'In Progress').length },
    { label:'Not Started', count:tasks.filter(task => task.status === 'Not Started').length },
    { label:'Blocked', count:tasks.filter(task => task.status === 'Blocked').length },
  ]
}

export function getPriorityData(tasks) {
  return ['Urgent', 'High', 'Medium', 'Low'].map(priority => ({ priority, count:tasks.filter(task => task.priority === priority).length }))
}

export function validateTask(values, tasks = [], excludingId = null) {
  const errors = {}
  const required = ['name', 'description', 'projectId', 'category', 'assignee', 'supervisor', 'startDate', 'dueDate', 'duration', 'priority', 'status', 'progress']
  for (const field of required) if (!String(values[field] ?? '').trim()) errors[field] = 'This field is required.'
  if (values.name?.trim().length > 120) errors.name = 'Task name must be 120 characters or fewer.'
  if (values.description?.trim().length < 12) errors.description = 'Enter at least 12 characters.'
  if (values.startDate && values.dueDate && values.dueDate < values.startDate) errors.dueDate = 'Due date must be on or after the start date.'
  if (values.duration && (!Number.isInteger(Number(values.duration)) || Number(values.duration) < 1)) errors.duration = 'Enter a whole number of at least 1 day.'
  if (!Number.isFinite(Number(values.progress)) || Number(values.progress) < 0 || Number(values.progress) > 100) errors.progress = 'Progress must be between 0 and 100.'
  if (values.status === 'Completed' && Number(values.progress) !== 100) errors.progress = 'Completed tasks must be at 100% progress.'
  if (values.status === 'Not Started' && Number(values.progress) !== 0) errors.progress = 'Not started tasks must be at 0% progress.'
  if (values.status !== 'Completed' && Number(values.progress) === 100) errors.progress = 'Set the status to Completed at 100%.'
  const duplicate = tasks.some(task => task.id !== excludingId && task.projectId === values.projectId && task.name.trim().toLowerCase() === values.name?.trim().toLowerCase())
  if (duplicate) errors.name = 'A task with this name already exists in this project.'
  const predecessors = (values.predecessorIds || []).map(id => tasks.find(task => task.id === id)).filter(Boolean)
  if (predecessors.some(task => task.id === excludingId)) errors.predecessorIds = 'A task cannot depend on itself.'
  if (predecessors.some(task => task.projectId !== values.projectId)) errors.predecessorIds = 'Dependencies must belong to the same project.'
  if (values.startDate && predecessors.some(task => task.dueDate > values.startDate)) errors.predecessorIds = 'Start date must be on or after each predecessor due date.'
  const dependsOn = (taskId, targetId, visited = new Set()) => {
    if (taskId === targetId) return true
    if (visited.has(taskId)) return false
    visited.add(taskId)
    const task = tasks.find(item => item.id === taskId)
    return Boolean(task?.predecessorIds.some(id => dependsOn(id, targetId, visited)))
  }
  if (excludingId && predecessors.some(task => dependsOn(task.id, excludingId))) errors.predecessorIds = 'This dependency would create a task cycle.'
  const successors = excludingId ? tasks.filter(task => task.predecessorIds.includes(excludingId)) : []
  if (values.dueDate && successors.some(task => task.startDate < values.dueDate)) errors.dueDate = 'A linked successor is scheduled before this task finishes.'
  return errors
}

function nextTaskId(tasks) {
  const highest = tasks.reduce((max, task) => Math.max(max, Number(task.id.split('-')[1]) || 0), 0)
  return `TS-${String(highest + 1).padStart(3, '0')}`
}

export function createTaskRecord(values, tasks) {
  const now = new Date().toISOString()
  return { ...values, id:nextTaskId(tasks), duration:Number(values.duration), progress:Number(values.progress), predecessorIds:[...(values.predecessorIds || [])], comments:[], updatedAt:now }
}

export function updateTaskRecord(task, values) {
  const next = { ...task, ...values, duration:Number(values.duration), progress:Number(values.progress), predecessorIds:[...(values.predecessorIds || [])], updatedAt:new Date().toISOString() }
  if (next.status === 'Completed') next.progress = 100
  if (next.status === 'Not Started') next.progress = 0
  return next
}

export function updateTaskStatus(task, status) {
  const progress = status === 'Completed' ? 100 : status === 'Not Started' ? 0 : status === 'In Progress' && task.progress === 0 ? 1 : task.progress === 100 ? 95 : task.progress
  return { ...task, status, progress, updatedAt:new Date().toISOString() }
}

export { taskStatuses }

// Expose a fresh copy for isolated mock sessions.
export const getInitialTasks = () => initialTasks.map(task => ({ ...task, comments:task.comments.map(comment => ({ ...comment })), predecessorIds:[...task.predecessorIds] }))
