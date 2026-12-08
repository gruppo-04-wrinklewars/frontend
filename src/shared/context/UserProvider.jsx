import { useCallback, useEffect, useRef, useState } from 'react'
import { UserContext } from './UserContext'
import { adaptUser, api } from '../services/api'

export function UserProvider({ children }) {
  const [user, updateUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sessionError, setSessionError] = useState('')
  const version = useRef(0)
  const setUser = useCallback((value) => { version.current++; updateUser(adaptUser(value)); setSessionError(''); setLoading(false) }, [])
  const refreshUser = useCallback(async () => {
    const id = ++version.current
    try { const result = await api('/auth/me'); if (id === version.current) { updateUser(adaptUser(result)); setSessionError('') } }
    catch (error) { if (id === version.current) { updateUser(null); setSessionError(error.status === 401 ? '' : error.message) } }
    finally { if (id === version.current) setLoading(false) }
  }, [])
  useEffect(() => {
    let active = true
    const expired = () => setUser(null)
    window.addEventListener('ww:session-expired', expired)
    Promise.resolve().then(() => { if (active) return refreshUser() })
    return () => { active = false; version.current++; window.removeEventListener('ww:session-expired', expired) }
  }, [refreshUser, setUser])
  return <UserContext.Provider value={{ user, setUser, refreshUser, loading, sessionError }}>{children}</UserContext.Provider>
}
