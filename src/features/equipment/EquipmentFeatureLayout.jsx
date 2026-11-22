import { useState } from 'react'
import useProjects from '../projects/hooks/useProjects'
import useWorkforce from '../workforce/hooks/useWorkforce'
import { EquipmentContext } from './EquipmentContext'
import { createInitialEquipmentState, createMaintenance, deleteEquipment, releaseAllocation, reviewEquipmentRequest, saveAllocation, saveEquipment, saveEquipmentRequest, saveUsage, transferAllocation, updateMaintenance } from '../../services/mock/equipmentService'

let retainedEquipmentState

export default function EquipmentFeatureLayout({ children }){
 const { projects } = useProjects()
 const { workers } = useWorkforce()
 const [records,setState]=useState(()=>retainedEquipmentState||createInitialEquipmentState());const [error,setError]=useState('')
 const state = { ...records, projects, workers }
 const run=fn=>{try{const next=fn();retainedEquipmentState=next;setState(next);setError('');return next}catch(cause){setError(cause.message||'Unable to complete this action.');throw cause}}
 const value={...state,error,clearError:()=>setError(''),saveEquipment:values=>run(()=>saveEquipment(state,values)),deleteEquipment:id=>run(()=>deleteEquipment(state,id)),saveAllocation:values=>run(()=>saveAllocation(state,values)),releaseAllocation:id=>run(()=>releaseAllocation(state,id)),transferAllocation:(id,values)=>run(()=>transferAllocation(state,id,values)),saveUsage:values=>run(()=>saveUsage(state,values)),createMaintenance:values=>run(()=>createMaintenance(state,values)),updateMaintenance:(id,values)=>run(()=>updateMaintenance(state,id,values)),saveRequest:values=>run(()=>saveEquipmentRequest(state,values)),reviewRequest:(id,status)=>run(()=>reviewEquipmentRequest(state,id,status))}
 return <EquipmentContext.Provider value={value}>{children}</EquipmentContext.Provider>
}
