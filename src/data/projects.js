export const initialProjects = [
  {
    id: 'NT-001', name: 'Skyline Residency', type: 'Residential', description: 'A premium residential tower with community amenities and structured parking.', location: 'Mumbai', client: 'Skyline Living Pvt. Ltd.', manager: 'Aarav Mehta', siteEngineer: 'Neha Kulkarni',
    startDate: '2025-01-15', expectedCompletion: '2027-08-30', progress: 68, budget: 8500000, spent: 5720000, currency: 'INR', status: 'In Progress', workforceCount: 84,
  },
  {
    id: 'NT-002', name: 'Greenfield Commercial Complex', type: 'Commercial', description: 'A mixed-use commercial complex with office floors, retail frontage and basement parking.', location: 'Pune', client: 'Greenfield Developments', manager: 'Priya Nair', siteEngineer: 'Vikram Joshi',
    startDate: '2025-04-01', expectedCompletion: '2027-02-15', progress: 42, budget: 12000000, spent: 4960000, currency: 'INR', status: 'In Progress', workforceCount: 112,
  },
  {
    id: 'NT-003', name: 'Riverside Apartments', type: 'Residential', description: 'Two residential blocks with landscaped open space and shared resident facilities.', location: 'Navi Mumbai', client: 'Riverside Housing Group', manager: 'Rohan Iyer', siteEngineer: 'Sana Khan',
    startDate: '2024-10-10', expectedCompletion: '2027-04-20', progress: 84, budget: 6500000, spent: 5330000, currency: 'INR', status: 'Near Completion', workforceCount: 46,
  },
]

export const projectWorkspaceData = {
  'NT-001': {
    milestones: [
      { name: 'Podium structure complete', date: '2026-10-25', status: 'Complete' },
      { name: 'Level 18 slab pour', date: '2026-12-08', status: 'Upcoming' },
      { name: 'Facade installation, east elevation', date: '2026-12-19', status: 'Upcoming' },
    ],
    activities: [
      { date: 'Today, 10:42 AM', text: 'Level 16 reinforcement inspection signed off', by: 'Neha Kulkarni' },
      { date: 'Yesterday, 4:18 PM', text: 'Concrete delivery received for Tower A', by: 'Site team' },
      { date: '03 Nov, 11:05 AM', text: 'Revised facade shop drawings uploaded', by: 'Aarav Mehta' },
    ],
    tasks: [
      { name: 'Level 17 formwork installation', assignee: 'R. Pawar', due: '2026-11-28', status: 'In Progress' },
      { name: 'Tower A electrical conduit inspection', assignee: 'Neha Kulkarni', due: '2026-11-29', status: 'Scheduled' },
      { name: 'Submit facade material sample', assignee: 'Aarav Mehta', due: '2026-12-02', status: 'Needs Review' },
    ],
    workforce: [{ role: 'Civil crew', people: 38, shift: 'Day' }, { role: 'Electrical crew', people: 22, shift: 'Day' }, { role: 'Finishing crew', people: 18, shift: 'Day' }, { role: 'Safety & supervision', people: 6, shift: 'Day' }],
    materials: [{ name: 'M30 ready-mix concrete', required: '420 m³', available: '286 m³', status: 'Reorder soon' }, { name: 'TMT reinforcement steel', required: '68 t', available: '54 t', status: 'Available' }, { name: 'AAC blocks', required: '24,000 pcs', available: '18,600 pcs', status: 'Available' }],
    equipment: [{ name: 'Tower crane TC-04', category: 'Lifting', condition: 'Operational', utilisation: 86 }, { name: 'Concrete pump CP-12', category: 'Concrete', condition: 'Operational', utilisation: 72 }, { name: 'Passenger hoist PH-02', category: 'Access', condition: 'Inspection due', utilisation: 91 }],
    expenses: [{ category: 'Structure & concrete', amount: 2360000 }, { category: 'Labour & subcontractors', amount: 1540000 }, { category: 'Materials & finishes', amount: 1180000 }, { category: 'Plant & logistics', amount: 640000 }],
    documents: [{ name: 'Structural drawings · Rev 06', type: 'Drawing', updated: '04 Nov 2026', owner: 'Aarav Mehta' }, { name: 'Concrete pour checklist · Level 16', type: 'Inspection', updated: '05 Nov 2026', owner: 'Neha Kulkarni' }, { name: 'Facade package · Work order', type: 'Contract', updated: '03 Nov 2026', owner: 'Procurement team' }],
    issues: [{ title: 'Facade bracket sample approval', severity: 'Medium', owner: 'Aarav Mehta', due: '24 Nov 2026', status: 'Open' }, { title: 'Hoist PH-02 service certificate', severity: 'Low', owner: 'Neha Kulkarni', due: '26 Nov 2026', status: 'In Review' }],
    reports: [{ name: 'Daily site report · 5 Nov', date: '05 Nov 2026', author: 'Neha Kulkarni' }, { name: 'Weekly progress summary · Week 45', date: '04 Nov 2026', author: 'Aarav Mehta' }],
  },
  'NT-002': {
    milestones: [{ name: 'Foundation and pile caps', date: '2026-12-05', status: 'Upcoming' }, { name: 'Basement slab, Zone A', date: '2026-12-22', status: 'Upcoming' }, { name: 'Ground floor transfer slab', date: '2027-01-18', status: 'Upcoming' }],
    activities: [{ date: 'Today, 9:10 AM', text: 'Pile integrity test completed in Zone C', by: 'Vikram Joshi' }, { date: 'Yesterday, 3:35 PM', text: 'Excavation survey accepted', by: 'Priya Nair' }, { date: '03 Nov, 2:00 PM', text: 'Safety induction completed for new subcontractor', by: 'Safety team' }],
    tasks: [{ name: 'Complete pile cap reinforcement, Zone B', assignee: 'Vikram Joshi', due: '2026-11-27', status: 'In Progress' }, { name: 'Dewatering pump maintenance', assignee: 'Facilities crew', due: '2026-11-30', status: 'Scheduled' }, { name: 'Basement waterproofing method review', assignee: 'Priya Nair', due: '2026-12-03', status: 'Needs Review' }],
    workforce: [{ role: 'Civil & piling crew', people: 58, shift: 'Day' }, { role: 'Excavation operators', people: 24, shift: 'Day' }, { role: 'Electrical crew', people: 18, shift: 'Day' }, { role: 'Safety & supervision', people: 12, shift: 'Day' }],
    materials: [{ name: 'Reinforcement steel', required: '110 t', available: '72 t', status: 'Reorder soon' }, { name: 'Piling concrete', required: '860 m³', available: '310 m³', status: 'Available' }, { name: 'Waterproofing membrane', required: '3,200 m²', available: '900 m²', status: 'On order' }],
    equipment: [{ name: 'Hydraulic piling rig PR-08', category: 'Piling', condition: 'Operational', utilisation: 89 }, { name: 'Crawler excavator EX-21', category: 'Earthworks', condition: 'Operational', utilisation: 76 }, { name: 'Dewatering pump DP-03', category: 'Pumping', condition: 'Maintenance scheduled', utilisation: 68 }],
    expenses: [{ category: 'Foundations & piling', amount: 2180000 }, { category: 'Earthworks & disposal', amount: 1280000 }, { category: 'Materials', amount: 940000 }, { category: 'Site setup & safety', amount: 560000 }],
    documents: [{ name: 'Geotechnical investigation · Rev 02', type: 'Report', updated: '03 Nov 2026', owner: 'Priya Nair' }, { name: 'Pile integrity test results · Zone C', type: 'Inspection', updated: '05 Nov 2026', owner: 'Vikram Joshi' }, { name: 'Dewatering subcontract · PO 0148', type: 'Contract', updated: '02 Nov 2026', owner: 'Procurement team' }],
    issues: [{ title: 'Waterproofing membrane lead time confirmation', severity: 'High', owner: 'Priya Nair', due: '23 Nov 2026', status: 'Open' }, { title: 'North boundary soil disposal access', severity: 'Medium', owner: 'Vikram Joshi', due: '27 Nov 2026', status: 'In Review' }],
    reports: [{ name: 'Daily site report · 5 Nov', date: '05 Nov 2026', author: 'Vikram Joshi' }, { name: 'Piling progress report · Zone C', date: '04 Nov 2026', author: 'Priya Nair' }],
  },
  'NT-003': {
    milestones: [{ name: 'External painting complete', date: '2026-11-26', status: 'Upcoming' }, { name: 'Lift commissioning, Block B', date: '2026-12-04', status: 'Upcoming' }, { name: 'Handover inspection', date: '2026-12-12', status: 'Upcoming' }],
    activities: [{ date: 'Today, 11:20 AM', text: 'Apartment snag list closed on Block A, Level 8', by: 'Sana Khan' }, { date: 'Yesterday, 1:50 PM', text: 'Lift safety test booked with inspector', by: 'Rohan Iyer' }, { date: '03 Nov, 9:30 AM', text: 'Landscape lighting mock-up approved', by: 'Client representative' }],
    tasks: [{ name: 'Close Block B apartment snags', assignee: 'Sana Khan', due: '2026-11-25', status: 'In Progress' }, { name: 'Complete driveway paver installation', assignee: 'Landscape crew', due: '2026-11-29', status: 'Scheduled' }, { name: 'Compile handover O&M manuals', assignee: 'Rohan Iyer', due: '2026-12-06', status: 'Needs Review' }],
    workforce: [{ role: 'Finishing crew', people: 18, shift: 'Day' }, { role: 'MEP commissioning', people: 14, shift: 'Day' }, { role: 'Landscape crew', people: 10, shift: 'Day' }, { role: 'Quality & supervision', people: 4, shift: 'Day' }],
    materials: [{ name: 'Interior paint, low VOC', required: '1,800 L', available: '1,240 L', status: 'Available' }, { name: 'Landscape pavers', required: '2,400 m²', available: '1,950 m²', status: 'Available' }, { name: 'Lift control panels', required: '2 sets', available: '1 set', status: 'On order' }],
    equipment: [{ name: 'Passenger lift commissioning kit', category: 'Testing', condition: 'Operational', utilisation: 71 }, { name: 'Mobile scaffold MS-06', category: 'Access', condition: 'Operational', utilisation: 64 }, { name: 'Thermal camera TH-02', category: 'Inspection', condition: 'Operational', utilisation: 42 }],
    expenses: [{ category: 'Interior finishes', amount: 1840000 }, { category: 'MEP & commissioning', amount: 1460000 }, { category: 'Landscape & external works', amount: 980000 }, { category: 'Quality & handover', amount: 1050000 }],
    documents: [{ name: 'Apartment snag register · Block B', type: 'Quality', updated: '05 Nov 2026', owner: 'Sana Khan' }, { name: 'Lift commissioning checklist', type: 'Inspection', updated: '04 Nov 2026', owner: 'Rohan Iyer' }, { name: 'Landscape lighting mock-up approval', type: 'Approval', updated: '03 Nov 2026', owner: 'Client representative' }],
    issues: [{ title: 'Lift control panel delivery to Block B', severity: 'Medium', owner: 'Rohan Iyer', due: '27 Nov 2026', status: 'In Review' }],
    reports: [{ name: 'Daily site report · 5 Nov', date: '05 Nov 2026', author: 'Sana Khan' }, { name: 'Handover readiness review', date: '04 Nov 2026', author: 'Rohan Iyer' }],
  },
}

export const projectTypes = ['Residential', 'Commercial', 'Infrastructure', 'Institutional']
export const projectManagers = ['Aarav Mehta', 'Priya Nair', 'Rohan Iyer', 'Ananya Rao', 'Kabir Singh']
export const siteEngineers = ['Neha Kulkarni', 'Vikram Joshi', 'Sana Khan', 'Rahul Pawar', 'Meera Desai']
