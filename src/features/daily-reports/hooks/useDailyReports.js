import { useContext } from 'react'
import { DailyReportsContext } from '../DailyReportsContext'

export default function useDailyReports() {
  const context = useContext(DailyReportsContext)
  if (!context) throw new Error('useDailyReports must be used within DailyReportsFeatureLayout.')
  return context
}
