import useProjects from '../projects/hooks/useProjects'
import { useState } from 'react'
import { IssuesRisksContext } from './IssuesRisksContext'
import useTasks from '../tasks/hooks/useTasks'
import { addIssueNote, addMitigationAction, addRiskComment, createInitialIssuesRisksState, createIssue, createMitigationPlan, createRisk, resolveIssue, updateIssue, updateIssueField, updateMitigationAction, updatePlan, updateRisk, updateRiskStatus } from '../../services/mock/issuesRisksService'

let retainedIssuesRisksState

export default function IssuesRisksFeatureLayout({ children }){
 const {projects}=useProjects()
 const {tasks}=useTasks()
 const [state,setState]=useState(()=>retainedIssuesRisksState||createInitialIssuesRisksState())
 const run=action=>{const next=action({...retainedIssuesRisksState||state,projects,tasks});retainedIssuesRisksState=next;setState(next);return next}
 const value={...state,projects,tasks,createIssue:values=>run(s=>createIssue(s,values)),updateIssue:(id,values)=>run(s=>updateIssue(s,id,values)),updateIssueField:(id,key,value)=>run(s=>updateIssueField(s,id,key,value)),addIssueNote:(id,kind,text)=>run(s=>addIssueNote(s,id,kind,text)),resolveIssue:(id,summary,close)=>run(s=>resolveIssue(s,id,summary,close)),createRisk:values=>run(s=>createRisk(s,values)),updateRisk:(id,values)=>run(s=>updateRisk(s,id,values)),addRiskComment:(id,text)=>run(s=>addRiskComment(s,id,text)),updateRiskStatus:(id,status)=>run(s=>updateRiskStatus(s,id,status)),createPlan:values=>run(s=>createMitigationPlan(s,values)),updatePlan:(id,values)=>run(s=>updatePlan(s,id,values)),addMitigationAction:(id,values)=>run(s=>addMitigationAction(s,id,values)),updateMitigationAction:(id,actionId,values)=>run(s=>updateMitigationAction(s,id,actionId,values))}
 return <IssuesRisksContext.Provider value={value}>{children}</IssuesRisksContext.Provider>
}
