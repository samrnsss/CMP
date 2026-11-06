import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Activity, Archive, BarChart3, Bell, BriefcaseBusiness, Building2, CalendarDays, ChevronDown, ChevronLeft, ChevronRight, ClipboardList, FileText, HardHat, LayoutDashboard, Package, Settings, ShieldAlert, ShoppingCart, Users, Wallet } from 'lucide-react'
import './Sidebar.css'

const groups = [
  { label: 'WORKSPACE', links: [
    ['Dashboard', '/', LayoutDashboard], ['Projects', '/projects', BriefcaseBusiness], ['Tasks & Scheduling', '/tasks', CalendarDays], ['Workforce', '/workforce', Users],
  ] },
  { label: 'OPERATIONS', links: [
    ['Materials & Inventory', '/inventory', Package], ['Procurement', '/procurement', ShoppingCart], ['Equipment & Resources', '/resources', HardHat], ['Financial Management', '/finance', Wallet], ['Documents', '/documents', FileText], ['Issues & Risks', '/issues-risks', ShieldAlert], ['Daily Progress Reports', '/daily-reports', ClipboardList],
  ] },
  { label: 'INSIGHTS & ADMIN', links: [
    ['Reports & Analytics', '/reports', BarChart3], ['Notifications', '/notifications', Bell], ['Activity Log', '/activity', Activity], ['Team Management', '/team', Users], ['Organisation Settings', '/settings', Settings],
  ] },
]

export default function Sidebar({ mobileOpen = false, onMobileNavigate, onCollapsedChange }) {
  const [collapsed, setCollapsed] = useState(false)
  const [orgOpen, setOrgOpen] = useState(false)
  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 760px)')
    const expandForMobile = () => {
      if (mobileQuery.matches) {
        setCollapsed(false)
        onCollapsedChange?.(false)
      }
    }
    expandForMobile()
    mobileQuery.addEventListener('change', expandForMobile)
    return () => mobileQuery.removeEventListener('change', expandForMobile)
  }, [onCollapsedChange])
  const toggleCollapsed = () => {
    const nextCollapsed = !collapsed
    setCollapsed(nextCollapsed)
    onCollapsedChange?.(nextCollapsed)
  }
  return <aside className={`sidebar${collapsed ? ' sidebar--collapsed' : ''}${mobileOpen ? ' sidebar--mobile-open' : ''}`}>
    <div className="sidebar-brand"><div className="brand-mark">N</div>{!collapsed && <span>Nirmaan<span className="brand-light">Tech</span></span>}<button className="collapse-button" onClick={toggleCollapsed} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>{collapsed ? <ChevronRight size={17}/> : <ChevronLeft size={17}/>}</button></div>
    <button className="org-switcher" onClick={() => setOrgOpen(!orgOpen)} title="Switch organisation"><span className="org-icon"><Building2 size={17}/></span>{!collapsed && <><span className="org-text"><strong>Acme Construction</strong><small>Enterprise plan</small></span><ChevronDown size={15}/></>}{orgOpen && !collapsed && <span className="org-menu">Organisation switcher<br/><small>More organisations will appear here</small></span>}</button>
    <nav className="sidebar-nav" aria-label="Main navigation">{groups.map(group => <section className="nav-group" key={group.label}><div className="nav-group-label">{!collapsed && group.label}</div>{group.links.map(([label, to, Icon]) => <NavLink key={to} to={to} end={to === '/'} onClick={onMobileNavigate} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} title={collapsed ? label : undefined}><Icon size={18} strokeWidth={1.8}/>{!collapsed && <span>{label}</span>}</NavLink>)}</section>)}</nav>
    <div className="sidebar-bottom"><NavLink to="/onboarding" onClick={onMobileNavigate} className="nav-link" title={collapsed ? 'Organisation onboarding' : undefined}><Archive size={18}/>{!collapsed && <span>Organisation onboarding</span>}</NavLink><div className="sidebar-user"><div className="avatar">AK</div>{!collapsed && <div><strong>Alex Kumar</strong><small>Project Admin</small></div>}</div></div>
  </aside>
}
