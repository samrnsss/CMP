import { initialEquipment, initialAllocations, initialUsageRecords, initialMaintenanceRecords, initialEquipmentRequests } from '../../data/equipment'
import { getInitialWorkforceState } from './workforceService'
import { initialProjects } from '../../data/projects'

const copy=items=>items.map(item=>({...item}))
const nextId=(items,prefix)=>`${prefix}${String(Math.max(0,...items.map(row=>Number(row.id.match(/(\d+)$/)?.[1]||0)))+1).padStart(3,'0')}`
const localToday=()=>{const now=new Date();now.setMinutes(now.getMinutes()-now.getTimezoneOffset());return now.toISOString().slice(0,10)}
export const createInitialEquipmentState=()=>({equipment:copy(initialEquipment),allocations:copy(initialAllocations),usage:copy(initialUsageRecords),maintenance:copy(initialMaintenanceRecords),requests:copy(initialEquipmentRequests),projects:initialProjects.map(row=>({...row})),workers:getInitialWorkforceState().workers})

export function saveEquipment(state,values){
 const clean={...values,name:String(values.name||'').trim(),serialNumber:String(values.serialNumber||'').trim(),operatingHours:Number(values.operatingHours),purchaseCost:Number(values.purchaseCost),currentValue:Number(values.currentValue),dailyRate:Number(values.dailyRate||0)}
 if(!clean.name||!clean.category||!clean.type||!clean.manufacturer||!clean.modelNumber||!clean.serialNumber||!clean.purchaseDate||!clean.ownershipType||!clean.currentLocation||!clean.condition||!clean.status||!Number.isFinite(clean.operatingHours)||clean.operatingHours<0||!Number.isFinite(clean.purchaseCost)||clean.purchaseCost<=0||!Number.isFinite(clean.currentValue)||clean.currentValue<0)throw new Error('Complete the required equipment information and enter valid cost and operating hours.')
 if(state.equipment.some(row=>row.serialNumber.toLowerCase()===clean.serialNumber.toLowerCase()&&row.id!==values.id))throw new Error('An equipment record with this serial number already exists.')
 if(clean.currentValue>clean.purchaseCost)throw new Error('Current value cannot be higher than purchase cost.')
 if(values.id){const old=state.equipment.find(row=>row.id===values.id);if(!old)throw new Error('Equipment record no longer exists.');return {...state,equipment:state.equipment.map(row=>row.id===values.id?{...old,...clean}:row)}}
 const record={...clean,id:nextId(state.equipment,'EQ-'),assignedProjectId:'',assignedOperatorId:'',lastServiceDate:'',nextServiceDate:''}
 return {...state,equipment:[record,...state.equipment]}
}
export function deleteEquipment(state,id){const equipment=state.equipment.find(row=>row.id===id);if(!equipment)throw new Error('Equipment record was not found.');if(state.allocations.some(row=>row.equipmentId===id&&row.status!=='Released')||state.usage.some(row=>row.equipmentId===id)||state.maintenance.some(row=>row.equipmentId===id))throw new Error('Equipment with allocation or service history cannot be deleted. Retire it instead.');return {...state,equipment:state.equipment.filter(row=>row.id!==id)}}

const dateRangeValid=(start,end)=>Boolean(start&&end&&end>=start)
const syncEquipmentAssignment=(state,equipmentId,allocations)=>{
 const today=localToday();const active=allocations.find(row=>row.equipmentId===equipmentId&&row.status!=='Released'&&row.startDate<=today&&row.expectedReturnDate>=today);const next=active||allocations.filter(row=>row.equipmentId===equipmentId&&row.status!=='Released'&&row.startDate>today).sort((a,b)=>a.startDate.localeCompare(b.startDate))[0];const onMaintenance=state.maintenance.some(row=>row.equipmentId===equipmentId&&['In Progress','Overdue'].includes(row.status));const project=state.projects.find(row=>row.id===(active||next)?.projectId)
 return state.equipment.map(row=>row.id===equipmentId?{...row,status:onMaintenance?'Under Maintenance':active?'In Use':row.status==='Retired'?'Retired':'Available',assignedProjectId:project?.id||'',assignedOperatorId:(active||next)?.operatorId||'',currentLocation:project?.name||'Central Plant Yard'}:row)
}
export function saveAllocation(state,values){
 const equipment=state.equipment.find(row=>row.id===values.equipmentId);const project=state.projects.find(row=>row.id===values.projectId);const operator=state.workers.find(row=>row.id===values.operatorId&&row.employmentStatus==='Active')
 if(!equipment||!project||!operator||!values.shift||!dateRangeValid(values.startDate,values.expectedReturnDate))throw new Error('Select active equipment, a project, an active operator, a shift and valid allocation dates.')
 if(values.startDate<localToday())throw new Error('Allocation start date cannot be in the past.')
 if(values.expectedReturnDate<localToday())throw new Error('Expected return date cannot be in the past.')
 if(equipment.status==='Under Maintenance'||equipment.status==='Retired')throw new Error('Equipment under maintenance or retired cannot be allocated.')
 if(values.requestId&&!state.requests.some(row=>row.id===values.requestId&&['Approved','Partially Allocated'].includes(row.status)))throw new Error('Choose an approved equipment request.')
 const conflict=state.allocations.some(row=>row.equipmentId===equipment.id&&row.status!=='Released'&&row.id!==values.id&&values.startDate<=row.expectedReturnDate&&values.expectedReturnDate>=row.startDate)
 if(conflict)throw new Error('This equipment is already allocated for dates that overlap this period.')
 if(values.id){const old=state.allocations.find(row=>row.id===values.id);if(!old||old.status==='Released')throw new Error('Only active allocations can be edited.');const allocation={...old,...values};const allocations=state.allocations.map(row=>row.id===values.id?allocation:row);return {...state,allocations,equipment:syncEquipmentAssignment(state,equipment.id,allocations)}}
 const allocation={...values,id:nextId(state.allocations,'AL-2026-'),status:values.startDate>localToday()?'Upcoming':'Active',remarks:String(values.remarks||'')}
 let requests=state.requests
 if(values.requestId)requests=requests.map(row=>{if(row.id!==values.requestId)return row;const allocatedEquipmentIds=[...new Set([...row.allocatedEquipmentIds,equipment.id])];return {...row,allocatedEquipmentIds,status:allocatedEquipmentIds.length>=row.quantity?'Fulfilled':'Partially Allocated'}})
 const allocations=[allocation,...state.allocations]
 return {...state,allocations,requests,equipment:syncEquipmentAssignment(state,equipment.id,allocations)}
}
export function releaseAllocation(state,id){const allocation=state.allocations.find(row=>row.id===id);if(!allocation||allocation.status==='Released')throw new Error('This allocation is already released.');const allocations=state.allocations.map(row=>row.id===id?{...row,status:'Released',releasedDate:localToday()}:row);const requests=state.requests.map(request=>{if(!allocation.requestId||request.id!==allocation.requestId)return request;const allocatedEquipmentIds=request.allocatedEquipmentIds.filter(equipmentId=>equipmentId!==allocation.equipmentId);return {...request,allocatedEquipmentIds,status:allocatedEquipmentIds.length===0?'Approved':'Partially Allocated'}});return {...state,allocations,requests,equipment:syncEquipmentAssignment(state,allocation.equipmentId,allocations)}}
export function transferAllocation(state,id,values){const existing=state.allocations.find(row=>row.id===id);if(!existing||existing.status==='Released')throw new Error('Only active allocations can be transferred.');const released={...state,allocations:state.allocations.map(row=>row.id===id?{...row,status:'Released',releasedDate:values.startDate}:row)};return saveAllocation(released,{...values,equipmentId:existing.equipmentId,remarks:values.remarks||`Transferred from ${existing.projectId}`})}

export function saveUsage(state,values){
 const equipment=state.equipment.find(row=>row.id===values.equipmentId);const project=state.projects.find(row=>row.id===values.projectId);const operator=state.workers.find(row=>row.id===values.operatorId&&row.employmentStatus==='Active')
 const start=new Date(`2000-01-01T${values.startTime}`);const end=new Date(`2000-01-01T${values.endTime}`);const elapsed=(end-start)/3600000
 if(!equipment||!project||!operator||!values.date||!values.startTime||!values.endTime||!Number.isFinite(elapsed)||elapsed<=0||!values.workDescription?.trim()||!values.recordedBy?.trim())throw new Error('Complete the equipment, project, operator, date, time and work description fields. End time must be after start time.')
 const hours=Number(values.operatingHours);const idle=Number(values.idleHours||0);const fuel=Number(values.fuelConsumption||0)
 if(!Number.isFinite(hours)||hours<=0||hours>elapsed||!Number.isFinite(idle)||idle<0||hours+idle>elapsed||!Number.isFinite(fuel)||fuel<0)throw new Error('Operating and idle hours must be within the recorded time window. Fuel cannot be negative.')
 const prior=values.id?state.usage.find(row=>row.id===values.id):null;if(values.id&&!prior)throw new Error('Usage record no longer exists.')
 const record={...values,id:values.id||nextId(state.usage,'US-2026-'),operatingHours:hours,idleHours:idle,fuelConsumption:fuel,hoursApplied:hours}
 const totals={};if(prior)totals[prior.equipmentId]=(totals[prior.equipmentId]||0)-(prior.hoursApplied??prior.operatingHours);totals[record.equipmentId]=(totals[record.equipmentId]||0)+hours
 return {...state,usage:prior?state.usage.map(row=>row.id===record.id?record:row):[record,...state.usage],equipment:state.equipment.map(row=>totals[row.id]?{...row,operatingHours:Math.max(0,row.operatingHours+totals[row.id])}:row)}
}
export function createMaintenance(state,values){const equipment=state.equipment.find(row=>row.id===values.equipmentId);if(!equipment||!values.type||!values.issueDescription?.trim()||!values.reportedDate||!values.scheduledDate||!values.provider?.trim()||!values.technician?.trim()||!(Number(values.estimatedCost)>=0))throw new Error('Complete the equipment, maintenance type, issue, dates, provider, technician and cost.')
 if(values.scheduledDate<values.reportedDate)throw new Error('Scheduled date cannot be earlier than the reported date.')
 const record={...values,id:nextId(state.maintenance,'MT-2026-'),estimatedCost:Number(values.estimatedCost),actualCost:0,status:values.status||'Scheduled',completionDate:'',recurringDays:Number(values.recurringDays)||0}
 const maintenance=[record,...state.maintenance];return {...state,maintenance,equipment:state.equipment.map(row=>row.id===equipment.id&&['In Progress','Overdue'].includes(record.status)?{...row,status:'Under Maintenance'}:row)}
}
export function updateMaintenance(state,id,values){const record=state.maintenance.find(row=>row.id===id);if(!record)throw new Error('Maintenance record was not found.');const status=values.status||record.status;const actualCost=values.actualCost===''||values.actualCost==null?record.actualCost:Number(values.actualCost);if(!Number.isFinite(actualCost)||actualCost<0)throw new Error('Actual cost must be zero or higher.')
 let maintenance=state.maintenance.map(row=>row.id===id?{...row,...values,status,actualCost,completionDate:status==='Completed'?(values.completionDate||localToday()):''}:row)
 if(status==='Completed'&&record.recurringDays>0){const due=new Date(`${record.scheduledDate}T00:00:00`);due.setDate(due.getDate()+record.recurringDays);const scheduledDate=`${due.getFullYear()}-${String(due.getMonth()+1).padStart(2,'0')}-${String(due.getDate()).padStart(2,'0')}`;maintenance=[{...record,id:nextId(maintenance,'MT-2026-'),reportedDate:localToday(),scheduledDate,status:'Scheduled',actualCost:0,completionDate:'',remarks:`Recurring follow-up for ${record.id}`},...maintenance]}
 const updated={...state,maintenance};return {...updated,equipment:syncEquipmentAssignment(updated,record.equipmentId,state.allocations).map(row=>row.id===record.equipmentId?{...row,lastServiceDate:status==='Completed'?localToday():row.lastServiceDate,nextServiceDate:status==='Completed'&&record.recurringDays?maintenance[0].scheduledDate:row.nextServiceDate}:row)}
}
export function saveEquipmentRequest(state,values){if(!values.projectId||!values.category||!values.equipmentName?.trim()||!(Number(values.quantity)>0)||!dateRangeValid(values.startDate,values.endDate)||!values.priority||!values.justification?.trim())throw new Error('Complete project, equipment category and type, quantity, required dates, priority and justification.')
 const request={...values,id:values.id||nextId(state.requests,'ER-2026-'),quantity:Number(values.quantity),requestedBy:values.requestedBy||'Alex Kumar',status:values.status||'Draft',allocatedEquipmentIds:values.allocatedEquipmentIds||[],createdDate:values.createdDate||localToday()}
 return {...state,requests:values.id?state.requests.map(row=>row.id===values.id?request:row):[request,...state.requests]}
}
export function reviewEquipmentRequest(state,id,status){const request=state.requests.find(row=>row.id===id);if(!request||request.status!=='Pending Approval'||!['Approved','Rejected'].includes(status))throw new Error('Only pending equipment requests can be approved or rejected.');return {...state,requests:state.requests.map(row=>row.id===id?{...row,status,reviewedDate:localToday(),reviewedBy:'Alex Kumar'}:row)}}
