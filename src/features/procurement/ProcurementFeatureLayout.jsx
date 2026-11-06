import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { createProcurementState, deletePurchaseRequest, savePurchaseOrder, savePurchaseRequest, saveSupplier, saveQuotation, addQuote, selectQuotation, updateOrderStatus, receiveDelivery } from '../../services/mock/procurementService'
import { getSharedInventoryState, setSharedInventoryState } from '../../services/mock/inventoryService'
import { initialSuppliers } from '../../data/inventory'
import { ProcurementContext } from './ProcurementContext'

export default function ProcurementFeatureLayout(){
 const [state,setState]=useState(()=>createProcurementState(initialSuppliers))
 const [error,setError]=useState('')
 const action=fn=>{try{const result=fn();if(result?.inventoryState)setSharedInventoryState(result.inventoryState);setState(result?.state||result);setError('');return result}catch(cause){setError(cause.message||'Unable to complete this action.');throw cause}}
 const value={...state,error,clearError:()=>setError(''),saveSupplier:values=>action(()=>saveSupplier(state,values)),saveRequest:values=>action(()=>savePurchaseRequest(state,values)),deleteRequest:id=>action(()=>deletePurchaseRequest(state,id)),saveQuotation:values=>action(()=>saveQuotation(state,values)),addQuote:(id,values)=>action(()=>addQuote(state,id,values)),selectQuotation:(id,supplierId)=>action(()=>selectQuotation(state,id,supplierId)),saveOrder:values=>action(()=>savePurchaseOrder(state,values)),updateOrderStatus:(id,status)=>action(()=>updateOrderStatus(state,id,status)),receiveDelivery:values=>action(()=>receiveDelivery(state,getSharedInventoryState(),values))}
 return <ProcurementContext.Provider value={value}><Outlet/></ProcurementContext.Provider>
}
