import { AlertTriangle, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './DashboardComponents.css'

export default function IssueAlerts({ alerts }) {
  return <section className="dashboard-card alerts-card"><div className="card-heading"><div><h2>Issues & Risk Alerts</h2><p>Highest-severity open issues and active risks</p></div><Link className="icon-link" to="/issues-risks" aria-label="View all issues and risks"><ArrowUpRight size={17}/></Link></div><div className="alert-list">{alerts.map(alert => { const tone = alert.severity === 'Critical' ? 'high' : alert.severity === 'Moderate' ? 'medium' : alert.severity.toLowerCase(); return <Link className="alert-row" to={alert.to} key={`${alert.to}-${alert.id}`}><span className={`severity-icon ${tone}`}><AlertTriangle size={16}/></span><span className="alert-copy"><strong>{alert.title}</strong><small>{alert.project} · {alert.detail}</small></span><span className={`severity-label ${tone}`}>{alert.severity}</span></Link> })}{alerts.length === 0 && <p className="dashboard-empty">No open issues or active risks require attention.</p>}</div></section>
}
