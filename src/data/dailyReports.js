import { initialProjects } from './projects'
import { initialTasks } from './tasks'
import { initialWorkers } from './workforce'
import { initialEquipment } from './equipment'
import { initialMaterials } from './inventory'
import { initialIssues } from './issuesRisks'

export const reportStatuses = ['Draft', 'Submitted', 'Under Review', 'Revision Required', 'Approved', 'Rejected']
export const reportShifts = ['Morning', 'General', 'Evening', 'Night']
export const weatherConditions = ['Sunny', 'Cloudy', 'Rainy', 'Windy', 'Stormy']
export const delayCategories = ['Weather', 'Material shortage', 'Equipment breakdown', 'Workforce shortage', 'Design clarification', 'Inspection delay', 'Site access', 'Other']
export const observationCategories = ['Safety', 'Quality', 'Environmental', 'Productivity', 'Site Conditions', 'Other']
export const observationSeverities = ['Critical', 'High', 'Medium', 'Low']
export const observationStatuses = ['Open', 'In Progress', 'Under Review', 'Resolved', 'Closed']
export const workUnits = ['m³', 'm²', 'm', 'tonnes', 'kg', 'No.', 'bags', 'hours', '%']

const reportsStatus = ['Approved', 'Approved', 'Submitted', 'Under Review', 'Revision Required', 'Draft', 'Approved', 'Approved', 'Submitted', 'Under Review', 'Approved', 'Revision Required', 'Draft', 'Approved', 'Submitted', 'Approved', 'Under Review', 'Approved', 'Draft', 'Submitted']
const projectWorkers = projectId => initialWorkers.filter(worker => worker.assignedProjectId === projectId && worker.employmentStatus === 'Active')
const projectTasks = projectId => initialTasks.filter(task => task.projectId === projectId)
const projectEquipment = projectId => initialEquipment.filter(item => item.assignedProjectId === projectId || !item.assignedProjectId)
const projectDate = dayOffset => {
  const date = new Date(Date.UTC(2026, 10, 6 - dayOffset))
  return date.toISOString().slice(0, 10)
}

export const initialDailyReports = Array.from({ length: 20 }, (_, index) => {
  const project = initialProjects[index % initialProjects.length]
  const reportingDate = projectDate(Math.floor(index / initialProjects.length))
  const workers = projectWorkers(project.id)
  const tasks = projectTasks(project.id)
  const taskA = tasks[index % tasks.length]
  const taskB = tasks[(index + 1) % tasks.length]
  const equipment = projectEquipment(project.id)
  const equipmentItem = equipment[index % equipment.length]
  const materials = initialMaterials.filter(material => material.status === 'Active')
  const materialA = materials[index % materials.length]
  const materialB = materials[(index + 4) % materials.length]
  const submitter = workers[index % workers.length]
  const totalPresent = 18 + index % 9
  const engineers = 2 + index % 2
  const supervisors = 2
  const skilledWorkers = Math.floor((totalPresent - engineers - supervisors) * 0.62)
  const unskilledWorkers = totalPresent - engineers - supervisors - skilledWorkers
  const status = reportsStatus[index]
  const progressA = Math.max(0, Number(taskA.progress || 0) - (index % 4) * 3)
  const progressB = Math.max(0, Number(taskB.progress || 0) - ((index + 1) % 4) * 3)
  const plannedA = 80 + index * 4
  const plannedB = 35 + index * 3
  const observations = index % 3 === 0 ? [{
    id: `OBS-${String(5001 + index).padStart(4, '0')}`,
    category: index % 2 === 0 ? 'Safety' : 'Quality',
    description: index % 2 === 0 ? 'Temporary edge protection requires an additional mid-rail before work resumes.' : 'Concrete cube sample labels need to be reconciled with the pour register.',
    severity: index % 6 === 0 ? 'High' : 'Medium', status: index % 9 === 0 ? 'Resolved' : 'Open',
    reportedBy: submitter.name, assignedTo: project.manager, dueDate: projectDate(Math.max(0, Math.floor(index / 3) - 1)), linkedIssueId: '',
  }] : []
  const delay = index % 4 === 0 ? [{
    id: `DLY-${String(6001 + index).padStart(4, '0')}`, category: index % 8 === 0 ? 'Weather' : 'Material shortage',
    description: index % 8 === 0 ? 'Intermittent rainfall interrupted exposed work and concrete delivery access.' : `${materialA.name} delivery arrived later than the agreed site slot.`,
    startTime: '10:30', durationHours: 1.5 + (index % 3), impact: 'Partial workfront disruption', responsibleParty: index % 8 === 0 ? 'Weather' : 'Supplier', correctiveAction: 'Resequence work to an available area and confirm the revised delivery window.',
  }] : []
  const approvalHistory = status === 'Draft' ? [] : [{ id: `APR-${String(7001 + index).padStart(4, '0')}`, decision: status === 'Approved' ? 'Approved' : status === 'Revision Required' ? 'Revision Required' : 'Submitted', reviewer: status === 'Approved' || status === 'Revision Required' ? project.manager : '', comments: status === 'Revision Required' ? 'Clarify the completed quantity against the inspection record.' : '', timestamp: `${reportingDate}T17:10:00.000Z` }]
  return {
    id: `DPR-2026-${String(index + 1).padStart(4, '0')}`,
    title: `${project.name} · Daily Site Report`, projectId: project.id, reportingDate,
    shift: index % 5 === 0 ? 'Evening' : 'General', siteLocation: `${project.location} · ${['Tower A','Basement Zone B','Block B','Podium'][index % 4]}`,
    weather: weatherConditions[index % weatherConditions.length], temperatureC: 26 + index % 7,
    submittedBy: submitter.name, submittedById: submitter.id, status,
    submittedAt: status === 'Draft' ? '' : `${reportingDate}T16:${String(10 + index % 45).padStart(2, '0')}:00.000Z`,
    createdAt: `${reportingDate}T08:00:00.000Z`, updatedAt: `${reportingDate}T17:10:00.000Z`,
    workProgress: [
      { id: `WPR-${String(8001 + index * 2).padStart(4, '0')}`, activityName: taskA.name, taskId: taskA.id, location: taskA.name.split('·').at(-1).trim(), plannedQuantity: plannedA, actualQuantity: Math.round(plannedA * progressA / 100), unit: 'm³', completionPercentage: progressA, assignedTeam: taskA.assignee, remarks: 'Measured against the approved daily work plan.' },
      { id: `WPR-${String(8002 + index * 2).padStart(4, '0')}`, activityName: taskB.name, taskId: taskB.id, location: taskB.name.split('·').at(-1).trim(), plannedQuantity: plannedB, actualQuantity: Math.round(plannedB * progressB / 100), unit: 'm²', completionPercentage: progressB, assignedTeam: taskB.assignee, remarks: 'Quantity checked with the site supervisor.' },
    ],
    workforce: { totalPresent, engineers, supervisors, skilledWorkers, unskilledWorkers, contractors: Math.min(totalPresent, 3 + index % 5), workerIds: workers.slice(0, Math.min(workers.length, totalPresent)).map(worker => worker.id) },
    equipment: [{ id: `DPE-${String(9001 + index).padStart(4, '0')}`, equipmentId: equipmentItem.id, operatingHours: 5 + index % 6, downtimeHours: index % 4 === 0 ? 1 : 0, remarks: index % 4 === 0 ? 'Short stop for routine inspection.' : 'Operating normally during the shift.' }],
    materialConsumption: [
      { id: `DPM-${String(10001 + index * 2).padStart(4, '0')}`, materialId: materialA.id, quantity: 12 + index % 18, unit: materialA.unit, remarks: 'Issued to the active workfront.' },
      { id: `DPM-${String(10002 + index * 2).padStart(4, '0')}`, materialId: materialB.id, quantity: 5 + index % 12, unit: materialB.unit, remarks: 'Consumption confirmed by the storekeeper.' },
    ],
    delays: delay, observations,
    attachments: index % 4 === 0 ? [{ id: `ATT-${String(11001 + index).padStart(4, '0')}`, name: `site-progress-${reportingDate}.jpg`, type: 'image/jpeg', size: 2480000 }] : [],
    generalRemarks: 'Work proceeded within the planned site sequence. Access and housekeeping were maintained at shift close.',
    challenges: delay[0]?.description || '',
    nextDayPlan: `Continue ${taskA.name.toLowerCase()} and prepare the next inspection workfront.`,
    approvalHistory,
  }
})

export const initialDprActivity = initialDailyReports.flatMap((report, index) => {
  const rows = [{ id: `DRA-${String(index * 3 + 1).padStart(4, '0')}`, type: 'Report created', reportId: report.id, projectId: report.projectId, user: report.submittedBy, timestamp: report.createdAt, description: `${report.title} created` }]
  if (report.status !== 'Draft') rows.push({ id: `DRA-${String(index * 3 + 2).padStart(4, '0')}`, type: 'Report submitted', reportId: report.id, projectId: report.projectId, user: report.submittedBy, timestamp: report.submittedAt, description: `${report.id} submitted for review` })
  if (report.status === 'Approved' || report.status === 'Revision Required') rows.push({ id: `DRA-${String(index * 3 + 3).padStart(4, '0')}`, type: report.status === 'Approved' ? 'Report approved' : 'Revision requested', reportId: report.id, projectId: report.projectId, user: report.approvalHistory[0]?.reviewer || 'Alex Kumar', timestamp: report.approvalHistory[0]?.timestamp || report.updatedAt, description: `${report.id} ${report.status.toLowerCase()}` })
  return rows
}).sort((a, b) => b.timestamp.localeCompare(a.timestamp))

export const dprProjects = initialProjects
export const dprTasks = initialTasks
export const dprWorkers = initialWorkers
export const dprEquipment = initialEquipment
export const dprMaterials = initialMaterials
export const dprIssues = initialIssues
