import { useContext } from 'react'
import { IssuesRisksContext } from './IssuesRisksContext'

export function useIssuesRisks(){const value=useContext(IssuesRisksContext);if(!value)throw new Error('useIssuesRisks must be used inside IssuesRisksFeatureLayout.');return value}
