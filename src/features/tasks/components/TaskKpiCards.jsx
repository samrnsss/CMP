import { AlertTriangle, Ban, CheckCircle2, CircleDashed, ListTodo } from 'lucide-react'
import './Tasks.css'

const icons = [ListTodo, CheckCircle2, CircleDashed, AlertTriangle, Ban]

export default function TaskKpiCards({ metrics }) {
  return <div className="task-kpi-grid" aria-label="Task summary">{metrics.map((item, index) => {
    const Icon = icons[index]
    return <article className="task-kpi-card" key={item.label}><div className="task-kpi-heading"><span>{item.label}</span><span className={`task-kpi-icon task-kpi-icon--${item.tone}`}><Icon size={18}/></span></div><strong>{item.value}</strong><small>{item.label === 'Total Tasks' ? 'Across all active projects' : `${item.value} task${item.value === 1 ? '' : 's'} in portfolio`}</small></article>
  })}</div>
}
