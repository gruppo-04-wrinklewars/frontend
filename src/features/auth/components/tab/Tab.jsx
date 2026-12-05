import { NavLink } from 'react-router-dom'
import styles from './Tab.module.css'


/**
 * Linguette Accedi / Registrati (componente Figma "tab").
 * La linguetta attiva dipende dalla rotta.
 */


function Tab() {

  const activeTab = ({ isActive }) =>
    `text-h2 ${styles.tab}
     ${isActive ? styles.active : ''}`

  return (
    <nav className={styles.tabs} aria-label='Accesso o registrazione'>
      <NavLink to='/accesso' className={activeTab}>Accedi</NavLink>
      <NavLink to='/registrazione' className={activeTab}>Registrati</NavLink>
    </nav>
  )
}

export default Tab
