import { useState } from 'react'
import useProjects from '../projects/hooks/useProjects'
import { createTaskRecord, getInitialTasks, updateTaskRecord, updateTaskStatus } from '../../services/mock/tasksService'
import { TasksContext } from './TasksContext'

export default function TasksProvider({ children }) {
  const { projects } = useProjects()
  const [tasks, setTasks] = useState(getInitialTasks)
  const createTask = values => {
    const task = createTaskRecord(values, tasks)
    setTasks(current => [...current, task])
    return task
  }
  const updateTask = (id, values) => {
    const existing = tasks.find(task => task.id === id)
    if (!existing) return null
    const next = updateTaskRecord(existing, values)
    setTasks(current => current.map(task => task.id === id ? next : task))
    return next
  }
  const changeTaskStatus = (id, status) => {
    const existing = tasks.find(task => task.id === id)
    if (!existing) return null
    const next = updateTaskStatus(existing, status)
    const activity = { id:`status-${Date.now()}`, author:'Alex Kumar', text:`Status changed from ${existing.status} to ${status}.`, date:next.updatedAt }
    next.comments = [...existing.comments, activity]
    setTasks(current => current.map(task => task.id === id ? next : task))
    return next
  }
  const addTaskComment = (id, author, text) => {
    const comment = { id:`comment-${Date.now()}`, author, text:text.trim(), date:new Date().toISOString() }
    setTasks(current => current.map(task => task.id === id ? { ...task, comments:[...task.comments, comment], updatedAt:comment.date } : task))
    return comment
  }
  const enrichedTasks = tasks.map(task => {
    const project = projects.find(item => item.id === task.projectId)
    return { ...task, project, projectName:project?.name || 'Unknown project' }
  })
  return <TasksContext.Provider value={{ tasks:enrichedTasks, projects, createTask, updateTask, changeTaskStatus, addTaskComment }}>{children}</TasksContext.Provider>
}
