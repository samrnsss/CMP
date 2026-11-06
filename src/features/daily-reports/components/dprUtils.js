export const dprTabs=[['Overview','/daily-reports'],['All Reports','/daily-reports/reports'],['Pending Reviews','/daily-reports/reviews'],['Site Observations','/daily-reports/observations'],['Progress Analytics','/daily-reports/analytics'],['Activity History','/daily-reports/activity']]
export const formatDate=value=>value?new Date(`${value.slice(0,10)}T12:00:00`).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}):'—'
export const projectName=(projects,id)=>projects.find(p=>p.id===id)?.name||'Unknown project'
export const todayLocal=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
