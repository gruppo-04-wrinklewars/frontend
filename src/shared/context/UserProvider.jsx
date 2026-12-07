import { useState } from 'react'
import { UserContext } from './UserContext'
import { currentUser } from '../data/users'


/**
 * Fornisce l'utente collegato a tutta l'app (navbar, profilo, negozio, dashboard).
 * Per ora usa i dati del mockup: con l'autenticazione verrà caricato dal backend.
 * @param {{ children: React.ReactNode }} props
 */


export function UserProvider({ children }) {

  const [user, setUser] = useState(currentUser)

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  )
}
