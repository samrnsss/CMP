import { RouterProvider } from 'react-router-dom'
import { router } from './app/router'
import ProjectsProvider from './features/projects/ProjectsProvider'

export default function App() {
  return <ProjectsProvider><RouterProvider router={router}/></ProjectsProvider>
}
