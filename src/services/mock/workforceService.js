import { allocationTargets, attendanceStatuses, initialAttendance, initialLeaveRequests, initialShifts, initialWorkers, initialWorkforceActivities } from '../../data/workforce'
import { initialProjects } from '../../data/projects'

export const workforceReferenceDate = '2026-11-06'
export const getInitialWorkforceState = () => ({
  workers:initialWorkers.map(worker=>({...worker,skills:[...worker.skills],certifications:[...worker.certifications],emergencyContact:{...worker.emergencyContact}})),
  attendance:initialAttendance.map(record=>({...record})),
  shifts:initialShifts.map(shift=>({...shift,workerIds:[...shift.workerIds],days:[...shift.days]})),
  leaveRequests:initialLeaveRequests.map(request=>({...request})),
  activities:initialWorkforceActivities.map(activity=>({...activity})),
})

export function workerAvailability(worker, leaveRequests, date = workforceReferenceDate) {
  const onLeave=leaveRequests.some(request=>request.workerId===worker.id&&request.status==='Approved'&&request.startDate<=date&&request.endDate>=date)
  if(onLeave)return 'On Leave'
  return worker.assignedProjectId?'Assigned':'Available'
}

export function filterWorkers(workers, filters, leaveRequests) {
  const query=filters.query.trim().toLowerCase()
  return workers.filter(worker=>{
    const searchable=[worker.id,worker.name,worker.phone,worker.email,worker.trade,worker.category,worker.projectName].join(' ').toLowerCase()
    return (!query||searchable.includes(query))
      &&(!filters.category||worker.category===filters.category)
      &&(!filters.type||worker.type===filters.type)
      &&(!filters.projectId||worker.assignedProjectId===filters.projectId)
      &&(!filters.availability||workerAvailability(worker,leaveRequests,filters.date||workforceReferenceDate)===filters.availability)
  })
}

export function sortWorkers(workers, sort) {
  return [...workers].sort((a,b)=>{
    const left=a[sort.key]??'';const right=b[sort.key]??''
    const value=typeof left==='number'&&typeof right==='number'?left-right:String(left).localeCompare(String(right),undefined,{numeric:true})
    return sort.direction==='desc'?-value:value
  })
}

export function getAttendanceForDate(attendance, date) {
  return attendance.filter(record=>record.date===date)
}

export function getAttendanceSummary(attendance, workers, date) {
  const records=getAttendanceForDate(attendance,date)
  const counts=Object.fromEntries(attendanceStatuses.map(status=>[status,records.filter(record=>record.status===status).length]))
  const active=workers.filter(worker=>worker.employmentStatus==='Active').length
  const marked=records.filter(record=>attendanceStatuses.includes(record.status)).length
  const attended=counts.Present+counts.Late+counts['Half Day']*.5
  return { ...counts,total:active,marked,unmarked:Math.max(0,active-marked),attendanceRate:active?Math.round(attended/active*100):0 }
}

export function getWorkforceMetrics(workers, attendance, date = workforceReferenceDate) {
  const active=workers.filter(worker=>worker.employmentStatus==='Active')
  const summary=getAttendanceSummary(attendance,active,date)
  return [
    { label:'Total Workforce',value:active.length,tone:'orange' },
    { label:'Workers Present Today',value:summary.Present,tone:'green' },
    { label:'Workers Absent Today',value:summary.Absent,tone:'red' },
    { label:'On Leave',value:summary['On Leave'],tone:'blue' },
    { label:'Unassigned Workers',value:active.filter(worker=>!worker.assignedProjectId).length,tone:'amber' },
    { label:'Active Contractors',value:active.filter(worker=>worker.type==='Contract').length,tone:'purple' },
  ]
}

export function getAttendanceTrend(attendance, date = workforceReferenceDate) {
  return Array.from({length:7},(_,index)=>{
    const target=new Date(`${date}T12:00:00`);target.setDate(target.getDate()-6+index)
    const key=`${target.getFullYear()}-${String(target.getMonth()+1).padStart(2,'0')}-${String(target.getDate()).padStart(2,'0')}`
    const records=getAttendanceForDate(attendance,key)
    return { date:key,label:target.toLocaleDateString('en-IN',{weekday:'short'}),present:records.filter(record=>['Present','Late'].includes(record.status)).length,absent:records.filter(record=>record.status==='Absent').length,leave:records.filter(record=>record.status==='On Leave').length }
  })
}

export function getWorkforceDistribution(workers) {
  const result=new Map()
  workers.filter(worker=>worker.employmentStatus==='Active').forEach(worker=>result.set(worker.category,(result.get(worker.category)||0)+1))
  return [...result].map(([trade,count])=>({trade,count})).sort((a,b)=>b.count-a.count)
}

export function getWorkforceComposition(workers) {
  const active=workers.filter(worker=>worker.employmentStatus==='Active')
  return [{name:'Employees',value:active.filter(worker=>worker.type==='Permanent').length},{name:'Contractors',value:active.filter(worker=>worker.type!=='Permanent').length}]
}

export function getProjectAllocationSummary(workers, projects=initialProjects, targets=allocationTargets) {
  const active=workers.filter(worker=>worker.employmentStatus==='Active')
  return projects.map(project=>{
    const allocated=active.filter(worker=>worker.assignedProjectId===project.id).length
    const required=targets[project.id]||0
    return {projectId:project.id,projectName:project.name,location:project.location,required,allocated,available:active.filter(worker=>!worker.assignedProjectId).length,shortage:Math.max(0,required-allocated),surplus:Math.max(0,allocated-required),allocationPercent:required?Math.min(100,Math.round(allocated/required*100)):0}
  })
}

export function validateWorker(values, workers=[], excludingId=null, projects=initialProjects) {
  const errors={}
  for(const field of ['name','dateOfBirth','phone','email','address','category','trade','experienceYears','type','joiningDate','reportingManager','designation','workLocation'])if(!String(values[field]??'').trim())errors[field]='This field is required.'
  if(values.name?.trim().length>100)errors.name='Name must be 100 characters or fewer.'
  if(values.phone&&!/^\+?[\d ()-]{10,18}$/.test(values.phone.trim()))errors.phone='Enter a valid contact number.'
  if(values.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))errors.email='Enter a valid email address.'
  if(values.experienceYears!==''&&(!Number.isFinite(Number(values.experienceYears))||Number(values.experienceYears)<0||Number(values.experienceYears)>60))errors.experienceYears='Experience must be between 0 and 60 years.'
  if(values.dateOfBirth&&values.joiningDate&&values.dateOfBirth>=values.joiningDate)errors.joiningDate='Joining date must be after the date of birth.'
  if(values.assignedProjectId&&!projects.some(project=>project.id===values.assignedProjectId))errors.assignedProjectId='Select an existing project.'
  if(workers.some(worker=>worker.id!==excludingId&&worker.phone===values.phone.trim()))errors.phone='This contact number is already in use.'
  if(workers.some(worker=>worker.id!==excludingId&&worker.email.toLowerCase()===values.email.trim().toLowerCase()))errors.email='This email is already in use.'
  if(values.id&&workers.some(worker=>worker.id!==excludingId&&worker.id===values.id))errors.id='Worker ID already exists.'
  return errors
}

function nextWorkerId(workers) {
  const number=workers.reduce((max,worker)=>Math.max(max,Number(worker.id.split('-')[1])||0),0)+1
  return `W-${String(number).padStart(3,'0')}`
}

export function createWorkerRecord(values, workers, projects=initialProjects) {
  const record={...values};delete record.projectName
  const project=projects.find(item=>item.id===record.assignedProjectId)
  return { ...record,id:nextWorkerId(workers),experienceYears:Number(record.experienceYears||0),skills:record.skills||[],certifications:record.certifications||[],projectName:project?.name||'',employmentStatus:record.employmentStatus||'Active',emergencyContact:{...record.emergencyContact} }
}

export function updateWorkerRecord(worker, values, projects=initialProjects) {
  const record={...values};delete record.projectName
  const project=projects.find(item=>item.id===record.assignedProjectId)
  return { ...worker,...record,experienceYears:Number(record.experienceYears||0),projectName:project?.name||'',skills:record.skills||[],certifications:record.certifications||[],emergencyContact:{...record.emergencyContact} }
}

export function deleteWorkerRecords(workerId, state) {
  return { ...state,workers:state.workers.filter(worker=>worker.id!==workerId),attendance:state.attendance.filter(record=>record.workerId!==workerId),shifts:state.shifts.map(shift=>({...shift,workerIds:shift.workerIds.filter(id=>id!==workerId)})),leaveRequests:state.leaveRequests.filter(request=>request.workerId!==workerId) }
}

export function recordAttendance(attendance, workerId, date, status, notes='') {
  const existing=attendance.find(record=>record.workerId===workerId&&record.date===date)
  const next={ ...(existing||{}),id:existing?.id||`AT-${date}-${workerId}`,workerId,date,status,notes,checkIn:status==='Present'?'07:55':status==='Late'?'08:25':status==='Half Day'?'08:00':'',checkOut:status==='Present'?'17:10':status==='Late'?'17:20':status==='Half Day'?'13:00':'',updatedAt:new Date().toISOString() }
  return { records:existing?attendance.map(record=>record.id===existing.id?next:record):[...attendance,next],record:next,created:!existing }
}

export function recordBulkAttendance(attendance, workerIds, date, status) {
  let records=[...attendance]
  for(const id of workerIds)records=recordAttendance(records,id,date,status).records
  return records
}

const timeMinutes=value=>{const [hour,minute]=value.split(':').map(Number);return hour*60+minute}
function timeRanges(start,end) {
  const begin=timeMinutes(start);const finish=timeMinutes(end)
  return finish>begin?[[begin,finish]]:[[begin,1440],[0,finish]]
}
function rangesOverlap(a,b) { return timeRanges(a.startTime,a.endTime).some(([start,end])=>timeRanges(b.startTime,b.endTime).some(([otherStart,otherEnd])=>start<otherEnd&&otherStart<end)) }

export function findShiftConflicts(shift,shifts,excludeId=null) {
  const conflicts=[]
  for(const existing of shifts.filter(item=>item.id!==excludeId)) {
    if((shift.days||[]).length&&!(shift.days||[]).some(day=>(existing.days||[]).includes(day)))continue
    if(!rangesOverlap(shift,existing))continue
    for(const workerId of shift.workerIds)if(existing.workerIds.includes(workerId))conflicts.push({workerId,shiftId:existing.id,shiftName:existing.name,projectId:existing.projectId})
  }
  return conflicts
}

export function validateShift(values,workers,shifts,excludeId=null, projects=initialProjects) {
  const errors={}
  for(const field of ['name','projectId','startTime','endTime'])if(!String(values[field]??'').trim())errors[field]='This field is required.'
  if(values.startTime&&values.endTime&&values.startTime===values.endTime)errors.endTime='Start and end times cannot be the same.'
  const duration=values.startTime&&values.endTime?(timeMinutes(values.endTime)-timeMinutes(values.startTime)+1440)%1440:0
  if(values.breakMinutes!==''&&duration&&Number(values.breakMinutes)>=duration)errors.breakMinutes='Break duration must be shorter than the shift.'
  if(!projects.some(project=>project.id===values.projectId))errors.projectId='Select an existing project.'
  const invalidWorker=values.workerIds?.find(id=>!workers.some(worker=>worker.id===id))
  if(invalidWorker)errors.workerIds='Remove workers who are not in the directory.'
  const assignedElsewhere=(values.workerIds||[]).map(id=>workers.find(worker=>worker.id===id)).find(worker=>worker?.assignedProjectId&&worker.assignedProjectId!==values.projectId)
  if(assignedElsewhere)errors.workerIds=`${assignedElsewhere.name} is assigned to another project. Reassign them before adding this shift.`
  if(!values.days?.length)errors.days='Select at least one work day.'
  const conflicts=findShiftConflicts(values,shifts,excludeId)
  if(conflicts.length)errors.workerIds=conflicts.map(conflict=>`${workers.find(worker=>worker.id===conflict.workerId)?.name||conflict.workerId} overlaps ${conflict.shiftName}.`).join(' ')
  return errors
}

function nextShiftId(shifts) { const number=shifts.reduce((max,shift)=>Math.max(max,Number(shift.id.split('-')[1])||0),0)+1;return `SFT-${String(number).padStart(3,'0')}` }
export const createShiftRecord=(values,shifts)=>({...values,id:nextShiftId(shifts),breakMinutes:Number(values.breakMinutes||0),workerIds:[...new Set(values.workerIds||[])],days:values.days||['Mon','Tue','Wed','Thu','Fri']})
export const updateShiftRecord=(shift,values)=>({...shift,...values,breakMinutes:Number(values.breakMinutes||0),workerIds:[...new Set(values.workerIds||[])],days:values.days||[]})

export function assignWorkerRecord(worker,projectId,shifts, projects=initialProjects) {
  const previousProjectId=worker.assignedProjectId
  const project=projects.find(item=>item.id===projectId)
  return { worker:{...worker,assignedProjectId:projectId||null,projectName:project?.name||'',workLocation:project?.location||worker.workLocation},shifts:shifts.map(shift=>shift.projectId!==projectId&&shift.workerIds.includes(worker.id)?{...shift,workerIds:shift.workerIds.filter(id=>id!==worker.id)}:shift),previousProjectId }
}

export function submitLeaveRequest(values,requests,workers=initialWorkers) {
  const errors={}
  for(const field of ['workerId','type','startDate','endDate','reason'])if(!String(values[field]??'').trim())errors[field]='This field is required.'
  if(values.startDate&&values.endDate&&values.endDate<values.startDate)errors.endDate='End date must be on or after the start date.'
  if(values.reason?.trim().length<8)errors.reason='Add a brief reason (at least 8 characters).'
  if(values.workerId&&!workers.some(worker=>worker.id===values.workerId))errors.workerId='Select a worker from the directory.'
  const overlap=requests.some(request=>request.workerId===values.workerId&&request.status!=='Rejected'&&request.startDate<=values.endDate&&request.endDate>=values.startDate)
  if(overlap)errors.startDate='This worker already has a leave request overlapping these dates.'
  if(errors.workerId)errors.workerId='Select a worker.'
  return errors
}

export function createLeaveRecord(values,requests) {
  const number=requests.reduce((max,request)=>Math.max(max,Number(request.id.split('-')[1])||0),0)+1
  return {...values,id:`LV-${String(number).padStart(3,'0')}`,status:'Pending',requestedAt:new Date().toISOString(),reviewedBy:''}
}

export function updateLeaveStatus(request,status,reviewedBy='Alex Kumar') { return {...request,status,reviewedBy,reviewedAt:new Date().toISOString()} }

export function attendanceForApprovedLeave(attendance,request) {
  let current=[...attendance]
  const start=new Date(`${request.startDate}T12:00:00`);const end=new Date(`${request.endDate}T12:00:00`)
  for(const date=new Date(start);date<=end;date.setDate(date.getDate()+1)) {
    const key=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`
    current=recordAttendance(current,request.workerId,key,'On Leave','Approved leave').records
  }
  return current
}

export function addWorkforceActivity(activities,workerId,text,projectId='') {
  return [{id:`WA-${Date.now()}`,workerId,text,projectId,date:new Date().toISOString()},...activities]
}
