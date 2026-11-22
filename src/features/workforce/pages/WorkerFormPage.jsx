import { useState } from 'react'
import { Save } from 'lucide-react'
import { Link,useNavigate,useParams } from 'react-router-dom'
import { validateWorker } from '../../../services/mock/workforceService'
import useWorkforce from '../hooks/useWorkforce'
import { WorkforcePageHeader } from '../components/WorkforceUI'
import WorkerFormFields from '../components/WorkerFormFields'
import '../components/Workforce.css'

const blankWorker={name:'',dateOfBirth:'',gender:'',phone:'',email:'',address:'',category:'',trade:'',skillsText:'',experienceYears:'',type:'',joiningDate:'',assignedProjectId:'',reportingManager:'',designation:'',workLocation:'',emergencyContactName:'',emergencyContactPhone:'',certificationsText:'',notes:'',employmentStatus:'Active'}
const listFromText=value=>value.split(',').map(item=>item.trim()).filter(Boolean)

export default function WorkerFormPage() {
  const {workerId}=useParams()
  return <WorkerFormScreen key={workerId||'new'} workerId={workerId}/>
}

function WorkerFormScreen({workerId}) {
  const navigate=useNavigate()
  const {projects,workers,createWorker,updateWorker}=useWorkforce()
  const editing=Boolean(workerId)
  const worker=workers.find(item=>item.id===workerId)
  const [values,setValues]=useState(()=>worker?{...worker,skillsText:worker.skills.join(', '),certificationsText:worker.certifications.join(', '),emergencyContactName:worker.emergencyContact?.name||'',emergencyContactPhone:worker.emergencyContact?.phone||''}:blankWorker)
  const [errors,setErrors]=useState({})
  const onChange=(field,value)=>{setValues(current=>({...current,[field]:value}));setErrors(current=>({...current,[field]:undefined}))}
  const submit=event=>{
    event.preventDefault()
    const data={...values,skills:listFromText(values.skillsText),certifications:listFromText(values.certificationsText),emergencyContact:{name:values.emergencyContactName,phone:values.emergencyContactPhone}}
    const validation=validateWorker(data,workers,workerId,projects)
    setErrors(validation)
    if(Object.keys(validation).length)return
    const saved=editing?updateWorker(workerId,data):createWorker(data)
    if(saved)navigate(`/workforce/workers/${saved.id}`,{replace:true})
  }
  if(editing&&!worker)return <div className="workforce-empty-state"><h2>Worker not found</h2><p>This worker may have been removed or the link may be incorrect.</p><Link className="workforce-outline-button" to="/workforce/workers">Back to directory</Link></div>
  return <div className="workforce-page"><WorkforcePageHeader title={editing?'Edit Worker':'Add Worker'} description={editing?`Update professional and assignment details for ${worker.name}.`:'Create a worker record for your organisation.'} active="directory"/><form className="worker-form-card" onSubmit={submit} noValidate><WorkerFormFields values={values} errors={errors} onChange={onChange} editing={editing}/><footer className="worker-form-footer"><span><b>*</b> Required fields</span><div><Link className="workforce-outline-button" to={editing?`/workforce/workers/${workerId}`:'/workforce/workers'}>Cancel</Link><button className="workforce-primary-button" type="submit"><Save size={16}/>{editing?'Save changes':'Create worker'}</button></div></footer></form></div>
}
