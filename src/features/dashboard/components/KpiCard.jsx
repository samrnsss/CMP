import { ArrowUpRight, BriefcaseBusiness, ChartNoAxesCombined, CircleDollarSign, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import './DashboardComponents.css'

const icons = { projects: BriefcaseBusiness, workforce: UsersRound, completion: ChartNoAxesCombined, budget: CircleDollarSign }
export default function KpiCard({ item }) {
  const Icon = icons[item.icon]
  return <Link className="kpi-card" to={item.to}><div className="kpi-top"><span>{item.label}</span><span className={`kpi-icon ${item.tone}`}><Icon size={18}/></span></div><div className="kpi-value">{item.value}</div><div className="kpi-change">{item.change&&<span className="change-positive"><ArrowUpRight size={14}/>{item.change}</span>}<span>{item.comparison}</span></div></Link>
}
