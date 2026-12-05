import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/sidebar/Sidebar'
import Navbar from '../../components/navbar/Navbar'
import styles from './AppLayout.module.css'


/**
 * Struttura delle pagine dell'app: sidebar a sinistra, navbar e contenuto a destra.
 * Gestisce l'apertura del drawer su mobile.
 */


function AppLayout() {

  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className={styles.layout}>

      <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <div className={styles.main}>
        <Navbar isMenuOpen={isMenuOpen} handleMenu={() => setIsMenuOpen(prev => !prev)} />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>

    </div>
  )
}

export default AppLayout
