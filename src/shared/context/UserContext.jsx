import { createContext } from 'react'

export const UserContext = createContext({
  user: null,
  setUser: () => {},
  loading: true,
  refreshUser: async () => {},
  logout: async () => {},
})
