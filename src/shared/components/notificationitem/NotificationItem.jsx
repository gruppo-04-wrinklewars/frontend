import Icon from '../icon/Icon'
import styles from './NotificationItem.module.css'


const icons = 
{
  sfida: 'battaglia',
  scambio: 'scambi',
  news: 'info',
}


/**
 * Voce del menu notifiche (componente Figma "notification-item").
 * Le non lette hanno sfondo giallo, titolo in grassetto e pallino rosso.
 * @param {object} props
 * @param {{ type: 'sfida'|'scambio'|'news', title: string, meta: string, read: boolean }} props.notification
 */


function NotificationItem({ notification, onToggle }) {

  return (
    <li tabIndex={0} role='button' aria-label={notification.title+(notification.read?' (segna non letta)':' (segna letta)')} onClick={()=>onToggle(notification)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onToggle(notification)}}} className={`${styles['notification-item']} ${notification.read ? '' : styles.unread}`}>
      <Icon name={icons[notification.type]} size='lg' />
      <div className={styles.text}>
        <span className={`${notification.read ? 'text-body-big' : 'text-h6'} ${styles.title}`}>
          {notification.title}
          {!notification.read && <span className='visually-hidden'> (non letta)</span>}
        </span>
        <span className={`text-body-small ${styles.meta}`}>{notification.meta}</span>
      </div>
      {!notification.read && <span className={styles.dot} />}
    </li>
  )
}

export default NotificationItem
