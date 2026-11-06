import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/navigation/Sidebar'
import Topbar from '../components/navigation/Topbar'
import './AppLayout.css'

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  return <div className={`app-shell${sidebarCollapsed ? ' app-shell--sidebar-collapsed' : ''}`}><Sidebar mobileOpen={mobileOpen} onMobileNavigate={() => setMobileOpen(false)} onCollapsedChange={setSidebarCollapsed}/>{mobileOpen && <button className="mobile-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)}/>}<div className="app-main"><Topbar onMenuClick={() => setMobileOpen(!mobileOpen)}/><main className="workspace"><Outlet/></main></div></div>
}
