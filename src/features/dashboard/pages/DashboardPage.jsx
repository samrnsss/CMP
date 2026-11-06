import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { dashboardKpis } from '../../../data/dashboard'
import KpiCard from '../components/KpiCard'
import ProgressChart from '../components/ProgressChart'
import ProjectsTable from '../components/ProjectsTable'
import ResourceOverview from '../components/ResourceOverview'
import IssueAlerts from '../components/IssueAlerts'
import UpcomingActivities from '../components/UpcomingActivities'
import './DashboardPage.css'

export default function DashboardPage() {
  return <div className="dashboard-page"><div className="dashboard-titlebar"><div><p className="eyebrow">PROJECT CONTROLS</p><h1>Dashboard</h1><p className="page-description">A live overview of project delivery, resources and site activity.</p></div><Link to="/reports" className="dashboard-report-link">View reports <ArrowUpRight size={15}/></Link></div><section className="kpi-grid" aria-label="Portfolio key metrics">{dashboardKpis.map(item => <KpiCard item={item} key={item.label}/>)}</section><div className="dashboard-grid dashboard-grid-primary"><ProgressChart/><ResourceOverview/></div><ProjectsTable/><div className="dashboard-grid dashboard-grid-secondary"><IssueAlerts/><UpcomingActivities/></div></div>
}
