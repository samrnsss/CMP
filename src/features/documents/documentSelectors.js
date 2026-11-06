export const APPROVAL_ATTENTION_STATUSES=new Set(['Submitted','Pending Review','Under Review','Revision Required'])

export function getDocumentStatus(document,today=new Date().toISOString().slice(0,10)){
 if(document.status==='Archived')return 'Archived'
 if(document.expiryDate&&document.expiryDate<today)return 'Expired'
 return document.status
}

export function selectDocumentsBySection(state,section,today){
 const validProjectIds=new Set(state.projects.map(project=>project.id))
 switch(section){
  case 'all': return state.documents.filter(document=>getDocumentStatus(document,today)!=='Archived')
  case 'projects': return state.documents.filter(document=>getDocumentStatus(document,today)!=='Archived'&&validProjectIds.has(document.projectId))
  case 'approvals': return state.documents.filter(document=>getDocumentStatus(document,today)!=='Archived'&&APPROVAL_ATTENTION_STATUSES.has(getDocumentStatus(document,today)))
  case 'shared': return state.documents.filter(document=>getDocumentStatus(document,today)!=='Archived'&&document.sharingSettings?.isShared===true&&document.sharingSettings.recipients?.length>0)
  case 'archived': return state.documents.filter(document=>getDocumentStatus(document,today)==='Archived')
  default: return []
 }
}

export function selectDocumentStats(state,today){
 const active=selectDocumentsBySection(state,'all',today)
 const statusCount=status=>active.filter(document=>getDocumentStatus(document,today)===status).length
 const next30=new Date(`${today}T00:00:00`);next30.setDate(next30.getDate()+30);const lastDay=next30.toISOString().slice(0,10);const last7=new Date(`${today}T00:00:00`);last7.setDate(last7.getDate()-6);const recentStart=last7.toISOString().slice(0,10)
 return {total:active.length,approved:statusCount('Approved'),pending:selectDocumentsBySection(state,'approvals',today).length,rejected:statusCount('Rejected'),expiring:active.filter(document=>document.expiryDate&&document.expiryDate>=today&&document.expiryDate<=lastDay).length,recent:active.filter(document=>document.uploadedAt.slice(0,10)>=recentStart).length}
}
