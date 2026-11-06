import { Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import PlaceholderPage from '../pages/PlaceholderPage'
import { DashboardPage, ProjectsFeatureLayout, ProjectsPage, ProjectFormPage, ProjectDetailsPage, TasksFeatureLayout, TasksPage, TaskFormPage, TaskDetailsPage, TaskCalendarPage, WorkforceFeatureLayout, WorkforceOverviewPage, WorkerDirectoryPage, WorkerFormPage, WorkerProfilePage, AttendancePage, ShiftsPage, WorkforceAllocationPage, LeaveManagementPage, InventoryFeatureLayout, InventoryOverviewPage, MaterialsPage, StockPage, RequestsPage, MovementsPage, SuppliersPage, ProcurementFeatureLayout, ProcurementPage, EquipmentFeatureLayout, EquipmentPage, EquipmentDetailsPage, DocumentsFeatureLayout, DocumentsPage, IssuesRisksFeatureLayout, IssuesRisksPage, DailyReportsFeatureLayout, DailyReportsOverviewPage, ReportsPage, ReportFormPage, ReportDetailsPage, PendingReviewsPage, SiteObservationsPage, ProgressAnalyticsPage, DprActivityHistoryPage } from './routeElements'












































import RouteLoading from './RouteLoading'

const renderRoute = Component => <Suspense fallback={<RouteLoading/>}><Component/></Suspense>

export const router = createBrowserRouter([
  { path: '/', element: <AppLayout/>, children: [
    { index: true, element: renderRoute(DashboardPage) },
    { path: 'dashboard', element: renderRoute(DashboardPage) },
    { path: 'projects', element: renderRoute(ProjectsFeatureLayout), children: [
      { index: true, element: renderRoute(ProjectsPage) },
      { path: 'new', element: renderRoute(ProjectFormPage) },
      { path: ':projectId/edit', element: renderRoute(ProjectFormPage) },
      { path: ':projectId', element: renderRoute(ProjectDetailsPage) },
      { path: ':projectId/:tab', element: renderRoute(ProjectDetailsPage) },
    ] },
    { path: 'tasks', element: renderRoute(TasksFeatureLayout), children: [
      { index: true, element: renderRoute(TasksPage) },
      { path: 'new', element: renderRoute(TaskFormPage) },
      { path: 'calendar', element: renderRoute(TaskCalendarPage) },
      { path: ':taskId/edit', element: renderRoute(TaskFormPage) },
      { path: ':taskId', element: renderRoute(TaskDetailsPage) },
    ] },
    { path: 'workforce', element: renderRoute(WorkforceFeatureLayout), children: [
      { index: true, element: renderRoute(WorkforceOverviewPage) },
      { path: 'workers', element: renderRoute(WorkerDirectoryPage) },
      { path: 'workers/new', element: renderRoute(WorkerFormPage) },
      { path: 'workers/:workerId/edit', element: renderRoute(WorkerFormPage) },
      { path: 'workers/:workerId/:tab', element: renderRoute(WorkerProfilePage) },
      { path: 'workers/:workerId', element: renderRoute(WorkerProfilePage) },
      { path: 'attendance', element: renderRoute(AttendancePage) },
      { path: 'shifts', element: renderRoute(ShiftsPage) },
      { path: 'allocation', element: renderRoute(WorkforceAllocationPage) },
      { path: 'leave', element: renderRoute(LeaveManagementPage) },
    ] },
    { path: 'inventory', element: renderRoute(InventoryFeatureLayout), children: [
      { index: true, element: renderRoute(InventoryOverviewPage) },
      { path: 'materials', element: renderRoute(MaterialsPage) },
      { path: 'stock', element: renderRoute(StockPage) },
      { path: 'requests', element: renderRoute(RequestsPage) },
      { path: 'movements', element: renderRoute(MovementsPage) },
      { path: 'suppliers', element: renderRoute(SuppliersPage) },
    ] },
    { path: 'procurement', element: renderRoute(ProcurementFeatureLayout), children: [
      { index: true, element: renderRoute(ProcurementPage) },
      { path: 'requests', element: renderRoute(ProcurementPage) },
      { path: 'suppliers', element: renderRoute(ProcurementPage) },
      { path: 'quotations', element: renderRoute(ProcurementPage) },
      { path: 'orders', element: renderRoute(ProcurementPage) },
      { path: 'deliveries', element: renderRoute(ProcurementPage) },
      { path: 'history', element: renderRoute(ProcurementPage) },
    ] },
    { path: 'resources', element: renderRoute(EquipmentFeatureLayout), children: [
      { index: true, element: renderRoute(EquipmentPage) },
      { path: 'equipment', element: renderRoute(EquipmentPage) },
      { path: 'allocation', element: renderRoute(EquipmentPage) },
      { path: 'usage', element: renderRoute(EquipmentPage) },
      { path: 'maintenance', element: renderRoute(EquipmentPage) },
      { path: 'requests', element: renderRoute(EquipmentPage) },
      { path: 'equipment/:equipmentId', element: renderRoute(EquipmentDetailsPage) },
    ] },
    { path: 'finance', element: <PlaceholderPage/> },
    { path: 'documents', element: renderRoute(DocumentsFeatureLayout), children: [
      { index: true, element: renderRoute(DocumentsPage) },
      { path: 'all', element: renderRoute(DocumentsPage) },
      { path: 'projects', element: renderRoute(DocumentsPage) },
      { path: 'approvals', element: renderRoute(DocumentsPage) },
      { path: 'shared', element: renderRoute(DocumentsPage) },
      { path: 'archived', element: renderRoute(DocumentsPage) },
      { path: 'activity', element: renderRoute(DocumentsPage) },
    ] },
    { path: 'issues', element: <Navigate to="/issues-risks" replace/> },
    { path: 'issues-risks', element: renderRoute(IssuesRisksFeatureLayout), children: [
      { index: true, element: renderRoute(IssuesRisksPage) },
      { path: 'issues', element: renderRoute(IssuesRisksPage) },
      { path: 'risks', element: renderRoute(IssuesRisksPage) },
      { path: 'actions', element: renderRoute(IssuesRisksPage) },
      { path: 'mitigation', element: renderRoute(IssuesRisksPage) },
      { path: 'activity', element: renderRoute(IssuesRisksPage) },
    ] },
    { path: 'daily-reports', element: renderRoute(DailyReportsFeatureLayout), children: [
      { index: true, element: renderRoute(DailyReportsOverviewPage) },
      { path: 'reports', element: renderRoute(ReportsPage) },
      { path: 'create', element: renderRoute(ReportFormPage) },
      { path: 'reviews', element: renderRoute(PendingReviewsPage) },
      { path: 'observations', element: renderRoute(SiteObservationsPage) },
      { path: 'analytics', element: renderRoute(ProgressAnalyticsPage) },
      { path: 'activity', element: renderRoute(DprActivityHistoryPage) },
      { path: ':reportId/edit', element: renderRoute(ReportFormPage) },
      { path: ':reportId', element: renderRoute(ReportDetailsPage) },
    ] },
    { path: 'reports', element: <PlaceholderPage/> },
    { path: 'notifications', element: <PlaceholderPage/> },
    { path: 'activity', element: <PlaceholderPage/> },
    { path: 'team', element: <PlaceholderPage/> },
    { path: 'settings', element: <PlaceholderPage/> },
    { path: 'auth/*', element: <PlaceholderPage/> },
    { path: 'onboarding', element: <PlaceholderPage/> },
  ] },
])
