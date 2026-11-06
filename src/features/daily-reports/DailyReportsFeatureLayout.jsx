import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { dprProjects, dprTasks, dprWorkers, dprEquipment, dprMaterials, dprIssues } from '../../data/dailyReports'
import { createInitialDailyReportsState, createDailyReport, updateDailyReport, submitDailyReport, startReportReview, decideReport, addReportReviewComment, updateObservation, linkObservationIssue } from '../../services/mock/dailyReportService'
import { DailyReportsContext } from './DailyReportsContext'
import './dailyReports.css'

export default function DailyReportsFeatureLayout() {
  const [state, setState] = useState(createInitialDailyReportsState)
  const run = action => { const next = action(state); setState(next); return next }
  const value = {
    ...state, projects:dprProjects, tasks:dprTasks, workers:dprWorkers, equipment:dprEquipment, materials:dprMaterials, issues:dprIssues,
    createReport:values=>run(current=>createDailyReport(current, values)),
    updateReport:(id, values)=>run(current=>updateDailyReport(current, id, values)),
    submitReport:id=>run(current=>submitDailyReport(current, id)),
    startReview:(id, reviewer)=>run(current=>startReportReview(current, id, reviewer)),
    decide:(id, decision, comments, reviewer)=>run(current=>decideReport(current, id, decision, comments, reviewer)),
    addReviewComment:(id, comments, reviewer)=>run(current=>addReportReviewComment(current,id,comments,reviewer)),
    updateObservation:(reportId, observationId, values)=>run(current=>updateObservation(current, reportId, observationId, values)),
    linkObservationIssue:(reportId, observationId, issueId)=>run(current=>linkObservationIssue(current, reportId, observationId, issueId)),
  }
  return <DailyReportsContext.Provider value={value}><Outlet/></DailyReportsContext.Provider>
}
