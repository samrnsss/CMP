import { initialMaterials, initialMovements, initialRequests, initialStock, initialSuppliers, materialCategories, requestPriorities, requestStatuses } from '../../data/inventory'

export const createInitialInventoryState = () => ({ materials: initialMaterials.map(item => ({ ...item })), stock: initialStock.map(item => ({ ...item })), movements: initialMovements.map(item => ({ ...item })), requests: initialRequests.map(item => ({ ...item, lines: item.lines.map(line => ({ ...line })) })), suppliers: initialSuppliers.map(item => ({ ...item, categories: [...item.categories] })) })
// Shared in-memory snapshot lets mock features such as Procurement post receipts
// through this service and keeps the result available when navigating back here.
let sharedInventoryState
const sharedInventoryListeners = new Set()
export const getSharedInventoryState = () => (sharedInventoryState ||= createInitialInventoryState())
export const setSharedInventoryState = state => {
  sharedInventoryState = state
  sharedInventoryListeners.forEach(listener => listener(state))
  return state
}
export const subscribeToSharedInventoryState = listener => { sharedInventoryListeners.add(listener); return () => sharedInventoryListeners.delete(listener) }
const nextId = (items, prefix, width = 3) => `${prefix}${String(Math.max(0, ...items.map(item => Number(item.id.match(/(\d+)$/)?.[1] || 0))) + 1).padStart(width, '0')}`
const requirePositive = value => Number.isFinite(Number(value)) && Number(value) > 0
const uniqueBy = (list, key, value, excluding) => !list.some(item => item.id !== excluding && String(item[key]).trim().toLowerCase() === String(value).trim().toLowerCase())

export const materialStatus = (material, available) => {
  const amount = Number(available)
  if (amount <= 0) return 'Out of Stock'
  if (amount <= Math.max(1, material.minimumStock * 0.4)) return 'Critical'
  if (amount <= material.minimumStock || amount <= material.reorderLevel) return 'Low Stock'
  return 'In Stock'
}

export const inventoryStockRows = state => state.stock.map(record => {
  const material = state.materials.find(item => item.id === record.materialId)
  return { ...record, material: material?.name || 'Archived material', category: material?.category || '—', unit: material?.unit || '—', unitCost: material?.unitCost || 0, value: (record.available + record.reserved) * (material?.unitCost || 0), status: material ? materialStatus(material, record.available) : 'Out of Stock' }
})

export const inventorySummary = state => {
  const stockRows = inventoryStockRows(state)
  const byMaterial = state.materials.map(material => ({ material, available: stockRows.filter(row => row.materialId === material.id).reduce((sum, row) => sum + row.available, 0) }))
  return { totalMaterials: state.materials.length, stockValue: stockRows.reduce((sum, row) => sum + row.value, 0), lowStock: byMaterial.filter(row => materialStatus(row.material, row.available) === 'Low Stock' || materialStatus(row.material, row.available) === 'Critical').length, outOfStock: byMaterial.filter(row => row.available <= 0).length, pendingRequests: state.requests.filter(request => request.status === 'Pending Approval').length, stockRows, lowStockMaterials: byMaterial.filter(row => ['Low Stock', 'Critical', 'Out of Stock'].includes(materialStatus(row.material, row.available))).sort((a,b) => a.available - b.available) }
}

export function createMaterialRecord(values, materials) {
  const clean = { ...values, name: String(values.name || '').trim(), description: String(values.description || '').trim(), minimumStock: Number(values.minimumStock), reorderLevel: Number(values.reorderLevel), unitCost: Number(values.unitCost) }
  if (!clean.name || !materialCategories.includes(clean.category) || !clean.unit || !clean.description || !requirePositive(clean.minimumStock) || !requirePositive(clean.reorderLevel) || !requirePositive(clean.unitCost)) throw new Error('Enter a name, category, unit, description, positive stock thresholds and unit cost.')
  if (clean.reorderLevel < clean.minimumStock) throw new Error('Reorder level must be equal to or greater than the minimum stock level.')
  if (!uniqueBy(materials, 'name', clean.name, values.id)) throw new Error('A material with this name already exists.')
  return { ...clean, id: values.id || nextId(materials, 'MAT-'), status: values.status || 'Active' }
}

export function createSupplierRecord(values, suppliers) {
  const clean = { ...values, company: String(values.company || '').trim(), contact: String(values.contact || '').trim(), phone: String(values.phone || '').trim(), email: String(values.email || '').trim(), address: String(values.address || '').trim(), categories: Array.isArray(values.categories) ? values.categories : [], rating: Number(values.rating) }
  if (!clean.company || !clean.contact || !clean.phone || !/^\S+@\S+\.\S+$/.test(clean.email) || !clean.address || !clean.categories.length || !clean.paymentTerms) throw new Error('Complete supplier details and select at least one material category.')
  if (!Number.isFinite(clean.rating) || clean.rating < 1 || clean.rating > 5) throw new Error('Supplier rating must be between 1 and 5.')
  if (!uniqueBy(suppliers, 'email', clean.email, values.id)) throw new Error('A supplier with this email already exists.')
  return { ...clean, id: values.id || nextId(suppliers, 'SUP-'), status: values.status || 'Active' }
}

export const deleteMaterialRecord = (state, materialId) => {
  if (state.stock.some(row => row.materialId === materialId) || state.movements.some(row => row.materialId === materialId) || state.requests.some(request => request.lines.some(line => line.materialId === materialId))) throw new Error('This material has stock or transaction history and cannot be deleted.')
  return { ...state, materials: state.materials.filter(item => item.id !== materialId) }
}

export function applyStockAction(state, values) {
  const material = state.materials.find(item => item.id === values.materialId)
  if (!material) throw new Error('Choose a valid material.')
  const isAdjustment = values.action === 'Stock Adjustment'
  if (isAdjustment ? !Number.isFinite(Number(values.adjustment)) || Number(values.adjustment) === 0 : !requirePositive(values.quantity)) throw new Error(isAdjustment ? 'Adjustment quantity must be a non-zero number.' : 'Quantity must be greater than zero.')
  const quantity = isAdjustment ? Math.abs(Number(values.adjustment)) : Number(values.quantity)
  if (!values.projectId || !String(values.location || '').trim()) throw new Error('Choose a project and enter a storage location.')
  const date = values.date || new Date().toISOString().slice(0, 10)
  const movements = [...state.movements]
  let stock = [...state.stock]
  const sourceRecord = stock.find(row => row.id === values.stockId) || stock.find(row => row.materialId === material.id && row.projectId === values.projectId && row.location === values.location)
  const destinationRecord = (projectId, location) => stock.find(row => row.materialId === material.id && row.projectId === projectId && row.location === location)
  let type = values.action
  let source = values.location
  let destination = values.location
  let stockId = sourceRecord?.id

  if (type === 'Stock In' || type === 'Material Return') {
    if (sourceRecord) stock = stock.map(row => row.id === sourceRecord.id ? { ...row, available: row.available + quantity, updatedAt: date } : row)
    else { const record = { id: nextId(stock, 'STK-'), materialId: material.id, projectId: values.projectId, location: values.location, available: quantity, reserved: 0, updatedAt: date }; stock.push(record); stockId = record.id }
    source = values.source || (type === 'Stock In' ? 'Supplier / Receiving' : 'Project return')
  } else if (type === 'Stock Out') {
    if (!sourceRecord || sourceRecord.available < quantity) throw new Error('There is not enough available stock at this location.')
    stock = stock.map(row => row.id === sourceRecord.id ? { ...row, available: row.available - quantity, updatedAt: date } : row)
    destination = values.destination || 'Project workfront'
  } else if (type === 'Stock Transfer') {
    if (!sourceRecord || sourceRecord.available < quantity) throw new Error('There is not enough available stock to transfer.')
    const targetProjectId = values.destinationProjectId || values.projectId
    if (!values.destination || (values.destination === values.location && targetProjectId === values.projectId)) throw new Error('Choose a different destination storage location.')
    const target = destinationRecord(targetProjectId, values.destination)
    stock = stock.map(row => row.id === sourceRecord.id ? { ...row, available: row.available - quantity, updatedAt: date } : row)
    if (target) stock = stock.map(row => row.id === target.id ? { ...row, available: row.available + quantity, updatedAt: date } : row)
    else { const record = { id: nextId(stock, 'STK-'), materialId: material.id, projectId: targetProjectId, location: values.destination, available: quantity, reserved: 0, updatedAt: date }; stock.push(record) }
    destination = values.destination
  } else if (type === 'Stock Adjustment') {
    if (!sourceRecord) throw new Error('Choose an existing stock record to adjust.')
    const adjusted = Number(values.adjustment)
    if (!Number.isFinite(adjusted) || adjusted === 0) throw new Error('Enter a non-zero adjustment quantity.')
    const nextAvailable = sourceRecord.available + adjusted
    if (nextAvailable < 0) throw new Error('Adjustment cannot make available stock negative.')
    stock = stock.map(row => row.id === sourceRecord.id ? { ...row, available: nextAvailable, updatedAt: date } : row)
    values = { ...values, quantity: adjusted }
    destination = adjusted > 0 ? 'Positive adjustment' : 'Inventory adjustment'
  } else if (type === 'Reserve Stock') {
    if (!sourceRecord || sourceRecord.available < quantity) throw new Error('There is not enough available stock to reserve.')
    stock = stock.map(row => row.id === sourceRecord.id ? { ...row, available: row.available - quantity, reserved: row.reserved + quantity, updatedAt: date } : row)
    type = 'Stock Adjustment'; values = { ...values, quantity: -quantity }; destination = 'Project reservation'
  } else if (type === 'Release Reservation') {
    if (!sourceRecord || sourceRecord.reserved < quantity) throw new Error('There is not enough reserved stock to release.')
    stock = stock.map(row => row.id === sourceRecord.id ? { ...row, available: row.available + quantity, reserved: row.reserved - quantity, updatedAt: date } : row)
    type = 'Stock Adjustment'; values = { ...values, quantity }; destination = 'Reservation released'
  } else throw new Error('Choose a valid stock action.')

  const movement = { id: nextId(movements, 'MOV-'), materialId: material.id, type, quantity: Number(values.quantity), source, destination, projectId: values.projectId, destinationProjectId: type === 'Stock Transfer' ? (values.destinationProjectId || values.projectId) : values.projectId, date, recordedBy: values.recordedBy || 'Alex Kumar', stockId, note: values.note || '' }
  return { ...state, stock, movements: [movement, ...movements] }
}

export function createMaterialRequest(values, state) {
  if (!values.projectId || !values.requiredDate || !requestPriorities.includes(values.priority) || !Array.isArray(values.lines) || !values.lines.length) throw new Error('Choose a project, delivery date, priority and at least one material.')
  const lines = values.lines.map(line => {
    const material = state.materials.find(item => item.id === line.materialId)
    if (!material || !requirePositive(line.quantity)) throw new Error('Each request line needs a valid material and quantity greater than zero.')
    return { materialId: material.id, quantity: Number(line.quantity), unit: material.unit, fulfilled: 0 }
  })
  if (new Set(lines.map(line => line.materialId)).size !== lines.length) throw new Error('Each material can appear only once in a request.')
  if (lines.some(line => !state.materials.some(material => material.id === line.materialId))) throw new Error('A requested material is no longer available.')
  return { id: `MR-2026-${String(Math.max(0, ...state.requests.map(item => Number(item.id.split('-').at(-1)) || 0)) + 1).padStart(3, '0')}`, projectId: values.projectId, requester: String(values.requester || 'Alex Kumar'), requiredDate: values.requiredDate, priority: values.priority, remarks: String(values.remarks || '').trim(), status: values.status === 'Draft' ? 'Draft' : 'Pending Approval', createdAt: new Date().toISOString().slice(0, 10), lines }
}

export function reviewMaterialRequest(state, requestId, status) {
  if (!['Pending Approval', 'Approved', 'Rejected'].includes(status) || !requestStatuses.includes(status)) throw new Error('Choose a valid request status.')
  const request = state.requests.find(item => item.id === requestId)
  if (!request || (status === 'Pending Approval' ? request.status !== 'Draft' : request.status !== 'Pending Approval')) throw new Error(status === 'Pending Approval' ? 'Only draft requests can be submitted.' : 'Only pending requests can be reviewed.')
  return { ...state, requests: state.requests.map(item => item.id === requestId ? { ...item, status, reviewedBy: 'Alex Kumar', reviewedAt: new Date().toISOString().slice(0, 10) } : item) }
}

export function fulfillMaterialRequest(state, requestId, quantities) {
  const request = state.requests.find(item => item.id === requestId)
  if (!request || !['Approved', 'Partially Fulfilled'].includes(request.status)) throw new Error('Only approved requests can be fulfilled.')
  let next = state
  const fulfilledLines = request.lines.map(line => ({ ...line }))
  for (let index = 0; index < fulfilledLines.length; index += 1) {
    const line = fulfilledLines[index]
    const remaining = line.quantity - (line.fulfilled || 0)
    const amount = quantities?.[line.materialId] == null ? remaining : Number(quantities[line.materialId])
    if (amount <= 0) continue
    if (amount > remaining) throw new Error('Fulfilled quantity cannot exceed the requested quantity.')
    let remainingToIssue = amount
    const stockRecords = next.stock.filter(row => row.materialId === line.materialId && row.projectId === request.projectId && row.available > 0)
    for (const stockRecord of stockRecords) {
      if (remainingToIssue <= 0) break
      const issued = Math.min(remainingToIssue, stockRecord.available)
      next = applyStockAction(next, { action: 'Stock Out', materialId: line.materialId, projectId: request.projectId, stockId: stockRecord.id, location: stockRecord.location, quantity: issued, destination: `Request ${request.id}`, date: new Date().toISOString().slice(0, 10), note: `Fulfilled material request ${request.id}` })
      remainingToIssue -= issued
    }
    if (remainingToIssue > 0) throw new Error(`Insufficient project stock for ${next.materials.find(item => item.id === line.materialId)?.name || line.materialId}.`)
    line.fulfilled = (line.fulfilled || 0) + amount
  }
  const allFulfilled = fulfilledLines.every(line => line.fulfilled >= line.quantity)
  const anyFulfilled = fulfilledLines.some(line => line.fulfilled > 0)
  return { ...next, requests: next.requests.map(item => item.id === requestId ? { ...item, lines: fulfilledLines, status: allFulfilled ? 'Fulfilled' : anyFulfilled ? 'Partially Fulfilled' : item.status } : item) }
}

export const getMaterialById = (state, id) => state.materials.find(item => item.id === id)
export const getSupplierById = (state, id) => state.suppliers.find(item => item.id === id)
export const getProjectStock = (state, projectId, materialId) => state.stock.filter(row => row.projectId === projectId && row.materialId === materialId).reduce((sum, row) => sum + row.available, 0)
