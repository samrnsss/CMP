import { useContext } from 'react'
import { DocumentsContext } from '../DocumentsContext'
export default function useDocuments(){const value=useContext(DocumentsContext);if(!value)throw new Error('useDocuments must be used within DocumentsFeatureLayout');return value}
