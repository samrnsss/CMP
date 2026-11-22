import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'
import useFinance from '../../../finance/hooks/useFinance'
import useDocuments from '../../../documents/hooks/useDocuments'
import { useIssuesRisks } from '../../../issues-risks/useIssuesRisks'
import { getDocumentStatus } from '../../../documents/documentSelectors'
import { committedFor, projectTotals } from '../../../../services/mock/financeService'

import { getProjectWorkspace } from '../../../../services/mock/projectsService'
import { formatProjectDate } from '../../projectFormatters'
import ProjectDataTable from '../ProjectDataTable'
import { ProjectStatusBadge } from '../ProjectUI'
import WorkspacePanel from '../WorkspacePanel'
import './ProjectTabs.css'

const financeCurrency = new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR' })
const money = amount => financeCurrency.format(amount)

function FinancialsTab({ project }) {
  const finance = useFinance()
  const { budget, actual, remaining, utilisation } = projectTotals(finance, project.id)
  const commitments = committedFor(finance.orders, project.id)
  const budgets = finance.budgets.filter(record => record.projectId === project.id)
  const expenses = finance.expenses.filter(record => record.projectId === project.id)
  const metrics = [
    ['Total budget', money(budget), 'Sum of Finance budget records'],
    ['Actual expenditure', money(actual), 'Approved, partially paid and paid expenses'],
    ['Outstanding commitments', money(commitments), 'Unreceived purchase order value including tax'],
    ['Remaining budget', money(remaining), 'Budget less actual expenditure'],
    ['Budget utilisation', budget ? `${utilisation.toFixed(1)}%` : '—', 'Actual expenditure divided by total budget'],
  ]
  return <div className="workspace-page-grid">
    <div className="workspace-stat-grid">{metrics.map(([label, value, detail]) =>
      <article className="workspace-stat" key={label}><span>{label}</span><strong>{value}</strong><small>{detail}</small></article>
    )}</div>
    <WorkspacePanel title="Budget Records" description="Finance budgets associated with this project">
      <ProjectDataTable rows={budgets.map(row => ({ ...row, amount: money(row.total) }))} columns={[
        { key:'title', label:'BUDGET' }, { key:'amount', label:'TOTAL' }, { key:'status', label:'STATUS', status:true },
      ]} emptyMessage="No Finance budget records exist for this project."/>
    </WorkspacePanel>
    <WorkspacePanel title="Expense Records" description="Project expenses at all stages of approval and payment">
      <ProjectDataTable rows={expenses.map(row => ({ ...row, amount: money(row.amount), date: formatProjectDate(row.date) }))} columns={[
        { key:'title', label:'EXPENSE' }, { key:'category', label:'CATEGORY' }, { key:'date', label:'DATE' },
        { key:'amount', label:'AMOUNT' }, { key:'status', label:'STATUS', status:true },
      ]} emptyMessage="No Finance expense records exist for this project."/>
    </WorkspacePanel>
  </div>
}

function DocumentsTab({ project }) {
  const { documents } = useDocuments()
  const rows = documents.filter(document => document.projectId === project.id).map(document => ({
    ...document,
    name: <Link to={`/documents/${document.status === 'Archived' ? 'archived' : 'projects'}?document=${encodeURIComponent(document.id)}`}>{document.name}</Link>,
    version: `v${document.version}`,
    status: getDocumentStatus(document),
    updated: formatProjectDate(document.updatedAt || document.uploadedAt),
  }))
  return <WorkspacePanel title="Project Documents" description="Document versions and review status for this project">
    <ProjectDataTable rows={rows} columns={[
      { key:'name', label:'DOCUMENT' }, { key:'category', label:'CATEGORY' }, { key:'version', label:'VERSION' },
      { key:'uploadedBy', label:'UPLOADED BY' }, { key:'updated', label:'LAST UPDATED' }, { key:'status', label:'STATUS', status:true },
    ]} emptyMessage="No documents are associated with this project."/>
  </WorkspacePanel>
}

function IssuesTab({ project }) {
  const { issues, risks } = useIssuesRisks()
  return <div className="workspace-page-grid">
    <WorkspacePanel title="Project Issues" description="Issue priorities, assignees and resolution status">
      <ProjectDataTable rows={issues.filter(row => row.projectId === project.id).map(row => ({ ...row, due: formatProjectDate(row.dueDate) }))} columns={[
        { key:'title', label:'ISSUE' }, { key:'priority', label:'PRIORITY' }, { key:'assignedTo', label:'ASSIGNEE' },
        { key:'due', label:'DUE DATE' }, { key:'status', label:'STATUS', status:true },
      ]} emptyMessage="No issues are associated with this project."/>
    </WorkspacePanel>
    <WorkspacePanel title="Project Risks" description="Current risk assessments and owners">
      <ProjectDataTable rows={risks.filter(row => row.projectId === project.id).map(row => ({ ...row, review: formatProjectDate(row.reviewDate) }))} columns={[
        { key:'title', label:'RISK' }, { key:'severity', label:'SEVERITY' }, { key:'owner', label:'OWNER' },
        { key:'review', label:'REVIEW DATE' }, { key:'status', label:'STATUS', status:true },
      ]} emptyMessage="No risks are associated with this project."/>
    </WorkspacePanel>
  </div>
}

function ReportsTab({ project, data }) {
  const finance = useFinance()
  const { budget, remaining, utilisation } = projectTotals(finance, project.id)
  return <div className="workspace-page-grid"><div className="workspace-stat-grid"><article className="workspace-stat"><span>Reported completion</span><strong>{project.progress}%</strong><small>Latest physical progress</small></article><article className="workspace-stat"><span>Cost performance</span><strong>{budget ? `${utilisation.toFixed(1)}%` : '—'}</strong><small>Budget consumed to date</small></article><article className="workspace-stat"><span>Available reports</span><strong>{data.reports.length}</strong><small>Latest daily and weekly records</small></article></div><WorkspacePanel title="Project Reports" description="Recent project health and site reporting"><div className="workspace-report-list">{data.reports.map(report => <article className="workspace-report-row" key={report.name}><span className="workspace-report-icon"><FileText size={18}/></span><div><strong>{report.name}</strong><small>{report.date} · Prepared by {report.author}</small></div><ProjectStatusBadge status="Complete"/></article>)}</div><div className="workspace-report-summary"><div><span>Delivery status</span><strong>{project.status}</strong></div><div><span>Target completion</span><strong>{formatProjectDate(project.expectedCompletion)}</strong></div><div><span>Remaining budget</span><strong>{money(remaining)}</strong></div></div></WorkspacePanel></div>
}

export default function ProjectGovernanceTab({ tab, project }) {
  if (tab === 'financials') return <FinancialsTab project={project}/>
  if (tab === 'documents') return <DocumentsTab project={project}/>
  if (tab === 'issues') return <IssuesTab project={project}/>
  return <ReportsTab project={project} data={getProjectWorkspace(project)}/>
}
