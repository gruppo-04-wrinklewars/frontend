import { getAsset } from '../../utils/getAsset'
import { Link, NavLink } from 'react-router-dom'
import Icon from '../icon/Icon'
import styles from './Sidebar.module.css'


const mainItems = [
  { to: '/', title: 'Home', icon: 'home' },
  { to: '/battaglia', title: 'Battaglia', icon: 'battaglia' },
  { to: '/mazzi', title: 'Mazzi', icon: 'mazzi' },
  { to: '/collezione', title: 'Collezione', icon: 'collezione' },
  { to: '/scambi', title: 'Scambi', icon: 'scambi' },
  { to: '/negozio', title: 'Negozio', icon: 'negozio' },
]

const bottomItems = [
  { to: '/informazioni', title: 'Informazioni', icon: 'info' },
  { to: '/accesso', title: 'Esci', icon: 'esci' },
]


/**
 * Menu laterale (componente Figma "sidebar").
 * La voce attiva dipende dalla rotta; nel Profilo nessuna voce è attiva (variante none).
 * Sotto i 1024px diventa un drawer aperto dall'hamburger della navbar.
 * @param {object} props
 * @param {boolean} props.isOpen drawer aperto (solo mobile)
 * @param {Function} props.onClose chiude il drawer
 */
function Sidebar({ isOpen, onClose }) {

  const activeItem = ({ isActive }) =>
    `${styles['nav-item']}
     ${isActive ? styles.active : ''}`

  const renderItem = (item) => (
    <li key={item.to}>
      <NavLink
        to={item.to}
        end={item.to === '/'}
        className={activeItem}
        onClick={onClose}>
        <Icon name={item.icon} size='lg' />
        <span className='text-h5'>{item.title}</span>
      </NavLink>
    </li>
  )

  return (
    <>
      <aside id='sidebar' className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>

        <Link to='/' className={styles.logo} onClick={onClose}>
          <img src={getAsset('logos/logo.png')} alt='Wrinkle Wars, torna alla home' />
        </Link>

        <nav className={styles.nav} aria-label='Menu principale'>
          <ul className={styles.menu}>
            {mainItems.map(renderItem)}
          </ul>
          <ul className={styles.bottom}>
            {bottomItems.map(renderItem)}
          </ul>
        </nav>

      </aside>

      {isOpen && <div className={styles.scrim} onClick={onClose} />}
    </>
  )
}

export default Sidebar
