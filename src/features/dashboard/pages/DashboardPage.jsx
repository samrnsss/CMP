import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import KpiCard from '../components/KpiCard'
import ProgressChart from '../components/ProgressChart'
import ProjectsTable from '../components/ProjectsTable'
import ResourceOverview from '../components/ResourceOverview'
import IssueAlerts from '../components/IssueAlerts'
import UpcomingActivities from '../components/UpcomingActivities'
import useDashboardData from '../hooks/useDashboardData'
import './DashboardPage.css'

export default function DashboardPage() {
  const { kpis, resourceMetrics, issueAlerts } = useDashboardData()
  return <div className="dashboard-page"><div className="dashboard-titlebar"><div><p className="eyebrow">PROJECT CONTROLS</p><h1>Dashboard</h1><p className="page-description">A portfolio snapshot of project delivery, resources and site activity.</p></div><Link to="/reports" className="dashboard-report-link">View reports <ArrowUpRight size={15}/></Link></div><section className="kpi-grid" aria-label="Portfolio key metrics">{kpis.map(item => <KpiCard item={item} key={item.label}/>)}</section><div className="dashboard-grid dashboard-grid-primary"><ProgressChart/><ResourceOverview metrics={resourceMetrics}/></div><ProjectsTable/><div className="dashboard-grid dashboard-grid-secondary"><IssueAlerts alerts={issueAlerts}/><UpcomingActivities/></div></div>
}
