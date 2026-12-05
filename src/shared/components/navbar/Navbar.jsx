import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { UserContext } from '../../context/UserContext'
import { notifications } from '../../data/notifications'
import Icon from '../icon/Icon'
import Avatar from '../avatar/Avatar'
import NotificationMenu from '../notificationmenu/NotificationMenu'
import styles from './Navbar.module.css'


/**
 * Barra superiore con crediti, notifiche e utente (componente Figma "navbar").
 * Su mobile mostra l'hamburger che apre il drawer della sidebar.
 * @param {object} props
 * @param {boolean} props.isMenuOpen stato del drawer
 * @param {Function} props.handleMenu apre o chiude il drawer
 */


function Navbar({ isMenuOpen, handleMenu }) {

  const { user } = useContext(UserContext)
  const [showNotifications, setShowNotifications] = useState(false)

  const hasUnread = notifications.some((notification) => !notification.read)

  return (
    <header className={styles.navbar}>

      <button
        className={styles.hamburger}
        onClick={handleMenu}
        aria-label={isMenuOpen ? 'Chiudi il menu' : 'Apri il menu'}
        aria-expanded={isMenuOpen}
        aria-controls='sidebar'>
        <span />
        <span />
        <span />
      </button>

      <div className={styles.items}>

        <p className={styles.credits}>
          <Icon name='crediti' size='lg' className={styles['credits-icon']} />
          <span className={`text-stat ${styles.count}`}>{user.credits}</span>
          <span className='visually-hidden'>crediti</span>
        </p>

        <button
          className={styles.notifications}
          onClick={() => setShowNotifications(prev => !prev)}
          aria-label='Notifiche'
          aria-expanded={showNotifications}
          aria-controls='notification-menu'>
          <Icon name={hasUnread ? 'notifiche-nuove' : 'notifiche'} size='lg' />
        </button>

        <Link to='/profilo' className={styles.user}>
          <Avatar src={user.avatar} size={48} />
          <span className={`text-h4 ${styles.nickname}`}>{user.nickname}</span>
        </Link>

        <Link to='/accesso' className={styles.logout} title='Esci'>
          <Icon name='esci' size='lg' alt='Esci' />
        </Link>

      </div>

      {showNotifications && <NotificationMenu notifications={notifications} />}

    </header>
  )
}

export default Navbar
