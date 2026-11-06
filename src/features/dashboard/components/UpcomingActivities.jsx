import { CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { upcomingActivities } from '../../../data/dashboard'
import './DashboardComponents.css'

export default function UpcomingActivities() {
  return <section className="dashboard-card activities-card"><div className="card-heading"><div><h2>Upcoming Activities</h2><p>Milestones, deadlines and site events</p></div><Link className="icon-link" to="/tasks" aria-label="View schedule"><CalendarDays size={17}/></Link></div><div className="activity-list">{upcomingActivities.map(item => <Link className="activity-row" to={item.to} key={`${item.date}-${item.title}`}><span className="activity-date"><strong>{item.date}</strong><small>{item.month}</small></span><span className="activity-copy"><span className="activity-type">{item.type}</span><strong>{item.title}</strong><small>{item.project}</small></span><span className="activity-time">{item.time}</span></Link>)}</div></section>
}
