import { useContext } from 'react'
import { WorkforceContext } from '../WorkforceContext'

export default function useWorkforce() {
  const context=useContext(WorkforceContext)
  if(!context)throw new Error('useWorkforce must be used inside WorkforceFeatureLayout')
  return context
}
