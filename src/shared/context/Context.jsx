import { createContext, useCallback, useEffect, useRef, useState } from 'react'
import { authService } from '../../features/auth/services/authService'
import { ApiError, getApiUrl } from '../services/api'
import { getAsset } from '../utils/getAsset'

/**
 * Normalizza i dati del backend mantenendo i nomi già usati dai componenti UI.
 */
function normalizeUser(user) {
  if (!user) return null
  return {
    ...user,
    firstName: user.name || '',
    lastName: user.surname || '',
    nickname: user.displayName,
    avatar: user.avatarUpdatedAt ? getApiUrl('/api/profile/avatar?v=' + encodeURIComponent(user.avatarUpdatedAt)) : getAsset('avatars/fausto.png'),
  }
}

// Il provider e il context della sessione rimangono nello stesso file.
// eslint-disable-next-line react-refresh/only-export-components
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

  const revision = useRef(0)

  const updateUser = useCallback((value) => {
    revision.current += 1
    setUser(normalizeUser(value))
  }, [])

  const refreshUser = useCallback(async () => {
    const version = revision.current
    try {
      const current = await authService.me()
      if (version === revision.current) setUser(normalizeUser(current))
      return current
    } catch (error) {
      if (error instanceof ApiError && [401, 403].includes(error.status)) {
        if (version === revision.current) setUser(null)
        return null
      }
      throw error
    }
  }, [])

  const logout = useCallback(async () => {
    await authService.logout()
    updateUser(null)
  }, [updateUser])

  useEffect(() => {
    let active = true
    const version = revision.current
    authService.me()
      .then((current) => { if (active && version === revision.current) setUser(normalizeUser(current)) })
      .catch(() => { if (active && version === revision.current) setUser(null) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  return (
    <UserContext.Provider value={{ user, setUser: updateUser, loading, refreshUser, logout }}>
      {children}
    </UserContext.Provider>
  )
}
