export const initialProcurementState = {
  requests: [
    { id:'PR-2026-018', projectId:'NT-002', requester:'Vikram Joshi', requiredDate:'2026-11-14', priority:'Urgent', description:'Steel reinforcement for pile cap pour, Zone B.', status:'Pending Approval', lines:[{materialId:'MAT-003', quantity:12}] },
    { id:'PR-2026-017', projectId:'NT-001', requester:'Neha Kulkarni', requiredDate:'2026-11-18', priority:'High', description:'Level 17 slab reinforcement.', status:'Approved', lines:[{materialId:'MAT-004', quantity:6}] },
    { id:'PR-2026-016', projectId:'NT-003', requester:'Sana Khan', requiredDate:'2026-11-21', priority:'Medium', description:'Bathroom riser installation.', status:'Draft', lines:[{materialId:'MAT-011', quantity:30}] },
  ],
  suppliers: [],
  quotations: [
    { id:'RFQ-2026-008', title:'TMT steel · 12 tonnes', projectId:'NT-002', materialId:'MAT-003', quantity:12, dueDate:'2026-11-14', status:'Comparing', quotes:[{supplierId:'SUP-002', unitPrice:61800, deliveryDays:4, terms:'Net 45'},{supplierId:'SUP-001', unitPrice:62400, deliveryDays:6, terms:'Net 30'}] },
    { id:'RFQ-2026-007', title:'OPC cement · 160 bags', projectId:'NT-001', materialId:'MAT-001', quantity:160, dueDate:'2026-11-12', status:'Awarded', selectedSupplierId:'SUP-001', quotes:[{supplierId:'SUP-001', unitPrice:420, deliveryDays:2, terms:'Net 30'},{supplierId:'SUP-003', unitPrice:435, deliveryDays:3, terms:'Net 15'}] },
  ],
  orders: [
    { id:'PO-2026-042', supplierId:'SUP-002', projectId:'NT-002', orderDate:'2026-11-04', expectedDate:'2026-11-12', paymentTerms:'Net 45', taxRate:18, status:'Sent', lines:[{materialId:'MAT-003', quantity:8, receivedQuantity:0, damagedQuantity:0, unitPrice:62400}] },
    { id:'PO-2026-041', supplierId:'SUP-001', projectId:'NT-001', orderDate:'2026-11-02', expectedDate:'2026-11-10', paymentTerms:'Net 30', taxRate:18, status:'Partially Received', lines:[{materialId:'MAT-001', quantity:200, receivedQuantity:120, damagedQuantity:2, unitPrice:420}] },
    { id:'PO-2026-040', supplierId:'SUP-005', projectId:'NT-003', orderDate:'2026-10-24', expectedDate:'2026-11-02', paymentTerms:'Net 30', taxRate:18, status:'Completed', lines:[{materialId:'MAT-011', quantity:60, receivedQuantity:60, damagedQuantity:0, unitPrice:245}] },
    { id:'PO-2026-043', supplierId:'SUP-003', projectId:'NT-001', orderDate:'2026-11-06', expectedDate:'2026-11-15', paymentTerms:'Net 15', taxRate:18, status:'Pending Approval', lines:[{materialId:'MAT-005', quantity:40, receivedQuantity:0, damagedQuantity:0, unitPrice:1850}] },
  ],
  deliveries: [
    { id:'DLV-2026-021', orderId:'PO-2026-041', date:'2026-11-06', note:'First truck received; 2 bags damaged.', location:'Tower A Site Store', received:{'MAT-001':122}, damaged:{'MAT-001':2}, missing:{'MAT-001':0} },
  ],
  activity: [
    { id:'ACT-1', date:'2026-11-06', text:'120 bags OPC Cement received against PO-2026-041', type:'Delivery' },
    { id:'ACT-2', date:'2026-11-06', text:'PO-2026-043 submitted for approval', type:'Approval' },
    { id:'ACT-3', date:'2026-11-05', text:'RFQ-2026-008 quotations received from 2 suppliers', type:'Quotation' },
    { id:'ACT-4', date:'2026-11-04', text:'PO-2026-042 sent to Tata Steel Distribution', type:'Purchase order' },
  ],
}
