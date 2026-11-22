import { initialDailyReports, initialDprActivity, reportShifts, weatherConditions, observationCategories, observationSeverities, observationStatuses } from '../../data/dailyReports'
import { dprProjects, dprTasks, dprWorkers, dprEquipment, dprMaterials, dprIssues } from '../../data/dailyReports'

const copy = value => structuredClone(value)
const stamp = () => new Date().toISOString()
const localDate = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}
const nextId = (rows, prefix) => `${prefix}${String(Math.max(0, ...rows.map(row => Number(row.id.match(/(\d+)$/)?.[1] || 0))) + 1).padStart(4, '0')}`
const validDate = value => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false
  const date = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}
const requireValue = (value, label) => { if (!String(value ?? '').trim()) throw new Error(`${label} is required.`) }
const validNumber = (value, label, { max = Infinity } = {}) => {
  const number = Number(value)
  if (!Number.isFinite(number) || number < 0 || number > max) throw new Error(`${label} must be between 0 and ${max === Infinity ? 'a valid limit' : max}.`)
  return number
}
const projectExists = (id, projects) => projects.some(project => project.id === id)

export const createInitialDailyReportsState = () => ({ reports: copy(initialDailyReports), activity: copy(initialDprActivity) })

function appendActivity(state, report, type, description, user = 'Alex Kumar') {
  return [{ id: nextId(state.activity, 'DRA-'), type, reportId: report.id, projectId: report.projectId, user, timestamp: stamp(), description }, ...state.activity]
}

function validateReport(state, values, excludeId = '', { projects = dprProjects, tasks = dprTasks } = {}) {
  for (const [key, label] of Object.entries({ title: 'Report title', projectId: 'Project', reportingDate: 'Reporting date', shift: 'Shift', siteLocation: 'Site location', weather: 'Weather conditions', submittedBy: 'Submitted by' })) requireValue(values[key], label)
  if (!projectExists(values.projectId, projects)) throw new Error('Choose a valid project.')
  if (!validDate(values.reportingDate) || values.reportingDate > localDate()) throw new Error('Reporting date must be a valid date no later than today.')
  if (!reportShifts.includes(values.shift)) throw new Error('Choose a valid shift.')
  if (!weatherConditions.includes(values.weather)) throw new Error('Choose valid weather conditions.')
  if (values.submittedById && !dprWorkers.some(worker => worker.id === values.submittedById)) throw new Error('Choose a valid report submitter.')
  const duplicate = state.reports.find(report => report.id !== excludeId && report.projectId === values.projectId && report.reportingDate === values.reportingDate && report.shift === values.shift)
  if (duplicate) throw new Error(`A ${values.shift.toLowerCase()} report already exists for this project and date (${duplicate.id}).`)

  if (!Array.isArray(values.workProgress) || values.workProgress.length === 0) throw new Error('Add at least one work progress activity.')
  for (const entry of values.workProgress) {
    requireValue(entry.activityName, 'Activity name')
    requireValue(entry.location, 'Work location')
    requireValue(entry.unit, 'Work unit')
    requireValue(entry.assignedTeam, 'Assigned team')
    const planned = validNumber(entry.plannedQuantity, 'Planned quantity')
    const actual = validNumber(entry.actualQuantity, 'Actual completed quantity')
    if (actual > planned) throw new Error(`Actual quantity cannot exceed planned quantity for “${entry.activityName}”.`)
    if (entry.taskId && !tasks.some(task => task.id === entry.taskId && task.projectId === values.projectId)) throw new Error('Choose a related task from the selected project.')
  }

  const workforce = values.workforce || {}
  const workforceFields = ['engineers', 'supervisors', 'skilledWorkers', 'unskilledWorkers']
  const categoryTotal = workforceFields.reduce((sum, key) => sum + validNumber(workforce[key] ?? 0, key, { max: 10000 }), 0)
  if (Number(workforce.totalPresent) !== categoryTotal) throw new Error('Total workers present must equal the workforce category totals.')
  if (Number(workforce.contractors || 0) > categoryTotal) throw new Error('Contractors cannot exceed the total workforce present.')
  for (const workerId of workforce.workerIds || []) {
    const worker = dprWorkers.find(item => item.id === workerId)
    if (!worker || (worker.assignedProjectId && worker.assignedProjectId !== values.projectId)) throw new Error('Worker references must belong to the selected project.')
  }

  for (const entry of values.equipment || []) {
    const equipment = dprEquipment.find(item => item.id === entry.equipmentId)
    if (!equipment || (equipment.assignedProjectId && equipment.assignedProjectId !== values.projectId)) throw new Error('Equipment references must belong to the selected project.')
    const operating = validNumber(entry.operatingHours, 'Operating hours', { max: 24 })
    const downtime = validNumber(entry.downtimeHours, 'Downtime hours', { max: 24 })
    if (operating + downtime > 24) throw new Error('Operating and downtime hours cannot exceed 24 hours per day.')
  }
  for (const entry of values.materialConsumption || []) {
    if (!dprMaterials.some(material => material.id === entry.materialId)) throw new Error('Choose a valid material.')
    validNumber(entry.quantity, 'Material quantity')
    requireValue(entry.unit, 'Material unit')
  }
  for (const delay of values.delays || []) {
    requireValue(delay.description, 'Delay description')
    validNumber(delay.durationHours, 'Delay duration', { max: 24 })
    if (!['Weather', 'Material shortage', 'Equipment breakdown', 'Workforce shortage', 'Design clarification', 'Inspection delay', 'Site access', 'Other'].includes(delay.category)) throw new Error('Choose a valid delay category.')
  }
  for (const observation of values.observations || []) {
    requireValue(observation.description, 'Observation description')
    if (!observationCategories.includes(observation.category) || !observationSeverities.includes(observation.severity) || !observationStatuses.includes(observation.status)) throw new Error('Choose valid observation category, severity and status values.')
    if (!validDate(observation.dueDate)) throw new Error('Observation due date must be valid.')
    if (observation.linkedIssueId && !dprIssues.some(issue => issue.id === observation.linkedIssueId && issue.projectId === values.projectId)) throw new Error('Choose an existing issue from the selected project.')
  }
  for (const attachment of values.attachments || []) {
    requireValue(attachment.name, 'Attachment filename')
    validNumber(attachment.size, 'Attachment size')
    requireValue(attachment.type || 'application/octet-stream', 'Attachment type')
  }
  if (values.temperatureC !== '' && values.temperatureC !== null && values.temperatureC !== undefined) validNumber(values.temperatureC, 'Temperature', { max: 70 })
}

function normalizeRows(values, old) {
  const idFor = (row, prefix, index) => row.id || old?.[index]?.id || `${prefix}${Date.now()}-${index}`
  return {
    ...values,
    temperatureC: values.temperatureC === '' ? null : Number(values.temperatureC),
    workProgress: values.workProgress.map((entry, index) => {
      const plannedQuantity = Number(entry.plannedQuantity)
      const actualQuantity = Number(entry.actualQuantity)
      const calculated = plannedQuantity ? Math.round(actualQuantity / plannedQuantity * 100) : 0
      return { ...entry, id: idFor(entry, 'WPR-', index), plannedQuantity, actualQuantity, completionPercentage: calculated }
    }),
    workforce: { ...values.workforce, totalPresent: Number(values.workforce.totalPresent), engineers: Number(values.workforce.engineers), supervisors: Number(values.workforce.supervisors), skilledWorkers: Number(values.workforce.skilledWorkers), unskilledWorkers: Number(values.workforce.unskilledWorkers), contractors: Number(values.workforce.contractors), workerIds: [...new Set(values.workforce.workerIds || [])] },
    equipment: (values.equipment || []).map((entry, index) => ({ ...entry, id: idFor(entry, 'DPE-', index), operatingHours: Number(entry.operatingHours), downtimeHours: Number(entry.downtimeHours) })),
    materialConsumption: (values.materialConsumption || []).map((entry, index) => ({ ...entry, id: idFor(entry, 'DPM-', index), quantity: Number(entry.quantity) })),
    delays: (values.delays || []).map((entry, index) => ({ ...entry, id: idFor(entry, 'DLY-', index), durationHours: Number(entry.durationHours) })),
    observations: (values.observations || []).map((entry, index) => ({ ...entry, id: idFor(entry, 'OBS-', index), reportedBy: values.submittedBy })),
    attachments: (values.attachments || []).map((entry, index) => ({ ...entry, id: idFor(entry, 'ATT-', index) })),
  }
}

export function createDailyReport(state, values, references) {
  validateReport(state, values, '', references)
  const timestamp = stamp()
  const report = { ...normalizeRows(values), id: nextId(state.reports, 'DPR-2026-'), status: 'Draft', createdAt: timestamp, updatedAt: timestamp, submittedAt: '', approvalHistory: [] }
  let activity = appendActivity(state, report, 'Report created', `${report.title} created`, report.submittedBy)
  for (const observation of report.observations) activity = appendActivity({ ...state, activity }, report, 'Observation recorded', `${observation.id} recorded: ${observation.description}`, report.submittedBy)
  for (const attachment of report.attachments) activity = appendActivity({ ...state, activity }, report, 'Attachment added', `${attachment.name} attached to ${report.id}`, report.submittedBy)
  return { ...state, reports: [report, ...state.reports], activity }
}

export function updateDailyReport(state, id, values, references) {
  const old = state.reports.find(report => report.id === id)
  if (!old) throw new Error('Daily report not found.')
  if (!['Draft', 'Revision Required'].includes(old.status)) throw new Error('Only draft or revision-requested reports can be edited. Submit another revision after changes.')
  validateReport(state, values, id, references)
  const timestamp = stamp()
  const report = { ...old, ...normalizeRows(values, old), updatedAt: timestamp }
  let activity = appendActivity(state, report, 'Report edited', `${report.id} updated`, report.submittedBy)
  const oldObservations = new Set(old.observations.map(item => item.id))
  const removedObservations = old.observations.filter(item => !report.observations.some(next => next.id === item.id))
  for (const observation of report.observations.filter(item => !oldObservations.has(item.id))) activity = appendActivity({ ...state, activity }, report, 'Observation recorded', `${observation.id} recorded: ${observation.description}`, report.submittedBy)
  for (const observation of removedObservations) activity = appendActivity({ ...state, activity }, report, 'Observation removed', `${observation.id} removed from ${report.id}`, report.submittedBy)
  for (const attachment of report.attachments.filter(item => !old.attachments.some(previous => previous.name === item.name && previous.size === item.size))) activity = appendActivity({ ...state, activity }, report, 'Attachment added', `${attachment.name} attached to ${report.id}`, report.submittedBy)
  for (const attachment of old.attachments.filter(item => !report.attachments.some(next => next.name === item.name && next.size === item.size))) activity = appendActivity({ ...state, activity }, report, 'Attachment removed', `${attachment.name} removed from ${report.id}`, report.submittedBy)
  return { ...state, reports: state.reports.map(item => item.id === id ? report : item), activity }
}

export function submitDailyReport(state, id, references) {
  const old = state.reports.find(report => report.id === id)
  if (!old) throw new Error('Daily report not found.')
  if (!['Draft', 'Revision Required'].includes(old.status)) throw new Error('Only draft or revision-requested reports can be submitted.')
  validateReport(state, old, id, references)
  const timestamp = stamp()
  const report = { ...old, status: 'Submitted', submittedAt: timestamp, updatedAt: timestamp, approvalHistory: [...old.approvalHistory, { id: nextId(old.approvalHistory, 'APR-'), decision: 'Submitted', reviewer: '', comments: '', timestamp }] }
  return { ...state, reports: state.reports.map(item => item.id === id ? report : item), activity: appendActivity(state, report, 'Report submitted', `${report.id} submitted for review`, report.submittedBy) }
}

export function startReportReview(state, id, reviewer = 'Alex Kumar') {
  const old = state.reports.find(report => report.id === id)
  if (!old) throw new Error('Daily report not found.')
  if (old.status !== 'Submitted') throw new Error('Only submitted reports can enter review.')
  const timestamp = stamp()
  const report = { ...old, status: 'Under Review', updatedAt: timestamp, approvalHistory: [...old.approvalHistory, { id: nextId(old.approvalHistory, 'APR-'), decision: 'Review started', reviewer, comments: '', timestamp }] }
  return { ...state, reports: state.reports.map(item => item.id === id ? report : item), activity: appendActivity(state, report, 'Review started', `${report.id} review started`, reviewer) }
}

export function decideReport(state, id, decision, comments, reviewer = 'Alex Kumar') {
  const old = state.reports.find(report => report.id === id)
  if (!old) throw new Error('Daily report not found.')
  if (!['Submitted', 'Under Review'].includes(old.status)) throw new Error('Only submitted or in-review reports can receive a decision.')
  if (!['Approved', 'Revision Required', 'Rejected'].includes(decision)) throw new Error('Choose a valid review decision.')
  if (['Revision Required', 'Rejected'].includes(decision)) requireValue(comments, decision === 'Rejected' ? 'Rejection reason' : 'Revision comments')
  const timestamp = stamp()
  const report = { ...old, status: decision, updatedAt: timestamp, approvalHistory: [...old.approvalHistory, { id: nextId(old.approvalHistory, 'APR-'), decision, reviewer, comments: String(comments || '').trim(), timestamp }] }
  const activityType = decision === 'Approved' ? 'Report approved' : decision === 'Rejected' ? 'Report rejected' : 'Revision requested'
  return { ...state, reports: state.reports.map(item => item.id === id ? report : item), activity: appendActivity(state, report, activityType, `${report.id} ${decision.toLowerCase()}${comments ? ` · ${comments.trim()}` : ''}`, reviewer) }
}

export function addReportReviewComment(state, id, comments, reviewer = 'Alex Kumar') {
  const old = state.reports.find(report => report.id === id)
  if (!old) throw new Error('Daily report not found.')
  if (!['Submitted', 'Under Review'].includes(old.status)) throw new Error('Comments can only be added while a report is under review.')
  requireValue(comments, 'Review comment')
  const timestamp = stamp()
  const report = { ...old, updatedAt:timestamp, approvalHistory:[...old.approvalHistory,{id:nextId(old.approvalHistory,'APR-'),decision:'Reviewer comment',reviewer,comments:String(comments).trim(),timestamp}] }
  return { ...state, reports:state.reports.map(item=>item.id===id?report:item), activity:appendActivity(state,report,'Review comment added',`${report.id} review comment: ${String(comments).trim()}`,reviewer) }
}

export function updateObservation(state, reportId, observationId, values) {
  const report = state.reports.find(item => item.id === reportId)
  if (!report) throw new Error('Report not found.')
  const old = report.observations.find(item => item.id === observationId)
  if (!old) throw new Error('Observation not found.')
  const status = values.status ?? old.status
  if (!observationStatuses.includes(status)) throw new Error('Choose a valid observation status.')
  const assignedTo = String(values.assignedTo ?? old.assignedTo).trim()
  if (assignedTo && !dprWorkers.some(worker => worker.name === assignedTo)) throw new Error('Choose an existing workforce member.')
  const dueDate = values.dueDate ?? old.dueDate
  if (!validDate(dueDate)) throw new Error('Observation due date must be valid.')
  const observation = { ...old, ...values, assignedTo, dueDate, status, updatedAt: stamp() }
  const updatedReport = { ...report, observations: report.observations.map(item => item.id === observationId ? observation : item), updatedAt: stamp() }
  return { ...state, reports: state.reports.map(item => item.id === reportId ? updatedReport : item), activity: appendActivity(state, updatedReport, 'Observation updated', `${observation.id} ${status.toLowerCase()} · ${observation.description}`) }
}

export function linkObservationIssue(state, reportId, observationId, issueId) {
  const report = state.reports.find(item => item.id === reportId)
  if (!report) throw new Error('Report not found.')
  const issue = dprIssues.find(item => item.id === issueId && item.projectId === report.projectId)
  if (!issue) throw new Error('Choose an existing issue from the same project.')
  const old = report.observations.find(item => item.id === observationId)
  if (!old) throw new Error('Observation not found.')
  if (old.linkedIssueId === issue.id) return state
  const updatedReport = { ...report, observations: report.observations.map(item => item.id === observationId ? { ...item, linkedIssueId: issue.id, updatedAt: stamp() } : item), updatedAt: stamp() }
  return { ...state, reports: state.reports.map(item => item.id === reportId ? updatedReport : item), activity: appendActivity(state, updatedReport, 'Observation linked to issue', `${observationId} linked to ${issue.id}`) }
}

export function getDailyReportById(state, id) { return state.reports.find(report => report.id === id) || null }
