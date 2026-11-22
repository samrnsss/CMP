import { Link } from 'react-router-dom'
import useWorkforce from '../../../workforce/hooks/useWorkforce'
import { useInventory } from '../../../inventory/hooks/useInventory'
import useEquipment from '../../../equipment/hooks/useEquipment'
import { inventoryStockRows } from '../../../../services/mock/inventoryService'
import { CalendarClock } from 'lucide-react'
import { getProjectWorkspace } from '../../../../services/mock/projectsService'
import useTasks from '../../../tasks/hooks/useTasks'
import { formatProjectDate } from '../../projectFormatters'
import ProjectDataTable from '../ProjectDataTable'
import { ProjectStatusBadge } from '../ProjectUI'
import WorkspacePanel from '../WorkspacePanel'
import './ProjectTabs.css'

function TasksTab({ tasks }) {
  const rows = tasks.map(task => ({ ...task, start:formatProjectDate(task.startDate), due:formatProjectDate(task.dueDate) }))
  const nextDue = [...tasks].filter(task => task.status !== 'Completed').sort((a,b) => a.dueDate.localeCompare(b.dueDate))[0]
  return <div className="workspace-page-grid"><WorkspacePanel title="Project Tasks" description="Work packages assigned to this project" action={<span className="workspace-count-tag">{rows.length} tasks</span>}><ProjectDataTable columns={[{ key:'name', label:'TASK' },{ key:'assignee', label:'ASSIGNEE' },{ key:'priority', label:'PRIORITY' },{ key:'start', label:'START DATE' },{ key:'due', label:'DUE DATE' },{ key:'status', label:'STATUS', status:true }]} rows={rows}/></WorkspacePanel><div className="workspace-split"><WorkspacePanel title="Task Status" description="Current work package distribution"><div className="workspace-status-summary"><ProjectStatusBadge status="In Progress"/><strong>{tasks.filter(task => task.status === 'In Progress').length}</strong><span>In progress</span></div><div className="workspace-status-summary"><ProjectStatusBadge status="Not Started"/><strong>{tasks.filter(task => task.status === 'Not Started').length}</strong><span>Not started</span></div><div className="workspace-status-summary"><ProjectStatusBadge status="Blocked"/><strong>{tasks.filter(task => task.status === 'Blocked').length}</strong><span>Blocked</span></div><div className="workspace-status-summary"><ProjectStatusBadge status="Completed"/><strong>{tasks.filter(task => task.status === 'Completed').length}</strong><span>Completed</span></div></WorkspacePanel><WorkspacePanel title="Next Due" description="Upcoming task deadline"><div className="workspace-callout"><CalendarClock size={18}/><span>{nextDue?.name || 'No tasks currently scheduled'}{nextDue && ` · ${formatProjectDate(nextDue.dueDate)}`}</span></div></WorkspacePanel></div></div>
}

function ScheduleTab({ data, project }) {
  return <div className="workspace-page-grid"><div className="workspace-stat-grid"><article className="workspace-stat"><span>Planned start</span><strong className="workspace-date-stat">{formatProjectDate(project.startDate)}</strong><small>Project mobilisation</small></article><article className="workspace-stat"><span>Target completion</span><strong className="workspace-date-stat">{formatProjectDate(project.expectedCompletion)}</strong><small>Current approved baseline</small></article><article className="workspace-stat"><span>Next milestone</span><strong className="workspace-date-stat">{data.milestones[0] ? formatProjectDate(data.milestones[0].date) : 'Not set'}</strong><small>{data.milestones[0]?.name || 'Add a milestone to plan'}</small></article></div><WorkspacePanel title="Milestone Schedule" description="Key sequencing and completion dates"><div className="schedule-milestone-list">{data.milestones.map((item, index) => <article className="schedule-milestone" key={item.name}><span className="schedule-milestone-index">{String(index + 1).padStart(2, '0')}</span><div><strong>{item.name}</strong><small>{formatProjectDate(item.date)}</small></div><ProjectStatusBadge status={item.status}/></article>)}</div></WorkspacePanel></div>
}

function WorkforceTab({ project }) {
  const { workers, shifts } = useWorkforce()
  const rows = workers.filter(worker => worker.assignedProjectId === project.id).map(worker => ({
    ...worker,
    name: <Link to={`/workforce/workers/${worker.id}`}>{worker.name}</Link>,
    shift: shifts.filter(shift => shift.projectId === project.id && shift.workerIds.includes(worker.id)).map(shift => shift.name).join(', ') || '—',
  }))
  return <WorkspacePanel title="Project Workforce" description="Employees assigned to this project" action={<span className="workspace-count-tag">{rows.length} assigned</span>}>
    <ProjectDataTable rows={rows} columns={[
      { key:'name', label:'EMPLOYEE' }, { key:'trade', label:'TRADE' }, { key:'designation', label:'DESIGNATION' },
      { key:'shift', label:'SHIFT' }, { key:'employmentStatus', label:'EMPLOYMENT STATUS', status:true },
    ]} emptyMessage="No employees are assigned to this project."/>
  </WorkspacePanel>
}

function MaterialsTab({ project }) {
  const inventory = useInventory()
  const stock = inventoryStockRows(inventory).filter(row => row.projectId === project.id)
  const requests = inventory.requests.filter(row => row.projectId === project.id).map(request => ({
    ...request,
    required: formatProjectDate(request.requiredDate),
    materials: request.lines.map(line => inventory.materials.find(item => item.id === line.materialId)?.name || line.materialId).join(', '),
  }))
  return <div className="workspace-page-grid">
    <WorkspacePanel title="Project Stock" description="Available and reserved inventory by storage location">
      <ProjectDataTable rows={stock} columns={[
        { key:'material', label:'MATERIAL' }, { key:'location', label:'LOCATION' }, { key:'unit', label:'UNIT' },
        { key:'available', label:'AVAILABLE' }, { key:'reserved', label:'RESERVED' }, { key:'status', label:'STATUS', status:true },
      ]} emptyMessage="No inventory stock is recorded for this project."/>
    </WorkspacePanel>
    <WorkspacePanel title="Material Requests" description="Recorded requests for this project">
      <ProjectDataTable rows={requests} columns={[
        { key:'id', label:'REQUEST' }, { key:'materials', label:'MATERIALS' }, { key:'requester', label:'REQUESTER' },
        { key:'required', label:'REQUIRED DATE' }, { key:'status', label:'STATUS', status:true },
      ]} emptyMessage="No material requests are recorded for this project."/>
    </WorkspacePanel>
  </div>
}

function EquipmentTab({ project }) {
  const { equipment, allocations } = useEquipment()
  const { workers } = useWorkforce()
  const rows = allocations.filter(row => row.projectId === project.id).map(allocation => {
    const unit = equipment.find(item => item.id === allocation.equipmentId)
    return {
      ...allocation,
      unit: unit ? <Link to={`/resources/equipment/${unit.id}`}>{unit.name}</Link> : allocation.equipmentId,
      operator: workers.find(worker => worker.id === allocation.operatorId)?.name || allocation.operatorId || '—',
      start: formatProjectDate(allocation.startDate),
      end: formatProjectDate(allocation.expectedReturnDate),
      availability: unit?.status || '—',
    }
  })
  return <WorkspacePanel title="Equipment & Plant" description="Project allocations and current fleet status">
    <ProjectDataTable rows={rows} columns={[
      { key:'unit', label:'EQUIPMENT' }, { key:'operator', label:'OPERATOR' }, { key:'shift', label:'SHIFT' },
      { key:'start', label:'START' }, { key:'end', label:'EXPECTED RETURN' },
      { key:'status', label:'ALLOCATION STATUS', status:true }, { key:'availability', label:'EQUIPMENT STATUS', status:true },
    ]} emptyMessage="No equipment allocations are recorded for this project."/>
  </WorkspacePanel>
}

export default function ProjectOperationsTab({ tab, project }) {
  const { tasks } = useTasks()
  if (tab === 'tasks') return <TasksTab tasks={tasks.filter(task => task.projectId === project.id)}/>
  if (tab === 'schedule') return <ScheduleTab data={getProjectWorkspace(project)} project={project}/>
  if (tab === 'workforce') return <WorkforceTab project={project}/>
  if (tab === 'materials') return <MaterialsTab project={project}/>
  return <EquipmentTab project={project}/>
}
