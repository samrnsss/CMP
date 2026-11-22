import { useState } from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { progressData } from '../../../data/dashboard'
import './DashboardComponents.css'

export default function ProgressChart() {
  const [period, setPeriod] = useState('6 months')
  const visibleData = period === '3 months' ? progressData.slice(-3) : progressData
  return <section className="dashboard-card progress-card"><div className="card-heading"><div><h2>Project Progress Overview</h2><p>Planning baseline · historical snapshots are not maintained by current mock state</p></div><select aria-label="Progress period" value={period} onChange={event => setPeriod(event.target.value)}><option>6 months</option><option>3 months</option></select></div><div className="chart-legend"><span><i className="legend-dot planned"/>Planned</span><span><i className="legend-dot actual"/>Actual</span></div><div className="progress-chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={visibleData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}><CartesianGrid stroke="#EDF0F2" vertical={false}/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill:'#626975', fontSize:12 }}/><YAxis domain={[0,100]} ticks={[0,25,50,75,100]} axisLine={false} tickLine={false} tick={{ fill:'#626975', fontSize:12 }} tickFormatter={v => `${v}%`}/><Tooltip formatter={value => `${value}%`} contentStyle={{ border:'1px solid #E5E7EB', borderRadius:8, fontSize:14 }}/><Legend content={() => null}/><Line type="monotone" dataKey="planned" name="Planned" stroke="#4B83D4" strokeWidth={2.5} dot={{ r:3, fill:'#4B83D4', strokeWidth:0 }}/><Line type="monotone" dataKey="actual" name="Actual" stroke="#F47721" strokeWidth={2.5} dot={{ r:3, fill:'#F47721', strokeWidth:0 }}/></LineChart></ResponsiveContainer></div></section>
}
