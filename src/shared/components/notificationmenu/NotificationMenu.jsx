import NotificationItem from '../notificationitem/NotificationItem'
import styles from './NotificationMenu.module.css'


/**
 * Menu delle ultime notifiche, aperto dalla campanella (componente Figma "notification-menu").
 * Mostra solo gli avvisi, senza dettagli.
 * @param {object} props
 * @param {object[]} props.notifications
 */


function NotificationMenu({ notifications }) {

  return (
    <div id='notification-menu' className={styles['notification-menu']}>
      <ul className={styles.items} aria-label='Ultime notifiche'>
        {notifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} />
        ))}
      </ul>
    </div>
  )
}

export default NotificationMenu
