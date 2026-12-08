import { useCallback, useEffect, useState } from 'react'
import { UserContext } from './UserContext'
import { authService, ApiError } from '../services/api'

/**
 * Mantiene l'utente autenticato disponibile nelle pagine dell'applicazione.
 * La sessione viene verificata dal backend, senza salvare credenziali nel browser.
 */
export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = useCallback(async () => {
    try {
      const current = await authService.me()
      setUser(current)
      return current
    } catch (error) {
      if (error instanceof ApiError && [401, 403].includes(error.status)) {
        setUser(null)
        return null
      }
      throw error
    }
  }, [])

  const logout = useCallback(async () => {
    await authService.logout()
    setUser(null)
  }, [])

  useEffect(() => {
    let active = true
    authService.me()
      .then((current) => { if (active) setUser(current) })
      .catch(() => { if (active) setUser(null) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  return (
    <UserContext.Provider value={{ user, setUser, loading, refreshUser, logout }}>
      {children}
    </UserContext.Provider>
  )
}
