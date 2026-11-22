import { useState } from 'react'
import useProjects from '../projects/hooks/useProjects'
import { addWorkforceActivity, assignWorkerRecord, attendanceForApprovedLeave, createLeaveRecord, createShiftRecord, createWorkerRecord, deleteWorkerRecords, getInitialWorkforceState, recordAttendance, recordBulkAttendance, updateLeaveStatus, updateShiftRecord, updateWorkerRecord } from '../../services/mock/workforceService'
import { WorkforceContext } from './WorkforceContext'

let retainedWorkforceState

export default function WorkforceFeatureLayout({ children }) {
  const { projects } = useProjects()
  const currentProjectName=id=>projects.find(project=>project.id===id)?.name||''
  const [state,setState]=useState(()=>retainedWorkforceState||getInitialWorkforceState())
  const commit=updater=>setState(current=>{
    const next=typeof updater==='function'?updater(current):updater
    retainedWorkforceState=next
    return next
  })
  const createWorker=values=>{
    const worker=createWorkerRecord(values,state.workers,projects)
    commit(current=>({...current,workers:[...current.workers,worker],activities:addWorkforceActivity(current.activities,worker.id,'Worker profile created.',worker.assignedProjectId)}))
    return worker
  }
  const updateWorker=(id,values)=>{
    const currentWorker=state.workers.find(worker=>worker.id===id)
    if(!currentWorker)return null
    const updated=updateWorkerRecord(currentWorker,values,projects)
    const assignment=updated.assignedProjectId!==currentWorker.assignedProjectId?assignWorkerRecord(updated,updated.assignedProjectId,state.shifts,projects):null
    const worker=assignment?.worker||updated
    commit(current=>({...current,workers:current.workers.map(item=>item.id===id?worker:item),shifts:assignment?.shifts||current.shifts,activities:addWorkforceActivity(current.activities,id,'Worker profile updated.',worker.assignedProjectId)}))
    return worker
  }
  const deleteWorker=id=>{
    const deleted=state.workers.find(worker=>worker.id===id)
    if(!deleted)return null
    commit(current=>({...deleteWorkerRecords(id,current),activities:addWorkforceActivity(current.activities,id,'Worker profile removed.',deleted.assignedProjectId)}))
    return deleted
  }
  const markWorkerAttendance=(workerId,date,status,notes='')=>{
    const outcome=recordAttendance(state.attendance,workerId,date,status,notes)
    commit(current=>({...current,attendance:outcome.records,activities:addWorkforceActivity(current.activities,workerId,`Attendance marked ${status.toLowerCase()}.`,current.workers.find(worker=>worker.id===workerId)?.assignedProjectId)}))
    return outcome
  }
  const markBulkAttendance=(workerIds,date,status)=>{
    commit(current=>({...current,attendance:recordBulkAttendance(current.attendance,workerIds,date,status),activities:[{id:`WA-${Date.now()}`,date:new Date().toISOString(),workerId:'',projectId:'',text:`${workerIds.length} workers marked ${status.toLowerCase()} for ${date}.`},...current.activities]}))
  }
  const saveShift=(id,values)=>{
    const existing=id?state.shifts.find(shift=>shift.id===id):null;if(id&&!existing)return null
    const saved=id?updateShiftRecord(existing,values):createShiftRecord(values,state.shifts)
    const nextWorkers=state.workers.map(worker=>saved.workerIds.includes(worker.id)&&!worker.assignedProjectId?{...worker,assignedProjectId:saved.projectId,projectName:currentProjectName(saved.projectId)}:worker)
    commit(current=>({...current,workers:nextWorkers,shifts:id?current.shifts.map(shift=>shift.id===id?saved:shift):[...current.shifts,saved],activities:addWorkforceActivity(current.activities,'',`Shift “${saved.name}” ${id?'updated':'created'}.`,saved.projectId)}))
    return saved
  }
  const removeWorkerFromShift=(shiftId,workerId)=>commit(current=>({...current,shifts:current.shifts.map(shift=>shift.id===shiftId?{...shift,workerIds:shift.workerIds.filter(id=>id!==workerId)}:shift),activities:addWorkforceActivity(current.activities,workerId,'Worker removed from shift.',current.shifts.find(shift=>shift.id===shiftId)?.projectId)}))
  const assignWorkerToProject=(workerId,projectId)=>{
    const existing=state.workers.find(worker=>worker.id===workerId);if(!existing)return null
    const allocation=assignWorkerRecord(existing,projectId,state.shifts,projects)
    commit(current=>({...current,workers:current.workers.map(worker=>worker.id===workerId?allocation.worker:worker),shifts:allocation.shifts,activities:addWorkforceActivity(current.activities,workerId,projectId?allocation.previousProjectId?`Reassigned from ${allocation.previousProjectId} to ${projectId}.`:`Assigned to ${projectId}.`:'Project assignment removed.',projectId)}))
    return allocation.worker
  }
  const applyLeave=values=>{
    const request=createLeaveRecord(values,state.leaveRequests)
    commit(current=>({...current,leaveRequests:[request,...current.leaveRequests],activities:addWorkforceActivity(current.activities,request.workerId,`${request.type} request submitted (${request.startDate} to ${request.endDate}).`,current.workers.find(worker=>worker.id===request.workerId)?.assignedProjectId)}))
    return request
  }
  const reviewLeave=(id,status)=>{
    const request=state.leaveRequests.find(item=>item.id===id);if(!request)return null
    const reviewed=updateLeaveStatus(request,status)
    commit(current=>({...current,leaveRequests:current.leaveRequests.map(item=>item.id===id?reviewed:item),attendance:status==='Approved'?attendanceForApprovedLeave(current.attendance,reviewed):current.attendance,activities:addWorkforceActivity(current.activities,request.workerId,`Leave request ${status.toLowerCase()}.`,current.workers.find(worker=>worker.id===request.workerId)?.assignedProjectId)}))
    return reviewed
  }
  return <WorkforceContext.Provider value={{...state,projects,createWorker,updateWorker,deleteWorker,markWorkerAttendance,markBulkAttendance,saveShift,removeWorkerFromShift,assignWorkerToProject,applyLeave,reviewLeave}}>{children}</WorkforceContext.Provider>
}
