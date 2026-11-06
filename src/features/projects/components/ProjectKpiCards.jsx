import { Activity, CircleCheck, FolderKanban, TriangleAlert } from 'lucide-react'
import './ProjectKpiCards.css'

const icons = { orange: FolderKanban, blue: Activity, green: CircleCheck, red: TriangleAlert }
export default function ProjectKpiCards({ metrics }) {
  return <section className="project-kpi-grid" aria-label="Project portfolio metrics">{metrics.map(metric => {
    const Icon = icons[metric.tone]
    return <article className="project-kpi-card" key={metric.label}><div className="project-kpi-label">{metric.label}<span className={`project-kpi-icon ${metric.tone}`}><Icon size={18}/></span></div><strong>{metric.value}</strong><small>Across your portfolio</small></article>
  })}</section>
}
