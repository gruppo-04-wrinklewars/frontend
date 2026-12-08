import { UserProvider } from '../shared/context/Context'


function Providers({ children }) {

  return (
    <UserProvider>
      {children}
    </UserProvider>
  )
}

export default Providers
