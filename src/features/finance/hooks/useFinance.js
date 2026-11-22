import { useContext } from 'react'
import { FinanceContext } from '../FinanceContext'
export default function useFinance(){const value=useContext(FinanceContext);if(!value)throw new Error('Finance provider is required.');return value}
