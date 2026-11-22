import { RouterProvider } from 'react-router-dom'
import { router } from './app/router'
import ProjectsProvider from './features/projects/ProjectsProvider'
import TasksProvider from './features/tasks/TasksProvider'
import WorkforceProvider from './features/workforce/WorkforceFeatureLayout'
import InventoryProvider from './features/inventory/InventoryFeatureLayout'
import EquipmentProvider from './features/equipment/EquipmentFeatureLayout'
import FinanceProvider from './features/finance/FinanceFeatureLayout'
import DocumentsProvider from './features/documents/DocumentsFeatureLayout'
import IssuesRisksProvider from './features/issues-risks/IssuesRisksFeatureLayout'

export default function App() {
  return (
    <ProjectsProvider>
      <TasksProvider>
        <WorkforceProvider>
          <InventoryProvider>
            <EquipmentProvider>
              <FinanceProvider>
                <DocumentsProvider>
                  <IssuesRisksProvider>
                    <RouterProvider router={router}/>
                  </IssuesRisksProvider>
                </DocumentsProvider>
              </FinanceProvider>
            </EquipmentProvider>
          </InventoryProvider>
        </WorkforceProvider>
      </TasksProvider>
    </ProjectsProvider>
  )
}
