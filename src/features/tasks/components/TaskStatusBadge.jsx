function taskStatusClass(status) {
  return `task-status task-status--${status.toLowerCase().replaceAll(' ', '-')}`
}

export function TaskStatusBadge({ status }) {
  return <span className={taskStatusClass(status)}>{status}</span>
}

export function TaskPriorityBadge({ priority }) {
  return <span className={`task-priority task-priority--${priority.toLowerCase()}`}>{priority}</span>
}
