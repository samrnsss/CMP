import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { materialCategories, movementTypes, requestPriorities } from '../../../data/inventory'
import { InventoryButton, InventoryField, InventoryModal } from './InventoryUI'

const emptyMaterial = { name: '', category: 'Cement', unit: 'bags', description: '', minimumStock: '', reorderLevel: '', supplierId: '', unitCost: '', status: 'Active' }
const emptySupplier = { company: '', contact: '', phone: '', email: '', address: '', categories: [], paymentTerms: 'Net 30', rating: '4.0', status: 'Active' }

export function MaterialFormModal({ material, suppliers, onClose, onSave }) {
  const [values, setValues] = useState(material || emptyMaterial)
  const [error, setError] = useState('')
  const change = (key, value) => setValues(current => ({ ...current, [key]: value }))
  const submit = event => { event.preventDefault(); try { onSave(values); onClose() } catch (issue) { setError(issue.message) } }
  return <InventoryModal title={material ? 'Edit material' : 'Add material'} description="Maintain catalogue specifications and replenishment thresholds." onClose={onClose}>
    <form className="inventory-form" onSubmit={submit}>
      <div className="inventory-form-grid">
        <InventoryField label="Material name *"><input required value={values.name} onChange={e => change('name', e.target.value)} autoFocus/></InventoryField>
        <InventoryField label="Category *"><select value={values.category} onChange={e => change('category', e.target.value)}>{materialCategories.map(item => <option key={item}>{item}</option>)}</select></InventoryField>
        <InventoryField label="Unit of measurement *"><input required value={values.unit} onChange={e => change('unit', e.target.value)} placeholder="bags, tonnes, pieces"/></InventoryField>
        <InventoryField label="Preferred supplier"><select value={values.supplierId || ''} onChange={e => change('supplierId', e.target.value)}><option value="">Select supplier</option>{suppliers.filter(item => item.status === 'Active').map(item => <option key={item.id} value={item.id}>{item.company}</option>)}</select></InventoryField>
        <InventoryField label="Minimum stock level *"><input type="number" min="0.01" step="any" required value={values.minimumStock} onChange={e => change('minimumStock', e.target.value)}/></InventoryField>
        <InventoryField label="Reorder level *"><input type="number" min="0.01" step="any" required value={values.reorderLevel} onChange={e => change('reorderLevel', e.target.value)}/></InventoryField>
        <InventoryField label="Unit cost (₹) *"><input type="number" min="0.01" step="any" required value={values.unitCost} onChange={e => change('unitCost', e.target.value)}/></InventoryField>
        <InventoryField label="Catalogue status"><select value={values.status || 'Active'} onChange={e => change('status', e.target.value)}><option>Active</option><option>Inactive</option></select></InventoryField>
        <InventoryField label="Description *" className="inventory-field--wide"><textarea rows="3" required value={values.description} onChange={e => change('description', e.target.value)}/></InventoryField>
      </div>
      {error && <p className="inventory-form-error" role="alert">{error}</p>}
      <div className="inventory-form-actions"><InventoryButton type="button" variant="outline" onClick={onClose}>Cancel</InventoryButton><InventoryButton type="submit">{material ? 'Save changes' : 'Add material'}</InventoryButton></div>
    </form>
  </InventoryModal>
}

export function SupplierFormModal({ supplier, onClose, onSave }) {
  const [values, setValues] = useState(supplier ? { ...supplier, rating: String(supplier.rating) } : emptySupplier)
  const [error, setError] = useState('')
  const change = (key, value) => setValues(current => ({ ...current, [key]: value }))
  const toggleCategory = category => change('categories', values.categories.includes(category) ? values.categories.filter(item => item !== category) : [...values.categories, category])
  const submit = event => { event.preventDefault(); try { onSave(values); onClose() } catch (issue) { setError(issue.message) } }
  return <InventoryModal title={supplier ? 'Edit supplier' : 'Add supplier'} description="Keep supplier contacts, terms and supplied categories current." onClose={onClose}>
    <form className="inventory-form" onSubmit={submit}><div className="inventory-form-grid">
      <InventoryField label="Company name *"><input required value={values.company} onChange={e => change('company', e.target.value)}/></InventoryField>
      <InventoryField label="Contact person *"><input required value={values.contact} onChange={e => change('contact', e.target.value)}/></InventoryField>
      <InventoryField label="Phone number *"><input required value={values.phone} onChange={e => change('phone', e.target.value)}/></InventoryField>
      <InventoryField label="Email *"><input type="email" required value={values.email} onChange={e => change('email', e.target.value)}/></InventoryField>
      <InventoryField label="Payment terms *"><input required value={values.paymentTerms} onChange={e => change('paymentTerms', e.target.value)}/></InventoryField>
      <InventoryField label="Supplier rating (1–5) *"><input type="number" min="1" max="5" step="0.1" required value={values.rating} onChange={e => change('rating', e.target.value)}/></InventoryField>
      <InventoryField label="Status"><select value={values.status || 'Active'} onChange={e => change('status', e.target.value)}><option>Active</option><option>On Hold</option></select></InventoryField>
      <InventoryField label="Address *" className="inventory-field--wide"><textarea rows="2" required value={values.address} onChange={e => change('address', e.target.value)}/></InventoryField>
      <fieldset className="inventory-category-picks inventory-field--wide"><legend>Supplied material categories *</legend>{materialCategories.map(category => <label key={category}><input type="checkbox" checked={values.categories.includes(category)} onChange={() => toggleCategory(category)}/>{category}</label>)}</fieldset>
    </div>{error && <p className="inventory-form-error" role="alert">{error}</p>}<div className="inventory-form-actions"><InventoryButton type="button" variant="outline" onClick={onClose}>Cancel</InventoryButton><InventoryButton type="submit">{supplier ? 'Save changes' : 'Add supplier'}</InventoryButton></div></form>
  </InventoryModal>
}

export function StockActionModal({ row, stockRows = [], projects, materials, onClose, onSave }) {
  const [values, setValues] = useState({ action: 'Stock In', materialId: row?.materialId || '', projectId: row?.projectId || '', location: row?.location || '', stockId: row?.id || '', quantity: '', adjustment: '', destination: '', source: '', date: new Date().toISOString().slice(0, 10), note: '' })
  const [error, setError] = useState('')
  const rows = stockRows.filter(item => item.materialId === values.materialId && item.projectId === values.projectId)
  const selectedProject = projects.find(project => project.id === values.projectId)
  const change = (key, value) => setValues(current => ({ ...current, [key]: value, ...(key === 'materialId' ? { stockId: '' } : {}), ...(key === 'projectId' ? { stockId: '', location: '' } : {}), ...(key === 'location' ? { stockId: '' } : {}) }))
  const submit = event => { event.preventDefault(); try { onSave(values); onClose() } catch (issue) { setError(issue.message) } }
  return <InventoryModal title="Record stock activity" description="Receipts, issues and transfers are written to the stock movement ledger." onClose={onClose}>
    <form className="inventory-form" onSubmit={submit}><div className="inventory-form-grid">
      <InventoryField label="Activity *"><select value={values.action} onChange={e => change('action', e.target.value)}>{[...movementTypes, 'Reserve Stock', 'Release Reservation'].map(item => <option key={item}>{item}</option>)}</select></InventoryField>
      <InventoryField label="Material *"><select required value={values.materialId} onChange={e => change('materialId', e.target.value)}><option value="">Select material</option>{materials.map(item => <option key={item.id} value={item.id}>{item.name} · {item.id}</option>)}</select></InventoryField>
      <InventoryField label="Project *"><select required value={values.projectId} onChange={e => change('projectId', e.target.value)}><option value="">Select project</option>{projects.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></InventoryField>
      <InventoryField label="Storage location *"><select value={values.stockId} onChange={e => { const selected = rows.find(item => item.id === e.target.value); setValues(current => ({ ...current, stockId: e.target.value, location: selected?.location || (e.target.value ? current.location : '') })) }}><option value="">{values.action === 'Stock In' || values.action === 'Material Return' ? 'Add or choose a location' : 'Choose stock location'}</option>{rows.map(item => <option key={item.id} value={item.id}>{item.location} · available {item.available} {item.unit}</option>)}</select><input aria-label="Storage location" placeholder={selectedProject ? `${selectedProject.location} site store` : 'Storage location'} value={values.location} onChange={e => change('location', e.target.value)}/></InventoryField>
      {values.action === 'Stock Transfer' && <><InventoryField label="Destination project *"><select required value={values.destinationProjectId || values.projectId} onChange={e => setValues(current => ({ ...current, destinationProjectId: e.target.value }))}>{projects.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></InventoryField><InventoryField label="Destination location *"><input required value={values.destination} onChange={e => change('destination', e.target.value)} placeholder="Destination store"/></InventoryField></>}
      {(values.action === 'Stock In' || values.action === 'Material Return') && <InventoryField label="Source / return origin"><input value={values.source} onChange={e => change('source', e.target.value)} placeholder="Supplier or workfront"/></InventoryField>}
      {values.action === 'Stock Adjustment' ? <InventoryField label="Adjustment quantity *"><input type="number" step="any" required value={values.adjustment} onChange={e => change('adjustment', e.target.value)} placeholder="Use negative to reduce stock"/></InventoryField> : <InventoryField label="Quantity *"><input type="number" min="0.01" step="any" required value={values.quantity} onChange={e => change('quantity', e.target.value)}/></InventoryField>}
      <InventoryField label="Transaction date *"><input type="date" required value={values.date} onChange={e => change('date', e.target.value)}/></InventoryField>
      <InventoryField label="Note" className="inventory-field--wide"><textarea rows="2" value={values.note} onChange={e => change('note', e.target.value)} placeholder="Reference, reason or delivery details"/></InventoryField>
    </div>{error && <p className="inventory-form-error" role="alert">{error}</p>}<div className="inventory-form-actions"><InventoryButton type="button" variant="outline" onClick={onClose}>Cancel</InventoryButton><InventoryButton type="submit">Save stock activity</InventoryButton></div></form>
  </InventoryModal>
}

export function RequestFormModal({ projects, materials, onClose, onSave }) {
  const [values, setValues] = useState({ projectId: '', requiredDate: '', priority: 'Medium', remarks: '', lines: [{ materialId: '', quantity: '' }] })
  const [error, setError] = useState('')
  const updateLine = (index, key, value) => setValues(current => ({ ...current, lines: current.lines.map((line, i) => i === index ? { ...line, [key]: value, ...(key === 'materialId' ? { quantity: '' } : {}) } : line) }))
  const submit = event => { event.preventDefault(); try { onSave(values); onClose() } catch (issue) { setError(issue.message) } }
  return <InventoryModal title="Create material request" description="Specify the project, quantities and delivery date for the site team." onClose={onClose}>
    <form className="inventory-form" onSubmit={submit}><div className="inventory-form-grid">
      <InventoryField label="Project *"><select required value={values.projectId} onChange={e => setValues(current => ({ ...current, projectId: e.target.value }))}><option value="">Select project</option>{projects.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></InventoryField>
      <InventoryField label="Required delivery date *"><input type="date" required value={values.requiredDate} onChange={e => setValues(current => ({ ...current, requiredDate: e.target.value }))}/></InventoryField>
      <InventoryField label="Priority *"><select value={values.priority} onChange={e => setValues(current => ({ ...current, priority: e.target.value }))}>{requestPriorities.map(item => <option key={item}>{item}</option>)}</select></InventoryField>
      <InventoryField label="Request status"><select value={values.status || 'Pending Approval'} onChange={e => setValues(current => ({ ...current, status: e.target.value }))}><option>Pending Approval</option><option>Draft</option></select></InventoryField>
      <div className="inventory-request-lines inventory-field--wide"><div><strong>Requested materials</strong><InventoryButton type="button" variant="outline" onClick={() => setValues(current => ({ ...current, lines: [...current.lines, { materialId: '', quantity: '' }] }))}><Plus size={15}/>Add line</InventoryButton></div>{values.lines.map((line,index) => { const material=materials.find(item=>item.id===line.materialId); return <div className="inventory-request-line" key={index}><InventoryField label={`Material ${index+1} *`}><select required value={line.materialId} onChange={e=>updateLine(index,'materialId',e.target.value)}><option value="">Select material</option>{materials.map(item=><option key={item.id} value={item.id}>{item.name} · {item.id}</option>)}</select></InventoryField><InventoryField label={`Quantity ${material?`(${material.unit})`:''} *`}><input required type="number" min="0.01" step="any" value={line.quantity} onChange={e=>updateLine(index,'quantity',e.target.value)}/></InventoryField>{values.lines.length>1&&<button type="button" className="inventory-icon-button" aria-label={`Remove material line ${index+1}`} onClick={()=>setValues(current=>({...current,lines:current.lines.filter((_,i)=>i!==index)}))}><Trash2 size={16}/></button>}</div>})}</div>
      <InventoryField label="Remarks" className="inventory-field--wide"><textarea rows="3" value={values.remarks} onChange={e=>setValues(current=>({...current,remarks:e.target.value}))} placeholder="Workfront, delivery access, or other notes"/></InventoryField>
    </div>{error&&<p className="inventory-form-error" role="alert">{error}</p>}<div className="inventory-form-actions"><InventoryButton type="button" variant="outline" onClick={onClose}>Cancel</InventoryButton><InventoryButton type="submit">Submit request</InventoryButton></div></form>
  </InventoryModal>
}
