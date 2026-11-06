import { CalendarClock, ClipboardCheck, HardHat, Package, Truck } from 'lucide-react'
import { getProjectWorkspace } from '../../../../services/mock/projectsService'
import { formatProjectDate } from '../../projectFormatters'
import ProjectDataTable from '../ProjectDataTable'
import { ProjectProgress, ProjectStatusBadge } from '../ProjectUI'
import WorkspacePanel from '../WorkspacePanel'
import './ProjectTabs.css'

function TasksTab({ data }) {
  const rows = data.tasks.map(task => ({ ...task, due:formatProjectDate(task.due) }))
  return <div className="workspace-page-grid"><WorkspacePanel title="Project Tasks" description="Work packages assigned to this project" action={<span className="workspace-count-tag">{rows.length} active tasks</span>}><ProjectDataTable columns={[{ key:'name', label:'TASK' },{ key:'assignee', label:'ASSIGNEE' },{ key:'due', label:'DUE DATE' },{ key:'status', label:'STATUS', status:true }]} rows={rows}/></WorkspacePanel><div className="workspace-split"><WorkspacePanel title="Task Status" description="Current work package distribution"><div className="workspace-status-summary"><ProjectStatusBadge status="In Progress"/><strong>{data.tasks.filter(task => task.status === 'In Progress').length}</strong><span>In progress</span></div><div className="workspace-status-summary"><ProjectStatusBadge status="Scheduled"/><strong>{data.tasks.filter(task => task.status === 'Scheduled').length}</strong><span>Scheduled</span></div><div className="workspace-status-summary"><ProjectStatusBadge status="Needs Review"/><strong>{data.tasks.filter(task => task.status === 'Needs Review').length}</strong><span>Awaiting review</span></div></WorkspacePanel><WorkspacePanel title="Next Due" description="Upcoming task deadline"><div className="workspace-callout"><CalendarClock size={18}/><span>{rows[0]?.name || 'No tasks currently scheduled'}{rows[0] && ` · ${rows[0].due}`}</span></div></WorkspacePanel></div></div>
}

function ScheduleTab({ data, project }) {
  return <div className="workspace-page-grid"><div className="workspace-stat-grid"><article className="workspace-stat"><span>Planned start</span><strong className="workspace-date-stat">{formatProjectDate(project.startDate)}</strong><small>Project mobilisation</small></article><article className="workspace-stat"><span>Target completion</span><strong className="workspace-date-stat">{formatProjectDate(project.expectedCompletion)}</strong><small>Current approved baseline</small></article><article className="workspace-stat"><span>Next milestone</span><strong className="workspace-date-stat">{data.milestones[0] ? formatProjectDate(data.milestones[0].date) : 'Not set'}</strong><small>{data.milestones[0]?.name || 'Add a milestone to plan'}</small></article></div><WorkspacePanel title="Milestone Schedule" description="Key sequencing and completion dates"><div className="schedule-milestone-list">{data.milestones.map((item, index) => <article className="schedule-milestone" key={item.name}><span className="schedule-milestone-index">{String(index + 1).padStart(2, '0')}</span><div><strong>{item.name}</strong><small>{formatProjectDate(item.date)}</small></div><ProjectStatusBadge status={item.status}/></article>)}</div></WorkspacePanel></div>
}

function WorkforceTab({ data, project }) {
  const total = data.workforce.reduce((sum, team) => sum + team.people, 0) || project.workforceCount
  return <div className="workspace-page-grid"><div className="workspace-stat-grid"><article className="workspace-stat"><span>Assigned workforce</span><strong>{total}</strong><small>Personnel across site teams</small></article><article className="workspace-stat"><span>Work groups</span><strong>{data.workforce.length}</strong><small>Active teams at this site</small></article><article className="workspace-stat"><span>Primary shift</span><strong className="workspace-date-stat">{data.workforce[0]?.shift || 'Day'}</strong><small>Site operating schedule</small></article></div><WorkspacePanel title="Workforce by Trade" description="Current team allocation" action={<HardHat size={18} color="#4B83D4"/>}><ProjectDataTable columns={[{ key:'role', label:'TRADE / TEAM' },{ key:'people', label:'PEOPLE' },{ key:'shift', label:'SHIFT' }]} rows={data.workforce}/></WorkspacePanel></div>
}

function MaterialsTab({ data }) {
  const reorderCount = data.materials.filter(item => item.status !== 'Available').length
  return <div className="workspace-page-grid"><div className="workspace-stat-grid"><article className="workspace-stat"><span>Material categories</span><strong>{data.materials.length}</strong><small>Tracked for this project</small></article><article className="workspace-stat"><span>Replenishment actions</span><strong>{reorderCount}</strong><small>Reorder or delivery follow-up</small></article><article className="workspace-stat"><span>Inventory status</span><strong className="workspace-date-stat">{reorderCount ? 'Monitor' : 'On plan'}</strong><small>Based on current materials list</small></article></div><WorkspacePanel title="Project Materials" description="Required quantities and site availability" action={<Package size={18} color="#F47721"/>}><ProjectDataTable columns={[{ key:'name', label:'MATERIAL' },{ key:'required', label:'REQUIRED' },{ key:'available', label:'AVAILABLE ON SITE' },{ key:'status', label:'STATUS', status:true }]} rows={data.materials}/></WorkspacePanel></div>
}

function EquipmentTab({ data }) {
  const average = data.equipment.length ? Math.round(data.equipment.reduce((sum, item) => sum + item.utilisation, 0) / data.equipment.length) : 0
  return <div className="workspace-page-grid"><div className="workspace-stat-grid"><article className="workspace-stat"><span>Equipment units</span><strong>{data.equipment.length}</strong><small>Assigned to this project</small></article><article className="workspace-stat"><span>Average utilisation</span><strong>{average}%</strong><small>Across listed equipment</small></article><article className="workspace-stat"><span>Service follow-ups</span><strong>{data.equipment.filter(item => item.condition !== 'Operational').length}</strong><small>Inspection or maintenance due</small></article></div><WorkspacePanel title="Equipment & Plant" description="Utilisation and service status" action={<Truck size={18} color="#4B83D4"/>}><div className="workspace-card-grid">{data.equipment.map(item => <article className="workspace-equipment-card" key={item.name}><h3>{item.name}</h3><p>{item.category} equipment</p><div className="workspace-equipment-meta"><span>Utilisation</span><strong>{item.utilisation}%</strong></div><ProjectProgress value={item.utilisation}/><span className={`equipment-condition${item.condition === 'Operational' ? ' operational' : ''}`}><ClipboardCheck size={14}/>{item.condition}</span></article>)}</div></WorkspacePanel></div>
}

export default function ProjectOperationsTab({ tab, project }) {
  const data = getProjectWorkspace(project)
  if (tab === 'tasks') return <TasksTab data={data}/>
  if (tab === 'schedule') return <ScheduleTab data={data} project={project}/>
  if (tab === 'workforce') return <WorkforceTab data={data} project={project}/>
  if (tab === 'materials') return <MaterialsTab data={data}/>
  return <EquipmentTab data={data}/>
}
