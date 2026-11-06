import { BadgeCheck, BriefcaseBusiness, CalendarCheck2, CircleHelp, CircleUserRound, Clock3, HardHat, UsersRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import './Workforce.css'

const metricIcons={workers:UsersRound,present:CalendarCheck2,absent:CircleHelp,leave:Clock3,unassigned:CircleUserRound,contractors:HardHat}

export function WorkforcePageHeader({title,description,actions,active='overview'}) {
  return <><header className="workforce-page-heading"><div><span className="workforce-eyebrow">PEOPLE &amp; SITE OPERATIONS</span><h1>{title}</h1><p>{description}</p></div>{actions&&<div className="workforce-heading-actions">{actions}</div>}</header><nav className="workforce-section-nav" aria-label="Workforce sections">{[{to:'/workforce',label:'Overview',end:true},{to:'/workforce/workers',label:'Directory'},{to:'/workforce/attendance',label:'Attendance'},{to:'/workforce/shifts',label:'Shifts'},{to:'/workforce/allocation',label:'Allocation'},{to:'/workforce/leave',label:'Leave & availability'}].map(item=><NavLink key={item.to} to={item.to} end={item.end} className={active===item.label.toLowerCase()?'is-current':undefined}>{item.label}</NavLink>)}</nav></>
}

export function WorkforceKpiCards({metrics}) {
  return <div className="workforce-kpi-grid" aria-label="Workforce summary">{metrics.map(item=>{const Icon=metricIcons[item.icon]||BriefcaseBusiness;return <article className="workforce-kpi-card" key={item.label}><div className="workforce-kpi-top"><span>{item.label}</span><i className={`workforce-kpi-icon workforce-kpi-icon--${item.tone}`}><Icon size={18}/></i></div><strong>{item.value}</strong><small>{item.caption}</small></article>})}</div>
}

export function WorkerAvatar({name,size='normal'}) {
  const initials=name?.split(' ').filter(Boolean).map(part=>part[0]).join('').slice(0,2).toUpperCase()||'--'
  return <span className={`worker-avatar worker-avatar--${size}`} aria-label={name}>{initials}</span>
}

export function WorkforceBadge({value}) {
  const type=String(value).toLowerCase().replaceAll(' ','-')
  return <span className={`workforce-badge workforce-badge--${type}`}>{value}</span>
}

export function WorkforceEmptyState({title,description,action}) {
  return <div className="workforce-empty-state"><BadgeCheck size={22}/><h2>{title}</h2><p>{description}</p>{action}</div>
}
