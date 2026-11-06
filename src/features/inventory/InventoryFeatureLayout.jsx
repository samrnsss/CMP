import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { initialProjects } from '../../data/projects'
import { applyStockAction, createMaterialRecord, createMaterialRequest, createSupplierRecord, deleteMaterialRecord, fulfillMaterialRequest, getSharedInventoryState, reviewMaterialRequest, setSharedInventoryState, subscribeToSharedInventoryState } from '../../services/mock/inventoryService'
import { InventoryContext } from './InventoryContext'

export default function InventoryFeatureLayout() {
  const [state, setState] = useState(getSharedInventoryState)
  useEffect(() => subscribeToSharedInventoryState(setState), [])
  const commit = next => { setSharedInventoryState(next); setState(next); return next }
  const saveMaterial = values => {
    const record = createMaterialRecord(values, state.materials)
    commit({ ...getSharedInventoryState(), materials: values.id ? getSharedInventoryState().materials.map(item => item.id === values.id ? record : item) : [record, ...getSharedInventoryState().materials] })
    return record
  }
  const deleteMaterial = id => commit(deleteMaterialRecord(getSharedInventoryState(), id))
  const saveSupplier = values => {
    const record = createSupplierRecord(values, state.suppliers)
    commit({ ...getSharedInventoryState(), suppliers: values.id ? getSharedInventoryState().suppliers.map(item => item.id === values.id ? record : item) : [record, ...getSharedInventoryState().suppliers] })
    return record
  }
  const recordStockAction = values => {
    const next = commit(applyStockAction(getSharedInventoryState(), values))
    return next.movements[0]
  }
  const createRequest = values => {
    const current = getSharedInventoryState()
    const request = createMaterialRequest(values, current)
    commit({ ...current, requests: [request, ...current.requests] })
    return request
  }
  const reviewRequest = (id, status) => {
    const next = reviewMaterialRequest(getSharedInventoryState(), id, status)
    commit(next)
  }
  const submitRequest = id => reviewRequest(id, 'Pending Approval')
  const fulfillRequest = (id, quantities) => {
    const next = fulfillMaterialRequest(getSharedInventoryState(), id, quantities)
    commit(next)
  }
  return <InventoryContext.Provider value={{ ...state, projects: initialProjects, saveMaterial, deleteMaterial, saveSupplier, recordStockAction, createRequest, reviewRequest, submitRequest, fulfillRequest }}><Outlet /></InventoryContext.Provider>
}
