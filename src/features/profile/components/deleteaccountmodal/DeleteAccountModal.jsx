import { useState } from 'react'
import Modal from '../../../../shared/components/modal/Modal'
import Icon from '../../../../shared/components/icon/Icon'
import Button from '../../../../shared/components/button/Button'
import styles from './DeleteAccountModal.module.css'

function DeleteAccountModal({ onClose, onDelete }) {
  const [loading, setLoading] = useState(false)
  const handleDelete = async () => {
    setLoading(true)
    await onDelete()
    setLoading(false)
  }
  return (
    <Modal title='Elimina account' onClose={onClose} className={styles.modal}>
      <div className={styles.content}>
        <Icon name='pericolo' className={styles.icon} />
        <h3 className={`text-h2 ${styles.title}`}>Eliminare l’account?</h3>
        <p className='text-body-big'>
          Perderai tutte le tue carte e i progressi dell’account.
          <br />
          Gli scambi attivi e le sfide in corso saranno annullati o influenzati.
        </p>
        <div className={styles.actions}>
          <Button title='Annulla' variant='bordeaux' className={styles.button} handleClick={onClose} />
          <Button title={loading ? 'Eliminazione...' : 'Elimina account'} variant='red' className={styles.button} disabled={loading} handleClick={handleDelete} />
        </div>
      </div>
    </Modal>
  )
}
export default DeleteAccountModal
