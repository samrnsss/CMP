import { useState } from 'react'
import { DocumentsContext } from './DocumentsContext'
import useProjects from '../projects/hooks/useProjects'
import { archiveDocument, addDocumentVersion, createInitialDocumentState, restoreDocument, reviewDocument, shareDocument, submitDocumentForReview, updateDocument, uploadDocument } from '../../services/mock/documentService'

let retainedDocumentState

export default function DocumentsFeatureLayout({ children }){
 const {projects}=useProjects()
 const [state,setState]=useState(()=>retainedDocumentState||createInitialDocumentState())
 const [error,setError]=useState('')
 const run=action=>{try{const next=action({...retainedDocumentState||state,projects});retainedDocumentState=next;setState(next);setError('');return next}catch(cause){setError(cause.message||'Unable to complete this document action.');throw cause}}
 const value={...state,projects,error,clearError:()=>setError(''),uploadDocument:values=>run(current=>uploadDocument(current,values)),updateDocument:(id,values)=>run(current=>updateDocument(current,id,values)),addVersion:(id,values)=>run(current=>addDocumentVersion(current,id,values)),submitForReview:(id,reviewer)=>run(current=>submitDocumentForReview(current,id,reviewer)),reviewDocument:(id,decision,comment)=>run(current=>reviewDocument(current,id,decision,comment)),archiveDocument:id=>run(current=>archiveDocument(current,id)),restoreDocument:id=>run(current=>restoreDocument(current,id)),shareDocument:(id,values)=>run(current=>shareDocument(current,id,values))}
 return <DocumentsContext.Provider value={value}>{children}</DocumentsContext.Provider>
}
