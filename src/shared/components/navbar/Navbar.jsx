import { useContext, useEffect, useState } from 'react'
import { api } from '../../services/api'
import { Link, useNavigate } from 'react-router-dom'
import { UserContext } from '../../context/UserContext'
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

  const { user, setUser } = useContext(UserContext)
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState([])
  const [error, setError] = useState('')
  useEffect(() => {
    if (!user?.id) return
    let active = true
    const load = () => api('/notifications?page=0&size=20').then(({ items }) => { if (active) setNotifications(items.map(n => ({ ...n, read: n.isRead, type: n.challengeId ? 'sfida' : n.tradeId ? 'scambio' : 'news', meta: n.message }))) }).catch(() => {})
    load(); const interval = setInterval(load, 15000)
    return () => { active = false; clearInterval(interval) }
  }, [user?.id])
  const logout = async (e) => {
    e.preventDefault()
    try { await api('/auth/logout', 'POST'); setUser(null); navigate('/accesso', { replace: true }) }
    catch (error) { setError(error.message) }
  }
  const [showNotifications, setShowNotifications] = useState(false)

  const toggleNotification = async n => { try { await api('/notifications/'+n.id+'/'+(n.read?'unread':'read'),'PATCH'); setNotifications(current=>current.map(item=>item.id===n.id?{...item,read:!n.read}:item)) } catch(e){setError(e.message)} }
  const readAll = async()=>{try{await api('/notifications/read-all','PATCH');setNotifications(current=>current.map(n=>({...n,read:true})))}catch(e){setError(e.message)}}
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
          <Icon name={hasUnread ? 'notifiche-nuove' : 'notifiche'} size='lg' />
        </button>

        <Link to='/profilo' className={styles.user}>
          <Avatar src={user.avatar} size={48} />
          <span className={`text-h4 ${styles.nickname}`}>{user.nickname}</span>
        </Link>

        <Link to='/accesso' className={styles.logout} title='Esci' onClick={logout}>
          <Icon name='esci' size='lg' alt='Esci' />
        </Link>
        </> : <Link to='/accesso' className={styles.logout}><span className='text-h4'>Accedi</span></Link>}
      </div>

      {error && <p role='alert' className='text-body-big'>{error}</p>}
      {user && showNotifications && <NotificationMenu notifications={notifications} onToggle={toggleNotification} onReadAll={readAll} />}

    </header>
  )
}

export default Navbar
