import { ProjectStatusBadge } from './ProjectUI'
import './ProjectDataTable.css'

export default function ProjectDataTable({ columns, rows, emptyMessage = 'No records to show.' }) {
  if (!rows.length) return <div className="project-data-empty">{emptyMessage}</div>
  return <div className="project-data-table-wrap"><table className="project-data-table"><thead><tr>{columns.map(column => <th key={column.key}>{column.label}</th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={row.id ?? row.name ?? row.title ?? rowIndex}>{columns.map(column => <td key={column.key}>{column.status ? <ProjectStatusBadge status={row[column.key]}/> : row[column.key]}</td>)}</tr>)}</tbody></table></div>
}
