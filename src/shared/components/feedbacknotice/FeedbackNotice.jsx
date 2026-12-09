import { createPortal } from 'react-dom'
import Icon from '../icon/Icon'
import styles from './FeedbackNotice.module.css'

// Keep the backend detail intact. Only presentation changes, never authorization.
function FeedbackNotice({ message, type = 'error', floating = false, onDismiss }) {
  if (!message) return null
  const success = type === 'success'
  const content = (
    <div className={`${styles.notice} ${success ? styles.success : styles.error} ${floating ? styles.floating : ''}`}>
      <Icon name={success ? 'corretto' : 'pericolo'} size='lg' />
      <div className={styles.copy} role={success ? 'status' : 'alert'} aria-atomic='true'>
        <strong className='text-h5'>{success ? 'Operazione riuscita' : 'Attenzione'}</strong>
        <p className='text-body-big'>{message}</p>
      </div>
      {onDismiss && <button type='button' className={styles.close} aria-label='Chiudi notifica' onClick={onDismiss}>
        <Icon name='chiudi' size='sm' />
      </button>}
    </div>
  )
  return floating ? createPortal(content, document.body) : content
}

export default FeedbackNotice
