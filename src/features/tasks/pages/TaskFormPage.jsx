import { useState } from 'react'
import { ArrowLeft, Save } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { validateTask } from '../../../services/mock/tasksService'
import useTasks from '../hooks/useTasks'
import TaskFormFields from '../components/TaskFormFields'
import '../components/Tasks.css'

const blankTask={name:'',description:'',projectId:'',category:'',assignee:'',supervisor:'',startDate:'',dueDate:'',duration:'',priority:'Medium',status:'Not Started',progress:'0',predecessorIds:[]}

export default function TaskFormPage() {
  const {taskId}=useParams()
  return <TaskFormScreen key={taskId||'new'} taskId={taskId}/>
}

function TaskFormScreen({ taskId }) {
  const navigate=useNavigate()
  const {tasks,projects,createTask,updateTask}=useTasks()
  const editing=Boolean(taskId)
  const task=tasks.find(item=>item.id===taskId)
  const [values,setValues]=useState(()=>task?{...task,duration:String(task.duration),progress:String(task.progress),predecessorIds:[...task.predecessorIds]}:blankTask)
  const [errors,setErrors]=useState({})
  const onChange=(field,value)=>setValues(current=>{
    const next={...current,[field]:value}
    if(field==='projectId')next.predecessorIds=[]
    if(field==='status'&&value==='Completed')next.progress='100'
    if(field==='status'&&value==='Not Started')next.progress='0'
    if(field==='status'&&value==='In Progress'&&Number(current.progress)===0)next.progress='1'
    return next
  })
  const submit=event=>{
    event.preventDefault()
    const validation=validateTask(values,tasks,taskId)
    setErrors(validation)
    if(Object.keys(validation).length)return
    const record=editing?updateTask(taskId,values):createTask(values)
    if(record)navigate(`/tasks/${record.id}`,{replace:true})
  }
  if(editing&&!task)return <section className="task-empty-state"><h1>Task not found</h1><p>This task may have been removed or the link may be incorrect.</p><Link className="tasks-primary-button" to="/tasks"><ArrowLeft size={16}/>Back to tasks</Link></section>
  return <div className="task-form-page"><header className="tasks-page-heading"><div><span className="tasks-eyebrow">TASK SETUP</span><h1>{editing?'Edit Task':'Create Task'}</h1><p>{editing?`Update schedule and ownership for ${task.name}.`:'Define the work, ownership and sequence for a project task.'}</p></div></header><form className="task-form-card" onSubmit={submit} noValidate><TaskFormFields values={values} errors={errors} onChange={onChange} projects={projects} allTasks={tasks} editingId={taskId}/><footer className="task-form-footer"><span><b>*</b> Required fields</span><div><Link className="tasks-outline-button" to={editing?`/tasks/${taskId}`:'/tasks'}>Cancel</Link><button type="submit" className="tasks-primary-button"><Save size={16}/>{editing?'Save Changes':'Create Task'}</button></div></footer></form></div>
}
