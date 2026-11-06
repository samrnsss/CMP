import { Link, useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import './Breadcrumbs.css'

const names = { onboarding: 'Organisation onboarding', 'daily-reports': 'Daily Progress Reports', inventory: 'Materials & Inventory', resources: 'Equipment & Resources', finance: 'Financial Management', reports: 'Reports & Analytics', activity: 'Activity Log', team: 'Team Management' }
export default function Breadcrumbs() {
  const { pathname } = useLocation()
  const parts = pathname.split('/').filter(Boolean)
  const label = parts.length ? (names[parts[0]] || parts[0].replaceAll('-', ' ').replace(/\b\w/g, c => c.toUpperCase())) : 'Dashboard'
  return <div className="breadcrumbs"><Link to="/">Workspace</Link><ChevronRight size={14}/><strong>{label}</strong></div>
}
