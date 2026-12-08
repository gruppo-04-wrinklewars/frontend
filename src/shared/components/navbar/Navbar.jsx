import { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserContext } from '../../context/UserContext'
import { notificationService } from '../../services/api'
import Icon from '../icon/Icon'
import Avatar from '../avatar/Avatar'
import NotificationMenu from '../notificationmenu/NotificationMenu'
import styles from './Navbar.module.css'

function Navbar({ isMenuOpen, handleMenu }) {
  const { user, logout } = useContext(UserContext)
  const navigate = useNavigate()
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [unread, setUnread] = useState(0)

  useEffect(() => {
    let active = true
    Promise.all([notificationService.list(0, 10), notificationService.unreadCount()])
      .then(([inbox, count]) => {
        if (!active) return
        setNotifications(inbox.items || [])
        setUnread(count.count || 0)
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/accesso')
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <header className={styles.navbar}>
      <button className={styles.hamburger} onClick={handleMenu} aria-label={isMenuOpen ? 'Chiudi il menu' : 'Apri il menu'} aria-expanded={isMenuOpen} aria-controls='sidebar'>
        <span /><span /><span />
      </button>
      <div className={styles.items}>
        <p className={styles.credits}>
          <Icon name='crediti' size='lg' className={styles['credits-icon']} />
          <span className={`text-stat ${styles.count}`}>{user.credits}</span>
          <span className='visually-hidden'>crediti</span>
        </p>
        <button className={styles.notifications} onClick={() => setShowNotifications((current) => !current)} aria-label='Notifiche' aria-expanded={showNotifications} aria-controls='notification-menu'>
          <Icon name={unread > 0 ? 'notifiche-nuove' : 'notifiche'} size='lg' />
        </button>
        <Link to='/profilo' className={styles.user}>
          <Avatar src={user.avatar} size={48} />
          <span className={`text-h4 ${styles.nickname}`}>{user.nickname}</span>
        </Link>
        <button type='button' className={styles.logout} title='Esci' onClick={handleLogout}>
          <Icon name='esci' size='lg' alt='Esci' />
        </button>
      </div>
      {showNotifications && <NotificationMenu notifications={notifications.map((item) => ({
        id: item.id,
        type: item.type?.startsWith('CHALLENGE') || item.type === 'BATTLE_COMPLETED'
          ? 'sfida'
          : item.type?.startsWith('TRADE') ? 'scambio' : 'news',
        title: item.title,
        meta: item.actorName || new Date(item.createdAt).toLocaleString('it-IT'),
        read: item.isRead,
      }))} />}
    </header>
  )
}
export default Navbar
