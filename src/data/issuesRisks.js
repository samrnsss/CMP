import { initialProjects } from './projects'
import { initialTasks } from './tasks'
import { initialWorkers } from './workforce'

export const issueCategories=['Safety','Structural','Design','Quality','Materials','Equipment','Workforce','Scheduling','Environmental','Financial','Documentation','Other']
export const issueStatuses=['Open','Under Investigation','Assigned','In Progress','Pending External Action','Resolved','Closed']
export const issuePriorities=['Critical','High','Medium','Low']
export const riskCategories=['Safety Risks','Structural Risks','Design Risks','Schedule Risks','Cost Risks','Material Supply Risks','Equipment Risks','Workforce Risks','Environmental Risks','Regulatory Risks','Quality Risks','External Risks']
export const riskStatuses=['Identified','Under Assessment','Active','Mitigation in Progress','Monitoring','Occurred','Closed']
export const mitigationStrategies=['Avoid','Reduce','Transfer','Accept']

const issueRows=[
 ['Unprotected edge at Tower A level 16','Safety','Critical','NT-001','W-003','W-002','2026-11-04','2026-11-07','TS-003','EQ-002','Immediate guardrail installation required.','Open'],
 ['Facade bracket sample approval pending','Design','Medium','NT-001','W-001','W-002','2026-11-03','2026-11-24','','','','Under Investigation'],
 ['Concrete cube results below target strength','Quality','High','NT-001','W-002','W-001','2026-11-02','2026-11-10','TS-002','','Isolate affected pour and arrange independent testing.','In Progress'],
 ['Tower crane wind sensor calibration overdue','Equipment','High','NT-001','W-006','W-002','2026-11-01','2026-11-08','','EQ-002','','Assigned'],
 ['Rebar delivery shortfall for podium slab','Materials','High','NT-001','W-001','W-001','2026-10-31','2026-11-12','TS-003','','Confirm balance quantity and recovery delivery.','Pending External Action'],
 ['Basement access affected by utility clearance','Scheduling','High','NT-002','W-008','W-007','2026-11-05','2026-11-11','TS-010','','Coordinate utility owner clearance before next lift.','Open'],
 ['Dewatering discharge turbidity above limit','Environmental','Medium','NT-002','W-008','W-012','2026-11-02','2026-11-09','','EQ-001','','Under Investigation'],
 ['Pile cap reinforcement inspection records incomplete','Documentation','Medium','NT-002','W-008','W-012','2026-11-01','2026-11-13','TS-011','','Upload signed inspection checklist and photo records.','Assigned'],
 ['Hydraulic piling rig hose seepage','Equipment','High','NT-002','W-009','W-008','2026-10-30','2026-11-07','','EQ-001','','In Progress'],
 ['Waterproofing membrane delivery confirmation awaited','Materials','High','NT-002','W-007','W-007','2026-10-29','2026-11-10','TS-014','','Obtain supplier dispatch confirmation and fallback stock.','Pending External Action'],
 ['Block B lift control panel delivery delay','Scheduling','Medium','NT-003','W-013','W-014','2026-11-04','2026-11-18','TS-009','','Reconfirm dispatch date with manufacturer.','Open'],
 ['Apartment balcony tile lippage at Level 8','Quality','Medium','NT-003','W-014','W-017','2026-11-03','2026-11-12','TS-008','','Replace affected tiles and complete level survey.','In Progress'],
 ['Fire stopping sealant product approval missing','Documentation','High','NT-003','W-014','W-013','2026-10-31','2026-11-09','TS-009','','Submit compliant product data and fire rating certificate.','Under Investigation'],
 ['Temporary lighting insufficient in stair core','Safety','High','NT-003','W-014','W-013','2026-10-28','2026-11-06','','','','Resolved'],
 ['Plumbing pressure test witness rescheduled','Scheduling','Low','NT-003','W-015','W-014','2026-10-27','2026-11-15','TS-006','','Confirm consultant attendance for retest.','Closed'],
 ['Cracked blockwork at service riser opening','Structural','High','NT-001','W-002','W-003','2026-10-26','2026-11-06','TS-003','','Provide engineer-approved repair detail and reinspection.','Open'],
 ['Scaffold inspection tag missing at west elevation','Safety','Medium','NT-003','W-017','W-014','2026-11-05','2026-11-08','','','','Assigned'],
 ['Concrete pump delivery access conflict with school hours','Other','Low','NT-002','W-007','W-012','2026-10-25','2026-11-14','TS-012','','Agree revised delivery window with traffic marshal.','Closed'],
]
export const initialIssues=issueRows.map((r,i)=>({id:`ISS-${String(1001+i)}`,title:r[0],description:`Site team reported ${r[0].toLowerCase()}. The condition has been recorded for investigation, corrective action and close-out evidence.`,projectId:r[3],category:r[1],priority:r[2],status:r[11],location:['Tower A · Level 16','Basement Zone B','Block B · Level 8','West elevation'][i%4],reportedBy:initialWorkers.find(w=>w.id===r[4])?.name||'Alex Kumar',reportedById:r[4],assignedTo:initialWorkers.find(w=>w.id===r[5])?.name||'Alex Kumar',assignedToId:r[5],reportedDate:r[6],dueDate:r[7],relatedTaskId:r[8]||'',relatedEquipmentId:r[9]||'',relatedMaterialId:'',relatedDocumentId:'',initialAction:r[10],resolutionSummary:['Resolved','Closed'].includes(r[11])?'Corrective work completed and verified by the site engineer.':'',comments:[],investigations:[],activity:[]}))

const riskRows=[
 ['Structural steel delivery slippage','Material Supply Risks',4,4,'NT-001','W-001','Active','2026-11-02','2026-11-12'],
 ['Monsoon rainfall may delay basement excavation','Environmental Risks',4,4,'NT-002','W-007','Mitigation in Progress','2026-10-28','2026-11-10'],
 ['Tower crane breakdown during critical lifts','Equipment Risks',3,5,'NT-001','W-002','Active','2026-10-20','2026-11-09'],
 ['Fire safety documentation not approved before inspection','Regulatory Risks',3,5,'NT-003','W-013','Under Assessment','2026-11-01','2026-11-11'],
 ['Concrete quality nonconformance on transfer slab','Quality Risks',3,5,'NT-001','W-002','Occurred','2026-10-30','2026-11-08'],
 ['Cement and rebar market price escalation','Cost Risks',4,4,'NT-002','W-007','Active','2026-10-24','2026-11-15'],
 ['Late utility diversion approval','Schedule Risks',3,4,'NT-002','W-008','Monitoring','2026-10-18','2026-11-14'],
 ['Facade anchor design coordination conflict','Design Risks',3,4,'NT-001','W-001','Under Assessment','2026-11-03','2026-11-16'],
 ['Fall from height during facade installation','Safety Risks',2,5,'NT-001','W-002','Mitigation in Progress','2026-10-22','2026-11-12'],
 ['Shortage of certified welders for canopy works','Workforce Risks',3,3,'NT-002','W-012','Monitoring','2026-10-16','2026-11-18'],
 ['Lift control panel import clearance delay','External Risks',3,4,'NT-003','W-013','Active','2026-10-29','2026-11-13'],
 ['Basement waterproofing membrane adhesion failure','Structural Risks',2,5,'NT-002','W-008','Identified','2026-11-04','2026-11-17'],
 ['Noise restrictions reduce available work window','Environmental Risks',2,3,'NT-003','W-013','Closed','2026-09-20','2026-10-20'],
 ['Client changes to apartment finish schedule','Design Risks',3,3,'NT-003','W-014','Monitoring','2026-10-12','2026-11-19'],
 ['Subcontractor cash flow interruption','Cost Risks',2,4,'NT-002','W-007','Identified','2026-11-05','2026-11-20'],
]
export const probabilityLabels=['Rare','Unlikely','Possible','Likely','Almost Certain']
export const impactLabels=['Insignificant','Minor','Moderate','Major','Severe']
export function riskSeverity(score){return score>=17?'Critical':score>=10?'High':score>=5?'Moderate':'Low'}
export const initialRisks=riskRows.map((r,i)=>({id:`RSK-${String(2001+i)}`,title:r[0],description:`There is a credible possibility that ${r[0].toLowerCase()}, affecting site safety, cost or delivery if not managed.`,projectId:r[4],category:r[1],probability:r[2],impact:r[3],score:r[2]*r[3],severity:riskSeverity(r[2]*r[3]),ownerId:r[5],owner:initialWorkers.find(w=>w.id===r[5])?.name||'Alex Kumar',status:r[6],identifiedDate:r[7],reviewDate:r[8],consequences:'Potential delay to the critical path, additional cost and quality or safety exposure.',responseStrategy:['Reduce','Avoid','Transfer','Accept'][i%4],mitigationPlanIds:[]}))

const planSeeds=[
 ['Steel delivery recovery schedule','RSK-2001','Reduce','Split delivery into priority lots and secure mill dispatch confirmations.'],['Excavation monsoon protection','RSK-2002','Reduce','Install temporary drainage, maintain pumps and protect exposed formation.'],['Crane preventive maintenance assurance','RSK-2003','Transfer','Complete independent inspection and hold critical spares on site.'],['Fire documentation close-out','RSK-2004','Avoid','Create a compliance register and obtain third-party review before inspection.'],['Concrete test and repair protocol','RSK-2005','Reduce','Map affected pours, obtain structural advice and perform verification tests.'],['Price escalation procurement cover','RSK-2006','Transfer','Lock rates for remaining quantities and review approved alternates.'],['Utility approval escalation','RSK-2007','Reduce','Hold weekly utility coordination and sequence unaffected work fronts.'],['Facade anchor design review','RSK-2008','Avoid','Run a coordinated model review and issue approved anchor details.'],['Work at height controls','RSK-2009','Reduce','Verify edge protection, rescue plan, permits and daily harness checks.'],['Lift panel logistics contingency','RSK-2011','Reduce','Track customs milestones and reserve a local commissioning slot.'],
]
export const initialMitigationPlans=planSeeds.map((s,i)=>({id:`MIT-${String(3001+i)}`,title:s[0],relatedType:'risk',relatedId:s[1],projectId:riskRows[Number(s[1].slice(-1))-1]?.[4]||'NT-001',strategy:s[2],description:s[3],ownerId:riskRows[Number(s[1].slice(-1))-1]?.[5]||'W-001',owner:initialWorkers.find(w=>w.id===(riskRows[Number(s[1].slice(-1))-1]?.[5]||'W-001'))?.name||'Alex Kumar',startDate:'2026-11-05',targetDate:`2026-11-${String(12+i%12).padStart(2,'0')}`,status:i<4?'In Progress':'Planned',expectedOutcome:'Reduce exposure to an acceptable level and retain documented evidence of controls.',actions:[{id:`ACT-${4001+i*2}`,title:['Confirm supplier recovery dates','Install temporary drainage','Book independent crane inspection','Complete document gap review','Complete affected pour mapping'][i%5],description:'Coordinate the responsible team and record evidence in the project file.',assignedTo:initialWorkers.find(w=>w.id===riskRows[i]?.[5])?.name||'Alex Kumar',dueDate:`2026-11-${String(8+i%12).padStart(2,'0')}`,status:i<4?'In Progress':'Not Started',progress:i<4?50:0,comments:[]},{id:`ACT-${4002+i*2}`,title:['Approve phased delivery plan','Run pump test before forecast rain','Close inspection observations','Collect certificates from subcontractors','Issue repair method statement'][i%5],description:'Verify completion with the project manager and attach close-out records.',assignedTo:'Alex Kumar',dueDate:`2026-11-${String(16+i%12).padStart(2,'0')}`,status:i===0?'Completed':'Not Started',progress:i===0?100:0,comments:[]}]}))
export const normalizedMitigationPlans=initialMitigationPlans.map(plan=>{const risk=initialRisks.find(item=>item.id===plan.relatedId);return {...plan,projectId:risk?.projectId||plan.projectId,ownerId:risk?.ownerId||plan.ownerId,owner:risk?.owner||plan.owner,actions:plan.actions.map((action,index)=>({...action,assignedTo:index===0?(risk?.owner||plan.owner):'Alex Kumar'}))}})
export const initialRisksWithPlans=initialRisks.map(risk=>({...risk,mitigationPlanIds:normalizedMitigationPlans.filter(plan=>plan.relatedId===risk.id).map(plan=>plan.id)}))

const activitySeeds=[...initialIssues.slice(0,18).map(issue=>({type:'Issue reported',recordType:'issue',recordId:issue.id,projectId:issue.projectId,user:issue.reportedBy,description:`${issue.title} reported · ${issue.priority} priority`,date:`${issue.reportedDate}T09:15:00`})),...initialRisks.slice(0,15).map(risk=>({type:'Risk identified',recordType:'risk',recordId:risk.id,projectId:risk.projectId,user:risk.owner,description:`${risk.title} assessed at ${risk.score} (${risk.severity})`,date:`${risk.identifiedDate}T11:30:00`})),...initialMitigationPlans.slice(0,5).map(plan=>({type:'Mitigation plan created',recordType:'risk',recordId:plan.relatedId,projectId:plan.projectId,user:plan.owner,description:`${plan.title} created`,date:`${plan.startDate}T12:00:00`}))]
export const initialIssueRiskActivity=activitySeeds.sort((a,b)=>b.date.localeCompare(a.date)).map((item,index)=>({...item,id:`IRA-${String(index+1).padStart(4,'0')}`}))
export const issuesRisksProjects=initialProjects
export const issuesRisksTasks=initialTasks
export const issuesRisksWorkers=initialWorkers
