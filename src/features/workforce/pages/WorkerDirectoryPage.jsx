import { useMemo,useState } from 'react'
import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { initialProjects } from '../../../data/projects'
import useWorkforce from '../hooks/useWorkforce'
import { filterWorkers,sortWorkers,workerAvailability } from '../../../services/mock/workforceService'
import { WorkforcePageHeader } from '../components/WorkforceUI'
import WorkerDirectoryToolbar from '../components/WorkerDirectoryToolbar'
import { WorkerCardGrid,WorkerDirectoryTable } from '../components/WorkerDirectoryViews'
import '../components/Workforce.css'

const emptyFilters={query:'',category:'',type:'',projectId:'',availability:''}
const pageSize=10

export default function WorkerDirectoryPage() {
  const {workers,leaveRequests}=useWorkforce()
  const [filters,setFilters]=useState(emptyFilters)
  const [view,setView]=useState('list')
  const [sort,setSort]=useState({key:'name',direction:'asc'})
  const [page,setPage]=useState(1)
  const directory=useMemo(()=>workers.map(worker=>({...worker,availability:workerAvailability(worker,leaveRequests)})),[workers,leaveRequests])
  const visible=useMemo(()=>sortWorkers(filterWorkers(directory,filters,leaveRequests),sort),[directory,filters,sort,leaveRequests])
  const paged=visible.slice((page-1)*pageSize,page*pageSize)
  const updateFilter=(key,value)=>{setFilters(current=>({...current,[key]:value}));setPage(1)}
  const sortBy=key=>setSort(current=>current.key===key?{key,direction:current.direction==='asc'?'desc':'asc'}:{key,direction:'asc'})
  const clear=()=>{setFilters(emptyFilters);setPage(1)}
  return <div className="workforce-page"><WorkforcePageHeader title="Workforce Directory" description="Find workers, review qualifications and manage project assignments." active="directory" actions={<Link to="/workforce/workers/new" className="workforce-primary-button"><Plus size={16}/>Add worker</Link>}/><section className="workforce-directory-panel"><header className="workforce-directory-heading"><div><h2>Worker directory</h2><p>{visible.length} of {workers.length} workers</p></div><span>{workers.filter(worker=>worker.employmentStatus==='Active').length} active</span></header><WorkerDirectoryToolbar filters={filters} onFilterChange={updateFilter} onClear={clear} view={view} onViewChange={setView} projects={initialProjects}/>{view==='list'?<WorkerDirectoryTable workers={paged} onSort={sortBy} sort={sort}/>:<div className="worker-grid-wrap"><WorkerCardGrid workers={paged}/></div>}<footer className="workforce-pagination"><span>Showing {visible.length?((page-1)*pageSize)+1:0}–{Math.min(page*pageSize,visible.length)} of {visible.length}</span><div><button type="button" disabled={page<=1} onClick={()=>setPage(value=>Math.max(1,value-1))}>Previous</button><span>Page {page} of {Math.max(1,Math.ceil(visible.length/pageSize))}</span><button type="button" disabled={page>=Math.ceil(visible.length/pageSize)} onClick={()=>setPage(value=>value+1)}>Next</button></div></footer></section></div>
}
