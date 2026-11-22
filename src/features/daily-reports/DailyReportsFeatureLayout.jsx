import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { dprWorkers, dprEquipment, dprMaterials, dprIssues } from '../../data/dailyReports'
import useProjects from '../projects/hooks/useProjects'
import useTasks from '../tasks/hooks/useTasks'
import { createInitialDailyReportsState, createDailyReport, updateDailyReport, submitDailyReport, startReportReview, decideReport, addReportReviewComment, updateObservation, linkObservationIssue } from '../../services/mock/dailyReportService'
import { DailyReportsContext } from './DailyReportsContext'
import './dailyReports.css'

let retainedDailyReportsState

export default function DailyReportsFeatureLayout() {
  const { projects } = useProjects()
  const { tasks } = useTasks()
  const [state, setState] = useState(() => retainedDailyReportsState || createInitialDailyReportsState())
  const run = action => {
    const next = action(retainedDailyReportsState || state)
    retainedDailyReportsState = next
    setState(next)
    return next
  }
  const value = {
    ...state, projects, tasks, workers:dprWorkers, equipment:dprEquipment, materials:dprMaterials, issues:dprIssues,
    createReport:values=>run(current=>createDailyReport(current, values, { projects, tasks })),
    updateReport:(id, values)=>run(current=>updateDailyReport(current, id, values, { projects, tasks })),
    submitReport:id=>run(current=>submitDailyReport(current, id, { projects, tasks })),
    startReview:(id, reviewer)=>run(current=>startReportReview(current, id, reviewer)),
    decide:(id, decision, comments, reviewer)=>run(current=>decideReport(current, id, decision, comments, reviewer)),
    addReviewComment:(id, comments, reviewer)=>run(current=>addReportReviewComment(current,id,comments,reviewer)),
    updateObservation:(reportId, observationId, values)=>run(current=>updateObservation(current, reportId, observationId, values)),
    linkObservationIssue:(reportId, observationId, issueId)=>run(current=>linkObservationIssue(current, reportId, observationId, issueId)),
  }
  return <DailyReportsContext.Provider value={value}><Outlet/></DailyReportsContext.Provider>
}
