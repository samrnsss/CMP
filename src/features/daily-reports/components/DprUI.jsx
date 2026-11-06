import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, FileText, CheckCircle2, Clock3, AlertTriangle, CalendarDays, Users, Activity } from 'lucide-react'
import { dprTabs } from './dprUtils'
export function DprTabs(){return <nav className="dpr-tabs">{dprTabs.map(([name,to])=><NavLink key={to} to={to} end={to==='/daily-reports'} className={({isActive})=>isActive?'active':''}>{name}</NavLink>)}</nav>}
export function DprHeader({title,description,action}){return <header className="dpr-heading"><div><h1>{title}</h1><p>{description}</p></div>{action}</header>}
export function DprButton({to,children,onClick,secondary=false,type='button'}){const cls=`dpr-button ${secondary?'secondary':''}`;return to?<Link className={cls} to={to}>{children}</Link>:<button className={cls} type={type} onClick={onClick}>{children}</button>}
export function DprPanel({title,sub,action,children,className=''}){return <section className={`dpr-panel ${className}`}><div className="dpr-panel-head"><div><h2>{title}</h2>{sub&&<p>{sub}</p>}</div>{action}</div>{children}</section>}
export function DprBadge({children}){return <span className={`dpr-badge ${String(children).toLowerCase().replaceAll(' ','-')}`}>{children}</span>}
export function DprKpi({label,value,change,icon='file'}){const icons={file:FileText,approved:CheckCircle2,pending:Clock3,alert:AlertTriangle,calendar:CalendarDays,team:Users,activity:Activity};const Icon=icons[icon]||FileText;return <article className="dpr-kpi"><div className="dpr-kpi-top"><span>{label}</span><i><Icon size={19}/></i></div><strong>{value}</strong><small>{change}</small></article>}
export function DprTable({headers,children,minWidth=900}){return <div className="dpr-table-scroll"><table className={`dpr-table dpr-table-${minWidth}`}><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{children}</tbody></table></div>}
export function DprLink({to,children}){return <Link className="dpr-record-link" to={to}>{children}<ArrowUpRight size={13}/></Link>}
