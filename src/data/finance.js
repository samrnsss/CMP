export const costCategories = ['Materials', 'Labour', 'Equipment', 'Subcontracting', 'Transportation', 'Site Operations', 'Permits and Approvals', 'Contingency', 'Other']
export const paymentMethods = ['Bank Transfer', 'UPI', 'Cheque', 'Cash', 'Other']

export const initialFinanceState = {
  budgets: [
    { id:'BUD-001', projectId:'NT-001', title:'Skyline project budget', total:8500000, allocations:{Materials:3400000,Labour:2500000,Equipment:1100000,Contingency:1500000}, startDate:'2025-01-15', endDate:'2027-08-30', status:'Active', description:'Approved project allocation', createdAt:'2025-01-15', updatedAt:'2025-01-15', revisions:[] },
    { id:'BUD-002', projectId:'NT-002', title:'Greenfield project budget', total:12000000, allocations:{Materials:4800000,Labour:3600000,Equipment:1800000,Contingency:1800000}, startDate:'2025-04-01', endDate:'2027-02-15', status:'Active', description:'Approved project allocation', createdAt:'2025-04-01', updatedAt:'2025-04-01', revisions:[] },
    { id:'BUD-003', projectId:'NT-003', title:'Riverside project budget', total:6500000, allocations:{Materials:2500000,Labour:2200000,Equipment:800000,Contingency:1000000}, startDate:'2024-10-10', endDate:'2027-04-20', status:'Active', description:'Approved project allocation', createdAt:'2024-10-10', updatedAt:'2024-10-10', revisions:[] },
  ],
  expenses: [
    {id:'EXP-001',projectId:'NT-001',title:'Structural works',category:'Materials',amount:2360000,date:'2026-10-20',vendor:'BuildCore Materials',status:'Approved',method:'Bank Transfer',reference:'STR-101',description:'Structural material package',documentName:''},
    {id:'EXP-002',projectId:'NT-001',title:'Site labour',category:'Labour',amount:1540000,date:'2026-10-25',vendor:'Civil works team',status:'Paid',method:'Bank Transfer',reference:'LAB-101',description:'Labour cost to date',documentName:''},
    {id:'EXP-003',projectId:'NT-002',title:'Foundation and piling',category:'Subcontracting',amount:2180000,date:'2026-10-22',vendor:'Foundation contractor',status:'Approved',method:'Bank Transfer',reference:'SUB-201',description:'Foundation package',documentName:''},
    {id:'EXP-004',projectId:'NT-003',title:'Interior finishes',category:'Materials',amount:1840000,date:'2026-10-28',vendor:'Finishes contractor',status:'Approved',method:'Bank Transfer',reference:'FIN-301',description:'Interior work package',documentName:''},
  ],
  invoices: [
    {id:'INV-001',type:'Client',projectId:'NT-001',party:'Skyline Living Pvt. Ltd.',issueDate:'2026-10-01',dueDate:'2026-11-15',lines:[{description:'Structure milestone',quantity:1,unitPrice:1500000}],tax:18,discount:0,status:'Approved',terms:'Net 45',notes:'Progress billing'},
    {id:'INV-002',type:'Supplier',projectId:'NT-002',party:'Tata Steel Distribution',issueDate:'2026-10-15',dueDate:'2026-11-20',lines:[{description:'Steel supply',quantity:8,unitPrice:62400}],tax:18,discount:0,status:'Approved',terms:'Net 30',notes:'Supplier invoice'},
  ],
  payments: [{id:'PAY-001',projectId:'NT-001',direction:'Outgoing',invoiceId:'',expenseId:'EXP-002',date:'2026-10-26',amount:1540000,method:'Bank Transfer',reference:'LAB-PAY-101',notes:'Labour cost settlement'}], activity: []
}
