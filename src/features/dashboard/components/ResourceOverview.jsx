import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './DashboardComponents.css'

export default function ResourceOverview({ metrics }) {
  return <section className="dashboard-card resource-card"><div className="card-heading"><div><h2>Resource Overview</h2><p>Current deployment across your portfolio</p></div></div><div className="resource-list">{metrics.map(item => <Link className="resource-row" to={item.to} key={item.label}><div className="resource-title"><span>{item.label}</span><strong>{item.value}</strong></div><div className="resource-track" role="progressbar" aria-label={item.label} aria-valuemin="0" aria-valuemax="100" aria-valuenow={item.percent}><i className={item.tone} style={{ width:`${item.percent}%` }}/></div><div className="resource-meta"><span>{item.detail}</span><ArrowRight size={14}/></div></Link>)}</div></section>
}
