import { UserProvider } from '../shared/context/UserProvider'


/**
 * Raccoglie i provider globali dell'app.
 * Qui andranno anche quelli futuri (es. autenticazione).
 * @param {{ children: React.ReactNode }} props
 */
function Providers({ children }) {

  return (
    <UserProvider>
      {children}
    </UserProvider>
  )
}

export default Providers
