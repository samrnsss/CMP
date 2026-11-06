import { Link } from 'react-router-dom'
import { formatProjectDate } from '../../projects/projectFormatters'

const dayWidth = 24

export default function TaskTimelineView({ tasks }) {
  const taskDates=tasks.flatMap(task=>[new Date(`${task.startDate}T12:00:00`),new Date(`${task.dueDate}T12:00:00`)])
  const earliest=taskDates.length?new Date(Math.min(...taskDates.map(date=>date.getTime()))):new Date()
  const latest=taskDates.length?new Date(Math.max(...taskDates.map(date=>date.getTime()))):new Date()
  const windowStart=new Date(earliest.getFullYear(),earliest.getMonth(),earliest.getDate())
  windowStart.setDate(windowStart.getDate()-((windowStart.getDay()+6)%7))
  const spanDays=Math.ceil((latest.getTime()-windowStart.getTime())/86400000)+1
  const totalDays=Math.ceil(spanDays/7)*7
  const weekCount=totalDays/7
  const todayOffset=Math.max(0,Math.min(100,(new Date().getTime()-windowStart.getTime())/86400000/totalDays*100))
  const dateToOffset=value=>Math.round((new Date(`${value}T12:00:00`).getTime()-windowStart.getTime())/86400000)
  const weeks=Array.from({length:weekCount},(_,index)=>{const date=new Date(windowStart);date.setDate(date.getDate()+index*7);return date})
  const rangeLabel=`${windowStart.toLocaleDateString('en-IN',{day:'numeric',month:'short'})} – ${latest.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}`
  return <div className="task-timeline-panel"><div className="timeline-range-note">{weekCount}-week schedule · {rangeLabel}</div><div className="task-timeline-scroll" role="region" aria-label="Task schedule timeline" tabIndex={0}><div className="task-timeline-grid" style={{'--timeline-width':`${totalDays*dayWidth}px`,'--week-count':weekCount,'--today-offset':`${todayOffset}%`}}><div className="task-timeline-label-heading">Task / project</div><div className="task-timeline-dates">{weeks.map((date,index)=><span key={index}>{date.toLocaleDateString('en-IN',{day:'2-digit',month:'short'})}</span>)}</div>{tasks.map(task=>{
    const start=dateToOffset(task.startDate)
    const end=dateToOffset(task.dueDate)+1
    const left=Math.max(0,Math.min(totalDays,start))
    const right=Math.max(0,Math.min(totalDays,end))
    const width=Math.max(1,right-left)
    const color=task.status==='Completed'?'#22A06B':task.status==='Blocked'?'#DC5555':task.status==='In Progress'?'#F47721':'#4B83D4'
    const predecessorNames=task.predecessorIds.map(id=>tasks.find(item=>item.id===id)?.name||id)
    return <div className="task-timeline-row" key={task.id}><div className="task-timeline-label"><Link to={`/tasks/${task.id}`}><strong>{task.name}</strong></Link><span>{task.projectName} · {task.id}</span><small>{formatProjectDate(task.startDate)} – {formatProjectDate(task.dueDate)} · {task.duration} days{predecessorNames.length?` · After ${predecessorNames.join(', ')}`:''}</small></div><div className="task-timeline-track"><span className="timeline-today-line"/><Link to={`/tasks/${task.id}`} className="task-timeline-bar" title={`${task.name} · ${task.progress}% complete`} style={{left:`${left*dayWidth}px`,width:`${width*dayWidth}px`,'--bar-color':color}}><i style={{width:`${task.progress}%`}}/><span>{task.progress}%</span></Link></div></div>
  })}</div></div><div className="timeline-legend"><span><i className="legend-blue"/>Not Started</span><span><i className="legend-orange"/>In Progress</span><span><i className="legend-red"/>Blocked</span><span><i className="legend-green"/>Completed</span></div></div>
}
