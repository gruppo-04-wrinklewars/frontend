import { UserProvider } from '../shared/context/UserProvider'


function Providers({ children }) {

  return (
    <UserProvider>
      {children}
    </UserProvider>
  )
}

export default Providers
