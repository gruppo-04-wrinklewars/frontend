import { useCallback, useEffect, useState } from 'react'
import { UserContext } from './UserContext'
import { authService, ApiError } from '../services/api'
import { getAsset } from '../utils/getAsset'

function normalizeUser(user) {
  if (!user) return null
  return {
    ...user,
    firstName: user.name || user.displayName,
    lastName: user.surname || '',
    nickname: user.displayName,
    avatar: getAsset('avatars/fausto.png'),
  }
}

/** Sessione condivisa: il backend resta l'unica fonte attendibile dell'identità. */
export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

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

  const updateUser = (value) => setUser(normalizeUser(value))

  return (
    <UserContext.Provider value={{ user, setUser: updateUser, loading, refreshUser, logout }}>
      {children}
    </UserContext.Provider>
  )
}
