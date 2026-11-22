import { initialProcurementState } from '../../data/procurement'
import { createSupplierRecord, applyStockAction } from './inventoryService'

const clone = value => JSON.parse(JSON.stringify(value))
const nextId = (rows, prefix) => `${prefix}${String(Math.max(0,...rows.map(row=>Number(row.id.match(/(\d+)$/)?.[1]||0)))+1).padStart(3,'0')}`
const localToday = () => { const current = new Date(); current.setMinutes(current.getMinutes() - current.getTimezoneOffset()); return current.toISOString().slice(0,10) }
export const createProcurementState = suppliers => ({ ...clone(initialProcurementState), suppliers: suppliers.map(row=>({...row,categories:[...row.categories]})) })
let sharedProcurementState
export const getSharedProcurementState = suppliers => sharedProcurementState || (sharedProcurementState = createProcurementState(suppliers))
const procurementListeners = new Set()
export const subscribeToSharedProcurementState = listener => {
  procurementListeners.add(listener)
  return () => procurementListeners.delete(listener)
}
export const setSharedProcurementState = state => {
  sharedProcurementState = state
  procurementListeners.forEach(listener => listener())
}
export const saveSupplier = (state, values) => { const record=createSupplierRecord(values,state.suppliers); return {...state,suppliers:values.id?state.suppliers.map(row=>row.id===values.id?record:row):[record,...state.suppliers]} }
export const savePurchaseRequest = (state, values) => {
  if (!values.projectId || !values.requiredDate || !values.description?.trim() || !values.lines?.length || values.lines.some(line=>!line.materialId || !(Number(line.quantity)>0))) throw new Error('Complete the project, required date, description and valid material quantities.')
  const id=values.id || `PR-2026-${String(Math.max(0,...state.requests.map(row=>Number(row.id.split('-').at(-1))||0))+1).padStart(3,'0')}`
  if(new Set(values.lines.map(line=>line.materialId)).size!==values.lines.length) throw new Error('Each material can appear only once in a request.')
  const record={...values,id,requester:values.requester||'Alex Kumar',priority:values.priority||'Medium',status:values.status||'Draft',lines:values.lines.map(line=>({...line,quantity:Number(line.quantity)}))}
  return {...state,requests:values.id?state.requests.map(row=>row.id===id?record:row):[record,...state.requests]}
}
export const deletePurchaseRequest = (state, requestId) => {
  const request=state.requests.find(row=>row.id===requestId)
  if(!request||request.status!=='Draft') throw new Error('Only draft purchase requests can be deleted.')
  return {...state,requests:state.requests.filter(row=>row.id!==requestId)}
}
export const saveQuotation = (state, values) => {
  if(!values.projectId||!values.materialId||!(Number(values.quantity)>0)||!values.dueDate||!values.supplierId) throw new Error('Complete all quotation request fields and select a supplier.')
  const item={id:nextId(state.quotations,'RFQ-2026-'),title:`${values.materialName} · ${values.quantity} ${values.unit}`,projectId:values.projectId,materialId:values.materialId,quantity:Number(values.quantity),dueDate:values.dueDate,status:'Awaiting Quotes',quotes:[],createdSupplierIds:[values.supplierId]}
  return {...state,quotations:[item,...state.quotations]}
}
export const addQuote = (state, rfqId, values) => {
  if(!(Number(values.unitPrice)>0)||!(Number(values.deliveryDays)>0)||!values.terms) throw new Error('Enter a valid quoted price, delivery timeline and payment terms.')
  return {...state,quotations:state.quotations.map(rfq=>rfq.id===rfqId?{...rfq,status:'Comparing',quotes:[...rfq.quotes.filter(q=>q.supplierId!==values.supplierId),{supplierId:values.supplierId,unitPrice:Number(values.unitPrice),deliveryDays:Number(values.deliveryDays),terms:values.terms}]}:rfq)}
}
export const selectQuotation = (state, rfqId, supplierId) => ({...state,quotations:state.quotations.map(rfq=>rfq.id===rfqId?{...rfq,selectedSupplierId:supplierId,status:'Awarded'}:rfq)})
export const savePurchaseOrder = (state, values) => {
  if(!values.supplierId||!values.projectId||!values.expectedDate||!values.orderDate||!values.paymentTerms||!values.lines?.length||values.lines.some(line=>!line.materialId||!(Number(line.quantity)>0)||!(Number(line.unitPrice)>0))) throw new Error('Complete supplier, project, dates, payment terms and valid order lines.')
  if(values.expectedDate<values.orderDate) throw new Error('Expected delivery date must be on or after the order date.')
  if(new Set(values.lines.map(line=>line.materialId)).size!==values.lines.length) throw new Error('Each material can appear only once on a purchase order.')
  const id=values.id||nextId(state.orders,'PO-2026-'); const old=state.orders.find(row=>row.id===id)
  const record={...old,...values,id,taxRate:Number(values.taxRate)||0,status:values.id?old.status:'Draft',lines:values.lines.map(line=>({...line,quantity:Number(line.quantity),unitPrice:Number(line.unitPrice),receivedQuantity:line.receivedQuantity||0,damagedQuantity:line.damagedQuantity||0}))}
  return {...state,orders:values.id?state.orders.map(row=>row.id===id?record:row):[record,...state.orders]}
}
export const updateOrderStatus = (state,id,status) => {
  const order=state.orders.find(row=>row.id===id); if(!order) throw new Error('Purchase order not found.')
  const allowed={Draft:['Pending Approval'], 'Pending Approval':['Approved','Rejected'], Approved:['Sent'], Sent:['Partially Received','Completed'], 'Partially Received':['Partially Received','Completed']}
  if(!allowed[order.status]?.includes(status)) throw new Error(`Cannot change ${order.status} to ${status}.`)
  return {...state,orders:state.orders.map(row=>row.id===id?{...row,status}:row),activity:[{id:nextId(state.activity,'ACT-'),date:localToday(),text:`${id} marked ${status}`,type:'Purchase order'},...state.activity]}
}
export function receiveDelivery(state, inventoryState, values) {
  if(!values.orderId||!values.date||!values.location?.trim()||!values.deliveryId) throw new Error('Complete the delivery date, storage location and delivery reference.')
  if(state.deliveries.some(row=>row.id===values.deliveryId)) throw new Error('This delivery receipt has already been recorded.')
  const order=state.orders.find(row=>row.id===values.orderId); if(!order||!['Sent','Partially Received'].includes(order.status)) throw new Error('Choose an order that is awaiting delivery.')
  let inventory=inventoryState
  const received={},damaged={},missing={}
  const lines=order.lines.map(line=>({...line}))
  for(const line of lines){
    const remaining=line.quantity-(line.receivedQuantity||0)
    const amount=Number(values.lines?.[line.materialId]?.received||0); const bad=Number(values.lines?.[line.materialId]?.damaged||0); const lost=Number(values.lines?.[line.materialId]?.missing||0)
    if(!Number.isFinite(amount)||!Number.isFinite(bad)||!Number.isFinite(lost)||amount<0||bad<0||lost<0||bad>amount||amount+lost>remaining) throw new Error(`Received, damaged and missing quantities for ${line.materialId} must be valid and cannot exceed the outstanding order quantity.`)
    received[line.materialId]=amount; damaged[line.materialId]=bad; missing[line.materialId]=lost
    line.receivedQuantity=(line.receivedQuantity||0)+amount; line.damagedQuantity=(line.damagedQuantity||0)+bad
    const accepted=amount-bad
    if(accepted>0) inventory=applyStockAction(inventory,{action:'Stock In',materialId:line.materialId,projectId:order.projectId,location:values.location,quantity:accepted,source:values.supplierName,date:values.date,note:`${order.id} · ${values.deliveryId}${values.note?` · ${values.note}`:''}`,recordedBy:'Alex Kumar'})
  }
  const allComplete=lines.every(line=>line.receivedQuantity>=line.quantity)
  const anyReceived=lines.some(line=>line.receivedQuantity>0)
  const nextOrderStatus=allComplete?'Completed':anyReceived?'Partially Received':'Sent'
  const delivery={id:values.deliveryId,orderId:order.id,date:values.date,note:values.note||'',location:values.location,received,damaged,missing}
  const next={...state,orders:state.orders.map(row=>row.id===order.id?{...row,lines,status:nextOrderStatus}:row),deliveries:[delivery,...state.deliveries],activity:[{id:nextId(state.activity,'ACT-'),date:values.date,text:`Delivery ${delivery.id} recorded for ${order.id}`,type:'Delivery'},...state.activity]}
  return {state:next,inventoryState:inventory}
}
