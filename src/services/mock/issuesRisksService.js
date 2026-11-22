import { initialIssues, initialIssueRiskActivity, normalizedMitigationPlans, initialRisksWithPlans, riskSeverity } from '../../data/issuesRisks'
import { initialProjects } from '../../data/projects'
import { initialWorkers } from '../../data/workforce'
import { initialTasks } from '../../data/tasks'
import { initialEquipment } from '../../data/equipment'
import { initialMaterials } from '../../data/inventory'
import { initialDocuments } from '../../data/documents'

const copy = value => structuredClone(value)
const stamp = () => new Date().toISOString()
const newId = (rows, prefix) => `${prefix}${String(Math.max(0, ...rows.map(row => Number(row.id.match(/(\d+)$/)?.[1] || 0))) + 1).padStart(4, '0')}`
const projectExists = (id, projects) => projects.some(project => project.id === id)
const validStatuses = ['Identified', 'Under Assessment', 'Active', 'Mitigation in Progress', 'Monitoring', 'Occurred', 'Closed']
const validIssueStatuses = ['Open', 'Under Investigation', 'Assigned', 'In Progress', 'Pending External Action', 'Resolved', 'Closed']
const validPriorities = ['Critical', 'High', 'Medium', 'Low']
const validActionStatuses = ['Not Started', 'In Progress', 'Completed']

export const createInitialIssuesRisksState = () => ({
  issues: copy(initialIssues), risks: copy(initialRisksWithPlans), plans: copy(normalizedMitigationPlans),
  activity: copy(initialIssueRiskActivity), workers: copy(initialWorkers), tasks: copy(initialTasks),
  equipment: copy(initialEquipment), materials: copy(initialMaterials), documents: copy(initialDocuments),
})

const appendActivity = (state, values) => [{ id: newId(state.activity, 'IRA-'), date: stamp(), user: 'Alex Kumar', ...values }, ...state.activity]
function requireValue(value, label) { if (!String(value ?? '').trim()) throw new Error(`${label} is required.`) }
function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false
  const date = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}
function validateDates(start, end, label = 'Due or review date') {
  if (start && !validDate(start)) throw new Error('Enter a valid start date.')
  if (end && !validDate(end)) throw new Error(`Enter a valid ${label.toLowerCase()}.`)
  if (start && end && end < start) throw new Error(`${label} must be on or after the start date.`)
}
function validProject(state, id) { if (!projectExists(id, state.projects ?? initialProjects)) throw new Error('Choose a valid project.') }
function validWorker(state, id, label = 'Assignee') {
  const worker = state.workers.find(item => item.id === id)
  if (!worker) throw new Error(`Choose a valid ${label.toLowerCase()}.`)
  return worker
}
function validateIssueReferences(state, issue) {
  if (issue.relatedTaskId && !state.tasks.some(task => task.id === issue.relatedTaskId && task.projectId === issue.projectId)) throw new Error('Choose a task from the selected project.')
  if (issue.relatedEquipmentId) {
    const equipment = state.equipment.find(item => item.id === issue.relatedEquipmentId)
    if (!equipment || (equipment.assignedProjectId && equipment.assignedProjectId !== issue.projectId)) throw new Error('Choose equipment assigned to the selected project.')
  }
  if (issue.relatedMaterialId && !state.materials.some(item => item.id === issue.relatedMaterialId)) throw new Error('Choose a valid material.')
  if (issue.relatedDocumentId) {
    const document = state.documents.find(item => item.id === issue.relatedDocumentId)
    if (!document || (document.projectId && document.projectId !== issue.projectId)) throw new Error('Choose a document from the selected project.')
  }
}

export function createIssue(state, values) {
  for (const [key, label] of Object.entries({ title: 'Issue title', description: 'Description', projectId: 'Project', category: 'Category', priority: 'Priority', reportedBy: 'Reported by', assignedToId: 'Assigned to', reportedDate: 'Reported date', dueDate: 'Due date' })) requireValue(values[key], label)
  validProject(state, values.projectId)
  if (!validPriorities.includes(values.priority)) throw new Error('Choose a valid priority.')
  const worker = validWorker(state, values.assignedToId)
  validateDates(values.reportedDate, values.dueDate, 'Due date')
  validateIssueReferences(state, values)
  const issue = {
    id: newId(state.issues, 'ISS-'), title: values.title.trim(), description: values.description.trim(), projectId: values.projectId,
    category: values.category, priority: values.priority, status: 'Open', location: values.location?.trim() || 'Site area not specified',
    reportedBy: values.reportedBy.trim(), reportedById: values.reportedById || '', assignedTo: worker.name, assignedToId: worker.id,
    reportedDate: values.reportedDate, dueDate: values.dueDate, relatedTaskId: values.relatedTaskId || '',
    relatedEquipmentId: values.relatedEquipmentId || '', relatedMaterialId: values.relatedMaterialId || '', relatedDocumentId: values.relatedDocumentId || '',
    initialAction: values.initialAction?.trim() || '', resolutionSummary: '', comments: [], investigations: [], activity: [],
  }
  return { ...state, issues: [issue, ...state.issues], activity: appendActivity(state, { type: 'Issue created', recordType: 'issue', recordId: issue.id, projectId: issue.projectId, description: `${issue.title} reported · ${issue.priority} priority` }) }
}

export function updateIssue(state, id, values) {
  const old = state.issues.find(item => item.id === id)
  if (!old) throw new Error('Issue not found.')
  const issue = { ...old, ...values, title: String(values.title ?? old.title).trim(), description: String(values.description ?? old.description).trim() }
  for (const [key, label] of [['title', 'Issue title'], ['description', 'Description'], ['category', 'Category'], ['reportedBy', 'Reported by'], ['reportedDate', 'Reported date'], ['dueDate', 'Due date']]) requireValue(issue[key], label)
  validProject(state, issue.projectId)
  if (!validPriorities.includes(issue.priority)) throw new Error('Choose a valid priority.')
  const worker = validWorker(state, issue.assignedToId)
  validateDates(issue.reportedDate, issue.dueDate, 'Due date')
  validateIssueReferences(state, issue)
  issue.assignedTo = worker.name
  issue.assignedToId = worker.id
  issue.updatedAt = stamp()
  return { ...state, issues: state.issues.map(item => item.id === id ? issue : item), activity: appendActivity(state, { type: 'Issue updated', recordType: 'issue', recordId: id, projectId: issue.projectId, description: `${issue.title} details updated` }) }
}

export function updateIssueField(state, id, field, value) {
  const old = state.issues.find(item => item.id === id)
  if (!old) throw new Error('Issue not found.')
  if (field === 'status' && !validIssueStatuses.includes(value)) throw new Error('Choose a valid issue status.')
  if (field === 'status' && ['Resolved', 'Closed'].includes(value)) throw new Error('Add a resolution summary before resolving or closing an issue.')
  if (field === 'priority' && !validPriorities.includes(value)) throw new Error('Choose a valid priority.')
  let change = value
  if (field === 'assignedToId') {
    const worker = validWorker(state, value?.id)
    change = worker.id
  }
  const issue = { ...old, [field]: change, updatedAt: stamp() }
  if (field === 'assignedToId') issue.assignedTo = state.workers.find(worker => worker.id === change).name
  const label = field === 'status' ? `status changed to ${issue.status}` : field === 'priority' ? `priority changed to ${issue.priority}` : field === 'assignedToId' ? `reassigned to ${issue.assignedTo}` : `${field} updated`
  return { ...state, issues: state.issues.map(item => item.id === id ? issue : item), activity: appendActivity(state, { type: field === 'status' ? 'Status changed' : field === 'priority' ? 'Priority changed' : 'Issue reassigned', recordType: 'issue', recordId: id, projectId: issue.projectId, description: `${issue.title}: ${label}` }) }
}

export function addIssueNote(state, id, kind, text) {
  const old = state.issues.find(item => item.id === id)
  if (!old) throw new Error('Issue not found.')
  requireValue(text, kind === 'comment' ? 'Comment' : 'Investigation finding')
  const note = { id: `${kind}-${Date.now()}`, author: 'Alex Kumar', text: text.trim(), date: stamp() }
  const field = kind === 'comment' ? 'comments' : 'investigations'
  return { ...state, issues: state.issues.map(item => item.id === id ? { ...item, [field]: [note, ...(item[field] || [])] } : item), activity: appendActivity(state, { type: kind === 'comment' ? 'Comment added' : 'Investigation added', recordType: 'issue', recordId: id, projectId: old.projectId, description: `${kind === 'comment' ? 'Comment' : 'Investigation finding'} added to ${old.title}` }) }
}

export function resolveIssue(state, id, summary, close = false) {
  const issue = state.issues.find(item => item.id === id)
  if (!issue) throw new Error('Issue not found.')
  requireValue(summary, 'Resolution summary')
  if (issue.status === 'Closed') throw new Error('A closed issue cannot be changed.')
  const status = close ? 'Closed' : 'Resolved'
  return { ...state, issues: state.issues.map(item => item.id === id ? { ...item, status, resolutionSummary: summary.trim(), resolvedAt: stamp() } : item), activity: appendActivity(state, { type: close ? 'Issue closed' : 'Issue resolved', recordType: 'issue', recordId: id, projectId: issue.projectId, description: `${issue.title}: ${summary.trim()}` }) }
}

function assessmentValues(state, old, values) {
  const probability = Number(values.probability ?? old?.probability)
  const impact = Number(values.impact ?? old?.impact)
  if (!Number.isInteger(probability) || probability < 1 || probability > 5) throw new Error('Probability must be from 1 to 5.')
  if (!Number.isInteger(impact) || impact < 1 || impact > 5) throw new Error('Impact must be from 1 to 5.')
  const projectId = values.projectId ?? old?.projectId
  validProject(state, projectId)
  const identifiedDate = values.identifiedDate ?? old?.identifiedDate
  const reviewDate = values.reviewDate ?? old?.reviewDate
  requireValue(identifiedDate, 'Identified date')
  requireValue(reviewDate, 'Review date')
  validateDates(identifiedDate, reviewDate, 'Review date')
  const ownerId = values.ownerId ?? old?.ownerId
  const owner = validWorker(state, ownerId, 'Risk owner')
  const score = probability * impact
  return { ...old, ...values, projectId, probability, impact, score, severity: riskSeverity(score), ownerId, owner: owner.name, identifiedDate, reviewDate }
}

export function createRisk(state, values) {
  for (const [key, label] of Object.entries({ title: 'Risk title', description: 'Description', category: 'Category' })) requireValue(values[key], label)
  const risk = assessmentValues(state, null, values)
  requireValue(risk.title, 'Risk title')
  requireValue(risk.description, 'Description')
  risk.id = newId(state.risks, 'RSK-')
  risk.title = risk.title.trim()
  risk.description = risk.description.trim()
  risk.status = 'Identified'
  risk.consequences = values.consequences || ''
  risk.responseStrategy = values.responseStrategy || 'Reduce'
  risk.mitigationPlanIds = []
  return { ...state, risks: [risk, ...state.risks], activity: appendActivity(state, { type: 'Risk identified', recordType: 'risk', recordId: risk.id, projectId: risk.projectId, description: `${risk.title} assessed at ${risk.score} (${risk.severity})` }) }
}

export function updateRisk(state, id, values) {
  const old = state.risks.find(item => item.id === id)
  if (!old) throw new Error('Risk not found.')
  const risk = assessmentValues(state, old, values)
  requireValue(risk.title, 'Risk title')
  requireValue(risk.description, 'Description')
  risk.title = risk.title.trim()
  risk.description = risk.description.trim()
  risk.updatedAt = stamp()
  const ownerChanged = risk.ownerId !== old.ownerId
  return { ...state, risks: state.risks.map(item => item.id === id ? risk : item), activity: appendActivity(state, { type: ownerChanged ? 'Risk owner changed' : 'Risk assessment updated', recordType: 'risk', recordId: id, projectId: risk.projectId, description: ownerChanged ? `${risk.title} reassigned to ${risk.owner}` : `${risk.title} reassessed at ${risk.probability} × ${risk.impact} = ${risk.score} (${risk.severity})` }) }
}

export function addRiskComment(state, id, text) {
  const risk = state.risks.find(item => item.id === id)
  if (!risk) throw new Error('Risk not found.')
  requireValue(text, 'Comment')
  const comment = { id: `risk-comment-${Date.now()}`, author: 'Alex Kumar', text: text.trim(), date: stamp() }
  return { ...state, risks: state.risks.map(item => item.id === id ? { ...item, comments: [...(item.comments || []), comment] } : item), activity: appendActivity(state, { type: 'Comment added', recordType: 'risk', recordId: id, projectId: risk.projectId, description: `Comment added to ${risk.title}` }) }
}

export function updateRiskStatus(state, id, status) {
  const risk = state.risks.find(item => item.id === id)
  if (!risk) throw new Error('Risk not found.')
  if (!validStatuses.includes(status)) throw new Error('Choose a valid risk status.')
  if (risk.status === status) return state
  const updated = { ...risk, status, updatedAt: stamp() }
  return { ...state, risks: state.risks.map(item => item.id === id ? updated : item), activity: appendActivity(state, { type: 'Risk status changed', recordType: 'risk', recordId: id, projectId: risk.projectId, description: `${risk.title} moved to ${status}` }) }
}

export function createMitigationPlan(state, values) {
  for (const [key, label] of Object.entries({ title: 'Plan title', relatedId: 'Related issue or risk', projectId: 'Project', ownerId: 'Plan owner', startDate: 'Start date', targetDate: 'Target completion date' })) requireValue(values[key], label)
  validProject(state, values.projectId)
  validateDates(values.startDate, values.targetDate, 'Target completion date')
  if (!['issue', 'risk'].includes(values.relatedType)) throw new Error('Choose an issue or risk relationship type.')
  const related = values.relatedType === 'issue' ? state.issues.find(item => item.id === values.relatedId) : state.risks.find(item => item.id === values.relatedId)
  if (!related) throw new Error('Choose an existing issue or risk.')
  if (related.projectId !== values.projectId) throw new Error('The selected record and plan must belong to the same project.')
  const owner = validWorker(state, values.ownerId, 'Plan owner')
  const plan = { ...values, id: newId(state.plans, 'MIT-'), title: values.title.trim(), owner: owner.name, status: 'Planned', actions: [] }
  return { ...state, plans: [plan, ...state.plans], risks: values.relatedType === 'risk' ? state.risks.map(item => item.id === values.relatedId ? { ...item, mitigationPlanIds: [...new Set([...item.mitigationPlanIds, plan.id])] } : item) : state.risks, activity: appendActivity(state, { type: 'Mitigation plan created', recordType: values.relatedType, recordId: values.relatedId, projectId: plan.projectId, description: `${plan.title} created` }) }
}

export function updatePlan(state, id, values) {
  const old = state.plans.find(item => item.id === id)
  if (!old) throw new Error('Mitigation plan not found.')
  const plan = { ...old, ...values, title: String(values.title ?? old.title).trim() }
  for (const [key, label] of [['title', 'Plan title'], ['relatedId', 'Related issue or risk'], ['projectId', 'Project'], ['ownerId', 'Plan owner'], ['startDate', 'Start date'], ['targetDate', 'Target completion date']]) requireValue(plan[key], label)
  validProject(state, plan.projectId)
  validateDates(plan.startDate, plan.targetDate, 'Target completion date')
  if (!['issue', 'risk'].includes(plan.relatedType)) throw new Error('Choose an issue or risk relationship type.')
  const related = plan.relatedType === 'issue' ? state.issues.find(item => item.id === plan.relatedId) : state.risks.find(item => item.id === plan.relatedId)
  if (!related || related.projectId !== plan.projectId) throw new Error('Choose a related record from the selected project.')
  plan.owner = validWorker(state, plan.ownerId, 'Plan owner').name
  const risks = state.risks.map(risk => {
    const ids = risk.mitigationPlanIds.filter(planId => planId !== id)
    if (plan.relatedType === 'risk' && risk.id === plan.relatedId) ids.push(id)
    return { ...risk, mitigationPlanIds: ids }
  })
  return { ...state, plans: state.plans.map(item => item.id === id ? plan : item), risks, activity: appendActivity(state, { type: 'Mitigation plan updated', recordType: plan.relatedType, recordId: plan.relatedId, projectId: plan.projectId, description: `${plan.title} updated` }) }
}

function actionAssignee(state, name) {
  requireValue(name, 'Assigned person')
  const worker = state.workers.find(item => item.name === name)
  if (!worker && name !== 'Alex Kumar') throw new Error('Choose a person from the workforce list.')
  return worker?.name || 'Alex Kumar'
}

export function addMitigationAction(state, id, values) {
  const plan = state.plans.find(item => item.id === id)
  if (!plan) throw new Error('Mitigation plan not found.')
  requireValue(values.title, 'Action title')
  requireValue(values.dueDate, 'Due date')
  validateDates(plan.startDate, values.dueDate, 'Action due date')
  const assignedTo = actionAssignee(state, values.assignedTo)
  const allActions = state.plans.flatMap(item => item.actions)
  const action = { id: newId(allActions, 'ACT-'), title: values.title.trim(), description: values.description?.trim() || '', assignedTo, dueDate: values.dueDate, status: 'Not Started', progress: 0, comments: [] }
  const updatedPlan = { ...plan, actions: [...plan.actions, action], status: plan.status === 'Completed' ? 'In Progress' : plan.status }
  return { ...state, plans: state.plans.map(item => item.id === id ? updatedPlan : item), activity: appendActivity(state, { type: 'Mitigation action added', recordType: plan.relatedType, recordId: plan.relatedId, projectId: plan.projectId, description: `${action.title} added to ${plan.title} · assigned to ${action.assignedTo} · due ${action.dueDate}` }) }
}

export function updateMitigationAction(state, planId, actionId, values) {
  const plan = state.plans.find(item => item.id === planId)
  if (!plan) throw new Error('Mitigation plan not found.')
  const old = plan.actions.find(item => item.id === actionId)
  if (!old) throw new Error('Mitigation action not found.')
  let status = values.status ?? old.status
  let progress = Number(values.progress ?? old.progress)
  if (!validActionStatuses.includes(status)) throw new Error('Choose a valid action status.')
  if (!Number.isFinite(progress)) throw new Error('Action progress must be a number from 0 to 100.')
  progress = Math.min(100, Math.max(0, progress))
  if (values.status === 'Not Started') progress = 0
  if (values.status === 'Completed' || progress >= 100) { status = 'Completed'; progress = 100 }
  else if (values.status === 'In Progress' && old.status === 'Completed') { progress = 0 }
  else if (values.progress !== undefined) status = progress === 0 ? 'Not Started' : 'In Progress'
  if (values.dueDate !== undefined) {
    requireValue(values.dueDate, 'Due date')
    validateDates(plan.startDate, values.dueDate, 'Action due date')
  }
  const assignedTo = values.assignedTo !== undefined ? actionAssignee(state, values.assignedTo) : old.assignedTo
  const action = { ...old, ...values, assignedTo, status, progress, title: String(values.title ?? old.title).trim() }
  requireValue(action.title, 'Action title')
  const actions = plan.actions.map(item => item.id === actionId ? action : item)
  const allComplete = actions.length > 0 && actions.every(item => item.status === 'Completed')
  const hasStarted = actions.some(item => item.status !== 'Not Started')
  const planStatus = allComplete ? 'Completed' : hasStarted ? 'In Progress' : plan.status === 'Completed' ? 'In Progress' : plan.status
  const updatedPlan = { ...plan, actions, status: planStatus }
  const changed = []
  if (old.title !== action.title) changed.push('title updated')
  if (old.assignedTo !== action.assignedTo) changed.push(`reassigned to ${action.assignedTo}`)
  if (old.dueDate !== action.dueDate) changed.push(`due date changed to ${action.dueDate}`)
  if (old.status !== action.status || old.progress !== action.progress) changed.push(`updated to ${action.status} (${action.progress}%)`)
  if (!changed.length) return state
  const completed = action.status === 'Completed' && old.status !== 'Completed'
  const description = `${action.title} ${changed.join(' · ')}${planStatus === 'Completed' && plan.status !== 'Completed' ? ` · ${plan.title} completed` : ''}`
  return { ...state, plans: state.plans.map(item => item.id === planId ? updatedPlan : item), activity: appendActivity(state, { type: completed ? 'Mitigation action completed' : 'Mitigation action updated', recordType: plan.relatedType, recordId: plan.relatedId, projectId: plan.projectId, description }) }
}
