import { useState } from 'react'
import { Bell, ChevronDown, Menu, Search, UserRound } from 'lucide-react'
import Breadcrumbs from './Breadcrumbs'
import './Topbar.css'

export default function Topbar({ onMenuClick }) {
  const [profileOpen, setProfileOpen] = useState(false)
  return <header className="topbar"><button className="mobile-menu-button" aria-label="Open navigation" onClick={onMenuClick}><Menu size={19}/></button><Breadcrumbs/><div className="topbar-actions"><label className="global-search"><Search size={16}/><input aria-label="Search" placeholder="Search projects, tasks..."/><kbd>⌘ K</kbd></label><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18}/><i/></button><div className="profile-wrap"><button className="profile-button" onClick={() => setProfileOpen(!profileOpen)}><span className="avatar">AK</span><span className="profile-name">Alex Kumar</span><ChevronDown size={15}/></button>{profileOpen && <div className="profile-menu"><strong>Alex Kumar</strong><small>alex@nirmaantech.com</small><hr/><button><UserRound size={14}/> Profile settings</button><button>Sign out</button></div>}</div></div></header>
}
