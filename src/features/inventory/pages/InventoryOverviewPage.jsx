import { AlertTriangle, ArrowRight, CircleDollarSign, ClipboardList, Package, Warehouse } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { consumptionByMonth } from '../../../data/inventory'
import { inventorySummary } from '../../../services/mock/inventoryService'
import { useInventory } from '../hooks/useInventory'
import { InventoryBadge, InventoryKpis, InventoryPageHeader, InventoryPanel } from '../components/InventoryUI'
import { formatCurrency, formatDate, formatNumber } from '../inventoryFormatters'

const palette = ['#F47721', '#4B83D4', '#22A06B', '#E9A23B', '#8B70C7', '#69A6A0', '#D95D64', '#87909D', '#A97751']

export default function InventoryOverviewPage() {
  const state = useInventory()
  const summary = inventorySummary(state)
  const categoryData = state.materials.map(material => ({ name: material.category, value: summary.stockRows.filter(row => row.materialId === material.id).reduce((sum, row) => sum + row.value, 0) })).reduce((acc, row) => { const current = acc.find(item => item.name === row.name); if (current) current.value += row.value; else acc.push(row); return acc }, []).filter(item => item.value > 0)
  const projectData = state.projects.map(project => ({ name: project.id, value: summary.stockRows.filter(row => row.projectId === project.id).reduce((sum, row) => sum + row.value, 0) }))
  const materialName = id => state.materials.find(item => item.id === id)?.name || id
  const projectName = id => state.projects.find(item => item.id === id)?.name || id
  const latestStock = [...summary.stockRows].sort((a,b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0,5)
  const latestMovements = state.movements.slice(0,5)
  return <div className="inventory-page"><InventoryPageHeader title="Materials & Inventory" description="Track construction materials, stock value and site replenishment across projects."/>
    <InventoryKpis items={[
      { label: 'Material types', value: summary.totalMaterials, detail: 'Active catalogue items', Icon: Package },
      { label: 'Total stock value', value: formatCurrency(summary.stockValue), detail: 'Available and reserved stock at unit cost', Icon: CircleDollarSign, tone: 'blue' },
      { label: 'Low stock items', value: summary.lowStock, detail: 'At or below reorder thresholds', Icon: AlertTriangle, tone: 'red' },
      { label: 'Out of stock', value: summary.outOfStock, detail: 'Materials with no available quantity', Icon: Warehouse, tone: 'red' },
      { label: 'Pending requests', value: summary.pendingRequests, detail: 'Awaiting approval', Icon: ClipboardList, tone: 'blue' },
    ]}/>
    <div className="inventory-overview-grid"><InventoryPanel title="Stock distribution by category" description="Inventory value across active project stores" className="inventory-chart-panel"><div className="inventory-chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categoryData} dataKey="value" nameKey="name" innerRadius="53%" outerRadius="82%" paddingAngle={2}>{categoryData.map((item,index)=><Cell key={item.name} fill={palette[index%palette.length]}/>)}</Pie><Tooltip formatter={(value,name)=>[formatCurrency(value),name]}/><Legend verticalAlign="bottom" height={34} wrapperStyle={{fontSize:12}}/></PieChart></ResponsiveContainer></div></InventoryPanel>
      <InventoryPanel title="Monthly material consumption" description="Consumption trend by major material group" className="inventory-chart-panel"><div className="inventory-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={consumptionByMonth} margin={{top:8,right:12,bottom:3,left:0}}><CartesianGrid stroke="#E9ECF0" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="month" tickLine={false} axisLine={false}/><YAxis tickLine={false} axisLine={false} width={42}/><Tooltip/><Legend/><Line type="monotone" dataKey="Cement" stroke="#F47721" strokeWidth={2.5} dot={{r:3}}/><Line type="monotone" dataKey="Steel" stroke="#4B83D4" strokeWidth={2.5} dot={{r:3}}/><Line type="monotone" dataKey="Finishes" stroke="#22A06B" strokeWidth={2.5} dot={{r:3}}/></LineChart></ResponsiveContainer></div></InventoryPanel>
    </div>
    <div className="inventory-overview-grid inventory-overview-grid--lower"><InventoryPanel title="Stock value by project" description="Current available inventory value, INR" className="inventory-chart-panel"><div className="inventory-chart inventory-chart--compact"><ResponsiveContainer width="100%" height="100%"><BarChart data={projectData} margin={{top:8,right:16,bottom:4,left:12}}><CartesianGrid stroke="#E9ECF0" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name" tickLine={false} axisLine={false}/><YAxis tickLine={false} axisLine={false} tickFormatter={value=>`₹${Math.round(value/100000)}L`} width={52}/><Tooltip formatter={value=>formatCurrency(value)}/><Bar dataKey="value" name="Stock value" fill="#4B83D4" radius={[6,6,0,0]} maxBarSize={62}/></BarChart></ResponsiveContainer></div></InventoryPanel>
      <InventoryPanel title="Replenishment alerts" description="Materials approaching minimum stock levels" action={<Link className="inventory-panel-link" to="/inventory/stock">View stock <ArrowRight size={14}/></Link>}><div className="inventory-alerts">{summary.lowStockMaterials.slice(0,5).map(({material,available})=>{const status=materialStatusFor(available,material);return <div className={`inventory-alert ${status==='Critical'||status==='Out of Stock'?'inventory-alert--critical':''}`} key={material.id}><span className="inventory-alert-mark"><AlertTriangle size={16}/></span><div className="inventory-mini-copy"><strong>{material.name}</strong><p>{formatNumber(available)} {material.unit} available · reorder at {formatNumber(material.reorderLevel)}</p></div><InventoryBadge value={status}/></div>})}{!summary.lowStockMaterials.length&&<p className="inventory-muted">All materials are above reorder levels.</p>}</div></InventoryPanel>
    </div>
    <div className="inventory-overview-bottom"><InventoryPanel title="Recently updated inventory" description="Latest project stock counts" action={<Link className="inventory-panel-link" to="/inventory/stock">Manage stock <ArrowRight size={14}/></Link>}><div className="inventory-mini-list">{latestStock.map(row=><div key={row.id}><div className="inventory-mini-copy"><strong>{row.material}</strong><small>{projectName(row.projectId)} · {row.location}</small></div><div className="inventory-mini-copy inventory-mini-copy--right"><strong>{formatNumber(row.available)} {row.unit}</strong><small>{formatDate(row.updatedAt)}</small></div><InventoryBadge value={row.status}/></div>)}</div></InventoryPanel>
      <InventoryPanel title="Recent stock movements" description="Latest receipts, issues and transfers" action={<Link className="inventory-panel-link" to="/inventory/movements">Movement history <ArrowRight size={14}/></Link>}><div className="inventory-mini-list">{latestMovements.map(row=><div key={row.id}><div className="inventory-mini-copy"><strong>{materialName(row.materialId)}</strong><small>{row.id} · {projectName(row.projectId)}</small></div><div className="inventory-mini-copy inventory-mini-copy--right"><strong>{row.type}</strong><small>{formatDate(row.date)}</small></div><InventoryBadge value={row.type}/></div>)}</div></InventoryPanel></div>
  </div>
}

function materialStatusFor(available, material) { if (available <= 0) return 'Out of Stock'; if (available <= material.minimumStock * .4) return 'Critical'; if (available <= material.minimumStock || available <= material.reorderLevel) return 'Low Stock'; return 'In Stock' }
