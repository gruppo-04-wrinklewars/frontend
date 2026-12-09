import { useContext, useEffect, useState } from 'react'
import FeedbackNotice from '../feedbacknotice/FeedbackNotice'
import { Link, useNavigate } from 'react-router-dom'
import { UserContext } from '../../context/Context'
import { notificationService } from '../../services/notificationService'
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
  const { user, logout } = useContext(UserContext)
  const navigate = useNavigate()
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [unread, setUnread] = useState(0)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user?.id) return
    let active = true
    const loadNotifications = async () => {
      try {
        const [inbox, count] = await Promise.all([
          notificationService.list(0, 10),
          notificationService.unreadCount(),
        ])
        if (!active) return
        setNotifications(inbox.items)
        setUnread(count.count)
      } catch {
        // Il menu rimane disponibile durante errori temporanei.
      }
    }

    loadNotifications()
    const timer = window.setInterval(loadNotifications, 30000)
    return () => {
      active = false
      window.clearInterval(timer)
    }
  }, [showNotifications, user?.id])

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/accesso')
    } catch (error) {
      setError(error.message)
    }
  }

  const openNotification = async (item) => {
    setError('')
    try {
      if (!item.isRead) {
        await notificationService.read(item.id)
        setNotifications((current) => current.map((notice) => notice.id === item.id ? { ...notice, isRead: true } : notice))
        const count = await notificationService.unreadCount()
        setUnread(count.count)
      }
      if (item.challengeId || item.tradeId) {
        setShowNotifications(false)
        const matchReady = ['CHALLENGE_ACCEPTED', 'BATTLE_COMPLETED'].includes(item.type)
        navigate(item.tradeId ? '/scambi' : matchReady ? `/partita/${item.challengeId}` : '/battaglia')
      }
    } catch (requestError) {
      setError(requestError.message)
    }
  }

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

        {user ? <>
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
          <Icon name={unread > 0 ? 'notifiche-nuove' : 'notifiche'} size='lg' />
        </button>

        <Link to='/profilo' className={styles.user}>
          <Avatar src={user.avatar} size={48} />
          <span className={`text-h4 ${styles.nickname}`}>{user.nickname}</span>
        </Link>

        <Link to='/accesso' className={styles.logout} title='Esci' onClick={(event) => { event.preventDefault(); handleLogout() }}>
          <Icon name='esci' size='lg' alt='Esci' />
        </Link>
        </> : <Link to='/accesso' className={styles.user}>Accedi</Link>}

      </div>

      {user && showNotifications && <NotificationMenu notifications={notifications.map((item) => ({
        id: item.id,
        type: item.type?.startsWith('CHALLENGE') || item.type === 'BATTLE_COMPLETED'
          ? 'sfida'
          : item.type?.startsWith('TRADE') ? 'scambio' : 'news',
        title: item.title,
        meta: item.actorName || new Date(item.createdAt).toLocaleString('it-IT'),
        read: item.isRead,
        onOpen: () => openNotification(item),
      }))} />}

      {error && <FeedbackNotice message={error} floating onDismiss={() => setError('')} />}
    </header>
  )
}

export default Navbar
