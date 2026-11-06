import { useState } from 'react'
import { GripVertical } from 'lucide-react'
import { Link } from 'react-router-dom'
import { taskStatuses } from '../../../data/tasks'
import { formatProjectDate } from '../../projects/projectFormatters'
import { TaskPriorityBadge } from './TaskStatusBadge'

export default function TaskBoardView({ tasks, onStatusChange }) {
  const [draggedId,setDraggedId] = useState('')
  const moveTo = (id,status) => { if (id) onStatusChange(id,status); setDraggedId('') }
  return <div className="task-board" aria-label="Task board">{taskStatuses.map(status=>{
    const cards=tasks.filter(task=>task.status===status)
    return <section className="task-board-column" key={status} onDragOver={event=>event.preventDefault()} onDrop={event=>{event.preventDefault();moveTo(event.dataTransfer.getData('text/plain'),status)}}><header><span className={`task-board-dot task-board-dot--${status.toLowerCase().replaceAll(' ','-')}`}/><h2>{status}</h2><span className="task-board-count">{cards.length}</span></header><div className="task-board-cards">{cards.map(task=><article className={`task-board-card${draggedId===task.id?' is-dragging':''}`} key={task.id} draggable onDragStart={event=>{setDraggedId(task.id);event.dataTransfer.setData('text/plain',task.id);event.dataTransfer.effectAllowed='move'}} onDragEnd={()=>setDraggedId('')}><div className="task-board-card-top"><span><GripVertical size={14}/>{task.id}</span><TaskPriorityBadge priority={task.priority}/></div><Link to={`/tasks/${task.id}`} className="task-board-title">{task.name}</Link><Link to={`/projects/${task.projectId}`} className="task-board-project">{task.projectName}</Link><div className="task-board-progress"><div className="task-progress-track"><i style={{width:`${task.progress}%`}}/></div><span>{task.progress}%</span></div><footer><span>{task.assignee.split(' ').map(name=>name[0]).join('')}</span><span>Due {formatProjectDate(task.dueDate)}</span></footer><label className="task-board-status-select">Move to<select aria-label={`Move ${task.name} to status`} value={task.status} onChange={event=>moveTo(task.id,event.target.value)}>{taskStatuses.map(value=><option key={value}>{value}</option>)}</select></label></article>)}{cards.length===0&&<p className="task-board-empty">Drop a task here or use the status menu.</p>}</div></section>
  })}</div>
}
