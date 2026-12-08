import { useState, useContext, useEffect } from 'react'
import { Outlet, Navigate, useLocation } from 'react-router-dom'
import { UserContext } from '../../context/UserContext'
import Sidebar from '../../components/sidebar/Sidebar'
import Navbar from '../../components/navbar/Navbar'
import styles from './AppLayout.module.css'

function AppLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, loading } = useContext(UserContext)
  const location = useLocation()

  if (loading) return <div className={styles.content}>Caricamento account...</div>
  if (!user) return <Navigate to='/accesso' replace state={{ from: location.pathname }} />

  return (
    <div className={styles.layout}>
      <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <div className={styles.main}>
        <Navbar isMenuOpen={isMenuOpen} handleMenu={() => setIsMenuOpen((current) => !current)} />
        <main className={styles.content}><Outlet /></main>
      </div>
    </div>
  )
}
export default AppLayout
