import { useMemo, useState } from 'react'
import { CalendarDays, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import useTasks from '../hooks/useTasks'
import { filterTasks, getTaskMetrics, sortTasks } from '../../../services/mock/tasksService'
import TaskKpiCards from '../components/TaskKpiCards'
import TaskOverviewInsights from '../components/TaskOverviewInsights'
import TasksToolbar from '../components/TasksToolbar'
import TaskListView from '../components/TaskListView'
import TaskBoardView from '../components/TaskBoardView'
import TaskTimelineView from '../components/TaskTimelineView'
import '../components/Tasks.css'

const initialFilters={query:'',projectId:'',status:'',priority:'',assignee:''}
const pageSize=8

export default function TasksPage() {
  const {tasks,projects,changeTaskStatus}=useTasks()
  const [filters,setFilters]=useState(initialFilters)
  const [view,setView]=useState('list')
  const [sort,setSort]=useState({key:'dueDate',direction:'asc'})
  const [page,setPage]=useState(1)
  const visible=useMemo(()=>sortTasks(filterTasks(tasks,filters),sort),[tasks,filters,sort])
  const metrics=useMemo(()=>getTaskMetrics(tasks),[tasks])
  const pagedTasks=visible.slice((page-1)*pageSize,page*pageSize)
  const updateFilter=(key,value)=>{setFilters(current=>({...current,[key]:value}));setPage(1)}
  const clearFilters=()=>{setFilters(initialFilters);setPage(1)}
  const changeSort=key=>setSort(current=>current.key===key?{key,direction:current.direction==='asc'?'desc':'asc'}:{key,direction:'asc'})
  return <div className="tasks-page"><div className="tasks-page-heading"><div><span className="tasks-eyebrow">FIELD OPERATIONS</span><h1>Tasks &amp; Scheduling</h1><p>Coordinate site work, track delivery and keep every crew aligned.</p></div><div className="tasks-heading-actions"><Link className="tasks-outline-button" to="/tasks/calendar"><CalendarDays size={16}/>Calendar</Link><Link className="tasks-primary-button" to="/tasks/new"><Plus size={17}/>Create Task</Link></div></div>
    <TaskKpiCards metrics={metrics}/><TaskOverviewInsights tasks={tasks}/>
    <section className="tasks-workspace"><div className="tasks-workspace-heading"><div><h2>Task workspace</h2><p>{visible.length} of {tasks.length} tasks</p></div></div><TasksToolbar filters={filters} onFilterChange={updateFilter} onClear={clearFilters} view={view} onViewChange={setView} projects={projects}/>
      {view==='list'&&<TaskListView tasks={pagedTasks} sort={sort} onSort={changeSort} page={page} pageSize={pageSize} onPageChange={value=>setPage(Math.min(Math.ceil(visible.length/pageSize)||1,Math.max(1,value)))} totalCount={visible.length}/>}
      {view==='board'&&<TaskBoardView tasks={visible} onStatusChange={changeTaskStatus}/>}
      {view==='timeline'&&<TaskTimelineView tasks={visible}/>}
    </section>
  </div>
}
