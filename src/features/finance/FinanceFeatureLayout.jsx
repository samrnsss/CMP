import { useState, useSyncExternalStore } from 'react'
import useProjects from '../projects/hooks/useProjects'
import { FinanceContext } from './FinanceContext'
import { createFinanceState, saveBudget, saveExpense, expenseAction, saveInvoice, invoiceAction, addPayment } from '../../services/mock/financeService'
import { getSharedProcurementState, subscribeToSharedProcurementState } from '../../services/mock/procurementService'
import { initialSuppliers } from '../../data/inventory'
import './finance.css'
let retainedState
const getOrders = () => getSharedProcurementState(initialSuppliers).orders
export default function FinanceFeatureLayout({ children }){
  const {projects}=useProjects()
  const orders = useSyncExternalStore(subscribeToSharedProcurementState, getOrders)
  const [state,setState]=useState(()=>retainedState||createFinanceState())
  const run=action=>{const next=action(retainedState||state);retainedState=next;setState(next);return next}
  const value={...state,projects,orders,saveBudget:v=>run(s=>saveBudget(s,v,projects)),saveExpense:v=>run(s=>saveExpense(s,v,projects)),expenseAction:(id,next)=>run(s=>expenseAction(s,id,next)),saveInvoice:v=>run(s=>saveInvoice(s,v,projects)),invoiceAction:(id,next)=>run(s=>invoiceAction(s,id,next)),addPayment:v=>run(s=>addPayment(s,v))}
  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
}
