import { useMemo, useSyncExternalStore } from 'react'
import { initialSuppliers } from '../../../data/inventory'
import { projectTotals } from '../../../services/mock/financeService'
import { inventorySummary } from '../../../services/mock/inventoryService'
import { getSharedProcurementState, subscribeToSharedProcurementState } from '../../../services/mock/procurementService'
import useEquipment from '../../equipment/hooks/useEquipment'
import useFinance from '../../finance/hooks/useFinance'
import { useInventory } from '../../inventory/hooks/useInventory'
import { useIssuesRisks } from '../../issues-risks/useIssuesRisks'
import useProjects from '../../projects/hooks/useProjects'
import useTasks from '../../tasks/hooks/useTasks'
import useWorkforce from '../../workforce/hooks/useWorkforce'

const activeProjectStatuses = new Set(['In Progress', 'Near Completion', 'Delayed'])
const openIssueStatuses = new Set(['Open', 'Under Investigation', 'Assigned', 'In Progress', 'Pending External Action'])
const activeRiskStatuses = new Set(['Identified', 'Under Assessment', 'Active', 'Mitigation in Progress', 'Monitoring', 'Occurred'])
const activeOrderStatuses = new Set(['Approved', 'Sent', 'Partially Received'])
const deliveryOrderStatuses = new Set(['Sent', 'Partially Received', 'Completed'])
const severityRank = { Critical: 4, High: 3, Moderate: 2, Medium: 2, Low: 1 }
const procurementSnapshot = () => getSharedProcurementState(initialSuppliers)
const percent = (part, total) => total > 0 ? Math.round(part / total * 100) : 0

export default function useDashboardData() {
  const { projects } = useProjects()
  const { tasks } = useTasks()
  const workforce = useWorkforce()
  const inventory = useInventory()
  const equipment = useEquipment()
  const finance = useFinance()
  const issuesRisks = useIssuesRisks()
  const procurement = useSyncExternalStore(subscribeToSharedProcurementState, procurementSnapshot)

  return useMemo(() => {
    const activeProjects = projects.filter(project => activeProjectStatuses.has(project.status))
    const completedProjects = projects.filter(project => project.status === 'Completed')
    const progressValues = projects.map(project => Number(project.progress)).filter(Number.isFinite)
    const overallProgress = progressValues.length ? progressValues.reduce((sum, value) => sum + value, 0) / progressValues.length : 0
    const completedTasks = tasks.filter(task => task.status === 'Completed').length
    const financeTotals = projectTotals(finance)
    const budgetUtilisation = financeTotals.budget ? financeTotals.actual / financeTotals.budget * 100 : 0

    const activeWorkers = workforce.workers.filter(worker => worker.employmentStatus === 'Active')
    const assignedWorkers = activeWorkers.filter(worker => worker.assignedProjectId)
    const availableWorkers = activeWorkers.length - assignedWorkers.length

    const serviceableEquipment = equipment.equipment.filter(item => item.status !== 'Retired')
    const activeEquipmentIds = new Set(equipment.allocations.filter(allocation => allocation.status === 'Active').map(allocation => allocation.equipmentId))
    const allocatedEquipment = serviceableEquipment.filter(item => activeEquipmentIds.has(item.id)).length
    const maintenanceEquipment = equipment.equipment.filter(item => item.status === 'Under Maintenance').length

    const stock = inventorySummary(inventory)
    const materialsNeedingAttention = stock.lowStock + stock.outOfStock
    const healthyMaterials = Math.max(0, stock.totalMaterials - materialsNeedingAttention)

    const pendingApprovals = procurement.requests.filter(request => request.status === 'Pending Approval').length
      + procurement.orders.filter(order => order.status === 'Pending Approval').length
    const deliveryOrders = procurement.orders.filter(order => deliveryOrderStatuses.has(order.status))
    const orderedQuantity = deliveryOrders.reduce((sum, order) => sum + order.lines.reduce((lineSum, line) => lineSum + Number(line.quantity || 0), 0), 0)
    const receivedQuantity = deliveryOrders.reduce((sum, order) => sum + order.lines.reduce((lineSum, line) => lineSum + Math.min(Number(line.quantity || 0), Number(line.receivedQuantity || 0)), 0), 0)
    const outstandingQuantity = procurement.orders.filter(order => activeOrderStatuses.has(order.status)).reduce((sum, order) => sum + order.lines.reduce((lineSum, line) => lineSum + Math.max(0, Number(line.quantity || 0) - Number(line.receivedQuantity || 0)), 0), 0)

    const projectName = projectId => projects.find(project => project.id === projectId)?.name || projectId
    const issueAlerts = [
      ...issuesRisks.issues.filter(issue => openIssueStatuses.has(issue.status)).map(issue => ({ id: issue.id, severity: issue.priority, title: issue.title, project: projectName(issue.projectId), detail: `${issue.status} · due ${issue.dueDate}`, date: issue.dueDate, to: '/issues-risks/issues' })),
      ...issuesRisks.risks.filter(risk => activeRiskStatuses.has(risk.status)).map(risk => ({ id: risk.id, severity: risk.severity, title: risk.title, project: projectName(risk.projectId), detail: `${risk.status} · score ${risk.score} · review ${risk.reviewDate}`, date: risk.reviewDate, to: '/issues-risks/risks' })),
    ].sort((left, right) => (severityRank[right.severity] || 0) - (severityRank[left.severity] || 0) || left.date.localeCompare(right.date)).slice(0, 3)

    return {
      kpis: [
        { label: 'Active Projects', value: String(activeProjects.length), comparison: `${completedProjects.length} completed · ${projects.length} total`, icon: 'projects', tone: 'orange', to: '/projects' },
        { label: 'Total Workforce', value: String(activeWorkers.length), comparison: `${assignedWorkers.length} assigned · ${availableWorkers} available`, icon: 'workforce', tone: 'blue', to: '/workforce' },
        { label: 'Overall Project Completion', value: `${overallProgress.toFixed(1)}%`, comparison: `${completedTasks} of ${tasks.length} tasks completed`, icon: 'completion', tone: 'green', to: '/reports' },
        { label: 'Budget Utilisation', value: `${budgetUtilisation.toFixed(1)}%`, comparison: 'actual expenditure ÷ total budget', icon: 'budget', tone: 'purple', to: '/finance' },
      ],
      resourceMetrics: [
        { label: 'Workforce deployment', value: `${assignedWorkers.length} / ${activeWorkers.length}`, detail: `${availableWorkers} active employees available`, percent: percent(assignedWorkers.length, activeWorkers.length), tone: 'orange', to: '/workforce/allocation' },
        { label: 'Equipment deployment', value: `${allocatedEquipment} / ${serviceableEquipment.length}`, detail: `${maintenanceEquipment} units under maintenance`, percent: percent(allocatedEquipment, serviceableEquipment.length), tone: 'blue', to: '/resources/allocation' },
        { label: 'Material stock health', value: `${healthyMaterials} / ${stock.totalMaterials}`, detail: `${materialsNeedingAttention} low or out of stock · ${stock.pendingRequests} requests pending`, percent: percent(healthyMaterials, stock.totalMaterials), tone: 'green', to: '/inventory' },
        { label: 'Procurement fulfilment', value: `${percent(receivedQuantity, orderedQuantity)}%`, detail: `${pendingApprovals} approvals · ${outstandingQuantity} units outstanding`, percent: percent(receivedQuantity, orderedQuantity), tone: 'purple', to: '/procurement' },
      ],
      issueAlerts,
    }
  }, [projects, tasks, workforce, inventory, equipment, finance, issuesRisks, procurement])
}
