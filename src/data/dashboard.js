export const dashboardKpis = [
  { label: 'Active Projects', value: '12', change: '+2.4%', comparison: 'vs last month', icon: 'projects', tone: 'orange', to: '/projects' },
  { label: 'Total Workforce', value: '486', change: '+8.1%', comparison: 'vs last month', icon: 'workforce', tone: 'blue', to: '/workforce' },
  { label: 'Overall Project Completion', value: '68.4%', change: '+3.6%', comparison: 'vs last month', icon: 'completion', tone: 'green', to: '/reports' },
  { label: 'Budget Utilisation', value: '72.8%', change: '+1.2%', comparison: 'vs last month', icon: 'budget', tone: 'purple', to: '/finance' },
]

export const progressData = [
  { month: 'Jun', planned: 49, actual: 46 },
  { month: 'Jul', planned: 54, actual: 52 },
  { month: 'Aug', planned: 59, actual: 55 },
  { month: 'Sep', planned: 64, actual: 61 },
  { month: 'Oct', planned: 69, actual: 66 },
  { month: 'Nov', planned: 74, actual: 68 },
]

export const activeProjects = [
  { id: 'NT-2401', name: 'Riverside Heights', location: 'Pune, Maharashtra', manager: 'Aarav Mehta', completion: 78, budget: 184000000, status: 'On track' },
  { id: 'NT-2402', name: 'Eastline Logistics Park', location: 'Navi Mumbai, Maharashtra', manager: 'Priya Nair', completion: 54, budget: 126500000, status: 'At risk' },
  { id: 'NT-2403', name: 'Cedar Grove Residences', location: 'Bengaluru, Karnataka', manager: 'Rohan Iyer', completion: 91, budget: 98500000, status: 'On track' },
  { id: 'NT-2404', name: 'Central Medical Pavilion', location: 'Hyderabad, Telangana', manager: 'Ananya Rao', completion: 32, budget: 212000000, status: 'Delayed' },
  { id: 'NT-2405', name: 'Northgate Business Centre', location: 'Gurugram, Haryana', manager: 'Kabir Singh', completion: 67, budget: 157500000, status: 'On track' },
]

export const resourceMetrics = [
  { label: 'Workforce deployment', value: '486 / 620', detail: '78% of planned capacity', percent: 78, tone: 'orange', to: '/workforce' },
  { label: 'Equipment utilisation', value: '84%', detail: 'Across 96 active units', percent: 84, tone: 'blue', to: '/resources' },
  { label: 'Material availability', value: '92%', detail: 'Critical materials in stock', percent: 92, tone: 'green', to: '/inventory' },
  { label: 'Pending procurement', value: '18 orders', detail: '₹2.84 Cr awaiting action', percent: 42, tone: 'purple', to: '/procurement' },
]

export const riskAlerts = [
  { id: 'R-118', severity: 'High', title: 'Concrete pour approval overdue', project: 'Eastline Logistics Park', detail: 'Structural works · 2 days overdue', time: 'Today, 9:20 AM', to: '/issues' },
  { id: 'R-115', severity: 'Medium', title: 'Crane inspection due this week', project: 'Riverside Heights', detail: 'Equipment safety · Due 21 Nov', time: 'Today, 8:45 AM', to: '/issues' },
  { id: 'R-109', severity: 'Low', title: 'Steel delivery confirmation pending', project: 'Central Medical Pavilion', detail: 'Procurement · Supplier response needed', time: 'Yesterday', to: '/procurement' },
]

export const upcomingActivities = [
  { date: '18', month: 'NOV', type: 'Milestone', title: 'Level 12 slab completion', project: 'Riverside Heights', time: '10:00 AM', to: '/projects/NT-2401' },
  { date: '19', month: 'NOV', type: 'Inspection', title: 'Fire safety systems review', project: 'Central Medical Pavilion', time: '2:30 PM', to: '/projects/NT-2404' },
  { date: '21', month: 'NOV', type: 'Delivery', title: 'Precast beam delivery · Zone B', project: 'Eastline Logistics Park', time: '8:00 AM', to: '/projects/NT-2402' },
  { date: '24', month: 'NOV', type: 'Deadline', title: 'Submit monthly progress report', project: 'All active projects', time: '5:00 PM', to: '/daily-reports' },
]

export const formatINR = amount => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 1, notation: 'compact' }).format(amount)
