import { useLocation } from 'react-router-dom'
import './PlaceholderPage.css'

const labels = { onboarding:'Organisation onboarding', 'daily-reports':'Daily Progress Reports', inventory:'Materials & Inventory', resources:'Equipment & Resources', finance:'Financial Management', reports:'Reports & Analytics', activity:'Activity Log', team:'Team Management' }
export default function PlaceholderPage() {
  const { pathname } = useLocation()
  const key = pathname.split('/').filter(Boolean)[0]
  const title = labels[key] || (key ? key.replaceAll('-', ' ').replace(/\b\w/g, c => c.toUpperCase()) : 'Dashboard')
  return <div className="page"><div className="page-heading"><div><p className="eyebrow">NIRMAANTECH WORKSPACE</p><h1>{title}</h1><p className="page-description">Your {title.toLowerCase()} workspace will be available here.</p></div></div><section className="placeholder-card"><div className="placeholder-icon">NT</div><h2>{title}</h2><p>This page is part of the application shell. Module functionality will be added in a later phase.</p></section></div>
}
