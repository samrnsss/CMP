import { ArrowDown, ArrowUp, ChevronDown, Package, Plus, Search, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import './Inventory.css'

export function InventoryPageHeader({ title, description, actions }) {
  const tabs = [{ to: '/inventory', label: 'Overview', end: true }, { to: '/inventory/materials', label: 'Material Catalogue' }, { to: '/inventory/stock', label: 'Stock Management' }, { to: '/inventory/requests', label: 'Material Requests' }, { to: '/inventory/movements', label: 'Stock Movements' }, { to: '/inventory/suppliers', label: 'Suppliers' }]
  return <><header className="inventory-page-heading"><div><span className="inventory-eyebrow">OPERATIONS &amp; SUPPLY CHAIN</span><h1>{title}</h1><p>{description}</p></div>{actions && <div className="inventory-heading-actions">{actions}</div>}</header><nav className="inventory-tabs" aria-label="Inventory sections">{tabs.map(tab => <NavLink key={tab.to} to={tab.to} end={tab.end}>{tab.label}</NavLink>)}</nav></>
}

export function InventoryButton({ children, variant = 'primary', ...props }) { return <button className={`inventory-button inventory-button--${variant}`} {...props}>{children}</button> }
export function InventoryKpis({ items }) { return <div className="inventory-kpi-grid">{items.map(({ label, value, detail, Icon, tone = 'orange' }) => <article className="inventory-kpi-card" key={label}><div><span>{label}</span>{Icon && <i className={`inventory-kpi-icon inventory-kpi-icon--${tone}`}><Icon size={18}/></i>}</div><strong>{value}</strong><small>{detail}</small></article>)}</div> }
export function InventoryBadge({ value }) { const key = String(value).toLowerCase().replaceAll(' ', '-'); return <span className={`inventory-badge inventory-badge--${key}`}>{value}</span> }
export function InventoryPanel({ title, description, action, className = '', children }) { return <section className={`inventory-panel ${className}`}><header><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</header>{children}</section> }
export function InventoryEmpty({ title, description, action }) { return <div className="inventory-empty"><Package size={24}/><h3>{title}</h3><p>{description}</p>{action}</div> }
export function InventoryModal({ title, description, onClose, children, footer }) { return <div className="inventory-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}><section className="inventory-modal" role="dialog" aria-modal="true" aria-label={title}><header><div><h2>{title}</h2>{description && <p>{description}</p>}</div><button type="button" aria-label="Close dialog" onClick={onClose}><X size={19}/></button></header>{children}{footer && <footer>{footer}</footer>}</section></div> }
export function InventoryField({ label, error, children, className = '' }) { return <label className={`inventory-field ${className}`}><span>{label}</span>{children}{error && <small className="inventory-error">{error}</small>}</label> }
export function SearchField({ value, onChange, placeholder = 'Search inventory...', label = 'Search inventory' }) { return <label className="inventory-search"><Search size={17}/><input aria-label={label} value={value} onChange={event => onChange(event.target.value)} placeholder={placeholder}/></label> }
export function SortButton({ label, field, sort, onSort }) { const active = sort.key === field; const Icon = sort.direction === 'asc' ? ArrowUp : ArrowDown; return <button className={`inventory-sort ${active ? 'is-active' : ''}`} type="button" onClick={() => onSort(field)}>{label}{active ? <Icon size={13}/> : <ChevronDown size={13}/>}</button> }
export const InventorySortButton = SortButton
export function InventoryPagination({ page, pageCount, total, pageSize, onPage }) { return <div className="inventory-pagination"><span>Showing {total ? (page-1)*pageSize+1 : 0}–{Math.min(page*pageSize,total)} of {total}</span><div><button type="button" disabled={page<=1} onClick={()=>onPage(page-1)}>Previous</button><span>Page {page} of {pageCount}</span><button type="button" disabled={page>=pageCount} onClick={()=>onPage(page+1)}>Next</button></div></div> }
export function InventoryToolbar({ children, search }) { return <div className="inventory-toolbar">{search}{children}</div> }
export function InventoryPanelLink({ href, children }) { return <a className="inventory-panel-link" href={href}>{children}</a> }
export function AddAction({ label, onClick }) { return <InventoryButton onClick={onClick}><Plus size={16}/>{label}</InventoryButton> }
