import { useContext, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { UserContext } from '../../context/UserContext'
import Button from '../../components/button/Button'
import Sidebar from '../../components/sidebar/Sidebar'
import Navbar from '../../components/navbar/Navbar'
import styles from './AppLayout.module.css'


/**
 * Struttura delle pagine dell'app: sidebar a sinistra, navbar e contenuto a destra.
 * Gestisce l'apertura del drawer su mobile.
 */


function AppLayout() {

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, loading, sessionError, refreshUser } = useContext(UserContext)
  const location = useLocation()
  if (loading) return <p role='status' className='text-body-big'>Caricamento...</p>
  if (sessionError) return <><p role='alert' className='text-body-big'>{sessionError}</p><Button title='Riprova' handleClick={refreshUser} /></>
  const guestInfo = location.pathname === '/informazioni' || location.pathname.startsWith('/informazioni/')
  if (!user && !guestInfo) return <Navigate to='/accesso' replace state={{ from: location.pathname + location.search }} />
  if (user?.staffSetupRequired) return <Navigate to='/backoffice' replace />

  return (
    <div className={styles.layout}>

      <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <div className={styles.main}>
        <Navbar isMenuOpen={isMenuOpen} handleMenu={() => setIsMenuOpen(prev => !prev)} />
        <main className={styles.content}>
          <Outlet key={user?.id ?? 'guest'} />
        </main>
      </div>

    </div>
  )
}

export default AppLayout
