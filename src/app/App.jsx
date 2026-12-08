import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import Providers from './providers'
import MaintenanceNotice from '../shared/components/maintenance/MaintenanceNotice'


function App() {

  return (
    <Providers>
      <MaintenanceNotice />
      <RouterProvider router={router} />
    </Providers>
  )
}

export default App
