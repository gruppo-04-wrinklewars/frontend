import { createContext, useCallback, useEffect, useState } from 'react'
import { authService, ApiError, getApiUrl } from '../services/api'
import { getAsset } from '../utils/getAsset'

/**
 * Normalizza i dati del backend mantenendo i nomi già usati dai componenti UI.
 */
function normalizeUser(user) {
  if (!user) return null
  return {
    ...user,
    firstName: user.name || user.displayName,
    lastName: user.surname || '',
    nickname: user.displayName,
    avatar: user.avatarUpdatedAt ? getApiUrl('/api/profile/avatar') : getAsset('avatars/fausto.png'),
  }
}

export const UserContext = createContext({
  user: null,
  setUser: () => {},
  loading: true,
  refreshUser: async () => {},
  logout: async () => {},
})

/**
 * Context condiviso per la sessione utente.
 * La sessione HTTP e il cookie HttpOnly sono gestiti dal backend.
 */
export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const updateUser = (value) => setUser(normalizeUser(value))

  const refreshUser = useCallback(async () => {
    try {
      const current = normalizeUser(await authService.me())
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
      .then((current) => { if (active) setUser(normalizeUser(current)) })
      .catch(() => { if (active) setUser(null) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  return (
    <UserContext.Provider value={{ user, setUser: updateUser, loading, refreshUser, logout }}>
      {children}
    </UserContext.Provider>
  )
}
