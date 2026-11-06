import './WorkspacePanel.css'

export default function WorkspacePanel({ title, description, action, className = '', children }) {
  return <section className={`workspace-panel ${className}`}><div className="workspace-panel-heading"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</div>{children}</section>
}
