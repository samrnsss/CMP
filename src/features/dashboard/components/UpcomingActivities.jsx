import { CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import useTasks from '../../tasks/hooks/useTasks'
import './DashboardComponents.css'

export default function UpcomingActivities() {
  const { tasks } = useTasks()
  const today = new Date().toISOString().slice(0, 10)
  const upcoming = [...tasks].filter(task => task.status !== 'Completed' && task.dueDate >= today).sort((a,b) => a.dueDate.localeCompare(b.dueDate)).slice(0,4)
  return <section className="dashboard-card activities-card"><div className="card-heading"><div><h2>Upcoming Activities</h2><p>Upcoming task deadlines across projects</p></div><Link className="icon-link" to="/tasks/calendar" aria-label="View schedule"><CalendarDays size={17}/></Link></div><div className="activity-list">{upcoming.map(task => {const date=new Date(`${task.dueDate}T12:00:00`);return <Link className="activity-row" to={`/tasks/${task.id}`} key={task.id}><span className="activity-date"><strong>{date.toLocaleDateString('en-IN',{day:'2-digit'})}</strong><small>{date.toLocaleDateString('en-IN',{month:'short'}).toUpperCase()}</small></span><span className="activity-copy"><span className="activity-type">Task deadline</span><strong>{task.name}</strong><small>{task.projectName}</small></span><span className="activity-time">{task.status}</span></Link>})}{!upcoming.length&&<p>No upcoming task deadlines.</p>}</div></section>
}
