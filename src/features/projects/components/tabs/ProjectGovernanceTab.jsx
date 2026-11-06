import { AlertTriangle, FileText, Wallet } from 'lucide-react'
import { getBudgetUtilisation, getProjectWorkspace } from '../../../../services/mock/projectsService'
import { formatProjectAmount, formatProjectDate } from '../../projectFormatters'
import ProjectDataTable from '../ProjectDataTable'
import { ProjectProgress, ProjectStatusBadge } from '../ProjectUI'
import WorkspacePanel from '../WorkspacePanel'
import './ProjectTabs.css'

function FinancialsTab({ project, data }) {
  const remaining = Math.max(0, project.budget - project.spent)
  const utilisation = getBudgetUtilisation(project)
  return <div className="workspace-page-grid"><div className="workspace-stat-grid"><article className="workspace-stat"><span>Approved budget</span><strong>{formatProjectAmount(project.budget, project.currency)}</strong><small>Current project estimate</small></article><article className="workspace-stat"><span>Amount spent</span><strong>{formatProjectAmount(project.spent, project.currency)}</strong><small>{utilisation}% of approved budget</small></article><article className="workspace-stat"><span>Budget remaining</span><strong>{formatProjectAmount(remaining, project.currency)}</strong><small>Available to complete the work</small></article></div><WorkspacePanel title="Budget Utilisation" description="Spent against approved project budget" action={<Wallet size={18} color="#4B83D4"/>}><div className="financial-progress-heading"><strong>{utilisation}% utilised</strong><span>{formatProjectAmount(project.spent, project.currency)} spent</span></div><ProjectProgress value={utilisation}/><p className="financial-budget-note">The remaining budget is {formatProjectAmount(remaining, project.currency)}.</p></WorkspacePanel><WorkspacePanel title="Spend by Category" description="Project expense allocation"><div className="financial-expense-list">{data.expenses.map(expense => <div className="financial-expense" key={expense.category}><div><strong>{expense.category}</strong><span>{formatProjectAmount(expense.amount, project.currency)}</span></div><div className="financial-expense-track"><i style={{ width:`${project.spent ? Math.min(100, expense.amount / project.spent * 100) : 0}%` }}/></div></div>)}</div></WorkspacePanel></div>
}

function DocumentsTab({ data }) {
  return <div className="workspace-page-grid"><div className="workspace-stat-grid"><article className="workspace-stat"><span>Project documents</span><strong>{data.documents.length}</strong><small>Current project files</small></article><article className="workspace-stat"><span>Document categories</span><strong>{new Set(data.documents.map(item => item.type)).size}</strong><small>Drawings, inspection and approvals</small></article><article className="workspace-stat"><span>Latest update</span><strong className="workspace-date-stat">{data.documents[0]?.updated || '—'}</strong><small>Most recently updated project file</small></article></div><WorkspacePanel title="Project Documents" description="Drawings, records, contracts and approvals" action={<FileText size={18} color="#4B83D4"/>}><ProjectDataTable columns={[{ key:'name', label:'DOCUMENT' },{ key:'type', label:'TYPE' },{ key:'owner', label:'OWNER' },{ key:'updated', label:'LAST UPDATED' }]} rows={data.documents}/></WorkspacePanel></div>
}

function IssuesTab({ data }) {
  const high = data.issues.filter(issue => issue.severity === 'High').length
  const medium = data.issues.filter(issue => issue.severity === 'Medium').length
  return <div className="workspace-page-grid"><div className="workspace-stat-grid"><article className="workspace-stat"><span>Open issues</span><strong>{data.issues.length}</strong><small>Items assigned for resolution</small></article><article className="workspace-stat"><span>High severity</span><strong>{high}</strong><small>Requires priority attention</small></article><article className="workspace-stat"><span>Medium severity</span><strong>{medium}</strong><small>Active mitigation items</small></article></div><WorkspacePanel title="Project Issues & Risks" description="Risk owners and resolution dates" action={<AlertTriangle size={18} color="#DC5555"/>}><div className="project-issues-list">{data.issues.length ? data.issues.map(issue => <article className="project-issue-row" key={issue.title}><span className={`issue-severity-dot ${issue.severity.toLowerCase()}`}/><div className="project-issue-copy"><strong>{issue.title}</strong><small>Owner: {issue.owner} · Due {formatProjectDate(issue.due)}</small></div><span className={`issue-severity-label ${issue.severity.toLowerCase()}`}>{issue.severity}</span><ProjectStatusBadge status={issue.status}/></article>) : <div className="project-data-empty">No active issues or risks are recorded for this project.</div>}</div></WorkspacePanel></div>
}

function ReportsTab({ project, data }) {
  return <div className="workspace-page-grid"><div className="workspace-stat-grid"><article className="workspace-stat"><span>Reported completion</span><strong>{project.progress}%</strong><small>Latest physical progress</small></article><article className="workspace-stat"><span>Cost performance</span><strong>{getBudgetUtilisation(project)}%</strong><small>Budget consumed to date</small></article><article className="workspace-stat"><span>Available reports</span><strong>{data.reports.length}</strong><small>Latest daily and weekly records</small></article></div><WorkspacePanel title="Project Reports" description="Recent project health and site reporting"><div className="workspace-report-list">{data.reports.map(report => <article className="workspace-report-row" key={report.name}><span className="workspace-report-icon"><FileText size={18}/></span><div><strong>{report.name}</strong><small>{report.date} · Prepared by {report.author}</small></div><ProjectStatusBadge status="Complete"/></article>)}</div><div className="workspace-report-summary"><div><span>Delivery status</span><strong>{project.status}</strong></div><div><span>Target completion</span><strong>{formatProjectDate(project.expectedCompletion)}</strong></div><div><span>Remaining budget</span><strong>{formatProjectAmount(Math.max(0, project.budget - project.spent), project.currency)}</strong></div></div></WorkspacePanel></div>
}

export default function ProjectGovernanceTab({ tab, project }) {
  const data = getProjectWorkspace(project)
  if (tab === 'financials') return <FinancialsTab project={project} data={data}/>
  if (tab === 'documents') return <DocumentsTab data={data}/>
  if (tab === 'issues') return <IssuesTab data={data}/>
  return <ReportsTab project={project} data={data}/>
}
