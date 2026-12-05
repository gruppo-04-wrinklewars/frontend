import { createContext } from 'react'


/**
 * Contesto dell'utente collegato: { user, setUser }.
 * Il provider è in UserProvider.jsx (separato per il Fast Refresh di Vite).
 */


export const UserContext = createContext(null)
