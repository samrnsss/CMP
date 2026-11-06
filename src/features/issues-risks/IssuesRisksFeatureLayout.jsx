import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { IssuesRisksContext } from './IssuesRisksContext'
import { addIssueNote, addMitigationAction, addRiskComment, createInitialIssuesRisksState, createIssue, createMitigationPlan, createRisk, resolveIssue, updateIssue, updateIssueField, updateMitigationAction, updatePlan, updateRisk, updateRiskStatus } from '../../services/mock/issuesRisksService'

export default function IssuesRisksFeatureLayout(){
 const [state,setState]=useState(createInitialIssuesRisksState)
 const run=action=>{const next=action(state);setState(next);return next}
 const value={...state,createIssue:values=>run(s=>createIssue(s,values)),updateIssue:(id,values)=>run(s=>updateIssue(s,id,values)),updateIssueField:(id,key,value)=>run(s=>updateIssueField(s,id,key,value)),addIssueNote:(id,kind,text)=>run(s=>addIssueNote(s,id,kind,text)),resolveIssue:(id,summary,close)=>run(s=>resolveIssue(s,id,summary,close)),createRisk:values=>run(s=>createRisk(s,values)),updateRisk:(id,values)=>run(s=>updateRisk(s,id,values)),addRiskComment:(id,text)=>run(s=>addRiskComment(s,id,text)),updateRiskStatus:(id,status)=>run(s=>updateRiskStatus(s,id,status)),createPlan:values=>run(s=>createMitigationPlan(s,values)),updatePlan:(id,values)=>run(s=>updatePlan(s,id,values)),addMitigationAction:(id,values)=>run(s=>addMitigationAction(s,id,values)),updateMitigationAction:(id,actionId,values)=>run(s=>updateMitigationAction(s,id,actionId,values))}
 return <IssuesRisksContext.Provider value={value}><Outlet/></IssuesRisksContext.Provider>
}
