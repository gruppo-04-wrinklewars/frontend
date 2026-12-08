import Button from '../button/Button'
import NotificationItem from '../notificationitem/NotificationItem'
import styles from './NotificationMenu.module.css'


/**
 * Menu delle ultime notifiche, aperto dalla campanella (componente Figma "notification-menu").
 * Mostra solo gli avvisi, senza dettagli.
 * @param {object} props
 * @param {object[]} props.notifications
 */


function NotificationMenu({ notifications, onToggle, onReadAll }) {

  return (
    <div id='notification-menu' className={styles['notification-menu']}>
      <Button title='Segna tutte come lette' size='small' disabled={!notifications.some(n=>!n.read)} handleClick={onReadAll} />
      <ul className={styles.items} aria-label='Ultime notifiche'>
        {notifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} onToggle={onToggle} />
        ))}
      </ul>
    </div>
  )
}

export default NotificationMenu
