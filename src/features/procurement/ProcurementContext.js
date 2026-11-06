import { createContext, useContext } from 'react'
export const ProcurementContext=createContext(null)
export const useProcurement=()=>{const value=useContext(ProcurementContext);if(!value)throw new Error('Procurement context is unavailable.');return value}
