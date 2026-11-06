import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { EquipmentContext } from './EquipmentContext'
import { createInitialEquipmentState, createMaintenance, deleteEquipment, releaseAllocation, reviewEquipmentRequest, saveAllocation, saveEquipment, saveEquipmentRequest, saveUsage, transferAllocation, updateMaintenance } from '../../services/mock/equipmentService'

export default function EquipmentFeatureLayout(){
 const [state,setState]=useState(createInitialEquipmentState);const [error,setError]=useState('')
 const run=fn=>{try{const next=fn();setState(next);setError('');return next}catch(cause){setError(cause.message||'Unable to complete this action.');throw cause}}
 const value={...state,error,clearError:()=>setError(''),saveEquipment:values=>run(()=>saveEquipment(state,values)),deleteEquipment:id=>run(()=>deleteEquipment(state,id)),saveAllocation:values=>run(()=>saveAllocation(state,values)),releaseAllocation:id=>run(()=>releaseAllocation(state,id)),transferAllocation:(id,values)=>run(()=>transferAllocation(state,id,values)),saveUsage:values=>run(()=>saveUsage(state,values)),createMaintenance:values=>run(()=>createMaintenance(state,values)),updateMaintenance:(id,values)=>run(()=>updateMaintenance(state,id,values)),saveRequest:values=>run(()=>saveEquipmentRequest(state,values)),reviewRequest:(id,status)=>run(()=>reviewEquipmentRequest(state,id,status))}
 return <EquipmentContext.Provider value={value}><Outlet/></EquipmentContext.Provider>
}
