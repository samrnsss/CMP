import { useMemo, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { taskMilestones } from '../../../data/tasks'
import useTasks from '../hooks/useTasks'
import { formatProjectDate } from '../../projects/projectFormatters'
import '../components/Tasks.css'

const startOfWeek=date=>{const value=new Date(date);const day=(value.getDay()+6)%7;value.setDate(value.getDate()-day);value.setHours(12,0,0,0);return value}
const dateKey=date=>`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`
const plusDays=(date,count)=>{const value=new Date(date);value.setDate(value.getDate()+count);return value}

export default function TaskCalendarPage() {
  const {tasks,projects}=useTasks()
  const [date,setDate]=useState(()=>new Date())
  const [view,setView]=useState('month')
  const projectById=useMemo(()=>Object.fromEntries(projects.map(project=>[project.id,project])),[projects])
  const events=useMemo(()=>[
    ...tasks.filter(task=>task.status!=='Completed').map(task=>({id:task.id,title:task.name,date:task.dueDate,type:'task',projectId:task.projectId,priority:task.priority})),
    ...taskMilestones.map(milestone=>({id:milestone.id,title:milestone.name,date:milestone.date,type:'milestone',projectId:milestone.projectId})),
  ],[tasks])
  const eventsByDate=useMemo(()=>events.reduce((result,event)=>{(result[event.date]??=[]).push(event);return result},{}),[events])
  const first=view==='month'?startOfWeek(new Date(date.getFullYear(),date.getMonth(),1,12)):view==='week'?startOfWeek(date):new Date(date.getFullYear(),date.getMonth(),date.getDate(),12)
  const count=view==='month'?42:view==='week'?7:1
  const days=Array.from({length:count},(_,i)=>plusDays(first,i))
  const heading=view==='month'?date.toLocaleDateString('en-IN',{month:'long',year:'numeric'}):view==='day'?date.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):`${formatProjectDate(dateKey(days[0]))} – ${formatProjectDate(dateKey(days[6]))}`
  const navigate=direction=>setDate(current=>{const next=new Date(current);if(view==='month')next.setMonth(next.getMonth()+direction,1);else next.setDate(next.getDate()+direction*(view==='week'?7:1));return next})
  const eventLink=event=>event.type==='task'?`/tasks/${event.id}`:`/projects/${event.projectId}`
  const upcomingMilestones=taskMilestones.filter(item=>item.date>=dateKey(new Date())).sort((a,b)=>a.date.localeCompare(b.date))
  return <div className="task-calendar-page"><header className="tasks-page-heading"><div><span className="tasks-eyebrow">PLANNING &amp; COORDINATION</span><h1>Task Calendar</h1><p>Review upcoming task deadlines and project milestones.</p></div><Link className="tasks-outline-button" to="/tasks"><ArrowLeft size={15}/>Task workspace</Link></header><section className="task-calendar-panel"><div className="calendar-toolbar"><div className="calendar-date-nav"><button type="button" aria-label="Previous period" onClick={()=>navigate(-1)}><ChevronLeft size={18}/></button><button type="button" aria-label="Next period" onClick={()=>navigate(1)}><ChevronRight size={18}/></button><h2>{heading}</h2><button type="button" className="calendar-today" onClick={()=>setDate(new Date())}>Today</button></div><div className="calendar-view-switch" role="group" aria-label="Calendar view">{['month','week','day'].map(item=><button key={item} type="button" aria-pressed={view===item} className={view===item?'active':''} onClick={()=>setView(item)}>{item[0].toUpperCase()+item.slice(1)}</button>)}</div></div>
    <div className={`calendar-grid calendar-grid--${view}`}>{view!=='day'&&['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(day=><div className="calendar-weekday" key={day}>{day}</div>)}{days.map(day=>{const key=dateKey(day);const dayEvents=eventsByDate[key]||[];const sameMonth=day.getMonth()===date.getMonth();return <article className={`calendar-day${sameMonth?'':' calendar-day--muted'}${key===dateKey(new Date())?' calendar-day--today':''}`} key={key}><button type="button" className="calendar-day-number" aria-label={`Show ${day.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}`} onClick={()=>{setDate(day);if(view==='month')setView('day')}}>{day.getDate()}<span>{day.toLocaleDateString('en-IN',{weekday:'short'})}</span></button><div className="calendar-events">{dayEvents.map(event=><Link key={`${event.type}-${event.id}`} to={eventLink(event)} className={`calendar-event calendar-event--${event.type}`} title={`${event.title} · ${projectById[event.projectId]?.name}`}><span>{event.type==='task'?'Task':'Milestone'}</span>{event.title}<small>{projectById[event.projectId]?.name}</small></Link>)}{dayEvents.length===0&&view!=='month'&&<span className="calendar-empty-day">No scheduled deadlines</span>}</div></article>})}</div><footer className="calendar-legend"><span><i className="calendar-task-dot"/>Task deadline</span><span><i className="calendar-milestone-dot"/>Project milestone</span><span>{events.length} scheduled items</span></footer></section><section className="calendar-milestone-panel"><header><div><h2>Upcoming project milestones</h2><p>Key delivery dates across the portfolio</p></div></header><div className="calendar-milestone-list">{upcomingMilestones.map(item=><Link key={item.id} to={`/projects/${item.projectId}`}><span className="calendar-milestone-icon">M</span><span><strong>{item.name}</strong><small>{projectById[item.projectId]?.name} · {item.projectId}</small></span><time>{formatProjectDate(item.date)}</time></Link>)}</div></section></div>
}
