import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { resourceMetrics } from '../../../data/dashboard'
import './DashboardComponents.css'

export default function ResourceOverview() {
  return <section className="dashboard-card resource-card"><div className="card-heading"><div><h2>Resource Overview</h2><p>Current deployment across your portfolio</p></div></div><div className="resource-list">{resourceMetrics.map(item => <Link className="resource-row" to={item.to} key={item.label}><div className="resource-title"><span>{item.label}</span><strong>{item.value}</strong></div><div className="resource-track"><i className={item.tone} style={{ width:`${item.percent}%` }}/></div><div className="resource-meta"><span>{item.detail}</span><ArrowRight size={14}/></div></Link>)}</div></section>
}
