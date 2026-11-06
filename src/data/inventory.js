export const materialCategories = ['Cement', 'Steel', 'Sand', 'Aggregates', 'Bricks and Blocks', 'Electrical Materials', 'Plumbing Materials', 'Finishing Materials', 'Safety Equipment']
export const stockStatuses = ['In Stock', 'Low Stock', 'Critical', 'Out of Stock']
export const movementTypes = ['Stock In', 'Stock Out', 'Stock Transfer', 'Stock Adjustment', 'Material Return']
export const requestStatuses = ['Draft', 'Pending Approval', 'Approved', 'Rejected', 'Partially Fulfilled', 'Fulfilled']
export const requestPriorities = ['Low', 'Medium', 'High', 'Urgent']

export const initialSuppliers = [
  { id: 'SUP-001', company: 'BuildCore Materials Pvt. Ltd.', contact: 'Rajesh Shah', phone: '+91 22 4102 8800', email: 'sales@buildcore.in', address: 'Andheri East, Mumbai, Maharashtra', categories: ['Cement', 'Aggregates'], paymentTerms: 'Net 30', rating: 4.7, status: 'Active' },
  { id: 'SUP-002', company: 'Tata Steel Distribution', contact: 'Meenal Rao', phone: '+91 20 6678 2410', email: 'projects@tatasteel.in', address: 'Chakan MIDC, Pune, Maharashtra', categories: ['Steel'], paymentTerms: 'Net 45', rating: 4.8, status: 'Active' },
  { id: 'SUP-003', company: 'Western Quarry & Sand Co.', contact: 'Harish Patil', phone: '+91 22 2741 3900', email: 'orders@westernquarry.in', address: 'Panvel, Raigad, Maharashtra', categories: ['Sand', 'Aggregates'], paymentTerms: 'Net 15', rating: 4.4, status: 'Active' },
  { id: 'SUP-004', company: 'MahaBuild Blocks', contact: 'Sonal Deshmukh', phone: '+91 20 6720 1100', email: 'dispatch@mahabuild.in', address: 'Bhosari, Pune, Maharashtra', categories: ['Bricks and Blocks'], paymentTerms: 'Net 30', rating: 4.2, status: 'Active' },
  { id: 'SUP-005', company: 'Prime MEP Supplies', contact: 'Nikhil Menon', phone: '+91 22 4011 7722', email: 'sales@primemep.in', address: 'Lower Parel, Mumbai, Maharashtra', categories: ['Electrical Materials', 'Plumbing Materials'], paymentTerms: 'Net 30', rating: 4.5, status: 'Active' },
  { id: 'SUP-006', company: 'SafeSite Industrial', contact: 'Pooja Kulkarni', phone: '+91 20 4508 9990', email: 'hello@safesite.in', address: 'Wakad, Pune, Maharashtra', categories: ['Safety Equipment', 'Finishing Materials'], paymentTerms: 'Advance 20%, Net 30', rating: 4.1, status: 'On Hold' },
]

const catalogue = [
  ['MAT-001', 'OPC 53 Grade Cement', 'Cement', 'bags', 'Portland cement for structural concrete and masonry work.', 250, 400, 'SUP-001', 420],
  ['MAT-002', 'PPC Cement', 'Cement', 'bags', 'Pozzolana Portland cement for general construction.', 180, 300, 'SUP-001', 385],
  ['MAT-003', 'TMT Reinforcement Bar 12 mm', 'Steel', 'tonnes', 'Fe 500D reinforcement steel bars.', 18, 30, 'SUP-002', 62400],
  ['MAT-004', 'TMT Reinforcement Bar 16 mm', 'Steel', 'tonnes', 'Fe 500D reinforcement steel bars.', 15, 24, 'SUP-002', 62800],
  ['MAT-005', 'Washed River Sand', 'Sand', 'm³', 'Washed fine aggregate for concrete and plaster.', 80, 140, 'SUP-003', 1850],
  ['MAT-006', '20 mm Crushed Aggregate', 'Aggregates', 'm³', 'Machine crushed coarse aggregate for RCC.', 65, 110, 'SUP-003', 1420],
  ['MAT-007', 'AAC Block 600 × 200 × 150 mm', 'Bricks and Blocks', 'pieces', 'Lightweight autoclaved aerated concrete block.', 2500, 4200, 'SUP-004', 72],
  ['MAT-008', 'Solid Concrete Block 200 mm', 'Bricks and Blocks', 'pieces', 'Load-bearing solid concrete masonry block.', 1200, 2000, 'SUP-004', 48],
  ['MAT-009', 'Copper Wire 2.5 sq mm', 'Electrical Materials', 'coils', 'FRLS copper electrical cable, 90 m coil.', 40, 70, 'SUP-005', 2850],
  ['MAT-010', 'PVC Conduit 25 mm', 'Electrical Materials', 'lengths', 'Heavy duty electrical conduit, 3 m length.', 200, 350, 'SUP-005', 95],
  ['MAT-011', 'CPVC Pipe 25 mm', 'Plumbing Materials', 'lengths', 'SDR 11 CPVC plumbing pipe, 3 m length.', 120, 210, 'SUP-005', 245],
  ['MAT-012', 'Waterproofing Membrane', 'Finishing Materials', 'rolls', 'APP modified bitumen membrane, 3 mm.', 35, 60, 'SUP-006', 2150],
  ['MAT-013', 'Interior Emulsion Paint', 'Finishing Materials', 'litres', 'Low VOC washable interior finish, white base.', 180, 300, 'SUP-006', 265],
  ['MAT-014', 'Safety Helmet, ISI Certified', 'Safety Equipment', 'pieces', 'Adjustable HDPE helmet with chin strap.', 90, 150, 'SUP-006', 385],
  ['MAT-015', 'Nitrile Coated Safety Gloves', 'Safety Equipment', 'pairs', 'Abrasion resistant general-purpose work gloves.', 160, 260, 'SUP-006', 115],
]

export const initialMaterials = catalogue.map(([id, name, category, unit, description, minimumStock, reorderLevel, supplierId, unitCost]) => ({ id, name, category, unit, description, minimumStock, reorderLevel, supplierId, unitCost, status: 'Active' }))

export const initialStock = [
  { id: 'STK-001', materialId: 'MAT-001', projectId: 'NT-001', location: 'Tower A Site Store', available: 520, reserved: 80, updatedAt: '2026-11-06' },
  { id: 'STK-002', materialId: 'MAT-001', projectId: 'NT-002', location: 'Basement Warehouse', available: 130, reserved: 25, updatedAt: '2026-11-05' },
  { id: 'STK-003', materialId: 'MAT-003', projectId: 'NT-001', location: 'Tower A Rebar Yard', available: 22, reserved: 8, updatedAt: '2026-11-06' },
  { id: 'STK-004', materialId: 'MAT-003', projectId: 'NT-002', location: 'Zone B Laydown Yard', available: 11, reserved: 3, updatedAt: '2026-11-04' },
  { id: 'STK-005', materialId: 'MAT-005', projectId: 'NT-001', location: 'North Aggregate Bay', available: 94, reserved: 18, updatedAt: '2026-11-03' },
  { id: 'STK-006', materialId: 'MAT-006', projectId: 'NT-002', location: 'Crusher Stockpile', available: 48, reserved: 10, updatedAt: '2026-11-06' },
  { id: 'STK-007', materialId: 'MAT-007', projectId: 'NT-003', location: 'Block B Store', available: 1850, reserved: 220, updatedAt: '2026-11-05' },
  { id: 'STK-008', materialId: 'MAT-009', projectId: 'NT-001', location: 'MEP Container 2', available: 18, reserved: 8, updatedAt: '2026-11-06' },
  { id: 'STK-009', materialId: 'MAT-011', projectId: 'NT-003', location: 'Plumbing Store', available: 0, reserved: 0, updatedAt: '2026-11-02' },
  { id: 'STK-010', materialId: 'MAT-012', projectId: 'NT-002', location: 'Waterproofing Store', available: 22, reserved: 6, updatedAt: '2026-11-01' },
  { id: 'STK-011', materialId: 'MAT-013', projectId: 'NT-003', location: 'Finishes Store', available: 132, reserved: 28, updatedAt: '2026-11-06' },
  { id: 'STK-012', materialId: 'MAT-014', projectId: 'NT-001', location: 'Safety Cabin', available: 105, reserved: 12, updatedAt: '2026-11-05' },
  { id: 'STK-013', materialId: 'MAT-015', projectId: 'NT-002', location: 'PPE Store', available: 74, reserved: 16, updatedAt: '2026-11-04' },
  { id: 'STK-014', materialId: 'MAT-002', projectId: 'NT-003', location: 'Block A Site Store', available: 248, reserved: 38, updatedAt: '2026-11-06' },
  { id: 'STK-015', materialId: 'MAT-004', projectId: 'NT-002', location: 'Steel Yard East', available: 7, reserved: 2, updatedAt: '2026-11-03' },
  { id: 'STK-016', materialId: 'MAT-010', projectId: 'NT-001', location: 'MEP Container 1', available: 248, reserved: 30, updatedAt: '2026-11-05' },
]

export const initialMovements = [
  { id: 'MOV-1042', materialId: 'MAT-001', type: 'Stock In', quantity: 200, source: 'Mumbai Central Depot', destination: 'Tower A Site Store', projectId: 'NT-001', date: '2026-11-06', recordedBy: 'Neha Kulkarni', stockId: 'STK-001' },
  { id: 'MOV-1041', materialId: 'MAT-009', type: 'Stock Out', quantity: 6, source: 'MEP Container 2', destination: 'Tower A · Level 12', projectId: 'NT-001', date: '2026-11-06', recordedBy: 'Aarav Mehta', stockId: 'STK-008' },
  { id: 'MOV-1040', materialId: 'MAT-007', type: 'Stock Transfer', quantity: 300, source: 'Block B Store', destination: 'Block A Store', projectId: 'NT-003', date: '2026-11-05', recordedBy: 'Sana Khan', stockId: 'STK-007' },
  { id: 'MOV-1039', materialId: 'MAT-003', type: 'Stock In', quantity: 8, source: 'Pune Steel Hub', destination: 'Tower A Rebar Yard', projectId: 'NT-001', date: '2026-11-05', recordedBy: 'Neha Kulkarni', stockId: 'STK-003' },
  { id: 'MOV-1038', materialId: 'MAT-013', type: 'Stock Out', quantity: 24, source: 'Finishes Store', destination: 'Block B · Level 6', projectId: 'NT-003', date: '2026-11-04', recordedBy: 'Rohan Iyer', stockId: 'STK-011' },
  { id: 'MOV-1037', materialId: 'MAT-006', type: 'Stock Adjustment', quantity: -4, source: 'Crusher Stockpile', destination: 'Inventory adjustment', projectId: 'NT-002', date: '2026-11-03', recordedBy: 'Vikram Joshi', stockId: 'STK-006' },
  { id: 'MOV-1036', materialId: 'MAT-005', type: 'Material Return', quantity: 12, source: 'Tower A · Level 10', destination: 'North Aggregate Bay', projectId: 'NT-001', date: '2026-11-02', recordedBy: 'Neha Kulkarni', stockId: 'STK-005' },
]

export const initialRequests = [
  { id: 'MR-2026-018', projectId: 'NT-002', requester: 'Vikram Joshi', requiredDate: '2026-11-12', priority: 'Urgent', remarks: 'Required before pile cap pour, Zone B.', status: 'Pending Approval', createdAt: '2026-11-06', lines: [{ materialId: 'MAT-003', quantity: 12, unit: 'tonnes' }, { materialId: 'MAT-001', quantity: 160, unit: 'bags' }] },
  { id: 'MR-2026-017', projectId: 'NT-001', requester: 'Neha Kulkarni', requiredDate: '2026-11-10', priority: 'High', remarks: 'Level 17 slab reinforcement and pour.', status: 'Approved', createdAt: '2026-11-05', lines: [{ materialId: 'MAT-004', quantity: 6, unit: 'tonnes' }] },
  { id: 'MR-2026-016', projectId: 'NT-003', requester: 'Sana Khan', requiredDate: '2026-11-16', priority: 'Medium', remarks: 'Block B bathroom riser installation.', status: 'Partially Fulfilled', createdAt: '2026-11-04', lines: [{ materialId: 'MAT-011', quantity: 30, unit: 'lengths', fulfilled: 8 }] },
  { id: 'MR-2026-015', projectId: 'NT-001', requester: 'Aarav Mehta', requiredDate: '2026-11-08', priority: 'Medium', remarks: 'Safety replenishment for new crew.', status: 'Fulfilled', createdAt: '2026-11-02', lines: [{ materialId: 'MAT-014', quantity: 20, unit: 'pieces', fulfilled: 20 }] },
  { id: 'MR-2026-014', projectId: 'NT-002', requester: 'Priya Nair', requiredDate: '2026-11-07', priority: 'Low', remarks: 'Alternate brand proposed; please review.', status: 'Rejected', createdAt: '2026-11-01', lines: [{ materialId: 'MAT-012', quantity: 15, unit: 'rolls' }] },
  { id: 'MR-2026-013', projectId: 'NT-003', requester: 'Rohan Iyer', requiredDate: '2026-11-20', priority: 'Low', remarks: 'Finish coat for Block B common areas.', status: 'Draft', createdAt: '2026-10-31', lines: [{ materialId: 'MAT-013', quantity: 40, unit: 'litres' }] },
]

export const consumptionByMonth = [
  { month: 'Jun', Cement: 510, Steel: 52, Finishes: 190 }, { month: 'Jul', Cement: 580, Steel: 61, Finishes: 225 },
  { month: 'Aug', Cement: 620, Steel: 58, Finishes: 248 }, { month: 'Sep', Cement: 590, Steel: 66, Finishes: 280 },
  { month: 'Oct', Cement: 665, Steel: 70, Finishes: 310 }, { month: 'Nov', Cement: 430, Steel: 48, Finishes: 220 },
]
