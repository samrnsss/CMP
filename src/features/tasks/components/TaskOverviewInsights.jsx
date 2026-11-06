import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, ArrowRight, CalendarDays, Clock3 } from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import { formatProjectDate } from '../../projects/projectFormatters'
import { getPriorityData, getTaskChartData } from '../../../services/mock/tasksService'
import { TaskPriorityBadge, TaskStatusBadge } from './TaskStatusBadge'

const priorityColors = { Urgent:'#DC5555', High:'#F47721', Medium:'#4B83D4', Low:'#8B95A5' }

export default function TaskOverviewInsights({ tasks }) {
  const completion = useMemo(() => getTaskChartData(tasks), [tasks])
  const priority = useMemo(() => getPriorityData(tasks).filter(item => item.count > 0), [tasks])
  const dueSoon = useMemo(() => { const today=new Date(); const todayKey=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`; return [...tasks].filter(task => task.status !== 'Completed'&&task.dueDate>=todayKey).sort((a,b) => a.dueDate.localeCompare(b.dueDate)).slice(0,4) }, [tasks])
  const recent = useMemo(() => [...tasks].sort((a,b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0,4), [tasks])
  const completionRate = tasks.length ? Math.round(tasks.filter(task => task.status === 'Completed').length / tasks.length * 100) : 0
  return <section className="task-insights-grid" aria-label="Task overview">
    <article className="task-panel task-chart-panel"><div className="task-panel-heading"><div><h2>Task completion overview</h2><p>Current delivery status across all projects</p></div><strong>{completionRate}%</strong></div><div className="task-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={completion} margin={{ top:8,right:12,left:-20,bottom:0 }}><CartesianGrid stroke="#E9EDF1" vertical={false}/><XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill:'#737B87', fontSize:12 }}/><YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill:'#737B87', fontSize:12 }}/><Tooltip cursor={{ fill:'#F6F7F8' }}/><Bar dataKey="count" name="Tasks" fill="#4B83D4" radius={[5,5,0,0]} maxBarSize={42}/></BarChart></ResponsiveContainer></div></article>
    <article className="task-panel task-priority-panel"><div className="task-panel-heading"><div><h2>Priority distribution</h2><p>Workload by task priority</p></div></div><div className="task-priority-chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={priority} dataKey="count" nameKey="priority" innerRadius={49} outerRadius={72} paddingAngle={3}>{priority.map(item => <Cell key={item.priority} fill={priorityColors[item.priority]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer><div className="priority-center"><strong>{tasks.length}</strong><span>Tasks</span></div></div><div className="priority-legend">{getPriorityData(tasks).map(item=><span key={item.priority}><i style={{background:priorityColors[item.priority]}}/>{item.priority}<b>{item.count}</b></span>)}</div></article>
    <article className="task-panel task-list-panel"><div className="task-panel-heading"><div><h2>Upcoming deadlines</h2><p>Next tasks due across active projects</p></div><CalendarDays size={18}/></div><div className="task-compact-list">{dueSoon.map(task=><Link to={`/tasks/${task.id}`} className="task-compact-item" key={task.id}><span className="task-compact-icon"><Clock3 size={16}/></span><span className="task-compact-main"><strong>{task.name}</strong><small>{task.project?.name} · Due {formatProjectDate(task.dueDate)}</small></span><TaskPriorityBadge priority={task.priority}/></Link>)}{dueSoon.length===0&&<p className="task-empty-note">No upcoming deadlines.</p>}</div></article>
    <article className="task-panel task-list-panel"><div className="task-panel-heading"><div><h2>Recently updated</h2><p>Latest changes from project teams</p></div><AlertCircle size={18}/></div><div className="task-compact-list">{recent.map(task=><Link to={`/tasks/${task.id}`} className="task-compact-item" key={task.id}><span className="task-compact-main"><strong>{task.name}</strong><small>{task.project?.name} · {task.assignee}</small></span><TaskStatusBadge status={task.status}/></Link>)}</div><Link className="task-inline-link" to="/tasks">View all tasks <ArrowRight size={14}/></Link></article>
  </section>
}
