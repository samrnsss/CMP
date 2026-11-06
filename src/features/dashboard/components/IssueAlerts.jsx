import { AlertTriangle, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { riskAlerts } from '../../../data/dashboard'
import './DashboardComponents.css'

export default function IssueAlerts() {
  return <section className="dashboard-card alerts-card"><div className="card-heading"><div><h2>Issues & Risk Alerts</h2><p>Items that may need your attention</p></div><Link className="icon-link" to="/issues" aria-label="View all issues"><ArrowUpRight size={17}/></Link></div><div className="alert-list">{riskAlerts.map(alert => <Link className="alert-row" to={alert.to} key={alert.id}><span className={`severity-icon ${alert.severity.toLowerCase()}`}><AlertTriangle size={16}/></span><span className="alert-copy"><strong>{alert.title}</strong><small>{alert.project} · {alert.detail}</small></span><span className={`severity-label ${alert.severity.toLowerCase()}`}>{alert.severity}</span></Link>)}</div></section>
}
